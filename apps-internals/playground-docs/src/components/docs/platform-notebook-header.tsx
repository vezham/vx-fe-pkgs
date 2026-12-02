import { Link } from '@tanstack/react-router'
import type { ComponentPropsWithoutRef } from 'react'

import { VezhamLogo } from '@vezham/icons-react'
import { Notebook } from '@vezham/react/layouts/notebook'

import { i18n } from '@app/docs'
import { ControlCenter } from '@components/docs/control-center'
import type { PlatformSection } from '@components/docs/platform-sections'
import { SectionTabs } from '@components/docs/section-tabs'
import { UserControls } from '@components/docs/user-controls'
import { VersionSelector } from '@components/docs/version-selector'
import type { Locale } from '@generated/vx'

type Props = ComponentPropsWithoutRef<'header'> & {
  locale: Locale
  page: string
  platform: 'web' | 'native'
  selectedSection: PlatformSection
}

export const PlatformNotebookHeader = ({
  locale,
  page,
  platform,
  selectedSection,
  ...props
}: Props) => (
  <Notebook.Header
    {...props}
    brand={
      <Link
        to="/{-$lang}"
        params={{ lang: locale === i18n.defaultLanguage ? undefined : locale }}
        className="inline-flex items-center gap-2 font-semibold">
        <VezhamLogo size={20} />
        Developer
      </Link>
    }
    leading={<VersionSelector platform={platform} />}
    controls={<ControlCenter locale={locale} page={page} platform={platform} />}
    userControls={<UserControls />}>
    <SectionTabs
      locale={locale}
      platform={platform}
      selectedSection={selectedSection}
    />
  </Notebook.Header>
)
