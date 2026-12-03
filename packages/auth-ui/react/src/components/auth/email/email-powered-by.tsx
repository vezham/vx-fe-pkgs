import { Link, Text } from '@vezham/email-react'
import { cn } from '@vezham/styles-v3'

import type { EmailClassNames } from './email-styles'

export const EmailPoweredBy = ({
  text,
  classNames,
  resetMargins = false
}: {
  text: string
  classNames?: EmailClassNames
  resetMargins?: boolean
}) => {
  const [before, after] = text.split('{betterAuth}')
  return (
    <Text
      className={cn(
        resetMargins
          ? 'text-muted-foreground m-0 mt-4 text-center text-[11px]'
          : 'text-muted-foreground mt-4 mb-0 text-center text-[11px]',
        classNames?.poweredBy
      )}>
      {before}
      <Link
        href="https://better-auth.com"
        className={cn('text-primary underline', classNames?.link)}>
        better-auth
      </Link>
      {after}
    </Text>
  )
}
