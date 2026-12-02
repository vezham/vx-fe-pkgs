import type { AvatarConfig } from '@vezham/auth-ui-core'

export const prepareAuthImage = async (
  file: File,
  config: Pick<AvatarConfig, 'extension' | 'resize' | 'size' | 'upload'>,
  fallback: (file: File) => Promise<string>
) => {
  const resized =
    (await config.resize?.(file, config.size, config.extension)) || file
  return (await config.upload?.(resized)) || (await fallback(resized))
}
