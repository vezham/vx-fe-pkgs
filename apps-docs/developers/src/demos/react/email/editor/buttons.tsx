import { EmailComposer } from '@vezham/email-react/editor'

export const Example = (props: { editable?: boolean }) => {
  return (
    <EmailComposer
      initialContent={
        '<p>Read the <a href="https://vezham.com">release notes</a>.</p><a data-id="vezham-email-button" href="https://vezham.com">Open workspace</a>'
      }
      {...props}
    />
  )
}
