import { Button, Column, Email, Img, Row, Text } from '@vezham/email-react'

const recipe = (
  <Row>
    <Column align="center">
      <Row>
        <Text className="text-[18px] leading-[28px] font-bold text-indigo-500">
          Try now
        </Text>
        <Text className="text-gray-900">
          The app all cheese enthusiasts have been waiting for
        </Text>
      </Row>
      <Row>
        <td align="center">
          <table>
            <tr>
              <td className="pr-[16px]">
                <Button href="https://vezham.com">
                  <Img
                    alt="Get it on Google Play button"
                    width={182.5}
                    height={54}
                    src="/email-examples/components/get-it-on-google-play.png"
                  />
                </Button>
              </td>
              <td className="pl-[16px]">
                <Button href="https://vezham.com">
                  <Img
                    alt="Download on the App Store button"
                    width={164}
                    height={54}
                    src="/email-examples/components/download-on-the-app-store.png"
                  />
                </Button>
              </td>
            </tr>
          </table>
        </td>
      </Row>
    </Column>
  </Row>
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
