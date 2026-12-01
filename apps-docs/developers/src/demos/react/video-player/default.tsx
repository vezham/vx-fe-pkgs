import { VideoPlayer } from '@vezham/react/components/video-player'
import type { VideoPlayerProps } from '@vezham/react/components/video-player'

export const Default = (props: VideoPlayerProps) => {
  return (
    <VideoPlayer
      {...props}
      aria-label="Button demonstration"
      src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/native/components/videos/button-docs-light.mp4"
      className="max-w-lg"
    />
  )
}
