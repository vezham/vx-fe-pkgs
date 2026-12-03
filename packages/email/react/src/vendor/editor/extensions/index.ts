import { type AnyExtension, Extension } from '@tiptap/core';
import type { BlockquoteOptions } from '@tiptap/extension-blockquote';
import type { BulletListOptions } from '@tiptap/extension-bullet-list';
import type { CodeOptions } from '@tiptap/extension-code';
import type { HardBreakOptions } from '@tiptap/extension-hard-break';
import type { ItalicOptions } from '@tiptap/extension-italic';
import type { ListItemOptions } from '@tiptap/extension-list-item';
import type { OrderedListOptions } from '@tiptap/extension-ordered-list';
import type { ParagraphOptions } from '@tiptap/extension-paragraph';
import type { StrikeOptions } from '@tiptap/extension-strike';
import { UndoRedo, type UndoRedoOptions } from '@tiptap/extensions';
import TipTapStarterKit, {
  type StarterKitOptions as TipTapStarterKitOptions,
} from '@tiptap/starter-kit';
import type { AlignmentOptions } from './alignment-attribute.js';
import { AlignmentAttribute } from './alignment-attribute.js';
import { Blockquote } from './blockquote.js';
import type { BodyOptions } from './body.js';
import { Body } from './body.js';
import type { BoldOptions } from './bold.js';
import { Bold } from './bold.js';
import { BulletList } from './bullet-list.js';
import type { EditorButtonOptions } from './button.js';
import { Button } from './button.js';
import type { ClassAttributeOptions } from './class-attribute.js';
import { ClassAttribute } from './class-attribute.js';
import { Code } from './code.js';
import type { CodeBlockPrismOptions } from './code-block.js';
import { CodeBlockPrism } from './code-block.js';
import {
  ColumnsColumn,
  FourColumns,
  ThreeColumns,
  TwoColumns,
} from './columns.js';
import type { ContainerOptions } from './container.js';
import { Container } from './container.js';
import type { DivOptions } from './div.js';
import { Div } from './div.js';
import type { DividerOptions } from './divider.js';
import { Divider } from './divider.js';
import { FocusScopes, type FocusScopesOptions } from './focus-scopes.js';
import type { GlobalContentOptions } from './global-content.js';
import { GlobalContent } from './global-content.js';
import { HardBreak } from './hard-break.js';
import type { HeadingOptions } from './heading.js';
import { Heading } from './heading.js';
import { Italic } from './italic.js';
import type { LinkOptions } from './link.js';
import { Link } from './link.js';
import { ListItem } from './list-item.js';
import type { MaxNestingOptions } from './max-nesting.js';
import { MaxNesting } from './max-nesting.js';
import { OrderedList } from './ordered-list.js';
import { Paragraph } from './paragraph.js';
import { PreservedStyle } from './preserved-style.js';
import type { PreviewTextOptions } from './preview-text.js';
import { PreviewText } from './preview-text.js';
import type { SectionOptions } from './section.js';
import { Section } from './section.js';
import { Strike } from './strike.js';
import type { StyleAttributeOptions } from './style-attribute.js';
import { StyleAttribute } from './style-attribute.js';
import type { SupOptions } from './sup.js';
import { Sup } from './sup.js';
import type { TableCellOptions, TableOptions, TableRowOptions } from './table.js';
import { Table, TableCell, TableHeader, TableRow } from './table.js';
import { Text } from './text.js';
import { TrailingNode, type TrailingNodeOptions } from './trailing-node.js';
import type { UnderlineOptions } from './underline.js';
import { Underline } from './underline.js';
import type { UppercaseOptions } from './uppercase.js';
import { Uppercase } from './uppercase.js';

