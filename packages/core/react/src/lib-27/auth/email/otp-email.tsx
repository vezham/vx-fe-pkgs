import {
  OtpEmail as OtpEmailPrimitive,
  type OtpEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { OtpEmailProps } from '@vezham/auth-ui-react/email'

export const OtpEmail = ({ colors, classNames, ...props }: OtpEmailProps) => {
  return (
    <OtpEmailPrimitive
      {...getEmailStyling(colors, classNames, false)}
      {...props}
    />
  )
}
