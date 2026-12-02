import { createFileRoute } from '@tanstack/react-router'

import { createDocsMarkdownHandler } from '@vezham/start/runtime/docs'

import { getPlatformDocsRuntime } from '@components/docs/platform-docs'

export const Route = createFileRoute(
  '/{-$lang}/ui-notebook-platform/$platform/{$}.md'
)({
  server: {
    handlers: {
      GET: createDocsMarkdownHandler(getPlatformDocsRuntime)
    }
  }
})
