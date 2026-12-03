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
  magicLink?: string
}

export const Example = ({ magicLink }: Props) => (
  <Html>
    <Head />
    <Tailwind config={tailwindConfig}>
      <Body className="font-raycast bg-white">
        <Preview>Log in with this magic link.</Preview>
        <Container className="mx-auto my-0 bg-[url('/email-examples/templates/raycast-bg.png')] [background-position:bottom] [background-repeat:no-repeat] px-[25px] pt-5 pb-12">
          <Img
            src={`/email-examples/templates/raycast-logo.png`}
            width={48}
            height={48}
            alt="Raycast"
          />
          <Heading className="mt-12 text-[28px] font-bold">
            🪄 Your magic link
          </Heading>
          <Section className="mx-0 my-6">
            <Text className="text-base leading-6.5">
              <Link className="text-[#FF6363]" href={magicLink}>
                👉 Click here to sign in 👈
              </Link>
            </Text>
            <Text className="text-base leading-6.5">
              If you didn't request this, please ignore this email.
            </Text>
          </Section>
          <Text className="text-base leading-6.5">
            Best,
            <br />- Raycast Team
          </Text>
          <Hr className="mt-12 border-[#dddddd]" />
          <Img
            src={`/email-examples/templates/raycast-logo.png`}
            width={32}
            height={32}
            style={{
              WebkitFilter: 'grayscale(100%)'
            }}
            className="mx-0 my-5 [filter:grayscale(100%)]"
          />
          <Text className="ml-1 text-xs leading-6 text-[#8898aa]">
            Raycast Technologies Inc.
          </Text>
          <Text className="ml-1 text-xs leading-6 text-[#8898aa]">
            2093 Philadelphia Pike #3222, Claymont, DE 19703
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)

Example.PreviewProps = {
  magicLink: 'https://raycast.com'
} as Props
