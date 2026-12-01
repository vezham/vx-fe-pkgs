import type { EmailChangedEmailProps } from '@vezham/auth-ui-react/email'
import { cn } from '@vezham/styles-v3'

export const getEmailStyling = (
  colors: EmailChangedEmailProps['colors'],
  classNames: EmailChangedEmailProps['classNames'],
  includeButton = true
) => ({
  colors: {
    light: {
      background: '#F5F5F5',
      primary: '#0285F7',
      primaryForeground: '#FCFCFC',
      ...colors?.light
    },
    dark: {
      background: '#060607',
      primary: '#0584F6',
      primaryForeground: '#FCFCFC',
      ...colors?.dark
    }
  },
  classNames: {
    ...classNames,
    card: cn('rounded-3xl border-none', classNames?.card),
    ...(includeButton && { button: cn('rounded-full', classNames?.button) })
  }
})
