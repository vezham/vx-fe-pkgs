import {
  Body,
  Column,
  Container,
  Head,
  Heading,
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

interface Props {
  tips: { id: number; description: string }[]
}

export const Example = ({ tips }: Props) => (
  <Html>
    <Head />
    <Tailwind config={tailwindConfig}>
      <Body className="font-stack-overflow bg-[#f3f3f5]">
        <Preview>Stack overflow tips for searching</Preview>
        <Container className="mx-auto w-[680px] max-w-full bg-white">
          <Section className="flex bg-[#f3f3f5] p-5 px-[30px]">
            <Img
              width={146}
              src={`/email-examples/templates/stack-overflow-logo.png`}
            />
          </Section>

          <Section className="flex flex-col rounded-t-md bg-[#2b2d6e]">
            <Row>
              <Column className="px-[30px] py-5 pb-[15px]">
                <Heading className="text-[27px] leading-[27px] font-bold text-white">
                  Find what you want, faster
                </Heading>
                <Text className="text-[17px] leading-[24px] text-white">
                  Tips and tricks for searching on Stack Overflow
                </Text>
              </Column>
              <Column className="px-[10px] py-[30px]">
                <Img
                  className="max-w-full"
                  width={340}
                  src={`/email-examples/templates/stack-overflow-header.png`}
                />
              </Column>
            </Row>
          </Section>

          <Section className="px-[30px] pt-[30px] pb-10">
            <Heading
              as="h2"
              className="mt-0 mb-[15px] text-[21px] leading-none font-bold text-[#0c0d0e]">
              Searching for solutions
            </Heading>
            <Text className="text-[15px] leading-[21px] text-[#3c3f44]">
              With more than 18 million questions, it's possible that someone
              has already provided a solution to the problem you're facing.{' '}
            </Text>

            <Hr className="my-[30px]" />

            <Heading
              as="h2"
              className="mb-[15px] text-[21px] leading-none font-bold text-[#0c0d0e]">
              Use the search bar at the top of the page to find what you need
            </Heading>
            <Text className="text-[15px] leading-[21px] text-[#3c3f44]">
              Here are a few simple search tips to get you started:
            </Text>
            <ul>
              {tips.map(tip => (
                <li key={tip.id}>
                  <Text className="text-[15px] leading-[21px] text-[#3c3f44]">
                    {tip.description}
                  </Text>
                </li>
              ))}
            </ul>

            <Text className="text-[15px] leading-[21px] text-[#3c3f44]">
              The more information you can put in the search bar, the more
              likely you will be to either find the answer you need or feel
              confident that no one else has asked the question before.
            </Text>

            <Hr className="my-[30px]" />

            <Heading
              as="h2"
              className="mb-4 text-[21px] leading-none font-bold text-[#0c0d0e]">
              Take a break and read about the worst coder in the world
            </Heading>

            <Section className="mt-6 block">
              <Link
                className="max-w-[120px] rounded border border-solid border-[#0077cc] bg-[#0095ff] px-[17px] py-[13px] text-[17px] leading-[17px] text-white"
                href="https://stackoverflow.blog/2019/10/22/">
                I need a break
              </Link>
            </Section>
          </Section>
        </Container>

        <Section className="mx-auto mt-8 w-[680px] max-w-full px-[30px] py-0">
          <Text className="m-0 text-xs leading-[15px] text-[#9199a1]">
            You're receiving this email because your Stack Overflow activity
            triggered this tip or reminder.
          </Text>

          <Link
            href="/"
            className="mt-2 mr-[10px] mb-0 inline-block text-[12px] text-[#9199a1] underline">
            Unsubscribe from emails like this{' '}
          </Link>
          <Link
            href="/"
            className="mt-2 mr-[10px] mb-0 inline-block text-[12px] text-[#9199a1] underline">
            Edit email settings{' '}
          </Link>
          <Link
            href="/"
            className="mt-2 mr-[10px] mb-0 inline-block text-[12px] text-[#9199a1] underline">
            Contact us
          </Link>
          <Link
            href="/"
            className="mt-2 mr-[10px] mb-0 inline-block text-[12px] text-[#9199a1] underline">
            Privacy
          </Link>

          <Hr className="my-[30px] border-[#d6d8db]" />

          <Img
            width={111}
            src={`/email-examples/templates/stack-overflow-logo-sm.png`}
          />
          <Text className="my-1 text-[12px] leading-[15px] text-[#9199a1]">
            <strong>Stack Overflow</strong>, 110 William Street, 28th Floor, New
            York, NY 10038
          </Text>
          <Text className="font-stack-overflow-mono m-0 mb-8 max-w-min rounded-[1px] border border-solid border-[#d6d9dc] px-[6px] pt-1 pb-[3px] text-[11px] leading-none text-[#e06c77]">
            {'<3'}
          </Text>
        </Section>
      </Body>
    </Tailwind>
  </Html>
)

Example.PreviewProps = {
  tips: [
    {
      id: 1,
      description:
        'To find a specific phrase, enter it in quotes: "local storage"'
    },
    {
      id: 2,
      description:
        'To search within specific tag(s), enter them in square brackets: [javascript]'
    },
    {
      id: 3,
      description:
        'Combine them to get even more precise results - [javascript] "local storage" searches for the phrase “local storage” in questions that have the [javascript] tag'
    }
  ]
} satisfies Props
