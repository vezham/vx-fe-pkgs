import { InstallTabs } from '@vezham/react/components/install-tabs'
import type { InstallTabsProps } from '@vezham/react/components/install-tabs'

export const Development = (
  props: Partial<Pick<InstallTabsProps, 'dev' | 'showIcons'>>
) => (
  <div className="w-full min-w-0">
    <InstallTabs
      packages={['typescript', 'vitest']}
      dev
      defaultManager="pnpm"
      showIcons={false}
      {...props}
    />
  </div>
)
