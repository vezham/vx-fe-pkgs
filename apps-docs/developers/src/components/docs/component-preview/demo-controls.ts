// vx-bot/NOTE: Adapted from HeroUI documentation; see src/demos/heroui/LICENSE.
/**
 * Prop controls for docs demos (the sliders panel next to a preview).
 *
 * A controlled demo takes the controlled props as its only argument and spreads
 * them onto the element they configure:
 *
 * ```tsx
 * import type {ButtonProps} from "@heroui/react";
 *
 * import {Button} from "@heroui/react";
 *
 * export function Basic(props: ButtonProps) {
 *   return <Button {...props}>Click me</Button>;
 * }
 * ```
 *
 * {@link renderDemoSource} turns that file into the code readers copy: the
 * `props` parameter and its type import are dropped, and `{...props}` becomes the
 * props that differ from their defaults. Shared by the server (first paint) and
 * the client (live updates), so it must stay free of React and Node APIs.
 */

export type DemoControlValue = boolean | string | number | undefined

export type DemoControlValues = Record<string, DemoControlValue>

/**
 * An enum's options, or options keyed by another control's value when they depend
 * on it (a color channel on its color space). Plain data, since controls are passed
 * from the server to the panel. A value that stops being an option falls back to
 * the default, see {@link setControlValue}.
 */
type EnumOptions<T extends string = string> =
  readonly T[] | { by: string; options: Readonly<Record<string, readonly T[]>> }

/**
 * An enum without a `default` also offers "Default", which leaves the prop unset so
 * the component decides (`firstDayOfWeek` follows the locale). `required` drops
 * that option for props that must be passed.
 */
type EnumControl<T extends string = string> = {
  type: 'enum'
  options: EnumOptions<T>
  default?: T
  initial?: T
  required?: boolean
  /** Another control whose current value this one can't take (the other axis). */
  distinctFrom?: string
}

export type DemoControl =
  | { type: 'boolean'; default?: boolean; initial?: boolean }
  | EnumControl
  | { type: 'string'; default?: string; initial?: string; placeholder?: string }
  | { type: 'color'; default?: string; initial?: string }
  | {
      type: 'number'
      default?: number
      initial?: number
      applyOnInteraction?: boolean
      min?: number
      max?: number
      step?: number
    }

/** Prop name → control. Insertion order is the panel order. */
export type DemoControls = Record<string, DemoControl>

type BooleanControl = Extract<DemoControl, { type: 'boolean' }>
type NumberControl = Extract<DemoControl, { type: 'number' }>
type StringControl = Extract<DemoControl, { type: 'string' }>
type ColorControl = Extract<DemoControl, { type: 'color' }>

/** The controls a prop of type `V` can have; enum options must be values of `V`. */
type ControlFor<V> = [Exclude<V, undefined>] extends [boolean]
  ? BooleanControl
  : [Exclude<V, undefined>] extends [number]
    ? NumberControl
    : [Exclude<V, undefined>] extends [string]
      ? | StringControl
        | ColorControl
        | EnumControl<Extract<Exclude<V, undefined>, string>>
      : never

type ControlsFor<P> = { [K in keyof P]?: ControlFor<P[K]> }

/**
 * Checks controls against the props of the component they drive, so a misspelled
 * prop, an unknown option or the wrong control type fails type checking:
 *
 * ```ts
 * export const switchControls = defineControls<SwitchProps>()({size: sizes});
 * ```
 */
export const defineControls =
  <P>() =>
  <const C extends ControlsFor<P>>(
    controls: C & Record<Exclude<keyof C, keyof P>, never>
  ): C =>
    controls

/** Values the panel starts with. */
export const getInitialControlValues = (
  controls: DemoControls
): DemoControlValues => {
  return Object.fromEntries(
    Object.entries(controls).map(([name, control]) => [
      name,
      control.initial ?? control.default
    ])
  )
}

/** The options an enum offers for the current values. */
export const getEnumOptions = (
  control: EnumControl,
  values: DemoControlValues
): readonly string[] => {
  const { distinctFrom, options } = control
  const list =
    'by' in options
      ? (options.options[String(values[options.by])] ?? [])
      : options

  return distinctFrom
    ? list.filter(option => option !== values[distinctFrom])
    : list
}

/** Whether an enum offers "Default" (the prop left unset). */
export const isUnsettable = (control: EnumControl): boolean => {
  return control.default === undefined && !control.required
}

/**
 * Sets one value, then moves dependent enums whose value is no longer an option
 * back to their default (or unset, or the first option when required).
 */
