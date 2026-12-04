import type { ThemeConfig } from './vendor/editor/plugins/email-theming/types.js'

// vx-bot/NOTE: Use sRGB and pixel lengths for the v3 primary button in email clients.
export const emailTheme = {
  extends: 'basic',
  styles: {
    body: {
      backgroundColor: '#ffffff',
      color: '#18181b',
      fontFamily: 'Arial, sans-serif'
    },
    link: { color: '#0485f7' },
    button: {
      backgroundColor: '#0485f7',
      color: '#fcfcfc',
      borderRadius: '24px',
      fontSize: '14px',
      fontWeight: 500,
      paddingTop: '10px',
      paddingBottom: '10px',
      paddingLeft: '16px',
      paddingRight: '16px'
    }
  }
} satisfies ThemeConfig
