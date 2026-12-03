import { EmailComposer } from '@vezham/email-react/editor'
import { EmailNode } from '@vezham/email-react/editor/extensions'

const Callout = EmailNode.create({
  name: 'callout',
  group: 'block',
  content: 'inline*',

  parseHTML() {
    return [{ tag: 'div[data-callout]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      {
        ...HTMLAttributes,
        'data-callout': '',
        style:
          'padding: 12px 16px; background: #f4f4f5; border-left: 3px solid #18181b; border-radius: 4px; margin: 8px 0;'
      },
      0
    ]
  },

  renderToEmail({ children, style }) {
    return (
      <div
        style={{
          ...style,
          padding: '12px 16px',
          backgroundColor: '#f4f4f5',
          borderLeft: '3px solid #1c1c1c',
          borderRadius: '4px',
          margin: '8px 0'
        }}>
        {children}
      </div>
    )
  }
})
const extensions = [Callout]

export const Example = (props: { editable?: boolean }) => {
  return (
    <EmailComposer
      initialContent={
        '<div data-callout>New reports are available in your workspace.</div>'
      }
      extensions={extensions}
      {...props}
    />
  )
}
