// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { ChangePasswordProps } from '@vezham/react/auth'

export const ChangePasswordDemo = (props: ChangePasswordProps) => {
  return (
    <div className="w-full">
      <Auth.Settings.Security.ChangePassword {...props} />
    </div>
  )
}
