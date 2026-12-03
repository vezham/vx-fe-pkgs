import type { BlockquoteOptions } from '@tiptap/extension-blockquote';
import BlockquoteBase from '@tiptap/extension-blockquote';
import { EmailNode } from '../core/serializer/email-node.js';
import { getTextAlignment } from '../utils/get-text-alignment.js';
import { inlineCssToJs } from '../utils/styles.js';

export const Blockquote: EmailNode<BlockquoteOptions, any> = EmailNode.from(
  BlockquoteBase,
  ({ children, node, style }) => (
    <blockquote
      className={node.attrs?.class || undefined}
      style={{
        ...style,
        ...inlineCssToJs(node.attrs?.style),
        ...getTextAlignment(node.attrs?.align || node.attrs?.alignment),
      }}
    >
      {children}
    </blockquote>
  ),
);
