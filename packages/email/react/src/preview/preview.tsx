'use client'

import { useState } from 'react'

import { Label, Link, Slider, Switch, Tabs } from '@vezham/react-v3'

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
    <Tabs className="w-full min-w-0" defaultSelectedKey="preview">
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
          <div className="mb-3 flex flex-wrap items-center gap-4">
            <Switch size="sm" isSelected={dark} onChange={setDark}>
              <Switch.Content>
                <Switch.Control>
                  <Switch.Thumb />
                </Switch.Control>
                Emulate dark mode
              </Switch.Content>
            </Switch>
            {view === 'mobile' && (
              <Slider
                className="w-full max-w-xs"
                minValue={280}
                maxValue={768}
                value={width}
                onChange={value => {
                  if (typeof value === 'number') setWidth(value)
                }}>
                <Label>Viewport width</Label>
                <Slider.Output>
                  {({ state }) => state.values[0] + 'px'}
                </Slider.Output>
                <Slider.Track>
                  <Slider.Fill />
                  <Slider.Thumb />
                </Slider.Track>
              </Slider>
            )}
          </div>
          <iframe
            key={String(dark)}
            onLoad={event => {
              if (dark) applyColorInversion(event.currentTarget)
            }}
            className="mx-auto rounded-lg bg-white"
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
        <pre className="bg-surface-secondary max-h-96 overflow-auto rounded-lg p-4 text-sm">
          {html}
        </pre>
      </Tabs.Panel>
      <Tabs.Panel id="text">
        <pre className="bg-surface-secondary max-h-96 overflow-auto rounded-lg p-4 text-sm whitespace-pre-wrap">
          {toPlainText(html)}
        </pre>
      </Tabs.Panel>
      {download && (
        <Link
          className="w-fit text-sm"
          download="email.html"
          href={'data:text/html;charset=utf-8,' + encodeURIComponent(html)}>
          Download HTML
        </Link>
      )}
    </Tabs>
  )
}
