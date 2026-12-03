import { Column, Email, Row } from '@vezham/email-react'

export const Example = () => {
  return (
    <Email.Html>
      <Email.Head>
        <style>
          {
            '@media only screen and (max-width: 600px) { .stack-column { display: block !important; width: 100% !important; box-sizing: border-box; } }'
          }
        </style>
      </Email.Head>
      <Email.Body>
        <Row>
          <Column className="stack-column">
            <p
              style={{
                margin: 0,
                textAlign: 'left',
                fontSize: '18px',
                lineHeight: '24px',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: '#111827',
                fontVariantNumeric: 'tabular-nums'
              }}>
              42
            </p>
            <p
              style={{
                margin: 0,
                textAlign: 'left',
                fontSize: '12px',
                lineHeight: '18px',
                color: '#6b7280'
              }}>
              The Answer
            </p>
          </Column>
          <Column className="stack-column">
            <p
              style={{
                margin: 0,
                textAlign: 'left',
                fontSize: '18px',
                lineHeight: '24px',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: '#111827',
                fontVariantNumeric: 'tabular-nums'
              }}>
              10M
            </p>
            <p
              style={{
                margin: 0,
                textAlign: 'left',
                fontSize: '12px',
                lineHeight: '18px',
                color: '#6b7280'
              }}>
              Days for Earth Mark II
            </p>
          </Column>
          <Column className="stack-column">
            <p
              style={{
                margin: 0,
                textAlign: 'left',
                fontSize: '18px',
                lineHeight: '24px',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: '#111827',
                fontVariantNumeric: 'tabular-nums'
              }}>
              2^276,709:1
            </p>
            <p
              style={{
                margin: 0,
                textAlign: 'left',
                fontSize: '12px',
                lineHeight: '18px',
                color: '#6b7280'
              }}>
              Improbability Drive odds
            </p>
          </Column>
        </Row>
      </Email.Body>
    </Email.Html>
  )
}
