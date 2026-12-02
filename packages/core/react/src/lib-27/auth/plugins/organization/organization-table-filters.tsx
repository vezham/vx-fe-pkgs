import type { RowData } from '@tanstack/react-table'

import type { OrganizationLocalization } from '@vezham/auth-ui-core/plugins/organization'
import { Filter as Funnel } from '@vezham/icons-react'
import { Button, Dropdown, Label, SearchField } from '@vezham/react-v3'

import type { useOrganizationTable } from './organization-table'

export const OrganizationTableFilters = <TData extends RowData>({
  counts,
  disabled,
  localization,
  roles,
  search,
  selectedRole,
  showSearch = true,
  table
}: {
  counts?: (role: string) => number
  disabled: boolean
  localization: OrganizationLocalization
  roles: Record<string, string>
  search: string
  selectedRole: string
  showSearch?: boolean
  table: ReturnType<typeof useOrganizationTable<TData, null>>
}) => (
  <>
    {showSearch && (
      <SearchField
        className="min-w-0"
        aria-label={localization.search}
        value={search}
        onChange={table.setGlobalFilter}
        isDisabled={disabled}>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input
            placeholder={localization.search}
            className="sm:w-[200px]"
          />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
    )}
    <Dropdown>
      <Button size="sm" variant="secondary" isDisabled={disabled}>
        <Funnel size={16} />
        {localization.role}
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu
          selectionMode="single"
          selectedKeys={new Set([selectedRole])}
          onSelectionChange={keys => {
            const [selectedKey] = keys
            const key =
              selectedKey === undefined ? undefined : String(selectedKey)
            table
              .getColumn('role')
              ?.setFilterValue(!key || key === 'all' ? undefined : key)
          }}>
          <Dropdown.Item id="all" textValue={localization.all}>
            <Label>{localization.all}</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
          {Object.entries(roles).map(([role, label]) => (
            <Dropdown.Item key={role} id={role} textValue={label}>
              <Label>
                {label}
                {counts ? ` (${counts(role)})` : ''}
              </Label>
              <Dropdown.ItemIndicator />
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </>
)
