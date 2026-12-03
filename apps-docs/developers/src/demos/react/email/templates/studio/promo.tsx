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

const techPromoBenefits: BenefitItem[] = [
  { title: 'Try your ring risk-free 30 days' },
  { title: 'Free shipping and easy returns' },
  { title: 'Two-year ring warranty included' }
]

/** vx-bot/NOTE: Figma Email-Templates `2743:1053` — Tech promo (hero, code + redeem, features, join). */
export const Example = ({ companyName, url }: Props) => {
  return (
    <Tailwind config={techTailwindConfig}>
      <Html>
        <Head>
          <TechFonts />
        </Head>

        <Body className="bg-bg-3 m-0 p-0">
          <Preview>Your {companyName} promo code</Preview>
          <Container className="mx-auto max-w-[640px]">
            <Section className="bg-fg px-2 py-4 text-center">
              <Text className="font-14 text-bg m-0 font-sans">
                Black Friday Sale: Save up to $80 on Halo
              </Text>
            </Section>

            <Section className="bg-[#E8E8E8]">
              <Section className="px-0 pt-10 pb-12 text-center">
                <Img
                  src={`/email-examples/templates/tech/logo-wordmark.png`}
                  alt={`${companyName} logo`}
                  width={64}
                  className="mx-auto block"
                />

                <Text className="font-48 font-geist text-fg m-0 mx-auto mt-8 max-w-[440px]">
                  Save on the ring that keeps you clear
                </Text>
              </Section>

              <Section className="mt-8">
                <Img
                  src={`/email-examples/templates/tech/tech-image-5.png`}
                  alt="Halo ring"
                  width={608}
                  className="block w-full"
                />
              </Section>

              <Section className="bg-white pt-10 text-center">
                <Button
                  href={url}
                  className="border-button-border font-15 text-fg inline-block rounded-[8px] border bg-white px-5 py-3 font-sans">
                  Save up to $80
                </Button>
                <Text className="font-11 text-fg-2 m-0 mt-4 font-sans">
                  Limited time only
                </Text>

                <Img
                  src={`/email-examples/templates/tech/tech-image-6.png`}
                  alt="Halo ring"
                  width={608}
                  className="block w-full"
                />
              </Section>
            </Section>

            <Section className="px-8 pt-8 pb-20">
              <Section className="bg-bg-4 mobile:px-4 mt-10 rounded-[10px] px-12 py-20 text-center">
                <Text className="font-20 text-fg-2 m-0 font-sans">★★★★★</Text>
                <Text className="font-22 text-fg m-0 mt-5 font-sans">
                  &ldquo;It&apos;s wild how fast Halo on my finger felt like
                  calm help whenever my head was full and my hands were
                  busy.&rdquo;
                </Text>
              </Section>

              <Section className="mt-12 w-full px-6">
                <Row>
                  {techPromoBenefits.map((item, idx) => (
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
            </Section>

            <Section className="mt-12 mb-12 text-center">
              <Button
                href={url}
                className="border-button-border font-15 text-fg inline-block rounded-[8px] border bg-white px-5 py-3 font-sans">
                Shop Black Friday Sale
              </Button>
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
