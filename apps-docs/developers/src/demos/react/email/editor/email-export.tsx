import { EmailComposer } from '@vezham/email-react/editor'

export const Example = (props: { editable?: boolean }) => {
  return (
    <EmailComposer
      initialContent={
        '<h1>My Email Newsletter</h1><p>Here are the latest updates from your team.</p>'
      }
      {...props}
    />
  )
}
