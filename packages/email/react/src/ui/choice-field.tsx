import { Label, ListBox, Select } from '@vezham/react-v3'

interface Props {
  label: string
  value: string
  options: [string, string][]
  onChange: (value: string) => void
}

export const ChoiceField = ({ label, value, options, onChange }: Props) => (
  <Select
    fullWidth
    value={value}
    onChange={key => {
      if (key !== null) onChange(String(key))
    }}>
    <Label>{label}</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
        {options.map(([key, text]) => (
          <ListBox.Item key={key} id={key} textValue={text}>
            {text}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        ))}
      </ListBox>
    </Select.Popover>
  </Select>
)
