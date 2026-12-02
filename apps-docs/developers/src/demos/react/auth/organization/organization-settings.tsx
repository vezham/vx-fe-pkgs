// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Organization } from '@vezham/react/auth/plugins/organization'
import type { OrganizationSettingsProps } from '@vezham/react/auth/plugins/organization'

import { OrganizationDemoWrapper } from './organization-demo-wrapper'

export const OrganizationSettingsDemo = (
  props: Partial<OrganizationSettingsProps>
) => {
  return (
    <OrganizationDemoWrapper>
      <Organization.Settings
        {...props}
        organizationId="org_acme"
        organizationSlug="acme"
      />
    </OrganizationDemoWrapper>
  )
}
