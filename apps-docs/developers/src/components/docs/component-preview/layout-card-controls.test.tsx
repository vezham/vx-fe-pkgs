import { Children, isValidElement } from 'react'
import type { ReactNode } from 'react'

import { Bento } from '@vezham/react/layouts/bento'
import { CardGallery } from '@vezham/react/layouts/card-gallery'

import { Default as BentoDemo } from '../../../demos/react/bento/default'
import bentoSource from '../../../demos/react/bento/default.tsx?raw'
import { Default as GalleryDemo } from '../../../demos/react/card-gallery/default'
import gallerySource from '../../../demos/react/card-gallery/default.tsx?raw'
import { additionalControls } from './additional-controls'
import { renderDemoSource } from './demo-controls'

describe('layout card heading controls', () => {
  it.each([
    ['react-bento-default', BentoDemo, Bento.Card, bentoSource, 2],
    [
      'react-card-gallery-default',
      GalleryDemo,
      CardGallery.Card,
      gallerySource,
      3
    ]
  ] as const)(
    'applies the heading to all cards in %s',
    (name, Demo, Card, source, count) => {
      const headings: unknown[] = []
      const visit = (node: ReactNode): void => {
        Children.forEach(node, child => {
          if (
            !isValidElement<{ children?: ReactNode; headingAs?: string }>(child)
          )
            return
          if (child.type === Card) headings.push(child.props.headingAs)
          visit(child.props.children)
        })
      }
      visit(Demo({ headingAs: 'h2' }))
      expect(headings).toEqual(Array(count).fill('h2'))
      const code = renderDemoSource(source, additionalControls[name].controls, {
        headingAs: 'h2'
      })
      expect(code.match(/headingAs="h2"/g)).toHaveLength(count)
    }
  )
})
