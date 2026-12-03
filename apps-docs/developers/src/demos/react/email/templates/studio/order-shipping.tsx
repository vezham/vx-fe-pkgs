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

type ShippingFaqItem = {
  title: string
  body: string
}

interface Props {
  companyName: string
  url: string
}

const techOrderShippingFaqItems: ShippingFaqItem[] = [
  {
    title: 'When will my ring arrive?',
    body: 'Most domestic Halo orders land in 3–5 business days after the carrier scan—watch your tracking link for live updates.'
  },
  {
    title: 'Need a different size?',
    body: 'Start an exchange from your order page within 30 days. We’ll help you resize or swap finishes while stock allows.'
  },
  {
    title: 'Is my shipment protected?',
    body: 'Every ring ships insured with signature options in select regions—check tracking for delivery preferences.'
  },
  {
    title: 'Can I change the address?',
    body: 'Contact support fast if the package hasn’t left our hub; once it’s moving, carriers require you to redirect with them.'
  }
]

/** vx-bot/NOTE: Figma Email-Templates `2738:4169` — Tech shipping notification (track CTA, line items, FAQ strip). */
export const Example = ({ companyName, url }: Props) => {
  return (
    <Tailwind config={techTailwindConfig}>
      <Html>
        <Head>
          <TechFonts />
        </Head>

        <Body className="bg-bg-2 m-0 p-0">
          <Preview>
            Your {companyName} ring order #1234567890 has shipped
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

                <Section className="mx-auto">
                  <Section className="max-w-[420px]">
                    <Text className="font-40 font-geist text-fg m-0">
                      Your order has shipped
                    </Text>
                    <Text className="font-14 text-fg-2 m-0 mt-6 font-sans">
                      Order #1234567890 with your Halo ring is on the way. Tap
                      track below—we&apos;ll ping you if delivery details shift.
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

                    <Section className="border-stroke mt-12 border-t">
                      &nbsp;
                    </Section>
                    <Section className="mt-6 text-center">
                      <Text className="font-14 text-fg-3 m-0 mx-auto max-w-[300px] font-sans">
                        After dispatch we can’t edit items, but you can follow
                        or reroute delivery through the carrier’s tools anytime.
                      </Text>
                    </Section>
                  </Section>

                  <Section className="mobile:px-2 border-stroke mt-12 border-t px-6 pt-12 text-left">
                    <Text className="font-16 font-geist text-fg-3 m-0">
                      Common questions
                    </Text>
                    <Section className="mt-10">
                      {techOrderShippingFaqItems.map((item, idx) => (
                        <Section key={idx} className={idx > 0 ? 'mt-10' : ''}>
                          <Text className="font-22 text-fg m-0 font-sans">
                            {item.title}
                          </Text>
                          <Text className="font-14 text-fg-2 m-0 mt-3 font-sans">
                            {item.body}
                          </Text>
                        </Section>
                      ))}
                      <Section className="mt-10">
                        <Button
                          href={url}
                          className="border-button-border font-15 inline-block rounded-[8px] border bg-white px-[20px] py-[12px] font-sans text-[#1F2222]">
                          More
                        </Button>
                      </Section>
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
