import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import tailwindConfig from '../shared/tailwind.config'

export const Example = () => (
  <Html>
    <Head />
    <Tailwind config={tailwindConfig}>
      <Body className="font-nike bg-white">
        <Preview>
          Get your order summary, estimated delivery date and more
        </Preview>
        <Container className="mx-auto my-[10px] w-[600px] max-w-full border border-[#E5E5E5]">
          <Section className="bg-[#F7F7F7] px-10 py-[22px]">
            <Row>
              <Column>
                <Text className="m-0 text-[14px] leading-[2] font-bold">
                  Tracking Number
                </Text>
                <Text className="mt-3 mb-0 text-[14px] leading-[1.4] font-medium text-[#6F6F6F]">
                  1ZV218970300071628
                </Text>
              </Column>
              <Column align="right">
                <Link className="block w-[220px] border border-solid border-[#929292] px-0 py-[10px] text-center text-[16px] font-medium text-black no-underline">
                  Track Package
                </Link>
              </Column>
            </Row>
          </Section>
          <Hr className="m-0 border-[#E5E5E5]" />
          <Section className="px-[74px] py-10 text-center">
            <Img
              src={`/email-examples/templates/nike-logo.png`}
              width="66"
              height="22"
              alt="Nike"
              className="mx-auto"
            />
            <Heading className="text-center text-[32px] leading-[1.3] font-bold -tracking-[1px]">
              It's On Its Way.
            </Heading>
            <Text className="m-0 text-[14px] leading-[2] font-medium text-[#747474]">
              Your order is on its way. Use the link above to track its
              progress.
            </Text>
            <Text className="m-0 mt-6 text-[14px] leading-[2] font-medium text-[#747474]">
              We´ve also charged your payment method for the cost of your order
              and will be removing any authorization holds. For payment details,
              please visit your Orders page on Nike.com or in the Nike app.
            </Text>
          </Section>
          <Hr className="m-0 border-[#E5E5E5]" />
          <Section className="px-10 py-[22px]">
            <Text className="m-0 text-[15px] leading-[2] font-bold">
              Shipping to: Alan Turing
            </Text>
            <Text className="m-0 text-[14px] leading-[2] font-medium text-[#747474]">
              2125 Chestnut St, San Francisco, CA 94123
            </Text>
          </Section>
          <Hr className="m-0 border-[#E5E5E5]" />
          <Section className="px-10 py-10">
            <Row>
              <Column>
                <Img
                  src={`/email-examples/templates/nike-product.png`}
                  alt="Brazil 2022/23 Stadium Away Women's Nike Dri-FIT Soccer Jersey"
                  className="float-left"
                  width="260px"
                />
              </Column>
              <Column className="pl-3 align-top">
                <Text className="m-0 text-[14px] leading-[2] font-medium">
                  Brazil 2022/23 Stadium Away Women's Nike Dri-FIT Soccer Jersey
                </Text>
                <Text className="m-0 text-[14px] leading-[2] font-medium text-[#747474]">
                  Size L (12–14)
                </Text>
              </Column>
            </Row>
          </Section>
          <Hr className="m-0 border-[#E5E5E5]" />
          <Section className="px-10 py-[22px]">
            <Row className="mb-10 inline-flex">
              <Column className="w-[170px]">
                <Text className="m-0 text-[14px] leading-[2] font-bold">
                  Order Number
                </Text>
                <Text className="mt-3 mb-0 text-[14px] leading-[1.4] font-medium text-[#6F6F6F]">
                  C0106373851
                </Text>
              </Column>
              <Column>
                <Text className="m-0 text-[14px] leading-[2] font-bold">
                  Order Date
                </Text>
                <Text className="mt-3 mb-0 text-[14px] leading-[1.4] font-medium text-[#6F6F6F]">
                  Sep 22, 2022
                </Text>
              </Column>
            </Row>
            <Row>
              <Column align="center">
                <Link className="block w-[220px] border border-[#929292] px-0 py-[10px] text-center text-[16px] font-medium text-black no-underline">
                  Order Status
                </Link>
              </Column>
            </Row>
          </Section>
          <Hr className="m-0 border-[#E5E5E5]" />
          <Section className="py-[22px]">
            <Row>
              <Text className="text-center text-[32px] leading-[1.3] font-bold tracking-[-1px]">
                Top Picks For You
              </Text>
            </Row>
            <Row className="py-5">
              <Column
                className="pr-[2px] pl-1 text-left align-top"
                align="center">
                <Img
                  src={`/email-examples/templates/nike-recomendation-1.png`}
                  alt="Brazil 2022/23 Stadium Away Women's Nike Dri-FIT Soccer Jersey"
                  width="100%"
                />
                <Text className="m-0 px-[10px] pt-3 text-[15px] leading-none font-medium">
                  USWNT 2022/23 Stadium Home
                </Text>
                <Text className="m-0 px-[10px] pt-1 text-[15px] leading-none text-[#747474]">
                  Women's Nike Dri-FIT Soccer Jersey
                </Text>
              </Column>
              <Column
                className="pr-[2px] pl-[2px] text-left align-top"
                align="center">
                <Img
                  src={`/email-examples/templates/nike-recomendation-2.png`}
                  alt="Brazil 2022/23 Stadium Away Women's Nike Dri-FIT Soccer Jersey"
                  width="100%"
                />
                <Text className="m-0 px-[10px] pt-3 text-[15px] leading-none font-medium">
                  Brazil 2022/23 Stadium Goalkeeper
                </Text>
                <Text className="m-0 px-[10px] pt-1 text-[15px] leading-none text-[#747474]">
                  Men's Nike Dri-FIT Short-Sleeve Football Shirt
                </Text>
              </Column>
              <Column
                className="pr-[2px] pl-[2px] text-left align-top"
                align="center">
                <Img
                  src={`/email-examples/templates/nike-recomendation-4.png`}
                  alt="Brazil 2022/23 Stadium Away Women's Nike Dri-FIT Soccer Jersey"
                  width="100%"
                />
                <Text className="m-0 px-[10px] pt-3 text-[15px] leading-none font-medium">
                  FFF
                </Text>
                <Text className="m-0 px-[10px] pt-1 text-[15px] leading-none text-[#747474]">
                  Women's Soccer Jacket
                </Text>
              </Column>
              <Column
                className="pr-1 pl-[2px] text-left align-top"
                align="center">
                <Img
                  src={`/email-examples/templates/nike-recomendation-4.png`}
                  alt="Brazil 2022/23 Stadium Away Women's Nike Dri-FIT Soccer Jersey"
                  width="100%"
                />
                <Text className="m-0 px-[10px] pt-3 text-[15px] leading-none font-medium">
                  FFF
                </Text>
                <Text className="m-0 px-[10px] pt-1 text-[15px] leading-none text-[#747474]">
                  Women's Nike Pre-Match Football Top
                </Text>
              </Column>
            </Row>
          </Section>
          <Hr className="m-0 border-[#E5E5E5]" />
          <Section className="bg-[#F7F7F7] px-5 pt-5">
            <Row>
              <Text className="px-5 font-bold">Get Help</Text>
            </Row>
            <Row className="px-5 py-[22px]">
              <Column className="w-1/3" colSpan={1}>
                <Link
                  href="https://www.nike.com/"
                  className="mt-0 text-[13.5px] font-medium text-black">
                  Shipping Status
                </Link>
              </Column>
              <Column className="w-1/3" colSpan={1}>
                <Link
                  href="https://www.nike.com/"
                  className="mt-0 text-[13.5px] font-medium text-black">
                  Shipping & Delivery
                </Link>
              </Column>
              <Column className="w-1/3" colSpan={1}>
                <Link
                  href="https://www.nike.com/"
                  className="mt-0 text-[13.5px] font-medium text-black">
                  Returns & Exchanges
                </Link>
              </Column>
            </Row>
            <Row className="px-5 pt-0 pb-[22px]">
              <Column className="w-1/3" colSpan={1}>
                <Link
                  href="https://www.nike.com/"
                  className="mt-0 text-[13.5px] font-medium text-black">
                  How to Return
                </Link>
              </Column>
              <Column className="w-2/3" colSpan={2}>
                <Link
                  href="https://www.nike.com/"
                  className="mt-0 text-[13.5px] font-medium text-black">
                  Contact Options
                </Link>
              </Column>
            </Row>
            <Hr className="m-0 border-[#E5E5E5]" />
            <Row className="px-5 pt-8 pb-[22px]">
              <Column>
                <Row>
                  <Column className="w-4">
                    <Img
                      src={`/email-examples/templates/nike-phone.png`}
                      alt="Nike Phone"
                      width="16px"
                      height="26px"
                      className="pr-[14px]"
                    />
                  </Column>
                  <Column>
                    <Text className="mt-0 mb-0 text-[13.5px] font-medium text-black">
                      1-800-806-6453
                    </Text>
                  </Column>
                </Row>
              </Column>
              <Column>
                <Text className="mt-0 mb-0 text-[13.5px] font-medium text-black">
                  4 am - 11 pm PT
                </Text>
              </Column>
            </Row>
          </Section>
          <Hr className="m-0 border-[#E5E5E5]" />
          <Section className="py-[22px]">
            <Row>
              <Text className="text-center text-[32px] leading-[1.3] font-bold -tracking-[1px]">
                Nike.com
              </Text>
            </Row>
            <Row className="mx-auto w-[370px] pt-3">
              <Column align="center">
                <Link
                  href="https://www.nike.com/"
                  className="font-medium text-black">
                  Men
                </Link>
              </Column>
              <Column align="center">
                <Link
                  href="https://www.nike.com/"
                  className="font-medium text-black">
                  Women
                </Link>
              </Column>
              <Column align="center">
                <Link
                  href="https://www.nike.com/"
                  className="font-medium text-black">
                  Kids
                </Link>
              </Column>
              <Column align="center">
                <Link
                  href="https://www.nike.com/"
                  className="font-medium text-black">
                  Customize
                </Link>
              </Column>
            </Row>
          </Section>
          <Hr className="m-0 mt-3 border-[#E5E5E5]" />
          <Section className="py-[22px]">
            <Row className="mx-auto w-[166px]">
              <Column>
                <Text className="m-0 text-center text-[13px] text-[#AFAFAF]">
                  Web Version
                </Text>
              </Column>
              <Column>
                <Text className="m-0 text-center text-[13px] text-[#AFAFAF]">
                  Privacy Policy
                </Text>
              </Column>
            </Row>
            <Row>
              <Text className="m-0 py-[30px] text-center text-[13px] text-[#AFAFAF]">
                Please contact us if you have any questions. (If you reply to
                this email, we won't be able to see it.)
              </Text>
            </Row>
            <Row>
              <Text className="m-0 text-center text-[13px] text-[#AFAFAF]">
                © 2022 Nike, Inc. All Rights Reserved.
              </Text>
            </Row>
            <Row>
              <Text className="m-0 text-center text-[13px] text-[#AFAFAF]">
                NIKE, INC. One Bowerman Drive, Beaverton, Oregon 97005, USA.
              </Text>
            </Row>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)
