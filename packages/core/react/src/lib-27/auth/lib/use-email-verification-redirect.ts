import { useCallback } from 'react'

import { getAuthErrorCode, getAuthLinkURL } from '@vezham/auth-ui-core'
import { useAuth } from '@vezham/auth-ui-react'

export const useEmailVerificationRedirect = () => {
  const { basePaths, navigate, redirectTo, viewPaths } = useAuth()
  return useCallback(
    (error: unknown, email?: string) => {
      if (getAuthErrorCode(error) !== 'EMAIL_NOT_VERIFIED') throw error
      if (email !== undefined)
        sessionStorage.setItem('vezham.auth.verify-email', email)
      else sessionStorage.removeItem('vezham.auth.verify-email')
      navigate({
        to: getAuthLinkURL(
          `${basePaths.auth}/${viewPaths.auth.verifyEmail}`,
          redirectTo
        )
      })
    },
    [basePaths.auth, navigate, redirectTo, viewPaths.auth.verifyEmail]
  )
}
