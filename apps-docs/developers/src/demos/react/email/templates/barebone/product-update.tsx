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
        <Preview>Product update: what&apos;s new at {companyName}</Preview>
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

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-10 mobile:pb-4 mb-6 rounded-[10px] px-5 py-14 pb-5">
                <Section className="mx-auto mb-10 max-w-[422px] text-center">
                  <Text className="font-13 text-fg-3 mt-0 mb-6 font-sans">
                    Product update
                  </Text>
                  <Heading
                    as="h1"
                    className="font-40 text-fg mt-0 mb-6 font-sans">
                    Here&apos;s what&apos;s new with {companyName}
                  </Heading>
                  <Text className="font-16 text-fg-2 mt-0 mb-6 font-sans">
                    We shipped a new release with improvements to help you move
                    faster and stay in sync. Open the dashboard to explore the
                    full changelog.
                  </Text>
                  <Section className="text-center">
                    <Button
                      href={url}
                      className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                      View in dashboard
                    </Button>
                  </Section>
                </Section>
                <Img
                  src={`/email-examples/templates/barebones/barebones-image.png`}
                  alt=""
                  width={592}
                  className="mx-auto block w-full max-w-[592px] rounded-[12px]"
                />
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-10 mb-6 rounded-[10px] px-5 py-14">
                <Section className="px-6">
                  <Heading
                    as="h2"
                    className="font-32 text-fg mt-0 mb-10 font-sans">
                    Starting is easy
                  </Heading>
                  <Section className="mb-10">
                    <NumberedStep
                      n="1"
                      title="Review the highlights"
                      body="Skim what's new and jump straight to the features that matter for your team."
                    />
                    <NumberedStep
                      n="2"
                      title="Try it when you're ready"
                      body="Turn on new options on your timeline—no forced migration or downtime for your workflow."
                    />
                    <NumberedStep
                      n="3"
                      title="Share with your team"
                      body="Invite teammates so everyone sees the same improvements and clear next steps."
                      last
                    />
                  </Section>
                  <Section className="text-center">
                    <Button
                      href={url}
                      className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                      Explore updates
                    </Button>
                  </Section>
                </Section>
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-10 mb-6 rounded-[10px] px-5 py-14">
                <Text className="mobile:mb-10 font-32 text-fg mt-0 mb-16 text-center font-sans">
                  Some new things
                </Text>
                <Row className="mb-9">
                  <Column className="mobile:!block mobile:pr-0 mobile:pb-10 mobile:!w-full mobile:!max-w-full w-1/2 pr-2.5 align-top">
                    <Img
                      src={`/email-examples/templates/barebones/barebones-image-2.png`}
                      alt=""
                      width={288}
                      className="mobile:!max-w-full mx-auto mb-6 block w-full max-w-[288px] rounded-xl"
                    />
                    <Text className="font-16 text-fg mt-0 mb-1 pl-1 text-left font-sans">
                      Quality-of-life fixes
                    </Text>
                    <Text className="mobile:pr-0 mobile:!max-w-full font-16 text-fg-2 m-0 pr-8 pl-1 text-left font-sans">
                      Expect faster load times, clearer status, and fewer clicks
                      for everyday tasks. We also tightened the spots where
                      teams tend to get stuck.
                    </Text>
                  </Column>
                  <Column className="mobile:!block mobile:pl-0 mobile:!w-full mobile:!max-w-full w-1/2 pl-2.5 align-top">
                    <Img
                      src={`/email-examples/templates/barebones/barebones-image-2.png`}
                      alt=""
                      width={288}
                      className="mobile:!max-w-full mx-auto mb-6 block w-full max-w-[288px] rounded-xl"
                    />
                    <Text className="font-16 text-fg mt-0 mb-1 pl-1 text-left font-sans text-base">
                      Under the hood
                    </Text>
                    <Text className="mobile:pr-0 mobile:!max-w-full font-16 text-fg-2 m-0 pr-8 pl-1 text-left font-sans">
                      Expect faster load times, clearer status, and fewer clicks
                      for everyday tasks. We also tightened the spots where
                      teams tend to get stuck.
                    </Text>
                  </Column>
                </Row>
                <Section className="text-center">
                  <Button
                    href={url}
                    className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                    Explore updates
                  </Button>
                </Section>
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-10 mb-6 rounded-[10px] px-5 py-14">
                <Section className="px-6">
                  <Heading
                    as="h2"
                    className="font-32 text-fg mt-0 mb-10 font-sans">
                    Some new things
                  </Heading>
                  <Row className="mb-9">
                    <Column className="mobile:!block mobile:pr-0 mobile:pb-8 mobile:!w-full mobile:!max-w-full w-[48%] pr-5 text-left">
                      <Img
                        src={`/email-examples/templates/barebones/barebones-image-2.png`}
                        alt=""
                        width={311}
                        className="mobile:!max-w-full mx-auto block w-full max-w-[311px] rounded-xl"
                      />
                    </Column>
                    <Column className="mobile:!block mobile:pl-0 mobile:!w-full mobile:!max-w-full w-[52%] text-left">
                      <Text className="mobile:!max-w-full font-16 text-fg mt-0 mb-1 text-left font-sans">
                        Workflow improvements
                      </Text>
                      <Text className="mobile:!max-w-full font-16 text-fg-2 mt-0 mb-3 text-left font-sans">
                        Built for teams who need reliability at scale: clearer
                        behavior, better defaults, and less back-and-forth to
                        get work done.
                      </Text>
                      <Link href={url} className="font-16 text-fg font-sans">
                        Learn about Pro
                      </Link>
                    </Column>
                  </Row>
                  <Row className="mb-9">
                    <Column className="mobile:!block mobile:pr-0 mobile:pb-8 mobile:!w-full mobile:!max-w-full w-[52%] pr-5 text-left">
                      <Text className="mobile:!max-w-full font-16 text-fg mt-0 mb-1 text-left font-sans text-base">
                        Reporting & visibility
                      </Text>
                      <Text className="mobile:!max-w-full font-16 text-fg-2 mt-0 mb-3 text-left font-sans">
                        Built for teams who need reliability at scale: clearer
                        behavior, better defaults, and less back-and-forth to
                        get work done.
                      </Text>

                      <Link href={url} className="font-16 text-fg font-sans">
                        Learn about Pro
                      </Link>
                    </Column>
                    <Column className="mobile:!block mobile:pl-0 mobile:!w-full mobile:!max-w-full w-[48%] align-middle">
                      <Img
                        src={`/email-examples/templates/barebones/barebones-image-2.png`}
                        alt=""
                        width={311}
                        className="mobile:!max-w-full mx-auto block w-full max-w-[311px] rounded-xl"
                      />
                    </Column>
                  </Row>
                  <Row>
                    <Column className="mobile:!block mobile:pr-0 mobile:pb-8 mobile:!w-full mobile:!max-w-full w-[48%] pr-5 align-middle">
                      <Img
                        src={`/email-examples/templates/barebones/barebones-image-2.png`}
                        alt=""
                        width={311}
                        className="mobile:!max-w-full mx-auto block w-full max-w-[311px] rounded-xl"
                      />
                    </Column>
                    <Column className="mobile:!block mobile:pl-0 mobile:!w-full mobile:!max-w-full w-[52%] text-left">
                      <Text className="mobile:!max-w-full font-16 text-fg mt-0 mb-1 text-left font-sans">
                        API & integrations
                      </Text>
                      <Text className="mobile:!max-w-full font-16 text-fg-2 mt-0 mb-3 text-left font-sans">
                        Built for teams who need reliability at scale: clearer
                        behavior, better defaults, and less back-and-forth to
                        get work done.
                      </Text>
                      <Link href={url} className="font-16 text-fg font-sans">
                        Learn about Pro
                      </Link>
                    </Column>
                  </Row>
                </Section>
              </Section>

              <Section className="bg-bg-2 mobile:mb-2 mobile:px-4 mobile:py-10 mb-6 rounded-[10px] px-5 py-14">
                <Section className="px-6">
                  <Heading
                    as="h2"
                    className="font-32 text-fg mt-0 mb-10 font-sans">
                    Some new things
                  </Heading>
                  <Section className="mb-10">
                    <Row className="mb-9 text-left">
                      <BulletCell />
                      <BulletCell />
                    </Row>
                    <Row className="mb-3 text-left">
                      <BulletCell />
                      <BulletCell isLast />
                    </Row>
                  </Section>
                  <Section className="text-center">
                    <Button
                      href={url}
                      className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                      Explore updates
                    </Button>
                  </Section>
                </Section>
              </Section>

              <Section className="bg-bg-2 mobile:px-4 mobile:py-10 mb-12 rounded-[10px] px-6 py-14">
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
                  Get the app.
                  <br />
                  The fastest, easiest way to use {companyName}.
                </Text>
                <Section className="text-center">
                  <Row>
                    <Column className="w-1/2 pr-2 text-right align-middle">
                      <Button
                        href={url}
                        className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                        App Store
                      </Button>
                    </Column>
                    <Column className="w-1/2 pl-2 text-left align-middle">
                      <Button
                        href={url}
                        className="bg-fg font-16 text-fg-inverted inline-block rounded-lg px-7 py-4 text-center font-sans leading-6">
                        Google Play
                      </Button>
                    </Column>
                  </Row>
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

