import type { ReactNode } from 'react'

import { AlertDialog } from '@vezham/react-v3'

export const AuthAlertDialog = ({
  children,
  isOpen,
  onOpenChange
}: {
  children: ReactNode
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}) => (
  <AlertDialog.Backdrop isOpen={isOpen} onOpenChange={onOpenChange}>
    <AlertDialog.Container>
      <AlertDialog.Dialog>{children}</AlertDialog.Dialog>
    </AlertDialog.Container>
  </AlertDialog.Backdrop>
)
