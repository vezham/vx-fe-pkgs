import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { Simple } from '../../../demos/heroui/toast/simple'
import source from '../../../demos/heroui/toast/simple.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

const calls = vi.hoisted(() => ({
  default: vi.fn(),
  success: vi.fn(),
  info: vi.fn(),
  warning: vi.fn(),
  danger: vi.fn()
}))

vi.mock('@vezham/react-v3', () => ({
  Button: () => null,
  toast: Object.assign(calls.default, {
    success: calls.success,
    info: calls.info,
    warning: calls.warning,
    danger: calls.danger
  })
}))

const pressButtons = (node: ReactNode): void => {
  Children.forEach(node, child => {
    if (!isValidElement<{ children?: ReactNode; onPress?: () => void }>(child))
      return
    child.props.onPress?.()
    pressButtons(child.props.children)
  })
}

describe('simple toast controls', () => {
  it('applies the timeout to every toast and its displayed source', () => {
    pressButtons(Simple({ timeout: 5000 }))
    for (const call of Object.values(calls))
      expect(call).toHaveBeenCalledWith(expect.any(String), { timeout: 5000 })

    const code = renderDemoSource(
      source,
      additionalControls['toast-simple'].controls,
      {
        timeout: 5000
      }
    )
    expect(code.match(/timeout: 5000/g)).toHaveLength(5)
    expect(code).not.toContain('...props')
  })
})
