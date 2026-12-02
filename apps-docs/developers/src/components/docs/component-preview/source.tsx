import {
  Children,
  type ComponentProps,
  Fragment,
  type ReactElement,
  type ReactNode,
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState
} from 'react'

import { CodeBlock, Pre } from '@vezham/docs-react/components/codeblock'
import { Button, Tabs } from '@vezham/react-v3'

const COLLAPSED_HEIGHT = 840

const PreviewCodeBlock = ({
  children,
  className,
  isTabbed = false,
  highlightedHtml,
  ...props
}: ComponentProps<typeof CodeBlock> & {
  isTabbed?: boolean
  highlightedHtml?: string
}) => {
  const figure = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const collapsePosition = useRef<number | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [canExpand, setCanExpand] = useState(false)
  const sourceId = useId()

  useEffect(() => {
    const element = figure.current
    if (!element) return
    let active = true
    const measure = () => {
      if (active) setCanExpand(element.scrollHeight > COLLAPSED_HEIGHT)
    }
    if (typeof ResizeObserver === 'undefined') {
      queueMicrotask(measure)
      return () => {
        active = false
      }
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => {
      active = false
      observer.disconnect()
    }
  }, [])

  useLayoutEffect(() => {
    const previousTop = collapsePosition.current
    collapsePosition.current = null
    if (expanded || previousTop === null || !toggle.current) return
    // vx-bot/NOTE: Keep the clicked control in place when the full source shrinks.
    const delta = toggle.current.getBoundingClientRect().top - previousTop
    if (Math.abs(delta) > 1)
      window.scrollBy({ top: delta, behavior: 'instant' })
  }, [expanded])

  return (
    <div className="relative [overflow-anchor:none]">
      <div
        className={[
          expanded ? 'pb-10' : 'overflow-clip',
          canExpand && !expanded
            ? '[mask-image:linear-gradient(to_bottom,#000_75%,transparent)]'
            : ''
        ].join(' ')}
        style={{ maxHeight: expanded ? undefined : COLLAPSED_HEIGHT }}>
        <CodeBlock
          {...props}
          ref={figure}
          data-line-numbers
          className={`${className ?? ''} bg-background m-0 shadow-none ${isTabbed ? 'rounded-none border-0' : 'rounded-xl'}`}
          viewportProps={{
            id: sourceId,
            'aria-label': 'Example source code',
            className: 'max-h-none'
          }}>
          {highlightedHtml ? (
            <Pre>
              <code dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
            </Pre>
          ) : (
            <Pre>{children}</Pre>
          )}
        </CodeBlock>
      </div>
      {canExpand && (
        <Button
          ref={toggle}
          aria-controls={sourceId}
          aria-expanded={expanded}
          className="bg-surface absolute right-1/2 bottom-2 translate-x-1/2 text-xs shadow-sm shadow-black/5"
          size="sm"
          variant="tertiary"
          onPress={() => {
            if (expanded && toggle.current)
              collapsePosition.current =
                toggle.current.getBoundingClientRect().top
            setExpanded(value => !value)
          }}>
          {expanded ? 'Show less' : 'Show more'}
        </Button>
      )}
    </div>
  )
}

export const LivePreviewSource = ({
  code,
  isTabbed = false
}: {
  code: string
  isTabbed?: boolean
}) => {
  const [highlighted, setHighlighted] = useState<{
    code: string
    html: string
  }>()
  useEffect(() => {
    let active = true
    void import('shiki/bundle/web')
      .then(async ({ codeToHtml }) => {
        const html = await codeToHtml(code, {
          lang: 'tsx',
          defaultColor: false,
          themes: { light: 'github-light', dark: 'github-dark' }
        })
        const content = /<code[^>]*>([\s\S]*?)<\/code>/.exec(html)?.[1]
        if (active && content) setHighlighted({ code, html: content })
      })
      .catch(() => {
        // vx-bot/NOTE: Keep the plain-text code available if highlighting cannot load.
      })
    return () => {
      active = false
    }
  }, [code])
  const occurrences = new Map<string, number>()
  const lines = code.split('\n').map(line => {
    const occurrence = occurrences.get(line) ?? 0
    occurrences.set(line, occurrence + 1)
    return { line, key: JSON.stringify([line, occurrence]) }
  })
  return (
    <PreviewCodeBlock
      isTabbed={isTabbed}
      highlightedHtml={
        highlighted?.code === code ? highlighted.html : undefined
      }>
      <code>
        {lines.map(({ line, key }, index) => (
          <Fragment key={key}>
            <span className="line">{line}</span>
            {index < lines.length - 1 ? '\n' : null}
          </Fragment>
        ))}
      </code>
    </PreviewCodeBlock>
  )
}

const flattenSource = (children: ReactNode, prefix = ''): ReactNode[] =>
  Children.toArray(children).flatMap(child => {
    // vx-bot/NOTE: MDX wraps fenced files in fragments, so flatten them before grouping.
    if (
      isValidElement<{ children?: ReactNode }>(child) &&
      child.type === Fragment
    )
      return flattenSource(child.props.children, `${prefix}${child.key}/`)
    return [
      isValidElement(child)
        ? cloneElement(child, { key: `${prefix}${child.key}` })
        : child
    ]
  })

export const PreviewSource = ({
  children,
  liveCode
}: {
  children?: ReactNode
  liveCode?: string
}) => {
  const nodes = flattenSource(children)
  const files = nodes.filter(
    (child): child is ReactElement<ComponentProps<typeof CodeBlock>> =>
      isValidElement(child)
  )

  if (files.length < 2 && liveCode) return <LivePreviewSource code={liveCode} />

  if (files.length < 2)
    return nodes.map(child =>
      isValidElement<ComponentProps<typeof CodeBlock>>(child) ? (
        <PreviewCodeBlock key={child.key} {...child.props} />
      ) : (
        child
      )
    )

  return (
    <>
      {nodes.filter(child => !isValidElement(child))}
      <Tabs
        defaultSelectedKey={`file-${files[0]?.key}`}
        variant="primary"
        className="bg-background gap-0 overflow-hidden rounded-xl border">
        <div className="min-w-0 border-b px-2 py-1.5">
          <Tabs.ListContainer className="w-fit max-w-full rounded-full">
            <Tabs.List aria-label="Source files" className="p-0.5">
              {files.map((file, index) => (
                <Tabs.Tab
                  key={file.key}
                  id={`file-${file.key}`}
                  className="h-7 w-auto px-2.5 text-xs font-normal whitespace-nowrap">
                  {file.props.title || `File ${index + 1}`}
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
        </div>
        {files.map((file, index) => (
          <Tabs.Panel
            key={file.key}
            id={`file-${file.key}`}
            className="m-0 min-w-0 p-0">
            {index === 0 && liveCode ? (
              <LivePreviewSource code={liveCode} isTabbed />
            ) : (
              <PreviewCodeBlock
                {...file.props}
                title={undefined}
                icon={undefined}
                isTabbed
              />
            )}
          </Tabs.Panel>
        ))}
      </Tabs>
    </>
  )
}
