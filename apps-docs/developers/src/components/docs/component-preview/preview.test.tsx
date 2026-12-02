import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within
} from '@testing-library/react'
import { Fragment, Suspense, createElement } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import mdx from '@vezham/docs-react/mdx'
import { InstallTabs } from '@vezham/react/components/install-tabs'
import { getMDXComponents } from '@vezham/start/mdx'

import { createPlatformDocsLoader } from '../../../lib/docs/platform-loader'
import { getPlatformDocs } from '../platform-docs'
import { ComponentPreview } from './index'

const animations = Object.getOwnPropertyDescriptor(
  Element.prototype,
  'getAnimations'
)
const OriginalIntersectionObserver = globalThis.IntersectionObserver

beforeEach(() => {
  Object.defineProperty(Element.prototype, 'getAnimations', {
    configurable: true,
    value: () => []
  })
  globalThis.IntersectionObserver = class extends OriginalIntersectionObserver {
    constructor(
      private callback: IntersectionObserverCallback,
      options?: IntersectionObserverInit
    ) {
      super(callback, options)
    }

    override observe = (target: Element) => {
      const rect = target.getBoundingClientRect()
      this.callback(
        [
          {
            boundingClientRect: rect,
            intersectionRatio: 1,
            intersectionRect: rect,
            isIntersecting: true,
            rootBounds: null,
            target,
            time: 0
          }
        ],
        this
      )
    }
  }
})

afterEach(() => {
  globalThis.IntersectionObserver = OriginalIntersectionObserver
  if (animations)
    Object.defineProperty(Element.prototype, 'getAnimations', animations)
  else Reflect.deleteProperty(Element.prototype, 'getAnimations')
})

