import { EmailComposer } from '@vezham/email-react/editor'

export const Example = (props: { editable?: boolean }) => {
  return (
    <EmailComposer
      initialContent={'<p>Compare plans side by side.</p>'}
      {...props}
    />
  )
}
