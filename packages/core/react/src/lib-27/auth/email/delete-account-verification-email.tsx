import {
  DeleteAccountVerificationEmail as DeleteAccountVerificationEmailPrimitive,
  type DeleteAccountVerificationEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { DeleteAccountVerificationEmailProps } from '@vezham/auth-ui-react/email'

export const DeleteAccountVerificationEmail = ({
  colors,
  classNames,
  ...props
}: DeleteAccountVerificationEmailProps) => {
  return (
    <DeleteAccountVerificationEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
