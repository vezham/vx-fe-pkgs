import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { Separator } from '@vezham/react-v3'
import type { SeparatorProps } from '@vezham/react-v3'

import { Basic } from '../../../demos/heroui/separator/basic'
import source from '../../../demos/heroui/separator/basic.tsx?raw'
import { additionalControls } from './additional-controls'
import { getInitialControlValues, renderDemoSource } from './demo-controls'

const separators = (props: Partial<SeparatorProps>) => {
  const found: Partial<SeparatorProps>[] = []
  const visit = (node: ReactNode): void => {
    Children.forEach(node, child => {
      if (
        !isValidElement<Partial<SeparatorProps> & { children?: ReactNode }>(
          child
        )
      )
        return
      if (child.type === Separator) found.push(child.props)
      visit(child.props.children)
    })
  }
  visit(Basic(props))
  return found
}

describe('separator comparison controls', () => {
  it('keeps mixed orientations initially and applies explicit selections to all', () => {
    const controls = additionalControls['separator-basic'].controls
    expect(getInitialControlValues(controls).orientation).toBeUndefined()
    expect(separators({}).map(item => item.orientation)).toEqual([
      undefined,
      'vertical',
      'vertical'
    ])
    const changed = separators({
      orientation: 'horizontal',
      variant: 'secondary',
      isDecorative: true
    })
    expect(changed.map(item => item.orientation)).toEqual(
      Array(3).fill('horizontal')
    )
    expect(changed.map(item => item.variant)).toEqual(
      Array(3).fill('secondary')
    )
    expect(changed.every(item => item.isDecorative)).toBe(true)
    const code = renderDemoSource(source, controls, {
      orientation: 'horizontal',
      variant: 'secondary',
      isDecorative: true
    })
    expect(code.match(/orientation="horizontal"/g)).toHaveLength(3)
    expect(code.match(/variant="secondary"/g)).toHaveLength(3)
  })
})
