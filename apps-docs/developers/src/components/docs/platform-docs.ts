import { z } from 'zod'

import { defineDocs } from '@vezham/docs-mdx/macro'
import {
  createStaticDocsRuntime,
  docsMetaSchema,
  docsPageSchema
} from '@vezham/start/runtime/docs'

import {
  type UiLibrary,
  type UiPlatform,
  uiLibraries
} from '@config/ui-libraries'
import { vxCore, vxDocs, vxI18n, vxMetadata } from '@generated/vx'

import { componentLinksSchema } from '../../lib/docs/component-resources'

export const platformDocsPageSchema = docsPageSchema.extend({
  links: componentLinksSchema.optional(),
  status: z.enum(['new', 'updated', 'preview', 'new-dot']).optional(),
  image: z.string().optional(),
  sourceUrl: z.string().url().optional(),
  github: z.object({ pull: z.number().optional() }).optional(),
  index: z.boolean().optional()
})

const webPlatformDocs = defineDocs({
  dir: 'content/docs-react-v3/web',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: {
    schema: docsMetaSchema
  }
})

const nativePlatformDocs = defineDocs({
  dir: 'content/docs-react-v3/native',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: {
    schema: docsMetaSchema
  }
})

const proPlatformDocs = defineDocs({
  dir: 'content/docs-react-pro-v3/web',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: { schema: docsMetaSchema }
})

const nativeProPlatformDocs = defineDocs({
  dir: 'content/docs-react-pro-v3/native',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: { schema: docsMetaSchema }
})

const reactPlatformDocs = defineDocs({
  dir: 'content/docs-react/web',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: { schema: docsMetaSchema }
})

const emailPlatformDocs = defineDocs({
  dir: 'content/docs-email/web',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: { schema: docsMetaSchema }
})

const authPlatformDocs = defineDocs({
  dir: 'content/docs-auth/web',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: { schema: docsMetaSchema }
})

const authNativePlatformDocs = defineDocs({
  dir: 'content/docs-auth/native',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: { schema: docsMetaSchema }
})

const nativeReactPlatformDocs = defineDocs({
  dir: 'content/docs-react/native',
  docs: {
    async: true,
    postprocess: { includeProcessedMarkdown: true },
    schema: platformDocsPageSchema
  },
  meta: { schema: docsMetaSchema }
})

const runtimeOptions = {
  i18n: { ...vxI18n, fallbackLanguage: vxI18n.defaultLanguage },
  head: {
    appName: vxCore.shortName,
    docsImageRoute: vxDocs.docsImageRoute,
    openGraphImage: new URL(vxMetadata.openGraph.image, vxMetadata.url).href,
    openGraphImageSource: 'url' as const,
    siteDescription: vxMetadata.description,
    siteUrl: vxMetadata.url
  }
}

const authWebRuntime = createStaticDocsRuntime({
  ...runtimeOptions,
  docs: authPlatformDocs,
  docsRoute: `${uiLibraries.auth.routeBase}/web`
})

const authNativeRuntime = createStaticDocsRuntime({
  ...runtimeOptions,
  docs: authNativePlatformDocs,
  docsRoute: `${uiLibraries.auth.routeBase}/native`
})

const runtimes = {
  web: createStaticDocsRuntime({
    ...runtimeOptions,
    docs: webPlatformDocs,
    docsRoute: `${uiLibraries['react-v3'].routeBase}/web`
  }),
  native: createStaticDocsRuntime({
    ...runtimeOptions,
    docs: nativePlatformDocs,
    docsRoute: `${uiLibraries['react-v3'].routeBase}/native`
  })
}

const proWebRuntime = createStaticDocsRuntime({
  ...runtimeOptions,
  docs: proPlatformDocs,
  docsRoute: `${uiLibraries['react-pro-v3'].routeBase}/web`
})

const libraryRuntimes = {
  'react-v3': runtimes,
  'react-pro-v3': {
    web: proWebRuntime,
    native: createStaticDocsRuntime({
      ...runtimeOptions,
      docs: nativeProPlatformDocs,
      docsRoute: `${uiLibraries['react-pro-v3'].routeBase}/native`
    })
  },
  react: {
    web: createStaticDocsRuntime({
      ...runtimeOptions,
      docs: reactPlatformDocs,
      docsRoute: `${uiLibraries['react'].routeBase}/web`
    }),
    native: createStaticDocsRuntime({
      ...runtimeOptions,
      docs: nativeReactPlatformDocs,
      docsRoute: `${uiLibraries['react'].routeBase}/native`
    })
  },
  email: {
    web: createStaticDocsRuntime({
      ...runtimeOptions,
      docs: emailPlatformDocs,
      docsRoute: `${uiLibraries.email.routeBase}/web`
    }),
    native: undefined
  },
  auth: {
    web: authWebRuntime,
    native: authNativeRuntime
  }
}

const getLibraryPlatformRuntime = (library: UiLibrary, platform: UiPlatform) =>
  libraryRuntimes[library][platform]

export const getPlatformDocsRuntimes = () =>
  Object.values(libraryRuntimes).flatMap(({ web, native }) =>
    native ? [web, native] : [web]
  )

export const getAvailablePlatforms = (library: UiLibrary) =>
  (['web', 'native'] as UiPlatform[]).filter(
    platform =>
      (getLibraryPlatformRuntime(library, platform)?.source.getPages().length ??
        0) > 0
  )

export const getPlatformDocsRuntime = (
  platform: 'web' | 'native',
  library: UiLibrary = 'react'
) => {
  const runtime = getLibraryPlatformRuntime(library, platform)
  if (!runtime) {
    throw new Error(`No ${platform} documentation runtime for ${library}`)
  }
  return runtime
}

export const getPlatformDocs = (
  platform: 'web' | 'native',
  library: UiLibrary = 'react'
) => {
  if (library === 'email') {
    if (platform === 'web') return emailPlatformDocs
    throw new Error('Email React documentation is available on Web.')
  }
  if (library === 'auth')
    return platform === 'native' ? authNativePlatformDocs : authPlatformDocs
  if (library === 'react-pro-v3')
    return platform === 'native' ? nativeProPlatformDocs : proPlatformDocs
  if (library === 'react')
    return platform === 'native' ? nativeReactPlatformDocs : reactPlatformDocs
  return platform === 'web' ? webPlatformDocs : nativePlatformDocs
}
