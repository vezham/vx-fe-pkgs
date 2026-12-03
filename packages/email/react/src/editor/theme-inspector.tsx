'use client'

import type { Editor } from '@tiptap/core'

import { Input, Label, TextArea, TextField } from '@vezham/react-v3'

import {
  setGlobalCssInjected,
  setGlobalStyles,
  useEmailTheming
} from '../vendor/editor/plugins/email-theming/extension.js'
import { getPanelTitle } from '../vendor/editor/plugins/email-theming/themes.js'

export const ThemeInspector = ({ editor }: { editor: Editor }) => {
  const theme = useEmailTheming(editor)
  if (!theme) return null
  return (
    <details>
      <summary>Email styles</summary>
      {theme.styles.map((group, gi) => (
        <details key={group.id ?? group.title}>
          <summary>{getPanelTitle(group)}</summary>
          {group.inputs.map((input, ii) => {
            const change = (value: string) =>
              setGlobalStyles(
                editor,
                theme.styles.map((g, i) =>
                  i === gi
                    ? {
                        ...g,
                        inputs: g.inputs.map((field, j) =>
                          j === ii
                            ? {
                                ...field,
                                value:
                                  value === ''
                                    ? undefined
                                    : input.type === 'number'
                                      ? Number(value)
                                      : value
                              }
                            : field
                        )
                      }
                    : g
                )
              )
            const label = input.unit
              ? input.label + ' (' + input.unit + ')'
              : input.label
            if (input.options)
              return (
                <label key={ii}>
                  {label}
                  <select
                    value={input.value ?? ''}
                    onChange={event => change(event.target.value)}>
                    <option value="">Default</option>
                    {Object.entries(input.options).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
              )
            return (
              <TextField
                key={ii}
                type={input.type === 'number' ? 'number' : 'text'}
                value={String(input.value ?? '')}
                onChange={change}>
                <Label>{label}</Label>
                <Input />
              </TextField>
            )
          })}
        </details>
      ))}
      <TextField
        value={theme.css ?? ''}
        onChange={css => setGlobalCssInjected(editor, css)}>
        <Label>Custom email CSS</Label>
        <TextArea />
      </TextField>
    </details>
  )
}
