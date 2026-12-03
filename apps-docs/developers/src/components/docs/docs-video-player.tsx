import { useTheme } from '@vezham/docs-react/provider/base'
import {
  VideoPlayer,
  type VideoPlayerProps
} from '@vezham/react/components/video-player'

export type DocsVideoPlayerProps = Omit<VideoPlayerProps, 'theme'>

export const DocsVideoPlayer = ({
  src,
  srcLight,
  srcDark,
  ...props
}: DocsVideoPlayerProps) => {
  const { resolvedTheme } = useTheme()
  return (
    <VideoPlayer
      aria-label="HeroUI component demonstration"
      {...props}
      src={src}
      srcLight={srcLight}
      srcDark={srcDark}
      theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
    />
  )
}
