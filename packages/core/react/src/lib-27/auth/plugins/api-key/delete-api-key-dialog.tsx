import type {
  ApiKeyAuthClient,
  ListedApiKey
} from '@vezham/auth-ui-core/plugins/api-key'
import { apiKeyPlugin } from '@vezham/auth-ui-core/plugins/api-key'
import { useAuth, useAuthPlugin } from '@vezham/auth-ui-react'
import { useDeleteApiKey } from '@vezham/auth-ui-react/plugins/api-key'
import { Key } from '@vezham/icons-react'

import { DeleteCredentialDialog } from '../../delete-credential-dialog'

export type DeleteApiKeyDialogProps = {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  apiKey: ListedApiKey
  /** Scope the delete payload to an organization (sets `configId`). */
  organizationId?: string
}

export const DeleteApiKeyDialog = ({
  isOpen,
  onOpenChange,
  apiKey,
  organizationId
}: DeleteApiKeyDialogProps) => {
  const { authClient, localization } = useAuth<ApiKeyAuthClient>()
  const { localization: apiKeyLocalization } = useAuthPlugin(apiKeyPlugin)
  const preview = `${apiKey.start}${'*'.repeat(16)}`
  const { mutate: deleteApiKey, isPending: isDeleting } = useDeleteApiKey(
    authClient,
    {
      onSuccess: () => onOpenChange(false)
    }
  )

  return (
    <DeleteCredentialDialog
      cancelLabel={localization.settings.cancel}
      credentialLabel={apiKey.name || apiKeyLocalization.apiKey}
      credentialValue={preview}
      icon={<Key size={16} />}
      monospace
      onDelete={() =>
        deleteApiKey({
          keyId: apiKey.id,
          ...(organizationId ? { configId: 'organization' } : {})
        })
      }
      title={apiKeyLocalization.deleteApiKey}
      warning={apiKeyLocalization.deleteApiKeyWarning}
      isOpen={isOpen}
      isPending={isDeleting}
      onOpenChange={onOpenChange}
    />
  )
}
