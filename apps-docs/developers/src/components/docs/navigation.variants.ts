import { tv } from '@vezham/react-v3'

export const versionSelectorVariants = tv({
  slots: {
    trigger:
      'text-muted flex items-center gap-1.5 py-1 text-start text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm',
    label: 'max-w-25 overflow-hidden text-ellipsis whitespace-nowrap',
    chevron: 'transition-transform'
  },
  variants: { open: { true: { chevron: 'rotate-180' } } },
  defaultVariants: { open: false }
})
