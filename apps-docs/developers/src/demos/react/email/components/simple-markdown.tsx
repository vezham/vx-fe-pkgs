import { Markdown } from '@vezham/email-react'

export const Example = () => {
  return (
    <Markdown>
      {`## Hello, this is my email template

This is meant to be rendered as a paragraph. There is no way around it.

### Another heading that I wrote
        `}
    </Markdown>
  )
}
