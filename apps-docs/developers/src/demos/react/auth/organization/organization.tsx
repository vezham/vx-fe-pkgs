// vx-bot/INFO: Adapted from Better Auth UI; see the Auth demos LICENSE.
import { Organization } from '@vezham/react/auth/plugins/organization'
import type { OrganizationProps } from '@vezham/react/auth/plugins/organization'

import { OrganizationDemoWrapper } from './organization-demo-wrapper'

export const OrganizationDemo = (props: OrganizationProps) => {
  return (
    <OrganizationDemoWrapper>
      <Organization {...props} view="settings" />
    </OrganizationDemoWrapper>
  )
}
