import {
  ResetPasswordEmail as ResetPasswordEmailPrimitive,
  type ResetPasswordEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { ResetPasswordEmailProps } from '@vezham/auth-ui-react/email'

export const ResetPasswordEmail = ({
  colors,
  classNames,
  ...props
}: ResetPasswordEmailProps) => {
  return (
    <ResetPasswordEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
