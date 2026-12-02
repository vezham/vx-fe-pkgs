import { render, screen } from '@testing-library/react'

import { Disabled } from '../../../demos/heroui-pro/context-menu/disabled'
import source from '../../../demos/heroui-pro/context-menu/disabled.tsx?raw'
import { additionalControls } from './additional-controls'
import {
  getInitialControlValues,
  renderDemoSource,
  setControlValue
} from './demo-controls'

describe('disabled context menu controls', () => {
  it('keeps the explanatory label in sync with the menu state', () => {
    const { rerender } = render(<Disabled isDisabled />)
    expect(screen.getByText('Right-click here (disabled)')).toBeInTheDocument()
    rerender(<Disabled isDisabled={false} />)
    expect(screen.getByText('Right-click here')).toBeInTheDocument()
    expect(
      screen.queryByText('Right-click here (disabled)')
    ).not.toBeInTheDocument()
  })

  it('produces self-contained source for both control states', () => {
    const controls = additionalControls['pro-context-menu-disabled'].controls
    const initial = getInitialControlValues(controls)
    for (const [values, label] of [
      [initial, '<TriggerLabel />'],
      [
        setControlValue(controls, initial, 'isDisabled', false),
        '<TriggerLabel isDisabled={false} />'
      ]
    ] as const) {
      const code = renderDemoSource(source, controls, values)
      expect(code).not.toMatch(/\bprops\b/)
      expect(code).toContain(label)
    }
  })
})
