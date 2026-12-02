import { Children, isValidElement } from 'react'

import { ItemCardGroup } from '@vezham/react-pro-v3'

import { DeveloperSettings } from '../../../demos/heroui-pro/item-card-group/developer-settings'
import source from '../../../demos/heroui-pro/item-card-group/developer-settings.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

describe('item card group controls', () => {
  it('applies layout to both sections and their displayed source', () => {
    const example = DeveloperSettings({ layout: 'grid' })
    const sections = Children.toArray(example.props.children).filter(
      child =>
        isValidElement<{ layout?: string }>(child) &&
        child.type === ItemCardGroup
    )
    expect(sections).toHaveLength(2)
    for (const section of sections)
      expect(
        isValidElement<{ layout?: string }>(section) && section.props.layout
      ).toBe('grid')
    const code = renderDemoSource(
      source,
      additionalControls['pro-item-card-group-developer-settings'].controls,
      { layout: 'grid' }
    )
    expect(code.match(/layout="grid"/g)).toHaveLength(2)
  })
})
