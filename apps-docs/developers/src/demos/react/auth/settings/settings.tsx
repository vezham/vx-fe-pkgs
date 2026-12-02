// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { SettingsProps } from '@vezham/react/auth'

export const SettingsDemo = (props: SettingsProps) => {
  return (
    <div className="w-full">
      <Auth.Settings {...props} view="account" />
    </div>
  )
}
