import {
  EmailChangedEmail as EmailChangedEmailPrimitive,
  type EmailChangedEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { EmailChangedEmailProps } from '@vezham/auth-ui-react/email'

export const EmailChangedEmail = ({
  colors,
  classNames,
  ...props
}: EmailChangedEmailProps) => {
  return (
    <EmailChangedEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
