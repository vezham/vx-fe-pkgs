import { Column, Email, Row } from '@vezham/email-react'

const recipe = (
  <Row>
    <Column align="center" className="h-[40px] w-1/3 bg-orange-400/60">
      1/3
    </Column>
    <Column align="center" className="h-[40px] w-1/3 bg-emerald-400/60">
      1/3
    </Column>
    <Column align="center" className="h-[40px] w-1/3 bg-cyan-400/60">
      1/3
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
