import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import ts from 'typescript'

const app = path.resolve(import.meta.dirname, '..')
const content = path.join(app, 'content/docs-auth/web')
const files = (await readdir(content, { recursive: true })).filter(file =>
  file.endsWith('.mdx')
)
const imports = new Map()
const propTables = []
const pluginTypes = []

for (const file of files) {
  const markdown = await readFile(path.join(content, file), 'utf8')
  const propsSection = markdown.split(/^## Props\s*$/m)[1]?.split(/^## /m)[0]
  if (propsSection) {
    const tableRows = [...propsSection.matchAll(/^\|\s*`([^`]+)`\s*\|.*$/gm)]
    const rows = tableRows.map(match => match[1])
    const hasTypes = /^\|\s*Prop\s*\|\s*Type\s*\|/m.test(propsSection)
    const typesByProp = hasTypes
      ? Object.fromEntries(
          tableRows.map(match => {
            const columns = match[0].split(/(?<!\\)\|/)
            const type = columns[2]
              ?.trim()
              .replace(/^`|`$/g, '')
              .replace(/\\\|/g, '|')
            if (!type) throw new Error(`${file}: missing type for ${match[1]}`)
            return [match[1], type.replace(/\s+/g, '')]
          })
        )
      : undefined
    const optional = Object.fromEntries(
      tableRows.map(match => {
        const required = match[0].match(/\|\s*(Yes|No)\s*\|/)
        if (!required)
          throw new Error(`${file}: missing required status for ${match[1]}`)
        return [match[1], required[1] === 'No']
      })
    )
    const types = [
      ...propsSection.matchAll(
        /import\s+type\s*\{\s*(\w+Props)\s*\}\s*from\s*['"](@vezham\/[^'"]+)['"]/g
      )
    ]
    if (rows.length && types.length !== 1)
      throw new Error(`${file}: expected one imported props type for its table`)
    if (rows.length) {
      const [, symbol, module] = types[0]
      propTables.push({
        file,
        key: `${module}\0${symbol}`,
        rows,
        optional,
        typesByProp
      })
    }
  }
  for (const match of markdown.matchAll(
    /`{3,}(?:tsx?|jsx?)[^\n]*\n([\s\S]*?)\n`{3,}/g
  )) {
    const snippet = ts.createSourceFile(
      `${file}.tsx`,
      match[1],
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    )
    for (const statement of snippet.statements) {
      if (
        file.startsWith('plugins/') &&
        ts.isTypeAliasDeclaration(statement) &&
        ts.isTypeLiteralNode(statement.type) &&
        /(?:Props|Options)$/.test(statement.name.text)
      ) {
        const plugin = path.basename(file, '.mdx')
        const scope =
          plugin === 'captcha'
            ? 'auth-ui-react/plugins'
            : statement.name.text.endsWith('Options')
              ? 'auth-ui-core/plugins'
              : 'react/auth/plugins'
        const key = `@vezham/${scope}/${plugin}\0${statement.name.text}`
        const members = statement.type.members.filter(ts.isPropertySignature)
        const rows = members.map(member => member.name.getText(snippet))
        const optional = Object.fromEntries(
          members.map(member => [
            member.name.getText(snippet),
            !!member.questionToken
          ])
        )
        const typesByProp = Object.fromEntries(
          members.map(member => {
            const name = member.name.getText(snippet)
            if (!member.type)
              throw new Error(`${file}: missing type for ${name}`)
            return [name, member.type.getText(snippet).replace(/\s+/g, '')]
          })
        )
        pluginTypes.push({ file, key, rows, optional, typesByProp })
        const locations = imports.get(key) ?? new Set()
        locations.add(file)
        imports.set(key, locations)
      }
      if (
        !ts.isImportDeclaration(statement) ||
        !ts.isStringLiteral(statement.moduleSpecifier) ||
        !statement.moduleSpecifier.text.startsWith('@vezham/')
      )
        continue
      const bindings = statement.importClause?.namedBindings
      if (!bindings || !ts.isNamedImports(bindings)) continue
      for (const binding of bindings.elements) {
        const symbol = (binding.propertyName ?? binding.name).text
        const key = `${statement.moduleSpecifier.text}\0${symbol}`
        const locations = imports.get(key) ?? new Set()
        locations.add(file)
        imports.set(key, locations)
      }
    }
  }
}

const entries = [...imports.entries()]
if (!entries.length)
  throw new Error('No named Auth documentation imports found')
const virtualFile = path.resolve(app, '../../.auth-doc-import-audit.ts')
const importSource = entries
  .map(([key], index) => {
    const [module, symbol] = key.split('\0')
    return `import type { ${symbol} as AuthDocImport${index} } from '${module}'`
  })
  .join('\n')
const source = [
  importSource,
  ...[...propTables, ...pluginTypes].map(({ key }, index) => {
    const importIndex = entries.findIndex(([entryKey]) => entryKey === key)
    if (importIndex < 0) throw new Error(`Missing props type import: ${key}`)
    return `type AuthDocProps${index} = AuthDocImport${importIndex}`
  })
].join('\n')
const options = {
  noEmit: true,
  skipLibCheck: true,
  strict: true,
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  customConditions: ['@vx/fe-kit']
}
const host = ts.createCompilerHost(options)
const read = host.readFile.bind(host)
const exists = host.fileExists.bind(host)
host.readFile = file => (file === virtualFile ? source : read(file))
host.fileExists = file => file === virtualFile || exists(file)
const program = ts.createProgram([virtualFile], options, host)
if (!program.getSourceFile(virtualFile))
  throw new Error('Could not load the generated Auth documentation imports')
const diagnostics = ts
  .getPreEmitDiagnostics(program)
  .filter(diagnostic => diagnostic.file?.fileName === virtualFile)

for (const diagnostic of diagnostics) {
  const line = diagnostic.file.getLineAndCharacterOfPosition(
    diagnostic.start
  ).line
  const [key, locations] = entries[line] ?? ['unknown', []]
  console.error(
    `${key.replace('\0', ': ')} (${[...locations].join(', ')}): ${ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ')}`
  )
}

console.log(
  `Checked ${entries.length} distinct Auth documentation imports and types`
)
if (diagnostics.length) process.exitCode = 1

const checker = program.getTypeChecker()
const virtualSource = program.getSourceFile(virtualFile)
let propErrors = 0
for (const statement of virtualSource.statements) {
  if (!ts.isTypeAliasDeclaration(statement)) continue
  const index = Number(statement.name.text.replace('AuthDocProps', ''))
  const { file, rows, optional, typesByProp } = [...propTables, ...pluginTypes][
    index
  ]
  const type = checker.getTypeAtLocation(statement.name)
  const properties = checker.getPropertiesOfType(type)
  const actual = properties.map(property => property.name)
  const unknown = rows.filter(row => !actual.includes(row))
  const missing = actual.filter(property => !rows.includes(property))
  const requiredness = properties
    .filter(
      property =>
        rows.includes(property.name) &&
        !!(property.flags & ts.SymbolFlags.Optional) !== optional[property.name]
    )
    .map(property => property.name)
  const mismatchedTypes = []
  if (typesByProp) {
    const localization = type.symbol?.declarations
      ?.flatMap(declaration => declaration.heritageClauses ?? [])
      .flatMap(clause => clause.types)
      .find(base => base.expression.getText() === 'EmailTemplateProps')
      ?.typeArguments?.[0]?.getText()
    for (const property of properties.filter(property =>
      rows.includes(property.name)
    )) {
      const declaration = property.getDeclarations()?.find(item => item.type)
      let expected = declaration?.type?.getText().replace(/\s+/g, '')
      if (expected === 'Partial<Localization>' && localization)
        expected = `Partial<${localization}>`
      if (!expected || expected !== typesByProp[property.name])
        mismatchedTypes.push(
          `${property.name} (documented ${typesByProp[property.name]}, source ${expected ?? 'unknown'})`
        )
    }
  }
  if (
    unknown.length ||
    missing.length ||
    requiredness.length ||
    mismatchedTypes.length
  ) {
    console.error(
      `${file}: unknown props [${unknown.join(', ')}]; missing props [${missing.join(', ')}]; incorrect requiredness [${requiredness.join(', ')}]; incorrect types [${mismatchedTypes.join(', ')}]`
    )
    propErrors++
  }
}
console.log(
  `Checked ${propTables.length} Auth props tables and ${pluginTypes.length} plugin type declarations against exported types`
)
if (propErrors) process.exitCode = 1
