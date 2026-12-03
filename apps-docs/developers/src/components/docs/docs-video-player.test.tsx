import { render, screen } from '@testing-library/react'

import { ComponentTile } from './component-gallery'
import { DocsVideoPlayer } from './docs-video-player'

const theme = vi.hoisted(() => ({ resolvedTheme: 'dark' }))

vi.mock('@vezham/docs-react/provider/base', () => ({ useTheme: () => theme }))
vi.mock('../../lib/docs/component-catalog', () => ({
  getComponentCatalog: () => []
}))

describe('docs video sources', () => {
  beforeEach(() => {
    theme.resolvedTheme = 'dark'
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(
      () => undefined
    )
  })
  afterEach(() => vi.restoreAllMocks())

  it('uses the available dark ScrollShadow recording', () => {
    render(
      <DocsVideoPlayer
        srcLight="https://example.com/scroll-shadow-docs-light.mp4"
        srcDark="https://example.com/scoll-shadow-docs-dark.mp4"
      />
    )
    expect(
      screen.getByLabelText('HeroUI component demonstration')
    ).toHaveAttribute('src', 'https://example.com/scoll-shadow-docs-dark.mp4')
  })

  it('uses the docs provider theme for other recordings', () => {
    const view = render(
      <DocsVideoPlayer srcLight="/light.mp4" srcDark="/dark.mp4" />
    )
    expect(
      screen.getByLabelText('HeroUI component demonstration')
    ).toHaveAttribute('src', '/dark.mp4')

    theme.resolvedTheme = 'light'
    view.rerender(<DocsVideoPlayer srcLight="/light.mp4" srcDark="/dark.mp4" />)
    expect(
      screen.getByLabelText('HeroUI component demonstration')
    ).toHaveAttribute('src', '/light.mp4')
  })

  it('uses the available ScrollShadow gallery recording for each theme', () => {
    const page = {
      title: 'ScrollShadow',
      status: null,
      platform: 'native' as const,
      url: '/docs/ui/react-v3/native/components/scroll-shadow'
    }
    const view = render(<ComponentTile page={page} href={page.url} />)
    expect(screen.getByLabelText('ScrollShadow preview')).toHaveAttribute(
      'src',
      expect.stringContaining('/scoll-shadow-docs-dark.mp4')
    )
    theme.resolvedTheme = 'light'
    view.rerender(<ComponentTile page={page} href={page.url} />)
    expect(screen.getByLabelText('ScrollShadow preview')).toHaveAttribute(
      'src',
      expect.stringContaining('/scroll-shadow-docs-light.mp4')
    )
  })
})