export const setControlValue = (
  controls: DemoControls,
  values: DemoControlValues,
  name: string,
  value: DemoControlValue
): DemoControlValues => {
  const next = { ...values, [name]: value }

  for (const [prop, control] of Object.entries(controls)) {
    if (control.type !== 'enum') continue

    const current = next[prop]
    const options = getEnumOptions(control, next)

    if (current === undefined || options.includes(String(current))) continue

    next[prop] =
      control.default !== undefined && options.includes(control.default)
        ? control.default
        : control.required
          ? options[0]
          : undefined
  }

  return next
}

/** The props to render and print: only the ones that differ from their defaults. */
export const getChangedProps = (
  controls: DemoControls,
  values: DemoControlValues,
  interacted: ReadonlySet<string> = new Set()
): DemoControlValues => {
  const changed: DemoControlValues = {}

  for (const [name, control] of Object.entries(controls)) {
    const value = values[name]
    const fallback =
      control.type === 'boolean' ? (control.default ?? false) : control.default

    if (value === undefined) continue
    if (
      value === fallback &&
      !(
        control.type === 'number' &&
        control.applyOnInteraction &&
        interacted.has(name)
      ) &&
      (control.initial === undefined || control.initial === fallback)
    )
      continue
    if (control.type === 'number' && Number.isNaN(value)) continue

    changed[name] = value
  }

  return changed
}

/** Prettier's default, so the printed tag reads well in the narrow code panel. */
const PRINT_WIDTH = 80
const PROPS_SPREAD = '{...props}'
const SHADOWED_PROPS_SPREAD = '{...__previewShadowedProps}'

// vx-bot/NOTE: Render callbacks may shadow the demo's control parameter. Their
// vx-bot/NOTE: props belong to the component and must survive source generation.
const protectRenderCallbackProps = (source: string) => {
  const pattern =
    /\brender\s*=\s*\{\s*(?:\(\s*props\s*(?:,[^)]*)?\)|props)\s*=>/g
  let code = source
  let match: RegExpExecArray | null
  while ((match = pattern.exec(code))) {
    const start = code.indexOf('{', match.index)
    let depth = 0
    let quote: string | undefined
    let end = start
    for (; end < code.length; end++) {
      const char = code[end]
      if (quote) {
        if (char === '\\') end++
        else if (char === quote) quote = undefined
      } else if (char === '"' || char === "'" || char === '`') {
        quote = char
      } else if (char === '{') {
        depth++
      } else if (char === '}' && --depth === 0) {
        break
      }
    }
    if (depth !== 0) continue
    const expression = code.slice(start, end + 1)
    const protectedExpression = expression
      .split(PROPS_SPREAD)
      .join(SHADOWED_PROPS_SPREAD)
    code = code.slice(0, start) + protectedExpression + code.slice(end + 1)
    pattern.lastIndex = start + protectedExpression.length
  }
  return code
}

