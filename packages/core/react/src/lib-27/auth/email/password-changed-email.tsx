import {
  PasswordChangedEmail as PasswordChangedEmailPrimitive,
  type PasswordChangedEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { PasswordChangedEmailProps } from '@vezham/auth-ui-react/email'

export const PasswordChangedEmail = ({
  colors,
  classNames,
  ...props
}: PasswordChangedEmailProps) => {
  return (
    <PasswordChangedEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
