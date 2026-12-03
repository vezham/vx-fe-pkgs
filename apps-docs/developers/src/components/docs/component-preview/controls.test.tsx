import { fireEvent, render, screen } from '@testing-library/react'

import { PreviewControls } from './controls'

describe('preview color controls', () => {
  it('uses a valid color input and forwards the selected color', () => {
    const onChange = vi.fn()
    render(
      <PreviewControls
        id="example-controls"
        isOpen
        controls={{ defaultValue: { type: 'color', initial: '#0485F7' } }}
        values={{ defaultValue: '#0485F7' }}
        onChange={onChange}
        onReset={vi.fn()}
      />
    )

    const input = screen.getByLabelText('defaultValue')
    expect(input).toHaveAttribute('type', 'color')
    fireEvent.change(input, { target: { value: '#ff0000' } })
    expect(onChange).toHaveBeenCalledWith('defaultValue', '#ff0000')
  })
})

it('distinguishes the original value from a default enum option', () => {
  const onChange = vi.fn()
  render(
    <PreviewControls
      id="example-controls"
      isOpen
      controls={{ color: { type: 'enum', options: ['default', 'muted'] } }}
      values={{ color: undefined }}
      onChange={onChange}
      onReset={vi.fn()}
    />
  )
  expect(screen.getByText('Original')).toBeInTheDocument()
  fireEvent.click(screen.getByText('default'))
  expect(onChange).toHaveBeenCalledWith('color', 'default')
})

it('keeps an unset numeric control distinct from its minimum value', () => {
  const onChange = vi.fn()
  const controls = { max: { type: 'number' as const, min: 1, max: 10 } }
  const { rerender } = render(
    <PreviewControls
      id="example-controls"
      isOpen
      controls={controls}
      values={{ max: undefined }}
      onChange={onChange}
      onReset={vi.fn()}
    />
  )
  const input = screen.getByLabelText('max')
  expect(input).toHaveAttribute('placeholder', 'Original')
  expect(input).toHaveValue(null)
  fireEvent.change(input, { target: { value: '1' } })
  expect(onChange).toHaveBeenCalledWith('max', 1)

  rerender(
    <PreviewControls
      id="example-controls"
      isOpen
      controls={controls}
      values={{ max: 1 }}
      onChange={onChange}
      onReset={vi.fn()}
    />
  )
  fireEvent.change(input, { target: { value: '' } })
  expect(onChange).toHaveBeenLastCalledWith('max', undefined)
})
