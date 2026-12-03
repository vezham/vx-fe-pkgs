import { EmailComposer } from '@vezham/email-react/editor'

const readImage = (file: File) =>
  new Promise<{ url: string }>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve({ url: reader.result })
        : reject(new Error('Unable to read image'))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })

export const Example = (props: { editable?: boolean }) => {
  return (
    <EmailComposer
      initialContent={'<h2>Photo update</h2><p>Add an image to this issue.</p>'}
      uploadImage={readImage}
      {...props}
    />
  )
}
