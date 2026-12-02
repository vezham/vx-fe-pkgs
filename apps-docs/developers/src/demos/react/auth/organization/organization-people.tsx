// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Organization } from '@vezham/react/auth/plugins/organization'
import type { OrganizationPeopleProps } from '@vezham/react/auth/plugins/organization'

import { OrganizationDemoWrapper } from './organization-demo-wrapper'

export const OrganizationPeopleDemo = (props: OrganizationPeopleProps) => {
  return (
    <OrganizationDemoWrapper>
      <Organization.People {...props} />
    </OrganizationDemoWrapper>
  )
}
