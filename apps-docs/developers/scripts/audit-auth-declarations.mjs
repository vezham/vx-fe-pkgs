import { globSync, readFileSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const root = path.resolve(import.meta.dirname, '../../..')
const packages = [
  'packages/auth-ui/core/dist',
  'packages/auth-ui/react/dist',
  'packages/core/react/dist'
]
const declarations = packages.flatMap(directory =>
  globSync('**/*.d.{ts,mts,cts}', { cwd: path.join(root, directory) }).map(
    file => path.join(root, directory, file)
  )
)
const files = new Set(declarations)
for (const file of [
  'packages/auth-ui/core/dist/index.d.ts',
  'packages/auth-ui/react/dist/index.d.ts',
  'packages/core/react/dist/lib-27/auth/index.d.ts'
]) {
  if (!files.has(path.join(root, file)))
    throw new Error(`Missing ${file}; build the packages first`)
}
const issues = []
let checked = 0

for (const file of declarations) {
  if (
    file.includes('/packages/core/react/dist/') &&
    !file.includes('/lib-27/auth/')
  )
    continue
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true
  )
  const visit = node => {
    let specifier
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteralLike(node.moduleSpecifier)
    )
      specifier = node.moduleSpecifier.text
    else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument) &&
      ts.isStringLiteralLike(node.argument.literal)
    )
      specifier = node.argument.literal.text
    else if (ts.isModuleDeclaration(node) && ts.isStringLiteral(node.name))
      specifier = node.name.text
    else if (
      ts.isExternalModuleReference(node) &&
      node.expression &&
      ts.isStringLiteralLike(node.expression)
    )
      specifier = node.expression.text
    if (
      specifier &&
      (specifier.startsWith('./') || specifier.startsWith('../'))
    ) {
      checked++
      const match = /\.(mjs|cjs|js)$/.exec(specifier)
      if (match) {
        const extension = { js: '.d.ts', mjs: '.d.mts', cjs: '.d.cts' }[
          match[1]
        ]
        const target = path.resolve(
          path.dirname(file),
          specifier.slice(0, -match[0].length) + extension
        )
        if (!files.has(target))
          issues.push(`${path.relative(root, file)}: unresolved ${specifier}`)
      } else if (!/\.(?:[cm]?ts|tsx|jsx|json|css|svg)$/.test(specifier)) {
        issues.push(`${path.relative(root, file)}: extensionless ${specifier}`)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}
if (!checked)
  throw new Error('No Auth declaration imports found; build the packages first')
for (const issue of issues) console.error(issue)
console.log(
  `Checked ${checked} relative Auth declaration imports; ${issues.length} issues`
)
if (issues.length) process.exitCode = 1
