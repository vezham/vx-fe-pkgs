import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import { barebonesBoxedTailwindConfig } from './theme'
import { BarebonesFonts } from './theme-fonts'

interface Props {
  companyName: string
  url: string
}

export const Example = ({ companyName, url }: Props) => (
  <Tailwind config={barebonesBoxedTailwindConfig}>
    <Html>
      <Head>
        <BarebonesFonts />
      </Head>

      <Body className="bg-bg-2 m-0 text-center font-sans">
        <Preview>Release notes — {companyName}</Preview>
        <Container className="mobile:mt-0 mx-auto mt-8 w-full max-w-[640px]">
          <Section>
            <Section className="bg-bg mobile:px-2 px-6 py-4">
              <Section className="mb-3 px-6">
                <Row>
                  <Column className="w-1/2 py-[7px] align-middle">
                    <Row>
                      <Column className="w-[32px] align-middle">
                        <Img
                          src={`/email-examples/templates/shared/logo-black.png`}
                          alt=""
                          width={23}
                          className="block"
                        />
                      </Column>
                    </Row>
                  </Column>
                  <Column align="right" className="w-1/2 py-[7px] align-middle">
                    <Text className="font-13 m-0 text-right font-sans">
                      <span className="text-fg-3">{companyName}</span>
                    </Text>
                  </Column>
                </Row>
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-12 mobile:pb-10 mb-6 rounded-[10px] px-6 py-20 pb-16">
                <Section className="mx-auto mb-16 max-w-[422px] text-center">
                  <Text className="font-13 text-fg-3 mt-0 mb-4 font-sans">
                    What's new from {companyName}
                  </Text>
                  <Heading
                    as="h1"
                    className="font-40 text-fg mt-0 mb-4 font-sans">
                    Release Notes
                  </Heading>
                  <Text className="font-16 text-fg-2 m-0 font-sans">
                    Learn what&apos;s shipping this month, plus other{' '}
                    {companyName} updates below.
                  </Text>
                </Section>

                <Section className="mb-20">
                  <FeatureBlock
                    imageUrl={`/email-examples/templates/barebones/barebones-image.png`}
                    ctaUrl={url}
                    title="Hello feature. Goodbye old feature."
                    bodyP1="Ship updates in smaller, safer steps: clearer defaults, fewer clicks, and less context switching for your team."
                  />
                </Section>
                <FeatureBlock
                  imageUrl={`/email-examples/templates/barebones/barebones-image.png`}
                  ctaUrl={url}
                  title="Hello feature. Goodbye old feature."
                  bodyP1="Ship updates in smaller, safer steps: clearer defaults, fewer clicks, and less context switching for your team."
                />
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-10 mb-6 rounded-[10px] px-8 py-14 text-left">
                <Heading
                  as="h2"
                  className="font-32 text-fg mt-0 mb-10 text-left font-sans">
                  New ways to work
                </Heading>
                <Row align="left" className="mb-9">
                  <Column className="mobile:pr-5 w-14 pr-8 align-top">
                    <Img
                      src={`/email-examples/templates/barebones/barebones-image-3.png`}
                      alt=""
                      width={48}
                      className="block"
                    />
                  </Column>
                  <Column className="w-full text-left align-top">
                    <Text className="font-16 text-fg mt-0 mb-1.5 font-sans">
                      Automations that save real time
                    </Text>
                    <Text className="font-16 text-fg-2 mt-0 mb-4 max-w-[400px] font-sans">
                      Bring your workflows into one place, cut manual handoffs,
                      and give everyone the same source of truth.
                    </Text>
                    <Link href={url} className="font-16 text-fg font-sans">
                      Read more
                    </Link>
                  </Column>
                </Row>
                <Row align="left">
                  <Column className="mobile:pr-5 w-14 pr-8 align-top">
                    <Img
                      src={`/email-examples/templates/barebones/barebones-image-3.png`}
                      alt=""
                      width={48}
                      className="block"
                    />
                  </Column>
                  <Column className="w-full max-w-[440px] text-left align-top">
                    <Text className="font-16 text-fg mt-0 mb-1.5 font-sans">
                      A clearer view of what needs attention
                    </Text>
                    <Text className="font-16 text-fg-2 mt-0 mb-4 max-w-[400px] font-sans">
                      Bring your workflows into one place, cut manual handoffs,
                      and give everyone the same source of truth.
                    </Text>
                    <Link href={url} className="font-16 text-fg font-sans">
                      Read more
                    </Link>
                  </Column>
                </Row>
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:pt-6 mobile:pb-10 mb-6 rounded-[10px] px-6 pt-8 pb-16">
                <FeatureBlock
                  imageUrl={`/email-examples/templates/barebones/barebones-image.png`}
                  ctaUrl={url}
                  title="Hello feature. Goodbye old feature."
                  bodyP1="Ship updates in smaller, safer steps: clearer defaults, fewer clicks, and less context switching for your team."
                />
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-10 mb-6 rounded-[10px] px-6 py-14">
                <Section className="mb-8 text-center">
                  <Section className="mx-auto w-14 rounded-xl bg-black p-3 text-center">
                    <Img
                      src={`/email-examples/templates/shared/logo-white.png`}
                      alt=""
                      width={32}
                      className="mx-auto block"
                    />
                  </Section>
                </Section>
                <Text className="font-28 text-fg mx-auto mt-0 mb-8 max-w-[420px] text-center font-sans">
                  Start using {companyName}
                  <br />
                  The fastest, easiest way to use {companyName}.
                </Text>
                <Section className="text-center">
                  <Button
                    href={url}
                    className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                    Go to Dashboard
                  </Button>
                </Section>
              </Section>

              {/* vx-bot/NOTE: Footer */}
              <Section className="bg-bg">
                <Row>
                  <Column className="px-6 py-10 text-center">
                    <Text className="font-13 text-fg-3 mx-auto mt-0 mb-8 max-w-[280px] text-center font-sans">
                      {companyName} is the catchy slogan that perfectly
                      encapsulates the vision of our company.
                    </Text>

                    <Section className="mb-8">
                      <Link
                        href={url}
                        className="inline-block px-2 align-middle">
                        <Img
                          src={`/email-examples/templates/shared/social-x-black.png`}
                          alt="X"
                          width={18}
                          className="block"
                        />
                      </Link>
                      <Link
                        href={url}
                        className="inline-block px-2 align-middle">
                        <Img
                          src={`/email-examples/templates/shared/social-in-black.png`}
                          alt="LinkedIn"
                          width={18}
                          className="block"
                        />
                      </Link>
                      <Link
                        href={url}
                        className="inline-block px-2 align-middle">
                        <Img
                          src={`/email-examples/templates/shared/social-yt-black.png`}
                          alt="YouTube"
                          width={18}
                          className="block"
                        />
                      </Link>
                      <Link
                        href={url}
                        className="inline-block px-2 align-middle">
                        <Img
                          src={`/email-examples/templates/shared/social-gh-black.png`}
                          alt="GitHub"
                          width={18}
                          className="block"
                        />
                      </Link>
                    </Section>

                    <Text className="font-11 text-fg-3 mt-4 mb-5 text-center font-sans">
                      123 Market Street, Floor 1
                      <br />
                      Tech City, CA, 94102
                    </Text>
                    <Text className="font-11 text-fg-3 m-0 text-center font-sans">
                      <Link href={url} className="text-fg-3">
                        Unsubscribe
                      </Link>{' '}
                      from {companyName} marketing emails.
                    </Text>
                  </Column>
                </Row>
              </Section>
            </Section>
          </Section>
        </Container>
      </Body>
    </Html>
  </Tailwind>
)

function FeatureBlock({
  imageUrl,
  ctaUrl,
  title,
  bodyP1
}: {
  imageUrl: string
  ctaUrl: string
  title: string
  bodyP1: string
}) {
  return (
    <Section className="text-left">
      <Img
        src={imageUrl}
        alt=""
        width={592}
        className="mx-auto mb-6 block w-full max-w-[592px] rounded-[12px]"
      />
      <Section className="px-2">
        <Text className="font-24 text-fg">{title}</Text>
        <Text className="font-16 text-fg-2 mb-8 max-w-[420px]">{bodyP1}</Text>
        <Button
          href={ctaUrl}
          className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
          Try it out
        </Button>
      </Section>
    </Section>
  )
}

Example.PreviewProps = {
  companyName: 'Barebones',
  url: 'https://example.com/'
} satisfies Props
