import {
  RouterContextProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter
} from '@tanstack/react-router'
import { act, cleanup, render, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'

import '../src/app/global.css'
import { ComponentPreview } from '../src/components/docs/component-preview'
import { demos as heroDemos } from '../src/demos/heroui'
import { proDemos } from '../src/demos/heroui-pro'
import { reactDemos } from '../src/demos/react'
import { authDemos } from '../src/demos/react/auth'
import { isolatedDemos } from '../src/demos/react/isolated'

const representatives = (entries: Record<string, { file: string }>) => {
  const found = new Map<string, string>()
  for (const [name, entry] of Object.entries(entries)) {
    const group = entry.file.split('/').slice(0, -1).join('/')
    if (!found.has(group) && !isolatedDemos[name]) found.set(group, name)
  }
  return [...found.values()]
}
const representativeExamples = [
  ...representatives(heroDemos),
  ...representatives(proDemos),
  ...representatives(authDemos)
]
const allExamples = [
  ...Object.keys(heroDemos),
  ...Object.keys(proDemos),
  ...Object.keys(reactDemos)
].filter(name => !isolatedDemos[name])
const offset = Number(import.meta.env.VITE_PREVIEW_SMOKE_OFFSET ?? 0)
const limit = Number(
  import.meta.env.VITE_PREVIEW_SMOKE_LIMIT ?? allExamples.length
)
const examples =
  import.meta.env.VITE_PREVIEW_SMOKE_ALL === '1'
    ? allExamples.slice(offset, offset + limit)
    : representativeExamples
const router = createRouter({
  routeTree: createRootRoute(),
  history: createMemoryHistory({ initialEntries: ['/'] })
})

afterEach(() => cleanup())

describe('representative documentation previews', () => {
  it.each(examples)(
    'loads %s and exposes controls',
    async name => {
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
      if (!element) throw new Error(`Missing preview container for ${name}`)
      const preview = within(element)
      await waitFor(
        () => {
          expect(
            preview.queryByText('Loading example…')
          ).not.toBeInTheDocument()
          expect(
            preview.queryByText('This preview could not load.')
          ).not.toBeInTheDocument()
          expect(
            preview.queryByText('Example unavailable.')
          ).not.toBeInTheDocument()
        },
        { timeout: 20_000 }
      )
      await act(async () => {
        await userEvent.click(
          preview.getByRole('button', { name: 'Show controls' })
        )
      })
      expect(
        preview.getByRole('group', { name: 'Example controls' })
      ).toBeVisible()
    },
    30_000
  )
})
