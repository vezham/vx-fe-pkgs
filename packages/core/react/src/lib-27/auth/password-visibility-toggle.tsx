import { Eye, EyeClosed as EyeSlash } from '@vezham/icons-react'
import { Button, InputGroup } from '@vezham/react-v3'

export const PasswordVisibilityToggle = ({
  isDisabled,
  isVisible,
  labels,
  onVisibilityChange
}: {
  isDisabled: boolean
  isVisible: boolean
  labels: { hidePassword: string; showPassword: string }
  onVisibilityChange: () => void
}) => (
  <InputGroup.Suffix className="px-0">
    <Button
      isIconOnly
      aria-label={isVisible ? labels.hidePassword : labels.showPassword}
      size="sm"
      variant="ghost"
      onPress={onVisibilityChange}
      isDisabled={isDisabled}>
      {isVisible ? <EyeSlash size={16} /> : <Eye size={16} />}
    </Button>
  </InputGroup.Suffix>
)
