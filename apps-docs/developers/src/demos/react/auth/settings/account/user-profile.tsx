// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { UserProfileProps } from '@vezham/react/auth'

export const UserProfileDemo = (props: UserProfileProps) => {
  return (
    <div className="w-full">
      <Auth.Settings.Account.Profile {...props} />
    </div>
  )
}
