// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { UserViewProps } from '@vezham/react/auth'

export const UserViewDemo = (props: UserViewProps) => {
  return <Auth.User {...props} />
}
