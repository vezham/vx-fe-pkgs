import { Column, Email, Img, Row, Section, Text } from '@vezham/email-react'

const recipe = (
  <Section className="my-[16px]">
    <Row>
      <Text className="m-0 text-[24px] leading-[32px] font-semibold text-gray-900">
        Modern Comfort
      </Text>
      <Text className="mt-[8px] text-[16px] leading-[24px] text-gray-500">
        Experience contemporary bliss with our sleek and cozy furniture
        collection, designed for optimal comfort and style
      </Text>
    </Row>
    <Row className="mt-[16px]">
      <Column align="center" className="w-1/3 pr-[12px] align-baseline">
        <Img
          alt="heart icon"
          height="48"
          src="/email-examples/components/heart-icon.png"
          width="48"
        />
        <Text className="m-0 mt-[16px] text-[20px] leading-[24px] font-semibold text-gray-900">
          Timeless Charm
        </Text>
        <Text className="mt-[8px] mb-0 text-[16px] leading-[24px] text-gray-500">
          Classic designs that never go out of style. Experience enduring
          elegance
        </Text>
      </Column>
      <Column align="center" className="w-1/3 pl-[12px] align-baseline">
        <Img
          alt="rocket icon"
          height="48"
          src="/email-examples/components/rocket-icon.png"
          width="48"
        />
        <Text className="m-0 mt-[16px] text-[20px] leading-[28px] font-semibold text-gray-900">
          Functional Beauty
        </Text>
        <Text className="mt-[8px] mb-0 text-[16px] leading-[24px] text-gray-500">
          Seamlessly blending form and function. Furniture that enhances your
          everyday life.
        </Text>
      </Column>
      <Column align="center" className="w-1/3 pl-[12px] align-baseline">
        <Img
          alt="megaphone icon"
          height="48"
          src="/email-examples/components/megaphone-icon.png"
          width="48"
        />
        <Text className="m-0 mt-[16px] text-[20px] leading-[28px] font-semibold text-gray-900">
          Endless Comfort
        </Text>
        <Text className="mt-[8px] mb-0 text-[16px] leading-[24px] text-gray-500">
          Sink into pure relaxation. Discover furniture that embraces your
          well-being.
        </Text>
      </Column>
    </Row>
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
