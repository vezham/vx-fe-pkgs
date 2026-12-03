import {
  Column,
  Email,
  Img,
  Link,
  Row,
  Section,
  Text
} from '@vezham/email-react'

const recipe = (
  <Section className="my-[16px]">
    <Section>
      <Row>
        <Text className="m-0 text-[16px] leading-[24px] font-semibold text-indigo-600">
          Drinkware
        </Text>
        <Text className="m-0 mt-[8px] text-[24px] leading-[32px] font-semibold text-gray-900">
          Ceramic Mugs
        </Text>
        <Text className="mt-[8px] text-[16px] leading-[24px] text-gray-500">
          Picasso your pour with a sleek ceramic cup designed for beautiful
          espresso drinks. Engineered for the outdoors and designed to enhance
          the taste of your libation of choice.
        </Text>
      </Row>
    </Section>
    <Section className="mt-[16px]">
      <Link href="#">
        <Img
          alt="Mugs Collection"
          className="rounded-[12px] object-cover"
          height={288}
          src="/email-examples/components/mugs-collection.jpg"
          width="100%"
        />
      </Link>
      <Row className="mt-[16px]">
        <Column className="w-1/2 pr-[8px]">
          <Link href="#">
            <Img
              alt="Monty Art Cup - 1"
              className="rounded-[12px] object-cover"
              height={288}
              src="/email-examples/components/monty-art-cup-1.jpg"
              width="100%"
            />
          </Link>
        </Column>
        <Column className="w-1/2 pl-[8px]">
          <Link href="#">
            <Img
              alt="Monty Art Cup - 2"
              className="rounded-[12px] object-cover"
              height={288}
              src="/email-examples/components/monty-art-cup-2.jpg"
              width="100%"
            />
          </Link>
        </Column>
      </Row>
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
