import { useTheme } from '@vezham/docs-react/provider/base'
import {
  ConfiguredControlCenter,
  type ControlCenterConfig
} from '@vezham/react/control-center'

import { getLanguageDisplayName } from '../../provider/tanstack-docs/i18n'

export const DocsControlCenter = <Language extends string>({
  config,
  getLanguageHref,
  language,
  languages,
  onLanguageChange
}: {
  config: ControlCenterConfig
  getLanguageHref: (language: Language) => string
  language: Language
  languages: readonly Language[]
  onLanguageChange: (language: Language) => void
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
            href: getLanguageHref(item)
          })),
          onChange: (value: string) => {
            const next = languages.find(item => item === value)
            if (next) onLanguageChange(next)
          }
        }
      }}
      config={config}
    />
  )
}
