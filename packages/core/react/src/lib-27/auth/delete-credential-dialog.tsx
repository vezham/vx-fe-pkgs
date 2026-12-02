import type { ReactNode } from 'react'

import {
  AlertDialog,
  Button,
  Input,
  Label,
  Spinner,
  TextField
} from '@vezham/react-v3'

export const DeleteCredentialDialog = ({
  cancelLabel,
  credentialLabel,
  credentialValue,
  icon,
  isOpen,
  isPending,
  monospace,
  onDelete,
  onOpenChange,
  title,
  warning
}: {
  cancelLabel: string
  credentialLabel: string
  credentialValue: string
  icon: ReactNode
  isOpen: boolean
  isPending: boolean
  monospace?: boolean
  onDelete: () => void
  onOpenChange: (open: boolean) => void
  title: string
  warning: string
}) => (
  <AlertDialog.Backdrop isOpen={isOpen} onOpenChange={onOpenChange}>
    <AlertDialog.Container>
      <AlertDialog.Dialog>
        <AlertDialog.CloseTrigger />
        <AlertDialog.Header>
          <AlertDialog.Icon status="danger">{icon}</AlertDialog.Icon>
          <AlertDialog.Heading>{title}</AlertDialog.Heading>
        </AlertDialog.Header>
        <AlertDialog.Body className="flex flex-col gap-4 overflow-visible">
          <p className="text-muted text-sm">{warning}</p>
          <TextField
            value={credentialValue}
            className={monospace ? 'font-mono text-xs' : undefined}
            variant="secondary">
            <Label>{credentialLabel}</Label>
            <Input
              readOnly
              className={monospace ? 'font-mono text-xs' : undefined}
            />
          </TextField>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <Button slot="close" variant="tertiary" isDisabled={isPending}>
            {cancelLabel}
          </Button>
          <Button variant="danger" onPress={onDelete} isPending={isPending}>
            {isPending && <Spinner color="current" size="sm" />}
            {title}
          </Button>
        </AlertDialog.Footer>
      </AlertDialog.Dialog>
    </AlertDialog.Container>
  </AlertDialog.Backdrop>
)
