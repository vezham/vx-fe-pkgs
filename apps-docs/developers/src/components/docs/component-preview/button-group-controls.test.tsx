import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { ButtonGroup } from '@vezham/react-v3'
import type { ButtonGroupProps } from '@vezham/react-v3'

import { Basic } from '../../../demos/heroui/button-group/basic'
import source from '../../../demos/heroui/button-group/basic.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

const groups = (props: Partial<ButtonGroupProps>) => {
  const found: Partial<ButtonGroupProps>[] = []
  const visit = (node: ReactNode): void => {
    Children.forEach(node, child => {
      if (
        !isValidElement<Partial<ButtonGroupProps> & { children?: ReactNode }>(
          child
        )
      )
        return
      if (child.type === ButtonGroup) found.push(child.props)
      visit(child.props.children)
    })
  }
  visit(Basic(props))
  return found
}

describe('button group comparison controls', () => {
  it('preserves original variants and applies selected props to every group', () => {
    const initial = groups({})
    expect(initial).toHaveLength(10)
    expect(initial[0].variant).toBeUndefined()
    expect(initial.slice(1).map(group => group.variant)).toEqual(
      Array(9).fill('tertiary')
    )

    const changed = groups({ variant: 'primary', size: 'lg', isDisabled: true })
    expect(changed.map(group => group.variant)).toEqual(
      Array(10).fill('primary')
    )
    expect(changed.map(group => group.size)).toEqual(Array(10).fill('lg'))
    expect(changed.every(group => group.isDisabled)).toBe(true)
    const controls = additionalControls['button-group-basic'].controls
    const code = renderDemoSource(source, controls, {
      variant: 'primary',
      size: 'lg',
      isDisabled: true
    })
    expect(code.match(/variant="primary"/g)).toHaveLength(10)
    expect(code.match(/size="lg"/g)).toHaveLength(10)
    expect(code.match(/\bisDisabled\b/g)).toHaveLength(10)
  })
})
