import { describe, expectTypeOf, it } from 'vitest'

import type { PasskeyAuthClient } from '@vezham/auth-ui-core/plugins/passkey'
import type { BetterFetchOption } from '@vezham/auth/client'

import type { UsePasskeyAutoFillOptions } from '../../src/plugins/passkey/hooks/use-passkey-auto-fill'

type CustomClient = PasskeyAuthClient & {
  signIn: {
    passkey: (options?: {
      autoFill?: boolean
      audience?: 'workspace'
      fetchOptions?: BetterFetchOption
    }) => ReturnType<PasskeyAuthClient['signIn']['passkey']>
  }
}

describe('passkey autofill option typing', () => {
  it('retains the concrete client mutation variables', () => {
    expectTypeOf<
      NonNullable<UsePasskeyAutoFillOptions<CustomClient>['onMutate']>
    >()
      .parameter(0)
      .toEqualTypeOf<
        | {
            autoFill?: boolean
            audience?: 'workspace'
            fetchOptions?: BetterFetchOption
          }
        | undefined
        | void
      >()
  })
})
