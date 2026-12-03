import { Email, Img } from '@vezham/email-react'

const recipe = (
  <Img
    alt="Stagg Electric Kettle"
    className="mx-auto my-0 rounded-[12px]"
    width={250}
    height={250}
    src="/email-examples/components/stagg-eletric-kettle.jpg"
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
