'use client'

import { Button, Input, Label, TextArea, TextField } from '@vezham/react-v3'

import { type EmailBlock, type EmailDocument } from './document.js'

type Kind = EmailBlock['type']

const createBlock = (type: Kind): EmailBlock => {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte =>
    byte.toString(16).padStart(2, '0')
  ).join('')
  if (type === 'button')
    return { id, type, text: 'Open link', href: 'https://' }
  if (type === 'image') return { id, type, alt: '', src: '' }
  if (type === 'divider') return { id, type }
  return { id, type, text: '' }
}

const Field = ({
  label,
  value,
  onChange,
  multiline
}: {
  label: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
}) => {
  return (
    <TextField value={value} onChange={onChange}>
      <Label>{label}</Label>
      {multiline ? <TextArea /> : <Input />}
    </TextField>
  )
}

export const EmailEditor = ({
  value,
  onChange
}: {
  value: EmailDocument
  onChange: (document: EmailDocument) => void
}) => {
  const update = (blocks: EmailBlock[]) => onChange({ ...value, blocks })
  const replace = (block: EmailBlock) =>
    update(value.blocks.map(item => (item.id === block.id ? block : item)))
  const move = (from: number, to: number) => {
    const blocks = [...value.blocks]
    blocks.splice(to, 0, ...blocks.splice(from, 1))
    update(blocks)
  }
  const kinds: Kind[] = ['heading', 'text', 'button', 'image', 'divider']
  return (
    <section aria-label="Email editor" className="grid w-full min-w-0 gap-4">
      <Field
        label="Title"
        value={value.title}
        onChange={title => onChange({ ...value, title })}
      />
      <Field
        label="Preview text"
        value={value.preview}
        onChange={preview => onChange({ ...value, preview })}
      />
      {value.blocks.map((block, i) => (
        <fieldset
          key={block.id}
          className="border-border grid min-w-0 gap-3 rounded-xl border p-4">
          <legend>
            {i + 1}. {block.type}
          </legend>
          {'text' in block && (
            <Field
              label="Text"
              multiline={block.type === 'text'}
              value={block.text}
              onChange={text => replace({ ...block, text })}
            />
          )}
          {block.type === 'button' && (
            <Field
              label="Destination URL"
              value={block.href}
              onChange={href => replace({ ...block, href })}
            />
          )}
          {block.type === 'image' && (
            <>
              <Field
                label="Image URL"
                value={block.src}
                onChange={src => replace({ ...block, src })}
              />
              <Field
                label="Alternative text"
                value={block.alt}
                onChange={alt => replace({ ...block, alt })}
              />
            </>
          )}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              isDisabled={i === 0}
              onPress={() => move(i, i - 1)}>
              Move up
            </Button>
            <Button
              variant="secondary"
              isDisabled={i === value.blocks.length - 1}
              onPress={() => move(i, i + 1)}>
              Move down
            </Button>
            <Button
              variant="danger"
              onPress={() =>
                update(value.blocks.filter(item => item.id !== block.id))
              }>
              Remove
            </Button>
          </div>
        </fieldset>
      ))}
      <div className="flex flex-wrap gap-2">
        {kinds.map(kind => (
          <Button
            key={kind}
            variant="secondary"
            onPress={() => update([...value.blocks, createBlock(kind)])}>
            Add {kind}
          </Button>
        ))}
      </div>
    </section>
  )
}
