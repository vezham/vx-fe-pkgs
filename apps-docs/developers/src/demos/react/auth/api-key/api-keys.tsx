// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { ApiKeysProps } from '@vezham/react/auth/plugins/api-key'
import { ApiKey } from '@vezham/react/auth/plugins/api-key'

import { useDemo } from '../demo-provider'

export const ApiKeysDemo = (props: ApiKeysProps) => {
  const { authClient, navigate } = useDemo()
  return (
    <Auth.Provider
      authClient={authClient}
      navigate={navigate}
      plugins={[ApiKey.plugin()]}>
      <div className="w-full">
        <ApiKey {...props} />
      </div>
    </Auth.Provider>
  )
}
