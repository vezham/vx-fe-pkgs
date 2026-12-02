import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import ts from 'typescript'

const app = path.resolve(import.meta.dirname, '..')
const content = path.join(app, 'content/docs-auth/web')
const files = (await readdir(content, { recursive: true })).filter(file =>
  file.endsWith('.mdx')
)
const imports = new Map()

for (const file of files) {
  const markdown = await readFile(path.join(content, file), 'utf8')
  for (const match of markdown.matchAll(
    /```(?:tsx?|jsx?)[^\n]*\n([\s\S]*?)```/g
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
const source = entries
  .map(([key], index) => {
    const [module, symbol] = key.split('\0')
    return `import type { ${symbol} as AuthDocImport${index} } from '${module}'`
  })
  .join('\n')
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
  `Checked ${entries.length} distinct named Auth documentation imports`
)
if (diagnostics.length) process.exitCode = 1
