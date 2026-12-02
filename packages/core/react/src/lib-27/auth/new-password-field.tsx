import type { ComponentType } from 'react'

import { Eye, EyeClosed as EyeSlash } from '@vezham/icons-react'
import {
  Button,
  type CardProps,
  InputGroup,
  Label,
  TextField
} from '@vezham/react-v3'

import { isAuthFormFieldInvalid } from './auth-form'
import { PasswordStrengthMeter } from './password-strength-meter'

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
      <InputGroup.Suffix className="px-0">
        <Button
          isIconOnly
          aria-label={isVisible ? labels.hidePassword : labels.showPassword}
          size="sm"
          variant="ghost"
          onPress={onVisibilityChange}
          isDisabled={isDisabled}>
          {isVisible ? <EyeSlash size={16} /> : <Eye size={16} />}
        </Button>
      </InputGroup.Suffix>
    </InputGroup>
    <field.AuthFormFieldError />
    <PasswordStrengthMeter password={field.state.value} />
  </TextField>
)
