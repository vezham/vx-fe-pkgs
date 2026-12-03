import { act, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'

import { ComponentPreview } from '../src/components/docs/component-preview'

const activate = async (element: HTMLElement) => {
  await act(async () => {
    element.focus()
    await userEvent.keyboard('{Enter}')
  })
}

describe('documentation preview controls', () => {
  it('updates the HeroUI button and generated source', async () => {
    render(<ComponentPreview name="button-basic" />)
    await screen.findByRole('button', { name: 'Click me' }, { timeout: 20_000 })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    const disabled = screen.getByRole('switch', { name: 'isDisabled' })
    await act(async () => {
      disabled.focus()
      await userEvent.keyboard(' ')
    })
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Click me' })).toBeDisabled()
    )
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('isDisabled')
    )
  }, 30_000)

  it('changes and resets a Pro attachment name', async () => {
    render(<ComponentPreview name="pro-chat-attachment-default" />)
    await screen.findByText('screenshot.png', {}, { timeout: 20_000 })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await act(async () => {
      await userEvent.fill(screen.getByLabelText('name'), 'report.pdf')
    })
    await screen.findByText('report.pdf')
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('name="report.pdf"')
    )
    await activate(screen.getByRole('tab', { name: 'Preview' }))
    await activate(screen.getByRole('button', { name: 'Reset' }))
    await screen.findByText('screenshot.png')
  }, 30_000)

  it('moves Auth social sign-in options and updates the source', async () => {
    render(<ComponentPreview name="react-auth-sign-in" />)
    await screen.findAllByText('Sign In', {}, { timeout: 20_000 })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await activate(screen.getByRole('radio', { name: 'top' }))
    const email = screen.getByRole('textbox', { name: /email/i })
    const social = screen.getByRole('button', { name: /google/i })
    await waitFor(() =>
      expect(
        social.compareDocumentPosition(email) & Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy()
    )
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('socialPosition="top"')
    )
  }, 30_000)
})
