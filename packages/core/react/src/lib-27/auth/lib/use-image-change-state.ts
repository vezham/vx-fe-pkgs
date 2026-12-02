import { type ChangeEvent, useRef, useState } from 'react'

export const takeImageChangeFile = (
  event: ChangeEvent<HTMLInputElement>,
  allowed = true
) => {
  const file = event.target.files?.[0]
  if (!file || !allowed) return undefined
  event.target.value = ''
  return file
}

export const useImageChangeState = (isUpdating: boolean) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  return {
    fileInputRef,
    isPending: isUpdating || isUploading || isDeleting,
    setIsDeleting,
    setIsUploading
  }
}
