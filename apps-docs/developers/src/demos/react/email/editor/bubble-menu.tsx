import { EmailComposer } from '@vezham/email-react/editor'

export const Example = (props: { editable?: boolean }) => {
  return (
    <EmailComposer
      initialContent={
        '<p>Select part of this paragraph to try bold, italic, and underline.</p>'
      }
      {...props}
    />
  )
}
