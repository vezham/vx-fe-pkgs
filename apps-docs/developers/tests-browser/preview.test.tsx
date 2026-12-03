import { act, render, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { page, userEvent } from 'vitest/browser'

import { CodeBlock } from '@vezham/docs-react/components/codeblock'

import '../src/app/global.css'
import { ComponentPreview } from '../src/components/docs/component-preview'

const activate = async (element: HTMLElement) => {
  await act(async () => {
    await userEvent.click(element)
  })
}

const colorPixel = (color: string) => {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas is unavailable')
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  return [...context.getImageData(0, 0, 1, 1).data]
}

const contrastRatio = (control: HTMLElement, group: HTMLElement) => {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas is unavailable')
  const paint = (color: string) => {
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
  }
  const luminance = () => {
    const channels = [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
    const [red, green, blue] = channels.map(channel => {
      const value = channel / 255
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
  }
  paint(document.documentElement.classList.contains('dark') ? '#000' : '#fff')
  paint(getComputedStyle(document.documentElement).backgroundColor)
  paint(getComputedStyle(document.body).backgroundColor)
  paint(getComputedStyle(group).backgroundColor)
  paint(getComputedStyle(control).backgroundColor)
  const background = luminance()
  paint(getComputedStyle(control).color)
  const foreground = luminance()
  return (
    (Math.max(background, foreground) + 0.05) /
    (Math.min(background, foreground) + 0.05)
  )
}

describe('documentation preview controls', () => {
  it.each([
    'date-field-disabled',
    'date-picker-disabled',
    'date-picker-controlled',
    'date-picker-international-calendar'
  ])(
    'supports time granularity in %s',
    async name => {
      const { container } = render(<ComponentPreview name={name} />)
      await waitFor(
        () => {
          expect(
            container.querySelector(
              '[data-slot="date-field"], [data-slot="date-picker"]'
            )
          ).not.toBeNull()
          expect(
            screen.queryByText('This preview could not load.')
          ).not.toBeInTheDocument()
        },
        { timeout: 20_000 }
      )
      await activate(screen.getByRole('button', { name: 'Show controls' }))
      const trigger = container.querySelector<HTMLButtonElement>(
        'button[aria-label="granularity"]'
      )
      if (!trigger) throw new Error('Missing granularity control')
      await activate(trigger)
      await activate(await screen.findByRole('option', { name: 'hour' }))
      await waitFor(() => {
        expect(
          screen.queryByText('This preview could not load.')
        ).not.toBeInTheDocument()
        expect(container.querySelector('[data-type="hour"]')).not.toBeNull()
      })
      await activate(screen.getByRole('tab', { name: 'Code' }))
      await waitFor(() =>
        expect(
          screen.getByRole('region', { name: 'Example source code' })
        ).toHaveTextContent('granularity="hour"')
      )
      await activate(screen.getByRole('tab', { name: 'Preview' }))
      await activate(screen.getByRole('button', { name: 'Reset' }))
      await waitFor(() => {
        expect(
          screen.queryByText('This preview could not load.')
        ).not.toBeInTheDocument()
        expect(container.querySelector('[data-type="hour"]')).toBeNull()
      })
    },
    30_000
  )

  it('updates dependent color channels when the color space changes', async () => {
    render(<ComponentPreview name="color-slider-basic" />)
    await screen.findByRole('slider', { name: /hue/i }, { timeout: 20_000 })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await activate(screen.getByRole('radio', { name: 'rgb' }))
    await screen.findByRole('slider', { name: /red/i })
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() => {
      const source = screen.getByRole('region', { name: 'Example source code' })
      expect(source).toHaveTextContent('colorSpace="rgb"')
      expect(source).toHaveTextContent('channel="red"')
    })
  }, 30_000)

  it.each([
    ['button-basic', 'Click me'],
    ['pro-chat-attachment-default', 'screenshot.png'],
    ['react-auth-sign-in', 'Sign In']
  ])(
    'keeps %s controls and code usable at a narrow viewport',
    async (name, text) => {
      const width = window.innerWidth
      const height = window.innerHeight
      try {
        await page.viewport(375, 812)
        render(<ComponentPreview name={name} />)
        await screen.findAllByText(text, {}, { timeout: 20_000 })
        await activate(screen.getByRole('button', { name: 'Show controls' }))
        const controls = screen.getByRole('group', { name: 'Example controls' })
        expect(controls).toBeVisible()
        if (!controls.parentElement) throw new Error('Missing controls layout')
        expect(getComputedStyle(controls.parentElement).flexDirection).toBe(
          'column'
        )
        expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
          document.documentElement.clientWidth
        )
        await activate(screen.getByRole('tab', { name: 'Code' }))
        await waitFor(() =>
          expect(
            screen.getByRole('region', { name: 'Example source code' })
          ).not.toBeEmptyDOMElement()
        )
        expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
          document.documentElement.clientWidth
        )
      } finally {
        await page.viewport(width, height)
      }
    },
    30_000
  )

  it('updates the HeroUI button and generated source', async () => {
    render(<ComponentPreview name="button-basic" />)
    await screen.findByRole('button', { name: 'Click me' }, { timeout: 20_000 })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    const disabled = screen.getByRole('switch', { name: 'isDisabled' })
    await act(async () => {
      disabled.focus()
      await userEvent.keyboard(' ')
    })
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Click me' })).toBeDisabled()
    )
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('isDisabled')
    )
    const source = screen.getByRole('region', { name: 'Example source code' })
    let token: HTMLElement | undefined
    await waitFor(() => {
      token = [
        ...source.querySelectorAll<HTMLElement>(
          'code span[style*="--shiki-dark"]'
        )
      ].find(element => {
        const style = getComputedStyle(element)
        return (
          style.getPropertyValue('--shiki-light') !==
          style.getPropertyValue('--shiki-dark')
        )
      })
      expect(token).toBeDefined()
    })
    if (!token) throw new Error('Missing highlighted token')
    const light = getComputedStyle(token)
    expect(colorPixel(light.color)).toEqual(
      colorPixel(light.getPropertyValue('--shiki-light'))
    )
    try {
      document.documentElement.classList.add('dark')
      const dark = getComputedStyle(token)
      expect(colorPixel(dark.color)).toEqual(
        colorPixel(dark.getPropertyValue('--shiki-dark'))
      )
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }, 30_000)

  it('preserves the meter comparison until changed and restores it on reset', async () => {
    render(<ComponentPreview name="meter-sizes" />)
    const meters = await screen.findAllByRole('meter', {}, { timeout: 20_000 })
    const values = () =>
      meters.map(meter => meter.getAttribute('aria-valuenow'))
    expect(values()).toEqual(['40', '60', '80'])
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await act(async () => {
      screen.getByRole('slider', { name: 'value' }).focus()
      await userEvent.keyboard('{ArrowRight}')
    })
    await waitFor(() => expect(values()).toEqual(['61', '61', '61']))
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('value={61}')
    )
    await activate(screen.getByRole('tab', { name: 'Preview' }))
    await activate(screen.getByRole('button', { name: 'Reset' }))
    await waitFor(() => expect(values()).toEqual(['40', '60', '80']))
  }, 30_000)

  it('changes and resets a Pro attachment name', async () => {
    render(<ComponentPreview name="pro-chat-attachment-default" />)
    await screen.findByText('screenshot.png', {}, { timeout: 20_000 })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await act(async () => {
      await userEvent.fill(screen.getByLabelText('name'), 'report.pdf')
    })
    await screen.findByText('report.pdf')
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('name="report.pdf"')
    )
    await activate(screen.getByRole('tab', { name: 'Preview' }))
    await activate(screen.getByRole('button', { name: 'Reset' }))
    await screen.findByText('screenshot.png')
  }, 30_000)

  it('preserves the Pro Kanban size comparison until a size is selected', async () => {
    const { container } = render(<ComponentPreview name="pro-kanban-sizes" />)
    await waitFor(
      () =>
        expect(container.querySelectorAll('[data-slot="kanban"]')).toHaveLength(
          3
        ),
      { timeout: 20_000 }
    )
    const sizes = () =>
      [...container.querySelectorAll('[data-slot="kanban"]')].map(board =>
        ['sm', 'md', 'lg'].find(size =>
          board.classList.contains(`kanban--${size}`)
        )
      )
    expect(sizes()).toEqual(['sm', 'md', 'lg'])
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await activate(screen.getByRole('button', { name: /default size/i }))
    await activate(await screen.findByRole('option', { name: 'md' }))
    await waitFor(() => expect(sizes()).toEqual(['md', 'md', 'md']))
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('size="md"')
    )
    await activate(screen.getByRole('tab', { name: 'Preview' }))
    await activate(screen.getByRole('button', { name: 'Reset' }))
    await waitFor(() => expect(sizes()).toEqual(['sm', 'md', 'lg']))
  }, 30_000)

  it('preserves and resets the Pro emoji reaction size comparison', async () => {
    const { container } = render(
      <ComponentPreview name="pro-emoji-reaction-button-sizes" />
    )
    await waitFor(
      () =>
        expect(
          container.querySelectorAll('[data-slot="emoji-reaction-button"]')
        ).toHaveLength(9),
      { timeout: 20_000 }
    )
    const sizes = () =>
      [
        ...container.querySelectorAll('[data-slot="emoji-reaction-button"]')
      ].map(button =>
        ['sm', 'md', 'lg'].find(size =>
          button.classList.contains(`emoji-reaction-button--${size}`)
        )
      )
    expect(sizes()).toEqual([
      'sm',
      'sm',
      'sm',
      'md',
      'md',
      'md',
      'lg',
      'lg',
      'lg'
    ])
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await activate(screen.getByRole('button', { name: /default size/i }))
    await activate(await screen.findByRole('option', { name: 'md' }))
    await waitFor(() => expect(sizes()).toEqual(Array(9).fill('md')))
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('size="md"')
    )
    await activate(screen.getByRole('tab', { name: 'Preview' }))
    await activate(screen.getByRole('button', { name: 'Reset' }))
    await waitFor(() =>
      expect(sizes()).toEqual([
        'sm',
        'sm',
        'sm',
        'md',
        'md',
        'md',
        'lg',
        'lg',
        'lg'
      ])
    )
  }, 30_000)

  it('lets the Pro emoji picker comparison select the middle size', async () => {
    const { container } = render(
      <ComponentPreview name="pro-emoji-picker-sizes" />
    )
    await waitFor(
      () =>
        expect(
          container.querySelectorAll('[data-slot="emoji-picker-trigger"]')
        ).toHaveLength(3),
      { timeout: 20_000 }
    )
    const trigger = container.querySelector<HTMLElement>(
      '[data-slot="emoji-picker-trigger"]'
    )
    if (!trigger) throw new Error('Missing emoji picker trigger')
    await activate(trigger)
    await waitFor(() =>
      expect(document.querySelector('.emoji-picker__popover--sm')).toBeVisible()
    )
    await act(async () => {
      await userEvent.keyboard('{Escape}')
    })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await activate(screen.getByRole('button', { name: /default size/i }))
    await activate(await screen.findByRole('option', { name: 'md' }))
    await activate(trigger)
    await waitFor(() =>
      expect(document.querySelector('.emoji-picker__popover--md')).toBeVisible()
    )
    await act(async () => {
      await userEvent.keyboard('{Escape}')
    })
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('size="md"')
    )
    await activate(screen.getByRole('tab', { name: 'Preview' }))
    await activate(screen.getByRole('button', { name: 'Reset' }))
    await activate(trigger)
    await waitFor(() =>
      expect(document.querySelector('.emoji-picker__popover--sm')).toBeVisible()
    )
  }, 30_000)

  it('updates Pro data-grid selection controls and source', async () => {
    render(<ComponentPreview name="pro-data-grid-default" />)
    await waitFor(
      () => expect(screen.getAllByRole('checkbox').length).toBeGreaterThan(0),
      { timeout: 20_000 }
    )
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await act(async () => {
      screen.getByRole('switch', { name: 'showSelectionCheckboxes' }).focus()
      await userEvent.keyboard(' ')
    })
    await waitFor(() =>
      expect(screen.queryAllByRole('checkbox')).toHaveLength(0)
    )
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('showSelectionCheckboxes={false}')
    )
  }, 30_000)

  it('moves Auth social sign-in options and updates the source', async () => {
    render(<ComponentPreview name="react-auth-sign-in" />)
    await screen.findAllByText('Sign In', {}, { timeout: 20_000 })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await activate(screen.getByRole('radio', { name: 'top' }))
    const segmented = screen.getByRole('radiogroup', { name: 'socialPosition' })
    const selected = screen.getByRole('radio', { name: 'top' })
    expect(getComputedStyle(segmented).borderRadius).toBe('16px')
    expect(getComputedStyle(selected).boxShadow).not.toBe('none')
    await waitFor(() =>
      expect(contrastRatio(selected, segmented)).toBeGreaterThanOrEqual(4.5)
    )
    try {
      document.documentElement.classList.add('dark')
      await waitFor(() =>
        expect(contrastRatio(selected, segmented)).toBeGreaterThanOrEqual(4.5)
      )
    } finally {
      document.documentElement.classList.remove('dark')
    }
    const email = screen.getByRole('textbox', { name: /email/i })
    const social = screen.getByRole('button', { name: /google/i })
    await waitFor(() =>
      expect(
        social.compareDocumentPosition(email) & Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy()
    )
    await activate(screen.getByRole('tab', { name: 'Code' }))
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('socialPosition="top"')
    )
  }, 30_000)

  it('keeps compact file tabs while updating the Auth example source', async () => {
    render(
      <ComponentPreview name="react-auth-sign-in">
        <CodeBlock title="sign-in.tsx">
          <code>Original sign-in source</code>
        </CodeBlock>
        <CodeBlock title="auth-client.ts">
          <code>const authClient = createAuthClient()</code>
        </CodeBlock>
      </ComponentPreview>
    )
    await screen.findAllByText('Sign In', {}, { timeout: 20_000 })
    await activate(screen.getByRole('button', { name: 'Show controls' }))
    await activate(screen.getByRole('radio', { name: 'top' }))
    await activate(screen.getByRole('tab', { name: 'Code' }))
    const files = screen.getByRole('tablist', { name: 'Source files' })
    const first = within(files).getByRole('tab', { name: 'sign-in.tsx' })
    const second = within(files).getByRole('tab', { name: 'auth-client.ts' })
    expect(first).toHaveAttribute('aria-selected', 'true')
    expect(files.getBoundingClientRect().height).toBeLessThanOrEqual(40)
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: 'Example source code' })
      ).toHaveTextContent('socialPosition="top"')
    )
    await activate(second)
    expect(
      screen.getByRole('region', { name: 'Example source code' })
    ).toHaveTextContent('createAuthClient()')
    expect(screen.getAllByRole('button', { name: 'Copy Text' })).toHaveLength(1)
    await activate(first)
    expect(
      screen.getByRole('region', { name: 'Example source code' })
    ).toHaveTextContent('socialPosition="top"')
  }, 30_000)
})
