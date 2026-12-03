import { Button, Email, Heading, Img, Section, Text } from '@vezham/email-react'

const recipe = (
  <Section className="my-[16px]">
    <Img
      alt="Braun Collection"
      className="w-full rounded-[12px] object-cover"
      height={320}
      src="/email-examples/components/braun-collection.jpg"
    />
    <Section className="mt-[32px] text-center">
      <Text className="mt-[16px] text-[18px] leading-[28px] font-semibold text-indigo-600">
        Classic Watches
      </Text>
      <Heading
        as="h1"
        className="text-[36px] leading-[40px] font-semibold tracking-[0.4px] text-gray-900">
        Elegant Comfort
      </Heading>
      <Text className="mt-[8px] text-[16px] leading-[24px] text-gray-500">
        Dieter Rams’ work has an outstanding quality which distinguishes it from
        the vast majority of industrial design of the entire 20th Century.
      </Text>
      <Text className="text-[16px] leading-[24px] font-semibold text-gray-900">
        $210.00
      </Text>
      <Button
        className="mt-[16px] rounded-[8px] bg-indigo-600 px-[24px] py-[12px] font-semibold text-white"
        href="https://vezham.com">
        Buy now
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
