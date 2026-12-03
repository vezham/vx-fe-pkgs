'use client'

import { Tabs } from '@vezham/react-v3'

import { toPlainText } from '../vendor/react-email/render/to-plain-text.js'

export const EmailPreview = ({
  html,
  title = 'Email preview'
}: {
  html: string
  title?: string
}) => {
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
          <iframe
            title={title}
            sandbox=""
            srcDoc={html}
            style={{
              display: 'block',
              width: '100%',
              maxWidth: view === 'mobile' ? 375 : undefined,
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
    </Tabs>
  )
}
