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
      <Preview>Customer Reviews</Preview>
      <Container className="mx-auto max-w-[400px] rounded-[8px] bg-white px-[42px] py-[24px]">
        <Section>
          <Heading as="h1" className="text-[24px] leading-[32px]">
            Customer Reviews
          </Heading>
          <div className="mt-[12px] flex flex-col">
            <Text className="hidden">4 out of 5 stars</Text>
          </div>
          <Section className="my-[24px]">
            <Heading as="h2" className="hidden">
              Review data
            </Heading>
            <dl className="m-0">
              {[
                { rating: 5, count: 1019 },
                { rating: 4, count: 162 },
                { rating: 3, count: 97 },
                { rating: 2, count: 199 },
                { rating: 1, count: 147 }
              ].map(({ count, rating }) => (
                <Row
                  key={rating}
                  className="text-[14px] leading-[20px]"
                  align="center">
                  <Column align="center" valign="middle">
                    <Row>
                      <Column>
                        <dt>
                          <Row>
                            <Column width={undefined}>
                              <Text className="w-[12px] font-medium text-gray-500">
                                {rating}
                                <span className="hidden"> star reviews</span>
                              </Text>
                            </Column>
                            <Column
                              width="264"
                              height="12"
                              className="h-[12px] w-[264px] pl-[12px]"
                              aria-hidden="true"
                              valign="middle">
                              <Row
                                width="264"
                                className="h-[12px] w-[264px] rounded-[6px] border border-solid border-gray-200 bg-gray-100">
                                <Column
                                  height="12"
                                  className="h-[12px] rounded-[6px] bg-indigo-600"
                                  width={(count / 1624) * 264}
                                  style={{
                                    width: `${(count / 1624) * 264}px`
                                  }}
                                />
                                <Column
                                  width={(1 - count / 1624) * 264}
                                  style={{
                                    width: `${(1 - count / 1624) * 264}px`
                                  }}
                                />
                              </Row>
                            </Column>
                          </Row>
                        </dt>
                      </Column>
                      <Column width="100%" className="w-full">
                        <dd className="ml-[12px] text-right text-[12px] leading-none font-medium text-gray-500 [font-variant-numeric:tabular-nums]">
                          {Math.round((count / 1624) * 100)}%
                        </dd>
                      </Column>
                    </Row>
                  </Column>
                </Row>
              ))}
            </dl>
            <Text className="mt-[14px] text-center text-[12px] leading-[24px] text-gray-500">
              Based on <span className="font-semibold">1624</span> Reviews
            </Text>
          </Section>
          <Hr />
          <Section className="mt-[30px]">
            <Heading
              as="h3"
              className="mb-[12px] text-[18px] leading-[24px] font-medium text-gray-900">
              Share your thoughts
            </Heading>
            <Text className="m-0 text-[14px] leading-[20px] text-gray-500">
              If you’ve used this product, share your thoughts with other
              customers
            </Text>
            <Button
              href="#"
              className="mt-[26px] mb-[24px] box-border inline-block w-full rounded-[8px] bg-indigo-600 p-[12px] text-center font-semibold text-white">
              Write a review
            </Button>
          </Section>
        </Section>
      </Container>
    </Body>
  </Html>
)

export const Example = () => {
  return <Email.Tailwind>{recipe}</Email.Tailwind>
}
