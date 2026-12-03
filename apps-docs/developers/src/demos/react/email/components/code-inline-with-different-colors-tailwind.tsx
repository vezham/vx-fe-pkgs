import { CodeInline, Email, Text } from '@vezham/email-react'

const recipe = (
  <Text className="text-center">
    Install the{' '}
    <CodeInline className="rounded-[6px] bg-green-300 px-[4px] py-[2px]">
      email-react
    </CodeInline>{' '}
    package
  </Text>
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
