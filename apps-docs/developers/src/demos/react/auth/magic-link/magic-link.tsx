// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Auth } from '@vezham/react/auth'
import type { MagicLinkProps } from '@vezham/react/auth/plugins/magic-link'
import { MagicLink } from '@vezham/react/auth/plugins/magic-link'

import { useDemo } from '../demo-provider'

export const MagicLinkDemo = (props: MagicLinkProps) => {
  const { authClient, navigate } = useDemo()
  return (
    <Auth.Provider
      authClient={authClient}
      navigate={navigate}
      plugins={[MagicLink.plugin()]}
      socialProviders={['github', 'google']}>
      <MagicLink {...props} />
    </Auth.Provider>
  )
}
