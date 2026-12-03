import { CodeBlock, Font, dracula } from '@vezham/email-react'

export const Example = () => {
  return (
    <>
      <Font
        fallbackFontFamily="monospace"
        fontFamily="CommitMono"
        fontStyle="normal"
        fontWeight={400}
        webFont={{
          url: '/email-examples/components/commit-mono-regular.ttf',
          format: 'truetype'
        }}
      />
      <CodeBlock
        code={`await transport.send({
  from: 'you@example.com',
  to: 'user@gmail.com',
  subject: 'hello world',
  react: EmailTemplate({ firstName: 'John' }),
});`}
        fontFamily="'CommitMono', monospace"
        language="javascript"
        lineNumbers
        theme={dracula}
      />
    </>
  )
}
