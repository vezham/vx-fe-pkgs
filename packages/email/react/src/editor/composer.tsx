'use client'

import type { Content, Editor, Extensions, JSONContent } from '@tiptap/core'
import { EditorContent, useEditor } from '@tiptap/react'
import { BubbleMenu } from '@tiptap/react/menus'
import { useEffect, useMemo, useRef, useState } from 'react'

import { Button, Input, Label, TextField } from '@vezham/react-v3'

import { EmailPreview } from '../preview/index.js'
import { createPasteHandler } from '../vendor/editor/core/create-paste-handler.js'
import { composeEmail } from '../vendor/editor/core/serializer/compose-email.js'
import { StarterKit } from '../vendor/editor/extensions/index.js'
import { EmailTheming } from '../vendor/editor/plugins/email-theming/extension.js'
import type { EditorThemeInput } from '../vendor/editor/plugins/email-theming/types.js'
import { createImageExtension } from '../vendor/editor/plugins/image/extension.js'
import { ThemeInspector } from './theme-inspector.js'

interface Props {
  initialContent?: Content
  onReady?: (editor: Editor) => void
  editable?: boolean
  extensions?: Extensions
  theme?: EditorThemeInput
  onChange?: (content: JSONContent) => void
  uploadImage?: (file: File) => Promise<{ url: string }>
}

const tools = [
  ['Bold', 'toggleBold'],
  ['Italic', 'toggleItalic'],
  ['Underline', 'toggleUnderline'],
  ['Strike', 'toggleStrike'],
  ['Inline code', 'toggleCode'],
  ['Code block', 'toggleCodeBlock'],
  ['Bullets', 'toggleBulletList'],
  ['Numbered list', 'toggleOrderedList'],
  ['Quote', 'toggleBlockquote'],
  ['Divider', 'setHorizontalRule'],
  ['Button', 'setButton'],
  ['Section', 'insertSection'],
  ['Undo', 'undo'],
  ['Redo', 'redo']
] as const

const Toolbar = ({ editor, upload }: { editor: Editor; upload: boolean }) => {
  const [url, setUrl] = useState('')
  return (
    <div
      role="group"
      aria-label="Email formatting"
      className="flex flex-wrap items-center gap-2">
      {tools.map(([label, command]) => (
        <Button
          preventFocusOnPress
          key={command}
          size="sm"
          variant="secondary"
          onPress={() => editor.chain().focus()[command]().run()}>
          {label}
        </Button>
      ))}
      <Button
        preventFocusOnPress
        size="sm"
        onPress={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }>
        Heading
      </Button>
      {([2, 3, 4] as const).map(count => (
        <Button
          preventFocusOnPress
          key={count}
          size="sm"
          onPress={() => editor.chain().focus().insertColumns(count).run()}>
          {count} columns
        </Button>
      ))}
      <Button
        preventFocusOnPress
        size="sm"
        onPress={() =>
          editor
            .chain()
            .focus()
            .insertContent(
              '<table><tbody><tr><td>Cell 1</td><td>Cell 2</td></tr></tbody></table>'
            )
            .run()
        }>
        Table
      </Button>
      <TextField value={url} onChange={setUrl}>
        <Label>Destination URL</Label>
        <Input type="url" />
      </TextField>
      <Button
        preventFocusOnPress
        size="sm"
        isDisabled={!url}
        onPress={() => {
          const chain = editor.chain().focus()
          if (editor.isActive('button'))
            chain.updateAttributes('button', { href: url }).run()
          else chain.extendMarkRange('link').setLink({ href: url }).run()
        }}>
        Apply link
      </Button>
      <Button
        size="sm"
        preventFocusOnPress
        isDisabled={!url}
        onPress={() => editor.chain().focus().setImage({ src: url }).run()}>
        Insert image URL
      </Button>
      {upload && (
        <Button
          preventFocusOnPress
          size="sm"
          onPress={() => editor.commands.uploadImage()}>
          Upload image
        </Button>
      )}
    </div>
  )
}

