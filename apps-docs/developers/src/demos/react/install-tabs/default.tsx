import { InstallTabs } from '@vezham/react/components/install-tabs'
import type { InstallTabsProps } from '@vezham/react/components/install-tabs'

export const Default = (props: Partial<InstallTabsProps>) => {
  return (
    <div className="w-full min-w-0">
      <InstallTabs {...props} packages="@vezham/react" />
    </div>
  )
}
