import type { ComponentType } from 'react'

import { authDemos } from './auth'
import { layoutDemos } from './layouts'

export const reactDemos: Record<
  string,
  { loader: () => Promise<ComponentType>; file: string }
> = {
  ...authDemos,
  'email-editor-bubble-menu': {
    file: 'email/editor/bubble-menu.tsx',
    loader: () =>
      import('./email/editor/bubble-menu').then(module => module.Example)
  },
  'email-editor-slash-commands': {
    file: 'email/editor/slash-commands.tsx',
    loader: () =>
      import('./email/editor/slash-commands').then(module => module.Example)
  },
  'email-editor-column-layouts': {
    file: 'email/editor/column-layouts.tsx',
    loader: () =>
      import('./email/editor/column-layouts').then(module => module.Example)
  },
  'email-editor-buttons': {
    file: 'email/editor/buttons.tsx',
    loader: () =>
      import('./email/editor/buttons').then(module => module.Example)
  },
  'email-editor-email-theming': {
    file: 'email/editor/email-theming.tsx',
    loader: () =>
      import('./email/editor/email-theming').then(module => module.Example)
  },
  'email-editor-email-export': {
    file: 'email/editor/email-export.tsx',
    loader: () =>
      import('./email/editor/email-export').then(module => module.Example)
  },
  'email-editor-custom-extensions': {
    file: 'email/editor/custom-extensions.tsx',
    loader: () =>
      import('./email/editor/custom-extensions').then(module => module.Example)
  },
  'email-editor-image-upload': {
    file: 'email/editor/image-upload.tsx',
    loader: () =>
      import('./email/editor/image-upload').then(module => module.Example)
  },
  'email-composer': {
    file: 'email/composer.tsx',
    loader: () => import('./email/composer').then(module => module.Newsletter)
  },
  'react-install-tabs-default': {
    file: 'install-tabs/default.tsx',
    loader: () =>
      import('./install-tabs/default').then(module => module.Default)
  },
  'react-install-tabs-development': {
    file: 'install-tabs/development.tsx',
    loader: () =>
      import('./install-tabs/development').then(module => module.Development)
  },
  'react-bento-default': {
    file: 'bento/default.tsx',
    loader: () => import('./bento/default').then(module => module.Default)
  },
  'react-card-gallery-default': {
    file: 'card-gallery/default.tsx',
    loader: () =>
      import('./card-gallery/default').then(module => module.Default)
  },
  ...layoutDemos,
  'react-sidebar-group-default': {
    file: 'sidebar-group/default.tsx',
    loader: () =>
      import('./sidebar-group/default').then(module => module.Default)
  },
  'react-brand-channels': {
    file: 'brand/channels.tsx',
    loader: () =>
      import('./brand/channels').then(module => module.BrandChannels)
  },
  'react-brand-default': {
    file: 'brand/default.tsx',
    loader: () => import('./brand/default').then(module => module.Default)
  },
  'react-brand-link': {
    file: 'brand/link.tsx',
    loader: () => import('./brand/link').then(module => module.Link)
  },
  'react-brand-logo-sizes': {
    file: 'brand/logo-sizes.tsx',
    loader: () => import('./brand/logo-sizes').then(module => module.LogoSizes)
  },
  'react-video-player-default': {
    file: 'video-player/default.tsx',
    loader: () =>
      import('./video-player/default').then(module => module.Default)
  },
  'react-video-player-themed': {
    file: 'video-player/themed.tsx',
    loader: () => import('./video-player/themed').then(module => module.Themed)
  }
}
