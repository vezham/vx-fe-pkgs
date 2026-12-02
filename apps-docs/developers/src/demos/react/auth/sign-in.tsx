// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { SignInProps } from '@vezham/react/auth'

export const SignInDemo = (props: SignInProps) => {
  return <Auth.SignIn {...props} />
}
