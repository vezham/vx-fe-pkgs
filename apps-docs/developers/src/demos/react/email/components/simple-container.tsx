import { Container, Text } from '@vezham/email-react'

export const Example = () => {
  return (
    <Container style={{ backgroundColor: 'rgb(156,163,175)' }}>
      <Text
        style={{
          color: 'rgb(255,255,255)',
          paddingLeft: 12,
          paddingRight: 12
        }}>
        Hello, I am a container. I keep content centered and maintain it to a
        maximum width while still taking up as much space as possible!
      </Text>
    </Container>
  )
}
