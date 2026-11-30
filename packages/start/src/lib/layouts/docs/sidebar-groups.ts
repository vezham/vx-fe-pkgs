import type { Folder, Node } from '@vezham/docs-core/page-tree'

// vx-bot/NOTE: Content metadata also expresses groups as separators followed by pages.
export const groupSidebarSections = (nodes: readonly Node[]): Node[] => {
  const result: Node[] = []
  let group: Folder | undefined

  for (const node of nodes) {
    if (node.type === 'separator' && node.name != null) {
      group = {
        ...node,
        type: 'folder',
        name: node.name,
        root: false,
        defaultOpen: true,
        children: []
      }
      result.push(group)
      continue
    }

    const item =
      node.type === 'folder'
        ? {
            ...node,
            index: undefined,
            children: groupSidebarSections([
              ...(node.index &&
              !node.children.some(
                child => child.type === 'page' && child.url === node.index?.url
              )
                ? [node.index]
                : []),
              ...node.children
            ])
          }
        : node
    if (group) group.children.push(item)
    else result.push(item)
  }

  return result
}
