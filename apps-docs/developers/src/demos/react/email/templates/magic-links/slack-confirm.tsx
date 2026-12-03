import {
  Body,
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

import tailwindConfig from '../shared/tailwind.config'

interface Props {
  validationCode?: string
}

export const Example = ({ validationCode }: Props) => (
  <Html>
    <Head />
    <Tailwind config={tailwindConfig}>
      <Body className="font-slack mx-auto my-0 bg-white">
        <Preview>Confirm your email address</Preview>
        <Container className="mx-auto my-0 px-5 py-0">
          <Section className="mt-8">
            <Img
              src={`/email-examples/templates/slack-logo.png`}
              width="120"
              height="36"
              alt="Slack"
            />
          </Section>
          <Heading className="mx-0 my-[30px] p-0 text-4xl leading-[42px] font-bold text-[#1d1c1d]">
            Confirm your email address
          </Heading>
          <Text className="mb-7.5 text-xl">
            Your confirmation code is below - enter it in your open browser
            window and we'll help you get signed in.
          </Text>

          <Section className="mb-[30px] rounded bg-[rgb(245,244,245)] px-[10px] py-10">
            <Text className="text-center align-middle text-3xl leading-[24px]">
              {validationCode}
            </Text>
          </Section>

          <Text className="text-sm leading-6 text-black">
            If you didn't request this email, there's nothing to worry about,
            you can safely ignore it.
          </Text>

          <Section>
            <Row className="mb-8 pr-2 pl-2">
              <Column className="w-2/3">
                <Img
                  src={`/email-examples/templates/slack-logo.png`}
                  width="120"
                  height="36"
                  alt="Slack"
                />
              </Column>
              <Column align="right">
                <Link href="/">
                  <Img
                    src={`/email-examples/templates/slack-twitter.png`}
                    width="32"
                    height="32"
                    alt="Slack"
                    className="ml-2 inline"
                  />
                </Link>
                <Link href="/">
                  <Img
                    src={`/email-examples/templates/slack-facebook.png`}
                    width="32"
                    height="32"
                    alt="Slack"
                    className="ml-2 inline"
                  />
                </Link>
                <Link href="/">
                  <Img
                    src={`/email-examples/templates/slack-linkedin.png`}
                    width="32"
                    height="32"
                    alt="Slack"
                    className="ml-2 inline"
                  />
                </Link>
              </Column>
            </Row>
          </Section>

          <Section>
            <Link
              className="text-[#b7b7b7] underline"
              href="https://slackhq.com"
              target="_blank"
              rel="noopener noreferrer">
              Our blog
            </Link>
            &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
            <Link
              className="text-[#b7b7b7] underline"
              href="https://slack.com/legal"
              target="_blank"
              rel="noopener noreferrer">
              Policies
            </Link>
            &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
            <Link
              className="text-[#b7b7b7] underline"
              href="https://slack.com/help"
              target="_blank"
              rel="noopener noreferrer">
              Help center
            </Link>
            &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
            <Link
              className="text-[#b7b7b7] underline"
              href="https://slack.com/community"
              target="_blank"
              rel="noopener noreferrer"
              data-auth="NotApplicable"
              data-linkindex="6">
              Slack Community
            </Link>
            <Text className="mb-[50px] text-left text-xs leading-[15px] text-[#b7b7b7]">
              ©2022 Slack Technologies, LLC, a Salesforce company. <br />
              500 Howard Street, San Francisco, CA 94105, USA <br />
              <br />
              All rights reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)

Example.PreviewProps = {
  validationCode: 'DJZ-TLX'
} as Props
