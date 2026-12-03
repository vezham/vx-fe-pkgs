import { Node } from '@tiptap/core';

export interface PreviewTextOptions {
  HTMLAttributes: Record<string, unknown>;
}

export const PreviewText = Node.create<PreviewTextOptions>({
  name: 'previewText',

  group: 'block',

  selectable: false,
  draggable: false,
  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  addStorage() {
    return {
      previewText: null,
    };
  },

  renderHTML() {
    return ['div', { style: 'display: none' }];
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-skip-in-text="true"]',
        getAttrs: (node) => {
          if (typeof node === 'string') {
            return false;
          }
          const element = node as HTMLElement;

          // Extract and store preview text directly
          let directText = '';
          for (const child of element.childNodes) {
            if (child.nodeType === 3) {
              // Read direct text nodes to skip the nested inbox-preview padding.
              directText += child.textContent || '';
            }
          }
          const cleanText = directText.trim();

          if (cleanText) {
            this.storage.previewText = cleanText;
          }

          return false; // Don't create a node
        },
      },
      // preheader class parsing
      {
        tag: 'span.preheader',
        getAttrs: (node) => {
          if (typeof node === 'string') {
            return false;
          }
          const element = node as HTMLElement;
          const preheaderText = element.textContent?.trim();

          if (preheaderText) {
            this.storage.previewText = preheaderText;
          }

          return false; // Don't create a node, just extract to storage
        },
      },
    ];
  },
});
