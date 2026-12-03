import type { ListItemOptions } from '@tiptap/extension-list-item';
import ListItemBase from '@tiptap/extension-list-item';
import { EmailNode } from '../core/serializer/email-node.js';
import { getTextAlignment } from '../utils/get-text-alignment.js';
import { inlineCssToJs } from '../utils/styles.js';

export const ListItem: EmailNode<ListItemOptions, any> = EmailNode.from(
  ListItemBase,
  ({ children, node, style }) => (
    <li
      className={node.attrs?.class || undefined}
      style={{
        ...style,
        ...inlineCssToJs(node.attrs?.style),
        ...getTextAlignment(node.attrs?.align || node.attrs?.alignment),
      }}
    >
      {children}
    </li>
  ),
);
