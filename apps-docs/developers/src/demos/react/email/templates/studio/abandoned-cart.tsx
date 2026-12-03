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

interface Props {
  companyName: string
  url: string
}

type BenefitItem = {
  title: string
}

const techAbandonedCartBenefits: BenefitItem[] = [
  { title: 'Try your ring risk-free 30 days' },
  { title: 'Free shipping and easy returns' },
  { title: 'Two-year ring warranty included' }
]

export const Example = ({ companyName, url }: Props) => (
  <Tailwind config={techTailwindConfig}>
    <Html>
      <Head>
        <TechFonts />
      </Head>

      <Body className="bg-bg-2 m-0 p-0">
        <Preview>Your Halo ring cart is waiting</Preview>
        <Container className="mx-auto w-full max-w-[640px]">
          <Section className="bg-bg-3 px-0 pt-14 text-center">
            <Section className="mb-10">
              <Img
                src={`/email-examples/templates/tech/logo-wordmark.png`}
                alt={`${companyName} logo`}
                width={64}
                className="mx-auto block"
              />
            </Section>

            <Section className="mx-auto px-12 pb-20 text-center">
              <Section className="mx-auto max-w-[480px]">
                <Text className="font-40 font-geist text-fg m-0 text-center">
                  Pick up where <br /> you left off
                </Text>
                <Text className="font-14 text-fg-2 m-0 mx-auto mt-5 font-sans">
                  Your cart still holds your Halo ring—we saved your size and
                  finish. Check out soon before inventory shifts or your hold
                  window expires.
                </Text>

                <Button
                  href={url}
                  className="border-button-border font-15 mt-8 inline-block rounded-[8px] border bg-white px-5 py-3 font-sans text-[#1F2222]">
                  Return to cart
                </Button>
              </Section>

              <Section className="bg-bg-4 mt-16 mb-6 rounded-[16px] px-2 py-2 text-left">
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
            </Section>

            <Section className="mobile:px-4 px-8 pt-8 pb-20">
              <Section>
                <Text className="font-24 font-geist text-fg m-0">
                  Don&apos;t take it from us
                </Text>
              </Section>

              <Section className="bg-bg-4 mobile:px-6 mt-10 rounded-[10px] px-12 py-20 text-center">
                <Text className="font-20 text-fg-2 m-0 font-sans">★★★★★</Text>
                <Text className="font-22 text-fg m-0 mt-5 font-sans">
                  &ldquo;It&apos;s wild how fast Halo on my finger felt like
                  calm help whenever my head was full and my hands were
                  busy.&rdquo;
                </Text>
              </Section>

              <Section className="mt-12 w-full px-6">
                <Row>
                  {techAbandonedCartBenefits.map((item, idx) => (
                    <Column
                      key={idx}
                      className="mobile:!block mobile:!w-full mobile:!max-w-full w-1/4 px-1 text-center align-top">
                      <Text className="font-15 text-fg m-0 mx-auto max-w-[120px] text-center">
                        {item.title}
                      </Text>
                    </Column>
                  ))}
                </Row>
              </Section>

              <Section className="mt-10">
                <Button
                  href={url}
                  className="border-button-border font-15 inline-block rounded-[8px] border bg-white px-5 py-3 font-sans text-[#1F2222]">
                  Return to cart
                </Button>
              </Section>
            </Section>
          </Section>

          <Section className="px-10 pt-20 pb-20 text-center">
            <Section className="mx-auto max-w-[320px]">
              <Text className="font-13 text-fg-2 m-0 font-sans">
                {companyName} is the AI ring on your finger—easy shopping, clear
                shipping, and real support when you need it.
              </Text>

              <Section className="mx-auto mt-8 mb-8 w-fit">
                <Row>
                  <Column className="w-[20px] pr-[32px]">
                    <Link href="https://example.com/" className="inline-block">
                      <Img
                        src={`/email-examples/templates/shared/social-x-black.png`}
                        alt="X"
                        width="20"
                        height="20"
                        className="block"
                      />
                    </Link>
                  </Column>
                  <Column className="w-[20px] pr-[32px]">
                    <Link href="https://example.com/" className="inline-block">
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
                    <Link href="https://example.com/" className="inline-block">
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
                    <Link href="https://example.com/" className="inline-block">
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

Example.PreviewProps = {
  companyName: 'Halo',
  url: 'https://example.com/'
} satisfies Props
