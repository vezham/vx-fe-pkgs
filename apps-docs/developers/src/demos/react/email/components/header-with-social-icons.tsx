import { Column, Img, Link, Row, Section } from '@vezham/email-react'

export const Example = () => {
  return (
    <Section
      style={{
        paddingTop: 40,
        paddingBottom: 40,
        paddingLeft: 32,
        paddingRight: 32
      }}>
      <Row>
        <Column style={{ width: '80%' }}>
          <strong>Vezham</strong>
        </Column>
        <Column align="right">
          <Row align="right">
            <Column>
              <Link href="#">
                <Img
                  alt="X"
                  height="36"
                  src="/email-examples/components/x-logo.png"
                  style={{
                    marginLeft: 4,
                    marginRight: 4
                  }}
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
                  style={{
                    marginLeft: 4,
                    marginRight: 4
                  }}
                  width="36"
                />
              </Link>
            </Column>
            <Column>
              <Link href="#">
                <Img
                  alt="Facebook"
                  height="36"
                  src="/email-examples/components/facebook-logo.png"
                  style={{ marginLeft: 4, marginRight: 4 }}
                  width="36"
                />
              </Link>
            </Column>
          </Row>
        </Column>
      </Row>
    </Section>
  )
}
