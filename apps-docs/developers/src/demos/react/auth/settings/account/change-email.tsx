// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { ChangeEmailProps } from '@vezham/react/auth'

export const ChangeEmailDemo = (props: ChangeEmailProps) => {
  return (
    <div className="w-full">
      <Auth.Settings.Account.ChangeEmail {...props} />
    </div>
  )
}
