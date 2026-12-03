import { CodeInline, Text } from '@vezham/email-react'

export const Example = () => {
  return (
    <Text style={{ textAlign: 'center' }}>
      Install the{' '}
      <CodeInline
        style={{
          backgroundColor: 'rgb(134,239,172)',
          borderRadius: 6,
          paddingLeft: 4,
          paddingRight: 4,
          paddingTop: 2,
          paddingBottom: 2
        }}>
        email-react
      </CodeInline>{' '}
      package
    </Text>
  )
}
