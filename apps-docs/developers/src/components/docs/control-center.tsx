import { useParams, useRouter, useRouterState } from '@tanstack/react-router'

import { DocsControlCenter } from '@vezham/start/layouts/docs'
import {
  localizedUrl,
  normalizeDocsRoutePath
} from '@vezham/start/runtime/docs'

import { i18n } from '@app/docs'
import { controlCenter } from '@generated/navigation'

export const ControlCenter = () => {
  const { lang } = useParams({ strict: false })
  const pathname = useRouterState({ select: state => state.location.pathname })
  const locale =
    i18n.languages.find(language => language === lang) ?? i18n.defaultLanguage
  const path = normalizeDocsRoutePath({
    docsRoute: '',
    languages: i18n.languages,
    routePath: pathname
  })
  const router = useRouter()
  const languageLocation = (language: (typeof i18n.languages)[number]) => ({
    to: localizedUrl(i18n, language, path)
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
