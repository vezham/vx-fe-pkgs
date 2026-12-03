import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

import { remarkHeading } from '@vezham/docs-core/mdx-plugins/remark-heading'

const content = path.resolve(import.meta.dirname, '../content')
const libraries = {
  auth: 'docs-auth',
  email: 'docs-email',
  react: 'docs-react',
  'react-v3': 'docs-react-v3',
  'react-pro-v3': 'docs-react-pro-v3'
}
const routes = new Map()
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
    routes.set(
      `/docs/ui/${library}/${segments.join('/')}`.replace(/\/$/, ''),
      path.join(root, file)
    )
    files.push(path.join(root, file))
  }
}
let checked = 0
let missing = 0
let anchors = 0
const headingIds = new Map()
const getHeadingIds = async file => {
  if (headingIds.has(file)) return headingIds.get(file)
  const children = []
  let fence = ''
  for (const line of (await readFile(file, 'utf8')).split('\n')) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/)
    if (marker) {
      if (!fence) fence = marker[1][0]
      else if (marker[1][0] === fence) fence = ''
      continue
    }
    if (fence) continue
    const heading = line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/)
    if (!heading) continue
    const text = heading[2]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/`/g, '')
      .replace(/<[^>]+>/g, '')
      .replace(/\\([\\`*_{}[\]()#+.!|>-])/g, '$1')
    children.push({
      type: 'heading',
      depth: heading[1].length,
      children: [{ type: 'text', value: text }]
    })
  }
  const document = { data: {} }
  remarkHeading()({ type: 'root', children }, document)
  const ids = new Set(document.data.toc.map(item => item.url.slice(1)))
  headingIds.set(file, ids)
  return ids
}
for (const file of files) {
  const source = await readFile(file, 'utf8')
  for (const [, match, anchor] of source.matchAll(
    /(\/docs\/ui\/(?:auth|email|react|react-v3|react-pro-v3)\/(?:web|native)\/[A-Za-z0-9_./-]+)(?:#([A-Za-z0-9_-]+))?/g
  )) {
    checked++
    const target = routes.get(match.replace(/\/$/, ''))
    if (!target) {
      console.error(`${path.relative(content, file)}: unresolved ${match}`)
      missing++
    } else if (anchor) {
      anchors++
      if (!(await getHeadingIds(target)).has(anchor)) {
        console.error(
          `${path.relative(content, file)}: unresolved ${match}#${anchor}`
        )
        missing++
      }
    }
  }
  for (const [, anchor] of source.matchAll(/\]\(#([A-Za-z0-9_-]+)\)/g)) {
    checked++
    anchors++
    if (!(await getHeadingIds(file)).has(anchor)) {
      console.error(`${path.relative(content, file)}: unresolved #${anchor}`)
      missing++
    }
  }
}
if (!checked) throw new Error('No UI documentation links found')
console.log(
  `Checked ${checked} UI documentation links, including ${anchors} anchors; ${missing} unresolved`
)
if (missing) process.exitCode = 1
