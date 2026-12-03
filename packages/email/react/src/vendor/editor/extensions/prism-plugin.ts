import { findChildren } from '@tiptap/core';
import type { Node } from '@tiptap/pm/model';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import { Prism } from '../../components/code-block/prism.js';
import { codeBlockThemes } from './code-block-email.js';

export function PrismPlugin({name, defaultLanguage, defaultTheme}: {name: string; defaultLanguage: string; defaultTheme: string}) {
  function decorate(doc: Node) {
    const ranges: Decoration[] = [];
    for (const {node, pos} of findChildren(doc, node => node.type.name === name)) {
      const language = String(node.attrs.language || defaultLanguage);
      const grammar = Prism.languages[language];
      if (!grammar) continue;
      const theme = codeBlockThemes[String(node.attrs.theme || defaultTheme)];
      let offset = pos + 1;
      function walk(tokens: ReturnType<typeof Prism.tokenize>, parentColor?: string) {
        for (const token of tokens) {
          if (typeof token === 'string') {
            if (parentColor && token.length) ranges.push(Decoration.inline(offset, offset + token.length, {style: 'color:' + parentColor}));
            offset += token.length;
          } else {
            const style = theme?.[token.type as keyof typeof theme];
            const color = style?.color ?? parentColor;
            walk(Array.isArray(token.content) ? token.content : [token.content], color);
          }
        }
      }
      walk(Prism.tokenize(node.textContent, grammar));
    }
    return DecorationSet.create(doc,ranges);
  }
  const key = new PluginKey<DecorationSet>('emailCodeHighlight');
  return new Plugin<DecorationSet>({key,state:{
    init:(_, state)=>decorate(state.doc),
    apply:(tr, previous)=>tr.docChanged ? decorate(tr.doc) : previous
  }, props:{decorations:state=>key.getState(state)}});
}