function NumberedStep({
  n,
  title,
  body,
  last
}: {
  n: string
  title: string
  body: string
  last?: boolean
}) {
  return (
    <Row className={last ? undefined : 'mb-9'}>
      <Column className="w-10 pr-3 align-top">
        <Section className="border-stroke-strong w-7 rounded-[10px] border border-solid py-1 text-center">
          <Text className="text-fg m-0 font-sans text-sm leading-5 font-normal">
            {n}
          </Text>
        </Section>
      </Column>
      <Column className="pr-8 align-top">
        <Text className="text-fg mt-0 mb-1 text-left font-sans text-base font-semibold">
          {title}
        </Text>
        <Text className="font-16 text-fg-2 m-0 text-left font-sans">
          {body}
        </Text>
      </Column>
    </Row>
  )
}

function BulletCell({ isLast }: { isLast?: boolean }) {
  return (
    <Column
      className={`mobile:!block mobile:!w-full mobile:!max-w-full w-1/2 pr-8 align-top mobile:pr-0${isLast ? '' : 'mobile:mb-8'}`}>
      <Text className="mt-0 mb-5">
        <span className="border-stroke-strong inline-block size-6 rounded-lg border border-solid align-middle text-[1px] leading-6">
          &nbsp;
        </span>
      </Text>
      <Text className="mobile:!max-w-full font-16 text-fg-2 m-0 text-left font-sans">
        These updates roll out gradually. Check your workspace to see
        what&apos;s available to you today.
      </Text>
    </Column>
  )
}

Example.PreviewProps = {
  companyName: 'Barebones',
  url: 'https://example.com/'
} satisfies Props
