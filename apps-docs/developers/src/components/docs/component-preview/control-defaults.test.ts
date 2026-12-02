import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

import { additionalControls } from './additional-controls'

const demoSources = () => {
  const registry = readFileSync(
    join(
      process.cwd(),
      'src/components/docs/component-preview/additional-controls.ts'
    ),
    'utf8'
  )
  const file = ts.createSourceFile(
    'additional-controls.ts',
    registry,
    ts.ScriptTarget.Latest,
    true
  )
  const sources = new Map<string, string>()
  for (const statement of file.statements) {
    if (!ts.isVariableStatement(statement)) continue
    for (const declaration of statement.declarationList.declarations) {
      if (
        declaration.name.getText(file) !== 'registeredControls' ||
        !declaration.initializer ||
        !ts.isObjectLiteralExpression(declaration.initializer)
      )
        continue
      for (const entry of declaration.initializer.properties) {
        if (!ts.isPropertyAssignment(entry) || !ts.isStringLiteral(entry.name))
          continue
        const source = entry.initializer
          .getText(file)
          .match(/@src\/demos\/([^']+)\?raw/)
        if (source) sources.set(entry.name.text, source[1])
      }
    }
  }
  return sources
}

const literalValue = (attribute: ts.JsxAttribute) => {
  const value = attribute.initializer
  if (!value) return true
  if (ts.isStringLiteral(value)) return value.text
  if (!ts.isJsxExpression(value) || !value.expression) return undefined
  const expression = value.expression
  if (expression.kind === ts.SyntaxKind.TrueKeyword) return true
  if (expression.kind === ts.SyntaxKind.FalseKeyword) return false
  if (ts.isNumericLiteral(expression)) return Number(expression.text)
  return undefined
}

describe('demo control defaults', () => {
  it('matches literal props in single-value examples', () => {
    const mismatches: string[] = []
    const overridden: string[] = []
    const dynamicDefaults: string[] = []
    const sources = demoSources()
    let checked = 0
    for (const [name, relativePath] of sources) {
      const controls = additionalControls[name]?.controls
      if (!controls) continue
      const path = join(process.cwd(), 'src/demos', relativePath)
      const source = ts.createSourceFile(
        path,
        readFileSync(path, 'utf8'),
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX
      )
      const values = new Map<string, Set<boolean | number | string>>()
      const visit = (node: ts.Node) => {
        if (ts.isObjectLiteralExpression(node)) {
          const spread = node.properties.findIndex(
            property =>
              ts.isSpreadAssignment(property) &&
              property.expression.getText(source) === 'props'
          )
          if (spread >= 0) {
            for (const property of node.properties.slice(spread + 1)) {
              if (!ts.isPropertyAssignment(property)) continue
              const prop = property.name
                .getText(source)
                .replace(/^['"]|['"]$/g, '')
              if (controls[prop]) overridden.push(`${name}.${prop}`)
            }
          }
        }
        if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
          const attributes = node.attributes.properties
          const spread = attributes.findIndex(
            attribute =>
              ts.isJsxSpreadAttribute(attribute) &&
              attribute.expression.getText(source) === 'props'
          )
          if (spread >= 0) {
            for (const attribute of attributes.slice(spread + 1)) {
              if (!ts.isJsxAttribute(attribute)) continue
              const prop = attribute.name.getText(source)
              if (controls[prop]) overridden.push(`${name}.${prop}`)
            }
            for (const attribute of attributes.slice(0, spread)) {
              if (!ts.isJsxAttribute(attribute)) continue
              const prop = attribute.name.getText(source)
              const control = controls[prop]
              if (!control) continue
              const value = literalValue(attribute)
              if (value === undefined) {
                if (
                  control.type === 'enum' &&
                  control.default !== undefined &&
                  attribute.initializer &&
                  ts.isJsxExpression(attribute.initializer)
                )
                  dynamicDefaults.push(`${name}.${prop}`)
                continue
              }
              const observed =
                values.get(prop) ?? new Set<boolean | number | string>()
              observed.add(value)
              values.set(prop, observed)
            }
          }
        }
        ts.forEachChild(node, visit)
      }
      visit(source)
      for (const [prop, observed] of values) {
        const control = controls[prop]
        if (
          observed.size !== 1 ||
          (control.default === undefined && control.type !== 'boolean')
        )
          continue
        checked++
        const expected =
          control.type === 'boolean'
            ? (control.default ?? false)
            : control.default
        const actual = [...observed][0]
        if (actual !== expected)
          mismatches.push(
            `${name}.${prop}: example=${actual}, control=${expected}`
          )
      }
    }
    expect(sources.size).toBeGreaterThan(900)
    expect(checked).toBeGreaterThan(100)
    expect(mismatches).toEqual([])
    expect(overridden).toEqual([])
    expect(dynamicDefaults).toEqual([])
  }, 60_000)
})
