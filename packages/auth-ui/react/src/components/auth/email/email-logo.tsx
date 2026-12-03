import { Img } from '@vezham/email-react'
import { cn } from '@vezham/styles-v3'

type Props = {
  logoURL?: string | { light: string; dark: string }
  alt: string
  className?: string
  size?: number
}

export const EmailLogo = ({ logoURL, alt, className, size = 48 }: Props) => {
  if (!logoURL) return null
  if (typeof logoURL === 'string')
    return (
      <Img
        src={logoURL}
        width={size}
        height={size}
        alt={alt}
        className={cn('mx-auto mb-8', className)}
      />
    )
  return (
    <>
      <Img
        src={logoURL.light}
        width={size}
        height={size}
        alt={alt}
        className={cn('logo-light mx-auto mb-8', className)}
      />
      <Img
        src={logoURL.dark}
        width={size}
        height={size}
        alt={alt}
        className={cn('logo-dark mx-auto mb-8 hidden', className)}
      />
    </>
  )
}
