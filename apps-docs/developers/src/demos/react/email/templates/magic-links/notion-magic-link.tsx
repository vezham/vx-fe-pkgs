import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Tailwind,
  Text
} from '@vezham/email-react'

import tailwindConfig from '../shared/tailwind.config'

interface Props {
  loginCode?: string
}

export const Example = ({ loginCode }: Props) => (
  <Html>
    <Head />
    <Tailwind config={tailwindConfig}>
      <Body className="font-notion bg-white">
        <Preview>Log in with this magic link</Preview>
        <Container className="mx-auto px-3">
          <Heading className="mx-0 my-10 p-0 text-[24px] text-[#333]">
            Login
          </Heading>
          <Link
            href="https://notion.so"
            target="_blank"
            className="mb-4 block text-[14px] text-[#2754C5] underline">
            Click here to log in with this magic link
          </Link>
          <Text className="my-6 mb-3.5 text-[14px] text-[#333]">
            Or, copy and paste this temporary login code:
          </Text>
          <code className="inline-block w-9/10 rounded-md border border-solid border-[#eee] bg-[#f4f4f4] px-[4.5%] py-4 text-[#333]">
            {loginCode}
          </code>
          <Text className="mt-3.5 mb-4 text-[14px] text-[#ababab]">
            If you didn&apos;t try to login, you can safely ignore this email.
          </Text>
          <Text className="mt-3.5 mb-9.5 text-[14px] text-[#ababab]">
            Hint: You can set a permanent password in Settings & members → My
            account.
          </Text>
          <Img
            src={`/email-examples/templates/notion-logo.png`}
            width="32"
            height="32"
            alt="Notion's Logo"
          />
          <Text className="mt-3 mb-6 text-[12px] leading-[22px] text-[#898989]">
            <Link
              href="https://notion.so"
              target="_blank"
              className="text-[14px] text-[#898989] underline">
              Notion.so
            </Link>
            , the all-in-one-workspace
            <br />
            for your notes, tasks, wikis, and databases.
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)

Example.PreviewProps = {
  loginCode: 'sparo-ndigo-amurt-secan'
} as Props
