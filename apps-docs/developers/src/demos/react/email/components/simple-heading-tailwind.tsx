import { Email, Heading } from '@vezham/email-react'

const recipe = <Heading className="text-center">Ray Tomlinson</Heading>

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
