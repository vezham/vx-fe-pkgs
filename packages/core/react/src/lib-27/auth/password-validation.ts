import { validateStringLength } from '@vezham/auth-ui-core'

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
