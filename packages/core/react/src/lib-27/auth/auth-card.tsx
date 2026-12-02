import type { ReactNode } from 'react'

import { AuthPrompts } from '@vezham/auth-ui-react'
import { Card, type CardProps, cn } from '@vezham/react-v3'

import { ReauthenticationNotice } from './reauthentication'

export const AuthCard = ({
  children,
  className,
  promptView,
  reauthentication,
  title,
  variant
}: {
  children: ReactNode
  className?: string
  promptView?: 'signIn' | 'signUp'
  reauthentication?: boolean
  title: string
  variant?: CardProps['variant']
}) => (
  <Card
    className={cn('w-full max-w-sm gap-4 md:p-6', className)}
    variant={variant}>
    {promptView && <AuthPrompts view={promptView} />}
    {reauthentication && <ReauthenticationNotice />}
    <Card.Header>
      <Card.Title className="mb-1 text-xl font-semibold">{title}</Card.Title>
    </Card.Header>
    {children}
  </Card>
)
