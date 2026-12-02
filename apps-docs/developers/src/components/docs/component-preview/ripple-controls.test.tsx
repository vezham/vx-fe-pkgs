import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { PressableFeedback } from '@vezham/react-pro-v3'

import { Default } from '../../../demos/heroui-pro/pressable-feedback/default'
import source from '../../../demos/heroui-pro/pressable-feedback/default.tsx?raw'
import { WithRipple } from '../../../demos/heroui-pro/pressable-feedback/with-ripple'
import rippleSource from '../../../demos/heroui-pro/pressable-feedback/with-ripple.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

describe('ripple controls', () => {
  it.each([
    ['default', Default, source, 13],
    ['with-ripple', WithRipple, rippleSource, 14]
  ] as const)(
    'applies duration to all ripples in %s',
    (name, Demo, codeSource, count) => {
      const durations: unknown[] = []
      const visit = (node: ReactNode): void => {
        Children.forEach(node, child => {
          if (
            !isValidElement<{ children?: ReactNode; duration?: number }>(child)
          )
            return
          if (child.type === PressableFeedback.Ripple)
            durations.push(child.props.duration)
          visit(child.props.children)
        })
      }
      visit(Demo({ duration: 500 }))
      expect(durations).toEqual(Array(count).fill(500))

      const code = renderDemoSource(
        codeSource,
        additionalControls[`pro-pressable-feedback-${name}`].controls,
        { duration: 500 }
      )
      expect(code.match(/duration=\{500\}/g)).toHaveLength(count)
    }
  )
})
