import type { ReactNode } from 'react'

import { Button, Disclosure } from '@vezham/react-v3'

export const PanelDisclosure = ({
  title,
  children
}: {
  title: string
  children: ReactNode
}) => (
  <Disclosure>
    <Disclosure.Heading>
      <Button
        slot="trigger"
        size="sm"
        variant="ghost"
        className="w-full justify-between">
        {title}
        <Disclosure.Indicator />
      </Button>
    </Disclosure.Heading>
    <Disclosure.Content>
      <Disclosure.Body className="grid min-w-0 gap-3 p-3">
        {children}
      </Disclosure.Body>
    </Disclosure.Content>
  </Disclosure>
)
