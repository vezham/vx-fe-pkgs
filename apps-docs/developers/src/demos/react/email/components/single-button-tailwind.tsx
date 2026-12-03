import { Button, Email } from '@vezham/email-react'

const recipe = (
  <Button
    className="box-border w-full rounded-[8px] bg-indigo-600 px-[12px] py-[12px] text-center font-semibold text-white"
    href="https://vezham.com">
    Get started
  </Button>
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
