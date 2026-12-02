import {
  validateMatchingValue,
  validateStringLength
} from '@vezham/auth-ui-core'

export const validateAuthPassword = (
  value: string,
  limits:
    { minPasswordLength?: number; maxPasswordLength?: number } | undefined,
  localization: { fieldRequired: string; tooLong: string; tooShort: string }
) =>
  validateStringLength(value, {
    maxLength: limits?.maxPasswordLength,
    maxLengthMessage: localization.tooLong.replace(
      '{{max}}',
      String(limits?.maxPasswordLength)
    ),
    minLength: limits?.minPasswordLength,
    minLengthMessage: localization.tooShort.replace(
      '{{min}}',
      String(limits?.minPasswordLength)
    ),
    requiredMessage: localization.fieldRequired
  })

export const getAuthPasswordValidators = (
  limits: Parameters<typeof validateAuthPassword>[1],
  localization: Parameters<typeof validateAuthPassword>[2]
) => ({
  onChange: ({ value }: { value: string }) =>
    validateAuthPassword(value, limits, localization)
})

export const getAuthConfirmPasswordValidators = (
  limits: Parameters<typeof validateAuthPassword>[1],
  localization: Parameters<typeof validateAuthPassword>[2] & {
    passwordsDoNotMatch: string
  }
) => ({
  onChangeListenTo: ['password' as const],
  onChange: ({
    fieldApi,
    value
  }: {
    fieldApi: { form: { getFieldValue: (name: 'password') => string } }
    value: string
  }) =>
    validateAuthPassword(value, limits, localization) ??
    validateMatchingValue(
      value,
      fieldApi.form.getFieldValue('password'),
      localization.passwordsDoNotMatch
    )
})
