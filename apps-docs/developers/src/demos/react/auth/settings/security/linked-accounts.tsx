// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { LinkedAccountsProps } from '@vezham/react/auth'

export const LinkedAccountsDemo = (props: LinkedAccountsProps) => {
  return (
    <div className="w-full">
      <Auth.Settings.Security.LinkedAccounts {...props} />
    </div>
  )
}