describe('local component previews', () => {
  it('keeps render callback props in the displayed example', async () => {
    render(<ComponentPreview name="checkbox-render-function" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('{...props}')
    )
  }, 20_000)
  it('lets range-calendar controls override a documented initial weekday', async () => {
    const { container } = render(
      <ComponentPreview name="range-calendar-default-value" />
    )
    await act(() => vi.dynamicImportSettled())
    const firstDay = () =>
      container.querySelector('[data-slot="range-calendar-header-cell"]')
    await waitFor(() => expect(firstDay()).not.toBeNull())
    const initialFirstDay = firstDay()?.textContent
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    fireEvent.click(screen.getByRole('button', { name: /firstDayOfWeek/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'sun' }))
    await waitFor(() =>
      expect(firstDay()?.textContent).not.toBe(initialFirstDay)
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('firstDayOfWeek="sun"')
    )
  }, 20_000)

  it('leaves locale-dependent range-calendar weekdays unset initially', async () => {
    render(<ComponentPreview name="range-calendar-international-calendar" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    expect(
      screen.getByRole('button', { name: /firstDayOfWeek/ })
    ).toHaveTextContent('Default')
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).not.toHaveTextContent('firstDayOfWeek=')
    )
  }, 20_000)
  it('preserves the original meter values until the comparison is changed', async () => {
    render(<ComponentPreview name="meter-sizes" />)
    await act(() => vi.dynamicImportSettled())
    const meters = await screen.findAllByRole('meter')
    expect(meters.map(meter => meter.getAttribute('aria-valuenow'))).toEqual([
      '40',
      '60',
      '80'
    ])
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    fireEvent.change(screen.getByRole('slider', { name: 'value' }), {
      target: { value: '90' }
    })
    await waitFor(() =>
      expect(meters.map(meter => meter.getAttribute('aria-valuenow'))).toEqual([
        '90',
        '90',
        '90'
      ])
    )
    fireEvent.change(screen.getByRole('slider', { name: 'value' }), {
      target: { value: '60' }
    })
    await waitFor(() =>
      expect(meters.map(meter => meter.getAttribute('aria-valuenow'))).toEqual([
        '60',
        '60',
        '60'
      ])
    )
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    await waitFor(() =>
      expect(meters.map(meter => meter.getAttribute('aria-valuenow'))).toEqual([
        '40',
        '60',
        '80'
      ])
    )
  }, 20_000)
  it('updates and resets the Pro file tree size comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-file-tree-sizes" />
    )
    await act(() => vi.dynamicImportSettled())
    const sizes = () =>
      ['sm', 'md', 'lg'].map(
        size => container.querySelectorAll(`.file-tree--${size}`).length
      )
    expect(sizes()).toEqual([1, 1, 1])
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(sizes()).toEqual([0, 0, 3])
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(sizes()).toEqual([1, 1, 1])
  }, 20_000)

  it.each([
    ['error-message-basic', 'News', 'Please select at least one category'],
    ['error-message-custom-styles', 'API', 'Choose at least one topic']
  ])(
    'retains the error message slot in %s when the selection is valid',
    async (name, option, message) => {
      const { container } = render(<ComponentPreview name={name} />)
      await act(() => vi.dynamicImportSettled())
      await screen.findByText(message)
      const error = container.querySelector('[data-slot="error-message"]')
      expect(error).toHaveTextContent(message)
      fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
      fireEvent.change(screen.getByRole('textbox', { name: 'children' }), {
        target: { value: 'Choose an item' }
      })
      expect(error).toHaveTextContent('Choose an item')
      fireEvent.click(screen.getByText(option))
      await waitFor(() => expect(error).toBeEmptyDOMElement())
      expect(container.querySelector('[data-slot="error-message"]')).toBe(error)
    },
    20_000
  )

  it('updates and resets the Pro emoji size comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-emoji-reaction-button-sizes" />
    )
    await act(() => vi.dynamicImportSettled())
    const sizes = () =>
      ['sm', 'md', 'lg'].map(
        size =>
          container.querySelectorAll(`.emoji-reaction-button--${size}`).length
      )
    expect(sizes()).toEqual([3, 3, 3])
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'md' }))
    expect(sizes()).toEqual([0, 9, 0])
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(sizes()).toEqual([3, 3, 3])
  }, 20_000)

  it('enables and resets the disabled Pro segment', async () => {
    render(<ComponentPreview name="pro-segment-disabled" />)
    await act(() => vi.dynamicImportSettled())
    const item = await screen.findByRole('radio', { name: 'Dashboard' })
    expect(item).toBeDisabled()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('isDisabled'))
    expect(item).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(item).toBeDisabled()
  }, 20_000)

  it('changes and resets the Pro data grid action bar orientation', async () => {
    render(<ComponentPreview name="pro-action-bar-with-data-grid" />)
    await act(() => vi.dynamicImportSettled())
    const checkboxes = await screen.findAllByRole('checkbox')
    fireEvent.click(checkboxes[0])
    const toolbar = await screen.findByRole('toolbar', { name: 'Bulk actions' })
    expect(toolbar).toHaveAttribute('aria-orientation', 'horizontal')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'vertical' }))
    expect(toolbar).toHaveAttribute('aria-orientation', 'vertical')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(toolbar).toHaveAttribute('aria-orientation', 'horizontal')
  }, 20_000)

  it('changes and resets the compact Pro navbar size', async () => {
    const { container } = render(<ComponentPreview name="pro-navbar-compact" />)
    await act(() => vi.dynamicImportSettled())
    expect(container.querySelector('.navbar__header--sm')).not.toBeNull()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(container.querySelector('.navbar__header--lg')).not.toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(container.querySelector('.navbar__header--sm')).not.toBeNull()
  }, 20_000)

  it('updates and resets the Pro stepper size comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-stepper-vertical-sizes" />
    )
    await act(() => vi.dynamicImportSettled())
    const sizes = () =>
      ['sm', 'md', 'lg'].map(
        size => container.querySelectorAll(`.stepper--${size}`).length
      )
    expect(sizes()).toEqual([1, 1, 1])
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(sizes()).toEqual([0, 0, 3])
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(sizes()).toEqual([1, 1, 1])
  }, 20_000)

  it('updates and resets the Pro timeline size comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-timeline-centered-milestones" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(container.querySelectorAll('.timeline--sm')).toHaveLength(2)
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(container.querySelectorAll('.timeline--lg')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(container.querySelectorAll('.timeline--sm')).toHaveLength(2)
  }, 20_000)

  it('changes and resets the persisted Pro resizable layout orientation', async () => {
    const { container } = render(
      <ComponentPreview name="pro-resizable-resizable-layout" />
    )
    await act(() => vi.dynamicImportSettled())
    const group = container.querySelector('[data-slot="resizable"]')
    expect(group).toHaveClass('resizable--horizontal')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'vertical' }))
    expect(group).toHaveClass('resizable--vertical')
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('orientation="vertical"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(group).toHaveClass('resizable--horizontal')
  }, 20_000)

  it('changes and resets the Pro resizable orientation', async () => {
    const { container } = render(
      <ComponentPreview name="pro-resizable-vertical" />
    )
    await act(() => vi.dynamicImportSettled())
    const group = container.querySelector('[data-slot="resizable"]')
    expect(group).toHaveClass('resizable--vertical')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'horizontal' }))
    expect(group).toHaveClass('resizable--horizontal')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(group).toHaveClass('resizable--vertical')
  }, 20_000)

  it('changes and resets the Pro carousel layout', async () => {
    const { container } = render(
      <ComponentPreview name="pro-carousel-modal-type" />
    )
    await act(() => vi.dynamicImportSettled())
    const carousel = container.querySelector('.carousel')
    expect(carousel).toHaveClass('carousel--modal')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /type/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'in-place' }))
    expect(carousel).toHaveClass('carousel--in-place')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(carousel).toHaveClass('carousel--modal')
  }, 20_000)

  it('disables and resets every Pro holo card in the grid', async () => {
    const { container } = render(
      <ComponentPreview name="pro-holo-card-card-grid" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(container.querySelectorAll('[data-slot="holo-card"]')).toHaveLength(
      16
    )
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('isDisabled'))
    expect(
      container.querySelectorAll('[data-slot="holo-card"][data-disabled]')
    ).toHaveLength(16)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(
      container.querySelectorAll('[data-slot="holo-card"][data-disabled]')
    ).toHaveLength(0)
  }, 20_000)

  it('updates and resets the Pro usage widget classes', async () => {
    const { container } = render(
      <ComponentPreview name="pro-widget-usage-summary" />
    )
    await act(() => vi.dynamicImportSettled())
    const widget = container.querySelector('.widget')
    expect(widget).toHaveClass('max-w-[520px]')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByLabelText('className'), {
      target: { value: 'w-64' }
    })
    expect(widget).toHaveClass('w-64')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(widget).toHaveClass('max-w-[520px]')
  }, 20_000)

  it('changes and resets the Pro widget title', async () => {
    render(<ComponentPreview name="pro-widget-with-table" />)
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByText('Team Members')).toBeVisible()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByLabelText('children'), {
      target: { value: 'People' }
    })
    expect(screen.getByText('People')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText('Team Members')).toBeVisible()
  }, 20_000)

  it('updates and resets the Pro number stepper size comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-number-stepper-sizes" />
    )
    await act(() => vi.dynamicImportSettled())
    const sizes = () =>
      ['sm', 'md', 'lg'].map(
        size =>
          container.querySelectorAll(`.number-stepper__group--${size}`).length
      )
    expect(sizes()).toEqual([1, 1, 1])
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(sizes()).toEqual([0, 0, 3])
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(sizes()).toEqual([1, 1, 1])
  }, 20_000)

  it('changes and resets the Pro checkbox button grid layout', async () => {
    const { container } = render(
      <ComponentPreview name="pro-checkbox-button-group-grid-layout" />
    )
    await act(() => vi.dynamicImportSettled())
    const group = container.querySelector('.checkbox-button-group')
    expect(group).toHaveClass('checkbox-button-group--grid')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'flex' }))
    expect(group).not.toHaveClass('checkbox-button-group--grid')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(group).toHaveClass('checkbox-button-group--grid')
  }, 20_000)

  it('updates every Pro cell select in the settings group', async () => {
    const { container } = render(
      <ComponentPreview name="pro-cell-select-settings-group" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(
      container.querySelectorAll('.cell-select__trigger--secondary')
    ).toHaveLength(0)
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'secondary' }))
    expect(
      container.querySelectorAll('.cell-select__trigger--secondary')
    ).toHaveLength(3)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(
      container.querySelectorAll('.cell-select__trigger--secondary')
    ).toHaveLength(0)
  }, 20_000)

  it('updates every Pro cell switch in the settings group', async () => {
    const { container } = render(
      <ComponentPreview name="pro-cell-switch-settings-group" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(container.querySelectorAll('.cell-switch--secondary')).toHaveLength(
      0
    )
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'secondary' }))
    expect(container.querySelectorAll('.cell-switch--secondary')).toHaveLength(
      3
    )
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(container.querySelectorAll('.cell-switch--secondary')).toHaveLength(
      0
    )
  }, 20_000)

  it('applies the Pro inline select placement control', async () => {
    render(<ComponentPreview name="pro-inline-select-custom-indicator" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /placement/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'top' }))
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('placement="top"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    const trigger = screen.getByRole('button', { name: /role/i })
    fireEvent.click(trigger)
    const listbox = await screen.findByRole('listbox')
    expect(listbox).toBeVisible()
    expect(listbox.closest('[data-placement]')).toHaveAttribute(
      'data-placement',
      'top'
    )
  }, 20_000)

  it('changes and resets the Pro list view variant comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-list-view-selection-modes" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(container.querySelectorAll('.list-view--primary')).toHaveLength(3)
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'secondary' }))
    expect(container.querySelectorAll('.list-view--secondary')).toHaveLength(3)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(container.querySelectorAll('.list-view--primary')).toHaveLength(3)
  }, 20_000)

  it('changes and resets the Pro assistant message card', async () => {
    const { container } = render(
      <ComponentPreview name="pro-chat-message-card" />
    )
    await act(() => vi.dynamicImportSettled())
    const assistant = () =>
      container.querySelector('[data-slot="chat-message-assistant"]')
    expect(assistant()).toHaveAttribute('data-variant', 'card')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'default' }))
    expect(assistant()).toHaveAttribute('data-variant', 'default')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(assistant()).toHaveAttribute('data-variant', 'card')
  }, 20_000)

  it('changes and resets Pro prompt suggestion cards', async () => {
    const { container } = render(
      <ComponentPreview name="pro-prompt-suggestion-cards" />
    )
    await act(() => vi.dynamicImportSettled())
    const suggestion = container.querySelector('.prompt-suggestion')
    expect(suggestion).toHaveClass('prompt-suggestion--card')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'pill' }))
    expect(suggestion).toHaveClass('prompt-suggestion--pill')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(suggestion).toHaveClass('prompt-suggestion--card')
  }, 20_000)

  it('disables and resets the controlled Pro model selector', async () => {
    render(<ComponentPreview name="pro-model-selector-controlled" />)
    await act(() => vi.dynamicImportSettled())
    const trigger = await screen.findByRole('button', { name: /claude opus/i })
    expect(trigger).toBeEnabled()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('isDisabled'))
    expect(trigger).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(trigger).toBeEnabled()
  }, 20_000)

  it('changes and resets the compact Pro chat list density', async () => {
    const { container } = render(
      <ComponentPreview name="pro-chat-list-view-compact" />
    )
    await act(() => vi.dynamicImportSettled())
    const list = container.querySelector('.chat-list-view')
    expect(list).toHaveClass('chat-list-view--compact')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'comfortable' }))
    expect(list).toHaveClass('chat-list-view--comfortable')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(list).toHaveClass('chat-list-view--compact')
  }, 20_000)

  it('updates and resets the Pro streaming tool name', async () => {
    render(<ComponentPreview name="pro-chat-tool-streaming" />)
    await act(() => vi.dynamicImportSettled())
    expect((await screen.findAllByText('searchDocs')).length).toBeGreaterThan(0)
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByLabelText('toolName'), {
      target: { value: 'lookup' }
    })
    expect(screen.getAllByText('lookup').length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getAllByText('searchDocs').length).toBeGreaterThan(0)
  }, 20_000)

  it('updates and resets the Pro reasoning status comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-reasoning-status" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByText("Couldn't finish thinking")).toBeVisible()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /status/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'streaming' }))
    const labels = container.querySelectorAll('[data-slot="reasoning-label"]')
    expect(labels).toHaveLength(2)
    for (const label of labels) expect(label).toHaveTextContent('Thinking')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText("Couldn't finish thinking")).toBeVisible()
  }, 20_000)

  it('updates and resets the copied indicator in the minimal chat actions demo', async () => {
    const { container } = render(
      <ComponentPreview name="pro-chat-message-actions-minimal" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(
      container.querySelector('[data-slot="chat-message-actions-copy-icon"]')
    ).not.toBeNull()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('isCopied'))
    await waitFor(() =>
      expect(
        container.querySelector(
          '[data-slot="chat-message-actions-copied-icon"]'
        )
      ).not.toBeNull()
    )
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    await waitFor(() =>
      expect(
        container.querySelector('[data-slot="chat-message-actions-copy-icon"]')
      ).not.toBeNull()
    )
  }, 20_000)

  it('updates and resets grouped Pro attachment names', async () => {
    render(<ComponentPreview name="pro-chat-attachment-grouped" />)
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByText('project-brief.pdf')).toBeVisible()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByLabelText('name'), {
      target: { value: 'example.pdf' }
    })
    expect(screen.getAllByText('example.pdf')).toHaveLength(8)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText('project-brief.pdf')).toBeVisible()
  }, 20_000)

  it('updates and resets the visible Pro chat sources', async () => {
    render(<ComponentPreview name="pro-chat-source-max-visible" />)
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByText('+2 more')).toBeVisible()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByRole('slider', { name: 'maxVisible' }), {
      target: { value: '2' }
    })
    expect(screen.getByText('+3 more')).toBeVisible()
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('maxVisible={2}')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText('+2 more')).toBeVisible()
  }, 20_000)

  it('changes and resets the Pro native select invalid state', async () => {
    render(<ComponentPreview name="pro-native-select-invalid-state" />)
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByText('Please select a status')).toBeVisible()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('isInvalid'))
    expect(screen.queryByText('Please select a status')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText('Please select a status')).toBeVisible()
  }, 20_000)

  it('updates and resets the Pro rating size comparison', async () => {
    const { container } = render(<ComponentPreview name="pro-rating-sizes" />)
    await act(() => vi.dynamicImportSettled())
    const sizes = () =>
      ['sm', 'md', 'lg'].map(
        size => container.querySelectorAll(`.rating--${size}`).length
      )
    expect(sizes()).toEqual([1, 1, 1])
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(sizes()).toEqual([0, 0, 3])
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(sizes()).toEqual([1, 1, 1])
  }, 20_000)

  it('updates and resets the Pro empty state size comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-empty-state-sizes" />
    )
    await act(() => vi.dynamicImportSettled())
    const sizes = () =>
      ['sm', 'md', 'lg'].map(
        size => container.querySelectorAll(`.empty-state--${size}`).length
      )
    expect(sizes()).toEqual([1, 1, 1])
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(sizes()).toEqual([0, 0, 3])
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(sizes()).toEqual([1, 1, 1])
  }, 20_000)

  it('updates and resets the Pro trend chip size comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-trend-chip-sizes" />
    )
    await act(() => vi.dynamicImportSettled())
    const sizes = () =>
      ['sm', 'md', 'lg'].map(
        size => container.querySelectorAll(`.trend-chip--${size}`).length
      )
    expect(sizes()).toEqual([1, 1, 1])
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(sizes()).toEqual([0, 0, 3])
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('size="lg"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(sizes()).toEqual([1, 1, 1])
  }, 20_000)

  it('updates the locale in the Pro number format example and resets it', async () => {
    const { container } = render(
      <ComponentPreview name="pro-number-value-format-options" />
    )
    await act(() => vi.dynamicImportSettled())
    const value = container.querySelector('.text-2xl')
    expect(value).not.toBeNull()
    const original = value?.textContent
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /locale/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'de-DE' }))
    expect(value?.textContent).not.toBe(original)
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('locale="de-DE"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(value?.textContent).toBe(original)
  }, 20_000)

  it('updates and resets the Pro loader labels', async () => {
    render(<ComponentPreview name="pro-loader-with-label" />)
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByText('Fetching results')).toBeVisible()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByLabelText('label'), {
      target: { value: 'Loading data' }
    })
    expect(screen.getAllByText('Loading data')).toHaveLength(10)
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('label="Loading data"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText('Fetching results')).toBeVisible()
  }, 20_000)

  it('changes the long-press dropdown to a press trigger and resets it', async () => {
    render(<ComponentPreview name="dropdown-long-press-trigger" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'press' }))
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
    expect(
      await screen.findByRole('menuitem', { name: 'New file' })
    ).toBeVisible()
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' })
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('trigger="press"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByRole('radio', { name: 'longPress' })).toHaveAttribute(
      'aria-checked',
      'true'
    )
  }, 20_000)

  it('updates the basic slider range and displayed code', async () => {
    render(<ComponentPreview name="slider-default" />)
    await act(() => vi.dynamicImportSettled())
    const slider = await screen.findByRole('slider', { name: 'Volume' })
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByRole('slider', { name: 'maxValue' }), {
      target: { value: '150' }
    })
    expect(slider).toHaveAttribute('max', '150')
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('maxValue={150}')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(slider).toHaveAttribute('max', '100')
  }, 20_000)

  it('enables and resets the disabled slider example', async () => {
    render(<ComponentPreview name="slider-disabled" />)
    await act(() => vi.dynamicImportSettled())
    const slider = await screen.findByRole('slider')
    expect(slider).toBeDisabled()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('isDisabled'))
    expect(slider).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(slider).toBeDisabled()
  }, 20_000)

  it('changes and resets both full-width input groups', async () => {
    const { container } = render(
      <ComponentPreview name="input-group-full-width" />
    )
    await act(() => vi.dynamicImportSettled())
    const count = () =>
      container.querySelectorAll('.input-group--full-width').length
    expect(count()).toBe(2)
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('fullWidth'))
    expect(count()).toBe(0)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(count()).toBe(2)
  }, 20_000)

  it('enables and resets the disabled checkbox group example', async () => {
    render(<ComponentPreview name="checkbox-group-disabled" />)
    await act(() => vi.dynamicImportSettled())
    const checkbox = await screen.findByRole('checkbox', { name: /Feature 1/ })
    expect(checkbox).toBeDisabled()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('isDisabled'))
    expect(checkbox).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(checkbox).toBeDisabled()
  }, 20_000)

  it('changes and resets the secondary table variant', async () => {
    const { container } = render(
      <ComponentPreview name="table-secondary-variant" />
    )
    await act(() => vi.dynamicImportSettled())
    const table = container.querySelector('[data-slot="table"]')
    expect(table).toHaveClass('table-root--secondary')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'primary' }))
    expect(table).toHaveClass('table-root--primary')
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('variant="primary"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(table).toHaveClass('table-root--secondary')
  }, 20_000)

  it('updates the popover placement comparison and restores its source', async () => {
    render(<ComponentPreview name="popover-placement" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /placement/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'left' }))
    fireEvent.click(screen.getByRole('button', { name: 'Top' }))
    expect(await screen.findByText('Top placement')).toBeVisible()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    const source = await screen.findByRole('region', {
      name: 'Example source code'
    })
    await waitFor(() =>
      expect(source.textContent?.match(/placement="left"/g)).toHaveLength(4)
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('placement="top"')
    )
  }, 20_000)

  it('changes and resets the orientation of the vertical tabs example', async () => {
    render(<ComponentPreview name="tabs-secondary-vertical" />)
    await act(() => vi.dynamicImportSettled())
    const list = await screen.findByRole('tablist', { name: 'Vertical tabs' })
    expect(list).toHaveAttribute('aria-orientation', 'vertical')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'horizontal' }))
    expect(list).toHaveAttribute('aria-orientation', 'horizontal')
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('orientation="horizontal"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(list).toHaveAttribute('aria-orientation', 'vertical')
  }, 20_000)

  it('changes all pagination sizes and restores the comparison on reset', async () => {
    const { container } = render(<ComponentPreview name="pagination-sizes" />)
    await act(() => vi.dynamicImportSettled())
    const counts = () =>
      ['sm', 'md', 'lg'].map(
        size => container.querySelectorAll(`.pagination--${size}`).length
      )
    expect(counts()).toEqual([1, 1, 1])
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('button', { name: /size/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'lg' }))
    expect(counts()).toEqual([0, 0, 3])
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('size="lg"')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(counts()).toEqual([1, 1, 1])
  }, 20_000)

  it('updates and resets a four-digit OTP preview and its source', async () => {
    const { container } = render(
      <ComponentPreview name="input-otp-four-digits" />
    )
    await act(() => vi.dynamicImportSettled())
    const input = container.querySelector('input')
    expect(input).not.toBeNull()
    expect(input).toBeEnabled()
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByLabelText('isDisabled'))
    expect(input).toBeDisabled()
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('isDisabled')
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(input).toBeEnabled()
  }, 20_000)

  it('updates text-only component content and source together', async () => {
    render(<ComponentPreview name="description-basic" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByLabelText('children'), {
      target: { value: 'Custom description' }
    })
    expect(screen.getByText('Custom description')).toBeVisible()
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('children="Custom description"')
    )
  }, 20_000)

  it('applies compound-component controls and prints the changed props', async () => {
    render(<ComponentPreview name="tabs-basic" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'vertical' }))
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('orientation="vertical"')
    )
  }, 20_000)

  it('updates an in-house component with a text control', async () => {
    render(<ComponentPreview name="react-brand-default" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.change(screen.getByLabelText('name'), {
      target: { value: 'Example Brand' }
    })
    expect(screen.getByText('Example Brand')).toBeVisible()
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('name="Example Brand"')
    )
  }, 20_000)

  it('prints the configured Pro chart height', async () => {
    render(<ComponentPreview name="pro-area-chart-default" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    expect(screen.getByRole('slider', { name: 'height' })).toHaveValue('200')
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('height={200}')
    )
  }, 20_000)

  it('applies and prints controls for a Pro compound slot', async () => {
    render(<ComponentPreview name="pro-chat-loader-default" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'lg' }))
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('size="lg"')
    )
  }, 20_000)

  it('updates a controlled preview and its displayed source, then resets', async () => {
    render(<ComponentPreview name="button-basic" />)
    await act(() => vi.dynamicImportSettled())
    const demo = await screen.findByRole('button', { name: 'Click me' })
    expect(
      screen.getByRole('button', { name: 'Show controls' })
    ).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    expect(
      screen.getByRole('button', { name: 'Hide controls' })
    ).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(screen.getByRole('button', { name: /variant/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'danger' }))
    fireEvent.click(screen.getByLabelText('isDisabled'))
    expect(demo).toBeDisabled()
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('variant="danger"')
    )
    expect(
      screen.getByRole('region', { name: 'Example source code' })
    ).toHaveTextContent('isDisabled')
    await waitFor(
      () =>
        expect(
          screen
            .getByRole('region', { name: 'Example source code' })
            .querySelector('code span')
        ).not.toBeNull(),
      { timeout: 10000 }
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }))
    expect(screen.getByRole('button', { name: 'Click me' })).toBe(demo)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByRole('button', { name: 'Click me' })).toBeEnabled()
    expect(screen.getByRole('button', { name: /variant/ })).toHaveTextContent(
      'primary'
    )
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen
          .getByRole('region', { name: 'Example source code' })
          .querySelector('code span[style*="--shiki-dark"]')
      ).not.toBeNull()
    )
  }, 20000)

  it('keeps dependent color channels valid when the color space changes', async () => {
    render(<ComponentPreview name="color-slider-basic" />)
    await act(() => vi.dynamicImportSettled())
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    expect(screen.getByRole('button', { name: /channel/ })).toHaveTextContent(
      'hue'
    )
    fireEvent.click(screen.getByRole('radio', { name: 'rgb' }))
    expect(screen.getByRole('button', { name: /channel/ })).toHaveTextContent(
      'red'
    )
  })

  it('loads Sign In and switches compact filename tabs with complete setup source', async () => {
    const data = await createPlatformDocsLoader('auth')({
      params: { platform: 'web', _splat: 'components/auth/sign-in' }
    })
    const page = getPlatformDocs('web', 'auth').getPage(data.path)
    if (!page) throw new Error('Missing Sign In documentation')
    await page.load()
    const MDX = page.body
    const { container } = render(
      <Suspense fallback={<p>Loading documentation…</p>}>
        <MDX components={getMDXComponents()} />
      </Suspense>
    )
    await act(() => vi.dynamicImportSettled())
    const element = container.querySelector(
      '[data-component-preview="react-auth-sign-in"]'
    )
    if (!(element instanceof HTMLElement))
      throw new Error('Missing sign-in preview')
    const example = within(element)
    expect(
      await example.findByRole('button', { name: 'Sign In' })
    ).toBeVisible()
    fireEvent.click(example.getByRole('tab', { name: 'Code' }))
    const files = example.getByRole('tablist', { name: 'Source files' })
    const entry = within(files).getByRole('tab', { name: 'sign-in.tsx' })
    expect(entry).toHaveAttribute('aria-selected', 'true')
    expect(
      example.getByRole('region', { name: 'Example source code' })
    ).toHaveTextContent('Auth.SignIn')
    fireEvent.click(within(files).getByRole('tab', { name: 'demo-client.ts' }))
    const source = example.getByRole('region', { name: 'Example source code' })
    expect(source).toHaveTextContent('@vezham/auth/react')
    expect(source.querySelector('code span')).not.toBeNull()
    expect(example.getAllByRole('button', { name: 'Copy Text' })).toHaveLength(
      1
    )
    fireEvent.click(example.getByRole('tab', { name: 'Preview' }))
    expect(example.queryByText('This preview could not load.')).toBeNull()
  }, 20_000)

  it('applies auth controls while retaining the setup file tabs', async () => {
    const data = await createPlatformDocsLoader('auth')({
      params: { platform: 'web', _splat: 'components/auth/sign-in' }
    })
    const page = getPlatformDocs('web', 'auth').getPage(data.path)
    if (!page) throw new Error('Missing Sign In documentation')
    await page.load()
    const MDX = page.body
    const { container } = render(
      <Suspense fallback={<p>Loading documentation…</p>}>
        <MDX components={getMDXComponents()} />
      </Suspense>
    )
    await act(() => vi.dynamicImportSettled())
    const element = container.querySelector(
      '[data-component-preview="react-auth-sign-in"]'
    )
    if (!(element instanceof HTMLElement)) throw new Error('Missing preview')
    const example = within(element)
    await example.findByRole('button', { name: 'Sign In' })
    fireEvent.click(example.getByRole('button', { name: 'Show controls' }))
    fireEvent.click(example.getByRole('button', { name: /variant/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'secondary' }))
    await waitFor(() =>
      expect(element.querySelector('.card--secondary')).not.toBeNull()
    )
    fireEvent.click(example.getByRole('tab', { name: 'Code' }))
    expect(example.getByRole('tablist', { name: 'Source files' })).toBeVisible()
    await waitFor(() =>
      expect(
        example.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('variant="secondary"')
    )
  }, 20_000)

  it('applies organization profile controls through the demo providers', async () => {
    render(
      <ComponentPreview name="react-auth-organization-organization-profile" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByLabelText('Slug')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    fireEvent.click(screen.getByRole('switch', { name: 'hideSlug' }))
    await waitFor(() => expect(screen.queryByLabelText('Slug')).toBeNull())
  }, 20_000)

  it('updates the rendered email when its application name changes', async () => {
    render(
      <ComponentPreview name="react-auth-email-email-verification-email" />
    )
    await act(() => vi.dynamicImportSettled())
    const iframe = await screen.findByTitle('Email Verification Email Preview')
    await waitFor(() =>
      expect(iframe.getAttribute('srcdoc')).toContain('Vezham')
    )
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    fireEvent.change(screen.getByRole('textbox', { name: 'appName' }), {
      target: { value: 'Example App' }
    })
    await waitFor(() =>
      expect(iframe.getAttribute('srcdoc')).toContain('Example App')
    )
  }, 20_000)

  it('applies controls inside the magic-link plugin preview', async () => {
    const { container } = render(
      <ComponentPreview name="react-auth-magic-link-magic-link" />
    )
    await act(() => vi.dynamicImportSettled())
    expect(
      await screen.findByRole('button', { name: 'Show controls' })
    ).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    fireEvent.click(screen.getByRole('button', { name: /variant/ }))
    fireEvent.click(await screen.findByRole('option', { name: 'secondary' }))
    await waitFor(() =>
      expect(container.querySelector('.card--secondary')).not.toBeNull()
    )
  }, 20_000)

  it('keeps the reset token inside the isolated password-reset example URL', async () => {
    render(<ComponentPreview name="react-auth-reset-password" />)
    expect(await screen.findByTitle('ResetPassword example')).toHaveAttribute(
      'src',
      '/examples/react-auth-reset-password?token=preview-reset-token'
    )
  })

  it('loads the InstallTabs demo and switches the real highlighted commands', async () => {
    render(<ComponentPreview name="react-install-tabs-development" />)
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByRole('tab', { name: 'pnpm' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await waitFor(() =>
      expect(screen.getByRole('tabpanel', { name: 'pnpm' })).toHaveTextContent(
        'pnpm add -D typescript vitest'
      )
    )
    fireEvent.click(screen.getByRole('tab', { name: 'npm' }))
    await waitFor(() =>
      expect(screen.getByRole('tabpanel', { name: 'npm' })).toHaveTextContent(
        'npm install -D typescript vitest'
      )
    )
    fireEvent.click(screen.getByRole('button', { name: 'Show controls' }))
    fireEvent.click(screen.getByRole('switch', { name: 'dev' }))
    await waitFor(() =>
      expect(screen.getByRole('tabpanel', { name: 'npm' })).toHaveTextContent(
        'npm install typescript vitest'
      )
    )
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    await waitFor(() =>
      expect(screen.getByRole('tabpanel', { name: 'npm' })).toHaveTextContent(
        'npm install -D typescript vitest'
      )
    )
  })

  it('renders the packaged manager logos in shared install tabs', async () => {
    render(<InstallTabs packages="@vezham/react" />)
    await act(() => vi.dynamicImportSettled())
    for (const manager of ['npm', 'pnpm', 'yarn', 'bun']) {
      const tab = screen.getByRole('tab', { name: manager })
      expect(tab.querySelector('img')).toHaveAttribute(
        'src',
        expect.stringMatching(/^data:image\/svg\+xml,/)
      )
    }
    await waitFor(() =>
      expect(screen.getByRole('tabpanel', { name: 'npm' })).toHaveTextContent(
        'npm install @vezham/react'
      )
    )
  })

  it.each([
    ['react-bento-default', 'Explore components'],
    ['react-card-gallery-default', 'Browse components']
  ])('loads the %s layout example', async (name, action) => {
    render(<ComponentPreview name={name} />)
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByRole('link', { name: action })).toBeVisible()
  })

  it('loads the shared sidebar group example and expands a collapsed group', async () => {
    render(<ComponentPreview name="react-sidebar-group-default" />)
    await act(() => vi.dynamicImportSettled())
    const example = await screen.findByRole('navigation', {
      name: 'Example documentation'
    })
    expect(within(example).getByRole('link', { name: 'Brand' })).toBeVisible()
    const media = within(example).getByRole('button', { name: 'Media' })
    expect(media).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(media)
    expect(
      await within(example).findByRole('link', { name: 'VideoPlayer' })
    ).toBeVisible()
  })

  it('isolates a Notebook example and changes its viewport without reloading it', async () => {
    render(<ComponentPreview name="react-notebook-default" />)
    const frame = await screen.findByTitle('Basic notebook layout')
    expect(frame).toHaveAttribute('src', '/examples/react-notebook-default')
    expect(document.querySelector('#nd-subnav')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Desktop' }))
    expect(frame).toHaveStyle({ width: '1280px' })
    fireEvent.click(screen.getByRole('button', { name: 'Mobile' }))
    expect(frame).toHaveStyle({ width: '375px' })
    expect(screen.getByRole('button', { name: 'Mobile' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
    expect(screen.getByRole('link', { name: 'Open example' })).toHaveAttribute(
      'href',
      '/examples/react-notebook-default'
    )
  })

  it('passes notebook controls to the isolated example and resets them', async () => {
    render(<ComponentPreview name="react-notebook-default" />)
    const frame = await screen.findByTitle('Basic notebook layout')
    expect(frame).toHaveAttribute('src', '/examples/react-notebook-default')
    fireEvent.click(
      await screen.findByRole('button', { name: 'Show controls' })
    )
    fireEvent.click(screen.getByRole('radio', { name: 'sidebar' }))
    expect(
      new URL(
        frame.getAttribute('src') ?? '',
        'http://localhost'
      ).searchParams.get('demoControls')
    ).toBe('{"tabMode":"sidebar"}')
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(frame).toHaveAttribute('src', '/examples/react-notebook-default')
  })

  it('loads the in-house Brand demo and exposes its import source', async () => {
    render(
      <ComponentPreview name="react-brand-channels">
        {createElement(
          mdx.pre,
          null,
          <code>
            {"import { Brand } from '@vezham/react/components/brand'"}
          </code>
        )}
      </ComponentPreview>
    )
    await act(() => vi.dynamicImportSettled())
    expect(await screen.findByText('Internal')).toBeVisible()
    expect(screen.getByText('OSS')).toBeVisible()
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    expect(
      screen.getByRole('region', { name: 'Example source code' })
    ).toHaveTextContent('@vezham/react/components/brand')
  })

  it('switches the VideoPlayer example between themed recordings', async () => {
    render(<ComponentPreview name="react-video-player-themed" />)
    await act(() => vi.dynamicImportSettled())
    const video = await screen.findByLabelText('Themed button demonstration')
    expect(video).toHaveAttribute(
      'src',
      expect.stringContaining('button-docs-light.mp4')
    )
    fireEvent.click(screen.getByRole('button', { name: 'Use dark recording' }))
    expect(video).toHaveAttribute(
      'src',
      expect.stringContaining('button-docs-dark.mp4')
    )
    expect(
      screen.getByRole('button', { name: 'Use light recording' })
    ).toBeVisible()
  })

  it('loads a Pro demo, supports interaction, and exposes its source', async () => {
    render(
      <ComponentPreview name="pro-cell-switch-default">
        {createElement(
          Fragment,
          null,
          createElement(
            mdx.pre,
            null,
            <code>{'import { CellSwitch } from "@vezham/react-pro-v3"'}</code>
          )
        )}
      </ComponentPreview>
    )
    await act(() => vi.dynamicImportSettled())
    const control = await screen.findByRole(
      'switch',
      { name: 'Animations' },
      { timeout: 3000 }
    )
    expect(control).toBeChecked()
    fireEvent.click(control)
    expect(control).not.toBeChecked()
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    expect(
      screen.getByRole('region', { name: 'Example source code' })
    ).toHaveTextContent('@vezham/react-pro-v3')
  })

  it('renders the disabled accordion and its active items', async () => {
    render(
      <ComponentPreview name="accordion-disabled">
        {createElement(
          Fragment,
          null,
          createElement(mdx.pre, null, <code>Example source</code>)
        )}
      </ComponentPreview>
    )
    await act(() => vi.dynamicImportSettled())
    expect(
      await screen.findByRole('button', { name: 'Disabled Item 1' })
    ).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Active Item' }))
    expect(
      await screen.findByText(
        'This item is active and can be toggled normally.'
      )
    ).toBeVisible()
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
    const source = await screen.findByRole('region', {
      name: 'Example source code'
    })
    expect(source).toHaveTextContent('export function Disabled')
    expect(source.closest('figure')).toHaveAttribute('data-line-numbers')
    expect(screen.getAllByRole('region')).toHaveLength(1)
    expect(screen.getAllByRole('button', { name: 'Copy Text' })).toHaveLength(1)
    expect(screen.queryByRole('tablist', { name: 'Source files' })).toBeNull()
  })
})
