import type { ReactNode } from 'react'

import { Head } from '@vezham/email-react'

import { type EmailColors, EmailStyles } from './email-styles'

export const EmailHead = ({
  colors,
  darkMode,
  children
}: {
  colors?: EmailColors
  darkMode: boolean
  children?: ReactNode
}) => (
  <Head>
    <meta content="light dark" name="color-scheme" />
    <meta content="light dark" name="supported-color-schemes" />
    <EmailStyles colors={colors} darkMode={darkMode} />
    {children}
  </Head>
)
