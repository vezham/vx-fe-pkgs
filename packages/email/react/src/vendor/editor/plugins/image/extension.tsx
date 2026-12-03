import { Img, Link } from '../../../components/index.js';
import { EmailNode } from '../../core/serializer/email-node.js';
import { createImageFileHandlerPlugin } from './file-handler.js';
import type { UseEditorImageOptions } from './types.js';
import { executeUploadFlow } from './upload-flow.js';

export function createImageExtension(options: Partial<UseEditorImageOptions> = {}) {
  return EmailNode.create({
    name: 'image',
    group: 'block',
    atom: true,
    draggable: true,

    addAttributes() {
      return {
        src: { default: '' },
        alt: { default: '' },
        width: { default: 'auto' },
        height: { default: 'auto' },
        alignment: { default: 'center' },
        href: { default: null },
      };
    },

    parseHTML() {
      return [{ tag: 'img[src]' }];
    },

    renderHTML({ HTMLAttributes }) {
      return ['img', HTMLAttributes];
    },

    addCommands() {
      return {
        setImage:
          (attrs) =>
          ({ commands }) => {
            return commands.insertContent({
              type: this.name,
              attrs,
            });
          },

        uploadImage:
          () =>
          ({ editor }) => {
            const uploadImage = options.uploadImage;
            if (!uploadImage) return false;
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = () => {
              const file = input.files?.[0];
              if (file) {
                void executeUploadFlow({
                  editor,
                  file,
                  uploadImage,
                });
              }
            };
            input.click();
            return true;
          },
      };
    },

    addProseMirrorPlugins() {
      const { editor } = this;

      return options.uploadImage ? [createImageFileHandlerPlugin(editor, options.uploadImage)] : [];
    },

    renderToEmail: ({ node, style }) => {
      const img = (
        <Img
          alt={node.attrs?.alt ?? ''}
          height={
            node.attrs?.height === 'auto' ? undefined : node.attrs?.height
          }
          src={node.attrs?.src ?? ''}
          style={style}
          width={node.attrs?.width === 'auto' ? undefined : node.attrs?.width}
        />
      );

      if (node.attrs?.href) {
        return <Link href={node.attrs.href}>{img}</Link>;
      }

      return img;
    },
  });
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    image: {
      setImage: (attrs: {
        src: string;
        alt?: string;
        width?: string;
        height?: string;
        alignment?: string;
        href?: string;
      }) => ReturnType;
      uploadImage: () => ReturnType;
    };
  }
}
