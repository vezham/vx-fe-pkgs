import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ComponentLinks } from './index'

describe('component resource links', () => {
  it('renders no resources when the content has none', () => {
    const { container } = render(<ComponentLinks />)
    expect(container).toBeEmptyDOMElement()
  })

  it('shows the in-house source without an unrelated HeroUI chip', () => {
    render(
      <ComponentLinks
        links={{
          source:
            'https://github.com/vezham/vx-fe-pkgs/tree/HEAD/packages/core/react/src/lib-27/auth'
        }}
      />
    )
    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Source' })).toHaveAttribute(
      'href',
      expect.stringContaining('github.com/vezham/')
    )
    expect(screen.queryByRole('link', { name: /HeroUI/ })).toBeNull()
  })

  it('labels an explicit in-house reference independently', () => {
    render(<ComponentLinks sourceUrl="https://example.com/reference" />)
    expect(screen.getByRole('link', { name: 'Reference' })).toHaveAttribute(
      'href',
      'https://example.com/reference'
    )
  })

  it.each([
    ['HeroUI', 'https://heroui.com/docs/react/components/button'],
    ['HeroUI Pro', 'https://heroui.pro/docs/react/components/button']
  ] as const)('identifies the %s reference from its URL', (label, href) => {
    render(<ComponentLinks links={{ source: 'button' }} sourceUrl={href} />)
    expect(screen.getByRole('link', { name: label })).toHaveAttribute(
      'href',
      href
    )
  })
})
