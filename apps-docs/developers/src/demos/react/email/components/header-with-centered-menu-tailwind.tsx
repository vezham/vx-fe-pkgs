import { Column, Email, Link, Row, Section } from '@vezham/email-react'

const recipe = (
  <Section className="my-[40px] px-[32px] py-[40px]">
    <Row>
      <Column align="center">
        <strong>Vezham</strong>
      </Column>
    </Row>
    <Row className="mt-[40px]">
      <Column align="center">
        <table>
          <tr>
            <td className="px-[8px]">
              <Link className="text-gray-600 [text-decoration:none]" href="#">
                About
              </Link>
            </td>
            <td className="px-[8px]">
              <Link className="text-gray-600 [text-decoration:none]" href="#">
                Blog
              </Link>
            </td>
            <td className="px-[8px]">
              <Link className="text-gray-600 [text-decoration:none]" href="#">
                Company
              </Link>
            </td>
            <td className="px-[8px]">
              <Link className="text-gray-600 [text-decoration:none]" href="#">
                Features
              </Link>
            </td>
          </tr>
        </table>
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
