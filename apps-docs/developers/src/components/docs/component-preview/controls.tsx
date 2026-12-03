import { ArrowRotateLeft } from '@gravity-ui/icons'

import {
  Button,
  Label,
  ListBox,
  Select,
  Slider,
  Switch,
  ToggleButton,
  ToggleButtonGroup
} from '@vezham/react-v3'

import {
  type DemoControlValue,
  type DemoControlValues,
  type DemoControls,
  getEnumOptions,
  isUnsettable
} from './demo-controls'

const unsetLabel = (
  control: Parameters<typeof getEnumOptions>[0],
  values: DemoControlValues
) =>
  getEnumOptions(control, values).includes('default') ? 'Original' : 'Default'

export const PreviewControls = ({
  id,
  isOpen,
  controls,
  values,
  onChange,
  onReset
}: {
  id: string
  isOpen: boolean
  controls: DemoControls
  values: DemoControlValues
  onChange: (name: string, value: DemoControlValue) => void
  onReset: () => void
}) => (
  <div
    id={id}
    hidden={!isOpen}
    aria-label="Example controls"
    role="group"
    className="w-full shrink-0 px-4 pt-3 pb-6 sm:w-60">
    <div className="flex h-8 items-center">
      <Button
        className="text-muted -ms-2.5 h-7 gap-1.5 rounded-full px-2.5 text-xs"
        size="sm"
        variant="ghost"
        onPress={onReset}>
        <ArrowRotateLeft aria-hidden="true" className="size-3.5" />
        Reset
      </Button>
    </div>
    {Object.entries(controls).map(([name, control]) => (
      <div
        key={name}
        className={
          control.type === 'boolean'
            ? 'mt-3 flex items-center justify-between gap-3'
            : 'mt-5 flex flex-col gap-2'
        }>
        <span className="text-muted min-w-0 font-mono text-xs break-words">
          {name}
        </span>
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
        ) : control.type === 'enum' &&
          getEnumOptions({ ...control, distinctFrom: undefined }, values)
            .length +
            Number(isUnsettable(control)) <=
            3 ? (
          <ToggleButtonGroup
            aria-label={name}
            className="preview-controls__segmented"
            fullWidth
            size="sm"
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={new Set([String(values[name] ?? '__default')])}
            onSelectionChange={keys => {
              const value = [...keys][0]
              if (value != null)
                onChange(
                  name,
                  value === '__default' ? undefined : String(value)
                )
            }}>
            {isUnsettable(control) && (
              <ToggleButton id="__default" className="flex-1">
                {unsetLabel(control, values)}
              </ToggleButton>
            )}
            {getEnumOptions(control, values).map(option => (
              <ToggleButton key={option} id={option} className="flex-1">
                {option}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        ) : control.type === 'enum' ? (
          <Select
            aria-label={name}
            variant="secondary"
            value={String(values[name] ?? '__default')}
            onChange={key =>
              onChange(name, key === '__default' ? undefined : String(key))
            }>
            <Select.Trigger className="min-h-9 min-w-0 rounded-xl text-[13px]">
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox aria-label={`${name} options`}>
                {isUnsettable(control) && (
                  <ListBox.Item
                    id="__default"
                    textValue={unsetLabel(control, values)}>
                    {unsetLabel(control, values)}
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
        ) : control.type === 'number' &&
          control.min != null &&
          control.max != null &&
          (control.initial != null || control.default != null) ? (
          <Slider
            aria-label={name}
            minValue={control.min}
            maxValue={control.max}
            step={control.step}
            value={
              typeof values[name] === 'number' ? values[name] : control.min
            }
            onChange={value =>
              onChange(name, Array.isArray(value) ? value[0] : value)
            }>
            <Label className="sr-only">{name}</Label>
            <Slider.Output className="text-muted font-mono text-xs" />
            <Slider.Track>
              <Slider.Fill />
              <Slider.Thumb />
            </Slider.Track>
          </Slider>
        ) : (
          <input
            aria-label={name}
            className="bg-background w-24 min-w-0 rounded-md border px-2 py-1"
            type={
              control.type === 'number'
                ? 'number'
                : control.type === 'color'
                  ? 'color'
                  : 'text'
            }
            value={String(values[name] ?? '')}
            min={control.type === 'number' ? control.min : undefined}
            max={control.type === 'number' ? control.max : undefined}
            step={control.type === 'number' ? control.step : undefined}
            placeholder={
              control.type === 'string'
                ? control.placeholder
                : control.type === 'number' &&
                    control.initial == null &&
                    control.default == null
                  ? 'Original'
                  : undefined
            }
            onChange={event =>
              onChange(
                name,
                control.type === 'number'
                  ? event.currentTarget.value === ''
                    ? undefined
                    : event.currentTarget.valueAsNumber
                  : event.currentTarget.value
              )
            }
          />
        )}
      </div>
    ))}
  </div>
)
