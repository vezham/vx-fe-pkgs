# Vezham React Email

Compose an email with `Email.*` and render it to HTML or plain text.
The email components emit inline styles and table-based layout for inboxes.
The browser editor and preview use `@vezham/react-v3`; load the Vezham v3
stylesheet in the application that hosts them.

```tsx
import { Email } from '@vezham/react-email'
import { render } from '@vezham/react-email/render'

const message = (
  <Email.Html>
    <Email.Head />
    <Email.Body>
      <Email.Container>
        <Email.Heading>Welcome</Email.Heading>
        <Email.Text>Your account is ready.</Email.Text>
        <Email.Button href="https://example.com/account">
          Open account
        </Email.Button>
      </Email.Container>
    </Email.Body>
  </Email.Html>
)

const html = await render(message)
const text = await render(message, { plainText: true })
```

## Editor and preview

`EmailStudio` combines the block editor with a sandboxed preview, mobile width,
HTML and text views, and an HTML download. Keep its document in application
state to save drafts or render the same document on the server.

```tsx
'use client'

import { useState } from 'react'

import { type EmailDocument, EmailStudio } from '@vezham/react-email/editor'

export function Compose() {
  const [draft, setDraft] = useState<EmailDocument>({
    title: 'Welcome',
    preview: 'Your account is ready.',
    blocks: [{ id: 'intro', type: 'heading', text: 'Welcome!' }]
  })
  return <EmailStudio value={draft} onChange={setDraft} />
}
```

Use `EmailEditor` on its own for a custom layout, or supply rendered HTML to
`EmailPreview` from `@vezham/react-email/preview`. Heading, text, action,
image, and divider blocks can be added, edited, reordered, and removed. For
arbitrary JSX templates use the component API directly.

To render a saved draft on the server, pass the same document to `EmailTemplate`.

```tsx
import { type EmailDocument, EmailTemplate } from '@vezham/react-email'
import { render } from '@vezham/react-email/render'

export const renderDraft = (document: EmailDocument) =>
  render(<EmailTemplate document={document} />)
```

The email primitives and rendering utilities under `src/vendor/react-email`
are adapted from the MIT-licensed React Email repository at
`02cbb444c3a8ba1d338ea20ad82fdfada0852b46`. See [the upstream license](./LICENSE.react-email)
and [Prism's license](./LICENSE.prism) for the syntax-highlighting grammars.
