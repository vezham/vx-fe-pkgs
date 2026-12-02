import { type Column, type RowData, Subscribe } from '@tanstack/react-table'
import type { ComponentProps, ReactNode } from 'react'

import { AltArrowUp as ChevronUp } from '@vezham/icons-react'
import { Button, Table, cn } from '@vezham/react-v3'

import type {
  organizationTableFeatures,
  useOrganizationTable
} from './organization-table'

export const OrganizationSortableTableHeader = <TData extends RowData>({
  children,
  column,
  interactive = true,
  nativeSortDirection
}: {
  children: ReactNode
  column?: Column<typeof organizationTableFeatures, TData>
  interactive?: boolean
  nativeSortDirection?: ComponentProps<
    typeof Table.SortableColumnHeader
  >['sortDirection']
}) => {
  const onPress = column?.getToggleSortingHandler()

  if (!column || !onPress) return children

  return (
    <Subscribe
      source={column.table.atoms.sorting}
      selector={() => [column.getIsSorted(), column.getSortIndex()] as const}>
      {([sortDirection, sortIndex]) => {
        const content = (
          <>
            {children}
            {sortDirection && nativeSortDirection === undefined ? (
              <ChevronUp
                size={16}
                className={cn(
                  'size-3 transition-transform duration-100 ease-out',
                  sortDirection === 'desc' && 'rotate-180'
                )}
              />
            ) : null}
            {sortDirection ? (
              <span className="text-muted text-[10px] tabular-nums">
                {sortIndex + 1}
              </span>
            ) : null}
          </>
        )

        if (!interactive) {
          return (
            <Table.SortableColumnHeader sortDirection={nativeSortDirection}>
              <span className="flex items-center gap-1">{content}</span>
            </Table.SortableColumnHeader>
          )
        }

        return (
          <Button
            className="h-auto min-w-0 justify-start gap-1 p-0 font-medium"
            onPress={event => onPress(event)}
            size="sm"
            variant="tertiary">
            {content}
          </Button>
        )
      }}
    </Subscribe>
  )
}

/** Creates a role column element for the shared organization tables. */
export const createOrganizationRoleColumn = <TData extends RowData>(
  table: ReturnType<typeof useOrganizationTable<TData, null>>,
  label: string
) => (
  <Table.Column key="role" allowsSorting id="role">
    {({ sortDirection }) => (
      <OrganizationSortableTableHeader
        column={table.getColumn('role')}
        interactive={false}
        nativeSortDirection={sortDirection}>
        {label}
      </OrganizationSortableTableHeader>
    )}
  </Table.Column>
)
