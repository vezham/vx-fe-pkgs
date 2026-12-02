// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { SignOutProps } from '@vezham/react/auth'

export const SignOutDemo = (props: SignOutProps) => {
  return <Auth.SignOut {...props} />
}
