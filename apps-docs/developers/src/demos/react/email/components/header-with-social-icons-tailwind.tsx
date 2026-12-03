import { Column, Email, Img, Link, Row, Section } from '@vezham/email-react'

const recipe = (
  <Section className="px-[32px] py-[40px]">
    <Row>
      <Column className="w-[80%]">
        <strong>Vezham</strong>
      </Column>
      <Column align="right">
        <Row align="right">
          <Column>
            <Link href="#">
              <Img
                alt="X"
                className="mx-[4px]"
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
                className="mx-[4px]"
                height="36"
                src="/email-examples/components/instagram-logo.png"
                width="36"
              />
            </Link>
          </Column>
          <Column>
            <Link href="#">
              <Img
                alt="Facebook"
                className="mx-[4px]"
                height="36"
                src="/email-examples/components/facebook-logo.png"
                width="36"
              />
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