export const EmailComposer = ({
  initialContent,
  onReady,
  editable = true,
  extensions,
  theme = 'basic',
  onChange,
  uploadImage
}: Props) => {
  const [inserting, setInserting] = useState(false)
  const [draft, setDraft] = useState(initialContent)
  const picker = useRef<HTMLSelectElement>(null)
  useEffect(() => {
    if (inserting) picker.current?.focus()
  }, [inserting])
  const kit = useMemo(
    () => [
      StarterKit.configure(),
      EmailTheming.configure({ theme }),
      createImageExtension({ uploadImage }),
      ...(extensions ?? [])
    ],
    [extensions, theme, uploadImage]
  )
  const editor = useEditor(
    {
      immediatelyRender: false,
      editable,
      onCreate: ({ editor: current }) => onReady?.(current),
      extensions: kit,
      content: draft,
      editorProps: {
        attributes: {
          role: 'textbox',
          'aria-label': 'Email content',
          'aria-multiline': 'true',
          class: 'min-h-48 rounded-lg border p-4'
        },
        handleKeyDown: (view, event) => {
          if (
            event.key !== '/' ||
            event.altKey ||
            event.metaKey ||
            event.ctrlKey ||
            view.state.selection.$from.parent.content.size
          )
            return false
          setInserting(true)
          return true
        },
        handlePaste: createPasteHandler({ extensions: kit })
      },
      onUpdate: ({ editor: current }) => {
        const content = current.getJSON()
        setDraft(content)
        onChange?.(content)
      }
    },
    [kit]
  )
  const [preview, setPreview] = useState<{ html: string } | { error: string }>()
  useEffect(() => {
    if (!editor) return
    let generation = 0
    let timer: ReturnType<typeof setTimeout>
    const refresh = () => {
      clearTimeout(timer)
      const revision = ++generation
      timer = setTimeout(() => {
        void composeEmail({ editor, pretty: false }).then(
          result => {
            if (revision === generation)
              setPreview({ html: result.unformattedHtml })
          },
          () => {
            if (revision === generation)
              setPreview({ error: 'Unable to render this email.' })
          }
        )
      }, 100)
    }
    refresh()
    editor.on('update', refresh)
    return () => {
      generation++
      clearTimeout(timer)
      editor.off('update', refresh)
    }
  }, [editor])
  return (
    <div className="grid gap-4">
      {editor && editable && (
        <Toolbar editor={editor} upload={Boolean(uploadImage)} />
      )}
      {inserting && editor && (
        <label>
          Insert block{' '}
          <select
            aria-label="Insert block"
            defaultValue=""
            ref={picker}
            onKeyDown={event => {
              if (event.key === 'Escape') {
                setInserting(false)
                editor.commands.focus()
              }
            }}
            onBlur={() => setInserting(false)}
            onChange={event => {
              const choice = tools.find(
                ([label]) => label === event.target.value
              )
              if (choice) editor.chain().focus()[choice[1]]().run()
              else if (event.target.value === 'Columns')
                editor.chain().focus().insertColumns(2).run()
              else if (event.target.value === 'Heading')
                editor.chain().focus().toggleHeading({ level: 2 }).run()
              editor.view.focus()
              setInserting(false)
            }}>
            <option value="" disabled>
              Choose a block
            </option>
            {[
              'Heading',
              'Bullets',
              'Numbered list',
              'Quote',
              'Code block',
              'Section',
              'Button',
              'Divider',
              'Columns'
            ].map(label => (
              <option key={label}>{label}</option>
            ))}
          </select>
        </label>
      )}
      {editor && editable && (
        <BubbleMenu editor={editor}>
          <div
            role="group"
            aria-label="Selected text formatting"
            className="bg-surface flex gap-1 rounded-lg p-1 shadow">
            {tools.slice(0, 3).map(([label, command]) => (
              <Button
                key={command}
                size="sm"
                preventFocusOnPress
                variant="secondary"
                aria-label={'Toggle ' + label.toLowerCase() + ' on selection'}
                onPress={() => editor.chain().focus()[command]().run()}>
                {label}
              </Button>
            ))}
          </div>
        </BubbleMenu>
      )}
      <EditorContent editor={editor} />
      {editor && editable && <ThemeInspector editor={editor} />}
      {preview &&
        ('html' in preview ? (
          <EmailPreview html={preview.html} />
        ) : (
          <p role="alert">{preview.error}</p>
        ))}
    </div>
  )
}
