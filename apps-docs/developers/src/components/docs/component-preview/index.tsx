import { Sliders } from '@gravity-ui/icons'
import {
  type CSSProperties,
  Component,
  type ReactNode,
  Suspense,
  type SyntheticEvent,
  lazy,
  useEffect,
  useId,
  useRef,
  useState
} from 'react'

import { Code, Eye } from '@vezham/icons-react'
import { Button, Tabs } from '@vezham/react-v3'

import { demos as ossDemos } from '@src/demos/heroui'
import { proDemos } from '@src/demos/heroui-pro'
import { controlledSources } from '@src/demos/heroui/controlled-sources'
import { reactDemos } from '@src/demos/react'
import { emailExamples } from '@src/demos/react/email/catalog'
import { isolatedDemos } from '@src/demos/react/isolated'

import { additionalControls } from './additional-controls'
import { PreviewControls } from './controls'
import {
  type DemoControlValues,
  type DemoControls,
  getChangedProps,
  getInitialControlValues,
  renderDemoSource,
  setControlValue
} from './demo-controls'
import { IsolatedFrame } from './isolated-frame'
import { PreviewSource } from './source'

const demos = { ...ossDemos, ...proDemos, ...reactDemos, ...emailExamples }

type Props = {
  children?: ReactNode
  name: string
  align?: 'center' | 'start' | 'end'
  isBgSolid?: boolean
  minHeight?: string
  style?: CSSProperties
}

type BoundaryProps = {
  children: ReactNode
  onRetry: () => void
}

class PreviewBoundary extends Component<BoundaryProps, { failed: boolean }> {
  override state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  override render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="flex flex-col items-center gap-3 text-sm">
        <p>This preview could not load.</p>
        <Button variant="secondary" onPress={this.props.onRetry}>
          Retry preview
        </Button>
      </div>
    )
  }
}

const createDemo = (entry: (typeof demos)[string]) =>
  lazy(async () => ({ default: await entry.loader() }))

const previews: Partial<Record<string, ReturnType<typeof createDemo>>> =
  Object.fromEntries(
    Object.entries(demos).map(([name, entry]) => [name, createDemo(entry)])
  )

const preventPlaceholderNavigation = (event: SyntheticEvent) => {
  const target = event.target
  if (
    target instanceof Element &&
    target.closest('a')?.getAttribute('href') === '#'
  )
    event.preventDefault()
}

export const ComponentPreview = (props: Props) => (
  <ComponentPreviewContent key={props.name} {...props} />
)

