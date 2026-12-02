import { createFileRoute } from '@tanstack/react-router'

import { createLocaleRouteOptions } from '@vezham/start/tanstack-docs'

import { i18n } from '@app/docs'

export const Route = createFileRoute('/{-$lang}')(
  createLocaleRouteOptions(i18n)
)
