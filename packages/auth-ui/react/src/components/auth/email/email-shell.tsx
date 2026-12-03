import type { ReactNode } from 'react'

import {
  Body,
  Container,
  Html,
  Preview,
  Section,
  Tailwind,
  pixelBasedPreset
} from '@vezham/email-react'
import { cn } from '@vezham/styles-v3'

import { EmailHead } from './email-head'
import type { EmailClassNames, EmailColors } from './email-styles'

export const EmailShell = ({
  children,
  classNames,
  colors,
  darkMode,
  head,
  previewText
}: {
  children: ReactNode
  classNames?: EmailClassNames
  colors?: EmailColors
  darkMode: boolean
  head?: ReactNode
  previewText: string
}) => (
  <Html>
    <EmailHead colors={colors} darkMode={darkMode}>
      {head}
    </EmailHead>
    <Preview>{previewText}</Preview>
    <Tailwind config={{ presets: [pixelBasedPreset] }}>
      <Body className={cn('bg-background font-sans', classNames?.body)}>
        <Container
          className={cn('m-auto max-w-xl px-2 py-10', classNames?.container)}>
          <Section
            className={cn(
              'bg-card text-card-foreground border-border rounded-none border p-8',
              classNames?.card
            )}>
            {children}
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)
