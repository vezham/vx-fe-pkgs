import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { Meter } from '@vezham/react-v3'
import type { MeterProps } from '@vezham/react-v3'

import { Sizes } from '../../../demos/heroui/meter/sizes'
import source from '../../../demos/heroui/meter/sizes.tsx?raw'
import { additionalControls } from './additional-controls'
import {
  getChangedProps,
  getInitialControlValues,
  renderDemoSource
} from './demo-controls'

const valuesInDemo = (props: Partial<MeterProps>) => {
  const values: unknown[] = []
  const visit = (node: ReactNode): void => {
    Children.forEach(node, child => {
      if (!isValidElement<Partial<MeterProps>>(child)) return
      if (child.type === Meter) values.push(child.props.value)
      if (typeof child.props.children !== 'function')
        visit(child.props.children)
    })
  }
  visit(Sizes(props))
  return values
}

it('preserves the comparison until interaction and applies a returned default value', () => {
  const controls = additionalControls['meter-sizes'].controls
  const initial = getInitialControlValues(controls)
  expect(
    valuesInDemo(getChangedProps(controls, initial) as Partial<MeterProps>)
  ).toEqual([40, 60, 80])
  const touched = new Set(['value'])
  expect(
    valuesInDemo(
      getChangedProps(
        controls,
        { ...initial, value: 70 },
        touched
      ) as Partial<MeterProps>
    )
  ).toEqual([70, 70, 70])
  expect(
    valuesInDemo(
      getChangedProps(controls, initial, touched) as Partial<MeterProps>
    )
  ).toEqual([60, 60, 60])
  expect(
    renderDemoSource(source, controls, initial, touched).match(/value=\{60\}/g)
  ).toHaveLength(3)
})
