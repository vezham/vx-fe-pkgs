import { Hr, Text } from '@vezham/email-react'

export const Example = () => {
  return (
    <>
      <Text>Before divider</Text>
      <Hr
        style={{
          marginTop: 16,
          borderColor: 'rgb(209,213,219)',
          marginBottom: 16,
          borderTopWidth: 2
        }}
      />
      <Text>After divider</Text>
    </>
  )
}
