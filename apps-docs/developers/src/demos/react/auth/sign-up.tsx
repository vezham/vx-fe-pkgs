// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { SignUpProps } from '@vezham/react/auth'

export const SignUpDemo = (props: SignUpProps) => {
  return <Auth.SignUp {...props} />
}
