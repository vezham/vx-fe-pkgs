import type { ComponentType } from 'react'

import { type CardProps, InputGroup, Label, TextField } from '@vezham/react-v3'

import { isAuthFormFieldInvalid } from './auth-form'
import { PasswordStrengthMeter } from './password-strength-meter'
import { PasswordVisibilityToggle } from './password-visibility-toggle'

export type AuthPasswordField<Value> = {
  AuthFormFieldError: ComponentType
  handleBlur: () => void
  handleChange: (value: Value) => void
  name: string
  state: {
    meta: { isTouched: boolean; isValid: boolean }
    value: Value
  }
}

export const NewPasswordField = ({
  field,
  isDisabled,
  isVisible,
  labels,
  onVisibilityChange,
  variant
}: {
  field: AuthPasswordField<string>
  isDisabled: boolean
  isVisible: boolean
  labels: {
    hidePassword: string
    newPassword: string
    newPasswordPlaceholder: string
    showPassword: string
  }
  onVisibilityChange: () => void
  variant: CardProps['variant']
}) => (
  <TextField
    name={field.name}
    autoComplete="new-password"
    value={field.state.value}
    onBlur={field.handleBlur}
    onChange={field.handleChange}
    isInvalid={isAuthFormFieldInvalid(field.state.meta)}
    isDisabled={isDisabled}
    validationBehavior="aria">
    <Label>{labels.newPassword}</Label>
    <InputGroup variant={variant === 'transparent' ? 'primary' : 'secondary'}>
      <InputGroup.Input
        placeholder={labels.newPasswordPlaceholder}
        type={isVisible ? 'text' : 'password'}
      />
      <PasswordVisibilityToggle
        isDisabled={isDisabled}
        isVisible={isVisible}
        labels={labels}
        onVisibilityChange={onVisibilityChange}
      />
    </InputGroup>
    <field.AuthFormFieldError />
    <PasswordStrengthMeter password={field.state.value} />
  </TextField>
)
