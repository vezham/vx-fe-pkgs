import { Column, Link, Row, Section } from '@vezham/email-react'

export const Example = () => {
  return (
    <Section
      style={{
        paddingTop: 40,
        paddingBottom: 40,
        paddingLeft: 32,
        paddingRight: 32,
        marginTop: 40,
        marginBottom: 40
      }}>
      <Row>
        <Column align="center">
          <strong>Vezham</strong>
        </Column>
      </Row>
      <Row style={{ marginTop: 40 }}>
        <Column align="center">
          <table>
            <tr>
              <td style={{ paddingRight: 8, paddingLeft: 8 }}>
                <Link
                  href="#"
                  style={{
                    color: 'rgb(75,85,99)',
                    textDecoration: 'none'
                  }}>
                  About
                </Link>
              </td>
              <td style={{ paddingRight: 8, paddingLeft: 8 }}>
                <Link
                  href="#"
                  style={{
                    color: 'rgb(75,85,99)',
                    textDecoration: 'none'
                  }}>
                  Blog
                </Link>
              </td>
              <td style={{ paddingRight: 8, paddingLeft: 8 }}>
                <Link
                  href="#"
                  style={{
                    color: 'rgb(75,85,99)',
                    textDecoration: 'none'
                  }}>
                  Company
                </Link>
              </td>
              <td style={{ paddingRight: 8, paddingLeft: 8 }}>
                <Link
                  href="#"
                  style={{
                    color: 'rgb(75,85,99)',
                    textDecoration: 'none'
                  }}>
                  Features
                </Link>
              </td>
            </tr>
          </table>
        </Column>
      </Row>
    </Section>
  )
}
