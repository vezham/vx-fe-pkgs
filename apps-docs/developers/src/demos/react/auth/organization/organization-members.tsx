// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Organization } from '@vezham/react/auth/plugins/organization'
import type { OrganizationMembersProps } from '@vezham/react/auth/plugins/organization'

import { OrganizationDemoWrapper } from './organization-demo-wrapper'

export const OrganizationMembersDemo = (props: OrganizationMembersProps) => {
  return (
    <OrganizationDemoWrapper>
      <Organization.Members {...props} />
    </OrganizationDemoWrapper>
  )
}
