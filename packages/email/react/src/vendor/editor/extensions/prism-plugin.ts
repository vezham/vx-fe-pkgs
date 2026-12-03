import { findChildren } from '@tiptap/core'
import type { Node } from '@tiptap/pm/model'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'
import type { TokenStream, hooks } from 'prismjs'

import { Prism } from '../../components/code-block/prism.js'
import { codeBlockThemes } from './code-block-email.js'

const tokenize = (code: string, requested: string) => {
  const language =
    Object.hasOwn(Prism.languages, requested) &&
    typeof Prism.languages[requested] === 'object'
      ? requested
      : 'javascript'
  const env: hooks.TokenizeEnvironment & { tokens?: TokenStream } = {
    code, language, grammar: Prism.languages[language]
  }
  try {
    Prism.hooks.run('before-tokenize', env)
    env.tokens = Prism.tokenize(env.code, env.grammar)
    Prism.hooks.run('after-tokenize', env)
    return env.tokens
  } catch {
    return undefined
  }
}

export const PrismPlugin = ({ name, defaultLanguage, defaultTheme }: {
  name: string
  defaultLanguage: string
  defaultTheme: string
}) => {
  const decorate = (doc: Node) => {
    const ranges: Decoration[] = []
    for (const { node, pos } of findChildren(doc, node => node.type.name === name)) {
      const tokens = tokenize(node.textContent, String(node.attrs.language || defaultLanguage))
      if (!tokens) continue
      const theme = codeBlockThemes[String(node.attrs.theme || defaultTheme)]
      let offset = pos + 1
      const walk = (stream: TokenStream, classes: string[], color?: string) => {
        if (typeof stream === 'string') {
          if (stream.length && classes.length) {
            ranges.push(Decoration.inline(offset, offset + stream.length, {
              class: classes.join(' '),
              ...(color && { style: 'color:' + color })
            }))
          }
          offset += stream.length
        } else if (Array.isArray(stream)) {
          for (const token of stream) walk(token, classes, color)
        } else {
          walk(stream.content, [...classes, 'token', stream.type].concat(stream.alias ?? []),
            theme?.[stream.type]?.color ?? color)
        }
      }
      walk(tokens, [])
    }
    return DecorationSet.create(doc, ranges)
  }
  const key = new PluginKey<DecorationSet>('emailCodeHighlight')
  return new Plugin<DecorationSet>({
    key,
    state: {
      init: (_, state) => decorate(state.doc),
      apply: (tr, previous) => tr.docChanged ? decorate(tr.doc) : previous
    },
    props: { decorations: state => key.getState(state) }
  })
}
