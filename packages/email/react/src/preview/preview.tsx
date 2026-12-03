'use client'

import { useState } from 'react'

import { Button, Tabs } from '@vezham/react-v3'

import { applyColorInversion } from '../vendor/preview/invert-colors.js'
import { toPlainText } from '../vendor/render/to-plain-text.js'

export const EmailPreview = ({
  html,
  download = true,
  title = 'Email preview'
}: {
  html: string
  download?: boolean
  title?: string
}) => {
  const [dark, setDark] = useState(false)
  const [width, setWidth] = useState(375)
  return (
    <Tabs defaultSelectedKey="preview">
      <Tabs.ListContainer>
        <Tabs.List aria-label={title}>
          {['Preview', 'Mobile', 'HTML', 'Text'].map(label => (
            <Tabs.Tab key={label} id={label.toLowerCase()}>
              {label}
              <Tabs.Indicator />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>
      {['preview', 'mobile'].map(view => (
        <Tabs.Panel key={view} id={view}>
          <div className="mb-2 flex items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              aria-pressed={dark}
              onPress={() => setDark(!dark)}>
              Emulate dark mode
            </Button>
            {view === 'mobile' && (
              <label>
                Viewport width{' '}
                <input
                  aria-label="Viewport width"
                  type="range"
                  min="280"
                  max="768"
                  value={width}
                  onChange={event => setWidth(Number(event.target.value))}
                />{' '}
                {width}px
              </label>
            )}
          </div>
          <iframe
            key={String(dark)}
            onLoad={event => {
              if (dark) applyColorInversion(event.currentTarget)
            }}
            title={title}
            sandbox="allow-same-origin"
            srcDoc={html}
            style={{
              display: 'block',
              width: '100%',
              maxWidth: view === 'mobile' ? width : undefined,
              height: 480,
              border: 0
            }}
          />
        </Tabs.Panel>
      ))}
      <Tabs.Panel id="html">
        <pre className="overflow-auto">{html}</pre>
      </Tabs.Panel>
      <Tabs.Panel id="text">
        <pre className="whitespace-pre-wrap">{toPlainText(html)}</pre>
      </Tabs.Panel>
      {download && (
        <a
          download="email.html"
          href={'data:text/html;charset=utf-8,' + encodeURIComponent(html)}>
          Download HTML
        </a>
      )}
    </Tabs>
  )
}
