import { Email, Img, Row, Section, Text } from '@vezham/email-react'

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
    <table width="100%">
      <tr className="mt-[16px] w-full">
        <td align="center" className="w-1/2 pr-[12px] align-baseline">
          <Img
            alt="heart icon"
            height="48"
            src="/email-examples/components/heart-icon.png"
            width="48"
          />
          <Text className="m-0 mt-[16px] text-[20px] leading-[28px] font-semibold text-gray-900">
            Timeless Beauty
          </Text>
          <Text className="mt-[8px] mb-0 text-[16px] leading-[24px] text-gray-500">
            Indulge in the enduring beauty of our furniture pieces, crafted with
            exquisite attention to detail and timeless design
          </Text>
        </td>
        <td align="center" className="w-1/2 pr-[12px] align-baseline">
          <Img
            alt="rocket icon"
            height="48"
            src="/email-examples/components/rocket-icon.png"
            width="48"
          />
          <Text className="m-0 mt-[16px] text-[20px] leading-[28px] font-semibold text-gray-900">
            Effortless Function
          </Text>
          <Text className="mt-[8px] mb-0 text-[16px] leading-[24px] text-gray-500">
            Discover furniture that seamlessly combines form and function,
            making everyday living a breeze with its practicality
          </Text>
        </td>
      </tr>
      <tr className="mt-[16px] w-full">
        <td align="center" className="w-1/2 pr-[12px] align-baseline">
          <Img
            alt="megaphone icon"
            height="48"
            src="/email-examples/components/megaphone-icon.png"
            width="48"
          />
          <Text className="m-0 mt-[16px] text-[20px] leading-[28px] font-semibold text-gray-900">
            Customize Your Space
          </Text>
          <Text className="mt-[8px] mb-0 text-[16px] leading-[24px] text-gray-500">
            Personalize your living environment with our customizable furniture
            options, allowing you to tailor your space to perfection
          </Text>
        </td>
        <td align="center" className="w-1/2 pr-[12px] align-baseline">
          <Img
            alt="cube icon"
            height="48"
            src="/email-examples/components/cube-icon.png"
            width="48"
          />
          <Text className="m-0 mt-[16px] text-[20px] leading-[28px] font-semibold text-gray-900">
            Outdoor Serenity
          </Text>
          <Text className="mt-[8px] mb-0 text-[16px] leading-[24px] text-gray-500">
            Create a tranquil outdoor retreat with our premium outdoor
            furniture, offering both durability and serene relaxation
          </Text>
        </td>
      </tr>
    </table>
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
