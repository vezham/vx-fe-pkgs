import type { ReactNode } from 'react'

import { pretty } from '../vendor/react-email/render/pretty.js'
import { stripImagePreloadLinks } from '../vendor/react-email/render/strip-image-preload-links.js'
import { toPlainText } from '../vendor/react-email/render/to-plain-text.js'

export { pretty, toPlainText }

export interface RenderOptions {
  plainText?: boolean
  pretty?: boolean
}

export const render = async (
  element: ReactNode,
  options: RenderOptions = {}
) => {
  const { renderToReadableStream } = await import('react-dom/server')
  const errors: unknown[] = []
  const stream = await renderToReadableStream(element, {
    onError: error => {
      errors.push(error)
    }
  })
  await stream.allReady
  const markup = stripImagePreloadLinks(await new Response(stream).text())
  if (errors.length) throw errors[0]
  if (options.plainText) return toPlainText(markup)
  const html = '<!DOCTYPE html>' + markup.replace(/^<!DOCTYPE[^>]*>/i, '')
  return options.pretty ? pretty(html) : html
}
