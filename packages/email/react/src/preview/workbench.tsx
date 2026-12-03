'use client'

import { type ReactElement, useEffect, useState } from 'react'

import { Button, Input, Label, TextArea, TextField } from '@vezham/react-v3'

import { render } from '../render/index.js'
import { toPlainText } from '../vendor/render/to-plain-text.js'
import { EmailPreview } from './preview.js'

export interface PreviewTemplate {
  title: string
  source?: string
  initialProps: Record<string, unknown>
  element: (props: Record<string, unknown>) => ReactElement
}

interface Props {
  templates: readonly PreviewTemplate[]
  sendTest?: (message: {
    to: string
    html: string
    text: string
  }) => Promise<void>
}

const TemplatePreview = ({
  template,
  sendTest
}: {
  template: PreviewTemplate
  sendTest: Props['sendTest']
}) => {
  const [json, setJson] = useState(() =>
    JSON.stringify(template.initialProps, null, 2)
  )
  const [result, setResult] = useState<
    { json: string; html: string } | { json: string; error: string }
  >()
  const [to, setTo] = useState('')
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  useEffect(() => {
    let active = true
    const timer = setTimeout(async () => {
      try {
        const props: unknown = JSON.parse(json)
        if (!props || typeof props !== 'object' || Array.isArray(props))
          throw Error('Props must be a JSON object.')
        const html = await render(
          template.element(props as Record<string, unknown>)
        )
        if (active) setResult({ json, html })
      } catch (error) {
        if (active)
          setResult({
            json,
            error: error instanceof Error ? error.message : 'Unable to render.'
          })
      }
    }, 150)
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [template, json])
  const html =
    result?.json === json && 'html' in result ? result.html : undefined
  return (
    <section className="grid gap-4" aria-label={template.title}>
      <TextField value={json} onChange={setJson}>
        <Label>Template props (JSON)</Label>
        <TextArea />
      </TextField>
      {result?.json === json && 'error' in result && (
        <p role="alert">{result.error}</p>
      )}
      {html !== undefined && (
        <EmailPreview html={html} title={template.title} />
      )}
      {template.source && (
        <details>
          <summary>Template source</summary>
          <pre>{template.source}</pre>
        </details>
      )}
      {sendTest && (
        <form
          onSubmit={async event => {
            event.preventDefault()
            if (!html || sending) return
            setSending(true)
            try {
              await sendTest({ to, html, text: toPlainText(html) })
              setStatus('Test email sent.')
            } catch {
              setStatus('Unable to send the test email.')
            } finally {
              setSending(false)
            }
          }}>
          <TextField type="email" isRequired value={to} onChange={setTo}>
            <Label>Test recipient</Label>
            <Input />
          </TextField>
          <Button type="submit" isPending={sending} isDisabled={!html}>
            Send test email
          </Button>
          <p role="status">{status}</p>
        </form>
      )}
    </section>
  )
}

export const EmailWorkbench = ({ templates, sendTest }: Props) => {
  const [selected, setSelected] = useState('')
  const template =
    templates.find(entry => entry.title === selected) ?? templates[0]
  if (!template) return <p>No email templates available.</p>
  return (
    <div className="grid gap-4">
      <label>
        Template{' '}
        <select
          value={template.title}
          onChange={event => setSelected(event.target.value)}>
          {templates.map(entry => (
            <option key={entry.title}>{entry.title}</option>
          ))}
        </select>
      </label>
      <TemplatePreview
        key={template.title}
        template={template}
        sendTest={sendTest}
      />
    </div>
  )
}
