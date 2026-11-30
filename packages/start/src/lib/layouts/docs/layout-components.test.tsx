import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { SidebarGroup } from '@vezham/react/components/sidebar-group'

import { NotebookDocsLayout } from './layout-components'

const notebook = vi.hoisted(() => vi.fn<(props: unknown) => null>(() => null))

vi.mock('@vezham/docs-react/layouts/notebook', () => ({
  DocsLayout: notebook
}))

describe('notebook sidebar', () => {
  beforeEach(() => notebook.mockClear())

  it('uses SidebarGroup by default while preserving other sidebar options', () => {
    const footer = () => null
    render(
      <NotebookDocsLayout
        tree={{ name: 'Docs', children: [] }}
        sidebar={{ footer }}>
        Content
      </NotebookDocsLayout>
    )
    expect(notebook.mock.calls[0]?.[0]).toMatchObject({
      sidebar: { footer, components: { Folder: SidebarGroup } }
    })
  })

  it('honors an explicitly supplied folder renderer', () => {
    const Folder = () => null
    const tree = {
      name: 'Docs',
      children: [{ type: 'separator' as const, name: 'Section' }]
    }
    render(
      <NotebookDocsLayout tree={tree} sidebar={{ components: { Folder } }}>
        Content
      </NotebookDocsLayout>
    )
    expect(notebook.mock.calls[0]?.[0]).toMatchObject({
      sidebar: { components: { Folder } }
    })
    expect(notebook.mock.calls[0]?.[0]).toMatchObject({ tree })
  })

  it('converts content separators into collapsible folders and keeps folder index links', () => {
    const tree = {
      name: 'Docs',
      children: [
        { type: 'page' as const, name: 'Overview', url: '/docs' },
        { type: 'separator' as const, name: 'Buttons', icon: 'icon' },
        { type: 'page' as const, name: 'Button', url: '/docs/button' },
        { type: 'separator' as const, name: 'Forms' },
        {
          type: 'folder' as const,
          name: 'Inputs',
          index: {
            type: 'page' as const,
            name: 'Inputs overview',
            url: '/docs/inputs'
          },
          children: [
            { type: 'page' as const, name: 'Text', url: '/docs/inputs/text' }
          ]
        }
      ]
    }
    const original = structuredClone(tree)
    render(<NotebookDocsLayout tree={tree}>Content</NotebookDocsLayout>)
    expect(notebook.mock.calls[0]?.[0]).toMatchObject({
      tree: {
        children: [
          { type: 'page', url: '/docs' },
          {
            type: 'folder',
            name: 'Buttons',
            icon: 'icon',
            defaultOpen: true,
            children: [{ type: 'page', url: '/docs/button' }]
          },
          {
            type: 'folder',
            name: 'Forms',
            children: [
              {
                type: 'folder',
                name: 'Inputs',
                index: undefined,
                children: [
                  { type: 'page', url: '/docs/inputs' },
                  { type: 'page', url: '/docs/inputs/text' }
                ]
              }
            ]
          }
        ]
      }
    })
    expect(tree).toEqual(original)
  })
})
