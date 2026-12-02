import { useTheme } from '@vezham/docs-react/provider/base'
import {
  ConfiguredControlCenter,
  type ControlCenterConfig
} from '@vezham/react/control-center'

import { getLanguageDisplayName } from '../../provider/tanstack-docs/i18n'

export const DocsControlCenter = <Language extends string, Location>({
  config,
  getLanguageLocation,
  language,
  languages,
  router
}: {
  config: ControlCenterConfig
  getLanguageLocation: (language: Language) => Location
  language: Language
  languages: readonly Language[]
  router: {
    buildLocation: (location: NoInfer<Location>) => { href: string }
    navigate: (location: NoInfer<Location>) => unknown
  }
}) => {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <ConfiguredControlCenter
      appearance={{
        isDark: resolvedTheme === 'dark',
        setDark: dark => setTheme(dark ? 'dark' : 'light')
      }}
      context={{
        language: {
          value: language,
          options: languages.map(item => ({
            value: item,
            label: getLanguageDisplayName(item),
            href: router.buildLocation(getLanguageLocation(item)).href
          })),
          onChange: (value: string) => {
            const next = languages.find(item => item === value)
            if (next) void router.navigate(getLanguageLocation(next))
          }
        }
      }}
      config={config}
    />
  )
}
