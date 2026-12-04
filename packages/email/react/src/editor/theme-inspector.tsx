'use client'

import type { Editor } from '@tiptap/core'

import { Input, Label, TextArea, TextField } from '@vezham/react-v3'

import { ChoiceField } from '../ui/choice-field.js'
import { PanelDisclosure } from '../ui/disclosure.js'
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
    <PanelDisclosure title="Email styles">
      {theme.styles.map((group, gi) => (
        <PanelDisclosure
          key={group.id ?? group.title}
          title={getPanelTitle(group)}>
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
                <ChoiceField
                  key={ii}
                  label={label}
                  value={String(input.value ?? 'default')}
                  onChange={value => change(value === 'default' ? '' : value)}
                  options={[
                    ['default', 'Default'],
                    ...Object.entries(input.options)
                  ]}
                />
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
        </PanelDisclosure>
      ))}
      <TextField
        value={theme.css ?? ''}
        onChange={css => setGlobalCssInjected(editor, css)}>
        <Label>Custom email CSS</Label>
        <TextArea />
      </TextField>
    </PanelDisclosure>
  )
}
