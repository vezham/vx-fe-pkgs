'use client'

import { useState } from 'react'

import {
  Label,
  Link,
  Slider,
  Switch,
  Tabs,
  ToggleButton,
  ToggleButtonGroup
} from '@vezham/react-v3'

import { PanelDisclosure } from '../ui/disclosure.js'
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
  const [mobile, setMobile] = useState(false)
  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="bg-surface-secondary border-border overflow-hidden rounded-xl border">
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
            maxWidth: mobile ? width : undefined,
            height: 'clamp(16rem, 45vh, 30rem)',
            border: 0
          }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <ToggleButtonGroup
          aria-label="Preview viewport"
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={[mobile ? 'mobile' : 'desktop']}
          onSelectionChange={keys => setMobile(keys.has('mobile'))}>
          <ToggleButton size="sm" id="desktop">
            Desktop
          </ToggleButton>
          <ToggleButton size="sm" id="mobile">
            Mobile
          </ToggleButton>
        </ToggleButtonGroup>
        <Switch size="sm" isSelected={dark} onChange={setDark}>
          <Switch.Content>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            Emulate dark mode
          </Switch.Content>
        </Switch>
        {mobile && (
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
      <PanelDisclosure title="Rendered output">
        <Tabs defaultSelectedKey="html" className="min-w-0">
          <Tabs.ListContainer className="w-fit max-w-full">
            <Tabs.List aria-label="Output format">
              {[
                ['html', 'HTML'],
                ['text', 'Plain text']
              ].map(([id, label]) => (
                <Tabs.Tab key={id} id={id}>
                  {label}
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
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
        </Tabs>
        {download && (
          <Link
            className="w-fit text-sm"
            download="email.html"
            href={'data:text/html;charset=utf-8,' + encodeURIComponent(html)}>
            Download HTML
          </Link>
        )}
      </PanelDisclosure>
    </div>
  )
}