export * from './alignment-attribute.js';
export * from './blockquote.js';
export * from './body.js';
export * from './bold.js';
export * from './bullet-list.js';
export * from './button.js';
export * from './class-attribute.js';
export * from './code.js';
export * from './code-block.js';
export * from './columns.js';
export * from './container.js';
export * from './div.js';
export * from './divider.js';
export * from './focus-scopes.js';
export * from './global-content.js';
export * from './hard-break.js';
export * from './heading.js';
export * from './italic.js';
export * from './link.js';
export * from './list-item.js';
export * from './max-nesting.js';
export * from './ordered-list.js';
export * from './paragraph.js';
export * from './preserved-style.js';
export * from './preview-text.js';
export * from './section.js';
export * from './strike.js';
export * from './style-attribute.js';
export * from './sup.js';
export * from './table.js';
export * from './text.js';
export * from './trailing-node.js';
export * from './underline.js';
export * from './uppercase.js';

const starterKitExtensions: Record<string, AnyExtension> = {
  CodeBlockPrism,
  Code,
  TwoColumns,
  ThreeColumns,
  FourColumns,
  Container,
  ColumnsColumn,
  Paragraph,
  BulletList,
  OrderedList,
  Blockquote,
  ListItem,
  HardBreak,
  Italic,
  PreviewText,
  TrailingNode,
  Bold,
  Strike,
  Heading,
  Divider,
  Link,
  Sup,
  Underline,
  Uppercase,
  PreservedStyle,
  Table,
  TableRow,
  TableCell,
  TableHeader,
  Body,
  Div,
  Button,
  Section,
  GlobalContent,
  Text,
  AlignmentAttribute,
  StyleAttribute,
  ClassAttribute,
  MaxNesting,
  UndoRedo,
  FocusScopes,
};

export type StarterKitOptions = {
  CodeBlockPrism: Partial<CodeBlockPrismOptions> | false;
  Code: Partial<CodeOptions> | false;
  TwoColumns: Partial<Record<string, never>> | false;
  ThreeColumns: Partial<Record<string, never>> | false;
  FourColumns: Partial<Record<string, never>> | false;
  ColumnsColumn: Partial<Record<string, never>> | false;
  Paragraph: Partial<ParagraphOptions> | false;
  BulletList: Partial<BulletListOptions> | false;
  OrderedList: Partial<OrderedListOptions> | false;
  TrailingNode: Partial<TrailingNodeOptions> | false;
  Blockquote: Partial<BlockquoteOptions> | false;
  ListItem: Partial<ListItemOptions> | false;
  HardBreak: Partial<HardBreakOptions> | false;
  Italic: Partial<ItalicOptions> | false;
  PreviewText: Partial<PreviewTextOptions> | false;
  Bold: Partial<BoldOptions> | false;
  Strike: Partial<StrikeOptions> | false;
  Heading: Partial<HeadingOptions> | false;
  Divider: Partial<DividerOptions> | false;
  Link: Partial<LinkOptions> | false;
  Sup: Partial<SupOptions> | false;
  Underline: Partial<UnderlineOptions> | false;
  Uppercase: Partial<UppercaseOptions> | false;
  PreservedStyle: Partial<Record<string, never>> | false;
  Table: Partial<TableOptions> | false;
  TableRow: Partial<TableRowOptions> | false;
  TableCell: Partial<TableCellOptions> | false;
  TableHeader: Partial<Record<string, any>> | false;
  Body: Partial<BodyOptions> | false;
  Container: Partial<ContainerOptions> | false;
  Div: Partial<DivOptions> | false;
  Text: Record<string, never> | false;
  Button: Partial<EditorButtonOptions> | false;
  Section: Partial<SectionOptions> | false;
  GlobalContent: Partial<GlobalContentOptions> | false;
  AlignmentAttribute: Partial<AlignmentOptions> | false;
  StyleAttribute: Partial<StyleAttributeOptions> | false;
  ClassAttribute: Partial<ClassAttributeOptions> | false;
  MaxNesting: Partial<MaxNestingOptions> | false;
  UndoRedo: Partial<UndoRedoOptions> | false;
  FocusScopes: Partial<FocusScopesOptions> | false;
  TiptapStarterKit: Partial<TipTapStarterKitOptions> | false;
};

