import { getViewURL } from '@vezham/auth-ui-core'
import {
  useAuth,
  useFetchOptions,
  useRequestPasswordReset
} from '@vezham/auth-ui-react'
import type { CardProps } from '@vezham/react-v3'

import { ForgotPasswordForm } from './forgot-password-form'
import { RESET_LINK_SENT_STORAGE_KEY } from './reset-link-sent'

export type ForgotPasswordProps = {
  className?: string
  variant?: CardProps['variant']
}

/**
 * Render a card-based "Forgot Password" form that sends a password-reset email.
 *
 * The form displays an email input, submit button, and a link back to sign-in.
 * After a successful request the submitted email is stored in `sessionStorage`
 * and the user is redirected to the reset-link-sent view, which offers to open
 * their email provider. Request errors appear inside the form.
 *
 * @param className - Optional additional CSS class names applied to the card
 * @returns The forgot-password form UI as a JSX element
 */
export const ForgotPassword = ({ className, variant }: ForgotPasswordProps) => {
  const {
    authClient,
    baseURL,
    basePaths,
    localization,
    viewPaths,
    navigate,
    plugins
  } = useAuth()

  const { fetchOptions, resetFetchOptions } = useFetchOptions()

  const { mutateAsync: requestPasswordReset, isPending } =
    useRequestPasswordReset(authClient, {
      meta: { errorPresentation: 'inline' },
      onError: () => {
        resetFetchOptions()
      },
      onSuccess: (_data, { email }) => {
        sessionStorage.setItem(RESET_LINK_SENT_STORAGE_KEY, email)
        navigate({ to: `${basePaths.auth}/${viewPaths.auth.resetLinkSent}` })
      }
    })

  const Captcha = plugins.find(plugin =>
    Boolean(plugin.captchaComponent)
  )?.captchaComponent

  return (
    <ForgotPasswordForm
      captcha={Captcha}
      className={className}
      isPending={isPending}
      localization={localization}
      onSubmit={email =>
        requestPasswordReset({
          email,
          redirectTo: getViewURL(
            baseURL,
            basePaths.auth,
            viewPaths.auth.resetPassword
          ),
          fetchOptions
        })
      }
      signInHref={`${basePaths.auth}/${viewPaths.auth.signIn}`}
      submitLabel={localization.auth.sendResetLink}
      variant={variant}
    />
  )
}
