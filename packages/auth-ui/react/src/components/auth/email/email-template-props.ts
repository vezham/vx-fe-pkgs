import type { ReactNode } from 'react'

import type { EmailClassNames, EmailColors } from './email-styles'

export type EmailTemplateProps<Localization> = {
  /** Email address associated with the action. */
  email?: string
  /** Name of the application sending the email. */
  appName?: string
  /** Number of minutes until the action expires. */
  expirationMinutes?: number
  /** Logo URL, or separate light and dark variants. */
  logoURL?: string | { light: string; dark: string }
  /** Custom CSS class names for email elements. */
  classNames?: EmailClassNames
  /** Custom color scheme for light and dark modes. */
  colors?: EmailColors
  /** Whether to show the powered-by footer. */
  poweredBy?: boolean
  /** Whether to enable dark mode support. */
  darkMode?: boolean
  /** Additional nodes to inject into the email head. */
  head?: ReactNode
  /** Localization overrides for the email text. */
  localization?: Partial<Localization>
}

export const resolveEmailTemplateProps = <
  Localization,
  Props extends EmailTemplateProps<Localization>
>(
  props: Props
) => ({
  ...props,
  expirationMinutes: props.expirationMinutes ?? 60,
  darkMode: props.darkMode ?? true
})
