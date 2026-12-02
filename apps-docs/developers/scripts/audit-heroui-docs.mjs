import { readFile, readdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'
import yaml from 'yaml'

import { renderDemoSource } from '../src/components/docs/component-preview/demo-controls.ts'
import {
  makeHeroUiGalleryGroups,
  readTypeScriptConstant as readConstant
} from './heroui-presentation-utils.mjs'

const upstream = path.resolve(process.argv[2])
const app = path.resolve(import.meta.dirname, '..')
const local = path.join(app, 'content/docs-react-v3')
const require = createRequire(import.meta.url)
const mdxRequire = createRequire(require.resolve('@vezham/docs-mdx'))
const { createProcessor } = await import(
  pathToFileURL(mdxRequire.resolve('@mdx-js/mdx')).href
)
const processor = createProcessor()
const issues = []
const totals = {
  pages: 0,
  metadataFiles: 0,
  previews: 0,
  demos: 0,
  resourcePages: 0,
  statusPages: 0,
  galleryEntries: 0,
  customComponents: new Set()
}
const visit = (node, callback) => {
  callback(node)
  for (const child of node.children ?? []) visit(child, callback)
}
const parse = text => {
  const end = text.indexOf('\n---', 4)
  return {
    metadata: yaml.parse(text.slice(4, end)),
    tree: processor.parse(text.slice(end + 4))
  }
}
const texts = tree => {
  const result = []
  visit(tree, node => {
    if (node.type === 'text') result.push(node.value)
  })
  return result
}
const select = (tree, predicate) => {
  const result = []
  visit(tree, node => {
    if (predicate(node)) result.push(node)
  })
  return result
}
const attributes = node =>
  Object.fromEntries(
    (node.attributes ?? []).map(attribute => [
      attribute.name,
      typeof attribute.value === 'object' && attribute.value
        ? attribute.value.value
        : attribute.value
    ])
  )
const normalizedMetadata = value =>
  JSON.parse(
    JSON.stringify(value)
      .replaceAll('/docs/react', '/docs/ui/react-v3/web')
      .replaceAll('/docs/native', '/docs/ui/react-v3/native')
      .replaceAll('](/showcase)', '](https://heroui.com/showcase)')
  )
const exportedNames = async (file, seen = new Set()) => {
  if (seen.has(file)) return new Set()
  seen.add(file)
  const source = ts.createSourceFile(
    file,
    await readFile(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true
  )
  const names = new Set()
  for (const statement of source.statements) {
    if (
      ts.isExportDeclaration(statement) &&
      statement.exportClause &&
      ts.isNamedExports(statement.exportClause)
    ) {
      for (const element of statement.exportClause.elements)
        names.add(element.name.text)
    } else if (
      statement.modifiers?.some(
        modifier => modifier.kind === ts.SyntaxKind.ExportKeyword
      )
    ) {
      if (statement.name) names.add(statement.name.text)
      if (ts.isVariableStatement(statement))
        for (const declaration of statement.declarationList.declarations)
          names.add(declaration.name.getText(source))
    }
  }
  return names
}
const presentation = path.join(app, 'src/lib/docs/heroui-presentation.ts')
const gallery = await readConstant(presentation, 'componentGalleryGroups')
const catalogSource = path.join(upstream, 'src/lib/components-catalog.ts')
const freeComponents = await readConstant(catalogSource, 'FREE_COMPONENTS')
const categoryOrder = await readConstant(catalogSource, 'CATEGORY_ORDER')
for (const [platform, sourcePlatform] of [
  ['web', 'react'],
  ['native', 'native']
]) {
  const expected = makeHeroUiGalleryGroups(
    categoryOrder,
    freeComponents,
    sourcePlatform
  )
  if (JSON.stringify(gallery[platform]) !== JSON.stringify(expected))
    issues.push(`${platform}: changed gallery category or component order`)
  totals.galleryEntries += expected.reduce(
    (count, group) => count + group.components.length,
    0
  )
}
const media = await readConstant(presentation, 'componentGalleryMedia')
const cdn = await readConstant(
  path.join(upstream, 'src/utils/constants.ts'),
  'CDN_URL'
)
const expectedMedia = {
  imageBaseUrl: `${cdn}/docs/related-components`,
  nativeVideoBaseUrl: `${cdn}/docs/native/components/videos`,
  nativeVideoNames: await readConstant(
    catalogSource,
    'NATIVE_VIDEO_NAME_OVERRIDES'
  )
}
if (JSON.stringify(media) !== JSON.stringify(expectedMedia))
  issues.push(
    'Gallery media URLs or native video overrides differ from upstream'
  )
const adapters = await exportedNames(
  path.join(app, 'src/components/docs/heroui-mdx.tsx')
)
const sourceRegistry = await readFile(
  path.join(upstream, 'src/demos/en/index.ts'),
  'utf8'
)
const registry = Object.fromEntries(
  [...sourceRegistry.matchAll(/"([\w-]+)":\s*\{.*?file: "([^"]+)"/gs)].map(
    match => [match[1], match[2]]
  )
)
const demoRoot = path.join(app, 'src/demos/heroui')
const importedRegistry = await readFile(path.join(demoRoot, 'index.ts'), 'utf8')
const importedEntries = Object.fromEntries(
  [...importedRegistry.matchAll(/"([\w-]+)":\s*\{.*?file: "([^"]+)"/gs)].map(
    match => [match[1], match[2]]
  )
)
// vx-bot/NOTE: Controlled previews display executable modules instead of the static
// vx-bot/NOTE: MDX code block, so verify their source points at the registered demo.
const additionalControlSource = await readFile(
  path.join(
    app,
    'src/components/docs/component-preview/additional-controls.ts'
  ),
  'utf8'
)
const controlledSource = await readFile(
  path.join(demoRoot, 'controlled-sources.ts'),
  'utf8'
)
const additionalControlTree = ts.createSourceFile(
  'additional-controls.ts',
  additionalControlSource,
  ts.ScriptTarget.Latest,
  true
)
const additionalDynamicSources = []
for (const statement of additionalControlTree.statements) {
  if (!ts.isVariableStatement(statement)) continue
  for (const declaration of statement.declarationList.declarations) {
    if (
      declaration.name.getText(additionalControlTree) !==
        'additionalControls' ||
      !declaration.initializer ||
      !ts.isObjectLiteralExpression(declaration.initializer)
    )
      continue
    for (const entry of declaration.initializer.properties) {
      if (
        !ts.isPropertyAssignment(entry) ||
        !ts.isObjectLiteralExpression(entry.initializer)
      )
        continue
      const source = entry.initializer.properties.find(
        property =>
          ts.isPropertyAssignment(property) &&
          property.name.getText(additionalControlTree) === 'source'
      )
      const match = source
        ?.getText(additionalControlTree)
        .match(/@src\/demos\/heroui\/([^']+)\?raw/)
      if (match && ts.isStringLiteral(entry.name))
        additionalDynamicSources.push([entry.name.text, match[1]])
    }
  }
}
const dynamicSources = Object.fromEntries([
  ...additionalDynamicSources,
  ...[
    ...controlledSource.matchAll(
      /["']([\w-]+)["']:\s*\(\)\s*=>\s*import\(["']\.\/([^"']+)\?raw["']\)/g
    )
  ].map(match => [match[1], match[2]])
])
for (const [name, file] of Object.entries(registry))
  if (importedEntries[name] !== file.replace(/^en\//, ''))
    issues.push(`${name}: missing or changed demo registry entry`)
for (const name of Object.keys(importedEntries))
  if (!(name in registry))
    issues.push(`${name}: demo registry entry not present upstream`)

for (const [sourcePlatform, platform] of [
  ['react', 'web'],
  ['native', 'native']
]) {
  const sourceRoot = path.join(upstream, 'content/docs/en', sourcePlatform)
  const files = (await readdir(sourceRoot, { recursive: true })).filter(file =>
    /\.(mdx|json)$/.test(file)
  )
  const localFiles = (
    await readdir(path.join(local, platform), { recursive: true })
  ).filter(file => /\.(mdx|json)$/.test(file))
  for (const file of localFiles)
    if (!files.includes(file))
      issues.push(`${platform}/${file}: not present upstream`)
  for (const file of files) {
    const label = `${platform}/${file}`
    let imported
    try {
      imported = await readFile(path.join(local, platform, file), 'utf8')
    } catch {
      issues.push(`${label}: missing file`)
      continue
    }
    const original = await readFile(path.join(sourceRoot, file), 'utf8')
    if (file.endsWith('.json')) {
      totals.metadataFiles++
      const expected = JSON.parse(original)
      if (file === 'meta.json')
        expected.pages = expected.pages.filter(page => !page.startsWith('['))
      if (
        JSON.stringify(normalizedMetadata(expected)) !==
        JSON.stringify(JSON.parse(imported))
      )
        issues.push(`${label}: changed navigation metadata`)
      continue
    }
    totals.pages++
    const source = parse(original)
    const target = parse(imported)
    for (const [key, value] of Object.entries(source.metadata)) {
      const isStatus =
        key === 'icon' &&
        ['new', 'updated', 'preview', 'new-dot'].includes(value)
      if (
        JSON.stringify(target.metadata[isStatus ? 'status' : key]) !==
        JSON.stringify(value)
      )
        issues.push(`${label}: changed ${key} metadata`)
    }
    if (target.metadata.links) totals.resourcePages++
    if (target.metadata.status) totals.statusPages++
    const importedProse = texts(target.tree).join(' ')
    for (const text of texts(source.tree))
      if (text.length > 25 && !importedProse.includes(text))
        issues.push(`${label}: missing prose: ${text.slice(0, 80)}`)
    const headings = tree =>
      select(tree, node => node.type === 'heading').map(node =>
        texts(node).join('')
      )
    if (
      JSON.stringify(headings(source.tree)) !==
      JSON.stringify(headings(target.tree))
    )
      issues.push(`${label}: changed headings`)
    const previews = tree =>
      select(
        tree,
        node =>
          node.type.startsWith('mdxJsx') && node.name === 'ComponentPreview'
      )
    const sourcePreviews = previews(source.tree)
    const targetPreviews = previews(target.tree)
    if (sourcePreviews.length !== targetPreviews.length)
      issues.push(`${label}: changed preview count`)
    for (const [index, preview] of targetPreviews.entries()) {
      totals.previews++
      const props = attributes(preview)
      if (
        JSON.stringify(attributes(sourcePreviews[index] ?? {})) !==
        JSON.stringify(props)
      )
        issues.push(`${label}: dropped preview attributes for ${props.name}`)
      const demoFile = registry[props.name]
      if (!demoFile) {
        issues.push(`${label}: unknown demo ${props.name}`)
        continue
      }
      const code = select(preview, node => node.type === 'code')[0]?.value
      const executable = await readFile(
        path.join(demoRoot, demoFile.replace(/^en\//, '')),
        'utf8'
      )
      if (
        dynamicSources[props.name] &&
        dynamicSources[props.name] !== importedEntries[props.name]
      )
        issues.push(
          `${label}: controlled source points to a different demo ${props.name}`
        )
      if (
        !dynamicSources[props.name] &&
        code?.trim() !== executable.slice(executable.indexOf('\n') + 1).trim()
      )
        issues.push(
          `${label}: displayed source differs from executable demo ${props.name}`
        )
    }
    visit(target.tree, node => {
      if (!node.type.startsWith('mdxJsx') || !/^[A-Z]/.test(node.name ?? ''))
        return
      const name = node.name.split('.')[0]
      totals.customComponents.add(name)
      if (!adapters.has(name))
        issues.push(`${label}: missing MDX adapter ${name}`)
    })
  }
}

const printer = ts.createPrinter({ removeComments: true })
const normalizeDemo = (source, file) => {
  // vx-bot/NOTE: Do not strip render-prop spreads in upstream demos that have no
  // vx-bot/NOTE: injected control parameter of their own.
  const hasControlParameter =
    /export\s+(?:(?:default\s+)?function\s+\w+|const\s+\w+\s*=)\s*\(\s*props\s*:/.test(
      source
    )
  return printer.printFile(
    ts.createSourceFile(
      file,
      hasControlParameter ? renderDemoSource(source, {}, {}) : source,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    )
  )
}

for (const file of new Set(Object.values(registry))) {
  totals.demos++
  let expected = await readFile(path.join(upstream, 'src/demos', file), 'utf8')
  expected = expected
    .replaceAll('@heroui/react', '@vezham/react-v3')
    .replaceAll('/docs/react/', '/docs/ui/react-v3/web/')
  if (!/\bReact[.<]/.test(expected))
    expected = expected
      .replace(/^import React from "react";\n/m, '')
      .replace('import React, {', 'import {')
  expected = expected.replace(
    'import Image from "next/image";',
    'import type {ComponentProps} from "react";\n\nconst Image = (props: ComponentProps<"img">) => <img {...props} />;'
  )
  expected = expected.replace(
    'import Link from "next/link";',
    'import type {ComponentProps} from "react";\n\nconst Link = (props: ComponentProps<"a">) => <a {...props} />;'
  )
  const actual = await readFile(
    path.join(demoRoot, file.replace(/^en\//, '')),
    'utf8'
  )
  const normalize = value =>
    value
      .split('\n')
      .map(line => line.trimEnd())
      .join('\n')
      .trim()
  const adapted = actual.slice(actual.indexOf('\n') + 1)
  if (
    normalize(expected) !== normalize(adapted) &&
    normalizeDemo(expected, file) !== normalizeDemo(adapted, file)
  )
    issues.push(`${file}: executable source differs from upstream adaptations`)
}
const license = await readFile(path.resolve(upstream, '../../LICENSE'), 'utf8')
for (const file of [
  path.join(local, 'LICENSE-HeroUI'),
  path.join(demoRoot, 'LICENSE')
])
  if ((await readFile(file, 'utf8')) !== license)
    issues.push(`${file}: missing or changed upstream license`)

console.log(
  JSON.stringify(
    { ...totals, customComponents: totals.customComponents.size, issues },
    null,
    2
  )
)
if (issues.length) process.exitCode = 1
