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

export const Example = ({ companyName, url }: Props) => (
  <Tailwind config={techTailwindConfig}>
    <Html>
      <Head>
        <TechFonts />
      </Head>

      <Body className="bg-bg-2 m-0 p-0">
        <Preview>Reset your password</Preview>
        <Container className="mx-auto w-full max-w-[640px]">
          <Section className="bg-bg-3 px-0 pt-14 text-center">
            <Section className="px-6 pb-[72px]">
              <Section className="mb-8">
                <Img
                  src={`/email-examples/templates/tech/logo-wordmark.png`}
                  alt="Logo"
                  width={64}
                  className="mx-auto block"
                />
              </Section>

              <Section className="mx-auto mb-8 max-w-[448px]">
                <Text className="font-40 font-geist text-fg m-0">
                  Reset your password
                </Text>
                <Text className="font-14 text-fg-2 m-0 mt-6 font-sans">
                  We got a request to reset your {companyName} store password.
                  <br />
                  If that wasn&apos;t you, ignore this—your ring orders stay
                  secure.
                </Text>
              </Section>

              <Button
                href={url}
                className="border-button-border font-15 inline-block rounded-[8px] border bg-white px-[20px] py-[12px] font-sans text-[#1F2222]">
                Create New Password
              </Button>
            </Section>
          </Section>

          <Section className="px-6 py-20 text-center">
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
                        width={20}
                        height={20}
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
