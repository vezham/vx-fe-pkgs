import {
  Body,
  Button,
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

interface Props {
  authorName?: string
  authorImage?: string
  reviewText?: string
}

export const Example = ({ authorName, authorImage, reviewText }: Props) => {
  const previewText = `Read ${authorName}'s review`

  return (
    <Html>
      <Head />

      <Tailwind config={tailwindConfig}>
        <Body className="font-airbnb bg-white">
          <Preview>{previewText}</Preview>
          <Container className="mx-auto w-[580px] max-w-full py-5 pb-12">
            <Section>
              <Img
                src={`/email-examples/templates/airbnb-logo.png`}
                width="96"
                height="30"
                alt="Airbnb"
              />
            </Section>
            <Section>
              <Img
                src={authorImage}
                width="96"
                height="96"
                alt={authorName}
                className="mx-auto mb-4 rounded-full"
              />
            </Section>
            <Section className="pb-5">
              <Row>
                <Text className="text-[32px] leading-[1.3] font-bold text-[#484848]">
                  Here's what {authorName} wrote
                </Text>
                <Text className="rounded bg-[#f2f3f3] p-6 text-lg leading-[1.4] text-[#484848]">
                  {reviewText}
                </Text>
                <Text className="text-lg leading-[1.4] text-[#484848]">
                  Now that the review period is over, we've posted {authorName}
                  's review to your Airbnb profile.
                </Text>
                <Text className="pb-4 text-lg leading-[1.4] text-[#484848]">
                  While it's too late to write a review of your own, you can
                  send your feedback to {authorName} using your Airbnb message
                  thread.
                </Text>

                <Button
                  className="block rounded-sm bg-[#ff5a5f] px-[30px] py-[19px] text-center text-[18px] text-white no-underline"
                  href="https://www.airbnb.com">
                  Send My Feedback
                </Button>
              </Row>
            </Section>

            <Hr className="my-5 border-[#cccccc]" />

            <Section>
              <Row>
                <Text className="text-lg leading-[1.4] font-bold text-[#484848]">
                  Common questions
                </Text>
                <Text>
                  <Link
                    href="https://www.airbnb.com"
                    className="block text-lg leading-[1.4] text-[#ff5a5f]">
                    How do reviews work?
                  </Link>
                </Text>
                <Text>
                  <Link
                    href="https://www.airbnb.com"
                    className="block text-lg leading-[1.4] text-[#ff5a5f]">
                    How do star ratings work?
                  </Link>
                </Text>
                <Text>
                  <Link
                    href="https://www.airbnb.com"
                    className="block text-lg leading-[1.4] text-[#ff5a5f]">
                    Can I leave a review after 14 days?
                  </Link>
                </Text>
                <Hr className="my-5 border-[#cccccc]" />
                <Text className="mb-2.5 text-[14px] leading-[24px] text-[#9ca299]">
                  Airbnb, Inc., 888 Brannan St, San Francisco, CA 94103
                </Text>
                <Link
                  href="https://www.airbnb.com"
                  className="text-[14px] text-[#9ca299] underline">
                  Report unsafe behavior
                </Link>
              </Row>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

Example.PreviewProps = {
  authorName: 'Alex',
  authorImage: `/email-examples/templates/airbnb-review-user.jpg`,
  reviewText: `“Alan was a great guest! Easy communication, the apartment was left
    in great condition, very polite, and respectful of all house rules.
    He’s welcome back anytime and would easily recommend him to any
    host!”`
} as Props

Example.tailwindConfig = tailwindConfig
