import type { ReactNode } from 'react'

import type { useAuth } from '@vezham/auth-ui-react'
import { Card, type CardProps, cn } from '@vezham/react-v3'

import { EmailOnlyField, useEmailOnlyForm } from './email-only-form'
import { RememberPasswordFooter } from './remember-password-footer'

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
  const form = useEmailOnlyForm(onSubmit)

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
            <EmailOnlyField
              form={form}
              isDisabled={isPending}
              labels={localization.auth}
              variant={variant}
            />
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
      <RememberPasswordFooter
        href={signInHref}
        rememberPassword={localization.auth.rememberYourPassword}
        signIn={localization.auth.signIn}
      />
    </Card>
  )
}
