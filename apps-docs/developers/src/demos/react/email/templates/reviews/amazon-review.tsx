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

interface Props {
  titleText: string
  reviewText: string
  reviwStars: string[]
  socialMediaIcons: string[]
}

export const Example = ({
  titleText,
  reviewText,
  reviwStars,
  socialMediaIcons
}: Props) => {
  return (
    <Html>
      <Head />

      <Tailwind config={tailwindConfig}>
        <Body className="font-amazon bg-white">
          <Preview>Amazon Review</Preview>
          <Container className="mx-auto w-[640px] border-t-4 border-solid border-[#FF9900] p-5">
            <Section>
              <Row>
                <Column align="center">
                  <Link href="https://www.amazon.com">
                    <Img
                      src={`/email-examples/templates/amazon-prime-logo.png`}
                      width="109"
                      height="48"
                      alt="Amazon Prime Logo"
                    />
                  </Link>
                </Column>
              </Row>
            </Section>

            <Section>
              <Row>
                <Column align="center">
                  <Text className="my-5 text-4xl leading-[38px] font-normal text-[#232f3e]">
                    {titleText}
                  </Text>
                  <Text>{reviewText}</Text>
                </Column>
              </Row>
            </Section>

            <Section>
              <Row>
                <Column>
                  <Img
                    src={`/email-examples/templates/amazon-book.jpg`}
                    alt="Amazon Book"
                    width="274"
                    height="350"
                  />
                </Column>

                <Column className="pl-[30px]">
                  <Text>
                    14 Habits of Highly Productive Developers (English Edition)
                  </Text>
                  <Text>Start with rating this product</Text>

                  {reviwStars.map((star, index) => (
                    <Img
                      key={index}
                      src={star}
                      alt="Amazon Rating"
                      className="inline-block"
                    />
                  ))}

                  <Text>
                    Your reviews will be posted on Amazon using your public
                    name.
                    <Link>Check your public name.</Link>
                  </Text>
                </Column>
              </Row>
            </Section>

            <Section>
              <Row>
                <Column align="center">
                  <Text className="bg-[#008296] px-0 py-2 text-white">
                    How about evaluating a previous purchase?{' '}
                    <Link className="cursor-pointer text-white underline">
                      View more
                    </Link>
                  </Text>
                </Column>
              </Row>
            </Section>

            <Hr className="border-[#cccccc]" />

            <Section>
              <Row>
                <Column>
                  <Img
                    src={`/email-examples/templates/amazon-logo.png`}
                    alt="Amazon Logo"
                    width="93"
                    height="23"
                  />
                </Column>

                <Column align="right">
                  {socialMediaIcons.map((src, index) => (
                    <Img
                      key={index}
                      src={src}
                      alt="Amazon Social Midia"
                      width="30"
                      height="30"
                      className="ml-2.5 inline-block"
                    />
                  ))}
                </Column>
              </Row>
            </Section>

            <Section>
              <Row>
                <Text className="my-2 text-[10px] text-[#666666]">
                  Customer reviews must adhere to the{' '}
                  <Link className="cursor-pointer text-[#666666] underline">
                    Community Guidelines
                  </Link>{' '}
                  .
                </Text>
                <Text className="my-2 text-[10px] text-[#666666]">
                  We hope this message was helpful to you. However, if you
                  prefer not to receive this type of communication from{' '}
                  <Link className="cursor-pointer text-[#1155cc] underline">
                    Amazon.com
                  </Link>{' '}
                  at{' '}
                  <Link className="cursor-pointer text-[#1155cc] underline">
                    alanturing@gmail.com{' '}
                  </Link>
                  ,{' '}
                  <Link className="cursor-pointer text-[#999999] underline">
                    click here
                  </Link>{' '}
                  .
                </Text>
                <Text className="my-2 text-[10px] text-[#666666]">
                  Please note that product prices and availability are subject
                  to change.
                </Text>
                <Text className="my-2 text-[10px] text-[#666666]">
                  © 2023 Amazon.com, Inc. or its affiliates. Amazon and all
                  associated marks are trademarks of Amazon.com, Inc. or its
                  affiliates.
                </Text>
                <Text className="my-2 text-[10px] text-[#666666]">
                  Reference: 706784740
                </Text>
              </Row>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

Example.PreviewProps = {
  titleText: 'Your opinion is important!',
  reviewText:
    'Alan Turing, do you have a moment? We would like to know if everything went well for you. Take a moment to review your most recent purchases.',
  reviwStars: Array(5).fill(`/email-examples/templates/amazon-rating.gif`),
  socialMediaIcons: [
    `/email-examples/templates/amazon-instagram.jpg`,
    `/email-examples/templates/amazon-facebook.jpg`,
    `/email-examples/templates/amazon-twitter.jpg`
  ]
} satisfies Props

Example.tailwindConfig = tailwindConfig
