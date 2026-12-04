'use client'

import type { Content, Editor, Extensions, JSONContent } from '@tiptap/core'
import { EditorContent, useEditor } from '@tiptap/react'
import { BubbleMenu } from '@tiptap/react/menus'
import { useEffect, useMemo, useState } from 'react'

import {
  Button,
  Dropdown,
  Input,
  Label,
  TextField,
  Toolbar
} from '@vezham/react-v3'

import { EmailPreview } from '../preview/index.js'
import { emailTheme } from '../theme.js'
import { PanelDisclosure } from '../ui/disclosure.js'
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
  ['Inline code', 'toggleCode']
] as const

const ComposerToolbar = ({
  editor,
  upload,
  inserting,
  setInserting
}: {
  editor: Editor
  upload: boolean
  inserting: boolean
  setInserting: (open: boolean) => void
}) => {
  const [url, setUrl] = useState('')
  const blocks = [
    ['Heading', () => editor.chain().focus().toggleHeading({ level: 2 }).run()],
    ['Bullets', () => editor.chain().focus().toggleBulletList().run()],
    ['Numbered list', () => editor.chain().focus().toggleOrderedList().run()],
    ['Quote', () => editor.chain().focus().toggleBlockquote().run()],
    ['Code block', () => editor.chain().focus().toggleCodeBlock().run()],
    ['Section', () => editor.chain().focus().insertSection().run()],
    ['Button', () => editor.chain().focus().setButton().run()],
    ['Divider', () => editor.chain().focus().setHorizontalRule().run()],
    ...([2, 3, 4] as const).map(
      count =>
        [
          count + ' columns',
          () => editor.chain().focus().insertColumns(count).run()
        ] as const
    ),
    [
      'Table',
      () =>
        editor
          .chain()
          .focus()
          .insertContent(
            '<table><tbody><tr><td>Cell 1</td><td>Cell 2</td></tr></tbody></table>'
          )
          .run()
    ]
  ] as const
  return (
    <>
      <Toolbar
        aria-label="Email formatting"
        className="flex w-full flex-wrap items-center gap-1">
        {tools.map(([label, command]) => (
          <Button
            preventFocusOnPress
            key={command}
            size="sm"
            variant="ghost"
            onPress={() => editor.chain().focus()[command]().run()}>
            {label}
          </Button>
        ))}
        <Dropdown isOpen={inserting} onOpenChange={setInserting}>
          <Button size="sm" variant="secondary">
            Insert block
          </Button>
          <Dropdown.Popover>
            <Dropdown.Menu
              aria-label="Insert block"
              onAction={key => blocks.find(([label]) => label === key)?.[1]()}>
              {blocks.map(([label]) => (
                <Dropdown.Item key={label} id={label} textValue={label}>
                  <Label>{label}</Label>
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
        <Button
          preventFocusOnPress
          size="sm"
          variant="ghost"
          onPress={() => editor.chain().focus().undo().run()}>
          Undo
        </Button>
        <Button
          preventFocusOnPress
          size="sm"
          variant="ghost"
          onPress={() => editor.chain().focus().redo().run()}>
          Redo
        </Button>
      </Toolbar>
      <PanelDisclosure title="Links and images">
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
      </PanelDisclosure>
    </>
  )
}

export const EmailComposer = ({
  initialContent,
  onReady,
  editable = true,
  extensions,
  theme = emailTheme,
  onChange,
  uploadImage
}: Props) => {
  const [inserting, setInserting] = useState(false)
  const [draft, setDraft] = useState(initialContent)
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
          class: 'min-h-48 p-4 outline-offset-[-2px]'
        },
        handleKeyDown: (view, event) => {
          if (
            !view.editable ||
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
    <div className="grid w-full min-w-0 gap-3">
      {editor && editable && (
        <ComposerToolbar
          editor={editor}
          upload={Boolean(uploadImage)}
          inserting={inserting}
          setInserting={setInserting}
        />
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
      <EditorContent
        className="border-border min-w-0 overflow-x-auto rounded-lg border"
        editor={editor}
      />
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
