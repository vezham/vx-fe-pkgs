import type { AuthView } from '@vezham/auth-ui-core'

import { FieldSeparator } from './field-separator'
import { ProviderButtons, type SocialLayout } from './provider-buttons'

export const AuthSocialOptions = ({
  isVisible,
  position,
  separatorLabel,
  showProviders,
  showSeparator,
  socialLayout,
  view
}: {
  isVisible: boolean
  position: 'top' | 'bottom'
  separatorLabel: string
  showProviders: boolean
  showSeparator: boolean
  socialLayout?: SocialLayout
  view: AuthView
}) => {
  if (!isVisible) return null
  const providers = showProviders ? (
    <ProviderButtons socialLayout={socialLayout} view={view} />
  ) : null
  const separator = showSeparator ? (
    <FieldSeparator>{separatorLabel}</FieldSeparator>
  ) : null
  return position === 'top' ? (
    <>
      {providers}
      {separator}
    </>
  ) : (
    <>
      {separator}
      {providers}
    </>
  )
}
