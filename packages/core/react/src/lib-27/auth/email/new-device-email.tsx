import {
  NewDeviceEmail as NewDeviceEmailPrimitive,
  type NewDeviceEmailProps
} from '@vezham/auth-ui-react/email'

import { getEmailStyling } from './email-styling'

export type { NewDeviceEmailProps } from '@vezham/auth-ui-react/email'

export const NewDeviceEmail = ({
  colors,
  classNames,
  ...props
}: NewDeviceEmailProps) => {
  return (
    <NewDeviceEmailPrimitive
      {...getEmailStyling(colors, classNames)}
      {...props}
    />
  )
}
