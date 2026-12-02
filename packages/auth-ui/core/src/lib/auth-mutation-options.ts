import type { MutationOptions } from '@tanstack/query-core'

import type { BetterFetchError } from '@vezham/auth/client'

/** Mutation options inferred from an auth client request function. */
export type AuthMutationOptions<Fn extends (...args: never[]) => unknown> =
  MutationOptions<Awaited<ReturnType<Fn>>, BetterFetchError, Parameters<Fn>[0]>
