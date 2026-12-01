import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { EmailHead } from './email-head'

describe('EmailHead', () => {
  it('retains color metadata, custom styles, and head content', () => {
    const html = renderToStaticMarkup(
      <EmailHead colors={{ light: { primary: '#123456' } }} darkMode={false}>
        <meta name="custom" content="value" />
      </EmailHead>
    )
    expect(html).toContain('name="color-scheme"')
    expect(html).toContain('name="supported-color-schemes"')
    expect(html).toContain('#123456')
    expect(html).toContain('name="custom"')
  })
})
