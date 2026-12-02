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
