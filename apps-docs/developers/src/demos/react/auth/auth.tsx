// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { AuthProps } from '@vezham/react/auth'

export const AuthDemo = (props: AuthProps) => {
  return <Auth {...props} view="signIn" />
}
