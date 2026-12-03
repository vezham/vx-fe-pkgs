import { Font } from '@vezham/email-react'

export const DitherFonts = () => {
  return (
    <>
      <Font
        fontFamily="IBM Plex Sans Condensed"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{
          url: 'https://fonts.gstatic.com/s/ibmplexsanscondensed/v15/Gg8gN4UfRSqiPg7Jn2ZI12V4DCEwkj1E4LVeHY5a64vr.ttf',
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
        fontWeight={300}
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
    </>
  )
}
