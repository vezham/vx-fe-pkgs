import { type ComponentType, createElement } from 'react'

import { EmailPreview, EmailWorkbench } from '@vezham/email-react/preview'
import { render } from '@vezham/email-react/render'

export type EmailExample = ComponentType<Record<string, unknown>> & {
  PreviewProps?: Record<string, unknown>
}

export const renderExample = async (
  Example: EmailExample,
  title: string,
  isTemplate: boolean
) => {
  if (isTemplate) {
    const template = {
      title,
      initialProps: Example.PreviewProps ?? {},
      element: (props: Record<string, unknown>) => createElement(Example, props)
    }
    return () => (
      <div className="w-full">
        <EmailWorkbench templates={[template]} />
      </div>
    )
  }
  const html = await render(createElement(Example))
  return () => (
    <div className="w-full">
      <EmailPreview title={title} html={html} />
    </div>
  )
}
