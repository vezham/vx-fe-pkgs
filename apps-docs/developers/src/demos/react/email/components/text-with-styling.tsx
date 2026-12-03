import { Text } from '@vezham/email-react'

export const Example = () => {
  return (
    <>
      <Text
        style={{
          color: 'rgb(129,140,248)',
          fontSize: 24,
          lineHeight: '32px',
          fontWeight: 600
        }}>
        Amazing content
      </Text>
      <Text>
        This is the actual content that the accented text above refers to.
      </Text>
    </>
  )
}
