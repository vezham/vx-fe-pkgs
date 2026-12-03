import {
  Body,
  Column,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import { SkinFonts } from './skin-fonts'
import { skinTailwindConfig } from './theme'

type CartLine = {
  name: string
  description: string
  price: string
  imageSrc: string
}
interface Props {
  companyName: string
  url: string
}
const abandonedCartLines: CartLine[] = [
  {
    name: 'Daily C Serum',
    description:
      'Brightening daytime serum—still in your cart. Finish checkout before we release the inventory hold.',
    price: '$99',
    imageSrc: `/email-examples/templates/skin/skin-image-2.png`
  },
  {
    name: 'Overnight Repair Cream',
    description:
      'Pairs with your morning serum for AM/PM balance. Limited batches move fast on restocks.',
    price: '$99',
    imageSrc: `/email-examples/templates/skin/skin-image-3.png`
  }
]
export const Example = ({ companyName, url }: Props) => {
  return (
    <Tailwind config={skinTailwindConfig}>
      <Html>
        <Head>
          <SkinFonts />
        </Head>

        <Body className="font-15 m-0 bg-white p-0 font-sans">
          <Preview>Your {companyName} cart is waiting</Preview>
          <Section className="m-0 bg-white p-0">
            <Container className="bg-bg mx-auto w-full max-w-[640px]">
              <Section className="bg-bg px-[40px] pt-[40px] pb-[24px]">
                <Img
                  src={`/email-examples/templates/shared/logo-white.png`}
                  alt=""
                  width="32"
                  height="32"
                  className="block"
                />
              </Section>

              <Section className="mobile:px-6 mobile:pt-12 mobile:pb-10 px-[40px] pt-[80px] pb-[56px]">
                <Section className="mobile:mb-10 mb-[48px]">
                  <Section className="mobile:mb-10 mb-[56px]">
                    <Text className="font-72 text-fg m-0 max-w-[480px] font-serif">
                      Pick up where you left off
                    </Text>
                    <Text className="font-15 text-fg-2 m-0 mt-[18px] max-w-[480px] font-sans">
                      Your cart still holds these formulas—checkout soon before
                      limited stock or your hold window expires.
                    </Text>
                  </Section>
                  {abandonedCartLines.slice(0, 2).map((line, idx) => (
                    <Section key={idx} className={idx === 0 ? 'mb-[36px]' : ''}>
                      <Row>
                        <Column className="mobile:!block mobile:!w-full mobile:!max-w-full w-[178px] max-w-[178px] align-middle">
                          <Img
                            src={line.imageSrc}
                            alt=""
                            width={178}
                            className="mobile:!max-w-full block w-full max-w-[178px]"
                          />
                        </Column>
                        <Column className="mobile:!hidden w-[36px]" />
                        <Column className="mobile:!block mobile:pt-6 mobile:!w-full mobile:!max-w-full align-middle">
                          <Text className="font-32 text-fg m-0 font-serif">
                            {line.name}
                          </Text>
                          <Text className="mobile:!max-w-full font-15 text-fg-3 m-0 mt-[12px] max-w-[304px] font-sans">
                            {line.description}
                          </Text>
                          <Text className="font-20 text-fg-2 m-0 mt-[12px] font-serif">
                            {line.price}
                          </Text>
                        </Column>
                      </Row>
                    </Section>
                  ))}
                </Section>
                <Link href={url} className="font-16 text-fg font-sans">
                  {'Return to cart \u2192'}
                </Link>
              </Section>

              <Section className="mobile:px-6 mobile:pt-12 mobile:pb-10 mt-[72px] px-[40px]">
                <Text className="font-64 text-fg m-0 mb-12 max-w-[480px] font-serif">
                  Don’t take it from us
                </Text>

                <Section className="bg-bg-3 px-[40px] py-[80px] text-center">
                  <Text className="font-22 text-fg-inverted text-center font-sans">
                    Join us on the journey
                  </Text>
                  <Text className="font-20 text-fg-inverted mt-[24px] text-center font-sans">
                    There&apos;s more ahead—new drops, member perks, and restock
                    alerts. Explore what&apos;s new and stay in the loop while
                    your cart is on hold.
                  </Text>
                  <Section className="mt-[40px] text-center">
                    <Link
                      href={url}
                      className="font-16 text-fg-inverted font-sans">
                      {'Start Exploring \u2192'}
                    </Link>
                  </Section>
                </Section>
              </Section>

              {/* vx-bot/NOTE: Footer */}
              <Section className="mobile:px-6 border-stroke mt-12 border-t px-[40px] pt-[80px] pb-[64px]">
                <Text className="font-13 text-fg-3 m-0 max-w-[320px] font-sans">
                  {companyName} crafts thoughtful skincare—barrier-first
                  formulas, honest labels, and routines you&apos;ll actually
                  keep.
                </Text>
                <Row align="left">
                  <Column className="w-full align-top">
                    <Section align="left" className="mt-8 w-[152px]">
                      <Row align="left">
                        <Column className="w-[20px] pr-6">
                          <Link href={url} className="inline-block">
                            <Img
                              src={`/email-examples/templates/skin/social-x.png`}
                              alt="X"
                              width="20"
                              height="20"
                              className="block"
                            />
                          </Link>
                        </Column>
                        <Column className="w-[20px] pr-6">
                          <Link href={url} className="inline-block">
                            <Img
                              src={`/email-examples/templates/skin/social-li.png`}
                              alt="LinkedIn"
                              width="20"
                              height="20"
                              className="block"
                            />
                          </Link>
                        </Column>
                        <Column className="w-[20px] pr-6">
                          <Link href={url} className="inline-block">
                            <Img
                              src={`/email-examples/templates/skin/social-yt.png`}
                              alt="YouTube"
                              width="20"
                              height="20"
                              className="block"
                            />
                          </Link>
                        </Column>
                        <Column className="w-[20px]">
                          <Link href={url} className="inline-block">
                            <Img
                              src={`/email-examples/templates/skin/social-gh.png`}
                              alt="GitHub"
                              width="20"
                              height="20"
                              className="block"
                            />
                          </Link>
                        </Column>
                      </Row>
                    </Section>
                  </Column>
                </Row>
                <Row align="left">
                  <Column className="w-full pt-8 align-top">
                    <Text className="font-11 text-fg-3 m-0 font-sans">
                      124 Mercantile Row, Studio 3
                      <br />
                      Los Angeles, CA, 90013
                    </Text>
                  </Column>
                </Row>
                <Row align="left">
                  <Column className="w-full pt-5 align-top">
                    <Text className="font-11 text-fg-3 m-0 max-w-[169px] font-sans">
                      <Link href={url} className="text-fg-2">
                        Unsubscribe
                      </Link>{' '}
                      from {companyName} marketing emails.
                    </Text>
                  </Column>
                </Row>
              </Section>
            </Container>
          </Section>
        </Body>
      </Html>
    </Tailwind>
  )
}

Example.PreviewProps = {
  companyName: 'Skin',
  url: 'https://example.com/'
} satisfies Props
