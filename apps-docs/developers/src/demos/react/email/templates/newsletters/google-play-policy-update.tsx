import {
  Body,
  Column,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import tailwindConfig from '../shared/tailwind.config'

export const Example = () => (
  <Html>
    <Head />
    <Tailwind config={tailwindConfig}>
      <Body className="font-google bg-[#dbddde]">
        <Preview>Google Play developers</Preview>
        <Container className="mx-auto my-[30px] overflow-hidden rounded-[5px] bg-white">
          <Section>
            <Row>
              <Column>
                <Img
                  className="-mt-px"
                  src={`/email-examples/templates/google-play-header.png`}
                  width="305"
                  height="28"
                  alt="Google Play developers header blue transparent"
                />
                <Img
                  className="px-10"
                  src={`/email-examples/templates/google-play-logo.png`}
                  width="155"
                  height="31"
                  alt="Google Play"
                />
              </Column>
            </Row>
          </Section>

          <Section className="px-10">
            <Hr className="my-5 border-[#e8eaed]" />
            <Text className="text-sm leading-[26px] font-bold text-[#004dcf]">
              DEVELOPER UPDATE
            </Text>
            <Text className="text-sm leading-[22px] text-[#3c4043]">
              Hello Google Play Developer,
            </Text>
            <Text className="text-sm leading-[22px] text-[#3c4043]">
              We strive to make Google Play a safe and trusted experience for
              users.
            </Text>
            <Text className="text-sm leading-[22px] text-[#3c4043]">
              We've added clarifications to our{' '}
              <Link
                href="https://notifications.google.com"
                className="text-sm leading-[22px] text-[#004dcf]">
                Target API Level policy
              </Link>
              . Because this is a clarification, our enforcement standards and
              practices for this policy remain the same.
            </Text>
          </Section>
          <Section className="pl-10">
            <Text className="text-sm leading-[22px] text-[#3c4043]">
              We're noting exceptions to the{' '}
              <Link
                href="https://notifications.google.com"
                className="text-sm leading-[22px] text-[#004dcf]">
                Target API Level policy
              </Link>
              , which can be found in our updated{' '}
              <Link
                href="https://notifications.google.com"
                className="text-sm leading-[22px] text-[#004dcf]">
                Help Center article.
              </Link>
              These exceptions include permanently private apps and apps that
              target automotive or wearables form factors and are bundled within
              the same package.{' '}
              <Link
                href="https://notifications.google.com"
                className="text-sm leading-[22px] text-[#004dcf]">
                Learn more
              </Link>
            </Text>
          </Section>
          <Section className="px-10">
            <Text className="text-sm leading-[22px] text-[#3c4043]">
              We're also extending the deadline to give you more time to adjust
              to these changes. Now, apps that target API level 29 or below will
              start experiencing reduced distribution starting{' '}
              <b>Jan 31, 2023</b> instead of Nov 1, 2022. If you need more time
              to update your app, you can request an extension to keep your app
              discoverable to all users until May 1, 2023.
            </Text>
            <Hr className="my-5 border-[#e8eaed]" />
          </Section>

          <Section className="px-10">
            <Text className="text-sm leading-[22px] text-[#3c4043]">
              Thank you,
            </Text>
            <Text className="text-xl leading-[22px] text-[#3c4043]">
              The Google Play team
            </Text>
          </Section>

          <Section className="w-[90%] overflow-hidden rounded-[5px] bg-[#f0fcff] pl-5">
            <Row>
              <Text className="text-sm leading-[22px] text-[#3c4043]">
                Connect with us
              </Text>
            </Row>
            <Row align="left" className="float-left w-[84px]">
              <Column className="pr-1">
                <Link href="https://notifications.google.com">
                  <Img
                    width="28"
                    height="28"
                    src={`/email-examples/templates/google-play-chat.png`}
                  />
                </Link>
              </Column>
              <Column className="pr-1">
                <Link href="https://notifications.google.com">
                  <Img
                    width="28"
                    height="28"
                    src={`/email-examples/templates/google-play-icon.png`}
                  />
                </Link>
              </Column>
              <Column className="pr-1">
                <Link href="https://notifications.google.com">
                  <Img
                    width="28"
                    height="28"
                    src={`/email-examples/templates/google-play-academy.png`}
                  />
                </Link>
              </Column>
            </Row>
            <Row>
              <Img
                className="max-w-full"
                width="540"
                height="48"
                src={`/email-examples/templates/google-play-footer.png`}
              />
            </Row>
          </Section>

          <Section className="px-10 pb-[30px]">
            <Text className="m-0 text-center text-xs leading-[22px] text-[#3c4043]">
              © 2022 Google LLC 1600 Amphitheatre Parkway, Mountain View, CA
              94043, USA
            </Text>
            <Text className="m-0 text-center text-xs leading-[22px] text-[#3c4043]">
              You have received this mandatory email service announcement to
              update you about important changes to your Google Play Developer
              account.
            </Text>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)
