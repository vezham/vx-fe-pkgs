import { Font } from '@vezham/email-react'

const geistLatinWoff2 =
  'https://fonts.gstatic.com/s/geist/v4/gyByhwUxId8gMEwcGFU.woff2'

/** vx-bot/NOTE: Geist + Inter via the email Font component (avoids `<style>` + `@import`, which Gmail strips). */
export const TechFonts = () => {
  return (
    <>
      <Font
        fontFamily="Geist"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{ url: geistLatinWoff2, format: 'woff2' }}
        fontWeight={400}
        fontStyle="normal"
      />
      <Font
        fontFamily="Geist"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{ url: geistLatinWoff2, format: 'woff2' }}
        fontWeight={450}
        fontStyle="normal"
      />
      <Font
        fontFamily="Geist"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{ url: geistLatinWoff2, format: 'woff2' }}
        fontWeight={500}
        fontStyle="normal"
      />
      <Font
        fontFamily="Geist"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{ url: geistLatinWoff2, format: 'woff2' }}
        fontWeight={600}
        fontStyle="normal"
      />
      <Font
        fontFamily="Geist"
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{ url: geistLatinWoff2, format: 'woff2' }}
        fontWeight={700}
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
        fontWeight={450}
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
