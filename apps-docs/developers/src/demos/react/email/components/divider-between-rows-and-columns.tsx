import { Column, Hr, Row } from '@vezham/email-react'

export const Example = () => {
  return (
    <>
      <Row>
        <Column>First column</Column>
        <Column>Second column</Column>
      </Row>
      <Hr
        style={{
          marginTop: 16,
          borderColor: 'rgb(209,213,219)',
          marginBottom: 16
        }}
      />
      <Row>
        <Column>First column</Column>
        <Column>Second column</Column>
      </Row>
    </>
  )
}
