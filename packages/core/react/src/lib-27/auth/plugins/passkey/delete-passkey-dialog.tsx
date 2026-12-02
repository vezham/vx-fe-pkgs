import type { PasskeyAuthClient } from '@vezham/auth-ui-core/plugins/passkey'
import { passkeyPlugin } from '@vezham/auth-ui-core/plugins/passkey'
import { useAuth, useAuthPlugin } from '@vezham/auth-ui-react'
import { useDeletePasskey } from '@vezham/auth-ui-react/plugins/passkey'
import { Scanner as Fingerprint } from '@vezham/icons-react'

import { DeleteCredentialDialog } from '../../delete-credential-dialog'

export type ListedPasskey = {
  id: string
  name?: string | null
  createdAt: Date
}

export type DeletePasskeyDialogProps = {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  passkey: ListedPasskey
}

export const DeletePasskeyDialog = ({
  isOpen,
  onOpenChange,
  passkey
}: DeletePasskeyDialogProps) => {
  const { authClient, localization } = useAuth<PasskeyAuthClient>()
  const { localization: passkeyLocalization } = useAuthPlugin(passkeyPlugin)

  const passkeyName = passkey.name || passkeyLocalization.passkey

  const { mutate: deletePasskey, isPending: isDeleting } = useDeletePasskey(
    authClient,
    {
      onSuccess: () => onOpenChange(false)
    }
  )

  return (
    <DeleteCredentialDialog
      cancelLabel={localization.settings.cancel}
      credentialLabel={passkey.name || passkeyLocalization.passkey}
      credentialValue={passkeyName}
      icon={<Fingerprint size={16} />}
      onDelete={() => deletePasskey({ id: passkey.id })}
      title={passkeyLocalization.deletePasskeyTitle}
      warning={passkeyLocalization.deletePasskeyWarning}
      isOpen={isOpen}
      isPending={isDeleting}
      onOpenChange={onOpenChange}
    />
  )
}
