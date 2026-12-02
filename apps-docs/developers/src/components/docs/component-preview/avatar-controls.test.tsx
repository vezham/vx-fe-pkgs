import { Children, isValidElement } from 'react'

import { Avatar } from '@vezham/react-v3'

import { Basic } from '../../../demos/heroui/avatar/basic'
import source from '../../../demos/heroui/avatar/basic.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

describe('basic avatar controls', () => {
  it('applies the selected size to each avatar and its displayed source', () => {
    const example = Basic({ size: 'lg' })
    const avatars = Children.toArray(example.props.children).filter(
      child => isValidElement<{ size?: string }>(child) && child.type === Avatar
    )
    expect(avatars).toHaveLength(3)
    for (const avatar of avatars) {
      expect(
        isValidElement<{ size?: string }>(avatar) && avatar.props.size
      ).toBe('lg')
    }
    const code = renderDemoSource(
      source,
      additionalControls['avatar-basic'].controls,
      {
        size: 'lg'
      }
    )
    expect(code.match(/size="lg"/g)).toHaveLength(3)
  })
})
