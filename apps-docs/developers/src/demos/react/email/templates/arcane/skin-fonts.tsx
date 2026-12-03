import { Font } from '@vezham/email-react'

export const SkinFonts = () => {
  return (
    <>
      <Font
        fontFamily="Instrument Serif"
        fallbackFontFamily={['Georgia', 'Times New Roman', 'serif']}
        webFont={{
          url: 'https://fonts.gstatic.com/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjg.woff2',
          format: 'woff2'
        }}
        fontWeight={400}
        fontStyle="normal"
      />
      <Font
        fontFamily="Inter"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{
          url: '/email-examples/templates/inter.ttf',
          format: 'truetype'
        }}
        fontWeight={400}
        fontStyle="normal"
      />
      <Font
        fontFamily="Inter"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{
          url: '/email-examples/templates/inter.ttf',
          format: 'truetype'
        }}
        fontWeight={500}
        fontStyle="normal"
      />
      <Font
        fontFamily="Inter"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{
          url: '/email-examples/templates/inter.ttf',
          format: 'truetype'
        }}
        fontWeight={600}
        fontStyle="normal"
      />
    </>
  )
}
