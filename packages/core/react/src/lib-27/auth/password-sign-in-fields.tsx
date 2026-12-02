import { withPasskeyAutoFill } from '@vezham/auth-ui-core/plugins/passkey'
import type { useAuth } from '@vezham/auth-ui-react'
import type { CardProps } from '@vezham/react-v3'

import { useAuthForm } from './auth-form'
import { getAuthPasswordValidators } from './password-validation'

type PasswordSignInValues = {
  email: string
  password: string
  rememberMe: boolean
}

export const usePasswordSignInForm = (options: {
  defaultValues: PasswordSignInValues
  onSubmit: (props: { value: PasswordSignInValues }) => Promise<void>
}) => useAuthForm(options)

export const PasswordSignInFields = ({
  form,
  isDisabled,
  isVisible,
  labels,
  limits,
  onVisibilityChange,
  passkeyAutoFill,
  variant
}: {
  form: ReturnType<typeof usePasswordSignInForm>
  isDisabled: boolean
  isVisible: boolean
  labels: ReturnType<typeof useAuth>['localization']['auth']
  limits: ReturnType<typeof useAuth>['emailAndPassword']
  onVisibilityChange: () => void
  passkeyAutoFill: boolean
  variant?: CardProps['variant']
}) => (
  <>
    <form.AppField
      name="password"
      validators={getAuthPasswordValidators(limits, labels)}>
      {field => (
        <field.AuthFormPasswordField
          autoComplete={withPasskeyAutoFill(
            'current-password',
            passkeyAutoFill
          )}
          isDisabled={isDisabled}
          isVisible={isVisible}
          labels={labels}
          maxLength={limits?.maxPasswordLength}
          minLength={limits?.minPasswordLength}
          onVisibilityChange={onVisibilityChange}
          variant={variant}
        />
      )}
    </form.AppField>
    {limits?.rememberMe && (
      <form.AppField name="rememberMe">
        {field => (
          <field.AuthFormRememberMe
            isDisabled={isDisabled}
            label={labels.rememberMe}
            variant={variant}
          />
        )}
      </form.AppField>
    )}
  </>
)
