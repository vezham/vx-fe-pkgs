import {
  Column,
  Email,
  Img,
  Link,
  Row,
  Section,
  Text
} from '@vezham/email-react'

const recipe = (
  <Section className="text-center">
    <table className="w-full">
      <tr className="w-full">
        <td align="center">
          <strong>Vezham</strong>
        </td>
      </tr>
      <tr className="w-full">
        <td align="center">
          <Text className="my-[8px] text-[16px] leading-[24px] font-semibold text-gray-900">
            Acme corporation
          </Text>
          <Text className="mt-[4px] mb-0 text-[16px] leading-[24px] text-gray-500">
            Think different
          </Text>
        </td>
      </tr>
      <tr>
        <td align="center">
          <Row className="table-cell h-[44px] w-[56px] align-bottom">
            <Column className="pr-[8px]">
              <Link href="#">
                <Img
                  alt="Facebook"
                  height="36"
                  src="/email-examples/components/facebook-logo.png"
                  width="36"
                />
              </Link>
            </Column>
            <Column className="pr-[8px]">
              <Link href="#">
                <Img
                  alt="X"
                  height="36"
                  src="/email-examples/components/x-logo.png"
                  width="36"
                />
              </Link>
            </Column>
            <Column>
              <Link href="#">
                <Img
                  alt="Instagram"
                  height="36"
                  src="/email-examples/components/instagram-logo.png"
                  width="36"
                />
              </Link>
            </Column>
          </Row>
        </td>
      </tr>
      <tr>
        <td align="center">
          <Text className="my-[8px] text-[16px] leading-[24px] font-semibold text-gray-500">
            123 Main Street Anytown, CA 12345
          </Text>
          <Text className="mt-[4px] mb-0 text-[16px] leading-[24px] font-semibold text-gray-500">
            mail@example.com +123456789
          </Text>
        </td>
      </tr>
    </table>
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
