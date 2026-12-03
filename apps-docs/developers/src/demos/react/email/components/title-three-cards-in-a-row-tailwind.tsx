import { Button, Email, Img, Row, Section, Text } from '@vezham/email-react'

const recipe = (
  <Section className="my-[16px]">
    <Row>
      <Text className="m-0 text-[20px] leading-[28px] font-semibold text-gray-900">
        Timing Products
      </Text>
      <Text className="mt-[8px] text-[16px] leading-[24px] text-gray-500">
        Dieter Rams consistently implemented his design principles over the
        course of over three decades as the Braun design leader.
      </Text>
    </Row>
    <Email.Row className="mt-[16px]">
      <Email.Column className="py-[16px] pr-[4px] text-left max-sm:block max-sm:w-full">
        <Img
          alt="Braun Analogue Clock"
          className="w-full rounded-[8px] object-cover"
          height={180}
          src="/email-examples/components/braun-analogue-clock.jpg"
        />
        <Text className="m-0 mt-[24px] text-[20px] leading-[28px] font-semibold text-gray-900">
          Analogue Clock
        </Text>
        <Text className="m-0 mt-[16px] text-[16px] leading-[24px] text-gray-500">
          Thoughtful and simply designed.
        </Text>
        <Text className="m-0 mt-[8px] text-[16px] leading-[24px] font-semibold text-gray-900">
          $40.00
        </Text>
        <Button
          className="mt-[16px] rounded-[8px] bg-indigo-600 px-[24px] py-[12px] font-semibold text-white"
          href="https://vezham.com">
          Buy
        </Button>
      </Email.Column>
      <Email.Column className="px-[4px] py-[16px] text-left max-sm:block max-sm:w-full">
        <Img
          alt="Braun Wall Clock"
          className="w-full rounded-[8px] object-cover"
          height={180}
          src="/email-examples/components/braun-wall-clock.jpg"
        />
        <Text className="m-0 mt-[24px] text-[20px] leading-[28px] font-semibold text-gray-900">
          Wall Clock
        </Text>
        <Text className="m-0 mt-[16px] text-[16px] leading-[24px] text-gray-500">
          The original easy to read dial layout.
        </Text>
        <Text className="m-0 mt-[8px] text-[16px] leading-[24px] font-semibold text-gray-900">
          $45.00
        </Text>
        <Button
          className="mt-[16px] rounded-[8px] bg-indigo-600 px-[24px] py-[12px] font-semibold text-white"
          href="https://vezham.com">
          Buy
        </Button>
      </Email.Column>
      <Email.Column className="py-[16px] pl-[4px] text-left max-sm:block max-sm:w-full">
        <Img
          alt="Braun Classic Watch"
          className="w-full rounded-[8px] object-cover"
          height={180}
          src="/email-examples/components/braun-classic-watch.jpg"
        />
        <Text className="m-0 mt-[24px] text-[20px] leading-[28px] font-semibold text-gray-900">
          Classic Watch
        </Text>
        <Text className="m-0 mt-[16px] text-[16px] leading-[24px] text-gray-500">
          Functional, classic, and built to last.
        </Text>
        <Text className="m-0 mt-[8px] text-[16px] leading-[24px] font-semibold text-gray-900">
          $210.00
        </Text>
        <Button
          className="mt-[16px] rounded-[8px] bg-indigo-600 px-[24px] py-[12px] font-semibold text-white"
          href="https://vezham.com">
          Buy
        </Button>
      </Email.Column>
    </Email.Row>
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
