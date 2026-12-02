import { useEffect, useMemo } from 'react'

import {
  fieldsWithModelValues,
  getAdditionalFieldDefaultValues,
  getAdditionalFieldSubmitValues
} from '@vezham/auth-ui-core'
import { useAuth, useSession, useUpdateUser } from '@vezham/auth-ui-react'
import { Card, type CardProps, Skeleton, cn, toast } from '@vezham/react-v3'

import {
  getAuthAdditionalFieldValidators,
  getAuthRequiredNameValidators,
  useAuthForm
} from '../../auth-form'
import { ChangeAvatar } from './change-avatar'

export type UserProfileProps = {
  className?: string
  variant?: CardProps['variant']
}

/**
 * Render a profile card that lets the authenticated user view and update their
 * display name, avatar, and any plugin- or user-supplied additional fields.
 */
export const UserProfile = ({
  className,
  variant,
  ...props
}: UserProfileProps & Omit<CardProps, 'children'>) => {
  const { additionalFields, authClient, avatar, localization, profile } =
    useAuth()
  const { data: session } = useSession(authClient)

  const { mutateAsync: updateUser, isPending } = useUpdateUser(authClient, {
    onSuccess: () => toast.success(localization.settings.profileUpdatedSuccess)
  })

  const profileFields = useMemo(
    () => additionalFields?.filter(field => field.profile !== false) ?? [],
    [additionalFields]
  )
  const hasProfileFields =
    profile.name || profileFields.some(field => field.inputType !== 'hidden')
  const form = useAuthForm({
    defaultValues: {
      additionalFields: getAdditionalFieldDefaultValues(profileFields),
      name: ''
    },
    onSubmit: async ({ value }) => {
      await updateUser({
        ...(profile.name && { name: value.name }),
        ...getAdditionalFieldSubmitValues(profileFields, value.additionalFields)
      })
    }
  })

  useEffect(() => {
    if (!session) return
    form.reset({
      additionalFields: getAdditionalFieldDefaultValues(
        fieldsWithModelValues(profileFields, session.user)
      ),
      name: session.user.name
    })
  }, [form, profileFields, session])

  if (!avatar.enabled && !hasProfileFields) return null

  return (
    <div>
      <h2 className={cn('mb-3 text-sm font-semibold')}>
        {localization.settings.userProfile}
      </h2>

      <Card className={cn('gap-4 p-4', className)} variant={variant} {...props}>
        <Card.Content>
          <form.AppForm>
            <form.AuthFormRoot className="flex flex-col gap-4">
              <ChangeAvatar />

              {profile.name && (
                <form.AppField
                  name="name"
                  validators={getAuthRequiredNameValidators(
                    localization.auth.fieldRequired
                  )}>
                  {field => (
                    <field.AuthFormProfileName
                      autoComplete="name"
                      isDisabled={isPending || !session}
                      isLoaded={Boolean(session)}
                      label={localization.auth.name}
                      placeholder={localization.auth.name}
                      variant={variant}
                    />
                  )}
                </form.AppField>
              )}

              {profileFields.map(configuredField => {
                if (!session) {
                  if (configuredField.inputType === 'hidden') {
                    return null
                  }

                  return (
                    <Skeleton
                      key={configuredField.name}
                      className="h-10 w-full rounded-xl md:h-9"
                    />
                  )
                }

                return (
                  <form.AppField
                    key={configuredField.name}
                    name={`additionalFields.${configuredField.name}`}
                    validators={getAuthAdditionalFieldValidators(
                      configuredField,
                      localization.auth.fieldRequired
                    )}>
                    {field => (
                      <field.AuthFormAdditionalField
                        field={configuredField}
                        isPending={isPending}
                        variant={variant}
                      />
                    )}
                  </form.AppField>
                )
              })}

              {hasProfileFields && (
                <form.AuthFormSubmitButton
                  isDisabled={!session}
                  size="sm"
                  className="mt-1 self-start">
                  {localization.settings.saveChanges}
                </form.AuthFormSubmitButton>
              )}
            </form.AuthFormRoot>
          </form.AppForm>
        </Card.Content>
      </Card>
    </div>
  )
}
