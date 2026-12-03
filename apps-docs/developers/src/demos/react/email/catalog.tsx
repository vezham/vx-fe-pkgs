import type { EmailExample } from './render-example'

const components = import.meta.glob<{ Example: EmailExample }>(
  './components/*.tsx'
)
const templates = import.meta.glob<{ Example: EmailExample }>([
  './templates/*/*.tsx',
  '!./templates/**/*-fonts.tsx'
])

const entries = [...Object.entries(components), ...Object.entries(templates)]

export const emailExamples = Object.fromEntries(
  entries.map(([file, load]) => {
    const isTemplate = file.startsWith('./templates/')
    const title = file
      .slice(file.lastIndexOf('/') + 1)
      .replace('.tsx', '')
      .replace(/-/g, ' ')
    const name = file
      .replace('./components/', 'email-component-')
      .replace('./templates/', 'email-template-')
      .replace('.tsx', '')
      .replace(/\//g, '-')
    return [
      name,
      {
        file,
        loader: async () => {
          const [{ Example }, { renderExample }] = await Promise.all([
            load(),
            import('./render-example')
          ])
          return renderExample(Example, title, isTemplate)
        }
      }
    ] as const
  })
)
