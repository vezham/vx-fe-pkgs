import {
  Column,
  Email,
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
    <Hr className="my-[16px] !border-gray-300" />
    <Row width={undefined}>
      <Column
        width="48"
        height="48"
        className="h-[48px] w-[48px] pt-[5px]"
        align="left">
        <Img
          alt="Steve Jobs"
          className="block h-[48px] w-[48px] rounded-full object-cover object-center"
          height="48"
          src="https://vezham.com/email-examples/components/steve-jobs.jpg"
          width="48"
        />
      </Column>
      <Column
        width="120"
        className="w-[120px] pl-[18px]"
        align="left"
        valign="top">
        <Heading
          as="h3"
          className="m-[0px] text-[14px] leading-[20px] font-medium text-gray-800">
          Steve Jobs
        </Heading>
        <Text className="m-[0px] text-[12px] leading-[14px] font-medium text-gray-500">
          Co-Founder & CEO
        </Text>
        <Row width={undefined} className="mt-[4px]" align={undefined}>
          <Column width={undefined} valign="middle">
            <Link className="h-[12px] w-[12px]" href="#">
              <Img
                alt="X"
                src="https://vezham.com/email-examples/components/x-icon.png"
                width="12"
                height="12"
                style={{ height: '12px', width: '12px' }}
              />
            </Link>
          </Column>
          <Column width={undefined} className="pl-[8px]" valign="middle">
            <Link className="h-[12px] w-[12px]" href="#">
              <Img
                alt="LinkedIn"
                src="https://vezham.com/email-examples/components/in-icon.png"
                width="12"
                height="12"
                style={{ height: '12px', width: '12px' }}
              />
            </Link>
          </Column>
        </Row>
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