const usePreviewVisibility = () => {
  const container = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = container.current
    if (!element) return
    if (typeof IntersectionObserver === 'undefined') {
      let active = true
      queueMicrotask(() => {
        if (active) setVisible(true)
      })
      return () => {
        active = false
      }
    }
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(item => item.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return { container, visible }
}

const usePreviewSource = (name: string, hasControls: boolean) => {
  const [source, setSource] = useState<{ name: string; code: string }>()
  useEffect(() => {
    const load =
      controlledSources[name] ??
      (additionalControls[name]
        ? () => additionalControls[name].source().then(module => module.default)
        : undefined)
    if (!hasControls || !load) return
    let active = true
    void load()
      .then(code => {
        if (active)
          setSource({
            name,
            code: code.replace(/^\/\/ vx-bot\/INFO:[^\n]*\n/, '')
          })
      })
      .catch(() => {
        // vx-bot/NOTE: Keep the existing static source if the source module cannot load.
      })
    return () => {
      active = false
    }
  }, [name, hasControls])
  return source
}

const PreviewExample = ({
  visible,
  isolated,
  Demo,
  name,
  attempt,
  retry,
  controls,
  values,
  interacted
}: {
  visible: boolean
  isolated: (typeof isolatedDemos)[string] | undefined
  Demo: ReturnType<typeof createDemo> | undefined
  name: string
  attempt: number
  retry: () => void
  controls: DemoControls | undefined
  values: DemoControlValues
  interacted: ReadonlySet<string>
}) => {
  if (visible && isolated)
    return (
      <IsolatedFrame
        name={name}
        title={isolated.title}
        search={isolated.search}
        values={
          controls ? getChangedProps(controls, values, interacted) : undefined
        }
      />
    )
  if (!visible || !Demo)
    return (
      <p role="status" className="text-muted text-sm">
        {Demo ? 'Loading example…' : 'Example unavailable.'}
      </p>
    )
  return (
    <PreviewBoundary key={`${name}:${attempt}`} onRetry={retry}>
      <Suspense
        fallback={
          <p role="status" className="text-muted text-sm">
            Loading example…
          </p>
        }>
        <Demo
          key={
            name === 'color-picker-basic'
              ? String(values.defaultValue ?? '')
              : undefined
          }
          {...(controls ? getChangedProps(controls, values, interacted) : {})}
        />
      </Suspense>
    </PreviewBoundary>
  )
}

const ComponentPreviewContent = ({
  children,
  name,
  align = 'center',
  isBgSolid,
  minHeight,
  style
}: Props) => {
  const { container, visible } = usePreviewVisibility()
  const [attempt, setAttempt] = useState(0)
  const [controlsOpen, setControlsOpen] = useState(false)
  const [interacted, setInteracted] = useState<ReadonlySet<string>>(
    () => new Set()
  )
  const [codeVisited, setCodeVisited] = useState(false)
  const controlsId = useId()
  const controls =
    ossDemos[name]?.controls ?? additionalControls[name]?.controls
  const [values, setValues] = useState(() =>
    controls ? getInitialControlValues(controls) : {}
  )
  const source = usePreviewSource(name, !!controls)
  const Demo = previews[name]
  const isolated = isolatedDemos[name]
  const retry = () => {
    const entry = demos[name]
    if (!entry) return
    previews[name] = createDemo(entry)
    setAttempt(value => value + 1)
  }

  return (
    <div
      ref={container}
      style={style}
      data-component-preview={name}
      className="not-prose my-6 min-w-0">
      <Tabs
        defaultSelectedKey="preview"
        className="gap-3"
        onSelectionChange={key => {
          if (key === 'code') setCodeVisited(true)
        }}>
        <Tabs.ListContainer className="w-fit max-w-full self-start rounded-full">
          <Tabs.List aria-label={`Example: ${name}`} className="p-0.5">
            <Tabs.Tab
              id="preview"
              className="h-7 w-auto gap-1.5 px-2.5 text-xs font-normal">
              <Eye size={14} aria-hidden="true" className="shrink-0" />
              Preview
              <Tabs.Indicator />
            </Tabs.Tab>
            <Tabs.Tab
              id="code"
              className="h-7 w-auto gap-1.5 px-2.5 text-xs font-normal">
              <Code size={14} aria-hidden="true" className="shrink-0" />
              Code
              <Tabs.Indicator />
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.ListContainer>
        <Tabs.Panel
          id="preview"
          shouldForceMount
          className="m-0 p-0 data-[inert]:hidden">
          <div
            className={
              controls
                ? 'relative flex min-h-[340px] flex-col overflow-hidden rounded-xl border sm:flex-row'
                : ''
            }>
            <div
              style={{ minHeight }}
              className={`relative isolate flex min-h-40 w-full min-w-0 overflow-x-auto ${controls ? '' : 'rounded-xl border'} ${isolated ? '' : 'p-6 sm:p-8'} ${isBgSolid ? 'bg-background' : ''} ${align === 'start' ? 'items-start justify-start' : align === 'end' ? 'items-end justify-end' : 'items-center justify-center'}`}
              onClickCapture={preventPlaceholderNavigation}
              onKeyDownCapture={event => {
                if (event.key === 'Enter') preventPlaceholderNavigation(event)
              }}>
              <PreviewExample
                visible={visible}
                isolated={isolated}
                Demo={Demo}
                name={name}
                attempt={attempt}
                retry={retry}
                controls={controls}
                values={values}
                interacted={interacted}
              />
            </div>
            {controls && (
              <PreviewControls
                id={controlsId}
                isOpen={controlsOpen}
                controls={controls}
                values={values}
                onChange={(key, value) => {
                  setInteracted(current => new Set(current).add(key))
                  setValues(current =>
                    setControlValue(controls, current, key, value)
                  )
                }}
                onReset={() => {
                  setInteracted(new Set())
                  setValues(getInitialControlValues(controls))
                }}
              />
            )}
            {controls && (
              <Button
                isIconOnly
                aria-label={controlsOpen ? 'Hide controls' : 'Show controls'}
                aria-controls={controlsId}
                aria-expanded={controlsOpen}
                className="absolute end-3 top-3 z-10 size-8 min-w-0 rounded-full"
                size="sm"
                variant={controlsOpen ? 'secondary' : 'ghost'}
                onPress={() => setControlsOpen(open => !open)}>
                <Sliders aria-hidden="true" className="size-4" />
              </Button>
            )}
          </div>
        </Tabs.Panel>
        <Tabs.Panel
          id="code"
          shouldForceMount
          className="m-0 min-w-0 p-0 data-[inert]:hidden">
          {codeVisited && (
            <PreviewSource
              liveCode={
                controls && source?.name === name
                  ? renderDemoSource(source.code, controls, values, interacted)
                  : undefined
              }>
              {children}
            </PreviewSource>
          )}
        </Tabs.Panel>
      </Tabs>
    </div>
  )
}
