import assert from 'node:assert/strict'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const upstreamRepository = process.argv[2]
if (!upstreamRepository) {
  throw new Error(
    'Usage: node apps-docs/developers/scripts/audit-auth-pure-behavior.mjs /path/to/better-auth-ui'
  )
}

const workspace = path.resolve(import.meta.dirname, '../../..')
const upstream = path.resolve(upstreamRepository, 'packages/core/src/lib')
const local = path.join(workspace, 'packages/auth-ui/core/src/lib')
const modules = new Map()

for (const name of ['auth-redirect', 'auth-result', 'password-strength']) {
  modules.set(
    name,
    await Promise.all(
      [upstream, local].map(
        directory =>
          import(pathToFileURL(path.join(directory, `${name}.ts`)).href)
      )
    )
  )
}

let count = 0
const outcome = (fn, args) => {
  try {
    return { value: fn(...args) }
  } catch (error) {
    return { error: `${error.name}: ${error.message}` }
  }
}
const compare = (module, name, ...args) => {
  const [reference, actual] = modules.get(module)
  assert.equal(
    typeof reference[name],
    'function',
    `Upstream export ${module}.${name} is missing`
  )
  assert.equal(
    typeof actual[name],
    'function',
    `Local export ${module}.${name} is missing`
  )
  assert.deepStrictEqual(
    outcome(actual[name], args),
    outcome(reference[name], args),
    `${module}.${name} ${JSON.stringify(args)}`
  )
  count++
}

// vx-bot/INFO: Include URL delimiters, unsafe characters and Unicode in deterministic inputs.
let seed = 41327
const random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0
  return seed / 2 ** 32
}
const characters = [
  'a',
  'Z',
  '0',
  '/',
  '\\',
  '?',
  '#',
  '@',
  ':',
  '%',
  '&',
  '=',
  ' ',
  '\n',
  '\u007f',
  '🦊',
  'é',
  '_',
  '-'
]
const randomString = () =>
  Array.from(
    { length: Math.floor(random() * 36) },
    () => characters[Math.floor(random() * characters.length)]
  ).join('')
const cases = [
  '',
  '/',
  '//evil.example',
  'https://example.com/path?q=1#x',
  'http://evil.example',
  '/foo?x=1#y',
  '/\\evil',
  'https://user:pass@example.com',
  '/%2f%2fevil',
  '/ä',
  'https://',
  'foo',
  null
]
const origins = [
  'https://example.com',
  'http://localhost:3000',
  'https://example.com:443'
]

for (let index = 0; index < 5000; index++) {
  const value = index < cases.length ? cases[index] : randomString()
  const other = randomString()
  const origin = origins[index % origins.length]
  const search = new URLSearchParams({
    error: index % 3 ? '' : (value ?? ''),
    result: other,
    flow: index % 2 ? 'password-reset' : 'oauth',
    redirectTo: value ?? ''
  })

  compare('auth-redirect', 'getSafeRedirectTo', value, origin)
  compare('auth-result', 'getSafeAuthRedirect', value)
  compare('auth-redirect', 'getAuthCallbackURL', origin, value ?? '')
  compare('auth-redirect', 'getViewURL', origin, value ?? '', other)
  compare('auth-redirect', 'getAuthLinkURL', value ?? '', other)
  compare('password-strength', 'evaluatePasswordStrength', value ?? '', {
    minLength: index % 21
  })
  compare(
    'auth-result',
    'parseAuthResult',
    search,
    index % 2 ? 'danger' : 'success'
  )
}

for (const error of [
  null,
  {},
  'PASSWORD_COMPROMISED',
  { code: 'PASSWORD_COMPROMISED' },
  { error: { code: 'PASSWORD_COMPROMISED' } },
  { error: { code: 'OTHER' } },
  { code: 42 }
]) {
  compare('password-strength', 'isPasswordCompromisedError', error)
}

console.log(
  `Matched ${count} upstream cases for redirects, callback results and password strength`
)
