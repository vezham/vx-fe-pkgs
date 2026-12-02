import type { ReactNode } from 'react'

import { AlertDialog } from '@vezham/react-v3'

export const AuthDialogHeader = ({
  icon,
  title
}: {
  icon: ReactNode
  title: ReactNode
}) => (
  <>
    <AlertDialog.CloseTrigger />
    <AlertDialog.Header>
      <AlertDialog.Icon status="default">{icon}</AlertDialog.Icon>
      <AlertDialog.Heading>{title}</AlertDialog.Heading>
    </AlertDialog.Header>
  </>
)
