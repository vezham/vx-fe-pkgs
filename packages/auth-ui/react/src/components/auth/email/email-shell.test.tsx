import { renderToReadableStream } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { ChangeEmailConfirmationEmail } from './change-email-confirmation'
import { DeleteAccountVerificationEmail } from './delete-account-verification'
import { EmailChangedEmail } from './email-changed'
import { EmailVerificationEmail } from './email-verification'
import { MagicLinkEmail } from './magic-link'
import { NewDeviceEmail } from './new-device'
import { OrganizationInvitationEmail } from './organization-invitation'
import { OtpEmail } from './otp-email'
import { PasswordChangedEmail } from './password-changed'
import { ResetPasswordEmail } from './reset-password'

describe('email template shell', () => {
  it.each([
    [
      'change email confirmation',
      <ChangeEmailConfirmationEmail
        {...ChangeEmailConfirmationEmail.PreviewProps}
      />
    ],
    [
      'delete account verification',
      <DeleteAccountVerificationEmail
        {...DeleteAccountVerificationEmail.PreviewProps}
      />
    ],
    [
      'email changed',
      <EmailChangedEmail {...EmailChangedEmail.PreviewProps} />
    ],
    [
      'email verification',
      <EmailVerificationEmail {...EmailVerificationEmail.PreviewProps} />
    ],
    ['magic link', <MagicLinkEmail {...MagicLinkEmail.PreviewProps} />],
    ['new device', <NewDeviceEmail {...NewDeviceEmail.PreviewProps} />],
    [
      'organization invitation',
      <OrganizationInvitationEmail
        {...OrganizationInvitationEmail.PreviewProps}
      />
    ],
    ['OTP', <OtpEmail {...OtpEmail.PreviewProps} />],
    [
      'password changed',
      <PasswordChangedEmail {...PasswordChangedEmail.PreviewProps} />
    ],
    [
      'reset password',
      <ResetPasswordEmail {...ResetPasswordEmail.PreviewProps} />
    ]
  ])(
    'renders the %s template with shared metadata and content',
    async (_, template) => {
      const html = await new Response(
        await renderToReadableStream(template)
      ).text()
      expect(html).toContain('name="color-scheme"')
      expect(html).toContain('name="supported-color-schemes"')
      expect(html).toContain('bg-card')
      expect(html).toContain('Better Auth')
    }
  )

  it('preserves customized powered-by text and link styling', async () => {
    const template = (
      <EmailChangedEmail
        poweredBy
        localization={{
          POWERED_BY_BETTER_AUTH: 'Made with {betterAuth} today'
        }}
        classNames={{ link: 'custom-link' }}
      />
    )
    const html = await new Response(
      await renderToReadableStream(template)
    ).text()
    expect(html).toContain('Made with')
    expect(html).toContain('https://better-auth.com')
    expect(html).toContain('custom-link')
    expect(html).toContain('today')
  })

  it.each([
    [
      'reset password',
      <ResetPasswordEmail url="https://example.com/reset" poweredBy />,
      true
    ],
    [
      'email verification',
      <EmailVerificationEmail url="https://example.com/verify" poweredBy />,
      false
    ],
    [
      'magic link',
      <MagicLinkEmail url="https://example.com/link" poweredBy />,
      true
    ],
    ['OTP', <OtpEmail verificationCode="123456" poweredBy />, false],
    [
      'change email',
      <ChangeEmailConfirmationEmail
        url="https://example.com/change"
        poweredBy
      />,
      true
    ],
    [
      'delete account',
      <DeleteAccountVerificationEmail
        url="https://example.com/delete"
        poweredBy
      />,
      true
    ],
    ['email changed', <EmailChangedEmail poweredBy />, false],
    ['password changed', <PasswordChangedEmail poweredBy />, false],
    ['new device', <NewDeviceEmail poweredBy />, false],
    [
      'organization invitation',
      <OrganizationInvitationEmail
        url="https://example.com/invite"
        poweredBy
      />,
      true
    ]
  ])(
    'preserves the upstream powered-by margins for %s',
    async (_, template, resetMargins) => {
      const html = await new Response(
        await renderToReadableStream(template)
      ).text()
      const footer = html.match(
        /<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?better-auth\.com[\s\S]*?<\/p>/
      )?.[0]
      expect(footer).toBeDefined()
      if (resetMargins) {
        expect(footer).toContain('margin-left:0')
        expect(footer).toContain('margin-right:0')
      } else {
        expect(footer).not.toContain('margin-left:0')
        expect(footer).not.toContain('margin-right:0')
      }
    }
  )

  it('renders customized expiration and sender text only when present', async () => {
    const template = (
      <ResetPasswordEmail
        url="https://example.com/reset"
        appName="Example"
        expirationMinutes={15}
        localization={{
          THIS_LINK_EXPIRES_IN_MINUTES:
            'Expires after {expirationMinutes} minutes.',
          EMAIL_SENT_BY: 'Sent by {appName}.'
        }}
      />
    )
    const html = await new Response(
      await renderToReadableStream(template)
    ).text()
    expect(html).toContain('Expires after 15 minutes.')
    expect(html).toContain('Sent by Example.')
  })

  it('formats address placeholders with and without an email', async () => {
    const withEmail = await new Response(
      await renderToReadableStream(
        <EmailVerificationEmail
          url="https://example.com/verify"
          email="person@example.com"
          appName="Example"
        />
      )
    ).text()
    expect(withEmail).toContain('mailto:person@example.com')

    const withoutEmail = await new Response(
      await renderToReadableStream(
        <ResetPasswordEmail url="https://example.com/reset" />
      )
    ).text()
    expect(withoutEmail).not.toContain('{email}')
    expect(withoutEmail).not.toContain('{appName}')
  })
})
