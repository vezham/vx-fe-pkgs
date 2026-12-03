import { Button, Section, Text } from '@vezham/email-react'
import { cn } from '@vezham/styles-v3'

import { EmailSecurityNotice } from './email-security-notice'
import type { EmailClassNames } from './email-styles'

export const EmailSecurityAction = ({
  actionLabel,
  actionURL,
  appName,
  classNames,
  confirmation,
  sentBy,
  spacing,
  supportEmail,
  warning
}: {
  actionLabel: string
  actionURL?: string
  appName?: string
  classNames?: EmailClassNames
  confirmation: string
  sentBy: string
  spacing: 'my-6' | 'mt-6'
  supportEmail?: string
  warning: string
}) => (
  <>
    <Text className={cn('text-sm font-normal', classNames?.content)}>
      {confirmation}
    </Text>
    {actionURL && (
      <Section className={spacing}>
        <Button
          href={actionURL}
          className={cn(
            'bg-primary text-primary-foreground inline-block rounded-none px-6 py-2.5 text-sm font-medium whitespace-nowrap no-underline',
            classNames?.button
          )}>
          {actionLabel}
        </Button>
      </Section>
    )}
    <EmailSecurityNotice
      appName={appName}
      classNames={classNames}
      sentBy={sentBy}
      supportEmail={supportEmail}
      warning={warning}
    />
  </>
)
