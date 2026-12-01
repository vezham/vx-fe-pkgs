import { describe, expect, it } from 'vitest'

import { getEmailStyling } from './email-styling'

describe('email styling', () => {
  it('merges custom colors and classes with the shared defaults', () => {
    const result = getEmailStyling(
      { light: { primary: '#123456' }, dark: { background: '#111111' } },
      { card: 'custom-card', button: 'custom-button', title: 'custom-title' }
    )
    expect(result.colors.light).toMatchObject({
      background: '#F5F5F5',
      primary: '#123456',
      primaryForeground: '#FCFCFC'
    })
    expect(result.colors.dark).toMatchObject({
      background: '#111111',
      primary: '#0584F6'
    })
    expect(result.classNames.card).toContain('custom-card')
    expect(result.classNames.button).toContain('custom-button')
    expect(result.classNames.title).toBe('custom-title')
  })

  it('does not add button styling to OTP emails', () => {
    const result = getEmailStyling(undefined, { button: 'custom' }, false)
    expect(result.classNames.button).toBe('custom')
    expect(result.classNames.card).toContain('rounded-3xl')
  })
})
