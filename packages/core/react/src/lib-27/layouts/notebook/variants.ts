import { tv } from '@vezham/react-v3'

export const notebookPlatformIconVariants = tv({
  base: 'me-1 shrink-0',
  variants: {
    platform: { web: '', native: '' },
    selected: { true: '', false: '' }
  },
  compoundVariants: [
    { platform: 'web', selected: true, class: 'text-sky-400' },
    { platform: 'native', selected: true, class: 'text-indigo-500' }
  ]
})

export const notebookSectionTabVariants = tv({
  base: 'inline-flex h-full items-center border-b-2 text-sm font-medium transition-colors',
  variants: {
    selected: {
      true: 'border-primary text-primary',
      false: 'text-muted hover:text-foreground border-transparent'
    }
  },
  defaultVariants: { selected: false }
})
