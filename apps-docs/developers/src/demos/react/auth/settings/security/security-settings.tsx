// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { SecuritySettingsProps } from '@vezham/react/auth'

export const SecuritySettingsDemo = (props: SecuritySettingsProps) => {
  return (
    <div className="w-full">
      <Auth.Settings.Security {...props} />
    </div>
  )
}
