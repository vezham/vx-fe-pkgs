import {
  Body,
  Button,
  Column,
  Container,
  Email,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Row,
  Section,
  Text
} from '@vezham/email-react'

const recipe = (
  <Html>
    <Head />
    <Body>
      <Preview>
        How satisfied were you overall with the initial conversation about your
        claim?
      </Preview>
      <Container className="mx-auto max-w-[600px] rounded-[8px] bg-white px-[42px] py-[24px]">
        <Heading className="mb-[16px] text-[24px] leading-[32px]">
          How satisfied were you overall with the initial conversation about
          your claim?
        </Heading>
        <Text className="mb-[42px] text-[14px] leading-[24px] text-gray-500">
          Your feedback is important to us and it will be used to better serve
          our customers.
        </Text>
        <Section className="max-w-[300px]">
          <Row>
            <Column className="w-[100px] text-center">
              <Text className="ml-[12px] text-left text-[12px] leading-none text-[rgb(68,68,68)]">
                Dissatisfied
              </Text>
            </Column>
            <Column className="w-[100px] text-center">
              <Text className="mr-[12px] text-right text-[12px] leading-none text-[rgb(68,68,68)]">
                Satisfied
              </Text>
            </Column>
          </Row>
        </Section>
        <Section className="mt-[12px] mb-[24px]" align="center">
          <Row width={undefined}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Column
                key={i}
                width="51"
                height="43"
                className="h-[43px] w-[51px] px-[4px]"
                align="center"
                valign="middle">
                <Button
                  href={`?rating=${i + 1}`}
                  className="m-0 box-border h-[43px] w-[43px] rounded-[6px] bg-indigo-600 p-[12px] text-center text-[16px] leading-none font-semibold text-white">
                  {i + 1}
                </Button>
              </Column>
            ))}
          </Row>
        </Section>
        <Section>
          <Hr />
          <Text className="mt-[30px] text-center text-[12px] leading-[16px] font-medium text-gray-500">
            Customer Experience Research Team
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
)

export const Example = () => {
  return <Email.Tailwind>{recipe}</Email.Tailwind>
}
