import { Img } from 'react-email'

import { cn } from '@vezham/styles-v3'

type Props = {
  logoURL?: string | { light: string; dark: string }
  alt: string
  className?: string
}

export const EmailLogo = ({ logoURL, alt, className }: Props) => {
  if (!logoURL) return null
  if (typeof logoURL === 'string')
    return (
      <Img
        src={logoURL}
        width={48}
        height={48}
        alt={alt}
        className={cn('mx-auto mb-8', className)}
      />
    )
  return (
    <>
      <Img
        src={logoURL.light}
        width={48}
        height={48}
        alt={alt}
        className={cn('logo-light mx-auto mb-8', className)}
      />
      <Img
        src={logoURL.dark}
        width={48}
        height={48}
        alt={alt}
        className={cn('logo-dark mx-auto mb-8 hidden', className)}
      />
    </>
  )
}
