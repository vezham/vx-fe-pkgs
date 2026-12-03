import { RouterProvider, createMemoryHistory } from '@tanstack/react-router'
import { act, render, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'

import { createRouter } from '@vezham/start/router/tanstack'

import '../src/app/global.css'
import { routeTree } from '../src/routeTree.gen'

describe('document-root route', () => {
  it('renders the Pro Chat Attachment page and controls', async () => {
    const router = createRouter({
      history: createMemoryHistory({
        initialEntries: ['/docs/ui/react-pro-v3/web/components/chat-attachment']
      }),
      routeTree
    })
    await router.load()
    render(<RouterProvider router={router} />, {
      container: document as unknown as HTMLElement
    })
    expect(
      await screen.findByRole(
        'heading',
        { name: 'Chat Attachment', level: 1 },
        { timeout: 30_000 }
      )
    ).toBeVisible()
    const element = document.querySelector<HTMLElement>(
      '[data-component-preview="pro-chat-attachment-default"]'
    )
    if (!element) throw new Error('Missing preview')
    const preview = within(element)
    await act(async () => {
      await userEvent.click(
        preview.getByRole('button', { name: 'Show controls' })
      )
    })
    expect(
      preview.getByRole('group', { name: 'Example controls' })
    ).toBeVisible()
    await waitFor(() =>
      expect(preview.queryByText('Loading example…')).not.toBeInTheDocument()
    )
    expect(
      preview.queryByText('This preview could not load.')
    ).not.toBeInTheDocument()
    await act(async () => {
      await userEvent.fill(preview.getByLabelText('name'), 'report.pdf')
    })
    expect(await preview.findByText('report.pdf')).toBeInTheDocument()
    await act(async () => {
      await userEvent.click(preview.getByRole('tab', { name: 'Code' }))
    })
    await waitFor(() =>
      expect(
        preview.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('name="report.pdf"')
    )
  }, 60_000)

  it('renders the Auth sign-in page and its controls', async () => {
    const router = createRouter({
      history: createMemoryHistory({
        initialEntries: ['/docs/ui/auth/web/components/auth/sign-in']
      }),
      routeTree
    })
    await router.load()
    render(<RouterProvider router={router} />, {
      container: document as unknown as HTMLElement
    })
    expect(
      await screen.findByRole(
        'heading',
        { name: '<Auth.SignIn />', level: 1 },
        { timeout: 30_000 }
      )
    ).toBeVisible()
    const element = document.querySelector<HTMLElement>(
      '[data-component-preview="react-auth-sign-in"]'
    )
    if (!element) throw new Error('Missing Auth preview')
    element.scrollIntoView({ block: 'center' })
    const preview = within(element)
    await preview.findByRole('textbox', { name: /email/i }, { timeout: 20_000 })
    await act(async () => {
      await userEvent.click(
        preview.getByRole('button', { name: 'Show controls' })
      )
      await userEvent.click(preview.getByRole('radio', { name: 'top' }))
    })
    const email = preview.getByRole('textbox', { name: /email/i })
    const social = preview.getByRole('button', { name: /google/i })
    expect(
      social.compareDocumentPosition(email) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    await act(async () => {
      await userEvent.click(preview.getByRole('tab', { name: 'Code' }))
    })
    await waitFor(() =>
      expect(
        preview.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('socialPosition="top"')
    )
  }, 60_000)
})
