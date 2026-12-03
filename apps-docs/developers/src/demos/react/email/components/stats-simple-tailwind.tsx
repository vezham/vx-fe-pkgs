import { Email } from '@vezham/email-react'

const recipe = (
  <Email.Row>
    <Email.Column className="max-sm:block max-sm:w-full">
      <p className="m-0 text-left text-[18px] leading-[24px] font-bold tracking-tight text-gray-900 tabular-nums">
        42
      </p>
      <p className="m-0 text-left text-[12px] leading-[18px] text-gray-500">
        The Answer
      </p>
    </Email.Column>
    <Email.Column className="max-sm:block max-sm:w-full">
      <p className="m-0 text-left text-[18px] leading-[24px] font-bold tracking-tight text-gray-900 tabular-nums">
        10M
      </p>
      <p className="m-0 text-left text-[12px] leading-[18px] text-gray-500">
        Days for Earth Mark II
      </p>
    </Email.Column>
    <Email.Column className="max-sm:block max-sm:w-full">
      <p className="m-0 text-left text-[18px] leading-[24px] font-bold tracking-tight text-gray-900 tabular-nums">
        2^276,709:1
      </p>
      <p className="m-0 text-left text-[12px] leading-[18px] text-gray-500">
        Improbability Drive odds
      </p>
    </Email.Column>
  </Email.Row>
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
