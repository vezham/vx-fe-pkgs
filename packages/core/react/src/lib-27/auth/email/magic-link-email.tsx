import {
  MagicLinkEmail as MagicLinkEmailPrimitive,
  type MagicLinkEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { MagicLinkEmailProps } from '@vezham/auth-ui-react/email'

export const MagicLinkEmail = ({
  colors,
  classNames,
  ...props
}: MagicLinkEmailProps) => {
  return (
    <MagicLinkEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
