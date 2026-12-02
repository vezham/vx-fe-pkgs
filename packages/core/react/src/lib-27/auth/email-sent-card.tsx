import type { ReactNode } from 'react'

import { Card, type CardProps, Description, cn } from '@vezham/react-v3'

import { OpenEmailButton } from './open-email-button'

export const EmailSentCard = ({
  children,
  className,
  email,
  message,
  title,
  variant
}: {
  children?: ReactNode
  className?: string
  email?: string
  message: string
  title: string
  variant?: CardProps['variant']
}) => (
  <Card
    className={cn('w-full max-w-sm gap-4 md:p-6', className)}
    variant={variant}>
    <Card.Header>
      <Card.Title className="mb-1 text-xl font-semibold">{title}</Card.Title>
    </Card.Header>
    <Card.Content className="gap-4">
      <Description className="text-sm">{message}</Description>
      {email && <OpenEmailButton email={email} />}
    </Card.Content>
    {children}
  </Card>
)
