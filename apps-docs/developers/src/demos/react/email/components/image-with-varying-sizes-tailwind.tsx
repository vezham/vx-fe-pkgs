import { Email, Img } from '@vezham/email-react'

const recipe = (
  <>
    <Img
      alt="Atoms Vacuum Canister"
      className="mx-auto my-[12px] rounded-[12px]"
      width={150}
      height={150}
      src="/email-examples/components/atmos-vacuum-canister.jpg"
    />
    <Img
      alt="Atoms Vacuum Canister"
      className="mx-auto my-[12px] rounded-[12px]"
      width={200}
      height={200}
      src="/email-examples/components/atmos-vacuum-canister.jpg"
    />
    <Img
      alt="Atoms Vacuum Canister"
      className="mx-auto my-[12px] rounded-[12px]"
      width={250}
      height={250}
      src="/email-examples/components/atmos-vacuum-canister.jpg"
    />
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
