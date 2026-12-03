import { EmailComposer } from '@vezham/email-react/editor'
import { extendTheme } from '@vezham/email-react/editor/extensions'

const customTheme = extendTheme('basic', {
  body: { backgroundColor: '#f8f4ff' },
  container: { backgroundColor: '#ffffff', borderRadius: '8px' },
  h1: { color: '#6d28d9' },
  h2: { color: '#7c3aed' },
  h3: { color: '#8b5cf6' },
  link: { color: '#7c3aed' },
  button: {
    backgroundColor: '#7c3aed',
    color: '#ffffff',
    borderRadius: '6px'
  }
})

export const Example = (props: { editable?: boolean }) => {
  return (
    <EmailComposer
      initialContent={
        '<h2>Welcome to our newsletter</h2><p>See what changed in your workspace this week.</p>'
      }
      theme={customTheme}
      {...props}
    />
  )
}
