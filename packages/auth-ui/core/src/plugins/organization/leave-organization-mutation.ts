import type { AuthMutationOptions } from '../../lib/auth-mutation-options'
import type { OrganizationAuthClient } from './organization-auth-client'
import { organizationMemberMutationMeta } from './organization-member-mutation-meta'
import { organizationMutationKeys } from './organization-mutation-keys'

export type LeaveOrganizationParams<
  TAuthClient extends OrganizationAuthClient = OrganizationAuthClient
> = Parameters<TAuthClient['organization']['leave']>[0]

export type LeaveOrganizationOptions<
  TAuthClient extends OrganizationAuthClient = OrganizationAuthClient
> = Omit<
  ReturnType<typeof leaveOrganizationOptions<TAuthClient>>,
  'mutationKey' | 'mutationFn' | 'meta'
>

/**
 * Mutation options factory for leaving an organization.
 *
 * @param authClient - The Better Auth organization client.
 * @param userId - The current signed-in user's ID. Used for cache invalidation.
 */
export function leaveOrganizationOptions<
  TAuthClient extends OrganizationAuthClient
>(authClient: TAuthClient, userId?: string) {
  const mutationKey = organizationMutationKeys.leave

  const mutationFn = (params: LeaveOrganizationParams<TAuthClient>) =>
    authClient.organization.leave({
      ...params,
      fetchOptions: { ...params?.fetchOptions, throw: true }
    })

  return {
    mutationKey,
    mutationFn,
    meta: organizationMemberMutationMeta(userId, true)
  } as AuthMutationOptions<typeof mutationFn>
}
