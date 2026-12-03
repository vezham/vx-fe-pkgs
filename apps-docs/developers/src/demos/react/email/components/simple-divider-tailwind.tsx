import { Email, Hr, Text } from '@vezham/email-react'

const recipe = (
  <>
    <Text>Before divider</Text>
    <Hr className="my-[16px] border-t-2 border-gray-300" />
    <Text>After divider</Text>
  </>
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
