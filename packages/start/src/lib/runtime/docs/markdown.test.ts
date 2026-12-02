import { describe, expect, it, vi } from 'vitest'

import { createDocsMarkdownHandler } from './markdown'

describe('createDocsMarkdownHandler', () => {
  it('resolves markdown slugs and returns the rendered document', async () => {
    const page = { id: 'example' }
    const getDocsPage = vi.fn(() => ({ page }))
    const getLLMText = vi.fn(async () => '# Example')
    const handler = createDocsMarkdownHandler(() => ({
      getDocsPage,
      getLLMText
    }))
    const response = await handler({
      params: { platform: 'web', lang: 'en', _splat: 'guide/start' }
    })

    expect(getDocsPage).toHaveBeenCalledWith({
      lang: 'en',
      pathFormat: 'markdown-url',
      slugs: ['guide', 'start']
    })
    expect(getLLMText).toHaveBeenCalledWith(page)
    expect(response.headers.get('Content-Type')).toBe('text/markdown')
    expect(await response.text()).toBe('# Example')
  })

  it('rejects unknown or unsupported platforms before loading a page', async () => {
    const getRuntime = vi.fn(() => ({
      getDocsPage: () => ({ page: {} }),
      getLLMText: async () => ''
    }))
    const handler = createDocsMarkdownHandler(
      getRuntime,
      platform => platform === 'web'
    )
    expect((await handler({ params: { platform: 'other' } })).status).toBe(404)
    expect((await handler({ params: { platform: 'native' } })).status).toBe(404)
    expect(getRuntime).not.toHaveBeenCalled()
  })
})
