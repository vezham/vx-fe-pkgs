import {
  Body,
  Column,
  Container,
  Head,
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
      <Body className="font-apple bg-white">
        <Preview>Apple Receipt</Preview>
        <Container className="mx-auto w-[660px] max-w-full px-0 pt-5 pb-12">
          <Section>
            <Row>
              <Column>
                <Img
                  src={`/email-examples/templates/apple-logo.png`}
                  width="42"
                  height="42"
                  alt="Apple Logo"
                />
              </Column>

              <Column align="right" className="table-cell">
                <Text className="my-4 text-[32px] leading-6 font-light text-[#888888]">
                  Receipt
                </Text>
              </Column>
            </Row>
          </Section>
          <Section>
            <Text className="m-0 mt-9 mb-10 text-center text-[14px] leading-[24px] font-medium text-[#111111]">
              Save 3% on all your Apple purchases with Apple Card.
              <sup className="font-light">1</sup>{' '}
              <Link href="https://www.apple.com/apple-card/">
                Apply and use in minutes
              </Link>
              <sup className="font-light">2</sup>
            </Text>
          </Section>
          <Section className="border-collapse border-spacing-0 rounded-[3px] bg-[rgb(250,250,250)] text-[12px] text-[rgb(51,51,51)]">
            <Row className="min-h-[46px]">
              <Column colSpan={2}>
                <Section>
                  <Row>
                    <Column className="min-h-[44px] border-0 border-r border-b border-solid border-white pl-5">
                      <Text className="m-0 p-0 text-[10px] leading-[1.4] text-[rgb(102,102,102)]">
                        APPLE ID
                      </Text>
                      <Link className="m-0 p-0 text-[12px] leading-[1.4] text-[#15c] underline">
                        alan.turing@gmail.com
                      </Link>
                    </Column>
                  </Row>

                  <Row>
                    <Column className="min-h-[44px] border-0 border-r border-b border-solid border-white pl-5">
                      <Text className="m-0 p-0 text-[10px] leading-[1.4] text-[rgb(102,102,102)]">
                        INVOICE DATE
                      </Text>
                      <Text className="m-0 p-0 text-[12px] leading-[1.4]">
                        18 Jan 2023
                      </Text>
                    </Column>
                  </Row>

                  <Row>
                    <Column className="min-h-[44px] border-0 border-r border-b border-solid border-white pl-5">
                      <Text className="m-0 p-0 text-[10px] leading-[1.4] text-[rgb(102,102,102)]">
                        ORDER ID
                      </Text>
                      <Link className="m-0 p-0 text-[12px] leading-[1.4] text-[#15c] underline">
                        ML4F5L8522
                      </Link>
                    </Column>
                    <Column className="min-h-[44px] border-0 border-r border-b border-solid border-white pl-5">
                      <Text className="m-0 p-0 text-[10px] leading-[1.4] text-[rgb(102,102,102)]">
                        DOCUMENT NO.
                      </Text>
                      <Text className="m-0 p-0 text-[12px] leading-[1.4]">
                        186623754793
                      </Text>
                    </Column>
                  </Row>
                </Section>
              </Column>
              <Column
                className="min-h-[44px] border-0 border-r border-b border-solid border-white pl-5"
                colSpan={2}>
                <Text className="m-0 p-0 text-[10px] leading-[1.4] text-[rgb(102,102,102)]">
                  BILLED TO
                </Text>
                <Text className="m-0 p-0 text-[12px] leading-[1.4]">
                  Visa .... 7461 (Apple Pay)
                </Text>
                <Text className="m-0 p-0 text-[12px] leading-[1.4]">
                  Alan Turing
                </Text>
                <Text className="m-0 p-0 text-[12px] leading-[1.4]">
                  2125 Chestnut St
                </Text>
                <Text className="m-0 p-0 text-[12px] leading-[1.4]">
                  San Francisco, CA 94123
                </Text>
                <Text className="m-0 p-0 text-[12px] leading-[1.4]">USA</Text>
              </Column>
            </Row>
          </Section>
          <Section className="mt-[30px] mb-[15px] min-h-[24px] border-collapse border-spacing-0 rounded-[3px] bg-[rgb(250,250,250)] text-[12px] text-[rgb(51,51,51)]">
            <Text className="m-0 bg-[#fafafa] pl-[10px] text-sm leading-[24px] font-medium">
              App Store
            </Text>
          </Section>
          <Section>
            <Row>
              <Column className="w-16">
                <Img
                  src={`/email-examples/templates/apple-hbo-max-icon.jpeg`}
                  width="64"
                  height="64"
                  alt="HBO Max"
                  className="ml-5 rounded-[14px] border border-solid border-[rgb(242,242,242)]"
                />
              </Column>
              <Column className="pl-[22px]">
                <Text className="m-0 p-0 text-xs leading-[1.4] font-semibold">
                  HBO Max: Stream TV &amp; Movies
                </Text>
                <Text className="m-0 p-0 text-xs leading-[1.4] text-[rgb(102,102,102)]">
                  HBO Max Ad-Free (Monthly)
                </Text>
                <Text className="m-0 p-0 text-xs leading-[1.4] text-[rgb(102,102,102)]">
                  Renews Aug 20, 2023
                </Text>
                <Link
                  href="https://www.apple.com/"
                  className="text-[12px] text-[rgb(0,112,201)] no-underline">
                  Write a Review
                </Link>
                <span className="mx-1 font-extralight text-[rgb(51,51,51)]">
                  |
                </span>
                <Link
                  href="https://www.apple.com/"
                  className="text-[12px] text-[rgb(0,112,201)] no-underline">
                  Report a Problem
                </Link>
              </Column>

              <Column
                className="table-cell w-[100px] pr-5 align-top"
                align="right">
                <Text className="m-0 text-[12px] leading-[24px] font-semibold">
                  $14.99
                </Text>
              </Column>
            </Row>
          </Section>
          <Hr className="mt-[30px] mb-0" />
          <Section align="right">
            <Row>
              <Column className="table-cell" align="right">
                <Text className="m-0 p-0 pr-[30px] text-right text-[10px] font-semibold text-[rgb(102,102,102)]">
                  TOTAL
                </Text>
              </Column>
              <Column className="min-h-12 pt-12 [border-left:1px_solid_rgb(238,238,238)]" />
              <Column className="table-cell w-[90px]">
                <Text className="m-0 mr-5 text-right text-base font-semibold whitespace-nowrap">
                  $14.99
                </Text>
              </Column>
            </Row>
          </Section>
          <Hr className="mb-[75px]" />
          <Section>
            <Row>
              <Column align="center" className="block">
                <Img
                  src={`/email-examples/templates/apple-card-icon.png`}
                  width="60"
                  height="17"
                  alt="Apple Card"
                />
              </Column>
            </Row>
          </Section>
          <Section>
            <Row>
              <Column align="center" className="mt-[15px] block">
                <Text className="text-[24px] leading-none font-medium">
                  Save 3% on all your Apple purchases.
                </Text>
              </Column>
            </Row>
          </Section>
          <Section>
            <Row>
              <Column align="center" className="mt-[10px] table-cell">
                <Link
                  href="https://www.apple.com/"
                  className="text-[rgb(0,126,255)] no-underline">
                  <Img
                    src={`/email-examples/templates/apple-wallet.png`}
                    width="28"
                    height="28"
                    alt="Apple Wallet"
                    className="[display:inherit] pr-2 align-middle"
                  />
                  <span className="text-[14px] font-normal no-underline">
                    Apply and use in minutes
                  </span>
                </Link>
              </Column>
            </Row>
          </Section>
          <Hr className="my-[65px] mb-5" />
          <Text className="m-0 mb-4 text-[12px] leading-[normal] text-[rgb(102,102,102)]">
            1. 3% savings is earned as Daily Cash and is transferred to your
            Apple Cash card when transactions post to your Apple Card account.
            If you do not have an Apple Cash card, Daily Cash can be applied by
            you as a credit on your statement balance. 3% is the total amount of
            Daily Cash earned for these purchases. See the Apple Card Customer
            Agreement for more details on Daily Cash and qualifying
            transactions.
          </Text>
          <Text className="m-0 mb-4 text-[12px] leading-[normal] text-[rgb(102,102,102)]">
            2. Subject to credit approval.
          </Text>
          <Text className="m-0 mb-4 text-[12px] leading-[normal] text-[rgb(102,102,102)]">
            To access and use all the features of Apple Card, you must add Apple
            Card to Wallet on an iPhone or iPad with iOS or iPadOS 13.2 or
            later. Update to the latest version of iOS or iPadOS by going to
            Settings &gt; General &gt; Software Update. Tap Download and
            Install.
          </Text>
          <Text className="m-0 mb-4 text-[12px] leading-[normal] text-[rgb(102,102,102)]">
            Available for qualifying applicants in the United States.
          </Text>
          <Text className="m-0 mb-4 text-[12px] leading-[normal] text-[rgb(102,102,102)]">
            Apple Card is issued by Goldman Sachs Bank USA, Salt Lake City
            Branch.
          </Text>
          <Text className="m-0 mb-4 text-[12px] leading-[normal] text-[rgb(102,102,102)]">
            If you reside in the US territories, please call Goldman Sachs at
            877-255-5923 with questions about Apple Card.
          </Text>
          <Text className="my-5 text-center text-[12px] leading-[normal] text-[rgb(102,102,102)]">
            Privacy: We use a
            <Link
              href="https://www.apple.com/"
              className="text-[rgb(0,115,255)]">
              {' '}
              Subscriber ID{' '}
            </Link>
            to provide reports to developers.
          </Text>
          <Text className="my-5 text-center text-[12px] leading-[normal] text-[rgb(102,102,102)]">
            Get help with subscriptions and purchases.
            <Link
              href="https://www.apple.com/"
              className="text-[rgb(0,115,255)]">
              Visit Apple Support.
            </Link>
          </Text>
          <Text className="my-5 text-center text-xs leading-[normal] text-[rgb(102,102,102)]">
            Learn how to{' '}
            <Link href="https://www.apple.com/">
              manage your password preferences
            </Link>{' '}
            for iTunes, Apple Books, and App Store purchases.
          </Text>

          <Text className="my-5 text-center text-xs leading-[normal] text-[rgb(102,102,102)]">
            {' '}
            You have the option to stop receiving email receipts for your
            subscription renewals. If you have opted out, you can still view
            your receipts in your account under Purchase History. To manage
            receipts or to opt in again, go to{' '}
            <Link href="https://www.apple.com/">Account Settings.</Link>
          </Text>
          <Section>
            <Row>
              <Column align="center" className="mt-10 block">
                <Img
                  src={`/email-examples/templates/apple-logo.png`}
                  width="26"
                  height="26"
                  alt="Apple Card"
                />
              </Column>
            </Row>
          </Section>
          <Text className="m-0 mt-2 text-center text-[12px] leading-[24px] text-[rgb(102,102,102)]">
            <Link href="https://www.apple.com/">Account Settings</Link> •{' '}
            <Link href="https://www.apple.com/">Terms of Sale</Link> •{' '}
            <Link href="https://www.apple.com/legal/privacy/">
              Privacy Policy{' '}
            </Link>
          </Text>
          <Text className="m-0 mt-[25px] text-center text-[12px] leading-[24px] text-[rgb(102,102,102)]">
            Copyright © 2023 Apple Inc. <br />{' '}
            <Link href="https://www.apple.com/legal/">All rights reserved</Link>
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)
