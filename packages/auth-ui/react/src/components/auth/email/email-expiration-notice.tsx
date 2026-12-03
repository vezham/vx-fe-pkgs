import { Text } from '@vezham/react-email'
import { cn } from '@vezham/styles-v3'

import type { EmailClassNames } from './email-styles'

export const EmailExpirationNotice = ({
  appName,
  classNames,
  expirationMinutes,
  expiresText,
  preserveDescriptionMargin = false,
  sentByText
}: {
  appName?: string
  classNames?: EmailClassNames
  expirationMinutes?: number
  expiresText: string
  preserveDescriptionMargin?: boolean
  sentByText: string
}) => {
  if (!expirationMinutes && !appName) return null

  return (
    <Text
      className={cn(
        preserveDescriptionMargin
          ? 'text-muted-foreground mb-3 text-xs'
          : 'text-muted-foreground m-0 mb-3 text-xs',
        classNames?.description
      )}>
      {expirationMinutes
        ? expiresText.replace(
            '{expirationMinutes}',
            expirationMinutes.toString()
          )
        : null}
      {appName && (
        <>
          {expirationMinutes ? ' ' : ''}
          {sentByText.replace('{appName}', appName)}
        </>
      )}
    </Text>
  )
}
