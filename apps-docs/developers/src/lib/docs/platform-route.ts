import { notFound, redirect } from '@tanstack/react-router'

import { createDocsMarkdownHandler } from '@vezham/start/runtime/docs'

import { getUiLibraryRoute } from '@components/docs/library-routes'
import {
  getAvailablePlatforms,
  getPlatformDocsRuntime
} from '@components/docs/platform-docs'
import { getPlatformPage } from '@components/docs/platform-sections'
import { type UiLibrary, getUiLibrarySectionTitle } from '@config/ui-libraries'
import { docsPageHead } from '@src/lib/page-head'

import { createPlatformDocsLoader } from './platform-loader'

type PlatformDocsData = Awaited<
  ReturnType<ReturnType<typeof createPlatformDocsLoader>>
>

export const createUiDocsIndexRouteOptions = (
  library: UiLibrary = 'react'
) => ({
  beforeLoad: ({
    params
  }: {
    params: { lang?: string; platform?: string }
  }) => {
    const platform = params.platform ?? getAvailablePlatforms(library)[0]
    if (platform !== 'web' && platform !== 'native') throw notFound()
    if (!getAvailablePlatforms(library).includes(platform)) throw notFound()
    throw redirect({
      to: getUiLibraryRoute(library),
      params: {
        lang: params.lang,
        platform,
        _splat: getPlatformPage(platform, '', library, params.lang)
      }
    })
  }
})

export const createPlatformDocsRouteOptions = (library: UiLibrary) => ({
  head: ({
    loaderData,
    params
  }: {
    loaderData?: PlatformDocsData
    params: { platform?: string }
  }) => {
    if (
      params.platform === 'native' &&
      !getAvailablePlatforms(library).includes('native')
    )
      return {}
    const head = docsPageHead(
      loaderData,
      getPlatformDocsRuntime(
        params.platform === 'native' ? 'native' : 'web',
        library
      ).getDocsRouteHead(loaderData),
      {
        section: getUiLibrarySectionTitle(
          library,
          params.platform === 'native' ? 'native' : 'web'
        )
      }
    )
    if (!loaderData?.image || !head.meta) return head
    return {
      ...head,
      meta: head.meta.map(meta =>
        ('property' in meta && meta.property === 'og:image') ||
        ('name' in meta && meta.name === 'twitter:image')
          ? { ...meta, content: loaderData.image }
          : meta
      )
    }
  },
  loader: createPlatformDocsLoader(library)
})

export const createPlatformMarkdownHandler = (library: UiLibrary) =>
  createDocsMarkdownHandler(
    platform => getPlatformDocsRuntime(platform, library),
    platform => getAvailablePlatforms(library).includes(platform)
  )
