import { Fragment } from 'react/jsx-runtime'

import { Email } from '@vezham/email-react'
import {
  Column,
  Heading,
  Hr,
  Img,
  Link,
  Row,
  Section,
  Text
} from '@vezham/email-react'

const recipe = (
  <Section>
    <Hr className="mt-[16px] mb-[0px] !border-gray-300" />
    {[
      {
        name: 'Steve Jobs',
        title: 'Co-Founder & CEO',
        imgSrc: '/email-examples/components/steve-jobs.jpg',
        showDivider: true
      },
      {
        name: 'Steve Wozniak',
        title: 'Co-Founder & CTO',
        imgSrc: '/email-examples/components/steve-wozniak.jpg',
        showDivider: false
      }
    ].map(author => (
      <Fragment key={author.name}>
        <Row align="left" width="288" className="w-[288px] pt-[16px]">
          <Column
            width="48"
            height="48"
            align="left"
            className="h-[48px] w-[48px] pt-[5px]">
            <Img
              alt={author.name}
              className="block rounded-full object-cover object-center"
              height={48}
              src={author.imgSrc}
              width={48}
            />
          </Column>
          <Column
            width="100%"
            className="w-full pl-[18px]"
            align="left"
            valign="top">
            <Heading
              as="h3"
              className="m-0 text-[14px] leading-[20px] font-medium text-gray-900">
              {author.name}
            </Heading>
            <Text className="m-0 text-[12px] leading-[14px] font-medium text-gray-500">
              {author.title}
            </Text>
            <Row width={undefined} className="pt-[8px]" align="left">
              <Column width="12" height="12">
                <Link className="h-[12px] w-[12px]" href="#">
                  <Img
                    alt="X"
                    height={12}
                    src="/email-examples/components/x-icon.png"
                    width={12}
                  />
                </Link>
              </Column>
              <Column className="pl-[8px]" width="12" height="12">
                <Link className="h-[12px] w-[12px]" href="#">
                  <Img
                    alt="LinkedIn"
                    height={12}
                    src="/email-examples/components/in-icon.png"
                    width={12}
                  />
                </Link>
              </Column>
            </Row>
          </Column>
        </Row>
        {author.showDivider ? (
          <Hr
            className="mr-[16px] inline-block h-[58px] w-[1px] bg-gray-300 [border:none]"
            style={{ float: 'left' }}
          />
        ) : null}
      </Fragment>
    ))}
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
