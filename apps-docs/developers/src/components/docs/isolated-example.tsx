import { notFound, useLocation } from '@tanstack/react-router'
import { Suspense, lazy } from 'react'

import { isolatedDemos } from '@src/demos/react/isolated'

import { additionalControls } from './component-preview/additional-controls'

const examples = Object.fromEntries(
  Object.entries(isolatedDemos).map(([name, entry]) => [
    name,
    lazy(async () => ({ default: await entry.loader() }))
  ])
)

export const assertIsolatedExample = (name: string) => {
  if (!Object.prototype.hasOwnProperty.call(isolatedDemos, name))
    throw notFound()
}

export const readExampleControls = (name: string, search: string) => {
  let values: Record<string, string | number | boolean> = {}
  try {
    const input: unknown = JSON.parse(
      new URLSearchParams(search).get('demoControls') ?? '{}'
    )
    if (input && typeof input === 'object' && !Array.isArray(input)) {
      const controls = additionalControls[name]?.controls ?? {}
      values = Object.fromEntries(
        Object.entries(input).filter(([key, value]) => {
          const control = controls[key]
          if (!control) return false
          if (control.type === 'boolean') return typeof value === 'boolean'
          if (control.type === 'number')
            return typeof value === 'number' && Number.isFinite(value)
          if (control.type === 'string') return typeof value === 'string'
          if (control.type === 'color')
            return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)
          return (
            typeof value === 'string' &&
            Array.isArray(control.options) &&
            control.options.includes(value)
          )
        })
      )
    }
  } catch {
    // vx-bot/NOTE: Ignore malformed example controls in a manually edited URL.
  }
  return values
}

export const IsolatedExample = ({ name }: { name: string }) => {
  assertIsolatedExample(name)
  const Example = examples[name]
  const search = useLocation({ select: location => location.searchStr })
  const values = readExampleControls(name, search)

  return (
    <Suspense fallback={<p role="status">Loading example…</p>}>
      <Example {...values} />
    </Suspense>
  )
}
