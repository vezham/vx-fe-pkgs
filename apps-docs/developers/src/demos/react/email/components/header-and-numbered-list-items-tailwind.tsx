import { Fragment } from 'react/jsx-runtime'

import { Email } from '@vezham/email-react'
import { Column, Hr, Row, Section, Text } from '@vezham/email-react'

const recipe = (
  <Section className="my-[16px]">
    <Section className="pb-[24px]">
      <Row>
        <Text className="m-0 text-[24px] leading-[32px] font-semibold text-gray-900">
          Functional Style
        </Text>
        <Text className="mt-[8px] text-[16px] leading-[24px] text-gray-500">
          Combine practicality and style effortlessly with our furniture,
          offering functional designs that enhance your living space.
        </Text>
      </Row>
    </Section>
    {[
      {
        title: 'Versatile Comfort',
        description:
          'Experience ultimate comfort and versatility with our furniture collection, designed to adapt to your ever-changing needs.'
      },
      {
        title: 'Luxurious Retreat',
        description:
          'Transform your space into a haven of relaxation with our indulgent furniture collection.'
      },
      {
        title: 'Unleash Creativity',
        description:
          'Unleash your inner designer with our customizable furniture options, allowing you to create a space that reflects your unique vision'
      },
      {
        title: 'Elevate Outdoor Living',
        description:
          'Take your outdoor space to new heights with our premium outdoor furniture, designed to elevate your alfresco experience.'
      }
    ].map((feature, index) => (
      <Fragment key={feature.title}>
        <Hr className="m-0 w-full border border-solid !border-gray-300" />
        <Section className="py-[24px]">
          <Row>
            <Column
              width="48"
              height="40"
              className="h-[40px] w-[40px] pr-[8px]"
              valign="baseline">
              <Row width="40" align="left">
                <Column
                  align="center"
                  valign="middle"
                  width="40"
                  height="40"
                  className="h-[40px] w-[40px] rounded-full bg-indigo-200 p-0 font-semibold text-indigo-600">
                  {index + 1}
                </Column>
              </Row>
            </Column>
            <Column width="100%" className="w-full">
              <Text className="m-0 text-[20px] leading-[28px] font-semibold text-gray-900">
                {feature.title}
              </Text>
              <Text className="m-0 pt-[8px] text-[16px] leading-[24px] text-gray-500">
                {feature.description}
              </Text>
            </Column>
          </Row>
        </Section>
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
