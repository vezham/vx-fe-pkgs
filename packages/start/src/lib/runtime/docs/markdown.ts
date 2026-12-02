type Platform = 'web' | 'native'

type MarkdownRuntime<Page> = {
  getDocsPage: (input: {
    lang?: string
    pathFormat: 'markdown-url'
    slugs: string[]
  }) => { page: Page }
  getLLMText: (page: Page) => Promise<string>
}

export const createDocsMarkdownHandler =
  <Page>(
    getRuntime: (platform: Platform) => MarkdownRuntime<Page>,
    supportsPlatform: (platform: Platform) => boolean = () => true
  ) =>
  async ({
    params
  }: {
    params: { platform: string; _splat?: string; lang?: string }
  }) => {
    if (params.platform !== 'web' && params.platform !== 'native')
      return new Response(null, { status: 404 })
    if (!supportsPlatform(params.platform))
      return new Response(null, { status: 404 })

    const runtime = getRuntime(params.platform)
    const { page } = runtime.getDocsPage({
      slugs: params._splat?.split('/') ?? [],
      lang: params.lang,
      pathFormat: 'markdown-url'
    })
    return new Response(await runtime.getLLMText(page), {
      headers: { 'Content-Type': 'text/markdown' }
    })
  }
