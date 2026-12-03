import { Font } from '@vezham/email-react'

export const CollageFonts = () => {
  return (
    <>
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
