# Vezham React Email

Compose an email with `Email.*` and render it to HTML or plain text.
The email components emit inline styles and table-based layout for inboxes.
Templates that use utility classes can opt in with `Email.Tailwind`. The
compiler loads when rendering that wrapper.
The browser editor and preview use `@vezham/react-v3`. Load the Vezham v3
stylesheet and import `@vezham/email-react/styles.css` in the host Tailwind stylesheet.

```tsx
import { Email } from '@vezham/email-react'
import { render } from '@vezham/email-react/render'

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

import { type EmailDocument, EmailStudio } from '@vezham/email-react/editor'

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
`EmailPreview` from `@vezham/email-react/preview`. Heading, text, action,
image, and divider blocks can be added, edited, reordered, and removed. For
arbitrary JSX templates use the component API directly.

To render a saved draft on the server, pass the same document to `EmailTemplate`.

```tsx
import { type EmailDocument, EmailTemplate } from '@vezham/email-react'
import { render } from '@vezham/email-react/render'

export const renderDraft = (document: EmailDocument) =>
  render(<EmailTemplate document={document} />)
```

## Rich-text composition

Use `EmailComposer` for inline editing. It accepts initial HTML or Tiptap JSON,
exposes the editor through `onReady`, emits JSON through `onChange`, and renders a live email preview. Its toolbar
supports text formatting, links, lists, code, tables, columns, and undo/redo.
Type `/` in an empty paragraph to insert a block or select text to open its formatting menu. Expand **Email styles** to change the template typography, layout, or custom CSS.
Pass an `uploadImage(file)` callback returning `{ url }` to enable image uploads.

```tsx
import { EmailComposer } from '@vezham/email-react/editor'

export const ComposeNewsletter = () => (
  <EmailComposer initialContent="<h2>Newsletter</h2><p>Write your first issue.</p>" />
)
```

For custom editors, import the starter kit, email-aware nodes and marks, or theme
helpers from `@vezham/email-react/editor/extensions`. Call `composeEmail({ editor })`
from the editor entry point to obtain HTML, plain text, and unformatted HTML.

## Template preview

`EmailWorkbench` from `@vezham/email-react/preview` accepts a list of templates.
Each entry supplies a unique `title`, `initialProps`, an `element(props)` function,
and optional JSX source. Choose a template and edit its JSON props to preview it
at desktop or mobile widths, emulate dark mode, inspect its HTML and text, or
download its HTML. Supply a `sendTest({ to, html, text })` callback to deliver
a test message through the host application's transport.

The email primitives, headless editor and rendering utilities under `src/vendor`
are adapted from the MIT-licensed React Email repository at
`02cbb444c3a8ba1d338ea20ad82fdfada0852b46`. See [the upstream license](./LICENSE.upstream)
and [Prism's license](./LICENSE.prism) for the syntax-highlighting grammars.
