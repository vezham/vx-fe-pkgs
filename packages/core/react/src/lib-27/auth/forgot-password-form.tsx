import type { ReactNode } from 'react'

import { validateEmailAddress } from '@vezham/auth-ui-core'
import type { useAuth } from '@vezham/auth-ui-react'
import { Card, type CardProps, Description, Link, cn } from '@vezham/react-v3'

import { useAuthForm } from './auth-form'

export const ForgotPasswordForm = ({
  captcha,
  className,
  isPending,
  localization,
  onSubmit,
  serverErrorBeforeSubmit,
  signInHref,
  submitLabel,
  variant
}: {
  captcha?: ReactNode
  className?: string
  isPending: boolean
  localization: ReturnType<typeof useAuth>['localization']
  onSubmit: (email: string) => Promise<unknown>
  serverErrorBeforeSubmit?: boolean
  signInHref: string
  submitLabel: string
  variant?: CardProps['variant']
}) => {
  const form = useAuthForm({
    defaultValues: { email: '' },
    onSubmit: async ({ value }) => onSubmit(value.email)
  })

  return (
    <Card
      className={cn('w-full max-w-sm gap-4 md:p-6', className)}
      variant={variant}>
      <Card.Header>
        <Card.Title className="mb-1 text-xl font-semibold">
          {localization.auth.forgotPassword}
        </Card.Title>
      </Card.Header>
      <Card.Content className="gap-4">
        <form.AppForm>
          <form.AuthFormRoot
            className="flex flex-col gap-4"
            serverErrorMessage={localization.errors.generic}>
            <form.AppField
              name="email"
              validators={{
                onChange: ({ value }) =>
                  validateEmailAddress(value, {
                    invalidMessage: localization.auth.invalidEmail,
                    requiredMessage: localization.auth.fieldRequired
                  })
              }}>
              {field => (
                <field.AuthFormTextField
                  type="email"
                  autoComplete="email"
                  isDisabled={isPending}
                  label={localization.auth.email}
                  inputProps={{
                    placeholder: localization.auth.emailPlaceholder,
                    required: true,
                    variant: variant === 'transparent' ? 'primary' : 'secondary'
                  }}
                />
              )}
            </form.AppField>
            {serverErrorBeforeSubmit && <form.AuthFormServerError />}
            {captcha && <div className="flex justify-center">{captcha}</div>}
            <form.AuthFormSubmitButton
              isPending={isPending}
              className="w-full"
              isDisabled={isPending}>
              {submitLabel}
            </form.AuthFormSubmitButton>
            {!serverErrorBeforeSubmit && <form.AuthFormServerError />}
          </form.AuthFormRoot>
        </form.AppForm>
      </Card.Content>
      <Card.Footer className="flex-col gap-3">
        <Description className="text-sm">
          {localization.auth.rememberYourPassword}{' '}
          <Link
            href={signInHref}
            className="text-accent decoration-accent-hover no-underline hover:underline">
            {localization.auth.signIn}
          </Link>
        </Description>
      </Card.Footer>
    </Card>
  )
}