/** Builds the readable source for a controlled demo file. */
export const renderDemoSource = (
  source: string,
  controls: DemoControls,
  values: DemoControlValues,
  interacted: ReadonlySet<string> = new Set()
): string => {
  let code = protectRenderCallbackProps(source.trim())

  // vx-bot/NOTE: `export function Basic(props: ButtonProps)` → `export function Basic()`
  let propsType: string | undefined

  code = code.replace(
    /(export\s+(?:default\s+)?function\s+\w+)\(\s*props\s*:\s*([^)]*?)\s*\)/,
    (_, signature: string, type: string) => {
      propsType = type

      return `${signature}()`
    }
  )

  code = code.replace(
    /(export\s+const\s+\w+\s*=)\s*\(\s*props\s*:\s*([^)]*?)\s*\)\s*=>/,
    (_, signature: string, type: string) => {
      propsType = type

      return `${signature} () =>`
    }
  )

  const props = formatProps(getChangedProps(controls, values, interacted))
  const existingText = code + props.join('')
  let escapedSpread = '__vx_preview_literal_spread__'
  while (existingText.indexOf(escapedSpread) !== -1) escapedSpread += '_'
  const safeProps = props.map(prop =>
    prop.split(PROPS_SPREAD).join(escapedSpread)
  )

  // vx-bot/NOTE: A demo can spread the props more than once (a row of swatches); each one is replaced.
  let spreadsRemaining = code.split(PROPS_SPREAD).length - 1
  while (spreadsRemaining > 0) {
    const next = insertProps(code, safeProps)
    // vx-bot/NOTE: A nested JSX element inside an attribute can confuse the tag formatter.
    // vx-bot/NOTE: Fall back to a direct replacement if it failed to consume this spread.
    const after = next.split(PROPS_SPREAD).length - 1
    if (after < spreadsRemaining) {
      code = next
      spreadsRemaining = after
    } else {
      code = code.replace(PROPS_SPREAD, safeProps.join(' '))
      spreadsRemaining = code.split(PROPS_SPREAD).length - 1
    }
  }

  // vx-bot/NOTE: Some APIs, such as toast(), receive options in an object rather than JSX.
  const objectProps = Object.entries(
    getChangedProps(controls, values, interacted)
  )
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${name}: ${JSON.stringify(value)},`)
  code = code.replace(/^([ \t]*)\.\.\.props,?[ \t]*$/gm, (_, indent: string) =>
    objectProps.map(prop => `${indent}${prop}`).join('\n')
  )

  for (const name of propsType?.match(/[A-Za-z_$][\w$]*/g) ?? []) {
    code = removeUnusedTypeImport(code, name)
  }

  return code
    .split(SHADOWED_PROPS_SPREAD)
    .join(PROPS_SPREAD)
    .split(escapedSpread)
    .join(PROPS_SPREAD)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

const formatProp = (
  name: string,
  value: Exclude<DemoControlValue, undefined>
): string => {
  if (value === true) return name
  if (typeof value === 'string') {
    return /["\\\n\r\t&<>]/.test(value)
      ? `${name}={${JSON.stringify(value)}}`
      : `${name}="${value}"`
  }

  return `${name}={${String(value)}}`
}

const formatProps = (props: DemoControlValues): string[] => {
  return Object.entries(props).flatMap(([name, value]) =>
    value === undefined ? [] : [formatProp(name, value)]
  )
}

/** Mirrors the repo's `react/jsx-sort-props`: shorthand first, callbacks and multiline last. */
const compareAttributes = (a: string, b: string): number => {
  const rank = (attribute: string) => {
    if (attribute.includes('\n')) return 3
    if (/^on[A-Z]/.test(attribute)) return 2
    if (!attribute.includes('=')) return 0

    return 1
  }

  return (
    rank(a) - rank(b) ||
    attributeName(a).localeCompare(attributeName(b), undefined, {
      sensitivity: 'base'
    })
  )
}

/** Sorts between spreads only: moving an attribute across a spread changes which value wins. */
const sortAttributes = (attributes: string[]): string[] => {
  const sorted: string[] = []
  let run: string[] = []

  for (const attribute of attributes) {
    if (attribute.startsWith('{...')) {
      sorted.push(...run.sort(compareAttributes), attribute)
      run = []
    } else {
      run.push(attribute)
    }
  }

  return [...sorted, ...run.sort(compareAttributes)]
}

const attributeName = (attribute: string): string => {
  return attribute.split('=')[0] ?? attribute
}

type DelimiterState = { depth: number; quote: string | null }

const advanceDelimiterState = (state: DelimiterState, char: string) => {
  if (state.quote) {
    if (char === state.quote) state.quote = null
  } else if (char === '"' || char === "'" || char === '`') {
    state.quote = char
  } else if (char === '{') {
    state.depth++
  } else if (char === '}') {
    state.depth--
  }
}

/** Splits JSX attribute text on whitespace that is outside braces and strings. */
const splitAttributes = (text: string): string[] => {
  const attributes: string[] = []
  let current = ''
  const state: DelimiterState = { depth: 0, quote: null }

  for (const char of text) {
    if (!state.quote && state.depth === 0 && /\s/.test(char)) {
      if (current) attributes.push(current)
      current = ''
      continue
    }

    advanceDelimiterState(state, char)
    current += char
  }

  if (current) attributes.push(current)

  return attributes
}

/** Index of the `>` (or `/>`) that closes the opening tag, scanning from `start`. */
const findTagEnd = (code: string, start: number): number => {
  const state: DelimiterState = { depth: 0, quote: null }

  for (let index = start; index < code.length; index++) {
    const char = code.charAt(index)

    if (
      !state.quote &&
      state.depth === 0 &&
      (char === '>' || (char === '/' && code[index + 1] === '>'))
    ) {
      return index
    }
    advanceDelimiterState(state, char)
  }

  return -1
}

