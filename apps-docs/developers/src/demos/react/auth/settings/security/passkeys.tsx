// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { PasskeysProps } from '@vezham/react/auth/plugins/passkey'
import { Passkey } from '@vezham/react/auth/plugins/passkey'

import { useDemo } from '../../demo-provider'

export const PasskeysDemo = (props: PasskeysProps) => {
  const { authClient, navigate } = useDemo()
  return (
    <Auth.Provider
      authClient={authClient}
      navigate={navigate}
      plugins={[Passkey.plugin()]}>
      <div className="w-full">
        <Passkey {...props} />
      </div>
    </Auth.Provider>
  )
}
