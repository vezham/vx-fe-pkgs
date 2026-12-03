import { Column, Email, Row, Section } from '@vezham/email-react'

const recipe = (
  <Section>
    <Row className="mb-2">
      <Column className="min-h-[112px] rounded-2xl bg-gray-100 p-4">
        <p className="mb-0 text-[24px] leading-[32px] font-bold tracking-tight text-gray-900 tabular-nums">
          42
        </p>
        <div className="text-gray-700">
          <p className="mb-0 text-[15px] leading-[22px]">The Answer</p>
          <p className="mt-1 mb-0 text-[13px] leading-[18px] text-gray-600">
            To life, the universe, and everything computed by Deep Thought.
          </p>
        </div>
      </Column>
    </Row>
    <Row className="mb-2">
      <Column className="min-h-[192px] rounded-2xl bg-gray-900 p-4">
        <p className="mb-0 text-[24px] leading-[32px] font-bold tracking-tight text-gray-50 tabular-nums">
          10M
        </p>
        <div className="text-gray-300">
          <p className="mb-0 text-[15px] leading-[22px]">
            Years for Earth Mark II
          </p>
          <p className="mt-1 mb-0 text-[13px] leading-[18px] text-gray-400">
            Time required by Magrathea to build a replacement Earth.
          </p>
        </div>
      </Column>
    </Row>
    <Row>
      <Column className="min-h-[128px] rounded-2xl bg-indigo-700 p-4">
        <p className="mb-0 text-[24px] leading-[32px] font-bold tracking-tight text-indigo-50 tabular-nums">
          2^276,709:1
        </p>
        <div className="text-indigo-100">
          <p className="mb-0 text-[15px] leading-[22px]">
            Improbability Drive odds
          </p>
          <p className="mt-1 mb-0 text-[13px] leading-[18px] text-indigo-200">
            Chances against successfully activating the infinite improbability
            drive.
          </p>
        </div>
      </Column>
    </Row>
  </Section>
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
