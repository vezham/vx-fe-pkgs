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
    render(
      <NotebookDocsLayout
        tree={{ name: 'Docs', children: [] }}
        sidebar={{ components: { Folder } }}>
        Content
      </NotebookDocsLayout>
    )
    expect(notebook.mock.calls[0]?.[0]).toMatchObject({
      sidebar: { components: { Folder } }
    })
  })
})
