import type { Node } from '@vezham/docs-core/page-tree'
import { SidebarGroup } from '@vezham/react/components/sidebar-group'

type Props = {
  docsBase: string
  nodes: Node[]
  prefix: string
}

export const filterPlatformPageTree = (props: Props): Node[] =>
  SidebarGroup.filterTree({ ...props, excludeSeparators: true })
