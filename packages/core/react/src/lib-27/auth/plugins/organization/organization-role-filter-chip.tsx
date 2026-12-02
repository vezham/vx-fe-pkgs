import type { OrganizationLocalization } from '@vezham/auth-ui-core/plugins/organization'
import { Close as Xmark } from '@vezham/icons-react'
import { Chip } from '@vezham/react-v3'

export const OrganizationRoleFilterChip = ({
  localization,
  onClear,
  role,
  roles
}: {
  localization: OrganizationLocalization
  onClear: () => void
  role: string
  roles: Record<string, string>
}) =>
  role === 'all' ? null : (
    <Chip size="sm" variant="secondary" className="w-fit">
      <Chip.Label>
        {localization.role}:{' '}
        <span className="capitalize">{roles[role] ?? role}</span>
      </Chip.Label>
      <button
        type="button"
        aria-label={localization.clear}
        className="text-muted hover:text-foreground inline-flex cursor-pointer items-center"
        onClick={onClear}>
        <Xmark size={16} className="size-3" />
      </button>
    </Chip>
  )
