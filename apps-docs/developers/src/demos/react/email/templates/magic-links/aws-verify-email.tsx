import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import tailwindConfig from '../shared/tailwind.config'

interface Props {
  verificationCode?: string
}

export const Example = ({ verificationCode }: Props) => {
  return (
    <Html>
      <Head />
      <Tailwind config={tailwindConfig}>
        <Body className="font-aws bg-white text-[#212121]">
          <Preview>AWS Email Verification</Preview>
          <Container className="mx-auto bg-[#eee] p-5">
            <Section className="bg-white">
              <Section className="flex items-center justify-center bg-[#252f3d] py-5">
                <Img
                  src={`/email-examples/templates/aws-logo.png`}
                  width="75"
                  height="45"
                  alt="AWS's Logo"
                />
              </Section>
              <Section className="px-[35px] py-[25px]">
                <Heading className="mb-[15px] text-[20px] font-bold text-[#333]">
                  Verify your email address
                </Heading>
                <Text className="mx-0 mt-6 mb-[14px] text-[14px] leading-[24px] text-[#333]">
                  Thanks for starting the new AWS account creation process. We
                  want to make sure it's really you. Please enter the following
                  verification code when prompted. If you don&apos;t want to
                  create an account, you can ignore this message.
                </Text>
                <Section className="flex items-center justify-center">
                  <Text className="m-0 text-center text-[14px] font-bold text-[#333]">
                    Verification code
                  </Text>

                  <Text className="mx-0 my-[10px] text-center text-[36px] font-bold text-[#333]">
                    {verificationCode}
                  </Text>
                  <Text className="m-0 text-center text-[14px] text-[#333]">
                    (This code is valid for 10 minutes)
                  </Text>
                </Section>
              </Section>
              <Hr />
              <Section className="px-[35px] py-[25px]">
                <Text className="m-0 text-[14px] text-[#333]">
                  Amazon Web Services will never email you and ask you to
                  disclose or verify your password, credit card, or banking
                  account number.
                </Text>
              </Section>
            </Section>
            <Text className="mx-0 my-[24px] px-5 py-0 text-[12px] text-[#333]">
              This message was produced and distributed by Amazon Web Services,
              Inc., 410 Terry Ave. North, Seattle, WA 98109. © 2022, Amazon Web
              Services, Inc.. All rights reserved. AWS is a registered trademark
              of{' '}
              <Link
                href="https://amazon.com"
                target="_blank"
                className="text-[14px] text-[#2754C5] underline">
                Amazon.com
              </Link>
              , Inc. View our{' '}
              <Link
                href="https://amazon.com"
                target="_blank"
                className="text-[14px] text-[#2754C5] underline">
                privacy policy
              </Link>
              .
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

Example.PreviewProps = {
  verificationCode: '596853'
} satisfies Props
