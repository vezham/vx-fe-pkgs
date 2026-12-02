import { useRouter } from '@tanstack/react-router'

import { DocsControlCenter } from '@vezham/start/layouts/docs'

import { i18n } from '@app/docs'
import { controlCenter } from '@generated/navigation'
import type { Locale } from '@generated/vx'

type Props = { locale: Locale; page: string; platform: 'web' | 'native' }

export const ControlCenter = ({ locale, page, platform }: Props) => {
  const router = useRouter()
  const languageLocation = (language: Locale) => ({
    to: '/{-$lang}/ui-notebook-platform/$platform/$' as const,
    params: {
      lang: language === i18n.defaultLanguage ? undefined : language,
      platform,
      _splat: page
    }
  })
  return (
    <DocsControlCenter
      config={controlCenter}
      language={locale}
      languages={i18n.languages}
      getLanguageHref={language =>
        router.buildLocation(languageLocation(language)).href
      }
      onLanguageChange={language =>
        void router.navigate(languageLocation(language))
      }
    />
  )
}
