import { Email, Text } from '@vezham/email-react'

const recipe = (
  <>
    <Text className="text-[24px] leading-[32px] font-semibold text-indigo-400">
      Amazing content
    </Text>
    <Text>
      This is the actual content that the accented text above refers to.
    </Text>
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
