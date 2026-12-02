import { Children, isValidElement } from 'react'

import { Kbd } from '@vezham/react-v3'

import { Basic } from '../../../demos/heroui/kbd/basic'
import source from '../../../demos/heroui/kbd/basic.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

describe('keyboard controls', () => {
  it('applies the selected variant to all four examples and their source', () => {
    const example = Basic({ variant: 'light', children: null })
    const keys = Children.toArray(example.props.children).filter(
      child => isValidElement<{ variant?: string }>(child) && child.type === Kbd
    )
    expect(keys).toHaveLength(4)
    for (const key of keys)
      expect(
        isValidElement<{ variant?: string }>(key) && key.props.variant
      ).toBe('light')
    const code = renderDemoSource(
      source,
      additionalControls['kbd-basic'].controls,
      {
        variant: 'light'
      }
    )
    expect(code.match(/variant="light"/g)).toHaveLength(4)
  })
})
