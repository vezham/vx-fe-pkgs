import { Column, Email, Img, Row, Section } from '@vezham/email-react'

const recipe = (
  <Section className="text-center text-[14px] leading-[20px] text-gray-600">
    <p className="m-0 text-[16px] leading-[24px] font-light text-gray-800">
      Design is not just what it looks like and feels like. Design is how it
      works. The people who are crazy enough to think they can change the world
      are the ones who do. Innovation distinguishes between a leader and a
      follower.
    </p>
    <Row width={undefined} align="center" className="mt-8">
      <Column
        valign="middle"
        width="32"
        height="32"
        className="h-[32px] w-[32px] overflow-hidden rounded-full bg-gray-600">
        <Img
          src="/email-examples/components/steve-jobs.jpg"
          width={32}
          height={32}
          alt="Steve Jobs"
          className="h-[32px] w-[32px] object-cover"
        />
      </Column>
      <Column valign="middle">
        <p className="m-0 mr-[8px] ml-[12px] text-[14px] leading-[20px] font-semibold text-gray-900">
          Steve Jobs
        </p>
      </Column>
      <Column valign="middle">
        <span className="mr-[8px] text-[14px] leading-[20px]">•</span>
      </Column>
      <Column valign="middle">
        <p className="m-0 text-[14px] leading-[20px]">Co-founder of Apple</p>
      </Column>
    </Row>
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
