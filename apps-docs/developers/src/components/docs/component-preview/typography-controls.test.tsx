import { Children, isValidElement } from 'react'

import { Typography } from '@vezham/react-v3'

import { Default } from '../../../demos/heroui/typography/default'
import source from '../../../demos/heroui/typography/default.tsx?raw'
import { additionalControls } from './additional-controls'
import { getInitialControlValues, renderDemoSource } from './demo-controls'

const samples = (props: Parameters<typeof Default>[0]) =>
  Children.toArray(Default(props).props.children).filter(
    child => isValidElement(child) && child.type === Typography
  )

describe('typography comparison controls', () => {
  it('preserves the muted sample initially and changes every sample when selected', () => {
    const controls = additionalControls['typography-default'].controls
    expect(getInitialControlValues(controls).color).toBeUndefined()
    const initial = samples({})
    expect(initial).toHaveLength(7)
    expect(
      isValidElement<{ color?: string }>(initial[5]) && initial[5].props.color
    ).toBe('muted')
    for (const sample of samples({ color: 'default', align: 'center' })) {
      expect(
        isValidElement<{ color?: string; align?: string }>(sample) &&
          sample.props.color
      ).toBe('default')
      expect(
        isValidElement<{ color?: string; align?: string }>(sample) &&
          sample.props.align
      ).toBe('center')
    }
    const code = renderDemoSource(source, controls, {
      color: 'default',
      align: 'center'
    })
    expect(code.match(/color="default"/g)).toHaveLength(7)
    expect(code.match(/align="center"/g)).toHaveLength(7)
  })
})
