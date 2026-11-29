import {
  CircleCheckFill,
  CircleXmarkFill,
  TriangleExclamationFill
} from '@gravity-ui/icons'
import { Icon } from '@iconify/react'
import { type ComponentProps, type ReactNode, use, useState } from 'react'

import { Callout } from '@vezham/docs-react/components/callout'
import {
  CodeBlock as DocsCodeBlock,
  Pre as DocsPre
} from '@vezham/docs-react/components/codeblock'
import { Tab, Tabs } from '@vezham/docs-react/components/tabs'
import { Button } from '@vezham/react-v3'

import { PageMetadata } from './page-metadata'

export { Callout, Tab, Tabs }

type Props = { children?: ReactNode; className?: string; label?: string }

export const StatusCheck = ({ children, className, label = 'Yes' }: Props) => (
  <span className={className}>
    <CircleCheckFill
      className="text-success inline-block size-[1em]"
      aria-label={children ? undefined : label}
      aria-hidden={children ? true : undefined}
    />
    {children}
  </span>
)
export const StatusCross = ({ children, className, label = 'No' }: Props) => (
  <span className={className}>
    <CircleXmarkFill
      className="text-danger inline-block size-[1em]"
      aria-label={children ? undefined : label}
      aria-hidden={children ? true : undefined}
    />
    {children}
  </span>
)
export const StatusWarning = ({
  children,
  className,
  label = 'Warning'
}: Props) => (
  <span className={className}>
    <TriangleExclamationFill
      className="text-warning inline-block size-[1em]"
      aria-label={children ? undefined : label}
      aria-hidden={children ? true : undefined}
    />
    {children}
  </span>
)
export const InlineIcon = ({
  icon,
  className
}: {
  icon: string
  className?: string
}) => (
  <Icon icon={`gravity-ui:${icon}`} className={className} aria-hidden="true" />
)
export { ComponentPreview } from '@components/docs/component-preview'
export { InstallTabs } from '@vezham/react/components/install-tabs'
export { DocsVideoPlayer as VideoPlayer } from './docs-video-player'

export {
  DocsImage,
  NativeImageHeroView,
  NativeTryOnDevice,
  NativeVideoPlayerView
} from './docs-media'

export {
  ComponentsCategory,
  ComponentsIndex,
  NativeComponentsCategory,
  NativeProComponentsCategory,
  ProComponentsCategory
} from './component-gallery'

export const CollapsibleCode = ({
  code,
  lang
}: {
  code: string
  lang?: string
}) => {
  return (
    <DocsCodeBlock
      data-line-numbers
      title={lang?.toUpperCase() ?? 'SOURCE'}
      className="my-4 rounded-xl shadow-none">
      <DocsPre>
        <code className={lang ? `language-${lang}` : undefined}>
          {code.trim()}
        </code>
      </DocsPre>
    </DocsCodeBlock>
  )
}

export const CopyPrompt = ({
  children,
  prompt
}: {
  children?: ReactNode
  prompt?: string
}) => {
  const [status, setStatus] = useState('Copy setup prompt')
  return (
    <div className="my-6 space-y-4 rounded-xl border p-6">
      {children}
      {prompt && (
        <Button
          variant="secondary"
          onPress={async () => {
            try {
              await navigator.clipboard.writeText(prompt)
              setStatus('Copied')
            } catch {
              setStatus('Select the prompt below to copy')
            }
          }}>
          {status}
        </Button>
      )}
      <details>
        <summary>View setup prompt</summary>
        <pre className="overflow-auto whitespace-pre-wrap">
          <code>{prompt}</code>
        </pre>
      </details>
      <span className="sr-only" role="status">
        {status}
      </span>
    </div>
  )
}

export const PRContributors = () => {
  const { github, platform } = use(PageMetadata)
  if (!github?.pull) return null
  const repo = platform === 'native' ? 'heroui-native' : 'heroui'
  return (
    <p>
      <a
        href={`https://github.com/heroui-inc/${repo}/pull/${github.pull}`}
        target="_blank"
        rel="noopener noreferrer">
        Contributors to pull request #{github.pull}
      </a>
    </p>
  )
}

export { RelatedComponents, RelatedShowcases } from './related-content'

export const HandPointUp = (props: ComponentProps<'span'>) => (
  <span {...props} aria-hidden="true">
    ↑
  </span>
)

export {
  ColorSectionFormField,
  ColorSectionPrimitive,
  ColorSectionSideBySide,
  ColorSectionStacked
} from './color-sections'
