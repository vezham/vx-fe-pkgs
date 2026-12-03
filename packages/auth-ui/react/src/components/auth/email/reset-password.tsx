import { Heading, Text } from '@vezham/react-email'
import { cn } from '@vezham/styles-v3'

import { EmailActionLink } from './email-action-link'
import { EmailAddressText } from './email-address-text'
import { EmailExpirationNotice } from './email-expiration-notice'
import { EmailLogo } from './email-logo'
import { EmailPoweredBy } from './email-powered-by'
import { EmailShell } from './email-shell'
import {
  type EmailTemplateProps,
  resolveEmailTemplateProps
} from './email-template-props'

const resetPasswordEmailLocalization = {
  RESET_YOUR_PASSWORD: 'Reset your password',
  LOGO: 'Logo',
  WE_RECEIVED_REQUEST_TO_RESET_PASSWORD:
    'We received a request to reset the password for your {appName} account {email}.',
  RESET_PASSWORD: 'Reset password',
  OR_COPY_AND_PASTE_URL: 'Or copy and paste this URL into your browser:',
  THIS_LINK_EXPIRES_IN_MINUTES:
    'This link expires in {expirationMinutes} minutes.',
  EMAIL_SENT_BY: 'Email sent by {appName}.',
  IF_YOU_DIDNT_REQUEST_PASSWORD_RESET:
    "If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.",
  POWERED_BY_BETTER_AUTH: 'Powered by {betterAuth}'
}

/**
 * Localization strings for the ResetPasswordEmail component.
 *
 * Contains all text content used in the password reset email template.
 */
export type ResetPasswordEmailLocalization =
  typeof resetPasswordEmailLocalization

/**
 * Props for the ResetPasswordEmail component.
 */
export interface ResetPasswordEmailProps extends EmailTemplateProps<ResetPasswordEmailLocalization> {
  /** Password reset URL that users must click to reset their password */
  url: string
}

/**
 * Email template component that sends password reset links to users.
 *
 * This email includes:
 * - Password reset button and fallback URL
 * - Expiration time information
 * - Security notice for unauthorized requests
 * - Customizable branding and styling
 * - Support for light/dark mode themes
 *
 * @example
 * ```tsx
 * <ResetPasswordEmail
 *   url="https://example.com/auth/reset-password?token=abc123"
 *   email="user@example.com"
 *   appName="My App"
 *   expirationMinutes={60}
 *   logoURL="https://example.com/logo.png"
 *   darkMode={true}
 * />
 * ```
 */
export const ResetPasswordEmail = (props: ResetPasswordEmailProps) => {
  const {
    url,
    email,
    appName,
    expirationMinutes,
    logoURL,
    colors,
    classNames,
    darkMode,
    poweredBy,
    head
  } = resolveEmailTemplateProps(props)
  const localization = {
    ...ResetPasswordEmail.localization,
    ...props.localization
  }

  const previewText = localization.RESET_YOUR_PASSWORD

  return (
    <EmailShell
      classNames={classNames}
      colors={colors}
      darkMode={darkMode}
      head={head}
      previewText={previewText}>
      <EmailLogo
        logoURL={logoURL}
        alt={appName || localization.LOGO}
        className={classNames?.logo}
      />

      <Heading
        className={cn('m-0 mb-5 text-2xl font-semibold', classNames?.title)}>
        {localization.RESET_YOUR_PASSWORD}
      </Heading>

      <Text className={cn('text-sm', classNames?.content)}>
        <EmailAddressText
          appName={appName}
          email={email}
          text={localization.WE_RECEIVED_REQUEST_TO_RESET_PASSWORD}
        />
      </Text>

      <EmailActionLink
        classNames={classNames}
        description={localization.OR_COPY_AND_PASTE_URL}
        url={url}>
        {localization.RESET_PASSWORD}
      </EmailActionLink>

      <EmailExpirationNotice
        appName={appName}
        classNames={classNames}
        expirationMinutes={expirationMinutes}
        expiresText={localization.THIS_LINK_EXPIRES_IN_MINUTES}
        sentByText={localization.EMAIL_SENT_BY}
      />

      <Text
        className={cn(
          'text-muted-foreground m-0 text-xs',
          classNames?.description
        )}>
        {localization.IF_YOU_DIDNT_REQUEST_PASSWORD_RESET}
      </Text>

      {poweredBy && (
        <EmailPoweredBy
          resetMargins
          text={localization.POWERED_BY_BETTER_AUTH}
          classNames={classNames}
        />
      )}
    </EmailShell>
  )
}

ResetPasswordEmail.localization = resetPasswordEmailLocalization

ResetPasswordEmail.PreviewProps = {
  url: 'https://example.com/auth/reset-password?token=example-token',
  email: 'm@example.com',
  appName: 'Better Auth',
  darkMode: true
} as ResetPasswordEmailProps
