import { render } from '@testing-library/react'

import { Default } from '../../../demos/heroui-pro/text-shimmer/default'
import source from '../../../demos/heroui-pro/text-shimmer/default.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

describe('text shimmer controls', () => {
  it('updates the first example and preserves the second example', () => {
    const { container } = render(
      <Default children="Working..." className="text-muted" />
    )
    const shimmers = container.querySelectorAll('[data-slot="text-shimmer"]')
    expect(shimmers).toHaveLength(2)
    expect(shimmers[0]).toHaveClass('text-muted')
    expect(shimmers[0]).toHaveTextContent('Working...')
    expect(shimmers[1]).toHaveTextContent('Generating response...')
    expect(shimmers[1]).not.toHaveClass('text-muted')

    const code = renderDemoSource(
      source,
      additionalControls['pro-text-shimmer-default'].controls,
      {
        children: 'Working...',
        className: 'text-muted'
      }
    )
    expect(code).toContain('className="text-muted"')
    expect(code).toContain('Working...')
    expect(code).toContain('Generating response...')
  })
})
