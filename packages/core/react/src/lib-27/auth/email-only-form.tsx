import type { CardProps } from '@vezham/react-v3'

import { getAuthEmailValidators, useAuthForm } from './auth-form'

export const useEmailOnlyForm = (
  onSubmit: (email: string) => Promise<unknown>,
  initialEmail = ''
) =>
  useAuthForm({
    defaultValues: { email: initialEmail },
    onSubmit: ({ value }) => onSubmit(value.email)
  })

export const EmailOnlyField = ({
  form,
  isDisabled,
  labels,
  variant
}: {
  form: ReturnType<typeof useEmailOnlyForm>
  isDisabled: boolean
  labels: {
    email: string
    emailPlaceholder: string
    fieldRequired: string
    invalidEmail: string
  }
  variant?: CardProps['variant']
}) => (
  <form.AppField name="email" validators={getAuthEmailValidators(labels)}>
    {field => (
      <field.AuthFormEmailField
        isDisabled={isDisabled}
        labels={labels}
        variant={variant}
      />
    )}
  </form.AppField>
)