/** Replaces the first `{...props}` with the printed props, re-wrapping the tag if it gets too long. */
const insertProps = (code: string, props: string[]): string => {
  const spreadIndex = code.indexOf(PROPS_SPREAD)

  if (spreadIndex === -1) return code

  // vx-bot/NOTE: Nothing changed: keep the file's own formatting.
  if (props.length === 0) {
    return (
      code.slice(0, spreadIndex).trimEnd() +
      code.slice(spreadIndex + PROPS_SPREAD.length)
    )
  }

  let tagStart = code.lastIndexOf('<', spreadIndex)
  while (tagStart !== -1) {
    const opening = /^<([\w.$]+)/.exec(code.slice(tagStart))
    if (
      opening &&
      findTagEnd(code, tagStart + opening[0].length) >= spreadIndex
    )
      break
    tagStart = code.lastIndexOf('<', tagStart - 1)
  }
  const tagName = /^<([\w.$]+)/.exec(code.slice(tagStart))?.[1]
  const tagEnd = findTagEnd(code, spreadIndex + PROPS_SPREAD.length)

  if (tagStart === -1 || !tagName || tagEnd === -1) {
    return code.replace(PROPS_SPREAD, props.join(' '))
  }

  const attributes = splitAttributes(
    code.slice(tagStart + tagName.length + 1, tagEnd)
  ).flatMap(attribute => (attribute === PROPS_SPREAD ? props : [attribute]))
  // vx-bot/NOTE: A controlled prop can override an explicit demo attribute. Keep the last
  // vx-bot/NOTE: value, matching JSX spread precedence and avoiding duplicate JSX props.
  const seen = new Set<string>()
  const merged = sortAttributes(
    [...attributes]
      .reverse()
      .filter(attribute => {
        if (attribute.startsWith('{...')) return true
        const name = attributeName(attribute)
        if (seen.has(name)) return false
        seen.add(name)
        return true
      })
      .reverse()
  )
  const closing = code.startsWith('/>', tagEnd) ? '/>' : '>'
  const afterTag = tagEnd + closing.length
  const lineStart = code.lastIndexOf('\n', tagStart) + 1
  const lineEnd =
    code.indexOf('\n', afterTag) === -1
      ? code.length
      : code.indexOf('\n', afterTag)
  const indent = /^\s*/.exec(code.slice(lineStart))?.[0] ?? ''
  const beforeTag = code.slice(lineStart, tagStart)
  const restOfLine = code.slice(afterTag, lineEnd)

  // vx-bot/NOTE: `<Tag a b>` on its own line: wrap the attributes when the line overflows.
  if (beforeTag.trim() === '') {
    const tag = formatOpeningTag(
      tagName,
      merged,
      closing,
      indent,
      restOfLine.length
    )

    return code.slice(0, tagStart) + tag + code.slice(afterTag)
  }

  const inline = `<${tagName}${merged.map(attribute => ` ${attribute}`).join('')}${closing === '/>' ? ' />' : '>'}`
  const fits =
    beforeTag.length + inline.length + restOfLine.length <= PRINT_WIDTH
  const children = new RegExp(
    `^(.*)</${tagName.replace(/[.$]/g, '\\$&')}>;$`
  ).exec(restOfLine)

  // vx-bot/NOTE: `return <Tag a b>child</Tag>;` that no longer fits: wrap it the way Prettier would.
  if (
    !fits &&
    beforeTag.trim() === 'return' &&
    (children || restOfLine === ';')
  ) {
    const inner = `${indent}  `
    const lines = [
      `${indent}return (`,
      `${inner}${formatOpeningTag(tagName, merged, closing, inner, 0)}`
    ]

    if (children)
      lines.push(`${inner}  ${children[1]}`, `${inner}</${tagName}>`)
    lines.push(`${indent});`)

    return code.slice(0, lineStart) + lines.join('\n') + code.slice(lineEnd)
  }

  return code.slice(0, tagStart) + inline + code.slice(afterTag)
}

/** `<Tag a b>` when it fits at `indent`, otherwise one attribute per line. */
const formatOpeningTag = (
  tagName: string,
  attributes: string[],
  closing: string,
  indent: string,
  trailingWidth: number
): string => {
  const end = closing === '/>' ? ' />' : '>'
  const inline = `<${tagName}${attributes.map(attribute => ` ${attribute}`).join('')}${end}`
  const isMultiline = attributes.some(attribute => attribute.includes('\n'))

  if (
    !isMultiline &&
    indent.length + inline.length + trailingWidth <= PRINT_WIDTH
  ) {
    return inline
  }

  return [
    `<${tagName}`,
    ...attributes.map(attribute => `${indent}  ${attribute}`),
    `${indent}${closing}`
  ].join('\n')
}

/** Drops `name` from type-only imports once nothing else references it. */
const removeUnusedTypeImport = (code: string, name: string): string => {
  const importPattern =
    /^import\s+(type\s+)?\{([^}]*)\}\s+from\s+(["'][^"']+["']);?\n/gm
  const withoutImports = code.replace(importPattern, '')

  if (new RegExp(`\\b${name}\\b`).test(withoutImports)) return code

  return code.replace(
    importPattern,
    (statement, typeOnly: string | undefined, list: string, from) => {
      const specifiers = list
        .split(',')
        .map(specifier => specifier.trim())
        .filter(Boolean)
      const remaining = specifiers.filter(specifier => {
        const bare = specifier.replace(/^type\s+/, '')

        return !(bare === name && (typeOnly || specifier.startsWith('type ')))
      })

      if (remaining.length === specifiers.length) return statement
      if (remaining.length === 0) return ''

      return `import ${typeOnly ?? ''}{${remaining.join(', ')}} from ${from};\n`
    }
  )
}
