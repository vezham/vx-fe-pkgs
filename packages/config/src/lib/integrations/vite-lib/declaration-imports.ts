// vx-bot/INFO: Adapted from Better Auth UI (MIT); see THIRD_PARTY_NOTICES.md.
import { globSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, extname, resolve } from 'node:path'
import ts from 'typescript'
import type { Plugin } from 'vite'

const declarationExtension = /\.d\.(ts|mts|cts)$/u

/** Visit module specifiers without touching comments or ordinary string literals. */
export const declarationSpecifiers = (filePath: string, content: string) => {
  const source = ts.createSourceFile(
    filePath,
    content,
    ts.ScriptTarget.Latest,
    true
  )
  const specifiers: ts.StringLiteralLike[] = []
  const visit = (node: ts.Node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteralLike(node.moduleSpecifier)
    )
      specifiers.push(node.moduleSpecifier)
    else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument) &&
      ts.isStringLiteralLike(node.argument.literal)
    )
      specifiers.push(node.argument.literal)
    else if (ts.isModuleDeclaration(node) && ts.isStringLiteral(node.name))
      specifiers.push(node.name)
    else if (
      ts.isExternalModuleReference(node) &&
      ts.isStringLiteralLike(node.expression)
    )
      specifiers.push(node.expression)
    ts.forEachChild(node, visit)
  }
  visit(source)
  return { source, specifiers }
}

const resolveSpecifier = (
  filePath: string,
  specifier: string,
  files: ReadonlySet<string>
) => {
  if (!(
    specifier.startsWith('./') ||
    specifier.startsWith('../') ||
    specifier === '.' ||
    specifier === '..'
  ))
    return specifier
  // vx-bot/NOTE: Already explicit runtime/declaration/asset paths retain their meaning.
  if (/\.(?:[cm]?js|jsx|[cm]?ts|tsx|json)$/u.test(specifier)) return specifier
  const target = resolve(dirname(filePath), specifier)
  const extensions = [
    ['.d.ts', '.js'],
    ['.d.mts', '.mjs'],
    ['.d.cts', '.cjs']
  ] as const
  for (const [declaration, runtime] of extensions) {
    if (files.has(`${target}${declaration}`)) return `${specifier}${runtime}`
  }
  for (const [declaration, runtime] of extensions) {
    if (files.has(resolve(target, `index${declaration}`)))
      return `${specifier.replace(/\/$/u, '')}/index${runtime}`
  }
  if (extname(specifier)) return specifier
  throw new Error(
    `Cannot resolve declaration import ${JSON.stringify(specifier)} in ${filePath}`
  )
}

export const rewriteRelativeImportExtensionsInDeclarations = (
  filePath: string,
  content: string,
  files: ReadonlySet<string>
): string => {
  const { source, specifiers } = declarationSpecifiers(filePath, content)
  let rewritten = content
  // vx-bot/NOTE: Replace from right to left so original source positions stay valid.
  for (const node of specifiers.sort(
    (a, b) => b.getStart(source) - a.getStart(source)
  )) {
    const replacement = resolveSpecifier(filePath, node.text, files)
    if (replacement !== node.text) {
      rewritten =
        rewritten.slice(0, node.getStart(source) + 1) +
        replacement +
        rewritten.slice(node.getEnd() - 1)
    }
  }
  return rewritten
}

export const declarationImportExtensions = (): Plugin => {
  let outDir = ''
  return {
    name: 'vezham:auth-declaration-import-extensions',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    writeBundle: {
      order: 'post',
      async handler() {
        const paths = globSync('**/*.d.{ts,mts,cts}', { cwd: outDir }).map(
          file => resolve(outDir, file)
        )
        const files = new Set(paths)
        for (const file of paths) {
          if (!declarationExtension.test(file)) continue
          const content = await readFile(file, 'utf8')
          const rewritten = rewriteRelativeImportExtensionsInDeclarations(
            file,
            content,
            files
          )
          if (rewritten !== content) await writeFile(file, rewritten)
        }
      }
    }
  }
}
