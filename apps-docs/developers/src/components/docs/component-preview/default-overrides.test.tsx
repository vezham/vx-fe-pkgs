import { isValidElement } from 'react'
import type { ComponentProps } from 'react'

import { Development } from '../../../demos/react/install-tabs/development'
import source from '../../../demos/react/install-tabs/development.tsx?raw'
import { additionalControls } from './additional-controls'
import {
  getChangedProps,
  getInitialControlValues,
  renderDemoSource,
  setControlValue
} from './demo-controls'

describe('controls with example-specific initial values', () => {
  it('forwards component defaults when the example starts with different values', () => {
    const controls =
      additionalControls['react-install-tabs-development'].controls
    const initial = getInitialControlValues(controls)
    const selected = setControlValue(
      controls,
      setControlValue(controls, initial, 'dev', false),
      'showIcons',
      true
    )
    const props = getChangedProps(controls, selected)
    expect(props).toEqual({ dev: false, showIcons: true })
    const wrapper = Development(props as ComponentProps<typeof Development>)
    const tabs = wrapper.props.children
    expect(isValidElement(tabs)).toBe(true)
    expect(tabs.props.dev).toBe(false)
    expect(tabs.props.showIcons).toBe(true)
    const code = renderDemoSource(source, controls, selected)
    expect(code).toContain('dev={false}')
    expect(code).toMatch(/\bshowIcons(?:\s|[/>])/)
  })

  it('also preserves a selected enum default', () => {
    const controls = {
      variant: {
        type: 'enum',
        options: ['primary', 'secondary'],
        default: 'primary',
        initial: 'secondary'
      }
    } as const
    expect(getChangedProps(controls, { variant: 'primary' })).toEqual({
      variant: 'primary'
    })
    expect(getChangedProps(controls, { variant: 'secondary' })).toEqual({
      variant: 'secondary'
    })
  })
})
