import {
  Body,
  Button,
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

import { TechFonts } from './tech-fonts'
import { techTailwindConfig } from './theme'

export type OrderLine = {
  name: string
  quantity: string
  imageSrc: string
}

interface Props {
  companyName: string
  url: string
}

/** vx-bot/NOTE: Figma Email-Templates `2681:2383` — Tech “order placed” card (Geist headline, line items, summary). */
export const Example = ({ companyName, url }: Props) => {
  return (
    <Tailwind config={techTailwindConfig}>
      <Html>
        <Head>
          <TechFonts />
        </Head>

        <Body className="bg-bg-2 m-0 p-0">
          <Preview>
            Your {companyName} ring order #1234567890 is confirmed
          </Preview>
          <Container className="mx-auto w-full max-w-[640px]">
            <Section className="bg-bg-3 px-0 pt-14 text-center">
              <Section className="px-6 pb-[56px]">
                <Section className="mb-8">
                  <Img
                    src={`/email-examples/templates/tech/logo-wordmark.png`}
                    alt="Logo"
                    width={64}
                    className="mx-auto block"
                  />
                </Section>

                <Section className="mobile:px-0 mx-auto px-8">
                  <Section className="max-w-[420px]">
                    <Text className="font-40 font-geist text-fg m-0">
                      Your order has been placed
                    </Text>
                    <Text className="font-14 text-fg-2 m-0 mt-6 font-sans">
                      Order #1234567890 is locked in—we&apos;re prepping your
                      Halo rings for shipment and will email the moment they
                      leave our warehouse.
                    </Text>
                    <Text className="font-14 text-fg-2 m-0 mt-6 font-sans">
                      Tracking lands in your inbox as soon as the carrier scans
                      the package.
                    </Text>

                    <Section className="mt-12">
                      <Button
                        href={url}
                        className="border-button-border font-15 inline-block rounded-[8px] border bg-white px-[20px] py-[12px] font-sans text-[#1F2222]">
                        {'Track your order \u2192'}
                      </Button>
                    </Section>
                  </Section>

                  <Section className="pt-16 text-left">
                    <Section className="bg-bg-4 mt-0 mb-6 rounded-[16px] px-2 py-2 text-left">
                      <Row>
                        <Column className="w-[80px] align-middle">
                          <Section className="w-[80px] rounded-[12px]">
                            <Img
                              src={`/email-examples/templates/tech/tech-image.png`}
                              alt="Halo Ring 1"
                              width={80}
                              className="block w-full max-w-[80px] rounded-[12px]"
                            />
                          </Section>
                        </Column>
                        <Column className="pl-4 align-middle">
                          <Text className="font-15 text-fg m-0 font-sans">
                            Halo Ring 1
                          </Text>
                          <Text className="font-14 text-fg-3 m-0 mt-1 font-sans">
                            x1
                          </Text>
                        </Column>
                      </Row>
                    </Section>

                    <Section className="pt-6">
                      <Row>
                        <Column>
                          <Text className="font-14 text-fg-2 m-0 py-[6px] font-sans">
                            Subtotal
                          </Text>
                        </Column>
                        <Column align="right">
                          <Text className="font-15 text-fg-2 m-0 py-[6px] font-sans">
                            $198.00
                          </Text>
                        </Column>
                      </Row>
                      <Row>
                        <Column>
                          <Text className="font-14 text-fg-2 m-0 py-[6px] font-sans">
                            Tax
                          </Text>
                        </Column>
                        <Column align="right">
                          <Text className="font-15 text-fg-2 m-0 py-[6px] font-sans">
                            $16.00
                          </Text>
                        </Column>
                      </Row>
                      <Row>
                        <Column>
                          <Text className="font-14 text-fg-2 m-0 py-[6px] font-sans">
                            Shipping
                          </Text>
                        </Column>
                        <Column align="right">
                          <Text className="font-15 text-fg-2 m-0 py-[6px] font-sans">
                            $0.00
                          </Text>
                        </Column>
                      </Row>
                      <Row>
                        <Column>
                          <Text className="font-14 text-fg m-0 py-3 font-sans">
                            Total
                          </Text>
                        </Column>
                        <Column align="right">
                          <Text className="font-15 text-fg m-0 py-3 font-sans">
                            $214.00
                          </Text>
                        </Column>
                      </Row>
                    </Section>
                  </Section>
                </Section>
              </Section>
            </Section>

            <Section className="px-6 py-20 text-center">
              <Section className="mx-auto max-w-[320px]">
                <Text className="font-13 text-fg-2 m-0 font-sans">
                  {companyName} is the AI ring on your finger—easy shopping,
                  clear shipping, and real support when you need it.
                </Text>

                <Section className="mx-auto mt-8 mb-8 w-fit">
                  <Row>
                    <Column className="w-[20px] pr-[32px]">
                      <Link
                        href="https://example.com/"
                        className="inline-block">
                        <Img
                          src={`/email-examples/templates/shared/social-x-black.png`}
                          alt="X"
                          width={20}
                          height={20}
                          className="block"
                        />
                      </Link>
                    </Column>
                    <Column className="w-[20px] pr-[32px]">
                      <Link
                        href="https://example.com/"
                        className="inline-block">
                        <Img
                          src={`/email-examples/templates/shared/social-in-black.png`}
                          alt="LinkedIn"
                          width={20}
                          height={20}
                          className="block"
                        />
                      </Link>
                    </Column>
                    <Column className="w-[20px] pr-[32px]">
                      <Link
                        href="https://example.com/"
                        className="inline-block">
                        <Img
                          src={`/email-examples/templates/shared/social-yt-black.png`}
                          alt="YouTube"
                          width={20}
                          height={20}
                          className="block"
                        />
                      </Link>
                    </Column>
                    <Column className="w-[20px]">
                      <Link
                        href="https://example.com/"
                        className="inline-block">
                        <Img
                          src={`/email-examples/templates/shared/social-gh-black.png`}
                          alt="GitHub"
                          width={20}
                          height={20}
                          className="block"
                        />
                      </Link>
                    </Column>
                  </Row>
                </Section>

                <Text className="font-11 text-fg-2 m-0 font-sans">
                  123 Market Street, Floor 1
                  <br />
                  Tech City, CA, 94102
                </Text>
                <Text className="font-11 text-fg-2 m-0 mt-5 font-sans">
                  <Link href="https://example.com/" className="text-fg-2">
                    Unsubscribe
                  </Link>{' '}
                  from {companyName} marketing emails.
                </Text>
              </Section>
            </Section>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  )
}

Example.PreviewProps = {
  companyName: 'Halo',
  url: 'https://example.com/'
} satisfies Props
