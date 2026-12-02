import { getAuthLinkURL } from '@vezham/auth-ui-core'
import { useAuth } from '@vezham/auth-ui-react'
import { type CardProps } from '@vezham/react-v3'

import { EmailSentCard } from './email-sent-card'
import { useSessionStorageValue } from './lib/use-session-storage-value'
import { RememberPasswordFooter } from './remember-password-footer'

/** `sessionStorage` key the forgot-password form stores the submitted email under. */
export const RESET_LINK_SENT_STORAGE_KEY = 'vezham.auth.reset-link-sent'

export type ResetLinkSentProps = {
  className?: string
  variant?: CardProps['variant']
}

/**
 * Render a card confirming that a password-reset email was sent, with a
 * button to open the user's email provider.
 *
 * The target email is read from `sessionStorage` (set when the forgot-password
 * form redirects here); the OpenEmail button is only shown when an email is
 * stored and resolves to a known provider.
 *
 * @param className - Additional CSS classes applied to the outer card container
 * @param variant - Variant to apply to the card
 * @returns The reset-link-sent card React element
 */
export const ResetLinkSent = ({ className, variant }: ResetLinkSentProps) => {
  const { basePaths, localization, redirectTo, viewPaths } = useAuth()

  const email = useSessionStorageValue(RESET_LINK_SENT_STORAGE_KEY)

  return (
    <EmailSentCard
      className={className}
      variant={variant}
      email={email}
      title={localization.auth.checkYourEmailTitle}
      message={
        email
          ? localization.auth.resetLinkSentTo.replace('{{email}}', email)
          : localization.auth.passwordResetEmailSent
      }>
      <RememberPasswordFooter
        href={getAuthLinkURL(
          `${basePaths.auth}/${viewPaths.auth.signIn}`,
          redirectTo
        )}
        rememberPassword={localization.auth.rememberYourPassword}
        signIn={localization.auth.signIn}
      />
    </EmailSentCard>
  )
}
