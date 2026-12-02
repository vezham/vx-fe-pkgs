import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { PressableFeedback } from '@vezham/react-pro-v3'

import { Default } from '../../../demos/heroui-pro/pressable-feedback/default'
import source from '../../../demos/heroui-pro/pressable-feedback/default.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

describe('ripple controls', () => {
  it('applies the selected duration to every ripple and displayed example', () => {
    const durations: unknown[] = []
    const visit = (node: ReactNode): void => {
      Children.forEach(node, child => {
        if (!isValidElement<{ children?: ReactNode; duration?: number }>(child))
          return
        if (child.type === PressableFeedback.Ripple)
          durations.push(child.props.duration)
        visit(child.props.children)
      })
    }
    visit(Default({ duration: 500 }))
    expect(durations).toEqual(Array(13).fill(500))

    const code = renderDemoSource(
      source,
      additionalControls['pro-pressable-feedback-default'].controls,
      { duration: 500 }
    )
    expect(code.match(/duration=\{500\}/g)).toHaveLength(13)
  })
})
