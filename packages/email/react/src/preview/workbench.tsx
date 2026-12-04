'use client'

import { type ReactElement, useEffect, useState } from 'react'

import {
  Button,
  Form,
  Input,
  Label,
  TextArea,
  TextField
} from '@vezham/react-v3'

import { render } from '../render/index.js'
import { ChoiceField } from '../ui/choice-field.js'
import { PanelDisclosure } from '../ui/disclosure.js'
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
  const [result, setResult] = useState<{
    json: string
    html?: string
    error?: string
  }>()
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
          setResult(previous => ({
            html: previous?.html,
            json,
            error: error instanceof Error ? error.message : 'Unable to render.'
          }))
      }
    }, 150)
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [template, json])
  const html = result?.json === json && !result.error ? result.html : undefined
  return (
    <section className="grid w-full min-w-0 gap-4" aria-label={template.title}>
      {result?.html !== undefined && (
        <EmailPreview
          html={result.html}
          title={template.title}
          download={html !== undefined}
        />
      )}
      <PanelDisclosure title="Template props">
        <TextField value={json} onChange={setJson}>
          <Label>Template props (JSON)</Label>
          <TextArea rows={5} className="font-mono text-sm" />
        </TextField>
        {result?.json === json && result.error && (
          <p role="alert">{result.error}</p>
        )}
      </PanelDisclosure>
      {template.source && (
        <PanelDisclosure title="Template source">
          <pre className="max-h-96 overflow-auto">{template.source}</pre>
        </PanelDisclosure>
      )}
      {sendTest && (
        <Form
          className="grid gap-3"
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
        </Form>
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
    <div className="grid w-full min-w-0 gap-4">
      {templates.length > 1 && (
        <ChoiceField
          label="Template"
          value={template.title}
          options={templates.map(entry => [entry.title, entry.title])}
          onChange={setSelected}
        />
      )}
      <TemplatePreview
        key={template.title}
        template={template}
        sendTest={sendTest}
      />
    </div>
  )
}