export const StarterKit = Extension.create<StarterKitOptions>({
  name: 'vezhamEmailStarterKit',

  addOptions() {
    return {
      TiptapStarterKit: {},
      CodeBlockPrism: {
        defaultLanguage: 'javascript',
        HTMLAttributes: {
          class: 'prism node-codeBlock',
        },
      },
      TrailingNode: {
        node: 'paragraph',
        appendTo: ['container', 'section', 'columnsColumn'],
      },
      Code: {
        HTMLAttributes: {
          class: 'node-inlineCode',
          spellcheck: 'false',
        },
      },
      TwoColumns: {},
      ThreeColumns: {},
      FourColumns: {},
      ColumnsColumn: {},
      Paragraph: {
        HTMLAttributes: {
          class: 'node-paragraph',
        },
      },
      BulletList: {
        HTMLAttributes: {
          class: 'node-list node-bulletList',
        },
      },
      OrderedList: {
        HTMLAttributes: {
          class: 'node-list node-orderedList',
        },
      },
      Blockquote: {
        HTMLAttributes: {
          class: 'node-blockquote',
        },
      },
      ListItem: {
        HTMLAttributes: {
          class: 'node-listItem',
        },
      },
      HardBreak: {},
      Italic: {},
      PreviewText: {},
      Bold: {},
      Strike: {},
      Heading: {},
      Divider: {},
      Link: { openOnClick: false, HTMLAttributes: { class: 'node-link' } },
      Sup: {},
      Underline: {},
      Uppercase: {},
      PreservedStyle: {},
      Table: {},
      TableRow: {},
      TableCell: {},
      TableHeader: {},
      Body: {},
      Container: {},
      Div: {},
      Button: {},
      Section: {},
      GlobalContent: {},
      AlignmentAttribute: {
        types: [
          'heading',
          'paragraph',
          'image',
          'blockquote',
          'codeBlock',
          'bulletList',
          'orderedList',
          'listItem',
          'button',
          'youtube',
          'twitter',
          'table',
          'tableRow',
          'tableCell',
          'tableHeader',
          'columnsColumn',
        ],
      },
      StyleAttribute: {
        types: [
          'heading',
          'paragraph',
          'image',
          'blockquote',
          'codeBlock',
          'bulletList',
          'orderedList',
          'listItem',
          'button',
          'youtube',
          'twitter',
          'horizontalRule',
          'footer',
          'section',
          'div',
          'body',
          'table',
          'tableRow',
          'tableCell',
          'tableHeader',
          'columnsColumn',
          'link',
        ],
      },
      Text: {},
      ClassAttribute: {
        types: [
          'heading',
          'paragraph',
          'image',
          'blockquote',
          'bulletList',
          'orderedList',
          'listItem',
          'button',
          'youtube',
          'twitter',
          'horizontalRule',
          'footer',
          'section',
          'div',
          'body',
          'table',
          'tableRow',
          'tableCell',
          'tableHeader',
          'columnsColumn',
          'link',
        ],
      },
      MaxNesting: {
        maxDepth: 50,
        nodeTypes: ['section', 'bulletList', 'orderedList'],
      },
      UndoRedo: {},
      FocusScopes: {},
    };
  },

  addExtensions() {
    const extensions: AnyExtension[] = [];

    if (this.options.TiptapStarterKit !== false) {
      extensions.push(
        TipTapStarterKit.configure({
          // Collaboration extensions handle history separately.
          undoRedo: false,
          heading: false,
          link: false,
          underline: false,
          trailingNode: false,
          bold: false,
          italic: false,
          strike: false,
          code: false,
          paragraph: false,
          bulletList: false,
          orderedList: false,
          listItem: false,
          blockquote: false,
          hardBreak: false,
          gapcursor: false,
          codeBlock: false,
          text: false,
          horizontalRule: false,
          dropcursor: {
            color: '#61a8f8',
            class: 'rounded-full animate-[fade-in_300ms_ease-in-out] !z-40',
            width: 4,
          },
          ...this.options.TiptapStarterKit,
        }),
      );
    }

    for (const [name, extension] of Object.entries(starterKitExtensions)) {
      const key = name as keyof StarterKitOptions;
      const extensionOptions = this.options[key];
      if (extensionOptions !== false) {
        extensions.push(
          (extension as AnyExtension).configure(extensionOptions),
        );
      }
    }

    return extensions;
  },
});
