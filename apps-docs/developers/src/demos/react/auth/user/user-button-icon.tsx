// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { UserButtonProps } from '@vezham/react/auth'

export const UserButtonIconDemo = (props: UserButtonProps) => {
  return <Auth.User.Button {...props} />
}
