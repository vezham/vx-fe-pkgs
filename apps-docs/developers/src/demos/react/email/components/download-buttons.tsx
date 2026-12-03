import { Button, Column, Img, Row, Text } from '@vezham/email-react'

export const Example = () => {
  return (
    <Row>
      <Column align="center">
        <Row>
          <Text
            style={{
              color: 'rgb(99,102,241)',
              fontWeight: 700,
              fontSize: 18,
              lineHeight: '28px'
            }}>
            Try now
          </Text>
          <Text
            style={{
              color: 'rgb(17,24,39)'
            }}>
            The app all cheese enthusiasts have been waiting for
          </Text>
        </Row>
        <Row>
          <td align="center">
            <table>
              <tr>
                <td style={{ paddingRight: 16 }}>
                  <Button href="https://vezham.com">
                    <Img
                      alt="Get it on Google Play button"
                      width={182.5}
                      height={54}
                      src="/email-examples/components/get-it-on-google-play.png"
                    />
                  </Button>
                </td>
                <td style={{ paddingLeft: 16 }}>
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
}
