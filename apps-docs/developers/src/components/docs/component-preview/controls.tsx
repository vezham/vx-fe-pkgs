import { Button, ListBox, Select, Switch } from '@vezham/react-v3'

import {
  type DemoControlValue,
  type DemoControlValues,
  type DemoControls,
  getEnumOptions,
  isUnsettable
} from './demo-controls'

export const PreviewControls = ({
  controls,
  values,
  onChange,
  onReset
}: {
  controls: DemoControls
  values: DemoControlValues
  onChange: (name: string, value: DemoControlValue) => void
  onReset: () => void
}) => (
  <div className="bg-surface flex w-full flex-col gap-3 border-t p-4 sm:w-56 sm:shrink-0 sm:border-t-0 sm:border-l">
    <div className="flex items-center justify-between gap-2">
      <span className="text-sm font-medium">Controls</span>
      <Button size="sm" variant="ghost" onPress={onReset}>
        Reset
      </Button>
    </div>
    {Object.entries(controls).map(([name, control]) => (
      <div
        key={name}
        className="flex items-center justify-between gap-3 text-xs">
        <span className="min-w-0 break-words">{name}</span>
        {control.type === 'boolean' ? (
          <Switch
            aria-label={name}
            isSelected={Boolean(values[name])}
            onChange={value => onChange(name, value)}>
            <Switch.Content>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
            </Switch.Content>
          </Switch>
        ) : control.type === 'enum' ? (
          <Select
            aria-label={name}
            value={String(values[name] ?? '__default')}
            onChange={key =>
              onChange(name, key === '__default' ? undefined : String(key))
            }>
            <Select.Trigger className="max-w-28 min-w-0">
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox aria-label={`${name} options`}>
                {isUnsettable(control) && (
                  <ListBox.Item id="__default" textValue="Default">
                    Default
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                )}
                {getEnumOptions(control, values).map(option => (
                  <ListBox.Item key={option} id={option} textValue={option}>
                    {option}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
        ) : (
          <input
            aria-label={name}
            className="bg-background w-24 min-w-0 rounded-md border px-2 py-1"
            type={control.type === 'number' ? 'number' : 'text'}
            value={String(values[name] ?? '')}
            min={control.type === 'number' ? control.min : undefined}
            max={control.type === 'number' ? control.max : undefined}
            step={control.type === 'number' ? control.step : undefined}
            placeholder={
              control.type === 'string' ? control.placeholder : undefined
            }
            onChange={event =>
              onChange(
                name,
                event.currentTarget.value === ''
                  ? undefined
                  : control.type === 'number'
                    ? event.currentTarget.valueAsNumber
                    : event.currentTarget.value
              )
            }
          />
        )}
      </div>
    ))}
  </div>
)
