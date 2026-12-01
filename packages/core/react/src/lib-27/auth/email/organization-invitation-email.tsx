import {
  OrganizationInvitationEmail as OrganizationInvitationEmailPrimitive,
  type OrganizationInvitationEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { OrganizationInvitationEmailProps } from '@vezham/auth-ui-react/email'

export const OrganizationInvitationEmail = ({
  colors,
  classNames,
  ...props
}: OrganizationInvitationEmailProps) => {
  return (
    <OrganizationInvitationEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
