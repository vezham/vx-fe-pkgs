// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { AccountSettingsProps } from '@vezham/react/auth'

export const AccountSettingsDemo = (props: AccountSettingsProps) => {
  return (
    <div className="w-full">
      <Auth.Settings.Account {...props} />
    </div>
  )
}
