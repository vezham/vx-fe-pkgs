import { EmailComposer } from '@vezham/email-react/editor'

export const Example = (props: { editable?: boolean }) => {
  return (
    <EmailComposer
      initialContent={
        '<p>Build a product update by inserting a heading and a section.</p><p></p>'
      }
      {...props}
    />
  )
}
