import { useState } from 'react'

import { isPasswordCompromisedError } from '@vezham/auth-ui-core'
import type { useAuth } from '@vezham/auth-ui-react'
import {
  type CardProps,
  Input,
  InputGroup,
  Label,
  TextField
} from '@vezham/react-v3'

import {
  isAuthFormFieldInvalid,
  setAuthFormServerError,
  useAuthForm
} from './auth-form'
import { NewPasswordField } from './new-password-field'
import { validateAuthPassword } from './password-validation'
import { PasswordVisibilityToggle } from './password-visibility-toggle'

type RecoveryValues = {
  code: string
  confirmPassword: string
  email: string
  password: string
  phoneNumber: string
}

export const useRecoveryPasswordForm = ({
  email = '',
  onSubmit,
  phoneNumber = ''
}: {
  email?: string
  onSubmit: (value: RecoveryValues) => Promise<void>
  phoneNumber?: string
}) =>
  useAuthForm({
    defaultValues: {
      code: '',
      confirmPassword: '',
      email,
      password: '',
      phoneNumber
    },
    onSubmit: ({ value }) => onSubmit(value)
  })

export const handleRecoveryPasswordError = (
  form: ReturnType<typeof useRecoveryPasswordForm>,
  error: unknown,
  compromisedMessage: string
) => {
  if (isPasswordCompromisedError(error)) {
    setAuthFormServerError(
      form,
      { fields: { password: compromisedMessage } },
      compromisedMessage
    )
  }
  form.setFieldValue('code', '')
}

export const RecoveryPasswordFields = ({
  confirmVisibleToggle,
  form,
  isPending,
  labels,
  limits,
  variant
}: {
  confirmVisibleToggle?: boolean
  form: ReturnType<typeof useRecoveryPasswordForm>
  isPending: boolean
  labels: ReturnType<typeof useAuth>['localization']['auth']
  limits: ReturnType<typeof useAuth>['emailAndPassword']
  variant?: CardProps['variant']
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false)
  const validatePassword = (value: string) =>
    validateAuthPassword(value, limits, labels)

  return (
    <>
      <form.AppField
        name="password"
        validators={{ onChange: ({ value }) => validatePassword(value) }}>
        {field => (
          <NewPasswordField
            field={field}
            isDisabled={isPending}
            isVisible={isPasswordVisible}
            labels={labels}
            onVisibilityChange={() => setIsPasswordVisible(!isPasswordVisible)}
            variant={variant}
          />
        )}
      </form.AppField>
      {limits?.confirmPassword && (
        <form.AppField
          name="confirmPassword"
          validators={{
            onChangeListenTo: ['password'],
            onChange: ({ value, fieldApi }) =>
              validatePassword(value) ??
              (value === fieldApi.form.getFieldValue('password')
                ? undefined
                : labels.passwordsDoNotMatch)
          }}>
          {field => (
            <TextField
              name={field.name}
              autoComplete="new-password"
              isDisabled={isPending}
              isInvalid={isAuthFormFieldInvalid(field.state.meta)}
              validationBehavior="aria"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={field.handleChange}>
              <Label>{labels.confirmPassword}</Label>
              {confirmVisibleToggle ? (
                <InputGroup
                  variant={variant === 'transparent' ? 'primary' : 'secondary'}>
                  <InputGroup.Input
                    placeholder={labels.confirmPasswordPlaceholder}
                    type={isConfirmPasswordVisible ? 'text' : 'password'}
                  />
                  <PasswordVisibilityToggle
                    isDisabled={isPending}
                    isVisible={isConfirmPasswordVisible}
                    labels={labels}
                    onVisibilityChange={() =>
                      setIsConfirmPasswordVisible(!isConfirmPasswordVisible)
                    }
                  />
                </InputGroup>
              ) : (
                <Input
                  type="password"
                  placeholder={labels.confirmPasswordPlaceholder}
                  variant={variant === 'transparent' ? 'primary' : 'secondary'}
                />
              )}
              <field.AuthFormFieldError />
            </TextField>
          )}
        </form.AppField>
      )}
    </>
  )
}
