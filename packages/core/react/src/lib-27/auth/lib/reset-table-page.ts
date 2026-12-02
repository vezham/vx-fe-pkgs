import type { PaginationState } from '@tanstack/react-table'

export const resetTablePage = (current: PaginationState): PaginationState =>
  current.pageIndex === 0 ? current : { ...current, pageIndex: 0 }
