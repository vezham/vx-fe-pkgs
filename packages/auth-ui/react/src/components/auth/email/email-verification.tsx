import { Heading, Text } from '@vezham/email-react'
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

const emailVerificationEmailLocalization = {
  VERIFY_YOUR_EMAIL_ADDRESS: 'Verify your email address',
  LOGO: 'Logo',
  CLICK_BUTTON_TO_VERIFY_EMAIL:
    'Click the button below to verify your email address {emailAddress} for your {appName} account.',
  VERIFY_EMAIL_ADDRESS: 'Verify email address',
  OR_COPY_AND_PASTE_URL: 'Or copy and paste this URL into your browser:',
  THIS_LINK_EXPIRES_IN_MINUTES:
    'This link expires in {expirationMinutes} minutes.',
  EMAIL_SENT_BY: 'Email sent by {appName}.',
  IF_YOU_DIDNT_REQUEST_THIS_EMAIL:
    "If you didn't request this email, you can safely ignore it. Someone else might have typed your email address by mistake.",
  POWERED_BY_BETTER_AUTH: 'Powered by {betterAuth}'
}

/**
 * Localization strings for the EmailVerificationEmail component.
 *
 * Contains all text content used in the email verification email template.
 */
export type EmailVerificationEmailLocalization =
  typeof emailVerificationEmailLocalization

/**
 * Props for the EmailVerificationEmail component.
 */
export interface EmailVerificationEmailProps extends EmailTemplateProps<EmailVerificationEmailLocalization> {
  /** Verification URL that users must click to verify their email */
  url: string
}

/**
 * Email template component that sends email verification links to users.
 *
 * This email includes:
 * - Verification button and fallback URL
 * - Expiration time information
 * - Security notice for unauthorized requests
 * - Customizable branding and styling
 * - Support for light/dark mode themes
 *
 * @example
 * ```tsx
 * <EmailVerificationEmail
 *   url="https://example.com/verify?token=abc123"
 *   email="user@example.com"
 *   appName="My App"
 *   expirationMinutes={60}
 *   logoURL="https://example.com/logo.png"
 *   darkMode={true}
 * />
 * ```
 */
export const EmailVerificationEmail = (props: EmailVerificationEmailProps) => {
  const emailProps = resolveEmailTemplateProps(props)
  const localization = {
    ...EmailVerificationEmail.localization,
    ...props.localization
  }

  const previewText = localization.VERIFY_YOUR_EMAIL_ADDRESS

  return (
    <EmailShell
      classNames={emailProps.classNames}
      colors={emailProps.colors}
      darkMode={emailProps.darkMode}
      head={emailProps.head}
      previewText={previewText}>
      <EmailLogo
        logoURL={emailProps.logoURL}
        alt={emailProps.appName || localization.LOGO}
        className={emailProps.classNames?.logo}
      />

      <Heading
        className={cn(
          'm-0 mb-5 text-2xl font-semibold',
          emailProps.classNames?.title
        )}>
        {localization.VERIFY_EMAIL_ADDRESS}
      </Heading>

      <Text
        className={cn('text-sm font-normal', emailProps.classNames?.content)}>
        <EmailAddressText
          appName={emailProps.appName}
          email={emailProps.email}
          text={localization.CLICK_BUTTON_TO_VERIFY_EMAIL}
          placeholder="{emailAddress}"
        />
      </Text>

      <EmailActionLink
        classNames={emailProps.classNames}
        description={localization.OR_COPY_AND_PASTE_URL}
        url={emailProps.url}
        preserveDescriptionMargin>
        {localization.VERIFY_EMAIL_ADDRESS}
      </EmailActionLink>

      <EmailExpirationNotice
        appName={emailProps.appName}
        classNames={emailProps.classNames}
        expirationMinutes={emailProps.expirationMinutes}
        expiresText={localization.THIS_LINK_EXPIRES_IN_MINUTES}
        sentByText={localization.EMAIL_SENT_BY}
        preserveDescriptionMargin
      />

      <Text
        className={cn(
          'text-muted-foreground mt-3 text-xs',
          emailProps.classNames?.description
        )}>
        {localization.IF_YOU_DIDNT_REQUEST_THIS_EMAIL}
      </Text>

      {emailProps.poweredBy && (
        <EmailPoweredBy
          text={localization.POWERED_BY_BETTER_AUTH}
          classNames={emailProps.classNames}
        />
      )}
    </EmailShell>
  )
}

/**
 * Default localization strings for the email verification template.
 * Can be overridden via the `localization` prop.
 */
EmailVerificationEmail.localization = emailVerificationEmailLocalization

/**
 * Example props for previewing the email template in development.
 */
EmailVerificationEmail.PreviewProps = {
  url: 'https://example.com/auth/verify-email?token=example-token',
  appName: 'Better Auth',
  email: 'm@example.com',
  darkMode: true
} as EmailVerificationEmailProps
