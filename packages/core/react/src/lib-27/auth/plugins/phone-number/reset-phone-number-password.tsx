import { useSelector } from '@tanstack/react-form'
import { useEffect } from 'react'

import { validateStringLength } from '@vezham/auth-ui-core'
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

import { isAuthFormFieldInvalid } from '../../auth-form'
import { useSessionStorageValue } from '../../lib/use-session-storage-value'
import { OtpField } from '../../otp-field'
import {
  RecoveryPasswordFields,
  handleRecoveryPasswordError,
  useRecoveryPasswordForm
} from '../../recovery-password-fields'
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

  const { mutateAsync: resetPassword, isPending } = useResetPhoneNumberPassword(
    authClient,
    {
      onError: error =>
        handleRecoveryPasswordError(
          form,
          error,
          localization.auth.passwordCompromised
        ),
      onSuccess: () => {
        sessionStorage.removeItem(PHONE_NUMBER_RESET_STORAGE_KEY)
        toast.success(localization.auth.passwordResetSuccess)
        navigate({
          to: `${basePaths.auth}/${phoneNumberViewPaths.auth.phoneNumber}`
        })
      }
    }
  )

  const form = useRecoveryPasswordForm({
    phoneNumber: initialPhoneNumber,
    onSubmit: async value => {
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
            <RecoveryPasswordFields
              form={form}
              isPending={isPending}
              labels={localization.auth}
              limits={emailAndPassword}
              variant={variant}
            />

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
