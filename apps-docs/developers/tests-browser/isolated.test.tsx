import {
  RouterContextProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter
} from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { RootProvider } from '@vezham/docs-react/provider/tanstack'

import '../src/app/global.css'
import { IsolatedExample } from '../src/components/docs/isolated-example'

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
      await renderExample(name, { tabMode: 'sidebar' })
      expect(
        await screen.findByRole(
          'heading',
          { name: 'Getting Started', level: 1 },
          { timeout: 20_000 }
        )
      ).toBeVisible()
      expect(screen.getByRole('banner')).toHaveTextContent('Acme')
    },
    30_000
  )

  it('renders the reset password form with a preview token', async () => {
    const originalUrl = window.location.href
    const url = new URL(originalUrl)
    url.searchParams.set('token', 'preview-reset-token')
    window.history.replaceState(window.history.state, '', url)
    try {
      await renderExample('react-auth-reset-password', {})
      expect(
        await screen.findByLabelText(/^password$/i, {}, { timeout: 20_000 })
      ).toBeVisible()
    } finally {
      window.history.replaceState(window.history.state, '', originalUrl)
    }
  }, 30_000)
})
