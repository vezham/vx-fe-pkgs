// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { UserAvatarProps } from '@vezham/react/auth'

export const UserAvatarDemo = (props: UserAvatarProps) => {
  return <Auth.User.Avatar {...props} />
}
