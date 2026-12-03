import { RouterProvider, createMemoryHistory } from '@tanstack/react-router'
import { act, render, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'

import { createRouter } from '@vezham/start/router/tanstack'

import '../src/app/global.css'
import { routeTree } from '../src/routeTree.gen'

describe('documentation routes', () => {
  it('updates the Button preview and code on the documentation route', async () => {
    const router = createRouter({
      history: createMemoryHistory({
        initialEntries: ['/docs/ui/react-v3/web/components/button']
      }),
      routeTree
    })
    await router.load()
    const { container } = render(<RouterProvider router={router} />)
    expect(
      await screen.findByRole(
        'heading',
        { name: 'Button', level: 1 },
        { timeout: 30_000 }
      )
    ).toBeVisible()
    const element = container.querySelector<HTMLElement>(
      '[data-component-preview="button-basic"]'
    )
    if (!element) throw new Error('Missing Button preview')
    const preview = within(element)
    const button = await preview.findByRole('button', { name: 'Click me' })
    await act(async () => {
      await userEvent.click(
        preview.getByRole('button', { name: 'Show controls' })
      )
      const control = preview.getByRole('switch', { name: 'isDisabled' })
      control.focus()
      await userEvent.keyboard(' ')
    })
    expect(button).toBeDisabled()
    await act(async () => {
      await userEvent.click(preview.getByRole('tab', { name: 'Code' }))
    })
    await waitFor(() =>
      expect(
        preview.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('isDisabled')
    )
  }, 60_000)
})
