import type { PaginationState, RowData } from '@tanstack/react-table'

import type { OrganizationLocalization } from '@vezham/auth-ui-core/plugins/organization'
import { Button, Dropdown, Label } from '@vezham/react-v3'

import type { useOrganizationTable } from './organization-table'
import { ORGANIZATION_TABLE_PAGE_SIZE_OPTIONS } from './organization-table-state'

export const OrganizationTablePagination = <TData extends RowData>({
  disabled,
  localization,
  pagination,
  table
}: {
  disabled?: boolean
  localization: OrganizationLocalization
  pagination: PaginationState
  table: ReturnType<typeof useOrganizationTable<TData, null>>
}) => {
  const { pageIndex, pageSize } = pagination
  const rowCount = table.getRowCount()
  const visibleRowCount = table.getRowModel().rows.length
  const pageCount = table.getPageCount()
  const canNextPage = table.getCanNextPage()
  const canPreviousPage = table.getCanPreviousPage()
  if (!rowCount) return null
  const pageStart = pageIndex * pageSize
  const from = pageStart + 1
  const to = Math.min(pageStart + visibleRowCount, rowCount)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-muted text-sm tabular-nums">
        {localization.paginationRange
          .replace('{{from}}', String(from))
          .replace('{{to}}', String(to))
          .replace('{{total}}', String(rowCount))}
      </p>
      <div className="flex flex-wrap items-center justify-end gap-2">
        <Dropdown>
          <Button size="sm" variant="secondary" isDisabled={disabled}>
            {localization.rowsPerPage}: {pageSize}
          </Button>
          <Dropdown.Popover>
            <Dropdown.Menu
              selectionMode="single"
              selectedKeys={new Set([String(pageSize)])}
              onSelectionChange={keys => {
                const [key] = keys === 'all' ? [] : keys
                const value = Number(key)
                if (Number.isSafeInteger(value)) table.setPageSize(value)
              }}>
              {Array.from(
                new Set([...ORGANIZATION_TABLE_PAGE_SIZE_OPTIONS, pageSize])
              )
                .sort((left, right) => left - right)
                .map(option => (
                  <Dropdown.Item
                    id={String(option)}
                    key={option}
                    textValue={String(option)}>
                    <Label>{option}</Label>
                    <Dropdown.ItemIndicator />
                  </Dropdown.Item>
                ))}
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
        <span className="text-muted min-w-20 text-center text-sm tabular-nums">
          {localization.pageOf
            .replace('{{page}}', String(pageIndex + 1))
            .replace('{{pages}}', String(Math.max(pageCount, 1)))}
        </span>
        <Button
          size="sm"
          variant="secondary"
          isDisabled={disabled || !canPreviousPage}
          onPress={() => table.firstPage()}>
          {localization.firstPage}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          isDisabled={disabled || !canPreviousPage}
          onPress={() => table.previousPage()}>
          {localization.previousPage}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          isDisabled={disabled || !canNextPage}
          onPress={() => table.nextPage()}>
          {localization.nextPage}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          isDisabled={disabled || !canNextPage}
          onPress={() => table.lastPage()}>
          {localization.lastPage}
        </Button>
      </div>
    </div>
  )
}
