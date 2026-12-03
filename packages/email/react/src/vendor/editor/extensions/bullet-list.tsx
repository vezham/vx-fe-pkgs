import type { BulletListOptions } from '@tiptap/extension-bullet-list';
import BulletListBase from '@tiptap/extension-bullet-list';
import { EmailNode } from '../core/serializer/email-node.js';
import { inlineCssToJs } from '../utils/styles.js';

export const BulletList: EmailNode<BulletListOptions, any> = EmailNode.from(
  BulletListBase,
  ({ children, node, style }) => (
    <ul
      className={node.attrs?.class || undefined}
      style={{
        ...style,
        ...inlineCssToJs(node.attrs?.style),
      }}
    >
      {children}
    </ul>
  ),
);
