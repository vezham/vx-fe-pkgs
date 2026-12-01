import {
  ChangeEmailConfirmationEmail as ChangeEmailConfirmationEmailPrimitive,
  type ChangeEmailConfirmationEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { ChangeEmailConfirmationEmailProps } from '@vezham/auth-ui-react/email'

export const ChangeEmailConfirmationEmail = ({
  colors,
  classNames,
  ...props
}: ChangeEmailConfirmationEmailProps) => {
  return (
    <ChangeEmailConfirmationEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
