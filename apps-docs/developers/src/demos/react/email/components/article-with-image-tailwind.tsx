import { Button, Email, Heading, Img, Section, Text } from '@vezham/email-react'

const recipe = (
  <Section className="my-[16px]">
    <Img
      alt="Herman Miller Chair"
      className="w-full rounded-[12px] object-cover"
      height="320"
      src="/email-examples/components/herman-miller-chair.jpg"
    />
    <Section className="mt-[32px] text-center">
      <Text className="my-[16px] text-[18px] leading-[28px] font-semibold text-indigo-600">
        Our new article
      </Text>
      <Heading
        as="h1"
        className="m-0 mt-[8px] text-[36px] leading-[36px] font-semibold text-gray-900">
        Designing with Furniture
      </Heading>
      <Text className="text-[16px] leading-[24px] text-gray-500">
        Unleash your inner designer as we explore how furniture plays a vital
        role in creating stunning interiors, offering insights into choosing the
        right pieces, arranging them harmoniously, and infusing your space with
        personality.
      </Text>
      <Button
        className="mt-[16px] rounded-[8px] bg-indigo-600 px-[40px] py-[12px] font-semibold text-white"
        href="https://vezham.com">
        Read more
      </Button>
    </Section>
  </Section>
)

export const Example = () => {
  return (
    <Email.Tailwind>
      <Email.Html>
        <Email.Head />
        <Email.Body>{recipe}</Email.Body>
      </Email.Html>
    </Email.Tailwind>
  )
}
