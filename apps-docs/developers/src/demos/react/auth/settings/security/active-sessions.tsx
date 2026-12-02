// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { ActiveSessionsProps } from '@vezham/react/auth'

export const ActiveSessionsDemo = (props: ActiveSessionsProps) => {
  return (
    <div className="w-full">
      <Auth.Settings.Security.Sessions {...props} />
    </div>
  )
}
