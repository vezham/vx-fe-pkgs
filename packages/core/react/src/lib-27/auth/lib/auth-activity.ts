import { useIsMutating } from '@tanstack/react-query'
import type { ReactNode } from 'react'

import { authMutationKeys } from '@vezham/auth-ui-core'

export const useAuthPending = () => {
  const signInMutating = useIsMutating({
    mutationKey: authMutationKeys.signIn.all
  })
  const signUpMutating = useIsMutating({
    mutationKey: authMutationKeys.signUp.all
  })
  return signInMutating + signUpMutating > 0
}

export const getAuthCaptcha = (
  plugins: readonly { captchaComponent?: ReactNode }[]
) => plugins.find(plugin => Boolean(plugin.captchaComponent))?.captchaComponent
