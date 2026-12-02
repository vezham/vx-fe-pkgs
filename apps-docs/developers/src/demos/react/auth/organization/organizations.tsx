// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Organization } from '@vezham/react/auth/plugins/organization'
import type { OrganizationsProps } from '@vezham/react/auth/plugins/organization'

import { OrganizationDemoWrapper } from './organization-demo-wrapper'

export const OrganizationsDemo = (props: OrganizationsProps) => {
  return (
    <OrganizationDemoWrapper>
      <Organization.List {...props} />
    </OrganizationDemoWrapper>
  )
}
