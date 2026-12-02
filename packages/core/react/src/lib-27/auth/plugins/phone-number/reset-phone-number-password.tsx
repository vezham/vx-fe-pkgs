import { useSelector } from '@tanstack/react-form'
import { useEffect, useState } from 'react'

import {
  isPasswordCompromisedError,
  validateStringLength
} from '@vezham/auth-ui-core'
import type { PhoneNumberAuthClient } from '@vezham/auth-ui-core/plugins/phone-number'
import { phoneNumberPlugin } from '@vezham/auth-ui-core/plugins/phone-number'
import { useAuth, useAuthPlugin } from '@vezham/auth-ui-react'
import { useResetPhoneNumberPassword } from '@vezham/auth-ui-react/plugins/phone-number'
import {
  Card,
  type CardProps,
  Input,
  Label,
  TextField,
  cn,
  toast,
  useIsHydrated
} from '@vezham/react-v3'

import {
  isAuthFormFieldInvalid,
  setAuthFormServerError,
  useAuthForm
} from '../../auth-form'
import { useSessionStorageValue } from '../../lib/use-session-storage-value'
import { NewPasswordField } from '../../new-password-field'
import { OtpField } from '../../otp-field'
import { validateAuthPassword } from '../../password-validation'
import { PHONE_NUMBER_RESET_STORAGE_KEY } from './forgot-phone-number-password'

export type ResetPhoneNumberPasswordProps = {
  className?: string
  variant?: CardProps['variant']
}

