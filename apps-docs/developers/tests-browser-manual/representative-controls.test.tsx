import {
  RouterContextProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter
} from '@tanstack/react-router'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within
} from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'

import '../src/app/global.css'
import { ComponentPreview } from '../src/components/docs/component-preview'
import { additionalControls } from '../src/components/docs/component-preview/additional-controls'
import {
  getEnumOptions,
  getInitialControlValues,
  isUnsettable,
  renderDemoSource,
  setControlValue
} from '../src/components/docs/component-preview/demo-controls'
import { demos as heroDemos } from '../src/demos/heroui'
import { proDemos } from '../src/demos/heroui-pro'
import { controlledSources } from '../src/demos/heroui/controlled-sources'
import { reactDemos } from '../src/demos/react'
import { isolatedDemos } from '../src/demos/react/isolated'

const representatives = (entries: Record<string, { file: string }>) => {
  const groups = new Map<string, string>()
  for (const [name, entry] of Object.entries(entries)) {
    const group = entry.file.split('/').slice(0, -1).join('/')
    if (!groups.has(group) && !isolatedDemos[name]) groups.set(group, name)
  }
  return [...groups.values()]
}
const representativesByGroup = [
  ...representatives(heroDemos),
  ...representatives(proDemos),
  ...representatives(reactDemos)
]
const examples =
  import.meta.env.VITE_CONTROLS_ALL === '1'
    ? [
        ...Object.keys(heroDemos),
        ...Object.keys(proDemos),
        ...Object.keys(reactDemos)
      ].filter(name => !isolatedDemos[name])
    : representativesByGroup
const router = createRouter({
  routeTree: createRootRoute(),
  history: createMemoryHistory({ initialEntries: ['/'] })
})
const offset = Number(import.meta.env.VITE_CONTROLS_OFFSET ?? 0)
const limit = Number(import.meta.env.VITE_CONTROLS_LIMIT ?? examples.length)
afterEach(() => cleanup())

describe('documentation control interactions', () => {
  it.each(examples.slice(offset, offset + limit))(
    'updates the generated code for %s',
    async name => {
      const entry = additionalControls[name]
      const controls = heroDemos[name]?.controls ?? entry?.controls
      if (!controls) throw new Error(`Missing controls: ${name}`)
      const load =
        controlledSources[name] ??
        (entry ? async () => (await entry.source()).default : undefined)
      if (!load) throw new Error(`Missing source: ${name}`)
      const source = await load()
      const initial = getInitialControlValues(controls)
      const baseline = renderDemoSource(source, controls, initial)
      let choice:
        | {
            name: string
            value: boolean | string | number
            type: string
            segmented?: boolean
            direction?: string
          }
        | undefined
      for (const [prop, control] of Object.entries(controls)) {
        let candidates: (boolean | string | number)[] = []
        if (control.type === 'boolean') candidates = [!initial[prop]]
        if (control.type === 'enum')
          candidates = [...getEnumOptions(control, initial)]
        if (control.type === 'string') candidates = ['Preview example']
        if (control.type === 'color') candidates = ['#1254ab']
        if (control.type === 'number') {
          const current = initial[prop]
          const start =
            typeof current === 'number' ? current : (control.min ?? 0)
          const step = control.step ?? 1
          candidates = [
            start + step <= (control.max ?? Infinity)
              ? start + step
              : start - step
          ]
        }
        for (const value of candidates) {
          if (value === initial[prop]) continue
          const next = setControlValue(controls, initial, prop, value)
          if (renderDemoSource(source, controls, next) === baseline) continue
          const segmented =
            control.type === 'enum' &&
            getEnumOptions({ ...control, distinctFrom: undefined }, initial)
              .length +
              Number(isUnsettable(control)) <=
              3
          const current = initial[prop]
          choice = {
            name: prop,
            value,
            type: control.type,
            segmented,
            direction:
              typeof value === 'number' &&
              typeof current === 'number' &&
              value < current
                ? '{ArrowLeft}'
                : '{ArrowRight}'
          }
          break
        }
        if (choice) break
      }
      if (!choice) throw new Error(`No testable changed control: ${name}`)
      const selected = choice
      window.scrollTo(0, 0)
      const example = <ComponentPreview name={name} />
      const { container } = render(
        name === 'react-brand-link' ? (
          <RouterContextProvider router={router}>
            {example}
          </RouterContextProvider>
        ) : (
          example
        )
      )
      const element = container.querySelector<HTMLElement>(
        '[data-component-preview]'
      )
      if (!element) throw new Error(`Missing preview: ${name}`)
      const preview = within(element)
      await waitFor(
        () => {
          expect(
            preview.queryByText('Loading example…')
          ).not.toBeInTheDocument()
          expect(
            preview.queryByText('This preview could not load.')
          ).not.toBeInTheDocument()
        },
        { timeout: 20_000 }
      )
      await act(async () => {
        await userEvent.click(preview.getByRole('tab', { name: 'Code' }))
      })
      const region = await preview.findByRole(
        'region',
        { name: 'Example source code' },
        { timeout: 20_000 }
      )
      await waitFor(() => expect(region.textContent?.length).toBeGreaterThan(0))
      const before = region.textContent
      await act(async () => {
        await userEvent.click(preview.getByRole('tab', { name: 'Preview' }))
        await userEvent.click(
          preview.getByRole('button', { name: 'Show controls' })
        )
      })
      const group = within(
        preview.getByRole('group', { name: 'Example controls' })
      )
      await act(async () => {
        if (selected.type === 'boolean') {
          group.getByRole('switch', { name: selected.name }).focus()
          await userEvent.keyboard(' ')
        } else if (selected.type === 'enum' && selected.segmented) {
          await userEvent.click(
            within(
              group.getByRole('radiogroup', { name: selected.name })
            ).getByRole('radio', { name: String(selected.value) })
          )
        } else if (selected.type === 'enum') {
          const trigger = element.querySelector<HTMLButtonElement>(
            `button[aria-label="${selected.name}"]`
          )
          if (!trigger) throw new Error(`Missing select: ${selected.name}`)
          await userEvent.click(trigger)
          await userEvent.click(
            await screen.findByRole('option', { name: String(selected.value) })
          )
        } else if (
          selected.type === 'number' &&
          group.queryByRole('slider', { name: selected.name })
        ) {
          group.getByRole('slider', { name: selected.name }).focus()
          await userEvent.keyboard(selected.direction ?? '{ArrowRight}')
        } else if (selected.type === 'color') {
          fireEvent.change(group.getByLabelText(selected.name), {
            target: { value: selected.value }
          })
        } else {
          await userEvent.fill(
            group.getByLabelText(selected.name),
            String(selected.value)
          )
        }
        await userEvent.click(preview.getByRole('tab', { name: 'Code' }))
      })
      await waitFor(
        () =>
          expect(
            preview.getByRole('region', { name: 'Example source code' })
              .textContent
          ).not.toBe(before),
        { timeout: 20_000 }
      )
      expect(
        preview.queryByText('This preview could not load.')
      ).not.toBeInTheDocument()
    },
    45_000
  )
})
