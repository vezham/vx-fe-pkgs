import {
  EmailVerificationEmail as EmailVerificationEmailPrimitive,
  type EmailVerificationEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { EmailVerificationEmailProps } from '@vezham/auth-ui-react/email'

export const EmailVerificationEmail = ({
  colors,
  classNames,
  ...props
}: EmailVerificationEmailProps) => {
  return (
    <EmailVerificationEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
