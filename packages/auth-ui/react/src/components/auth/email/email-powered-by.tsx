import { Link, Text } from 'react-email'

import { cn } from '@vezham/styles-v3'

import type { EmailClassNames } from './email-styles'

export const EmailPoweredBy = ({
  text,
  classNames
}: {
  text: string
  classNames?: EmailClassNames
}) => {
  const [before, after] = text.split('{betterAuth}')
  return (
    <Text
      className={cn(
        'text-muted-foreground mt-4 mb-0 text-center text-[11px]',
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
