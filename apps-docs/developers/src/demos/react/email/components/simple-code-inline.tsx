import { CodeInline, Text } from '@vezham/email-react'

export const Example = () => {
  return (
    <Text style={{ textAlign: 'center' }}>
      Install the{' '}
      <CodeInline
        style={{
          backgroundColor: 'rgb(209,213,219)',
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
