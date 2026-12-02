import { render, screen } from '@testing-library/react'

import { Default } from '../../../demos/heroui-pro/data-grid/default'
import { additionalControls } from './additional-controls'
import {
  getInitialControlValues,
  renderDemoSource,
  setControlValue
} from './demo-controls'

const demos = [
  'pro-data-grid-default',
  'pro-data-grid-bulk-actions',
  'pro-data-grid-pinned-columns',
  'pro-data-grid-servers',
  'pro-data-grid-team-members',
  'pro-data-grid-virtualized',
  'pro-data-grid-sticky-header'
]

describe('data grid selection controls', () => {
  it('shows selection checkboxes initially and hides them when disabled', () => {
    const { rerender } = render(<Default showSelectionCheckboxes />)
    expect(screen.getAllByRole('checkbox').length).toBeGreaterThan(0)
    rerender(<Default showSelectionCheckboxes={false} />)
    expect(screen.queryAllByRole('checkbox')).toHaveLength(0)
  })

  it.each(demos)(
    'writes the selected checkbox visibility to %s',
    async name => {
      const entry = additionalControls[name]
      const initial = getInitialControlValues(entry.controls)
      expect(initial.showSelectionCheckboxes).toBe(true)
      const source = await entry.source()
      const code = renderDemoSource(
        source.default,
        entry.controls,
        setControlValue(
          entry.controls,
          initial,
          'showSelectionCheckboxes',
          false
        )
      )
      expect(code).toContain('showSelectionCheckboxes={false}')
    }
  )
})
