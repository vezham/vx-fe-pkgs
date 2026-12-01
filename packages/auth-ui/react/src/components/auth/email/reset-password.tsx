import type { ReactNode } from 'react'
import { Button, Heading, Hr, Link, Section, Text } from 'react-email'

import { cn } from '@vezham/styles-v3'

import { EmailLogo } from './email-logo'
import { EmailPoweredBy } from './email-powered-by'
import { EmailShell } from './email-shell'
import { type EmailClassNames, type EmailColors } from './email-styles'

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
export interface ResetPasswordEmailProps {
  /** Password reset URL that users must click to reset their password */
  url: string
  /** Email address of the user requesting password reset */
  email?: string
  /** Name of the application sending the email */
  appName?: string
  /** Number of minutes until the reset link expires */
  expirationMinutes?: number
  /** Logo URL(s) - a single string or light/dark variants. If omitted, no logo is shown. */
  logoURL?: string | { light: string; dark: string }
  /** Custom CSS class names for styling specific parts of the email */
  classNames?: EmailClassNames
  /** Custom color scheme for light and dark modes */
  colors?: EmailColors
  /** Whether to show the "Powered by better-auth" footer */
  poweredBy?: boolean
  /** Whether to enable dark mode support */
  darkMode?: boolean
  /** Additional React nodes to inject into the email head */
  head?: ReactNode
  /**
   * Localization overrides for customizing email text
   * @remarks `ResetPasswordEmailLocalization`
   */
  localization?: Partial<ResetPasswordEmailLocalization>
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
export const ResetPasswordEmail = ({
  url,
  email,
  appName,
  expirationMinutes = 60,
  logoURL,
  colors,
  classNames,
  darkMode = true,
  poweredBy,
  head,
  ...props
}: ResetPasswordEmailProps) => {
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
        {(() => {
          const textWithAppName =
            localization.WE_RECEIVED_REQUEST_TO_RESET_PASSWORD.replace(
              '{appName}',
              appName || ''
            )
              .replaceAll(/\s{2}/g, ' ')
              .replace(' .', '.')

          const [beforeEmail, afterEmail] = textWithAppName.split('{email}')

          return email ? (
            <>
              {beforeEmail}

              <Link
                href={`mailto:${email}`}
                className="text-primary font-medium">
                {email}
              </Link>

              {afterEmail}
            </>
          ) : (
            textWithAppName
              .replace('{email}', '')
              .replaceAll(/\s{2}/g, ' ')
              .replace(' .', '.')
          )
        })()}
      </Text>

      <Section className="my-6">
        <Button
          href={url}
          className={cn(
            'bg-primary text-primary-foreground inline-block rounded-none px-6 py-2.5 text-sm font-medium whitespace-nowrap no-underline',
            classNames?.button
          )}>
          {localization.RESET_PASSWORD}
        </Button>
      </Section>

      <Text
        className={cn(
          'text-muted-foreground m-0 mb-3 text-xs',
          classNames?.description
        )}>
        {localization.OR_COPY_AND_PASTE_URL}
      </Text>

      <Link
        className={cn('text-primary text-xs break-all', classNames?.link)}
        href={url}>
        {url}
      </Link>

      <Hr
        className={cn(
          'border-border my-6 w-full border border-solid',
          classNames?.separator
        )}
      />

      {expirationMinutes || appName ? (
        <Text
          className={cn(
            'text-muted-foreground m-0 mb-3 text-xs',
            classNames?.description
          )}>
          {expirationMinutes
            ? localization.THIS_LINK_EXPIRES_IN_MINUTES.replace(
                '{expirationMinutes}',
                expirationMinutes.toString()
              )
            : null}

          {appName && (
            <>
              {expirationMinutes ? ' ' : ''}
              {localization.EMAIL_SENT_BY.replace('{appName}', appName)}
            </>
          )}
        </Text>
      ) : null}

      <Text
        className={cn(
          'text-muted-foreground m-0 text-xs',
          classNames?.description
        )}>
        {localization.IF_YOU_DIDNT_REQUEST_PASSWORD_RESET}
      </Text>

      {poweredBy && (
        <EmailPoweredBy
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
