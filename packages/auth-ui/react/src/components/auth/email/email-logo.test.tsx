import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { EmailLogo } from './email-logo'

describe('EmailLogo', () => {
  it('renders a single image with the supplied alt text and class', () => {
    const html = renderToStaticMarkup(
      <EmailLogo
        logoURL="https://example.com/logo.png"
        alt="Example"
        className="custom-logo"
      />
    )
    expect(html).toContain('src="https://example.com/logo.png"')
    expect(html).toContain('alt="Example"')
    expect(html).toContain('custom-logo')
    expect(html).not.toContain('logo-dark')
  })

  it('renders light and dark images when both URLs are supplied', () => {
    const html = renderToStaticMarkup(
      <EmailLogo
        logoURL={{ light: 'light.png', dark: 'dark.png' }}
        alt="Example"
      />
    )
    expect(html).toContain('src="light.png"')
    expect(html).toContain('src="dark.png"')
    expect(html).toContain('logo-light')
    expect(html).toContain('logo-dark')
  })

  it('renders nothing when no logo is supplied', () => {
    expect(renderToStaticMarkup(<EmailLogo alt="Example" />)).toBe('')
  })
})
