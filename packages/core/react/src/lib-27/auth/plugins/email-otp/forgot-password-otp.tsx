import { getAuthLinkURL } from '@vezham/auth-ui-core'
import type { EmailOtpAuthClient } from '@vezham/auth-ui-core/plugins/email-otp'
import { emailOtpPlugin } from '@vezham/auth-ui-core/plugins/email-otp'
import { useAuth, useAuthPlugin, useFetchOptions } from '@vezham/auth-ui-react'
import { useRequestPasswordResetOtp } from '@vezham/auth-ui-react/plugins/email-otp'
import type { CardProps } from '@vezham/react-v3'

import { ForgotPasswordForm } from '../../forgot-password-form'
import { RECOVERY_EMAIL_STORAGE_KEY } from '../../lib/recovery-email'

export type ForgotPasswordOtpProps = {
  className?: string
  variant?: CardProps['variant']
}

/**
 * Request a password-reset code instead of a reset link.
 *
 * Replaces the built-in `<ForgotPassword />` view when the email-OTP plugin
 * runs with `passwordReset: true`. On success the address is stored and the
 * user continues on `/auth/reset-password`, which asks for the code and the
 * new password — the reset-link-sent view is skipped entirely.
 *
 * @param className - Additional CSS classes applied to the card.
 * @param variant - Card variant.
 */
export const ForgotPasswordOtp = ({
  className,
  variant
}: ForgotPasswordOtpProps) => {
  const {
    authClient,
    basePaths,
    localization,
    navigate,
    plugins,
    redirectTo,
    viewPaths
  } = useAuth<EmailOtpAuthClient>()
  const { localization: emailOtpLocalization } = useAuthPlugin(emailOtpPlugin)

  const { fetchOptions, resetFetchOptions } = useFetchOptions()

  const { mutateAsync: requestPasswordResetOtp, isPending } =
    useRequestPasswordResetOtp(authClient, {
      meta: { errorPresentation: 'inline' },
      onError: () => resetFetchOptions(),
      onSuccess: (_data, { email }) => {
        sessionStorage.setItem(RECOVERY_EMAIL_STORAGE_KEY, email)
        navigate({ to: `${basePaths.auth}/${viewPaths.auth.resetPassword}` })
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
      onSubmit={email => requestPasswordResetOtp({ email, fetchOptions })}
      serverErrorBeforeSubmit
      signInHref={getAuthLinkURL(
        `${basePaths.auth}/${viewPaths.auth.signIn}`,
        redirectTo
      )}
      submitLabel={emailOtpLocalization.sendCode}
      variant={variant}
    />
  )
}
