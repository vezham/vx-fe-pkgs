import { additionalControls } from './additional-controls'
import {
  getChangedProps,
  getInitialControlValues,
  renderDemoSource,
  setControlValue
} from './demo-controls'

describe('unsettable example controls', () => {
  it.each([
    ['pro-list-view-default', 'selectionMode', 'multiple'],
    ['pro-loader-default', 'size', 'lg'],
    ['react-bento-default', 'headingAs', 'h3'],
    ['react-card-gallery-default', 'headingAs', 'h3']
  ])(
    'restores the component default in %s',
    async (name, prop, initialValue) => {
      const entry = additionalControls[name]
      const initial = getInitialControlValues(entry.controls)
      expect(initial[prop]).toBe(initialValue)
      const source = (await entry.source()).default
      expect(renderDemoSource(source, entry.controls, initial)).toContain(
        `${prop}="${initialValue}"`
      )

      const unset = setControlValue(entry.controls, initial, prop, undefined)
      expect(getChangedProps(entry.controls, unset)).not.toHaveProperty(prop)
      expect(renderDemoSource(source, entry.controls, unset)).not.toMatch(
        new RegExp(`\\b${prop}=`)
      )
    }
  )
})
