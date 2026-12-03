import type { HtmlToTextOptions } from 'html-to-text'
import type { ReactNode } from 'react'

import { portablePlainText } from '../vendor/render/portable-plain-text.js'
import { pretty } from '../vendor/render/pretty.js'
import { stripImagePreloadLinks } from '../vendor/render/strip-image-preload-links.js'
import { toPlainText } from '../vendor/render/to-plain-text.js'

export { pretty, toPlainText, portablePlainText }

export type RenderOptions = { pretty?: boolean } & (
  | { plainText?: false }
  | {
      plainText: true
      htmlToTextOptions?: HtmlToTextOptions
      unstableTextConversion?: false
    }
  | { plainText: true; unstableTextConversion: true }
)

export const render = async (
  element: ReactNode,
  options: RenderOptions = {}
) => {
  const { renderToReadableStream } = await import('react-dom/server')
  const errors: unknown[] = []
  const stream = await renderToReadableStream(element, {
    progressiveChunkSize: Number.POSITIVE_INFINITY,
    onError: error => {
      errors.push(error)
    }
  })
  await stream.allReady
  const markup = stripImagePreloadLinks(await new Response(stream).text())
  if (errors.length) throw errors[0]
  if (options.plainText)
    return options.unstableTextConversion
      ? portablePlainText(markup)
      : toPlainText(markup, options.htmlToTextOptions)
  const doctype =
    '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">'
  const html = doctype + markup.replace(/^<!DOCTYPE[^>]*>/i, '')
  return options.pretty ? pretty(html) : html
}
