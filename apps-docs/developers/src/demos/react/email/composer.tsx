import { EmailComposer } from '@vezham/email-react/editor'

export const Newsletter = (props: { editable?: boolean }) => (
  <EmailComposer
    initialContent="<h2>Newsletter</h2><p>Write your first issue.</p>"
    {...props}
  />
)
