import { Column, Email, Img, Row } from '@vezham/email-react'

const recipe = (
  <Row>
    <Column align="center">
      <Img
        src="https://github.com/luxonauta.png?size=100"
        alt="Lucas de França"
        width="30"
        height="30"
        className="inline-block h-[30px] w-[30px] rounded-full"
      />
    </Column>
    <Column align="center">
      <Img
        src="https://github.com/luxonauta.png?size=100"
        alt="Lucas de França"
        width="42"
        height="42"
        className="inline-block h-[42px] w-[42px] rounded-full"
      />
    </Column>
    <Column align="center">
      <Img
        src="https://github.com/luxonauta.png?size=100"
        alt="Lucas de França"
        width="54"
        height="54"
        className="inline-block h-[54px] w-[54px] rounded-full"
      />
    </Column>
    <Column align="center">
      <Img
        src="https://github.com/luxonauta.png?size=100"
        alt="Lucas de França"
        width="66"
        height="66"
        className="inline-block h-[66px] w-[66px] rounded-full"
      />
    </Column>
  </Row>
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
