import { Heading, Link, Text } from '@vezham/email-react'
import { cn } from '@vezham/styles-v3'

import { EmailActionLink } from './email-action-link'
import { EmailExpirationNotice } from './email-expiration-notice'
import { EmailLogo } from './email-logo'
import { EmailPoweredBy } from './email-powered-by'
import { EmailShell } from './email-shell'
import type { EmailTemplateProps } from './email-template-props'

const magicLinkEmailLocalization = {
  SIGN_IN_TO_APP_NAME: 'Sign in to {appName}',
  SIGN_IN_TO_YOUR_ACCOUNT: 'Sign in to your account',
  YOUR_ACCOUNT: 'your account',
  LOGO: 'Logo',
  CLICK_BUTTON_TO_SIGN_IN:
    'Click the button below to sign in to your account {emailAddress}.',
  OR_COPY_AND_PASTE_URL: 'Or copy and paste this URL into your browser:',
  THIS_LINK_EXPIRES_IN_MINUTES:
    'This link expires in {expirationMinutes} minutes.',
  EMAIL_SENT_BY: 'Email sent by {appName}.',
  IF_YOU_DIDNT_REQUEST_THIS_EMAIL:
    "If you didn't request this email, you can safely ignore it. Someone else might have typed your email address by mistake.",
  POWERED_BY_BETTER_AUTH: 'Powered by {betterAuth}'
}

/**
 * Localization strings for the MagicLinkEmail component.
 *
 * Contains all text content used in the magic link authentication email template.
 */
export type MagicLinkEmailLocalization = typeof magicLinkEmailLocalization

/**
 * Props for the MagicLinkEmail component.
 */
export interface MagicLinkEmailProps extends EmailTemplateProps<MagicLinkEmailLocalization> {
  /** Magic link URL for passwordless authentication */
  url: string
}

const MagicLinkInstructions = ({
  email,
  localization
}: {
  email?: string
  localization: MagicLinkEmailLocalization
}) => {
  if (!email) {
    return localization.CLICK_BUTTON_TO_SIGN_IN.replace('{emailAddress}', '')
      .replaceAll(/\s{2}/g, ' ')
      .replace(' .', '.')
  }
  const [beforeEmail, afterEmail] =
    localization.CLICK_BUTTON_TO_SIGN_IN.split('{emailAddress}')
  return (
    <>
      {beforeEmail}
      <Link href={`mailto:${email}`} className="text-primary font-medium">
        {email}
      </Link>
      {afterEmail}
    </>
  )
}

/**
 * Email template component that sends magic link authentication emails for passwordless sign-in.
 *
 * This email includes:
 * - Sign-in button with magic link
 * - Fallback URL for manual copy/paste
 * - Expiration time information
 * - Security notice for unauthorized requests
 * - Customizable branding and styling
 * - Support for light/dark mode themes
 *
 * @example
 * ```tsx
 * <MagicLinkEmail
 *   url="https://example.com/auth/verify?token=abc123"
 *   email="user@example.com"
 *   appName="My App"
 *   expirationMinutes={5}
 *   logoURL="https://example.com/logo.png"
 *   darkMode={true}
 * />
 * ```
 */
export const MagicLinkEmail = ({
  url,
  email,
  appName,
  expirationMinutes = 5,
  logoURL,
  colors,
  classNames,
  darkMode = true,
  poweredBy,
  head,
  ...props
}: MagicLinkEmailProps) => {
  const localization = {
    ...MagicLinkEmail.localization,
    ...props.localization
  }

  const previewText = appName
    ? localization.SIGN_IN_TO_APP_NAME.replace('{appName}', appName)
    : localization.SIGN_IN_TO_YOUR_ACCOUNT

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
        {appName
          ? localization.SIGN_IN_TO_APP_NAME.replace('{appName}', appName)
          : localization.SIGN_IN_TO_YOUR_ACCOUNT}
      </Heading>

      <Text className={cn('m-0 text-sm font-normal', classNames?.content)}>
        <MagicLinkInstructions email={email} localization={localization} />
      </Text>

      <EmailActionLink
        classNames={classNames}
        description={localization.OR_COPY_AND_PASTE_URL}
        url={url}>
        {appName
          ? localization.SIGN_IN_TO_APP_NAME.replace('{appName}', appName)
          : localization.SIGN_IN_TO_YOUR_ACCOUNT}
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
        {localization.IF_YOU_DIDNT_REQUEST_THIS_EMAIL}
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

MagicLinkEmail.localization = magicLinkEmailLocalization

MagicLinkEmail.PreviewProps = {
  url: 'https://example.com/auth/verify?token=example-token',
  email: 'm@example.com',
  appName: 'Better Auth',
  darkMode: true
} as MagicLinkEmailProps
