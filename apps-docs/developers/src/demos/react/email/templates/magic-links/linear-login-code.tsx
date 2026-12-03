import {
  Body,
  Button,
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
  validationCode?: string
}

export const Example = ({ validationCode }: Props) => (
  <Html>
    <Head />
    <Tailwind config={tailwindConfig}>
      <Body className="font-linear bg-white">
        <Preview>Your login code for Linear</Preview>
        <Container className="mx-auto my-0 max-w-[560px] px-0 pt-5 pb-12">
          <Img
            src={`/email-examples/templates/linear-logo.png`}
            width="42"
            height="42"
            alt="Linear"
            className="h-[42px] w-[42px] rounded-3xl"
          />
          <Heading className="px-0 pt-[17px] pb-0 text-[24px] leading-[1.3] font-normal tracking-[-0.5px] text-[#484848]">
            Your login code for Linear
          </Heading>
          <Section className="px-0 py-[27px]">
            <Button
              className="block rounded bg-[#5e6ad2] px-[23px] py-[11px] text-center text-[15px] font-semibold text-white no-underline"
              href="https://linear.app">
              Login to Linear
            </Button>
          </Section>
          <Text className="mx-0 mt-0 mb-[15px] text-[15px] leading-[1.4] text-[#3c4149]">
            This link and code will only be valid for the next 5 minutes. If the
            link does not work, you can use the login verification code
            directly:
          </Text>
          <code className="rounded bg-[#dfe1e4] px-1 py-px font-mono text-[21px] font-bold tracking-[-0.3px] text-[#3c4149]">
            {validationCode}
          </code>
          <Hr className="mt-[42px] mb-[26px] border-[#dfe1e4]" />
          <Link
            href="https://linear.app"
            className="text-[14px] text-[#b4becc]">
            Linear
          </Link>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)

Example.PreviewProps = {
  validationCode: 'tt226-5398x'
} as Props
