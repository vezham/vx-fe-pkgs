import { organizationQueryKeys } from './organization-query-keys'

export const organizationMemberMutationMeta = (
  userId: string | undefined,
  invalidateActiveOrganization: boolean
) => ({
  awaits: [
    organizationQueryKeys.members.all(userId),
    organizationQueryKeys.fullDetails(userId)
  ],
  invalidates: [
    organizationQueryKeys.lists(userId),
    ...(invalidateActiveOrganization
      ? [organizationQueryKeys.activeOrganizations(userId)]
      : [])
  ]
})
