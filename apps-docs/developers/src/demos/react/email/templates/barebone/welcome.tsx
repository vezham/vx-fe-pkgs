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
        <Preview>Welcome aboard—{companyName}</Preview>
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

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:pt-4 mobile:pb-10 mb-6 rounded-[10px] px-5 pt-5 pb-14">
                <Section className="mb-10">
                  <Img
                    src={`/email-examples/templates/barebones/barebones-image.png`}
                    alt=""
                    width={600}
                    className="mx-auto block w-full max-w-[600px] rounded-[12px]"
                  />
                </Section>
                <Section className="mx-auto max-w-[422px] text-center">
                  <Text className="font-13 text-fg-3 mt-0 mb-6 font-sans">
                    Thanks for joining us
                  </Text>
                  <Heading
                    as="h1"
                    className="font-40 text-fg mt-0 mb-6 font-sans">
                    Welcome to {companyName}
                  </Heading>
                  <Text className="font-16 text-fg-2 m-0 font-sans">
                    You&apos;re all set. Open your dashboard to explore the
                    basics, connect a few tools, and invite your team when
                    you&apos;re ready.
                  </Text>
                </Section>
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:pt-4 mobile:pb-10 mb-6 rounded-[10px] px-5 pt-5 pb-14">
                <Section className="mb-10">
                  <Img
                    src={`/email-examples/templates/barebones/barebones-image.png`}
                    alt=""
                    width={600}
                    className="mx-auto block w-full max-w-[600px] rounded-[12px]"
                  />
                </Section>
                <Section className="px-6">
                  <Heading
                    as="h2"
                    className="font-32 text-fg mt-0 mb-10 font-sans">
                    Getting started
                  </Heading>
                  <Section className="mb-10">
                    <Row className="mb-9 text-left">
                      <WelcomeBulletCell />
                      <WelcomeBulletCell />
                    </Row>
                    <Row className="mb-3 text-left">
                      <WelcomeBulletCell />
                      <WelcomeBulletCell isLast />
                    </Row>
                  </Section>
                  <Section className="text-center">
                    <Button
                      href={url}
                      className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                      Open dashboard
                    </Button>
                  </Section>
                </Section>
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-10 mb-6 rounded-[10px] px-5 py-14">
                <Text className="mobile:mb-10 font-32 text-fg mt-0 mb-16 text-center font-sans">
                  Some new things
                </Text>
                <Row>
                  <Column className="mobile:!block mobile:pr-0 mobile:pb-10 mobile:!w-full mobile:!max-w-full w-1/2 pr-2.5 align-top">
                    <Img
                      src={`/email-examples/templates/barebones/barebones-image.png`}
                      alt=""
                      width={280}
                      className="mobile:!max-w-full mx-auto mb-6 block w-full max-w-[280px] rounded-xl"
                    />
                    <Text className="font-16 text-fg mt-0 mb-1 pl-1 text-left font-sans">
                      Team workspaces
                    </Text>
                    <Text className="mobile:pr-0 mobile:!max-w-full font-16 text-fg-2 m-0 pr-8 pl-1 text-left font-sans">
                      Roles, guests, and access levels so the right people see
                      the right work—without extra admin overhead.
                    </Text>
                  </Column>
                  <Column className="mobile:!block mobile:pl-0 mobile:!w-full mobile:!max-w-full w-1/2 pl-2.5 align-top">
                    <Img
                      src={`/email-examples/templates/barebones/barebones-image.png`}
                      alt=""
                      width={280}
                      className="mobile:!max-w-full mx-auto mb-6 block w-full max-w-[280px] rounded-xl"
                    />
                    <Text className="font-16 text-fg mt-0 mb-1 pl-1 text-left font-sans">
                      Connect your stack
                    </Text>
                    <Text className="mobile:pr-0 mobile:!max-w-full font-16 text-fg-2 m-0 pr-8 pl-1 text-left font-sans">
                      Plug in the apps your team already uses and keep updates
                      flowing without jumping between tabs.
                    </Text>
                  </Column>
                </Row>
                <Section className="mt-9 text-center">
                  <Button
                    href={url}
                    className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                    Explore features
                  </Button>
                </Section>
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
                <Text className="font-28 text-fg-2 mt-0 mb-8 text-center font-sans">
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
                        href="https://example.com/"
                        className="inline-block px-2 align-middle">
                        <Img
                          src={`/email-examples/templates/shared/social-x-black.png`}
                          alt="X"
                          width={18}
                          className="block"
                        />
                      </Link>
                      <Link
                        href="https://example.com/"
                        className="inline-block px-2 align-middle">
                        <Img
                          src={`/email-examples/templates/shared/social-in-black.png`}
                          alt="LinkedIn"
                          width={18}
                          className="block"
                        />
                      </Link>
                      <Link
                        href="https://example.com/"
                        className="inline-block px-2 align-middle">
                        <Img
                          src={`/email-examples/templates/shared/social-yt-black.png`}
                          alt="YouTube"
                          width={18}
                          className="block"
                        />
                      </Link>
                      <Link
                        href="https://example.com/"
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
                      <Link href="https://example.com/" className="text-fg-3">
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

function WelcomeBulletCell({ isLast }: { isLast?: boolean }) {
  return (
    <Column
      className={`mobile:!block mobile:!w-full mobile:!max-w-full w-1/2 pr-8 align-top mobile:pr-0${isLast ? '' : 'mobile:mb-8'}`}>
      <Text className="mt-0 mb-5">
        <span className="border-stroke-strong inline-block size-6 rounded-full border border-solid align-middle" />
      </Text>
      <Text className="mobile:!max-w-full font-16 text-fg-2 m-0 text-left font-sans">
        Bring your team, tools, and workflows together in one place—with
        permissions that match how you work.
      </Text>
    </Column>
  )
}

Example.PreviewProps = {
  companyName: 'Barebones',
  url: 'https://example.com/'
} satisfies Props
