import { Column, Email, Link, Row, Section } from '@vezham/email-react'

const recipe = (
  <Section className="my-[40px] px-[32px] py-[40px]">
    <Row>
      <Column className="w-[80%]">
        <strong>Vezham</strong>
      </Column>
      <Column align="right">
        <Row align="right">
          <Column className="px-[8px]">
            <Link className="text-gray-600 [text-decoration:none]" href="#">
              About
            </Link>
          </Column>
          <Column className="px-[8px]">
            <Link className="text-gray-600 [text-decoration:none]" href="#">
              Company
            </Link>
          </Column>
          <Column className="px-[8px]">
            <Link className="text-gray-600 [text-decoration:none]" href="#">
              Blog
            </Link>
          </Column>
        </Row>
      </Column>
    </Row>
  </Section>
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
