import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

const content = path.resolve(import.meta.dirname, '../content')
const libraries = {
  auth: 'docs-auth',
  react: 'docs-react',
  'react-v3': 'docs-react-v3',
  'react-pro-v3': 'docs-react-pro-v3'
}
const routes = new Set()
const files = []
for (const [library, directory] of Object.entries(libraries)) {
  const root = path.join(content, directory)
  for (const file of await readdir(root, { recursive: true })) {
    if (!file.endsWith('.mdx')) continue
    const segments = file
      .slice(0, -4)
      .split(path.sep)
      .filter(segment => !/^\(.+\)$/.test(segment))
    if (segments.at(-1) === 'index') segments.pop()
    routes.add(`/docs/ui/${library}/${segments.join('/')}`.replace(/\/$/, ''))
    files.push(path.join(root, file))
  }
}
let checked = 0
let missing = 0
for (const file of files) {
  const source = await readFile(file, 'utf8')
  for (const [match] of source.matchAll(
    /\/docs\/ui\/(?:auth|react|react-v3|react-pro-v3)\/(?:web|native)\/[A-Za-z0-9_./-]+/g
  )) {
    checked++
    if (!routes.has(match.replace(/\/$/, ''))) {
      console.error(`${path.relative(content, file)}: unresolved ${match}`)
      missing++
    }
  }
}
if (!checked) throw new Error('No UI documentation links found')
console.log(`Checked ${checked} UI documentation links; ${missing} unresolved`)
if (missing) process.exitCode = 1
