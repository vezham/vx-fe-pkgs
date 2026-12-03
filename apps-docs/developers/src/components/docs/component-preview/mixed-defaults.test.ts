import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

import { demos } from '../../../demos/heroui'
import { additionalControls } from './additional-controls'
import type { DemoControls } from './demo-controls'

// vx-bot/NOTE: Comparisons leave the control unset until the user picks a value.
const conflictingDefaults = (source: string, controls: DemoControls) => {
  const file = ts.createSourceFile(
    'demo.tsx',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  const arrays = new Map<string, number>()
  const literals = new Map<string, { prop: string; values: Set<string> }>()
  const findings: string[] = []
  const visit = (node: ts.Node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const attributes = node.attributes.properties
      const spread = attributes.findIndex(
        attr =>
          ts.isJsxSpreadAttribute(attr) &&
          attr.expression.getText(file) === 'props'
      )
      if (spread >= 0)
        for (const attr of attributes.slice(0, spread)) {
          if (
            !ts.isJsxAttribute(attr) ||
            !attr.initializer ||
            !ts.isStringLiteral(attr.initializer)
          )
            continue
          const prop = attr.name.getText(file)
          const key = `${node.tagName.getText(file)}:${prop}`
          const item = literals.get(key) ?? { prop, values: new Set<string>() }
          item.values.add(attr.initializer.text)
          literals.set(key, item)
        }
    }
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.initializer
    ) {
      const init = ts.isAsExpression(node.initializer)
        ? node.initializer.expression
        : node.initializer
      if (ts.isArrayLiteralExpression(init))
        arrays.set(node.name.text, init.elements.length)
    }
    if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      node.expression.name.text === 'map'
    ) {
      const collection = node.expression.expression
      const value = ts.isParenthesizedExpression(collection)
        ? collection.expression
        : collection
      const unwrapped = ts.isAsExpression(value) ? value.expression : value
      const count = ts.isArrayLiteralExpression(unwrapped)
        ? unwrapped.elements.length
        : ts.isIdentifier(unwrapped)
          ? arrays.get(unwrapped.text)
          : undefined
      const callback = node.arguments[0]
      if (
        count &&
        count > 1 &&
        callback &&
        (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback))
      ) {
        const parameter = callback.parameters[0]
        if (parameter && ts.isIdentifier(parameter.name)) {
          const variable = parameter.name.text
          const scan = (child: ts.Node) => {
            if (
              ts.isJsxOpeningElement(child) ||
              ts.isJsxSelfClosingElement(child)
            ) {
              const props = child.attributes.properties
              const spread = props.findIndex(
                attr =>
                  ts.isJsxSpreadAttribute(attr) &&
                  attr.expression.getText(file) === 'props'
              )
              if (spread >= 0)
                for (const attr of props.slice(0, spread)) {
                  if (
                    !ts.isJsxAttribute(attr) ||
                    !attr.initializer ||
                    !ts.isJsxExpression(attr.initializer) ||
                    !attr.initializer.expression ||
                    !ts.isIdentifier(attr.initializer.expression) ||
                    attr.initializer.expression.text !== variable
                  )
                    continue
                  const prop = attr.name.getText(file)
                  const control = controls[prop]
                  if (
                    control &&
                    (control.default !== undefined ||
                      control.initial !== undefined)
                  )
                    findings.push(prop)
                }
            }
            ts.forEachChild(child, scan)
          }
          scan(callback.body)
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  for (const { prop, values } of literals.values()) {
    const control = controls[prop]
    if (
      values.size > 1 &&
      control &&
      (control.default !== undefined || control.initial !== undefined)
    )
      findings.push(prop)
  }
  return [...new Set(findings)]
}

describe('comparison control defaults', () => {
  it('detects a selected default on a mapped comparison', () => {
    const source =
      'const sizes = ["sm", "md", "lg"] as const; export function Demo(props: object) { return sizes.map(size => <Example size={size} {...props} />) }'
    expect(
      conflictingDefaults(source, {
        size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
      })
    ).toEqual(['size'])
    expect(
      conflictingDefaults(source, {
        size: { type: 'enum', options: ['sm', 'md', 'lg'], initial: 'md' }
      })
    ).toEqual(['size'])
    expect(
      conflictingDefaults(source, {
        size: { type: 'enum', options: ['sm', 'md', 'lg'] }
      })
    ).toEqual([])
  })

  it('detects selected defaults across literal comparison examples', () => {
    const source =
      'export function Demo(props: object) { return <><Example size="sm" {...props} /><Example size="lg" {...props} /></> }'
    expect(
      conflictingDefaults(source, {
        size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
      })
    ).toEqual(['size'])
    expect(
      conflictingDefaults(source, {
        size: { type: 'enum', options: ['sm', 'md', 'lg'] }
      })
    ).toEqual([])
  })

  it('does not select a single value for comparison controls', async () => {
    const entries = Object.entries(additionalControls).map(([name, entry]) => ({
      name,
      controls: demos[name]?.controls ?? entry.controls,
      source: entry.source
    }))
    for (const [name, demo] of Object.entries(demos))
      if (demo.controls && !additionalControls[name])
        entries.push({
          name,
          controls: demo.controls,
          source: async () => ({
            default: readFileSync(
              join(process.cwd(), 'src/demos/heroui', demo.file),
              'utf8'
            )
          })
        })
    for (const { name, controls, source } of entries)
      expect(
        conflictingDefaults((await source()).default, controls),
        name
      ).toEqual([])
  }, 30000)
})
