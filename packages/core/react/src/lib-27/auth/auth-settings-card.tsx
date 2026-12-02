import type { ReactNode } from 'react'

import { Card, type CardProps, cn } from '@vezham/react-v3'

export const AuthSettingsCard = ({
  children,
  className,
  title,
  variant,
  ...props
}: Omit<CardProps, 'children'> & { children: ReactNode; title: string }) => (
  <div>
    <h2 className="mb-3 text-sm font-semibold">{title}</h2>
    <Card className={cn('gap-4 p-4', className)} variant={variant} {...props}>
      <Card.Content>{children}</Card.Content>
    </Card>
  </div>
)
