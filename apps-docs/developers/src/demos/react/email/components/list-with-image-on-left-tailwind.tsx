import {
  Body,
  Column,
  Container,
  Email,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text
} from '@vezham/email-react'

const recipe = (
  <Html>
    <Head />
    <Body className="bg-white">
      <Preview>How Our Service Works: 5 Simple Steps</Preview>
      <Container className="mx-auto max-w-[600px] rounded-[8px] bg-white px-[24px] pt-[24px] pb-0">
        <Heading
          as="h1"
          className="mb-[42px] text-center text-[24px] leading-[32px]">
          How Our Service Works: 5 Simple Steps
        </Heading>
        {[
          {
            number: 1,
            imageUrl: '/email-examples/components/stagg-eletric-kettle.jpg',
            title: 'Start Your Search',
            description:
              'Search for the products you need or upload your list of requirements.',
            learnMoreLink: '#'
          },
          {
            number: 2,
            imageUrl: '/email-examples/components/atmos-vacuum-canister.jpg',
            title: 'Compare & Save',
            description:
              'Compare prices and offers from different suppliers to find the best deals.',
            learnMoreLink: '#'
          },
          {
            number: 3,
            imageUrl: '/email-examples/components/bundle-collection.jpg',
            title: 'Build Your Cart',
            description:
              'Select your desired items and add them to your shopping cart.',
            learnMoreLink: '#'
          },
          {
            number: 4,
            imageUrl: '/email-examples/components/clara-french-press.jpg',
            title: 'Enjoy The Benefits',
            description:
              'Receive your products and enjoy the savings and convenience of our service.',
            learnMoreLink: '#'
          }
        ].map(step => (
          <Section key={step.title} className="mb-[30px]">
            <Row className="mb-[24px]">
              <Column width="40%" className="w-2/5 pr-[24px]">
                <Img
                  src={step.imageUrl}
                  width="100%"
                  height="168"
                  alt={`Step image - ${step.number}`}
                  className="block w-full rounded-[4px] object-cover object-center"
                />
              </Column>
              <Column width="60%" className="w-3/5 pr-[24px]">
                <Row
                  width="24"
                  className="mb-[18px] h-[24px] w-[24px]"
                  align={undefined}>
                  <Column
                    width="24"
                    height="24"
                    className="h-[24px] w-[24px] rounded-full bg-indigo-600 text-[12px] leading-none font-semibold text-white"
                    align="center"
                    valign="middle">
                    {step.number}
                  </Column>
                </Row>
                <Heading
                  as="h2"
                  className="mt-0 mb-[8px] text-[20px] leading-none font-bold">
                  {step.title}
                </Heading>
                <Text className="m-0 text-[14px] leading-[24px] text-gray-500">
                  {step.description}
                </Text>
                <Link
                  href={step.learnMoreLink}
                  className="mt-[12px] block text-[14px] font-semibold text-indigo-600 no-underline">
                  Learn more →
                </Link>
              </Column>
            </Row>
          </Section>
        ))}
      </Container>
    </Body>
  </Html>
)

export const Example = () => {
  return <Email.Tailwind>{recipe}</Email.Tailwind>
}
