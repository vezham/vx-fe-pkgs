import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Preview,
  Row,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import tailwindConfig from '../shared/tailwind.config'

interface Props {
  userFirstName?: string
  loginDate?: Date
  loginDevice?: string
  loginLocation?: string
  loginIp?: string
}

export const Example = ({
  userFirstName,
  loginDate,
  loginDevice,
  loginLocation,
  loginIp
}: Props) => {
  const formattedDate = new Intl.DateTimeFormat('en', {
    dateStyle: 'long',
    timeStyle: 'short'
  }).format(loginDate)

  return (
    <Html>
      <Tailwind config={tailwindConfig}>
        <Head />
        <Body className="font-yelp bg-white">
          <Preview>Yelp recent login</Preview>
          <Container>
            <Section className="px-5 py-[30px]">
              <Img
                src={`/email-examples/templates/yelp-logo.png`}
                alt="Yelp logo"
              />
            </Section>

            <Section className="overflow-hidden rounded border border-solid border-black/10">
              <Row>
                <Img
                  className="max-w-full"
                  width={620}
                  src={`/email-examples/templates/yelp-header.png`}
                  alt="Yelp header illustration"
                />
              </Row>

              <Row className="p-5 pb-0">
                <Column>
                  <Heading className="text-center text-[32px] font-bold">
                    Hi {userFirstName},
                  </Heading>
                  <Heading
                    as="h2"
                    className="text-center text-[26px] font-bold">
                    We noticed a recent login to your Yelp account.
                  </Heading>

                  <Text className="text-base">
                    <b>Time: </b>
                    {formattedDate}
                  </Text>
                  <Text className="-mt-[5px] text-base">
                    <b>Device: </b>
                    {loginDevice}
                  </Text>
                  <Text className="-mt-[5px] text-base">
                    <b>Location: </b>
                    {loginLocation}
                  </Text>
                  <Text className="-mt-[5px] text-sm leading-[24px] text-black/50">
                    *Approximate geographic location based on IP address:
                    {loginIp}
                  </Text>

                  <Text className="text-base">
                    If this was you, there's nothing else you need to do.
                  </Text>
                  <Text className="-mt-[5px] text-base">
                    If this wasn't you or if you have additional questions,
                    please see our support page.
                  </Text>
                </Column>
              </Row>
              <Row className="p-5 pt-0">
                <Column className="text-center" colSpan={2}>
                  <Button className="inline-block cursor-pointer rounded border border-solid border-black/10 bg-[#e00707] px-[30px] py-3 font-bold text-white no-underline">
                    Learn More
                  </Button>
                </Column>
              </Row>
            </Section>

            <Section className="pt-[45px]">
              <Img
                className="max-w-full"
                width={620}
                src={`/email-examples/templates/yelp-footer.png`}
                alt="Yelp footer decoration"
              />
            </Section>

            <Text className="text-center text-xs leading-[24px] text-black/70">
              © 2022 | Yelp Inc., 350 Mission Street, San Francisco, CA 94105,
              U.S.A. | www.yelp.com
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

Example.PreviewProps = {
  userFirstName: 'Alan',
  loginDate: new Date('September 7, 2022, 10:58 am'),
  loginDevice: 'Chrome on Mac OS X',
  loginLocation: 'Upland, California, United States',
  loginIp: '47.149.53.167'
} as Props
