'use client'

import { useEffect, useState } from 'react'

import { EmailPreview } from '../preview/index.js'
import { render } from '../render/index.js'
import { type EmailDocument, EmailTemplate } from './document.js'
import { EmailEditor } from './editor.js'

interface Props {
  value: EmailDocument
  onChange: (document: EmailDocument) => void
}

export const EmailStudio = ({ value, onChange }: Props) => {
  const [result, setResult] = useState<
    | { document: EmailDocument; html: string }
    | { document: EmailDocument; error: string }
  >()
  useEffect(() => {
    let active = true
    const timer = setTimeout(() => {
      void render(<EmailTemplate document={value} />).then(
        html => {
          if (active) setResult({ document: value, html })
        },
        () => {
          if (active)
            setResult({
              document: value,
              error: 'The email could not be rendered.'
            })
        }
      )
    }, 100)
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [value])
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <EmailEditor value={value} onChange={onChange} />
      <section
        aria-label="Rendered email"
        aria-busy={result?.document !== value}>
        {result && 'error' in result && <p role="alert">{result.error}</p>}
        {result && 'html' in result && (
          <>
            <EmailPreview html={result.html} />
            {result.document === value && (
              <a
                download="email.html"
                href={
                  'data:text/html;charset=utf-8,' +
                  encodeURIComponent(result.html)
                }>
                Download HTML
              </a>
            )}
          </>
        )}
      </section>
    </div>
  )
}
