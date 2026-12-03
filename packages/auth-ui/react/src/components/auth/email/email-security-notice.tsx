import { Hr, Link, Text } from '@vezham/email-react'
import { cn } from '@vezham/styles-v3'

import type { EmailClassNames } from './email-styles'

export const EmailSecurityNotice = ({
  appName,
  classNames,
  sentBy,
  supportEmail,
  warning
}: {
  appName?: string
  classNames?: EmailClassNames
  sentBy: string
  supportEmail?: string
  warning: string
}) => {
  const [before, after] = warning.split('{supportEmail}')
  return (
    <>
      <Hr
        className={cn(
          'border-border my-6 w-full border border-solid',
          classNames?.separator
        )}
      />
      {appName && (
        <Text
          className={cn(
            'text-muted-foreground mb-3 text-xs',
            classNames?.description
          )}>
          {sentBy.replace('{appName}', appName)}
        </Text>
      )}
      <Text
        className={cn(
          'text-muted-foreground mt-3 text-xs',
          classNames?.description
        )}>
        {supportEmail ? (
          <>
            {before}
            <Link
              href={`mailto:${supportEmail}`}
              className={cn('text-primary underline', classNames?.link)}>
              {supportEmail}
            </Link>
            {after}
          </>
        ) : (
          warning
            .replace('{supportEmail}', '')
            .replaceAll(/\s{2}/g, ' ')
            .replace(' .', '.')
        )}
      </Text>
    </>
  )
}
