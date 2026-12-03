import { Email, Img, Link, Section, Text } from '@vezham/email-react'

const recipe = (
  <Section className="my-[16px] text-center">
    <Section className="inline-block w-full max-w-[250px] text-left align-top">
      <Text className="m-0 text-[16px] leading-[24px] font-semibold text-indigo-600">
        What's new
      </Text>
      <Text className="m-0 mt-[8px] text-[20px] leading-[28px] font-semibold text-gray-900">
        Versatile Comfort
      </Text>
      <Text className="mt-[8px] text-[16px] leading-[24px] text-gray-500">
        Experience ultimate comfort and versatility with our furniture
        collection, designed to adapt to your ever-changing needs.
      </Text>
      <Link className="text-indigo-600 underline" href="https://vezham.com">
        Read more
      </Link>
    </Section>
    <Section className="my-[8px] inline-block w-full max-w-[220px] align-top">
      <Img
        alt="An aesthetic picture taken of an Iphone, flowers, glasses and a card that reads 'Gucci, bloom' coming out of a leathered bag with a ziper"
        className="rounded-[8px] object-cover"
        height={220}
        src="/email-examples/components/versatile-comfort.jpg"
        width={220}
      />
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
