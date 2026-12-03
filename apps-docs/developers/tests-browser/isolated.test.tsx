import {
  RouterContextProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter
} from '@tanstack/react-router'
import { act, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { page, userEvent } from 'vitest/browser'

import { RootProvider } from '@vezham/docs-react/provider/tanstack'

import '../src/app/global.css'
import { ComponentPreview } from '../src/components/docs/component-preview'
import { IsolatedExample } from '../src/components/docs/isolated-example'

const initialViewport = { width: window.innerWidth, height: window.innerHeight }
afterEach(async () =>
  page.viewport(initialViewport.width, initialViewport.height)
)

const renderExample = async (
  name: string,
  controls: Record<string, string>
) => {
  const search = new URLSearchParams({ demoControls: JSON.stringify(controls) })
  const router = createRouter({
    routeTree: createRootRoute(),
    history: createMemoryHistory({
      initialEntries: [`/examples/${name}?${search}`]
    })
  })
  return render(
    <RouterContextProvider router={router}>
      <RootProvider>
        <IsolatedExample name={name} />
      </RootProvider>
    </RouterContextProvider>
  )
}

describe('isolated documentation examples', () => {
  it.each(['react-notebook-default', 'react-notebook-custom-controls'])(
    'loads %s with a sidebar control value',
    async name => {
      await page.viewport(1440, 900)
      await renderExample(name, { tabMode: 'sidebar' })
      expect(
        await screen.findByRole(
          'heading',
          { name: 'Getting Started', level: 1 },
          { timeout: 20_000 }
        )
      ).toBeVisible()
      expect(screen.getByRole('banner')).toHaveTextContent('Acme')
      expect(
        screen.getByRole('button', { name: 'Getting Started' })
      ).toBeVisible()
    },
    30_000
  )

  it.each(['react-notebook-default', 'react-notebook-custom-controls'])(
    'hides the desktop sidebar section picker in %s navbar mode',
    async name => {
      await page.viewport(1440, 900)
      await renderExample(name, { tabMode: 'navbar' })
      await screen.findByRole('heading', { name: 'Getting Started', level: 1 })
      expect(
        screen.queryByRole('button', { name: 'Getting Started' })
      ).toBeNull()
    },
    30_000
  )

  it('passes the notebook mode to the frame and generated source', async () => {
    render(<ComponentPreview name="react-notebook-default" />)
    const frame = await screen.findByTitle('Basic notebook layout')
    await act(async () => {
      await userEvent.click(
        screen.getByRole('button', { name: 'Show controls' })
      )
      await userEvent.click(screen.getByRole('radio', { name: 'sidebar' }))
    })
    const params = new URL(
      frame.getAttribute('src') ?? '',
      window.location.href
    ).searchParams
    expect(JSON.parse(params.get('demoControls') ?? '{}')).toEqual({
      tabMode: 'sidebar'
    })
    await act(async () => {
      await userEvent.click(screen.getByRole('tab', { name: 'Code' }))
    })
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('tabMode="sidebar"')
    )
  }, 30_000)

  it('renders the reset password form with a preview token', async () => {
    const originalUrl = window.location.href
    const url = new URL(originalUrl)
    url.searchParams.set('token', 'preview-reset-token')
    window.history.replaceState(window.history.state, '', url)
    try {
      const { container } = await renderExample('react-auth-reset-password', {
        variant: 'secondary'
      })
      expect(
        await screen.findByLabelText(/^password$/i, {}, { timeout: 20_000 })
      ).toBeVisible()
      expect(container.querySelector('.card--secondary')).toBeVisible()
    } finally {
      window.history.replaceState(window.history.state, '', originalUrl)
    }
  }, 30_000)

  it('passes the reset-password variant and token to the frame and source', async () => {
    render(<ComponentPreview name="react-auth-reset-password" />)
    const frame = await screen.findByTitle('ResetPassword example')
    await act(async () => {
      await userEvent.click(
        screen.getByRole('button', { name: 'Show controls' })
      )
      await userEvent.click(
        screen.getByRole('button', { name: /default variant/i })
      )
      await userEvent.click(
        await screen.findByRole('option', { name: 'secondary' })
      )
    })
    const params = new URL(
      frame.getAttribute('src') ?? '',
      window.location.href
    ).searchParams
    expect(params.get('token')).toBe('preview-reset-token')
    expect(JSON.parse(params.get('demoControls') ?? '{}')).toEqual({
      variant: 'secondary'
    })
    await act(async () => {
      await userEvent.click(screen.getByRole('tab', { name: 'Code' }))
    })
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('variant="secondary"')
    )
  }, 30_000)
})
