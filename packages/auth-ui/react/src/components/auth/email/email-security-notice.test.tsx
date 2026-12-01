import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { EmailSecurityNotice } from './email-security-notice'

describe('EmailSecurityNotice', () => {
  const warning = 'Contact support {supportEmail} to secure your account.'

  it('renders the support email as a link and substitutes the app name', () => {
    const html = renderToStaticMarkup(
      <EmailSecurityNotice
        appName="Example"
        sentBy="Sent by {appName}"
        supportEmail="help@example.com"
        warning={warning}
      />
    )
    expect(html).toContain('Sent by Example')
    expect(html).toContain('href="mailto:help@example.com"')
    expect(html).toContain('to secure your account.')
  })

  it('removes the placeholder cleanly when there is no support email', () => {
    const html = renderToStaticMarkup(
      <EmailSecurityNotice sentBy="Sent by {appName}" warning={warning} />
    )
    expect(html).toContain('Contact support to secure your account.')
    expect(html).not.toContain('mailto:')
    expect(html).not.toContain('{supportEmail}')
  })
})
