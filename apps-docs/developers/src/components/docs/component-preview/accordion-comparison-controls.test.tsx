import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { Accordion } from '@vezham/react-v3'
import type { AccordionProps } from '@vezham/react-v3'

import { Disabled } from '../../../demos/heroui/accordion/disabled'
import source from '../../../demos/heroui/accordion/disabled.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

describe('disabled accordion comparison controls', () => {
  it('applies styles to both accordions while preserving their disabled states', () => {
    const groups: AccordionProps[] = []
    const visit = (node: ReactNode): void => {
      Children.forEach(node, child => {
        if (!isValidElement<AccordionProps>(child)) return
        if (child.type === Accordion) groups.push(child.props)
        if (typeof child.props.children !== 'function')
          visit(child.props.children)
      })
    }
    visit(Disabled({ variant: 'surface', hideSeparator: true }))
    expect(groups).toHaveLength(2)
    expect(groups.map(group => group.isDisabled)).toEqual([true, undefined])
    expect(groups.map(group => group.variant)).toEqual(['surface', 'surface'])
    expect(groups.every(group => group.hideSeparator)).toBe(true)
    const code = renderDemoSource(
      source,
      additionalControls['accordion-disabled'].controls,
      {
        variant: 'surface',
        hideSeparator: true
      }
    )
    expect(code.match(/variant="surface"/g)).toHaveLength(2)
    expect(code.match(/\bhideSeparator\b/g)).toHaveLength(2)
  })
})
