import {
  Body,
  Column,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import { SkinFonts } from './skin-fonts'
import { skinTailwindConfig } from './theme'

interface Props {
  companyName: string
  url: string
}
export const Example = ({ companyName, url }: Props) => (
  <Tailwind config={skinTailwindConfig}>
    <Html>
      <Head>
        <SkinFonts />
      </Head>

      <Body className="font-15 m-0 bg-white p-0 font-sans">
        <Preview>Confirm your email address</Preview>
        <Section className="m-0 bg-white p-0">
          <Container className="bg-bg mx-auto w-full max-w-[640px]">
            <Section className="bg-bg pt-[40px] pr-[32px] pb-[24px] pl-[40px]">
              <Img
                src={`/email-examples/templates/shared/logo-white.png`}
                alt=""
                width="32"
                height="32"
                className="block"
              />
            </Section>
            <Section className="px-[16px]">
              <Img
                src={`/email-examples/templates/skin/skin-image-1.png`}
                alt=""
                width={608}
                className="block w-full max-w-[608px]"
              />
            </Section>
            <Section className="mobile:px-6 px-[40px] py-[80px]">
              <Section className="mb-[36px]">
                <Text className="font-72 text-fg mb-8 font-serif">
                  Almost there
                </Text>
                <Text className="font-15 text-fg-2 m-0 mt-[18px] font-sans">
                  Thank you for signing up for {companyName}.
                </Text>
                <Text className="font-15 text-fg-2 m-0 font-sans">
                  To verify your account, we just need to confirm your email.
                </Text>
              </Section>
              <Section className="text-left">
                <Link href={url} className="font-16 text-fg font-sans">
                  {'Confirm email \u2192'}
                </Link>
              </Section>
            </Section>
            <Section className="mobile:px-6 px-[40px] py-4">
              <Text className="font-11 text-fg-3 m-0 max-w-[310px] font-sans">
                If you didn&apos;t create an account with {companyName}, you can
                ignore this email—your inbox won&apos;t be added to our list.
              </Text>
            </Section>

            {/* vx-bot/NOTE: Footer */}
            <Section className="mobile:px-6 border-stroke mt-12 border-t px-[40px] pt-[80px] pb-[64px]">
              <Text className="font-13 text-fg-3 m-0 max-w-[320px] font-sans">
                {companyName} crafts thoughtful skincare—barrier-first formulas,
                honest labels, and routines you&apos;ll actually keep.
              </Text>
              <Row align="left">
                <Column className="w-full align-top">
                  <Section align="left" className="mt-8 w-[152px]">
                    <Row align="left">
                      <Column className="w-[20px] pr-6">
                        <Link
                          href="https://example.com/"
                          className="inline-block">
                          <Img
                            src={`/email-examples/templates/skin/social-x.png`}
                            alt="X"
                            width="20"
                            height="20"
                            className="block"
                          />
                        </Link>
                      </Column>
                      <Column className="w-[20px] pr-6">
                        <Link
                          href="https://example.com/"
                          className="inline-block">
                          <Img
                            src={`/email-examples/templates/skin/social-li.png`}
                            alt="LinkedIn"
                            width="20"
                            height="20"
                            className="block"
                          />
                        </Link>
                      </Column>
                      <Column className="w-[20px] pr-6">
                        <Link
                          href="https://example.com/"
                          className="inline-block">
                          <Img
                            src={`/email-examples/templates/skin/social-yt.png`}
                            alt="YouTube"
                            width="20"
                            height="20"
                            className="block"
                          />
                        </Link>
                      </Column>
                      <Column className="w-[20px]">
                        <Link
                          href="https://example.com/"
                          className="inline-block">
                          <Img
                            src={`/email-examples/templates/skin/social-gh.png`}
                            alt="GitHub"
                            width="20"
                            height="20"
                            className="block"
                          />
                        </Link>
                      </Column>
                    </Row>
                  </Section>
                </Column>
              </Row>
              <Row align="left">
                <Column className="w-full pt-8 align-top">
                  <Text className="font-11 text-fg-3 m-0 font-sans">
                    124 Mercantile Row, Studio 3
                    <br />
                    Los Angeles, CA, 90013
                  </Text>
                </Column>
              </Row>
              <Row align="left">
                <Column className="w-full pt-5 align-top">
                  <Text className="font-11 text-fg-3 m-0 max-w-[169px] font-sans">
                    <Link href="https://example.com/" className="text-fg-2">
                      Unsubscribe
                    </Link>{' '}
                    from {companyName} marketing emails.
                  </Text>
                </Column>
              </Row>
            </Section>
          </Container>
        </Section>
      </Body>
    </Html>
  </Tailwind>
)

Example.PreviewProps = {
  companyName: 'Skin',
  url: 'https://example.com/'
} satisfies Props
