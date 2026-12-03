import type { ReactNode } from 'react'

import { Button, Hr, Link, Section, Text } from '@vezham/email-react'
import { cn } from '@vezham/styles-v3'

import type { EmailClassNames } from './email-styles'

export const EmailActionLink = ({
  children,
  classNames,
  description,
  preserveDescriptionMargin = false,
  url
}: {
  children: ReactNode
  classNames?: EmailClassNames
  description: string
  preserveDescriptionMargin?: boolean
  url: string
}) => (
  <>
    <Section className="my-6">
      <Button
        href={url}
        className={cn(
          'bg-primary text-primary-foreground inline-block rounded-none px-6 py-2.5 text-sm font-medium whitespace-nowrap no-underline',
          classNames?.button
        )}>
        {children}
      </Button>
    </Section>
    <Text
      className={cn(
        preserveDescriptionMargin
          ? 'text-muted-foreground mb-3 text-xs'
          : 'text-muted-foreground m-0 mb-3 text-xs',
        classNames?.description
      )}>
      {description}
    </Text>
    <Link
      className={cn('text-primary text-xs break-all', classNames?.link)}
      href={url}>
      {url}
    </Link>
    <Hr
      className={cn(
        'border-border my-6 w-full border border-solid',
        classNames?.separator
      )}
    />
  </>
)