/** Reset a phone credential password with a verification code. */
const ResetPhoneNumberPasswordForm = ({
  className,
  variant
}: ResetPhoneNumberPasswordProps) => {
  const { authClient, basePaths, emailAndPassword, localization, navigate } =
    useAuth<PhoneNumberAuthClient>()
  const {
    localization: phoneLocalization,
    otpLength,
    viewPaths: phoneNumberViewPaths
  } = useAuthPlugin(phoneNumberPlugin)
  const initialPhoneNumber = useSessionStorageValue(
    PHONE_NUMBER_RESET_STORAGE_KEY
  )
  const hasStoredPhoneNumber = Boolean(initialPhoneNumber)
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  const { mutateAsync: resetPassword, isPending } = useResetPhoneNumberPassword(
    authClient,
    {
      onError: error => {
        // vx-bot/NOTE: The haveIBeenPwned plugin rejects on the password itself, so
        // vx-bot/NOTE: it belongs against the field rather than in a toast.
        if (isPasswordCompromisedError(error)) {
          setAuthFormServerError(
            form,
            { fields: { password: localization.auth.passwordCompromised } },
            localization.auth.passwordCompromised
          )
        }
        form.setFieldValue('code', '')
      },
      onSuccess: () => {
        sessionStorage.removeItem(PHONE_NUMBER_RESET_STORAGE_KEY)
        toast.success(localization.auth.passwordResetSuccess)
        navigate({
          to: `${basePaths.auth}/${phoneNumberViewPaths.auth.phoneNumber}`
        })
      }
    }
  )

  const validatePassword = (value: string) =>
    validateAuthPassword(value, emailAndPassword, localization.auth)

  const form = useAuthForm({
    defaultValues: {
      code: '',
      confirmPassword: '',
      password: '',
      phoneNumber: initialPhoneNumber
    },
    onSubmit: async ({ value }) => {
      await resetPassword({
        phoneNumber: value.phoneNumber,
        otp: value.code,
        newPassword: value.password
      })
    }
  })
  useEffect(() => {
    if (initialPhoneNumber)
      form.setFieldValue('phoneNumber', initialPhoneNumber)
  }, [form, initialPhoneNumber])
  const codeComplete = useSelector(
    form.store,
    state => state.values.code.length === otpLength
  )
  const phoneNumber = useSelector(form.store, state => state.values.phoneNumber)

  return (
    <Card
      className={cn('w-full max-w-sm gap-4 md:p-6', className)}
      variant={variant}>
      <Card.Header>
        <Card.Title className="mb-1 text-xl font-semibold">
          {phoneLocalization.resetPassword}
        </Card.Title>
        {hasStoredPhoneNumber && (
          <Card.Description>
            {phoneLocalization.codeSentTo.replace(
              '{{phoneNumber}}',
              phoneNumber
            )}
          </Card.Description>
        )}
      </Card.Header>
      <Card.Content className="gap-4">
        <form.AppForm>
          <form.AuthFormRoot className="flex flex-col gap-4">
            {!hasStoredPhoneNumber && (
              <form.AppField
                name="phoneNumber"
                validators={{
                  onChange: ({ value }) =>
                    validateStringLength(value, {
                      requiredMessage: localization.auth.fieldRequired
                    })
                }}>
                {field => (
                  <TextField
                    type="tel"
                    autoComplete="tel"
                    value={field.state.value}
                    name={field.name}
                    isDisabled={isPending}
                    isInvalid={isAuthFormFieldInvalid(field.state.meta)}
                    validationBehavior="aria"
                    onBlur={field.handleBlur}
                    onChange={field.handleChange}>
                    <Label>{phoneLocalization.phoneNumber}</Label>
                    <Input
                      inputMode="tel"
                      placeholder={phoneLocalization.phoneNumberPlaceholder}
                      variant={
                        variant === 'transparent' ? 'primary' : 'secondary'
                      }
                    />
                    <field.AuthFormFieldError />
                  </TextField>
                )}
              </form.AppField>
            )}
            <form.AppField
              name="code"
              validators={{
                onChange: ({ value }) =>
                  value.length === otpLength
                    ? undefined
                    : phoneLocalization.codeLengthMismatch.replace(
                        '{{length}}',
                        String(otpLength)
                      )
              }}>
              {field => (
                <OtpField
                  isDisabled={isPending}
                  label={phoneLocalization.phoneCode}
                  length={otpLength}
                  name="otp"
                  value={field.state.value}
                  variant={variant}
                  onChange={field.handleChange}
                />
              )}
            </form.AppField>
            <form.AppField
              name="password"
              validators={{ onChange: ({ value }) => validatePassword(value) }}>
              {field => (
                <NewPasswordField
                  field={field}
                  isDisabled={isPending}
                  isVisible={isPasswordVisible}
                  labels={localization.auth}
                  onVisibilityChange={() =>
                    setIsPasswordVisible(!isPasswordVisible)
                  }
                  variant={variant}
                />
              )}
            </form.AppField>
            {emailAndPassword?.confirmPassword && (
              <form.AppField
                name="confirmPassword"
                validators={{
                  onChangeListenTo: ['password'],
                  onChange: ({ value, fieldApi }) =>
                    validatePassword(value) ??
                    (value === fieldApi.form.getFieldValue('password')
                      ? undefined
                      : localization.auth.passwordsDoNotMatch)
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
                    <Label>{localization.auth.confirmPassword}</Label>
                    <Input
                      type="password"
                      placeholder={localization.auth.confirmPasswordPlaceholder}
                      variant={
                        variant === 'transparent' ? 'primary' : 'secondary'
                      }
                    />
                    <field.AuthFormFieldError />
                  </TextField>
                )}
              </form.AppField>
            )}
            <form.AuthFormServerError />
            <form.AuthFormSubmitButton
              isPending={isPending}
              className="w-full"
              isDisabled={!codeComplete || isPending}>
              {phoneLocalization.resetPassword}
            </form.AuthFormSubmitButton>
          </form.AuthFormRoot>
        </form.AppForm>
      </Card.Content>
    </Card>
  )
}

export const ResetPhoneNumberPassword = (
  props: ResetPhoneNumberPasswordProps
) => {
  const isHydrated = useIsHydrated()
  return isHydrated ? <ResetPhoneNumberPasswordForm {...props} /> : null
}
