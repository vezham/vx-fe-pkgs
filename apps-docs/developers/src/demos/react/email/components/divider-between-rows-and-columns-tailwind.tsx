import { Column, Email, Hr, Row } from '@vezham/email-react'

const recipe = (
  <>
    <Row>
      <Column>First column</Column>
      <Column>Second column</Column>
    </Row>
    <Hr className="my-[16px] border-gray-300" />
    <Row>
      <Column>First column</Column>
      <Column>Second column</Column>
    </Row>
  </>
)

export const Example = () => {
  return (
    <Email.Tailwind>
      <Email.Html>
        <Email.Head />
        <Email.Body>{recipe}</Email.Body>
      </Email.Html>
    </Email.Tailwind>
  )
}
