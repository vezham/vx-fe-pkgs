import { render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'

import { VideoPlayer } from '@vezham/react/components/video-player'

import '../src/app/global.css'

const proPages = import.meta.glob<string>(
  '../content/docs-react-pro-v3/native/**/*.mdx',
  { eager: true, import: 'default', query: '?raw' }
)
const nativePages = import.meta.glob<string>(
  '../content/docs-react-v3/native/**/*.mdx',
  { eager: true, import: 'default', query: '?raw' }
)
const library = import.meta.env.VITE_NATIVE_MEDIA_LIBRARY ?? 'pro'
if (library !== 'pro' && library !== 'v3')
  throw new Error(`Unknown Native media library: ${library}`)
const pages = library === 'v3' ? nativePages : proPages
const urls = [
  ...new Set(
    Object.values(pages).flatMap(page =>
      [...page.matchAll(/(?:srcLight|srcDark)="(https:\/\/[^"]+\.mp4)"/g)].map(
        match => match[1]
      )
    )
  )
].sort()
const offset = Number(import.meta.env.VITE_MEDIA_OFFSET ?? 0)
const limit = Number(import.meta.env.VITE_MEDIA_LIMIT ?? urls.length)

describe(`Native ${library} recording playback`, () => {
  it('finds the Native recordings', () => {
    expect(urls.length).toBeGreaterThan(0)
  })

  it.each(urls.slice(offset, offset + limit))(
    'decodes and starts %s',
    async src => {
      render(<VideoPlayer src={src} autoPlay={false} muted playMode="manual" />)
      const video = screen.getByLabelText('Video') as HTMLVideoElement
      await waitFor(
        () => {
          expect(video.readyState).toBeGreaterThanOrEqual(2)
          expect(video.videoWidth).toBeGreaterThan(0)
          expect(video.duration).toBeGreaterThan(0)
        },
        { timeout: 30_000 }
      )
      await userEvent.click(screen.getByRole('button', { name: 'Play' }))
      await waitFor(() => expect(video.currentTime).toBeGreaterThan(0), {
        timeout: 10_000
      })
    },
    45_000
  )
})
