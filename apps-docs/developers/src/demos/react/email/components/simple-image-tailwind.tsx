import { Email, Img } from '@vezham/email-react'

const recipe = (
  <Img
    alt="Ode Grinder"
    className="mx-auto"
    width={250}
    height={250}
    src="/email-examples/components/ode-grinder.jpg"
  />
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
