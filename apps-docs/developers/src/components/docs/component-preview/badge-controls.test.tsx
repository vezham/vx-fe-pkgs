import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { Badge } from '@vezham/react-v3'
import type { BadgeProps } from '@vezham/react-v3'

import { BadgeBasic } from '../../../demos/heroui/badge/basic'
import source from '../../../demos/heroui/badge/basic.tsx?raw'
import { additionalControls } from './additional-controls'
import {
  getChangedProps,
  getInitialControlValues,
  renderDemoSource
} from './demo-controls'

const badges = (props: Partial<BadgeProps>) => {
  const found: Partial<BadgeProps>[] = []
  const visit = (node: ReactNode): void => {
    Children.forEach(node, child => {
      if (
        !isValidElement<Partial<BadgeProps> & { children?: ReactNode }>(child)
      )
        return
      if (child.type === Badge) found.push(child.props)
      visit(child.props.children)
    })
  }
  visit(BadgeBasic(props))
  return found
}

describe('badge comparison controls', () => {
  it('preserves initial differences and applies selected props to every badge', () => {
    const controls = additionalControls['badge-basic'].controls
    const initial = getInitialControlValues(controls)
    const first = badges(
      getChangedProps(controls, initial) as Partial<BadgeProps>
    )
    expect(first.map(badge => badge.color)).toEqual([
      'danger',
      'accent',
      'success'
    ])
    expect(first.map(badge => badge.size)).toEqual(['sm', 'sm', 'sm'])
    expect(first[2].placement).toBe('bottom-right')
    const medium = badges(
      getChangedProps(controls, {
        ...initial,
        size: 'md'
      }) as Partial<BadgeProps>
    )
    expect(medium.map(badge => badge.size)).toEqual([
      undefined,
      undefined,
      undefined
    ])

    const values = {
      ...initial,
      color: 'default',
      placement: 'top-left',
      size: 'lg'
    }
    const changed = badges(
      getChangedProps(controls, values) as Partial<BadgeProps>
    )
    expect(changed.map(badge => badge.color)).toEqual(Array(3).fill('default'))
    expect(changed.map(badge => badge.placement)).toEqual(
      Array(3).fill('top-left')
    )
    expect(changed.map(badge => badge.size)).toEqual(Array(3).fill('lg'))
    const code = renderDemoSource(source, controls, values)
    expect(code.match(/color="default"/g)).toHaveLength(3)
    expect(code.match(/placement="top-left"/g)).toHaveLength(3)
    expect(code.match(/size="lg"/g)).toHaveLength(3)
  })
})
