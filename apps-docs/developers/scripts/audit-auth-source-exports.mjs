import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const upstreamRepository = process.argv[2]
if (!upstreamRepository) {
  throw new Error(
    'Usage: node apps-docs/developers/scripts/audit-auth-source-exports.mjs /path/to/better-auth-ui'
  )
}

const workspace = path.resolve(import.meta.dirname, '../../..')
const sources = ['core', 'react'].map(name => ({
  name,
  upstream: path.resolve(upstreamRepository, `packages/${name}/src`),
  local: path.join(workspace, `packages/auth-ui/${name}/src`)
}))

const resolveRelativeSource = (file, specifier) => {
  const base = path.resolve(path.dirname(file), specifier)
  return [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx')
  ].find(candidate => existsSync(candidate) && statSync(candidate).isFile())
}

// vx-bot/NOTE: Follow relative wildcard barrels; leave external exports to their owners.
const namedExports = (file, parents = new Set()) => {
  file = path.resolve(file)
  if (parents.has(file)) return new Set()
  const visited = new Set(parents).add(file)
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  )
  const names = new Set()
  for (const statement of source.statements) {
    if (ts.isExportDeclaration(statement)) {
      const clause = statement.exportClause
      if (clause && ts.isNamedExports(clause)) {
        for (const item of clause.elements) names.add(item.name.text)
      } else if (clause && ts.isNamespaceExport(clause)) {
        names.add(clause.name.text)
      } else if (
        !clause &&
        statement.moduleSpecifier &&
        ts.isStringLiteral(statement.moduleSpecifier) &&
        statement.moduleSpecifier.text.startsWith('.')
      ) {
        const target = resolveRelativeSource(
          file,
          statement.moduleSpecifier.text
        )
        if (!target) throw new Error(`${file}: unresolved relative export`)
        for (const name of namedExports(target, visited)) names.add(name)
      }
    } else if (
      statement.modifiers?.some(
        modifier => modifier.kind === ts.SyntaxKind.ExportKeyword
      ) &&
      !statement.modifiers?.some(
        modifier => modifier.kind === ts.SyntaxKind.DefaultKeyword
      )
    ) {
      if (statement.name && ts.isIdentifier(statement.name))
        names.add(statement.name.text)
      if (ts.isVariableStatement(statement))
        for (const declaration of statement.declarationList.declarations)
          if (ts.isIdentifier(declaration.name))
            names.add(declaration.name.text)
    }
  }
  return names
}

let issues = 0
for (const { name, upstream, local } of sources) {
  const files = readdirSync(upstream, { recursive: true }).filter(
    file => /\.tsx?$/.test(file) && !file.endsWith('.d.ts')
  )
  if (!files.length) throw new Error(`No upstream ${name} sources found`)
  for (const file of files) {
    const reference = path.join(upstream, file)
    const target = path.join(local, file)
    if (!existsSync(target)) {
      console.error(`${name}/${file}: missing local source`)
      issues++
      continue
    }
    const actual = namedExports(target)
    const missing = [...namedExports(reference)].filter(
      item => !actual.has(item)
    )
    if (missing.length) {
      console.error(
        `${name}/${file}: missing named exports ${missing.join(', ')}`
      )
      issues++
    }
  }
  console.log(`Checked ${files.length} upstream ${name} source paths`)
}
if (issues) process.exitCode = 1
