import type { ComponentProps } from 'react'

import type { EmailComposer } from '@vezham/email-react/editor'
import type {
  ChartTooltip,
  ChatAttachmentProps,
  ChatListViewProps,
  ChatLoaderSkeletonProps,
  ChatSourceProps,
  DataGridProps,
  EmptyStateProps,
  FileTreeProps,
  HoloCardProps,
  LoaderProps,
  ModelSelectorProps,
  NativeSelectProps,
  NumberValueProps,
  PromptInputProps,
  RatingProps,
  Reasoning,
  TrendChipProps
} from '@vezham/react-pro-v3'
import type { PressableFeedback } from '@vezham/react-pro-v3'
import type { ActionBarProps } from '@vezham/react-pro-v3/action-bar'
import type { AgendaViewSelectorProps } from '@vezham/react-pro-v3/agenda'
import type { AppLayoutProps } from '@vezham/react-pro-v3/app-layout'
import type { ApprovalCardProps } from '@vezham/react-pro-v3/approval-card'
import type { CarouselProps } from '@vezham/react-pro-v3/carousel'
import type { CellColorPickerProps } from '@vezham/react-pro-v3/cell-color-picker'
import type { CellSelectProps } from '@vezham/react-pro-v3/cell-select'
import type { CellSliderProps } from '@vezham/react-pro-v3/cell-slider'
import type { CellSwitchProps } from '@vezham/react-pro-v3/cell-switch'
import type { ChainOfThoughtProps } from '@vezham/react-pro-v3/chain-of-thought'
import type { ChatConversationProps } from '@vezham/react-pro-v3/chat-conversation'
import type { ChatMessageAssistantProps } from '@vezham/react-pro-v3/chat-message'
import type { ChatMessageActionsCopyProps } from '@vezham/react-pro-v3/chat-message-actions'
import type { ChatSourcesListProps } from '@vezham/react-pro-v3/chat-source'
import type { ChatToolProps } from '@vezham/react-pro-v3/chat-tool'
import type { CheckboxButtonGroupProps } from '@vezham/react-pro-v3/checkbox-button-group'
import type { CommandBackdropProps } from '@vezham/react-pro-v3/command'
import type { ContextMenuProps } from '@vezham/react-pro-v3/context-menu'
import type { DropZoneInputProps } from '@vezham/react-pro-v3/drop-zone'
import type { EmojiPickerProps } from '@vezham/react-pro-v3/emoji-picker'
import type { EmojiReactionButtonProps } from '@vezham/react-pro-v3/emoji-reaction-button'
import type { FloatingTocProps } from '@vezham/react-pro-v3/floating-toc'
import type { HoverCardProps } from '@vezham/react-pro-v3/hover-card'
import type { InlineSelectPopoverProps } from '@vezham/react-pro-v3/inline-select'
import type { ItemCardProps } from '@vezham/react-pro-v3/item-card'
import type { ItemCardGroupProps } from '@vezham/react-pro-v3/item-card-group'
import type { KanbanProps } from '@vezham/react-pro-v3/kanban'
import type { KPIGroupProps } from '@vezham/react-pro-v3/kpi-group'
import type { ListViewProps } from '@vezham/react-pro-v3/list-view'
import type { MapRootProps } from '@vezham/react-pro-v3/map'
import type { MarkdownProps } from '@vezham/react-pro-v3/markdown'
import type { NavbarProps } from '@vezham/react-pro-v3/navbar'
import type { NumberStepperProps } from '@vezham/react-pro-v3/number-stepper'
import type { PressableFeedbackRippleProps } from '@vezham/react-pro-v3/pressable-feedback'
import type { PromptSuggestionProps } from '@vezham/react-pro-v3/prompt-suggestion'
import type { RadioButtonGroupProps } from '@vezham/react-pro-v3/radio-button-group'
import type { ResizableProps } from '@vezham/react-pro-v3/resizable'
import type { RichTextEditorProps } from '@vezham/react-pro-v3/rich-text-editor'
import type { SegmentProps } from '@vezham/react-pro-v3/segment'
import type { SidebarProviderProps } from '@vezham/react-pro-v3/sidebar'
import type { StepperProps } from '@vezham/react-pro-v3/stepper'
import type { TimelineProps } from '@vezham/react-pro-v3/timeline'
import type { WidgetProps } from '@vezham/react-pro-v3/widget'
import type {
  CalendarProps,
  DateFieldProps,
  DatePickerProps,
  DateRangePickerProps,
  DateValue,
  TimeFieldProps,
  TimeValue
} from '@vezham/react-v3'
import type { RangeCalendarProps } from '@vezham/react-v3'
import type {
  AccordionProps,
  AlertDialogBackdropProps,
  AlertProps,
  AutocompleteProps,
  AvatarGroupProps,
  AvatarProps,
  BadgeProps,
  BreadcrumbsProps,
  ButtonGroupProps,
  CardProps,
  CheckboxGroupProps,
  ChipProps,
  CloseButtonProps,
  ComboBoxProps,
  DisclosureGroupProps,
  DisclosureProps,
  DrawerBackdropProps,
  DropdownProps,
  FieldsetProps,
  FormProps,
  HeroUIToastOptions,
  InputGroupProps,
  InputOTPProps,
  KbdProps,
  LabelProps,
  LinkProps,
  ListBoxProps,
  ModalBackdropProps,
  PaginationProps,
  PopoverContentProps,
  ScrollShadowProps,
  SelectProps,
  SeparatorProps,
  SheetProps,
  SkeletonProps,
  SliderProps,
  SurfaceProps,
  TableProps,
  TabsProps,
  TagGroupProps,
  ToolbarProps,
  TooltipProps,
  TypographyProps
} from '@vezham/react-v3'
import type {
  AccountSettingsProps,
  ActiveSessionsProps,
  AuthProps,
  ChangeEmailProps,
  ChangePasswordProps,
  ForgotPasswordProps,
  LinkedAccountsProps,
  ResetPasswordProps,
  SecuritySettingsProps,
  SettingsProps,
  SignInProps,
  SignOutProps,
  SignUpProps,
  UserAvatarProps,
  UserButtonProps,
  UserProfileProps,
  UserViewProps,
  VerifyEmailProps
} from '@vezham/react/auth'
import type {
  ChangeEmailConfirmationEmailProps,
  DeleteAccountVerificationEmailProps,
  EmailChangedEmailProps,
  EmailVerificationEmailProps,
  MagicLinkEmailProps,
  NewDeviceEmailProps,
  OrganizationInvitationEmailProps,
  OtpEmailProps,
  PasswordChangedEmailProps,
  ResetPasswordEmailProps
} from '@vezham/react/auth/email'
import type { ApiKeysProps } from '@vezham/react/auth/plugins/api-key'
import type { DangerZoneProps } from '@vezham/react/auth/plugins/delete-user'
import type { DeviceAuthorizationProps } from '@vezham/react/auth/plugins/device-authorization'
import type { MagicLinkProps } from '@vezham/react/auth/plugins/magic-link'
import type { ManageAccountsProps } from '@vezham/react/auth/plugins/multi-session'
import type {
  OrganizationDangerZoneProps,
  OrganizationInvitationsProps,
  OrganizationMembersProps,
  OrganizationPeopleProps,
  OrganizationProfileProps,
  OrganizationProps,
  OrganizationSettingsProps,
  OrganizationSwitcherProps,
  OrganizationsProps,
  OrganizationsSettingsProps,
  UserInvitationsProps
} from '@vezham/react/auth/plugins/organization'
import type { PasskeysProps } from '@vezham/react/auth/plugins/passkey'
import type { AppearanceProps } from '@vezham/react/auth/plugins/theme'
import type { SignInUsernameProps } from '@vezham/react/auth/plugins/username'
import type { BrandProps } from '@vezham/react/components/brand'
import type { InstallTabsProps } from '@vezham/react/components/install-tabs'
import type { VideoPlayerProps } from '@vezham/react/components/video-player'
import type { BentoCardProps } from '@vezham/react/layouts/bento'
import type { CardGalleryCardProps } from '@vezham/react/layouts/card-gallery'

import {
  buttonControls,
  calendarControls,
  checkboxControls,
  colorAreaControls,
  colorFieldControls,
  colorSliderControls,
  colorSwatchControls,
  colorSwatchPickerControls,
  dateFieldControls,
  datePickerControls,
  dateRangePickerControls,
  inputControls,
  meterControls,
  numberFieldControls,
  progressBarControls,
  progressCircleControls,
  radioGroupControls,
  rangeCalendarControls,
  searchFieldControls,
  spinnerControls,
  switchControls,
  textAreaControls,
  textFieldControls,
  timeFieldControls,
  toggleButtonControls,
  toggleButtonGroupControls
} from '@src/demos/heroui/controls'

import { type DemoControls, defineControls } from './demo-controls'
import { exampleControlDefaults } from './example-control-defaults'

const accordionControls = defineControls<AccordionProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'surface'],
    default: 'default'
  },
  allowsMultipleExpanded: { type: 'boolean' },
  isDisabled: { type: 'boolean' },
  hideSeparator: { type: 'boolean' }
})

const accordionSurfaceControls = defineControls<AccordionProps>()({
  isDisabled: accordionControls.isDisabled,
  hideSeparator: accordionControls.hideSeparator
})

const accordionMultipleControls = defineControls<AccordionProps>()({
  variant: accordionControls.variant,
  isDisabled: accordionControls.isDisabled,
  hideSeparator: accordionControls.hideSeparator
})

const accordionNoSeparatorControls = defineControls<AccordionProps>()({
  variant: accordionControls.variant,
  allowsMultipleExpanded: accordionControls.allowsMultipleExpanded,
  isDisabled: accordionControls.isDisabled
})

const accordionDisabledControls = defineControls<AccordionProps>()({
  variant: accordionControls.variant,
  hideSeparator: accordionControls.hideSeparator
})

const tabsControls = defineControls<TabsProps>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    default: 'horizontal'
  },
  align: {
    type: 'enum',
    options: ['start', 'center', 'end'],
    default: 'center'
  }
})

const tabsVerticalControls = defineControls<TabsProps>()({
  ...tabsControls,
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    initial: 'vertical'
  }
})

const tabsSecondaryControls = defineControls<TabsProps>()({
  ...tabsControls,
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    initial: 'secondary'
  }
})

const tabsSecondaryVerticalControls = defineControls<TabsProps>()({
  ...tabsSecondaryControls,
  orientation: tabsVerticalControls.orientation
})

const tabsVerticalAlignmentControls = defineControls<TabsProps>()({
  ...tabsSecondaryVerticalControls,
  align: { type: 'enum', options: ['start', 'center', 'end'], initial: 'start' }
})

const brandControls = defineControls<BrandProps>()({
  name: { type: 'string', placeholder: 'Brand name' },
  channel: { type: 'string', placeholder: 'Channel' },
  logoSize: { type: 'number', default: 20, min: 12, max: 48, step: 1 }
})

const brandLogoControls = defineControls<BrandProps>()({
  logoSize: brandControls.logoSize
})
const brandChannelControls = defineControls<BrandProps>()({
  channel: brandControls.channel
})

const chartControls = (initial: number) =>
  defineControls<{ height?: number }>()({
    height: {
      type: 'number',
      default: 300,
      initial,
      min: Math.min(initial, 120),
      max: 400,
      step: 10
    }
  })

const checkboxGroupControls = defineControls<CheckboxGroupProps>()({
  isDisabled: { type: 'boolean' },
  isRequired: { type: 'boolean' },
  isReadOnly: { type: 'boolean' },
  isInvalid: { type: 'boolean' }
})

const disabledCheckboxGroupControls = defineControls<CheckboxGroupProps>()({
  ...checkboxGroupControls,
  isDisabled: { type: 'boolean', initial: true }
})

const requiredCheckboxGroupControls = defineControls<CheckboxGroupProps>()({
  ...checkboxGroupControls,
  isRequired: { type: 'boolean', initial: true }
})

const skeletonControls = defineControls<SkeletonProps>()({
  animationType: {
    type: 'enum',
    options: ['shimmer', 'pulse', 'none'],
    default: 'shimmer'
  }
})

const skeletonComparisonControls = defineControls<SkeletonProps>()({
  animationType: { type: 'enum', options: ['shimmer', 'pulse', 'none'] }
})

const toolbarControls = defineControls<ToolbarProps>()({
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    default: 'horizontal'
  },
  isAttached: { type: 'boolean' }
})

const toolbarVerticalControls = defineControls<ToolbarProps>()({
  isAttached: toolbarControls.isAttached
})

const toolbarAttachedControls = defineControls<ToolbarProps>()({
  orientation: toolbarControls.orientation
})

const linkControls = defineControls<LinkProps>()({
  isDisabled: { type: 'boolean' }
})

const selectControls = defineControls<SelectProps<object>>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  isDisabled: { type: 'boolean' },
  isRequired: { type: 'boolean' },
  isInvalid: { type: 'boolean' },
  fullWidth: { type: 'boolean' }
})

const selectFullWidthControls = defineControls<SelectProps<object>>()({
  variant: selectControls.variant,
  isDisabled: selectControls.isDisabled,
  isRequired: selectControls.isRequired,
  isInvalid: selectControls.isInvalid
})

const selectDisabledControls = defineControls<SelectProps<object>>()({
  variant: selectControls.variant,
  isRequired: selectControls.isRequired,
  isInvalid: selectControls.isInvalid,
  fullWidth: selectControls.fullWidth
})

const selectRequiredControls = defineControls<SelectProps<object>>()({
  variant: selectControls.variant,
  isDisabled: selectControls.isDisabled,
  isInvalid: selectControls.isInvalid,
  fullWidth: selectControls.fullWidth
})

const selectComparisonControls = defineControls<SelectProps<object>>()({
  isDisabled: selectControls.isDisabled,
  isRequired: selectControls.isRequired,
  isInvalid: selectControls.isInvalid,
  fullWidth: selectControls.fullWidth
})

const selectSurfaceControls = defineControls<SelectProps<object>>()({
  isDisabled: selectControls.isDisabled,
  isInvalid: selectControls.isInvalid,
  fullWidth: selectControls.fullWidth
})

const autocompleteControls = defineControls<AutocompleteProps<object>>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  isDisabled: { type: 'boolean' },
  isRequired: { type: 'boolean' },
  isInvalid: { type: 'boolean' },
  fullWidth: { type: 'boolean' }
})

const autocompleteStateControls = defineControls<AutocompleteProps<object>>()({
  isDisabled: autocompleteControls.isDisabled,
  isRequired: autocompleteControls.isRequired,
  isInvalid: autocompleteControls.isInvalid
})

const autocompleteDisabledControls = defineControls<
  AutocompleteProps<object>
>()({
  variant: autocompleteControls.variant,
  isRequired: autocompleteControls.isRequired,
  isInvalid: autocompleteControls.isInvalid,
  fullWidth: autocompleteControls.fullWidth
})

const autocompleteRequiredControls = defineControls<
  AutocompleteProps<object>
>()({
  variant: autocompleteControls.variant,
  isDisabled: autocompleteControls.isDisabled,
  isInvalid: autocompleteControls.isInvalid,
  fullWidth: autocompleteControls.fullWidth
})

const autocompleteVariantComparisonControls = defineControls<
  AutocompleteProps<object>
>()({
  ...autocompleteStateControls,
  fullWidth: autocompleteControls.fullWidth
})

const comboBoxControls = defineControls<ComboBoxProps<object>>()({
  isDisabled: { type: 'boolean' },
  isReadOnly: { type: 'boolean' },
  isRequired: { type: 'boolean' },
  isInvalid: { type: 'boolean' }
})

const comboBoxDisabledControls = defineControls<ComboBoxProps<object>>()({
  isReadOnly: comboBoxControls.isReadOnly,
  isRequired: comboBoxControls.isRequired,
  isInvalid: comboBoxControls.isInvalid
})

const comboBoxReadOnlyControls = defineControls<ComboBoxProps<object>>()({
  isDisabled: comboBoxControls.isDisabled,
  isRequired: comboBoxControls.isRequired,
  isInvalid: comboBoxControls.isInvalid
})

const comboBoxRequiredControls = defineControls<ComboBoxProps<object>>()({
  isDisabled: comboBoxControls.isDisabled,
  isReadOnly: comboBoxControls.isReadOnly,
  isInvalid: comboBoxControls.isInvalid
})

const tagGroupControls = defineControls<TagGroupProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
  variant: { type: 'enum', options: ['default', 'surface'], default: 'default' }
})

const tagGroupSizeComparisonControls = defineControls<TagGroupProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'] },
  variant: tagGroupControls.variant
})

const tagGroupVariantComparisonControls = defineControls<TagGroupProps>()({
  size: tagGroupControls.size,
  variant: { type: 'enum', options: ['default', 'surface'] }
})

const breadcrumbsControls = defineControls<
  Omit<BreadcrumbsProps, 'separator'> & { separator?: string }
>()({
  isDisabled: { type: 'boolean' },
  separator: { type: 'string', placeholder: 'Default separator' }
})
const breadcrumbDisabledControls = { separator: breadcrumbsControls.separator }
const breadcrumbSeparatorControls = {
  isDisabled: breadcrumbsControls.isDisabled
}

const chipControls = defineControls<ChipProps>()({
  color: {
    type: 'enum',
    options: ['default', 'accent', 'success', 'warning', 'danger']
  },
  variant: {
    type: 'enum',
    options: ['primary', 'secondary', 'tertiary', 'soft'],
    default: 'secondary'
  },
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})

const chipSizeControls = { size: chipControls.size }
const chipComparisonControls = defineControls<ChipProps>()({
  color: {
    type: 'enum',
    options: ['default', 'accent', 'success', 'warning', 'danger']
  },
  variant: {
    type: 'enum',
    options: ['primary', 'secondary', 'tertiary', 'soft']
  },
  size: { type: 'enum', options: ['sm', 'md', 'lg'] }
})

const kbdControls = defineControls<KbdProps>()({
  variant: { type: 'enum', options: ['default', 'light'], default: 'default' }
})

const kbdComparisonControls = defineControls<KbdProps>()({
  variant: { type: 'enum', options: ['default', 'light'] }
})

const avatarGroupControls = defineControls<AvatarGroupProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
  color: {
    type: 'enum',
    options: ['default', 'accent', 'success', 'warning', 'danger']
  },
  variant: { type: 'enum', options: ['default', 'soft'] },
  max: { type: 'number', min: 1, max: 10, step: 1 },
  isGrid: { type: 'boolean' },
  overlap: { type: 'enum', options: ['clip', 'ring'], default: 'clip' }
})

const avatarGroupMaxControls = {
  size: avatarGroupControls.size,
  isGrid: avatarGroupControls.isGrid,
  overlap: avatarGroupControls.overlap
}
const avatarGroupSizeFixedControls = {
  isGrid: avatarGroupControls.isGrid,
  overlap: avatarGroupControls.overlap
}
const avatarGroupGridControls = { size: avatarGroupControls.size }
const avatarGroupOverlapControls = defineControls<AvatarGroupProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], initial: 'lg' }
})

const fieldsetControls = defineControls<
  FieldsetProps & ComponentProps<'fieldset'>
>()({
  disabled: { type: 'boolean' }
})

const inputOtpControls = defineControls<InputOTPProps>()({
  isDisabled: { type: 'boolean' },
  isInvalid: { type: 'boolean' }
})

const inputOtpDisabledControls = defineControls<InputOTPProps>()({
  isInvalid: inputOtpControls.isInvalid
})

const inputOtpValidationControls = defineControls<InputOTPProps>()({
  isDisabled: inputOtpControls.isDisabled
})

const tooltipControls = defineControls<TooltipProps>()({
  isDisabled: { type: 'boolean' },
  shouldSkipAnimation: { type: 'boolean' }
})

const holoCardControls = defineControls<HoloCardProps>()({
  activateOnHover: { type: 'boolean' },
  tiltOnTouch: { type: 'boolean', default: true },
  isInteractive: { type: 'boolean', default: true },
  isDisabled: { type: 'boolean' },
  maxTilt: { type: 'number', default: 14.29, min: 0, max: 30, step: 0.1 },
  hoverScale: { type: 'number', default: 1.05, min: 1, max: 1.2, step: 0.01 },
  shineOpacity: { type: 'number', default: 1, min: 0, max: 1, step: 0.05 },
  parallaxStrength: { type: 'number', default: 10, min: 0, max: 30, step: 1 }
})

const holoCardGridControls = defineControls<HoloCardProps>()({
  ...holoCardControls,
  activateOnHover: { type: 'boolean', initial: true },
  maxTilt: {
    type: 'number',
    default: 14.29,
    initial: 8,
    min: 0,
    max: 30,
    step: 0.1
  },
  hoverScale: {
    type: 'number',
    default: 1.05,
    initial: 1.04,
    min: 1,
    max: 1.2,
    step: 0.01
  },
  shineOpacity: {
    type: 'number',
    default: 1,
    initial: 0.55,
    min: 0,
    max: 1,
    step: 0.05
  }
})

const holoCardStaticControls = defineControls<HoloCardProps>()({
  activateOnHover: holoCardControls.activateOnHover,
  tiltOnTouch: holoCardControls.tiltOnTouch,
  isDisabled: holoCardControls.isDisabled,
  maxTilt: holoCardControls.maxTilt,
  hoverScale: holoCardControls.hoverScale,
  shineOpacity: holoCardControls.shineOpacity,
  parallaxStrength: holoCardControls.parallaxStrength
})

const fileTreeControls = defineControls<FileTreeProps<object>>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
  reduceMotion: { type: 'boolean' }
})

const fileTreeSizeComparisonControls = defineControls<FileTreeProps<object>>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'] },
  reduceMotion: fileTreeControls.reduceMotion
})

const fileTreeReducedMotionControls = defineControls<FileTreeProps<object>>()({
  ...fileTreeControls,
  reduceMotion: { type: 'boolean', initial: true }
})

const chatLoaderControls = defineControls<ChatLoaderSkeletonProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
  label: { type: 'string', placeholder: 'Loading status' }
})

const ratingControls = defineControls<RatingProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})

const ratingSizeComparisonControls = defineControls<RatingProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'] }
})

const ratingSmallControls = defineControls<RatingProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], initial: 'sm' }
})

const typographyControls = defineControls<TypographyProps>()({
  align: {
    type: 'enum',
    options: ['start', 'center', 'end', 'justify'],
    default: 'start'
  },
  color: { type: 'enum', options: ['default', 'muted'], default: 'default' },
  weight: { type: 'enum', options: ['normal', 'medium', 'semibold', 'bold'] },
  truncate: { type: 'boolean' }
})

const typographyComparisonControls = defineControls<TypographyProps>()({
  ...typographyControls,
  color: { type: 'enum', options: ['default', 'muted'] }
})

const typographyProseControls = defineControls<{
  dir?: 'ltr' | 'rtl' | 'auto'
}>()({
  dir: { type: 'enum', options: ['ltr', 'rtl', 'auto'], default: 'ltr' }
})

const nativeSelectControls = defineControls<NativeSelectProps>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  fullWidth: { type: 'boolean' },
  isInvalid: { type: 'boolean' }
})

const nativeSelectWideControls = defineControls<NativeSelectProps>()({
  ...nativeSelectControls,
  fullWidth: { type: 'boolean', initial: true }
})

const nativeSelectInvalidControls = defineControls<NativeSelectProps>()({
  ...nativeSelectControls,
  isInvalid: { type: 'boolean', initial: true }
})

const nativeSelectComparisonControls = defineControls<NativeSelectProps>()({
  ...nativeSelectControls,
  variant: { type: 'enum', options: ['primary', 'secondary'] }
})

const numberValueControls = defineControls<NumberValueProps>()({
  notation: {
    type: 'enum',
    options: ['standard', 'compact', 'scientific', 'engineering'],
    default: 'standard'
  },
  signDisplay: {
    type: 'enum',
    options: ['auto', 'always', 'exceptZero', 'never']
  }
})

const numberValueComparisonControls = defineControls<NumberValueProps>()({
  notation: {
    type: 'enum',
    options: ['standard', 'compact', 'scientific', 'engineering']
  },
  signDisplay: numberValueControls.signDisplay,
  locale: { type: 'enum', options: ['en-US', 'de-DE', 'fr-FR', 'ja-JP'] }
})

const numberValueFormatOptionsControls = defineControls<NumberValueProps>()({
  locale: numberValueComparisonControls.locale
})

const trendChipControls = defineControls<TrendChipProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'sm' },
  variant: {
    type: 'enum',
    options: ['primary', 'secondary', 'soft', 'tertiary'],
    default: 'soft'
  }
})

const trendChipSizeComparisonControls = defineControls<TrendChipProps>()({
  ...trendChipControls,
  size: { type: 'enum', options: ['sm', 'md', 'lg'] }
})

const trendChipVariantComparisonControls = defineControls<TrendChipProps>()({
  ...trendChipControls,
  variant: {
    type: 'enum',
    options: ['primary', 'secondary', 'soft', 'tertiary']
  }
})

const kpiProgressControls = defineControls<{
  status?: 'success' | 'warning' | 'danger'
}>()({
  status: {
    type: 'enum',
    options: ['success', 'warning', 'danger'],
    default: 'success'
  }
})

const emptyStateControls = defineControls<EmptyStateProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})

const emptyStateComparisonControls = defineControls<EmptyStateProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'] }
})

const modelSelectorControls = defineControls<ModelSelectorProps>()({
  isDisabled: { type: 'boolean' }
})

const promptInputControls = defineControls<PromptInputProps>()({
  status: {
    type: 'enum',
    options: ['ready', 'submitted', 'streaming', 'error'],
    default: 'ready'
  },
  isDisabled: { type: 'boolean' },
  lockInputOnRun: { type: 'boolean', default: true },
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  layout: {
    type: 'enum',
    options: ['stacked', 'compact', 'inline'],
    default: 'stacked'
  }
})

const promptInputVisualControls = defineControls<PromptInputProps>()({
  isDisabled: promptInputControls.isDisabled,
  size: promptInputControls.size,
  variant: promptInputControls.variant,
  layout: promptInputControls.layout
})

const chatAttachmentControls = defineControls<ChatAttachmentProps>()({
  name: { type: 'string', initial: 'screenshot.png' },
  size: { type: 'number', initial: 248320, min: 0, max: 5000000, step: 1 }
})

const chatAttachmentComparisonControls = defineControls<ChatAttachmentProps>()({
  name: { type: 'string', placeholder: 'File name' },
  size: { type: 'number', min: 0, max: 20000000, step: 1000 }
})

const chatSourceControls = defineControls<ChatSourceProps>()({
  enablePreview: { type: 'boolean', default: true }
})

const chatSourceComposableControls = defineControls<ChatSourceProps>()({
  enablePreview: { type: 'boolean', initial: true }
})

const chatSourcesListControls = defineControls<ChatSourcesListProps>()({
  maxVisible: { type: 'number', initial: 3, min: 1, max: 5, step: 1 }
})

const chatToolControls = defineControls<ChatToolProps>()({
  toolName: { type: 'string', initial: 'getWeather' }
})

const chatToolComparisonControls = defineControls<ChatToolProps>()({
  toolName: { type: 'string', placeholder: 'Tool name' },
  state: {
    type: 'enum',
    options: [
      'input-streaming',
      'input-available',
      'output-available',
      'output-error',
      'requires-action'
    ]
  }
})

const chatToolComposableControls = defineControls<ChatToolProps>()({
  state: chatToolComparisonControls.state
})

const chartTooltipControls = defineControls<
  ComponentProps<typeof ChartTooltip>
>()({
  active: { type: 'boolean', default: true },
  indicator: { type: 'enum', options: ['dot', 'line'], default: 'dot' }
})

const chartTooltipContentControls = defineControls<
  ComponentProps<typeof ChartTooltip.Content>
>()({
  active: { type: 'boolean', default: true },
  indicator: { type: 'enum', options: ['dot', 'line'] },
  hideHeader: { type: 'boolean' }
})

const reasoningControls = defineControls<ComponentProps<typeof Reasoning>>()({
  status: {
    type: 'enum',
    options: ['streaming', 'complete', 'stopped', 'error']
  },
  autoExpand: { type: 'boolean', default: true },
  collapseDelay: { type: 'number', default: 1000, min: 0, step: 100 }
})

const chatListViewControls = defineControls<ChatListViewProps<object>>()({
  density: {
    type: 'enum',
    options: ['comfortable', 'compact'],
    default: 'comfortable'
  }
})

const compactChatListViewControls = defineControls<ChatListViewProps<object>>()(
  {
    density: {
      type: 'enum',
      options: ['comfortable', 'compact'],
      initial: 'compact'
    }
  }
)

const codeBlockControls = defineControls<{
  language?: string
  theme?: string
}>()({
  language: { type: 'string', initial: 'typescript' },
  theme: { type: 'string' }
})

const carouselControls = defineControls<CarouselProps>()({
  type: {
    type: 'enum',
    options: ['in-place', 'modal', 'miniatures'],
    default: 'in-place'
  }
})

const carouselModalControls = defineControls<CarouselProps>()({
  type: {
    type: 'enum',
    options: ['in-place', 'modal', 'miniatures'],
    initial: 'modal'
  }
})

const resizableControls = defineControls<ResizableProps>()({
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    default: 'horizontal'
  }
})

const resizableVerticalControls = defineControls<ResizableProps>()({
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    initial: 'vertical'
  }
})

const listViewControls = defineControls<ListViewProps<object>>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  selectionMode: {
    type: 'enum',
    options: ['none', 'single', 'multiple'],
    initial: 'multiple'
  }
})

const listViewVariantControls = defineControls<ListViewProps<object>>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  }
})

const listViewSecondaryControls = defineControls<ListViewProps<object>>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    initial: 'secondary'
  }
})

const commandBackdropControls = defineControls<CommandBackdropProps>()({
  variant: {
    type: 'enum',
    options: ['opaque', 'blur', 'transparent'],
    default: 'opaque'
  },
  isDismissable: { type: 'boolean', default: true }
})

const commandDismissControls = defineControls<CommandBackdropProps>()({
  isDismissable: { type: 'boolean', default: true }
})

const chatMessageControls = defineControls<ChatMessageAssistantProps>()({
  variant: { type: 'enum', options: ['default', 'card'], default: 'default' }
})

const chatMessageCardControls = defineControls<ChatMessageAssistantProps>()({
  variant: { type: 'enum', options: ['default', 'card'], initial: 'card' }
})

const chainOfThoughtControls = defineControls<ChainOfThoughtProps>()({
  status: {
    type: 'enum',
    options: ['streaming', 'complete', 'stopped', 'error']
  }
})

const bentoCardControls = defineControls<BentoCardProps>()({
  headingAs: {
    type: 'enum',
    options: ['h2', 'h3', 'h4', 'h5', 'h6'],
    initial: 'h3'
  }
})

const galleryCardControls = defineControls<CardGalleryCardProps>()({
  headingAs: {
    type: 'enum',
    options: ['h2', 'h3', 'h4', 'h5', 'h6'],
    initial: 'h3'
  }
})

const sidebarProviderControls = defineControls<SidebarProviderProps>()({
  side: { type: 'enum', options: ['left', 'right'], default: 'left' },
  variant: {
    type: 'enum',
    options: ['sidebar', 'floating', 'inset'],
    default: 'sidebar'
  },
  collapsible: {
    type: 'enum',
    options: ['icon', 'offcanvas', 'none'],
    default: 'icon'
  },
  reduceMotion: { type: 'boolean' }
})

const dataGridControls = defineControls<DataGridProps<object>>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  stickyHeader: { type: 'boolean' },
  allowsColumnResize: { type: 'boolean', default: true }
})

const dataGridSelectionControls = defineControls<DataGridProps<object>>()({
  ...dataGridControls,
  showSelectionCheckboxes: { type: 'boolean', default: true }
})

const dataGridStickyControls = defineControls<DataGridProps<object>>()({
  ...dataGridSelectionControls,
  stickyHeader: { type: 'boolean', initial: true }
})

const mapControls = defineControls<MapRootProps>()({
  theme: { type: 'enum', options: ['light', 'dark'] },
  isLoading: { type: 'boolean' }
})

const dropZoneInputControls = defineControls<DropZoneInputProps>()({
  accept: { type: 'string', placeholder: 'image/*,.pdf' },
  multiple: { type: 'boolean' }
})

const dropZoneFileStatusControls = defineControls<{
  status?: 'uploading' | 'complete' | 'failed'
}>()({
  status: { type: 'enum', options: ['uploading', 'complete', 'failed'] }
})

const rippleControls = defineControls<PressableFeedbackRippleProps>()({
  duration: { type: 'number', default: 150, min: 0, max: 2000, step: 50 },
  isDisabled: { type: 'boolean' }
})

const holdFeedbackControls = defineControls<
  ComponentProps<typeof PressableFeedback.HoldConfirm>
>()({
  duration: { type: 'number', default: 2000, min: 200, max: 5000, step: 100 },
  sweep: {
    type: 'enum',
    options: ['right', 'left', 'down', 'up'],
    default: 'right'
  },
  isDisabled: { type: 'boolean' }
})

const feedbackDisabledControls = defineControls<{ isDisabled?: boolean }>()({
  isDisabled: { type: 'boolean' }
})

const feedbackInitiallyDisabledControls = defineControls<{
  isDisabled?: boolean
}>()({
  isDisabled: { type: 'boolean', initial: true }
})

const highlightControls = defineControls<{ className?: string }>()({
  className: { type: 'string', placeholder: 'CSS classes' }
})

const progressFeedbackControls = defineControls<
  ComponentProps<typeof PressableFeedback.ProgressFeedback>
>()({
  duration: { type: 'number', default: 2000, min: 200, max: 5000, step: 100 },
  sweep: {
    type: 'enum',
    options: ['right', 'left', 'down', 'up'],
    default: 'right'
  },
  isDisabled: { type: 'boolean' }
})

const inlineSelectControls = defineControls<InlineSelectPopoverProps>()({
  placement: { type: 'enum', options: ['bottom', 'top', 'left', 'right'] }
})

const chatMessageCopyControls = defineControls<ChatMessageActionsCopyProps>()({
  isCopied: { type: 'boolean' }
})

const agendaViewSelectorControls = defineControls<AgendaViewSelectorProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'sm' }
})

const kpiGroupControls = defineControls<KPIGroupProps>()({
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    default: 'horizontal'
  }
})

const kpiGroupVerticalControls = defineControls<KPIGroupProps>()({
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    initial: 'vertical'
  }
})

const markdownControls = defineControls<MarkdownProps>()({
  id: { type: 'string', placeholder: 'Generated automatically' }
})

const streamdownControls = defineControls<{
  animated?: boolean
  caret?: 'block' | 'circle'
}>()({
  animated: { type: 'boolean', default: true },
  caret: { type: 'enum', options: ['block', 'circle'], default: 'block' }
})

const notebookTabControls = defineControls<{
  tabMode?: 'sidebar' | 'navbar'
}>()({
  tabMode: { type: 'enum', options: ['sidebar', 'navbar'], default: 'navbar' }
})

const toastProviderDemoControls = defineControls<{
  gap?: number
  scaleFactor?: number
  isExpanded?: boolean
}>()({
  gap: { type: 'number', default: 12, min: 0, max: 32, step: 1 },
  scaleFactor: { type: 'number', default: 0.05, min: 0, max: 1, step: 0.05 },
  isExpanded: { type: 'boolean', default: false }
})
const toastExpandedDemoControls = {
  gap: toastProviderDemoControls.gap,
  scaleFactor: toastProviderDemoControls.scaleFactor
}

const toastTimeoutControls = defineControls<HeroUIToastOptions>()({
  timeout: { type: 'number', default: 4000, min: 0, max: 10000, step: 500 }
})

const toastControls = defineControls<HeroUIToastOptions>()({
  variant: {
    type: 'enum',
    options: ['default', 'accent', 'success', 'warning', 'danger'],
    default: 'default'
  }
})

const sidebarGroupControls = defineControls<{ name?: string }>()({
  name: { type: 'string', placeholder: 'Group label' }
})

const buttonComparisonControls = {
  isDisabled: buttonControls.isDisabled,
  isPending: buttonControls.isPending,
  fullWidth: buttonControls.fullWidth
}

const disabledButtonControls = {
  size: buttonControls.size,
  isPending: buttonControls.isPending,
  fullWidth: buttonControls.fullWidth
}

const fullWidthButtonControls = {
  size: buttonControls.size,
  isDisabled: buttonControls.isDisabled,
  isPending: buttonControls.isPending
}

const pendingButtonControls = {
  variant: buttonControls.variant,
  size: buttonControls.size,
  isDisabled: buttonControls.isDisabled,
  fullWidth: buttonControls.fullWidth
}

const installTabsControls = defineControls<InstallTabsProps>()({
  dev: { type: 'boolean' },
  showIcons: { type: 'boolean', default: true }
})

const developmentInstallTabsControls = defineControls<InstallTabsProps>()({
  dev: { type: 'boolean', initial: true },
  showIcons: { type: 'boolean', default: true, initial: false }
})

const videoPlayerControls = defineControls<VideoPlayerProps>()({
  autoPlay: { type: 'boolean', default: true, initial: false },
  controls: { type: 'boolean' },
  muted: { type: 'boolean', initial: true },
  loop: { type: 'boolean', default: true }
})

// vx-bot/NOTE: React Aria accepts a string here, while its exported root type preserves the
// vx-bot/NOTE: richer Color union. Keep the documentation-facing string contract explicit.
const colorPickerPlacementControls = defineControls<{
  placement?: 'top' | 'bottom' | 'left' | 'right'
}>()({
  placement: {
    type: 'enum',
    options: ['top', 'bottom', 'left', 'right'],
    default: 'bottom'
  }
})

const colorPickerControls = defineControls<{ defaultValue?: string }>()({
  defaultValue: { type: 'color', initial: '#0485F7' }
})

const loaderControls = defineControls<LoaderProps>()({
  variant: {
    type: 'enum',
    options: [
      'ring',
      'classic',
      'dots',
      'pulse',
      'scan',
      'grid',
      'shuffle',
      'wave',
      'sparkle',
      'atom',
      'morph',
      'helix',
      'twist',
      'infinity'
    ]
  },
  size: { type: 'enum', options: ['sm', 'md', 'lg'], initial: 'lg' },
  color: {
    type: 'enum',
    options: ['accent', 'current', 'success', 'warning', 'danger'],
    default: 'accent'
  }
})

const loaderSizeComparisonControls = defineControls<LoaderProps>()({
  variant: { ...loaderControls.variant, initial: 'grid' },
  size: { type: 'enum', options: ['sm', 'md', 'lg'] },
  color: loaderControls.color
})

const loaderWithLabelControls = defineControls<LoaderProps>()({
  ...loaderControls,
  size: { type: 'enum', options: ['sm', 'md', 'lg'], initial: 'sm' },
  label: { type: 'string', placeholder: 'Example label' }
})

const loaderCompositionControls = defineControls<LoaderProps>()({
  ...loaderControls,
  variant: { ...loaderControls.variant, initial: 'infinity' },
  size: { type: 'enum', options: ['sm', 'md', 'lg'], initial: 'sm' }
})

const avatarExtraControls = defineControls<AvatarProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
  color: {
    type: 'enum',
    options: ['default', 'accent', 'success', 'warning', 'danger'],
    default: 'default'
  },
  variant: { type: 'enum', options: ['default', 'soft'], default: 'default' }
})

const avatarSizeComparisonControls = {
  color: avatarExtraControls.color,
  variant: avatarExtraControls.variant
}
const avatarColorComparisonControls = {
  size: avatarExtraControls.size,
  variant: avatarExtraControls.variant
}
const avatarVariantComparisonControls = { size: avatarExtraControls.size }

const separatorExtraControls = defineControls<SeparatorProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary', 'tertiary'],
    default: 'default'
  },
  isDecorative: { type: 'boolean' }
})
const separatorComparisonControls = defineControls<SeparatorProps>()({
  variant: { type: 'enum', options: ['default', 'secondary', 'tertiary'] },
  isDecorative: { type: 'boolean' }
})
const separatorBasicControls = defineControls<SeparatorProps>()({
  ...separatorExtraControls,
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical']
  }
})

const inputGroupExtraControls = defineControls<InputGroupProps>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  fullWidth: { type: 'boolean' }
})

const inputGroupComparisonControls = defineControls<InputGroupProps>()({
  ...inputGroupExtraControls,
  variant: { type: 'enum', options: ['primary', 'secondary'] }
})

const inputGroupSurfaceControls = defineControls<InputGroupProps>()({
  ...inputGroupExtraControls,
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    initial: 'secondary'
  }
})

const inputGroupFullWidthControls = defineControls<InputGroupProps>()({
  ...inputGroupExtraControls,
  fullWidth: { type: 'boolean', initial: true }
})

const cardExtraControls = defineControls<CardProps>()({
  variant: {
    type: 'enum',
    options: ['transparent', 'default', 'secondary', 'tertiary'],
    default: 'default'
  }
})
const cardComparisonControls = defineControls<CardProps>()({
  variant: {
    type: 'enum',
    options: ['transparent', 'default', 'secondary', 'tertiary']
  }
})

const sliderExtraControls = defineControls<SliderProps>()({
  isDisabled: { type: 'boolean' },
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    default: 'horizontal'
  }
})

const sliderBasicControls = defineControls<SliderProps>()({
  ...sliderExtraControls,
  minValue: { type: 'number', default: 0, min: 0, max: 25, step: 1 },
  maxValue: { type: 'number', default: 100, min: 50, max: 200, step: 1 },
  step: { type: 'number', default: 1, min: 1, max: 10, step: 1 }
})

const sliderVerticalControls = defineControls<SliderProps>()({
  ...sliderExtraControls,
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    initial: 'vertical'
  }
})

const sliderDisabledControls = defineControls<SliderProps>()({
  ...sliderExtraControls,
  isDisabled: { type: 'boolean', initial: true }
})

const paginationExtraControls = defineControls<PaginationProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})

const paginationComparisonControls = defineControls<PaginationProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'] }
})

const scrollShadowExtraControls = defineControls<ScrollShadowProps>()({
  hideScrollBar: { type: 'boolean' },
  isEnabled: { type: 'boolean', default: true }
})

const scrollShadowHiddenControls = defineControls<ScrollShadowProps>()({
  isEnabled: scrollShadowExtraControls.isEnabled
})

const closeButtonExtraControls = defineControls<CloseButtonProps>()({
  isDisabled: { type: 'boolean' }
})

const alertComparisonControls = defineControls<AlertProps>()({
  status: {
    type: 'enum',
    options: ['default', 'accent', 'success', 'warning', 'danger']
  }
})

const styledAlertControls = defineControls<AlertProps>()({
  status: {
    type: 'enum',
    options: ['default', 'accent', 'success', 'warning', 'danger'],
    initial: 'warning'
  }
})

const surfaceExtraControls = defineControls<SurfaceProps>()({
  variant: {
    type: 'enum',
    options: ['transparent', 'default', 'secondary', 'tertiary'],
    default: 'default'
  }
})
const surfaceComparisonControls = defineControls<SurfaceProps>()({
  variant: {
    type: 'enum',
    options: ['transparent', 'default', 'secondary', 'tertiary']
  }
})

const buttonGroupExtraControls = defineControls<ButtonGroupProps>()({
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    default: 'horizontal'
  },
  fullWidth: { type: 'boolean' },
  isDisabled: { type: 'boolean' }
})

const buttonGroupBasicControls = defineControls<ButtonGroupProps>()({
  variant: {
    type: 'enum',
    options: [
      'primary',
      'secondary',
      'tertiary',
      'outline',
      'ghost',
      'danger',
      'danger-soft'
    ]
  },
  size: { type: 'enum', options: ['sm', 'md', 'lg'] },
  ...buttonGroupExtraControls
})

const orientationComparisonControls = {
  fullWidth: buttonGroupExtraControls.fullWidth,
  isDisabled: buttonGroupExtraControls.isDisabled
}
const disabledGroupControls = {
  orientation: buttonGroupExtraControls.orientation,
  fullWidth: buttonGroupExtraControls.fullWidth
}
const fullWidthGroupControls = {
  orientation: buttonGroupExtraControls.orientation,
  isDisabled: buttonGroupExtraControls.isDisabled
}

const disclosureGroupExtraControls = defineControls<DisclosureGroupProps>()({
  allowsMultipleExpanded: { type: 'boolean' },
  isDisabled: { type: 'boolean' }
})

const listBoxExtraControls = defineControls<ListBoxProps<object>>()({
  variant: { type: 'enum', options: ['default', 'danger'], default: 'default' }
})

const formExtraControls = defineControls<FormProps>()({
  validationBehavior: {
    type: 'enum',
    options: ['native', 'aria'],
    default: 'native'
  }
})

const dropdownExtraControls = defineControls<DropdownProps>()({
  trigger: { type: 'enum', options: ['press', 'longPress'], default: 'press' }
})

const sheetExtraControls = defineControls<SheetProps>()({
  placement: {
    type: 'enum',
    options: ['bottom', 'top', 'left', 'right'],
    default: 'bottom'
  },
  isDismissable: { type: 'boolean', default: true },
  isDetached: { type: 'boolean' }
})

const calendarDisabledControls = defineControls<CalendarProps>()({
  firstDayOfWeek: calendarControls.firstDayOfWeek,
  isReadOnly: calendarControls.isReadOnly
})

const calendarReadOnlyControls = defineControls<CalendarProps>()({
  firstDayOfWeek: calendarControls.firstDayOfWeek,
  isDisabled: calendarControls.isDisabled
})

const localeRangeCalendarControls = defineControls<RangeCalendarProps>()({
  ...rangeCalendarControls,
  firstDayOfWeek: {
    type: 'enum',
    options: rangeCalendarControls.firstDayOfWeek.options
  }
})

const rangeCalendarDisabledControls = defineControls<RangeCalendarProps>()({
  firstDayOfWeek: localeRangeCalendarControls.firstDayOfWeek,
  isReadOnly: rangeCalendarControls.isReadOnly
})

const rangeCalendarReadOnlyControls = defineControls<RangeCalendarProps>()({
  firstDayOfWeek: localeRangeCalendarControls.firstDayOfWeek,
  isDisabled: rangeCalendarControls.isDisabled
})

const dateFieldDisabledControls = defineControls<DateFieldProps<DateValue>>()({
  granularity: dateFieldControls.granularity,
  isInvalid: dateFieldControls.isInvalid,
  isReadOnly: dateFieldControls.isReadOnly,
  isRequired: dateFieldControls.isRequired
})

const dateFieldInvalidControls = defineControls<DateFieldProps<DateValue>>()({
  granularity: dateFieldControls.granularity,
  isDisabled: dateFieldControls.isDisabled,
  isReadOnly: dateFieldControls.isReadOnly
})

const dateFieldRequiredControls = defineControls<DateFieldProps<DateValue>>()({
  ...dateFieldInvalidControls,
  isInvalid: dateFieldControls.isInvalid
})

const dateFieldGranularityControls = defineControls<
  DateFieldProps<DateValue>
>()({
  isDisabled: dateFieldControls.isDisabled,
  isInvalid: dateFieldControls.isInvalid,
  isReadOnly: dateFieldControls.isReadOnly,
  isRequired: dateFieldControls.isRequired
})

const dateFieldValidationControls = defineControls<DateFieldProps<DateValue>>()(
  {
    granularity: dateFieldControls.granularity,
    isDisabled: dateFieldControls.isDisabled,
    isReadOnly: dateFieldControls.isReadOnly,
    isRequired: dateFieldControls.isRequired
  }
)

const datePickerFormatControls = defineControls<DatePickerProps<DateValue>>()({
  isDisabled: datePickerControls.isDisabled,
  isInvalid: datePickerControls.isInvalid,
  isReadOnly: datePickerControls.isReadOnly,
  isRequired: datePickerControls.isRequired
})

const datePickerDisabledControls = defineControls<DatePickerProps<DateValue>>()(
  {
    granularity: datePickerControls.granularity,
    isInvalid: datePickerControls.isInvalid,
    isReadOnly: datePickerControls.isReadOnly,
    isRequired: datePickerControls.isRequired
  }
)

const datePickerValidationControls = defineControls<
  DatePickerProps<DateValue>
>()({
  granularity: datePickerControls.granularity,
  isDisabled: datePickerControls.isDisabled,
  isReadOnly: datePickerControls.isReadOnly
})

const inputOnSurfaceControls = { disabled: inputControls.disabled }
const inputVariantsControls = { disabled: inputControls.disabled }
const textareaOnSurfaceControls = { disabled: textAreaControls.disabled }
const textareaVariantsControls = { disabled: textAreaControls.disabled }
const toggleButtonDisabledControls = {
  variant: toggleButtonControls.variant,
  size: toggleButtonControls.size
}
const toggleButtonIconOnlyControls = {
  size: toggleButtonControls.size,
  isDisabled: toggleButtonControls.isDisabled
}
const toggleButtonSizesControls = {
  variant: toggleButtonControls.variant,
  isDisabled: toggleButtonControls.isDisabled
}
const toggleButtonVariantsControls = {
  size: toggleButtonControls.size,
  isDisabled: toggleButtonControls.isDisabled
}
const spinnerColorsControls = { size: spinnerControls.size }
const spinnerCustomStylesControls = { color: spinnerControls.color }
const spinnerSizesControls = { color: spinnerControls.color }

const progressBarColorsControls = {
  value: { ...progressBarControls.value, initial: 50 },
  size: progressBarControls.size,
  isIndeterminate: progressBarControls.isIndeterminate
}
const progressBarCustomStylesControls = {
  value: { ...progressBarControls.value, initial: 45 },
  color: progressBarControls.color,
  size: progressBarControls.size,
  isIndeterminate: progressBarControls.isIndeterminate
}
const progressBarCustomValueControls = {
  color: progressBarControls.color,
  size: progressBarControls.size,
  isIndeterminate: progressBarControls.isIndeterminate
}
const progressBarIndeterminateControls = {
  color: progressBarControls.color,
  size: progressBarControls.size
}
const progressBarSizesControls = {
  color: progressBarControls.color,
  isIndeterminate: progressBarControls.isIndeterminate
}
const progressBarWithoutLabelControls = {
  value: { ...progressBarControls.value, initial: 45 },
  color: progressBarControls.color,
  size: progressBarControls.size,
  isIndeterminate: progressBarControls.isIndeterminate
}
const progressCircleColorsControls = {
  value: { ...progressCircleControls.value, initial: 60 },
  size: progressCircleControls.size,
  isIndeterminate: progressCircleControls.isIndeterminate
}
const progressCircleCustomStylesControls = {
  value: { ...progressCircleControls.value, initial: 68 },
  color: progressCircleControls.color,
  size: progressCircleControls.size,
  isIndeterminate: progressCircleControls.isIndeterminate
}
const progressCircleCustomSvgControls = {
  value: { ...progressCircleControls.value, initial: 60 },
  color: progressCircleControls.color,
  size: progressCircleControls.size,
  isIndeterminate: progressCircleControls.isIndeterminate
}
const progressCircleIndeterminateControls = {
  color: progressCircleControls.color,
  size: progressCircleControls.size
}
const progressCircleSizesControls = {
  color: progressCircleControls.color,
  isIndeterminate: progressCircleControls.isIndeterminate
}
const progressCircleWithLabelControls = {
  value: { ...progressCircleControls.value, initial: 75 },
  color: progressCircleControls.color,
  size: progressCircleControls.size,
  isIndeterminate: progressCircleControls.isIndeterminate
}
const meterColorsControls = {
  value: { ...meterControls.value, initial: 50 },
  size: meterControls.size
}
const meterCustomStylesControls = {
  value: { ...meterControls.value, initial: 68 },
  color: meterControls.color,
  size: meterControls.size
}
const meterCustomValueControls = {
  color: meterControls.color,
  size: meterControls.size
}
const meterSizesControls = {
  value: {
    ...meterControls.value,
    default: 60,
    initial: 60,
    applyOnInteraction: true
  }
}
const meterWithoutLabelControls = {
  value: { ...meterControls.value, initial: 45 },
  color: meterControls.color,
  size: meterControls.size
}

const colorSliderDemoControls = { isDisabled: colorSliderControls.isDisabled }
const colorSliderDisabledDemoControls = {
  isDisabled: { type: 'boolean', default: true }
} as const

const colorAreaControlledControls = {
  isDisabled: colorAreaControls.isDisabled,
  showDots: colorAreaControls.showDots
}
const colorAreaDisabledControls = {
  colorSpace: colorAreaControls.colorSpace,
  xChannel: colorAreaControls.xChannel,
  yChannel: colorAreaControls.yChannel,
  showDots: colorAreaControls.showDots
}
const colorAreaSpaceAndChannelsControls = {
  isDisabled: colorAreaControls.isDisabled,
  showDots: colorAreaControls.showDots
}
const colorAreaWithDotsControls = {
  colorSpace: colorAreaControls.colorSpace,
  xChannel: colorAreaControls.xChannel,
  yChannel: colorAreaControls.yChannel,
  isDisabled: colorAreaControls.isDisabled
}
const colorSwatchCustomStylesControls = { shape: colorSwatchControls.shape }
const colorSwatchShapesControls = { size: colorSwatchControls.size }
const colorSwatchSizesControls = { shape: colorSwatchControls.shape }

const swatchPickerSizeControls = {
  variant: colorSwatchPickerControls.variant,
  layout: colorSwatchPickerControls.layout
}
const swatchPickerLayoutControls = {
  size: colorSwatchPickerControls.size,
  variant: colorSwatchPickerControls.variant
}
const swatchPickerVariantControls = {
  size: colorSwatchPickerControls.size,
  layout: colorSwatchPickerControls.layout
}

const toggleGroupAttachedControls = {
  size: toggleButtonGroupControls.size,
  orientation: toggleButtonGroupControls.orientation,
  isDisabled: toggleButtonGroupControls.isDisabled
}
const toggleGroupDisabledControls = {
  size: toggleButtonGroupControls.size,
  orientation: toggleButtonGroupControls.orientation,
  isDetached: toggleButtonGroupControls.isDetached
}
const toggleGroupOrientationControls = {
  size: toggleButtonGroupControls.size,
  isDetached: toggleButtonGroupControls.isDetached,
  isDisabled: toggleButtonGroupControls.isDisabled
}
const toggleGroupSizeControls = {
  orientation: toggleButtonGroupControls.orientation,
  isDetached: toggleButtonGroupControls.isDetached,
  isDisabled: toggleButtonGroupControls.isDisabled
}

const colorFieldChannelControls = {
  isDisabled: colorFieldControls.isDisabled,
  isInvalid: colorFieldControls.isInvalid,
  isReadOnly: colorFieldControls.isReadOnly,
  isRequired: colorFieldControls.isRequired
}
const colorFieldDisabledControls = {
  colorSpace: colorFieldControls.colorSpace,
  channel: colorFieldControls.channel,
  isInvalid: colorFieldControls.isInvalid,
  isReadOnly: colorFieldControls.isReadOnly,
  isRequired: colorFieldControls.isRequired
}
const colorFieldRequiredControls = {
  colorSpace: colorFieldControls.colorSpace,
  channel: colorFieldControls.channel,
  isDisabled: colorFieldControls.isDisabled,
  isInvalid: colorFieldControls.isInvalid,
  isReadOnly: colorFieldControls.isReadOnly
}
const colorFieldInvalidControls = {
  colorSpace: colorFieldControls.colorSpace,
  channel: colorFieldControls.channel,
  isDisabled: colorFieldControls.isDisabled,
  isReadOnly: colorFieldControls.isReadOnly
}

const textFieldDisabledControls = {
  variant: textFieldControls.variant,
  isInvalid: textFieldControls.isInvalid,
  isReadOnly: textFieldControls.isReadOnly,
  isRequired: textFieldControls.isRequired
}
const textFieldVariantControls = {
  isDisabled: textFieldControls.isDisabled,
  isInvalid: textFieldControls.isInvalid,
  isReadOnly: textFieldControls.isReadOnly,
  isRequired: textFieldControls.isRequired
}
const textFieldRequiredControls = {
  variant: textFieldControls.variant,
  isDisabled: textFieldControls.isDisabled,
  isInvalid: textFieldControls.isInvalid,
  isReadOnly: textFieldControls.isReadOnly
}
const textFieldInvalidControls = {
  variant: textFieldControls.variant,
  isDisabled: textFieldControls.isDisabled,
  isReadOnly: textFieldControls.isReadOnly,
  isRequired: textFieldControls.isRequired
}
const textFieldValidationControls = {
  variant: textFieldControls.variant,
  isDisabled: textFieldControls.isDisabled,
  isReadOnly: textFieldControls.isReadOnly
}

const radioGroupDisabledControls = {
  variant: radioGroupControls.variant,
  orientation: radioGroupControls.orientation,
  isInvalid: radioGroupControls.isInvalid
}
const radioGroupVariantControls = {
  orientation: radioGroupControls.orientation,
  isDisabled: radioGroupControls.isDisabled,
  isInvalid: radioGroupControls.isInvalid
}
const radioGroupHorizontalControls = {
  variant: radioGroupControls.variant,
  isDisabled: radioGroupControls.isDisabled,
  isInvalid: radioGroupControls.isInvalid
}

const switchDisabledControls = {
  size: switchControls.size,
  isReadOnly: switchControls.isReadOnly
}
const switchSizeControls = {
  isDisabled: switchControls.isDisabled,
  isReadOnly: switchControls.isReadOnly
}

const searchFieldDisabledControls = {
  variant: searchFieldControls.variant,
  isInvalid: searchFieldControls.isInvalid
}
const searchFieldVariantControls = {
  isDisabled: searchFieldControls.isDisabled,
  isInvalid: searchFieldControls.isInvalid
}
const searchFieldValidationControls = {
  variant: searchFieldControls.variant,
  isDisabled: searchFieldControls.isDisabled
}

const checkboxDisabledControls = {
  variant: checkboxControls.variant,
  isIndeterminate: checkboxControls.isIndeterminate,
  isInvalid: checkboxControls.isInvalid
}
const checkboxInvalidControls = {
  variant: checkboxControls.variant,
  isDisabled: checkboxControls.isDisabled,
  isIndeterminate: checkboxControls.isIndeterminate
}
const checkboxVariantsControls = {
  isDisabled: checkboxControls.isDisabled,
  isIndeterminate: checkboxControls.isIndeterminate,
  isInvalid: checkboxControls.isInvalid
}
const checkboxIndeterminateControls = {
  variant: checkboxControls.variant,
  isDisabled: checkboxControls.isDisabled,
  isInvalid: checkboxControls.isInvalid
}

const numberFieldDisabledControls = {
  variant: numberFieldControls.variant,
  isInvalid: numberFieldControls.isInvalid,
  isReadOnly: numberFieldControls.isReadOnly
}
const numberFieldVariantControls = {
  isDisabled: numberFieldControls.isDisabled,
  isInvalid: numberFieldControls.isInvalid,
  isReadOnly: numberFieldControls.isReadOnly
}
const numberFieldValidationControls = {
  variant: numberFieldControls.variant,
  isDisabled: numberFieldControls.isDisabled,
  isReadOnly: numberFieldControls.isReadOnly
}

const dateRangePickerDisabledControls = defineControls<
  DateRangePickerProps<DateValue>
>()({
  isInvalid: dateRangePickerControls.isInvalid,
  isReadOnly: dateRangePickerControls.isReadOnly,
  isRequired: dateRangePickerControls.isRequired
})

const dateRangePickerValidationControls = defineControls<
  DateRangePickerProps<DateValue>
>()({
  isDisabled: dateRangePickerControls.isDisabled,
  isReadOnly: dateRangePickerControls.isReadOnly
})

const timeFieldDisabledControls = defineControls<TimeFieldProps<TimeValue>>()({
  granularity: timeFieldControls.granularity,
  isInvalid: timeFieldControls.isInvalid,
  isReadOnly: timeFieldControls.isReadOnly,
  isRequired: timeFieldControls.isRequired
})

const timeFieldInvalidControls = defineControls<TimeFieldProps<TimeValue>>()({
  granularity: timeFieldControls.granularity,
  isDisabled: timeFieldControls.isDisabled,
  isReadOnly: timeFieldControls.isReadOnly
})

const timeFieldRequiredControls = defineControls<TimeFieldProps<TimeValue>>()({
  ...timeFieldInvalidControls,
  isInvalid: timeFieldControls.isInvalid
})

const timeFieldValidationControls = defineControls<TimeFieldProps<TimeValue>>()(
  {
    ...timeFieldInvalidControls,
    isRequired: timeFieldControls.isRequired
  }
)

const sheetSnapControls = defineControls<SheetProps>()({
  isDismissable: sheetExtraControls.isDismissable,
  isDetached: sheetExtraControls.isDetached
})

const sheetDismissControls = defineControls<SheetProps>()({
  isDismissable: sheetExtraControls.isDismissable
})

const sheetNonDismissControls = defineControls<SheetProps>()({
  placement: sheetExtraControls.placement,
  isDetached: sheetExtraControls.isDetached
})

const badgeExtraControls = defineControls<BadgeProps>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary', 'soft'],
    default: 'primary'
  },
  size: {
    type: 'enum',
    options: ['sm', 'md', 'lg'],
    default: 'md',
    initial: 'sm'
  }
})

const badgeSizeControl = { size: badgeExtraControls.size }
const badgeVariantControl = { variant: badgeExtraControls.variant }
const badgeBasicControls = defineControls<BadgeProps>()({
  ...badgeExtraControls,
  color: {
    type: 'enum',
    options: ['default', 'accent', 'success', 'warning', 'danger']
  },
  placement: {
    type: 'enum',
    options: ['top-right', 'top-left', 'bottom-right', 'bottom-left']
  }
})

const tableExtraControls = defineControls<TableProps>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  }
})

const tableSecondaryControls = defineControls<TableProps>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    initial: 'secondary'
  }
})

const labelExtraControls = defineControls<LabelProps>()({
  isRequired: { type: 'boolean' },
  isDisabled: { type: 'boolean' },
  isInvalid: { type: 'boolean' }
})

const disclosureExtraControls = defineControls<DisclosureProps>()({
  isDisabled: { type: 'boolean' }
})

const dropdownLongPressControls = defineControls<DropdownProps>()({
  trigger: {
    type: 'enum',
    options: ['press', 'longPress'],
    initial: 'longPress'
  }
})

const alertDialogBackdropPropsExtraControls =
  defineControls<AlertDialogBackdropProps>()({
    variant: {
      type: 'enum',
      options: ['opaque', 'blur', 'transparent'],
      default: 'opaque'
    },
    isDismissable: { type: 'boolean', default: false },
    isKeyboardDismissDisabled: { type: 'boolean', default: true }
  })

const drawerBackdropPropsExtraControls = defineControls<DrawerBackdropProps>()({
  variant: {
    type: 'enum',
    options: ['opaque', 'blur', 'transparent'],
    default: 'opaque'
  },
  isDismissable: { type: 'boolean', default: true },
  isKeyboardDismissDisabled: { type: 'boolean', default: false }
})

const modalBackdropPropsExtraControls = defineControls<ModalBackdropProps>()({
  variant: {
    type: 'enum',
    options: ['opaque', 'blur', 'transparent'],
    default: 'opaque'
  },
  isDismissable: { type: 'boolean', default: true },
  isKeyboardDismissDisabled: { type: 'boolean', default: false }
})

const modalBackdropVariantsControls = {
  isDismissable: modalBackdropPropsExtraControls.isDismissable,
  isKeyboardDismissDisabled:
    modalBackdropPropsExtraControls.isKeyboardDismissDisabled
}
const modalCustomBackdropControls = {
  isDismissable: modalBackdropPropsExtraControls.isDismissable,
  isKeyboardDismissDisabled:
    modalBackdropPropsExtraControls.isKeyboardDismissDisabled
}
const modalCustomStylesControls = {
  isDismissable: modalBackdropPropsExtraControls.isDismissable,
  isKeyboardDismissDisabled:
    modalBackdropPropsExtraControls.isKeyboardDismissDisabled
}
const modalDismissBehaviorControls = {
  variant: modalBackdropPropsExtraControls.variant
}
const alertDialogBackdropVariantsControls = {
  isDismissable: alertDialogBackdropPropsExtraControls.isDismissable,
  isKeyboardDismissDisabled:
    alertDialogBackdropPropsExtraControls.isKeyboardDismissDisabled
}
const alertDialogCustomBackdropControls = {
  isDismissable: alertDialogBackdropPropsExtraControls.isDismissable,
  isKeyboardDismissDisabled:
    alertDialogBackdropPropsExtraControls.isKeyboardDismissDisabled
}
const alertDialogCustomStylesControls = {
  isDismissable: alertDialogBackdropPropsExtraControls.isDismissable,
  isKeyboardDismissDisabled:
    alertDialogBackdropPropsExtraControls.isKeyboardDismissDisabled
}
const alertDialogDismissBehaviorControls = {
  variant: alertDialogBackdropPropsExtraControls.variant
}
const drawerBackdropVariantsControls = {
  isDismissable: drawerBackdropPropsExtraControls.isDismissable,
  isKeyboardDismissDisabled:
    drawerBackdropPropsExtraControls.isKeyboardDismissDisabled
}
const drawerCustomStylesControls = {
  isDismissable: drawerBackdropPropsExtraControls.isDismissable,
  isKeyboardDismissDisabled:
    drawerBackdropPropsExtraControls.isKeyboardDismissDisabled
}
const drawerNonDismissableControls = {
  variant: drawerBackdropPropsExtraControls.variant,
  isKeyboardDismissDisabled:
    drawerBackdropPropsExtraControls.isKeyboardDismissDisabled
}

const popoverContentPropsExtraControls = defineControls<PopoverContentProps>()({
  placement: {
    type: 'enum',
    options: ['top', 'bottom', 'left', 'right'],
    default: 'bottom'
  },
  offset: { type: 'number', default: 8, min: 0, max: 40, step: 1 },
  shouldFlip: { type: 'boolean', default: true }
})

const popoverPlacementControls = defineControls<PopoverContentProps>()({
  ...popoverContentPropsExtraControls,
  placement: { type: 'enum', options: ['top', 'bottom', 'left', 'right'] }
})

const popoverArrowControls = defineControls<PopoverContentProps>()({
  placement: popoverContentPropsExtraControls.placement,
  shouldFlip: popoverContentPropsExtraControls.shouldFlip
})

const promptSuggestionExtraControls = defineControls<PromptSuggestionProps>()({
  variant: { type: 'enum', options: ['pill', 'card'], default: 'pill' }
})

const promptSuggestionCardControls = defineControls<PromptSuggestionProps>()({
  variant: { type: 'enum', options: ['pill', 'card'], initial: 'card' }
})

const actionBarExtraControls = defineControls<ActionBarProps>()({
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    default: 'horizontal'
  }
})

const floatingTocExtraControls = defineControls<FloatingTocProps>()({
  placement: { type: 'enum', options: ['left', 'right'], default: 'right' }
})

const itemCardGroupExtraControls = defineControls<ItemCardGroupProps>()({
  layout: { type: 'enum', options: ['list', 'grid'], default: 'list' }
})

const itemCardGroupGridControls = defineControls<ItemCardGroupProps>()({
  layout: { type: 'enum', options: ['list', 'grid'], default: 'grid' }
})

const itemCardExtraControls = defineControls<ItemCardProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary', 'tertiary', 'outline', 'transparent'],
    default: 'default'
  }
})

const kanbanExtraControls = defineControls<KanbanProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})
const kanbanSizeComparisonControls = defineControls<KanbanProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'] }
})

const timelineExtraControls = defineControls<TimelineProps>()({
  axis: { type: 'enum', options: ['start', 'center'] },
  placement: { type: 'enum', options: ['start', 'end', 'alternate'] },
  size: { type: 'enum', options: ['sm', 'md', 'lg'] },
  density: { type: 'enum', options: ['compact', 'comfortable'] },
  itemAlign: { type: 'enum', options: ['start', 'center'] }
})

const emojiReactionButtonExtraControls =
  defineControls<EmojiReactionButtonProps>()({
    size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
  })
const emojiSizeComparisonControls = defineControls<EmojiPickerProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'] }
})

const cellColorPickerExtraControls = defineControls<CellColorPickerProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary'],
    default: 'default'
  }
})

const cellSelectExtraControls = defineControls<CellSelectProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary'],
    default: 'default'
  }
})

const cellSliderExtraControls = defineControls<CellSliderProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary'],
    default: 'default'
  }
})

const cellSliderComparisonControls = defineControls<CellSliderProps>()({
  variant: { type: 'enum', options: ['default', 'secondary'] }
})

const cellSliderSecondaryControls = defineControls<CellSliderProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary'],
    initial: 'secondary'
  }
})

const cellSelectComparisonControls = defineControls<CellSelectProps>()({
  variant: { type: 'enum', options: ['default', 'secondary'] }
})

const cellColorPickerComparisonControls =
  defineControls<CellColorPickerProps>()({
    variant: { type: 'enum', options: ['default', 'secondary'] }
  })

const cellSwitchExtraControls = defineControls<CellSwitchProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary'],
    default: 'default'
  }
})

const cellSwitchComparisonControls = defineControls<CellSwitchProps>()({
  variant: { type: 'enum', options: ['default', 'secondary'] }
})

const cellSwitchSecondaryControls = defineControls<CellSwitchProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary'],
    initial: 'secondary'
  }
})

const checkboxButtonGroupExtraControls =
  defineControls<CheckboxButtonGroupProps>()({
    layout: { type: 'enum', options: ['flex', 'grid'], default: 'flex' }
  })

const numberStepperExtraControls = defineControls<NumberStepperProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})

const numberStepperSizeComparisonControls =
  defineControls<NumberStepperProps>()({
    size: { type: 'enum', options: ['sm', 'md', 'lg'] }
  })

const numberStepperSmallControls = defineControls<NumberStepperProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], initial: 'sm' }
})

const radioButtonGroupExtraControls = defineControls<RadioButtonGroupProps>()({
  layout: { type: 'enum', options: ['flex', 'grid'], default: 'flex' }
})

const checkboxButtonGroupGridControls =
  defineControls<CheckboxButtonGroupProps>()({
    layout: { type: 'enum', options: ['flex', 'grid'], initial: 'grid' }
  })

const radioButtonGroupGridControls = defineControls<RadioButtonGroupProps>()({
  layout: { type: 'enum', options: ['flex', 'grid'], initial: 'grid' }
})

const navbarExtraControls = defineControls<NavbarProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})

const navbarSmallControls = defineControls<NavbarProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], initial: 'sm' }
})

const segmentExtraControls = defineControls<SegmentProps>()({
  variant: { type: 'enum', options: ['default', 'ghost'], default: 'default' }
})

const segmentExampleControls = defineControls<SegmentProps>()({
  variant: { type: 'enum', options: ['default', 'ghost'] },
  size: { type: 'enum', options: ['sm', 'md', 'lg'] },
  isDisabled: { type: 'boolean' }
})

const segmentDisabledControls = defineControls<SegmentProps>()({
  ...segmentExampleControls,
  isDisabled: { type: 'boolean', initial: true }
})

const stepperExtraControls = defineControls<StepperProps>()({
  orientation: {
    type: 'enum',
    options: ['horizontal', 'vertical'],
    default: 'horizontal'
  },
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})

const stepperExampleControls = defineControls<StepperProps>()({
  orientation: { type: 'enum', options: ['horizontal', 'vertical'] },
  size: { type: 'enum', options: ['sm', 'md', 'lg'] }
})

const emojiPickerExtraControls = defineControls<EmojiPickerProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }
})

const hoverCardExtraControls = defineControls<HoverCardProps>()({
  isDisabled: { type: 'boolean' },
  openDelay: { type: 'number', default: 700, min: 0, max: 2000, step: 100 },
  closeDelay: { type: 'number', default: 300, min: 0, max: 2000, step: 100 }
})

const hoverCardDisabledControls = defineControls<HoverCardProps>()({
  isDisabled: { type: 'boolean' }
})

const contextMenuExtraControls = defineControls<ContextMenuProps>()({
  isDisabled: { type: 'boolean' }
})

const richTextEditorExtraControls = defineControls<RichTextEditorProps>()({
  variant: {
    type: 'enum',
    options: ['primary', 'secondary'],
    default: 'primary'
  },
  isDisabled: { type: 'boolean' },
  isReadOnly: { type: 'boolean' }
})

const richTextEditorVariantControls = defineControls<RichTextEditorProps>()({
  variant: richTextEditorExtraControls.variant
})

const chatConversationExtraControls = defineControls<ChatConversationProps>()({
  resize: { type: 'enum', options: ['instant', 'smooth'], default: 'smooth' }
})

const appLayoutExtraControls = defineControls<AppLayoutProps>()({
  reduceMotion: { type: 'boolean' },
  sidebarResizable: { type: 'boolean' },
  asideResizable: { type: 'boolean' }
})

const appLayoutResizableAsideControls = defineControls<AppLayoutProps>()({
  ...appLayoutExtraControls,
  sidebarResizable: { type: 'boolean', initial: true },
  asideResizable: { type: 'boolean', initial: true }
})

const appLayoutResizableSidebarControls = defineControls<AppLayoutProps>()({
  ...appLayoutExtraControls,
  sidebarResizable: { type: 'boolean', initial: true }
})

const approvalCardExtraControls = defineControls<ApprovalCardProps>()({
  variant: {
    type: 'enum',
    options: ['transparent', 'default', 'secondary', 'tertiary'],
    default: 'default'
  }
})

const textContentControls = (initial: string) =>
  defineControls<{ children?: string }>()({
    children: { type: 'string', initial }
  })

const textShimmerControls = defineControls<{
  children?: string
  className?: string
}>()({
  children: { type: 'string', initial: 'Thinking...' },
  className: { type: 'string', placeholder: 'Text classes' }
})

const authRecoveryControls = defineControls<ForgotPasswordProps>()({
  variant: {
    type: 'enum',
    options: ['default', 'secondary', 'tertiary', 'transparent'],
    default: 'default'
  }
})

const authSignInControls = defineControls<SignInProps>()({
  ...authRecoveryControls,
  socialLayout: {
    type: 'enum',
    options: ['auto', 'horizontal', 'vertical', 'grid'],
    default: 'auto'
  },
  socialPosition: {
    type: 'enum',
    options: ['top', 'bottom'],
    default: 'bottom'
  }
})
const authSignUpControls = defineControls<SignUpProps>()(authSignInControls)
const authRouterControls = defineControls<AuthProps>()(authSignInControls)
const authResetControls =
  defineControls<ResetPasswordProps>()(authRecoveryControls)
const authVerifyControls =
  defineControls<VerifyEmailProps>()(authRecoveryControls)

const authSettingsControls = defineControls<SettingsProps>()({
  ...authRecoveryControls,
  hideNav: { type: 'boolean' }
})
const authUserAvatarControls = defineControls<UserAvatarProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'sm' },
  isPending: { type: 'boolean' }
})
const authUserViewControls = defineControls<UserViewProps>()({
  size: { type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
  isPending: { type: 'boolean' },
  hideSubtitle: { type: 'boolean' }
})
const authUserButtonControls = defineControls<UserButtonProps>()({
  size: { type: 'enum', options: ['default', 'icon'], default: 'default' },
  variant: { ...buttonControls.variant, default: 'ghost' },
  hideSettings: { type: 'boolean' },
  hideSubtitle: { type: 'boolean' }
})
const authUserButtonIconControls = defineControls<UserButtonProps>()({
  ...authUserButtonControls,
  size: {
    type: 'enum',
    options: ['default', 'icon'],
    default: 'default',
    initial: 'icon'
  }
})
const organizationControls = defineControls<OrganizationProps>()({
  ...authRecoveryControls,
  hideNav: { type: 'boolean' }
})
const organizationSettingsControls =
  defineControls<OrganizationSettingsProps>()(authRecoveryControls)
const organizationProfileControls = defineControls<OrganizationProfileProps>()({
  ...authRecoveryControls,
  hideSlug: { type: 'boolean' }
})
const organizationListControls =
  defineControls<OrganizationsProps>()(authRecoveryControls)
const organizationListSettingsControls =
  defineControls<OrganizationsSettingsProps>()(authRecoveryControls)
const organizationDangerControls =
  defineControls<OrganizationDangerZoneProps>()(authRecoveryControls)
const organizationInvitationsControls =
  defineControls<UserInvitationsProps>()(authRecoveryControls)
const organizationMembersControls = defineControls<OrganizationMembersProps>()({
  pageSize: { type: 'number', min: 1, step: 1 }
})
const organizationSwitcherControls =
  defineControls<OrganizationSwitcherProps>()({
    variant: { ...buttonControls.variant, default: 'ghost' },
    hideCreate: { type: 'boolean' },
    hidePersonal: { type: 'boolean' },
    hideSettings: { type: 'boolean' },
    hideSlug: { type: 'boolean' }
  })
const authAccountSettingsPropsControls =
  defineControls<AccountSettingsProps>()(authRecoveryControls)
const authChangeEmailPropsControls =
  defineControls<ChangeEmailProps>()(authRecoveryControls)
const authUserProfilePropsControls =
  defineControls<UserProfileProps>()(authRecoveryControls)
const authActiveSessionsPropsControls =
  defineControls<ActiveSessionsProps>()(authRecoveryControls)
const authChangePasswordPropsControls =
  defineControls<ChangePasswordProps>()(authRecoveryControls)
const authLinkedAccountsPropsControls =
  defineControls<LinkedAccountsProps>()(authRecoveryControls)
const authSecuritySettingsPropsControls =
  defineControls<SecuritySettingsProps>()(authRecoveryControls)

const authEmailControls = defineControls<EmailVerificationEmailProps>()({
  appName: { type: 'string', default: 'Vezham' },
  darkMode: { type: 'boolean', default: true },
  poweredBy: { type: 'boolean', default: true }
})
const authChangeEmailConfirmationEmailPropsControls =
  defineControls<ChangeEmailConfirmationEmailProps>()(authEmailControls)
const authDeleteAccountVerificationEmailPropsControls =
  defineControls<DeleteAccountVerificationEmailProps>()(authEmailControls)
const authEmailChangedEmailPropsControls =
  defineControls<EmailChangedEmailProps>()(authEmailControls)
const authEmailVerificationEmailPropsControls =
  defineControls<EmailVerificationEmailProps>()(authEmailControls)
const authMagicLinkEmailPropsControls =
  defineControls<MagicLinkEmailProps>()(authEmailControls)
const authNewDeviceEmailPropsControls =
  defineControls<NewDeviceEmailProps>()(authEmailControls)
const authOrganizationInvitationEmailPropsControls =
  defineControls<OrganizationInvitationEmailProps>()(authEmailControls)
const authOtpEmailPropsControls =
  defineControls<OtpEmailProps>()(authEmailControls)
const authPasswordChangedEmailPropsControls =
  defineControls<PasswordChangedEmailProps>()(authEmailControls)
const authResetPasswordEmailPropsControls =
  defineControls<ResetPasswordEmailProps>()(authEmailControls)

const authApiKeysControls = defineControls<ApiKeysProps>()({
  ...authRecoveryControls,
  isPending: { type: 'boolean' },
  hideCreate: { type: 'boolean' },
  hideDelete: { type: 'boolean' },
  hideUpdate: { type: 'boolean' }
})
const authDangerControls =
  defineControls<DangerZoneProps>()(authRecoveryControls)
const authDeviceControls =
  defineControls<DeviceAuthorizationProps>()(authRecoveryControls)
const authMagicLinkControls =
  defineControls<MagicLinkProps>()(authSignInControls)
const authManageAccountsControls =
  defineControls<ManageAccountsProps>()(authRecoveryControls)
const authPasskeysControls =
  defineControls<PasskeysProps>()(authRecoveryControls)
const authAppearanceControls =
  defineControls<AppearanceProps>()(authRecoveryControls)
const authUsernameControls =
  defineControls<SignInUsernameProps>()(authSignInControls)

const authClassNameControls = defineControls<SignOutProps>()({
  className: { type: 'string', placeholder: 'Optional classes' }
})
const organizationPeopleControls = defineControls<OrganizationPeopleProps>()(
  authClassNameControls
)
const organizationInvitationsListControls =
  defineControls<OrganizationInvitationsProps>()(authClassNameControls)

const widgetUsageControls = defineControls<WidgetProps>()({
  className: { type: 'string', initial: 'w-full max-w-[520px]' }
})

const withoutInvalidState = (controls: DemoControls): DemoControls => {
  const result = { ...controls }
  delete result.isInvalid
  return result
}

const emailEditorControls = defineControls<
  ComponentProps<typeof EmailComposer>
>()({ editable: { type: 'boolean', default: true } })

const registeredControls: Record<
  string,
  { controls: DemoControls; source: () => Promise<{ default: string }> }
> = {
  'react-auth-sign-out': {
    controls: authClassNameControls,
    source: () => import('@src/demos/react/auth/sign-out.tsx?raw')
  },
  'react-auth-organization-organization-people': {
    controls: organizationPeopleControls,
    source: () =>
      import('@src/demos/react/auth/organization/organization-people.tsx?raw')
  },
  'react-auth-organization-organization-invitations': {
    controls: organizationInvitationsListControls,
    source: () =>
      import('@src/demos/react/auth/organization/organization-invitations.tsx?raw')
  },
  'react-auth-organization-organization': {
    controls: organizationControls,
    source: () =>
      import('@src/demos/react/auth/organization/organization.tsx?raw')
  },
  'react-auth-organization-organization-settings': {
    controls: organizationSettingsControls,
    source: () =>
      import('@src/demos/react/auth/organization/organization-settings.tsx?raw')
  },
  'react-auth-organization-organization-profile': {
    controls: organizationProfileControls,
    source: () =>
      import('@src/demos/react/auth/organization/organization-profile.tsx?raw')
  },
  'react-auth-organization-organizations': {
    controls: organizationListControls,
    source: () =>
      import('@src/demos/react/auth/organization/organizations.tsx?raw')
  },
  'react-auth-organization-organizations-settings': {
    controls: organizationListSettingsControls,
    source: () =>
      import('@src/demos/react/auth/organization/organizations-settings.tsx?raw')
  },
  'react-auth-organization-organization-danger-zone': {
    controls: organizationDangerControls,
    source: () =>
      import('@src/demos/react/auth/organization/organization-danger-zone.tsx?raw')
  },
  'react-auth-organization-user-invitations': {
    controls: organizationInvitationsControls,
    source: () =>
      import('@src/demos/react/auth/organization/user-invitations.tsx?raw')
  },
  'react-auth-organization-organization-members': {
    controls: organizationMembersControls,
    source: () =>
      import('@src/demos/react/auth/organization/organization-members.tsx?raw')
  },
  'react-auth-organization-organization-switcher': {
    controls: organizationSwitcherControls,
    source: () =>
      import('@src/demos/react/auth/organization/organization-switcher.tsx?raw')
  },
  'react-auth-user-avatar': {
    controls: authUserAvatarControls,
    source: () => import('@src/demos/react/auth/user/user-avatar.tsx?raw')
  },
  'react-auth-user-view': {
    controls: authUserViewControls,
    source: () => import('@src/demos/react/auth/user/user-view.tsx?raw')
  },
  'react-auth-user-button': {
    controls: authUserButtonControls,
    source: () => import('@src/demos/react/auth/user/user-button.tsx?raw')
  },
  'react-auth-user-user-button-icon': {
    controls: authUserButtonIconControls,
    source: () => import('@src/demos/react/auth/user/user-button-icon.tsx?raw')
  },
  'react-auth-user-user-button-links': {
    controls: authUserButtonControls,
    source: () => import('@src/demos/react/auth/user/user-button-links.tsx?raw')
  },
  'react-auth-settings': {
    controls: authSettingsControls,
    source: () => import('@src/demos/react/auth/settings/settings.tsx?raw')
  },
  'react-auth-account-settings': {
    controls: authAccountSettingsPropsControls,
    source: () =>
      import('@src/demos/react/auth/settings/account/account-settings.tsx?raw')
  },
  'react-auth-change-email': {
    controls: authChangeEmailPropsControls,
    source: () =>
      import('@src/demos/react/auth/settings/account/change-email.tsx?raw')
  },
  'react-auth-user-profile': {
    controls: authUserProfilePropsControls,
    source: () =>
      import('@src/demos/react/auth/settings/account/user-profile.tsx?raw')
  },
  'react-auth-active-sessions': {
    controls: authActiveSessionsPropsControls,
    source: () =>
      import('@src/demos/react/auth/settings/security/active-sessions.tsx?raw')
  },
  'react-auth-change-password': {
    controls: authChangePasswordPropsControls,
    source: () =>
      import('@src/demos/react/auth/settings/security/change-password.tsx?raw')
  },
  'react-auth-linked-accounts': {
    controls: authLinkedAccountsPropsControls,
    source: () =>
      import('@src/demos/react/auth/settings/security/linked-accounts.tsx?raw')
  },
  'react-auth-security-settings': {
    controls: authSecuritySettingsPropsControls,
    source: () =>
      import('@src/demos/react/auth/settings/security/security-settings.tsx?raw')
  },
  'react-auth-email-change-email-confirmation-email': {
    controls: authChangeEmailConfirmationEmailPropsControls,
    source: () =>
      import('@src/demos/react/auth/email/change-email-confirmation-email.tsx?raw')
  },
  'react-auth-email-delete-account-verification-email': {
    controls: authDeleteAccountVerificationEmailPropsControls,
    source: () =>
      import('@src/demos/react/auth/email/delete-account-verification-email.tsx?raw')
  },
  'react-auth-email-email-changed-email': {
    controls: authEmailChangedEmailPropsControls,
    source: () =>
      import('@src/demos/react/auth/email/email-changed-email.tsx?raw')
  },
  'react-auth-email-email-verification-email': {
    controls: authEmailVerificationEmailPropsControls,
    source: () =>
      import('@src/demos/react/auth/email/email-verification-email.tsx?raw')
  },
  'react-auth-email-magic-link-email': {
    controls: authMagicLinkEmailPropsControls,
    source: () => import('@src/demos/react/auth/email/magic-link-email.tsx?raw')
  },
  'react-auth-email-new-device-email': {
    controls: authNewDeviceEmailPropsControls,
    source: () => import('@src/demos/react/auth/email/new-device-email.tsx?raw')
  },
  'react-auth-email-organization-invitation-email': {
    controls: authOrganizationInvitationEmailPropsControls,
    source: () =>
      import('@src/demos/react/auth/email/organization-invitation-email.tsx?raw')
  },
  'react-auth-email-otp-email': {
    controls: authOtpEmailPropsControls,
    source: () => import('@src/demos/react/auth/email/otp-email.tsx?raw')
  },
  'react-auth-email-password-changed-email': {
    controls: authPasswordChangedEmailPropsControls,
    source: () =>
      import('@src/demos/react/auth/email/password-changed-email.tsx?raw')
  },
  'react-auth-email-reset-password-email': {
    controls: authResetPasswordEmailPropsControls,
    source: () =>
      import('@src/demos/react/auth/email/reset-password-email.tsx?raw')
  },
  'react-auth-api-key-api-keys': {
    controls: authApiKeysControls,
    source: () => import('@src/demos/react/auth/api-key/api-keys.tsx?raw')
  },
  'react-auth-delete-user-danger-zone': {
    controls: authDangerControls,
    source: () =>
      import('@src/demos/react/auth/delete-user/danger-zone.tsx?raw')
  },
  'react-auth-device-authorization-device-authorization': {
    controls: authDeviceControls,
    source: () =>
      import('@src/demos/react/auth/device-authorization/device-authorization.tsx?raw')
  },
  'react-auth-magic-link-magic-link': {
    controls: authMagicLinkControls,
    source: () => import('@src/demos/react/auth/magic-link/magic-link.tsx?raw')
  },
  'react-auth-multi-session-manage-accounts': {
    controls: authManageAccountsControls,
    source: () =>
      import('@src/demos/react/auth/multi-session/manage-accounts.tsx?raw')
  },
  'react-auth-multi-session-switch-account-submenu': {
    controls: authUserButtonControls,
    source: () =>
      import('@src/demos/react/auth/multi-session/switch-account-submenu.tsx?raw')
  },
  'react-auth-passkey-passkey-sign-in': {
    controls: authSignInControls,
    source: () =>
      import('@src/demos/react/auth/passkey/passkey-sign-in.tsx?raw')
  },
  'react-auth-settings-security-passkeys': {
    controls: authPasskeysControls,
    source: () =>
      import('@src/demos/react/auth/settings/security/passkeys.tsx?raw')
  },
  'react-auth-theme-appearance': {
    controls: authAppearanceControls,
    source: () => import('@src/demos/react/auth/theme/appearance.tsx?raw')
  },
  'react-auth-theme-theme-toggle-item': {
    controls: authUserButtonControls,
    source: () =>
      import('@src/demos/react/auth/theme/theme-toggle-item.tsx?raw')
  },
  'react-auth-username-sign-in': {
    controls: authUsernameControls,
    source: () => import('@src/demos/react/auth/username/sign-in.tsx?raw')
  },
  'react-auth-username-sign-up': {
    controls: authSignUpControls,
    source: () => import('@src/demos/react/auth/username/sign-up.tsx?raw')
  },
  'react-auth-username-user-profile': {
    controls: authUserProfilePropsControls,
    source: () => import('@src/demos/react/auth/username/user-profile.tsx?raw')
  },
  'react-auth-auth': {
    controls: authRouterControls,
    source: () => import('@src/demos/react/auth/auth.tsx?raw')
  },
  'react-auth-sign-in': {
    controls: authSignInControls,
    source: () => import('@src/demos/react/auth/sign-in.tsx?raw')
  },
  'react-auth-sign-up': {
    controls: authSignUpControls,
    source: () => import('@src/demos/react/auth/sign-up.tsx?raw')
  },
  'react-auth-forgot-password': {
    controls: authRecoveryControls,
    source: () => import('@src/demos/react/auth/forgot-password.tsx?raw')
  },
  'react-auth-reset-password': {
    controls: authResetControls,
    source: () => import('@src/demos/react/auth/reset-password.tsx?raw')
  },
  'react-auth-verify-email': {
    controls: authVerifyControls,
    source: () => import('@src/demos/react/auth/verify-email.tsx?raw')
  },
  'description-basic': {
    controls: textContentControls(
      "We'll never share your email with anyone else."
    ),
    source: () => import('@src/demos/heroui/description/basic.tsx?raw')
  },
  'error-message-basic': {
    controls: textContentControls('Please select at least one category'),
    source: () => import('@src/demos/heroui/error-message/basic.tsx?raw')
  },
  'field-error-basic': {
    controls: textContentControls('Username must be at least 3 characters'),
    source: () => import('@src/demos/heroui/field-error/basic.tsx?raw')
  },
  'pro-approval-card-default': {
    controls: approvalCardExtraControls,
    source: () => import('@src/demos/heroui-pro/approval-card/default.tsx?raw')
  },
  'pro-approval-card-custom-approval': {
    controls: approvalCardExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/approval-card/custom-approval.tsx?raw')
  },
  'pro-approval-card-with-ai-sdk': {
    controls: approvalCardExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/approval-card/with-ai-sdk.tsx?raw')
  },
  'pro-app-layout-default': {
    controls: appLayoutExtraControls,
    source: () => import('@src/demos/heroui-pro/app-layout/default.tsx?raw')
  },
  'pro-app-layout-complex': {
    controls: appLayoutExtraControls,
    source: () => import('@src/demos/heroui-pro/app-layout/complex.tsx?raw')
  },
  'pro-app-layout-docs-site': {
    controls: appLayoutExtraControls,
    source: () => import('@src/demos/heroui-pro/app-layout/docs-site.tsx?raw')
  },
  'pro-app-layout-floating-sidebar': {
    controls: appLayoutExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/app-layout/floating-sidebar.tsx?raw')
  },
  'pro-app-layout-with-breadcrumbs': {
    controls: appLayoutExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/app-layout/with-breadcrumbs.tsx?raw')
  },
  'pro-app-layout-with-inset-sidebar': {
    controls: appLayoutExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/app-layout/with-inset-sidebar.tsx?raw')
  },
  'pro-app-layout-collapsible': {
    controls: appLayoutExtraControls,
    source: () => import('@src/demos/heroui-pro/app-layout/collapsible.tsx?raw')
  },
  'pro-app-layout-content-scroll': {
    controls: appLayoutExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/app-layout/content-scroll.tsx?raw')
  },
  'pro-app-layout-inset-dashboard': {
    controls: appLayoutExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/app-layout/inset-dashboard.tsx?raw')
  },
  'pro-app-layout-offcanvas': {
    controls: appLayoutExtraControls,
    source: () => import('@src/demos/heroui-pro/app-layout/offcanvas.tsx?raw')
  },
  'pro-app-layout-with-toolbar': {
    controls: appLayoutExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/app-layout/with-toolbar.tsx?raw')
  },
  'pro-app-layout-resizable-aside': {
    controls: appLayoutResizableAsideControls,
    source: () =>
      import('@src/demos/heroui-pro/app-layout/resizable-aside.tsx?raw')
  },
  'pro-app-layout-resizable-sidebar': {
    controls: appLayoutResizableSidebarControls,
    source: () =>
      import('@src/demos/heroui-pro/app-layout/resizable-sidebar.tsx?raw')
  },
  'pro-app-layout-with-aside': {
    controls: appLayoutExtraControls,
    source: () => import('@src/demos/heroui-pro/app-layout/with-aside.tsx?raw')
  },
  'pro-chat-conversation-full-chat': {
    controls: chatConversationExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-conversation/full-chat.tsx?raw')
  },
  'pro-chat-conversation-scroll-button': {
    controls: chatConversationExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-conversation/scroll-button.tsx?raw')
  },
  'pro-chat-conversation-default': {
    controls: chatConversationExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-conversation/default.tsx?raw')
  },
  'pro-rich-text-editor-default': {
    controls: richTextEditorExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/rich-text-editor/default.tsx?raw')
  },
  'pro-rich-text-editor-character-count': {
    controls: richTextEditorExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/rich-text-editor/character-count.tsx?raw')
  },
  'pro-rich-text-editor-custom-composition': {
    controls: richTextEditorExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/rich-text-editor/custom-composition.tsx?raw')
  },
  'pro-rich-text-editor-secondary': {
    controls: richTextEditorExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/rich-text-editor/secondary.tsx?raw')
  },
  'pro-rich-text-editor-controlled': {
    controls: richTextEditorExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/rich-text-editor/controlled.tsx?raw')
  },
  'pro-rich-text-editor-disabled': {
    controls: richTextEditorVariantControls,
    source: () =>
      import('@src/demos/heroui-pro/rich-text-editor/disabled.tsx?raw')
  },
  'pro-rich-text-editor-placeholder': {
    controls: richTextEditorExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/rich-text-editor/placeholder.tsx?raw')
  },
  'pro-rich-text-editor-extensible': {
    controls: richTextEditorExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/rich-text-editor/extensible.tsx?raw')
  },
  'pro-context-menu-default': {
    controls: contextMenuExtraControls,
    source: () => import('@src/demos/heroui-pro/context-menu/default.tsx?raw')
  },
  'pro-context-menu-disabled': {
    controls: contextMenuExtraControls,
    source: () => import('@src/demos/heroui-pro/context-menu/disabled.tsx?raw')
  },
  'pro-context-menu-long-press': {
    controls: contextMenuExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/context-menu/long-press.tsx?raw')
  },
  'pro-context-menu-with-sections': {
    controls: contextMenuExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/context-menu/with-sections.tsx?raw')
  },
  'pro-context-menu-with-selection': {
    controls: contextMenuExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/context-menu/with-selection.tsx?raw')
  },
  'pro-context-menu-with-submenus': {
    controls: contextMenuExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/context-menu/with-submenus.tsx?raw')
  },
  'pro-context-menu-controlled': {
    controls: contextMenuExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/context-menu/controlled.tsx?raw')
  },
  'pro-hover-card-default': {
    controls: hoverCardExtraControls,
    source: () => import('@src/demos/heroui-pro/hover-card/default.tsx?raw')
  },
  'pro-hover-card-placements': {
    controls: hoverCardExtraControls,
    source: () => import('@src/demos/heroui-pro/hover-card/placements.tsx?raw')
  },
  'pro-hover-card-with-arrow': {
    controls: hoverCardExtraControls,
    source: () => import('@src/demos/heroui-pro/hover-card/with-arrow.tsx?raw')
  },
  'pro-hover-card-with-image': {
    controls: hoverCardDisabledControls,
    source: () => import('@src/demos/heroui-pro/hover-card/with-image.tsx?raw')
  },
  'pro-hover-card-custom-delays': {
    controls: hoverCardDisabledControls,
    source: () =>
      import('@src/demos/heroui-pro/hover-card/custom-delays.tsx?raw')
  },
  'pro-hover-card-controlled': {
    controls: hoverCardDisabledControls,
    source: () => import('@src/demos/heroui-pro/hover-card/controlled.tsx?raw')
  },
  'pro-emoji-picker-default': {
    controls: emojiPickerExtraControls,
    source: () => import('@src/demos/heroui-pro/emoji-picker/default.tsx?raw')
  },
  'pro-emoji-picker-custom-categories': {
    controls: emojiPickerExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/emoji-picker/custom-categories.tsx?raw')
  },
  'pro-emoji-picker-inline': {
    controls: emojiPickerExtraControls,
    source: () => import('@src/demos/heroui-pro/emoji-picker/inline.tsx?raw')
  },
  'pro-emoji-picker-sizes': {
    controls: emojiSizeComparisonControls,
    source: () => import('@src/demos/heroui-pro/emoji-picker/sizes.tsx?raw')
  },
  'pro-emoji-reaction-button-disabled': {
    controls: emojiReactionButtonExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/emoji-reaction-button/disabled.tsx?raw')
  },
  'pro-emoji-reaction-button-read-only': {
    controls: emojiReactionButtonExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/emoji-reaction-button/read-only.tsx?raw')
  },
  'pro-emoji-reaction-button-sizes': {
    controls: emojiSizeComparisonControls,
    source: () =>
      import('@src/demos/heroui-pro/emoji-reaction-button/sizes.tsx?raw')
  },
  'pro-stepper-package-tracking': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/package-tracking.tsx?raw')
  },
  'pro-stepper-controlled-vertical': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/controlled-vertical.tsx?raw')
  },
  'pro-stepper-dynamic-icon': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/dynamic-icon.tsx?raw')
  },
  'pro-stepper-bullet-steps': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/bullet-steps.tsx?raw')
  },
  'pro-stepper-onboarding-timeline': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/onboarding-timeline.tsx?raw')
  },
  'pro-stepper-controlled': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/controlled.tsx?raw')
  },
  'pro-stepper-vertical-with-icons': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/vertical-with-icons.tsx?raw')
  },
  'pro-stepper-with-icons': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/with-icons.tsx?raw')
  },
  'pro-stepper-custom-color': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/custom-color.tsx?raw')
  },
  'pro-stepper-vertical': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/vertical.tsx?raw')
  },
  'pro-stepper-vertical-sizes': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/vertical-sizes.tsx?raw')
  },
  'pro-stepper-display-only': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/display-only.tsx?raw')
  },
  'pro-stepper-custom-completed-icon': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/custom-completed-icon.tsx?raw')
  },
  'pro-stepper-render-function': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/render-function.tsx?raw')
  },
  'pro-stepper-with-descriptions': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/with-descriptions.tsx?raw')
  },
  'pro-stepper-custom-color-vertical': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/custom-color-vertical.tsx?raw')
  },
  'pro-stepper-sizes': {
    controls: stepperExampleControls,
    source: () => import('@src/demos/heroui-pro/stepper/sizes.tsx?raw')
  },
  'pro-stepper-free-trial-timeline': {
    controls: stepperExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/stepper/free-trial-timeline.tsx?raw')
  },
  'pro-stepper-default': {
    controls: stepperExtraControls,
    source: () => import('@src/demos/heroui-pro/stepper/default.tsx?raw')
  },
  'pro-segment-theme-switcher': {
    controls: segmentExtraControls,
    source: () => import('@src/demos/heroui-pro/segment/theme-switcher.tsx?raw')
  },
  'pro-navbar-dashboard': {
    controls: navbarExtraControls,
    source: () => import('@src/demos/heroui-pro/navbar/dashboard.tsx?raw')
  },
  'pro-navbar-compact': {
    controls: navbarSmallControls,
    source: () => import('@src/demos/heroui-pro/navbar/compact.tsx?raw')
  },
  'pro-navbar-docs-site': {
    controls: navbarExtraControls,
    source: () => import('@src/demos/heroui-pro/navbar/docs-site.tsx?raw')
  },
  'pro-navbar-hide-on-scroll': {
    controls: navbarExtraControls,
    source: () => import('@src/demos/heroui-pro/navbar/hide-on-scroll.tsx?raw')
  },
  'pro-navbar-with-menu': {
    controls: navbarExtraControls,
    source: () => import('@src/demos/heroui-pro/navbar/with-menu.tsx?raw')
  },
  'pro-navbar-with-dropdowns': {
    controls: navbarExtraControls,
    source: () => import('@src/demos/heroui-pro/navbar/with-dropdowns.tsx?raw')
  },
  'pro-navbar-default': {
    controls: navbarExtraControls,
    source: () => import('@src/demos/heroui-pro/navbar/default.tsx?raw')
  },
  'pro-radio-button-group-grid-layout': {
    controls: radioButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/grid-layout.tsx?raw')
  },
  'pro-radio-button-group-custom-indicator': {
    controls: radioButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/custom-indicator.tsx?raw')
  },
  'pro-radio-button-group-no-indicator': {
    controls: radioButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/no-indicator.tsx?raw')
  },
  'pro-radio-button-group-controlled': {
    controls: radioButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/controlled.tsx?raw')
  },
  'pro-radio-button-group-with-icons': {
    controls: radioButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/with-icons.tsx?raw')
  },
  'pro-radio-button-group-subscription-plans': {
    controls: radioButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/subscription-plans.tsx?raw')
  },
  'pro-radio-button-group-icon-cards': {
    controls: radioButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/icon-cards.tsx?raw')
  },
  'pro-radio-button-group-render-prop-children': {
    controls: radioButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/render-prop-children.tsx?raw')
  },
  'pro-radio-button-group-with-ripple': {
    controls: radioButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/with-ripple.tsx?raw')
  },
  'pro-radio-button-group-delivery-and-payment': {
    controls: radioButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/delivery-and-payment.tsx?raw')
  },
  'pro-radio-button-group-disabled-group': {
    controls: radioButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/disabled-group.tsx?raw')
  },
  'pro-radio-button-group-default': {
    controls: radioButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/radio-button-group/default.tsx?raw')
  },
  'pro-number-stepper-with-custom-buttons': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/with-custom-buttons.tsx?raw')
  },
  'pro-number-stepper-guest-picker': {
    controls: numberStepperSmallControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/guest-picker.tsx?raw')
  },
  'pro-number-stepper-with-format-options': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/with-format-options.tsx?raw')
  },
  'pro-number-stepper-controlled': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/controlled.tsx?raw')
  },
  'pro-number-stepper-with-step': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/with-step.tsx?raw')
  },
  'pro-number-stepper-reversed-layout': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/reversed-layout.tsx?raw')
  },
  'pro-number-stepper-custom-icons': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/custom-icons.tsx?raw')
  },
  'pro-number-stepper-min-max-values': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/min-max-values.tsx?raw')
  },
  'pro-number-stepper-custom-value': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/custom-value.tsx?raw')
  },
  'pro-number-stepper-disabled': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/disabled.tsx?raw')
  },
  'pro-number-stepper-sizes': {
    controls: numberStepperSizeComparisonControls,
    source: () => import('@src/demos/heroui-pro/number-stepper/sizes.tsx?raw')
  },
  'pro-number-stepper-with-label': {
    controls: numberStepperExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/number-stepper/with-label.tsx?raw')
  },
  'pro-number-stepper-default': {
    controls: numberStepperExtraControls,
    source: () => import('@src/demos/heroui-pro/number-stepper/default.tsx?raw')
  },
  'pro-checkbox-button-group-grid-layout': {
    controls: checkboxButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/grid-layout.tsx?raw')
  },
  'pro-checkbox-button-group-custom-indicator': {
    controls: checkboxButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/custom-indicator.tsx?raw')
  },
  'pro-checkbox-button-group-no-indicator': {
    controls: checkboxButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/no-indicator.tsx?raw')
  },
  'pro-checkbox-button-group-controlled': {
    controls: checkboxButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/controlled.tsx?raw')
  },
  'pro-checkbox-button-group-with-icons': {
    controls: checkboxButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/with-icons.tsx?raw')
  },
  'pro-checkbox-button-group-subscription-plans': {
    controls: checkboxButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/subscription-plans.tsx?raw')
  },
  'pro-checkbox-button-group-icon-cards': {
    controls: checkboxButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/icon-cards.tsx?raw')
  },
  'pro-checkbox-button-group-render-prop-children': {
    controls: checkboxButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/render-prop-children.tsx?raw')
  },
  'pro-checkbox-button-group-with-ripple': {
    controls: checkboxButtonGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/with-ripple.tsx?raw')
  },
  'pro-checkbox-button-group-disabled-group': {
    controls: checkboxButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/disabled-group.tsx?raw')
  },
  'pro-checkbox-button-group-default': {
    controls: checkboxButtonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/checkbox-button-group/default.tsx?raw')
  },
  'pro-cell-switch-settings-group': {
    controls: cellSwitchExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-switch/settings-group.tsx?raw')
  },
  'pro-cell-slider-settings-group': {
    controls: cellSliderExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-slider/settings-group.tsx?raw')
  },
  'pro-cell-select-settings-group': {
    controls: cellSelectExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-select/settings-group.tsx?raw')
  },
  'pro-cell-color-picker-settings-group': {
    controls: cellColorPickerExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-color-picker/settings-group.tsx?raw')
  },
  'pro-emoji-reaction-button-default': {
    controls: emojiReactionButtonExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/emoji-reaction-button/default.tsx?raw')
  },
  'pro-timeline-studio-review': {
    controls: timelineExtraControls,
    source: () => import('@src/demos/heroui-pro/timeline/studio-review.tsx?raw')
  },
  'pro-timeline-split-content': {
    controls: timelineExtraControls,
    source: () => import('@src/demos/heroui-pro/timeline/split-content.tsx?raw')
  },
  'pro-timeline-centered-milestones': {
    controls: timelineExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/timeline/centered-milestones.tsx?raw')
  },
  'pro-timeline-repository-activity': {
    controls: timelineExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/timeline/repository-activity.tsx?raw')
  },
  'pro-timeline-document-revisions': {
    controls: timelineExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/timeline/document-revisions.tsx?raw')
  },
  'pro-timeline-incident-response': {
    controls: timelineExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/timeline/incident-response.tsx?raw')
  },
  'pro-timeline-compact-log': {
    controls: timelineExtraControls,
    source: () => import('@src/demos/heroui-pro/timeline/compact-log.tsx?raw')
  },
  'pro-timeline-default': {
    controls: timelineExtraControls,
    source: () => import('@src/demos/heroui-pro/timeline/default.tsx?raw')
  },
  'pro-kanban-default': {
    controls: kanbanExtraControls,
    source: () => import('@src/demos/heroui-pro/kanban/default.tsx?raw')
  },
  'pro-kanban-notion-board': {
    controls: kanbanExtraControls,
    source: () => import('@src/demos/heroui-pro/kanban/notion-board.tsx?raw')
  },
  'pro-kanban-project-board': {
    controls: kanbanExtraControls,
    source: () => import('@src/demos/heroui-pro/kanban/project-board.tsx?raw')
  },
  'pro-kanban-sizes': {
    controls: kanbanSizeComparisonControls,
    source: () => import('@src/demos/heroui-pro/kanban/sizes.tsx?raw')
  },
  'pro-item-card-default': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/default.tsx?raw')
  },
  'pro-item-card-title-only': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/title-only.tsx?raw')
  },
  'pro-item-card-without-icon': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/without-icon.tsx?raw')
  },
  'pro-item-card-email-setting': {
    controls: itemCardExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card/email-setting.tsx?raw')
  },
  'pro-item-card-wallet-card': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/wallet-card.tsx?raw')
  },
  'pro-item-card-with-switch': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/with-switch.tsx?raw')
  },
  'pro-item-card-with-select': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/with-select.tsx?raw')
  },
  'pro-item-card-with-multi-select': {
    controls: itemCardExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card/with-multi-select.tsx?raw')
  },
  'pro-item-card-variants': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/variants.tsx?raw')
  },
  'pro-item-card-device-list': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/device-list.tsx?raw')
  },
  'pro-item-card-vertical-stack': {
    controls: itemCardExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card/vertical-stack.tsx?raw')
  },
  'pro-item-card-pressable': {
    controls: itemCardExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card/pressable.tsx?raw')
  },
  'pro-item-card-group-developer-settings': {
    controls: itemCardGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/developer-settings.tsx?raw')
  },
  'pro-item-card-group-grid': {
    controls: itemCardGroupGridControls,
    source: () => import('@src/demos/heroui-pro/item-card-group/grid.tsx?raw')
  },
  'pro-item-card-group-grid-three-columns': {
    controls: itemCardGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/grid-three-columns.tsx?raw')
  },
  'pro-item-card-group-linked-accounts': {
    controls: itemCardGroupGridControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/linked-accounts.tsx?raw')
  },
  'pro-item-card-group-list': {
    controls: itemCardGroupExtraControls,
    source: () => import('@src/demos/heroui-pro/item-card-group/list.tsx?raw')
  },
  'pro-item-card-group-multiple-sections': {
    controls: itemCardGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/multiple-sections.tsx?raw')
  },
  'pro-item-card-group-notification-preferences': {
    controls: itemCardGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/notification-preferences.tsx?raw')
  },
  'pro-item-card-group-permission-levels': {
    controls: itemCardGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/permission-levels.tsx?raw')
  },
  'pro-item-card-group-pressable': {
    controls: itemCardGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/pressable.tsx?raw')
  },
  'pro-item-card-group-wallet-list': {
    controls: itemCardGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/wallet-list.tsx?raw')
  },
  'pro-item-card-group-with-header': {
    controls: itemCardGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/with-header.tsx?raw')
  },
  'pro-item-card-group-variants': {
    controls: itemCardGroupExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/item-card-group/variants.tsx?raw')
  },
  'pro-floating-toc-default': {
    controls: floatingTocExtraControls,
    source: () => import('@src/demos/heroui-pro/floating-toc/default.tsx?raw')
  },
  'pro-floating-toc-hierarchical': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/hierarchical.tsx?raw')
  },
  'pro-floating-toc-in-page-context': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/in-page-context.tsx?raw')
  },
  'pro-floating-toc-controlled': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/controlled.tsx?raw')
  },
  'pro-floating-toc-virtualized': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/virtualized.tsx?raw')
  },
  'pro-floating-toc-left-placement': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/left-placement.tsx?raw')
  },
  'pro-floating-toc-left-aligned-bars': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/left-aligned-bars.tsx?raw')
  },
  'pro-floating-toc-press-mode': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/press-mode.tsx?raw')
  },
  'pro-floating-toc-press-mode-in-page': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/press-mode-in-page.tsx?raw')
  },
  'pro-floating-toc-custom-delays': {
    controls: floatingTocExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/floating-toc/custom-delays.tsx?raw')
  },
  'pro-action-bar-with-data-grid': {
    controls: actionBarExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/action-bar/with-data-grid.tsx?raw')
  },
  'pro-action-bar-default': {
    controls: actionBarExtraControls,
    source: () => import('@src/demos/heroui-pro/action-bar/default.tsx?raw')
  },
  'pro-prompt-suggestion-cards': {
    controls: promptSuggestionCardControls,
    source: () =>
      import('@src/demos/heroui-pro/prompt-suggestion/cards.tsx?raw')
  },
  'pro-prompt-suggestion-default': {
    controls: promptSuggestionExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/prompt-suggestion/default.tsx?raw')
  },
  'popover-custom-styles': {
    controls: popoverContentPropsExtraControls,
    source: () => import('@src/demos/heroui/popover/custom-styles.tsx?raw')
  },
  'popover-interactive': {
    controls: popoverContentPropsExtraControls,
    source: () => import('@src/demos/heroui/popover/interactive.tsx?raw')
  },
  'popover-placement': {
    controls: popoverPlacementControls,
    source: () => import('@src/demos/heroui/popover/placement.tsx?raw')
  },
  'popover-render-function': {
    controls: popoverContentPropsExtraControls,
    source: () => import('@src/demos/heroui/popover/render-function.tsx?raw')
  },
  'popover-with-arrow': {
    controls: popoverArrowControls,
    source: () => import('@src/demos/heroui/popover/with-arrow.tsx?raw')
  },
  'popover-basic': {
    controls: popoverContentPropsExtraControls,
    source: () => import('@src/demos/heroui/popover/basic.tsx?raw')
  },
  'modal-default': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/default.tsx?raw')
  },
  'drawer-basic': {
    controls: drawerBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/drawer/basic.tsx?raw')
  },
  'alert-dialog-default': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/alert-dialog/default.tsx?raw')
  },
  'typography-default': {
    controls: typographyComparisonControls,
    source: () => import('@src/demos/heroui/typography/default.tsx?raw')
  },
  'disclosure-custom-styles': {
    controls: disclosureExtraControls,
    source: () => import('@src/demos/heroui/disclosure/custom-styles.tsx?raw')
  },
  'disclosure-render-function': {
    controls: disclosureExtraControls,
    source: () => import('@src/demos/heroui/disclosure/render-function.tsx?raw')
  },
  'disclosure-basic': {
    controls: disclosureExtraControls,
    source: () => import('@src/demos/heroui/disclosure/basic.tsx?raw')
  },
  'label-basic': {
    controls: labelExtraControls,
    source: () => import('@src/demos/heroui/label/basic.tsx?raw')
  },
  'table-selection': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/selection.tsx?raw')
  },
  'table-pagination': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/pagination.tsx?raw')
  },
  'table-empty-state': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/empty-state.tsx?raw')
  },
  'table-async-loading': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/async-loading.tsx?raw')
  },
  'table-sorting': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/sorting.tsx?raw')
  },
  'table-secondary-variant': {
    controls: tableSecondaryControls,
    source: () => import('@src/demos/heroui/table/secondary-variant.tsx?raw')
  },
  'table-custom-styles': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/custom-styles.tsx?raw')
  },
  'table-tanstack-table': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/tanstack-table.tsx?raw')
  },
  'table-virtualization': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/virtualization.tsx?raw')
  },
  'table-expandable-rows': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/expandable-rows.tsx?raw')
  },
  'table-column-resizing': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/column-resizing.tsx?raw')
  },
  'table-custom-cells': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/custom-cells.tsx?raw')
  },
  'table-basic': {
    controls: tableExtraControls,
    source: () => import('@src/demos/heroui/table/basic.tsx?raw')
  },
  'badge-basic': {
    controls: badgeBasicControls,
    source: () => import('@src/demos/heroui/badge/basic.tsx?raw')
  },
  'sheet-basic': {
    controls: sheetExtraControls,
    source: () => import('@src/demos/heroui/sheet/basic.tsx?raw')
  },
  'autocomplete-with-sections': {
    controls: autocompleteControls,
    source: () => import('@src/demos/heroui/autocomplete/with-sections.tsx?raw')
  },
  'autocomplete-with-disabled-options': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/with-disabled-options.tsx?raw')
  },
  'autocomplete-allows-empty-collection': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/allows-empty-collection.tsx?raw')
  },
  'autocomplete-asynchronous-filtering': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/asynchronous-filtering.tsx?raw')
  },
  'autocomplete-controlled': {
    controls: autocompleteControls,
    source: () => import('@src/demos/heroui/autocomplete/controlled.tsx?raw')
  },
  'autocomplete-controlled-multiple': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/controlled-multiple.tsx?raw')
  },
  'autocomplete-custom-indicator': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/custom-indicator.tsx?raw')
  },
  'autocomplete-controlled-open-state': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/controlled-open-state.tsx?raw')
  },
  'autocomplete-custom-value': {
    controls: autocompleteControls,
    source: () => import('@src/demos/heroui/autocomplete/custom-value.tsx?raw')
  },
  'autocomplete-with-description': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/with-description.tsx?raw')
  },
  'autocomplete-multiple-select': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/multiple-select.tsx?raw')
  },
  'autocomplete-on-surface': {
    controls: autocompleteControls,
    source: () => import('@src/demos/heroui/autocomplete/on-surface.tsx?raw')
  },
  'autocomplete-location-search': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/location-search.tsx?raw')
  },
  'autocomplete-user-selection': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/user-selection.tsx?raw')
  },
  'autocomplete-user-selection-multiple': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/user-selection-multiple.tsx?raw')
  },
  'autocomplete-tag-group-selection': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/tag-group-selection.tsx?raw')
  },
  'autocomplete-virtualization': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/virtualization.tsx?raw')
  },
  'autocomplete-email-recipients': {
    controls: autocompleteControls,
    source: () =>
      import('@src/demos/heroui/autocomplete/email-recipients.tsx?raw')
  },
  'autocomplete-custom-styles': {
    controls: autocompleteControls,
    source: () => import('@src/demos/heroui/autocomplete/custom-styles.tsx?raw')
  },
  'autocomplete-full-width': {
    controls: autocompleteStateControls,
    source: () => import('@src/demos/heroui/autocomplete/full-width.tsx?raw')
  },
  'autocomplete-disabled': {
    controls: autocompleteDisabledControls,
    source: () => import('@src/demos/heroui/autocomplete/disabled.tsx?raw')
  },
  'autocomplete-required': {
    controls: autocompleteRequiredControls,
    source: () => import('@src/demos/heroui/autocomplete/required.tsx?raw')
  },
  'autocomplete-variants': {
    controls: autocompleteVariantComparisonControls,
    source: () => import('@src/demos/heroui/autocomplete/variants.tsx?raw')
  },
  'combo-box-allows-custom-value': {
    controls: comboBoxControls,
    source: () =>
      import('@src/demos/heroui/combo-box/allows-custom-value.tsx?raw')
  },
  'combo-box-custom-indicator': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/custom-indicator.tsx?raw')
  },
  'combo-box-default-selected-key': {
    controls: comboBoxControls,
    source: () =>
      import('@src/demos/heroui/combo-box/default-selected-key.tsx?raw')
  },
  'combo-box-multiple-selection': {
    controls: comboBoxControls,
    source: () =>
      import('@src/demos/heroui/combo-box/multiple-selection.tsx?raw')
  },
  'combo-box-with-description': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/with-description.tsx?raw')
  },
  'combo-box-with-disabled-options': {
    controls: comboBoxControls,
    source: () =>
      import('@src/demos/heroui/combo-box/with-disabled-options.tsx?raw')
  },
  'combo-box-with-sections': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/with-sections.tsx?raw')
  },
  'combo-box-asynchronous-loading': {
    controls: comboBoxControls,
    source: () =>
      import('@src/demos/heroui/combo-box/asynchronous-loading.tsx?raw')
  },
  'combo-box-controlled-input-value': {
    controls: comboBoxControls,
    source: () =>
      import('@src/demos/heroui/combo-box/controlled-input-value.tsx?raw')
  },
  'combo-box-controlled': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/controlled.tsx?raw')
  },
  'combo-box-custom-filtering': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/custom-filtering.tsx?raw')
  },
  'combo-box-custom-value': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/custom-value.tsx?raw')
  },
  'combo-box-custom-styles': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/custom-styles.tsx?raw')
  },
  'combo-box-disabled': {
    controls: comboBoxDisabledControls,
    source: () => import('@src/demos/heroui/combo-box/disabled.tsx?raw')
  },
  'combo-box-read-only': {
    controls: comboBoxReadOnlyControls,
    source: () => import('@src/demos/heroui/combo-box/read-only.tsx?raw')
  },
  'combo-box-custom-validation': {
    controls: comboBoxControls,
    source: () =>
      import('@src/demos/heroui/combo-box/custom-validation.tsx?raw')
  },
  'combo-box-full-width': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/full-width.tsx?raw')
  },
  'combo-box-required': {
    controls: comboBoxRequiredControls,
    source: () => import('@src/demos/heroui/combo-box/required.tsx?raw')
  },
  'combo-box-on-surface': {
    controls: comboBoxRequiredControls,
    source: () => import('@src/demos/heroui/combo-box/on-surface.tsx?raw')
  },
  'combo-box-form-value': {
    controls: comboBoxRequiredControls,
    source: () => import('@src/demos/heroui/combo-box/form-value.tsx?raw')
  },
  'combo-box-validation-behavior': {
    controls: comboBoxRequiredControls,
    source: () =>
      import('@src/demos/heroui/combo-box/validation-behavior.tsx?raw')
  },
  'combo-box-menu-trigger': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/menu-trigger.tsx?raw')
  },
  'combo-box-render-function': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/render-function.tsx?raw')
  },
  'select-asynchronous-loading': {
    controls: selectControls,
    source: () =>
      import('@src/demos/heroui/select/asynchronous-loading.tsx?raw')
  },
  'select-custom-indicator': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/custom-indicator.tsx?raw')
  },
  'select-custom-value': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/custom-value.tsx?raw')
  },
  'select-multiple-select': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/multiple-select.tsx?raw')
  },
  'select-with-clear-button': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/with-clear-button.tsx?raw')
  },
  'select-with-description': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/with-description.tsx?raw')
  },
  'select-with-disabled-options': {
    controls: selectControls,
    source: () =>
      import('@src/demos/heroui/select/with-disabled-options.tsx?raw')
  },
  'select-with-sections': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/with-sections.tsx?raw')
  },
  'select-controlled': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/controlled.tsx?raw')
  },
  'select-controlled-multiple': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/controlled-multiple.tsx?raw')
  },
  'select-controlled-open-state': {
    controls: selectControls,
    source: () =>
      import('@src/demos/heroui/select/controlled-open-state.tsx?raw')
  },
  'select-custom-styles': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/custom-styles.tsx?raw')
  },
  'select-full-width': {
    controls: selectFullWidthControls,
    source: () => import('@src/demos/heroui/select/full-width.tsx?raw')
  },
  'select-disabled': {
    controls: selectDisabledControls,
    source: () => import('@src/demos/heroui/select/disabled.tsx?raw')
  },
  'select-required': {
    controls: selectRequiredControls,
    source: () => import('@src/demos/heroui/select/required.tsx?raw')
  },
  'select-on-surface': {
    controls: selectSurfaceControls,
    source: () => import('@src/demos/heroui/select/on-surface.tsx?raw')
  },
  'select-render-function': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/render-function.tsx?raw')
  },
  'select-variants': {
    controls: selectComparisonControls,
    source: () => import('@src/demos/heroui/select/variants.tsx?raw')
  },
  'calendar-custom-icons': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/custom-icons.tsx?raw')
  },
  'calendar-default-value': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/default-value.tsx?raw')
  },
  'calendar-with-indicators': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/with-indicators.tsx?raw')
  },
  'calendar-year-picker': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/year-picker.tsx?raw')
  },
  'calendar-booking-calendar': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/booking-calendar.tsx?raw')
  },
  'calendar-controlled': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/controlled.tsx?raw')
  },
  'calendar-focused-value': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/focused-value.tsx?raw')
  },
  'calendar-min-max-dates': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/min-max-dates.tsx?raw')
  },
  'calendar-multiple-selection': {
    controls: calendarControls,
    source: () =>
      import('@src/demos/heroui/calendar/multiple-selection.tsx?raw')
  },
  'calendar-unavailable-dates': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/unavailable-dates.tsx?raw')
  },
  'calendar-custom-styles': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/custom-styles.tsx?raw')
  },
  'calendar-day-view': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/day-view.tsx?raw')
  },
  'calendar-week-view': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/week-view.tsx?raw')
  },
  'calendar-international-calendar': {
    controls: calendarControls,
    source: () =>
      import('@src/demos/heroui/calendar/international-calendar.tsx?raw')
  },
  'calendar-multiple-months': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/multiple-months.tsx?raw')
  },
  'calendar-weeks-in-month': {
    controls: calendarControls,
    source: () => import('@src/demos/heroui/calendar/weeks-in-month.tsx?raw')
  },
  'calendar-disabled': {
    controls: calendarDisabledControls,
    source: () => import('@src/demos/heroui/calendar/disabled.tsx?raw')
  },
  'calendar-read-only': {
    controls: calendarReadOnlyControls,
    source: () => import('@src/demos/heroui/calendar/read-only.tsx?raw')
  },
  'range-calendar-with-indicators': {
    controls: localeRangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/with-indicators.tsx?raw')
  },
  'range-calendar-year-picker': {
    controls: localeRangeCalendarControls,
    source: () => import('@src/demos/heroui/range-calendar/year-picker.tsx?raw')
  },
  'range-calendar-international-calendar': {
    controls: localeRangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/international-calendar.tsx?raw')
  },
  'range-calendar-min-max-dates': {
    controls: localeRangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/min-max-dates.tsx?raw')
  },
  'range-calendar-weeks-in-month': {
    controls: localeRangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/weeks-in-month.tsx?raw')
  },
  'range-calendar-allows-non-contiguous-ranges': {
    controls: rangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/allows-non-contiguous-ranges.tsx?raw')
  },
  'range-calendar-anchor-unavailable-dates': {
    controls: localeRangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/anchor-unavailable-dates.tsx?raw')
  },
  'range-calendar-booking-calendar': {
    controls: localeRangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/booking-calendar.tsx?raw')
  },
  'range-calendar-controlled': {
    controls: rangeCalendarControls,
    source: () => import('@src/demos/heroui/range-calendar/controlled.tsx?raw')
  },
  'range-calendar-focused-value': {
    controls: rangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/focused-value.tsx?raw')
  },
  'range-calendar-unavailable-dates': {
    controls: rangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/unavailable-dates.tsx?raw')
  },
  'range-calendar-custom-styles': {
    controls: rangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/custom-styles.tsx?raw')
  },
  'range-calendar-default-value': {
    controls: rangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/default-value.tsx?raw')
  },
  'range-calendar-multiple-months': {
    controls: localeRangeCalendarControls,
    source: () =>
      import('@src/demos/heroui/range-calendar/multiple-months.tsx?raw')
  },
  'range-calendar-day-view': {
    controls: localeRangeCalendarControls,
    source: () => import('@src/demos/heroui/range-calendar/day-view.tsx?raw')
  },
  'range-calendar-week-view': {
    controls: localeRangeCalendarControls,
    source: () => import('@src/demos/heroui/range-calendar/week-view.tsx?raw')
  },
  'range-calendar-invalid': {
    controls: rangeCalendarControls,
    source: () => import('@src/demos/heroui/range-calendar/invalid.tsx?raw')
  },
  'range-calendar-disabled': {
    controls: rangeCalendarDisabledControls,
    source: () => import('@src/demos/heroui/range-calendar/disabled.tsx?raw')
  },
  'range-calendar-read-only': {
    controls: rangeCalendarReadOnlyControls,
    source: () => import('@src/demos/heroui/range-calendar/read-only.tsx?raw')
  },
  'date-field-custom-styles': {
    controls: dateFieldControls,
    source: () => import('@src/demos/heroui/date-field/custom-styles.tsx?raw')
  },
  'date-field-controlled': {
    controls: dateFieldControls,
    source: () => import('@src/demos/heroui/date-field/controlled.tsx?raw')
  },
  'date-field-with-prefix-icon': {
    controls: dateFieldControls,
    source: () =>
      import('@src/demos/heroui/date-field/with-prefix-icon.tsx?raw')
  },
  'date-field-with-suffix-icon': {
    controls: dateFieldControls,
    source: () =>
      import('@src/demos/heroui/date-field/with-suffix-icon.tsx?raw')
  },
  'date-field-with-prefix-and-suffix': {
    controls: dateFieldControls,
    source: () =>
      import('@src/demos/heroui/date-field/with-prefix-and-suffix.tsx?raw')
  },
  'date-field-form-example': {
    controls: withoutInvalidState(dateFieldControls),
    source: () => import('@src/demos/heroui/date-field/form-example.tsx?raw')
  },
  'date-field-on-surface': {
    controls: dateFieldControls,
    source: () => import('@src/demos/heroui/date-field/on-surface.tsx?raw')
  },
  'date-field-render-function': {
    controls: dateFieldControls,
    source: () => import('@src/demos/heroui/date-field/render-function.tsx?raw')
  },
  'date-field-with-description': {
    controls: dateFieldControls,
    source: () =>
      import('@src/demos/heroui/date-field/with-description.tsx?raw')
  },
  'date-field-full-width': {
    controls: dateFieldControls,
    source: () => import('@src/demos/heroui/date-field/full-width.tsx?raw')
  },
  'date-field-disabled': {
    controls: dateFieldDisabledControls,
    source: () => import('@src/demos/heroui/date-field/disabled.tsx?raw')
  },
  'date-field-invalid': {
    controls: dateFieldInvalidControls,
    source: () => import('@src/demos/heroui/date-field/invalid.tsx?raw')
  },
  'date-field-required': {
    controls: dateFieldRequiredControls,
    source: () => import('@src/demos/heroui/date-field/required.tsx?raw')
  },
  'date-field-granularity': {
    controls: dateFieldGranularityControls,
    source: () => import('@src/demos/heroui/date-field/granularity.tsx?raw')
  },
  'date-field-variants': {
    controls: dateFieldControls,
    source: () => import('@src/demos/heroui/date-field/variants.tsx?raw')
  },
  'date-field-with-validation': {
    controls: dateFieldValidationControls,
    source: () => import('@src/demos/heroui/date-field/with-validation.tsx?raw')
  },
  'time-field-controlled': {
    controls: timeFieldControls,
    source: () => import('@src/demos/heroui/time-field/controlled.tsx?raw')
  },
  'time-field-custom-styles': {
    controls: timeFieldControls,
    source: () => import('@src/demos/heroui/time-field/custom-styles.tsx?raw')
  },
  'time-field-with-prefix-icon': {
    controls: timeFieldControls,
    source: () =>
      import('@src/demos/heroui/time-field/with-prefix-icon.tsx?raw')
  },
  'time-field-with-suffix-icon': {
    controls: timeFieldControls,
    source: () =>
      import('@src/demos/heroui/time-field/with-suffix-icon.tsx?raw')
  },
  'time-field-with-prefix-and-suffix': {
    controls: timeFieldControls,
    source: () =>
      import('@src/demos/heroui/time-field/with-prefix-and-suffix.tsx?raw')
  },
  'time-field-form-example': {
    controls: withoutInvalidState(timeFieldControls),
    source: () => import('@src/demos/heroui/time-field/form-example.tsx?raw')
  },
  'time-field-render-function': {
    controls: timeFieldControls,
    source: () => import('@src/demos/heroui/time-field/render-function.tsx?raw')
  },
  'time-field-on-surface': {
    controls: timeFieldControls,
    source: () => import('@src/demos/heroui/time-field/on-surface.tsx?raw')
  },
  'time-field-full-width': {
    controls: timeFieldControls,
    source: () => import('@src/demos/heroui/time-field/full-width.tsx?raw')
  },
  'time-field-with-description': {
    controls: timeFieldControls,
    source: () =>
      import('@src/demos/heroui/time-field/with-description.tsx?raw')
  },
  'time-field-disabled': {
    controls: timeFieldDisabledControls,
    source: () => import('@src/demos/heroui/time-field/disabled.tsx?raw')
  },
  'time-field-invalid': {
    controls: timeFieldInvalidControls,
    source: () => import('@src/demos/heroui/time-field/invalid.tsx?raw')
  },
  'time-field-required': {
    controls: timeFieldRequiredControls,
    source: () => import('@src/demos/heroui/time-field/required.tsx?raw')
  },
  'time-field-with-validation': {
    controls: timeFieldValidationControls,
    source: () => import('@src/demos/heroui/time-field/with-validation.tsx?raw')
  },
  'date-picker-controlled': {
    controls: datePickerControls,
    source: () => import('@src/demos/heroui/date-picker/controlled.tsx?raw')
  },
  'date-picker-custom-styles': {
    controls: datePickerControls,
    source: () => import('@src/demos/heroui/date-picker/custom-styles.tsx?raw')
  },
  'date-picker-render-function': {
    controls: datePickerControls,
    source: () =>
      import('@src/demos/heroui/date-picker/render-function.tsx?raw')
  },
  'date-picker-with-custom-indicator': {
    controls: datePickerControls,
    source: () =>
      import('@src/demos/heroui/date-picker/with-custom-indicator.tsx?raw')
  },
  'date-picker-international-calendar': {
    controls: datePickerControls,
    source: () =>
      import('@src/demos/heroui/date-picker/international-calendar.tsx?raw')
  },
  'date-picker-form-example': {
    controls: withoutInvalidState(datePickerControls),
    source: () => import('@src/demos/heroui/date-picker/form-example.tsx?raw')
  },
  'date-picker-format-options': {
    controls: datePickerFormatControls,
    source: () => import('@src/demos/heroui/date-picker/format-options.tsx?raw')
  },
  'date-picker-with-validation': {
    controls: datePickerValidationControls,
    source: () =>
      import('@src/demos/heroui/date-picker/with-validation.tsx?raw')
  },
  'date-picker-disabled': {
    controls: datePickerDisabledControls,
    source: () => import('@src/demos/heroui/date-picker/disabled.tsx?raw')
  },
  'date-range-picker-controlled': {
    controls: dateRangePickerControls,
    source: () =>
      import('@src/demos/heroui/date-range-picker/controlled.tsx?raw')
  },
  'date-range-picker-custom-styles': {
    controls: dateRangePickerControls,
    source: () =>
      import('@src/demos/heroui/date-range-picker/custom-styles.tsx?raw')
  },
  'date-range-picker-international-calendar': {
    controls: dateRangePickerControls,
    source: () =>
      import('@src/demos/heroui/date-range-picker/international-calendar.tsx?raw')
  },
  'date-range-picker-render-function': {
    controls: dateRangePickerControls,
    source: () =>
      import('@src/demos/heroui/date-range-picker/render-function.tsx?raw')
  },
  'date-range-picker-with-custom-indicator': {
    controls: dateRangePickerControls,
    source: () =>
      import('@src/demos/heroui/date-range-picker/with-custom-indicator.tsx?raw')
  },
  'date-range-picker-disabled': {
    controls: dateRangePickerDisabledControls,
    source: () => import('@src/demos/heroui/date-range-picker/disabled.tsx?raw')
  },
  'date-range-picker-form-example': {
    controls: withoutInvalidState(dateRangePickerControls),
    source: () =>
      import('@src/demos/heroui/date-range-picker/form-example.tsx?raw')
  },
  'date-range-picker-format-options': {
    controls: dateRangePickerControls,
    source: () =>
      import('@src/demos/heroui/date-range-picker/format-options.tsx?raw')
  },
  'release-date-range-picker-input-container': {
    controls: dateRangePickerControls,
    source: () =>
      import('@src/demos/heroui/date-range-picker/release-input-container.tsx?raw')
  },
  'release-button-outline-variant': {
    controls: buttonComparisonControls,
    source: () =>
      import('@src/demos/heroui/button/release-outline-variant.tsx?raw')
  },
  'release-chip-vibrant-palette': {
    controls: chipSizeControls,
    source: () =>
      import('@src/demos/heroui/chip/release-vibrant-palette.tsx?raw')
  },
  'date-range-picker-with-validation': {
    controls: dateRangePickerValidationControls,
    source: () =>
      import('@src/demos/heroui/date-range-picker/with-validation.tsx?raw')
  },
  'number-field-disabled': {
    controls: numberFieldDisabledControls,
    source: () => import('@src/demos/heroui/number-field/disabled.tsx?raw')
  },
  'number-field-full-width': {
    controls: numberFieldControls,
    source: () => import('@src/demos/heroui/number-field/full-width.tsx?raw')
  },
  'number-field-on-surface': {
    controls: numberFieldVariantControls,
    source: () => import('@src/demos/heroui/number-field/on-surface.tsx?raw')
  },
  'number-field-required': {
    controls: numberFieldControls,
    source: () => import('@src/demos/heroui/number-field/required.tsx?raw')
  },
  'number-field-validation': {
    controls: numberFieldValidationControls,
    source: () => import('@src/demos/heroui/number-field/validation.tsx?raw')
  },
  'number-field-variants': {
    controls: numberFieldVariantControls,
    source: () => import('@src/demos/heroui/number-field/variants.tsx?raw')
  },
  'number-field-with-description': {
    controls: numberFieldControls,
    source: () =>
      import('@src/demos/heroui/number-field/with-description.tsx?raw')
  },
  'number-field-with-format-options': {
    controls: numberFieldControls,
    source: () =>
      import('@src/demos/heroui/number-field/with-format-options.tsx?raw')
  },
  'number-field-with-step': {
    controls: numberFieldControls,
    source: () => import('@src/demos/heroui/number-field/with-step.tsx?raw')
  },
  'number-field-with-validation': {
    controls: numberFieldValidationControls,
    source: () =>
      import('@src/demos/heroui/number-field/with-validation.tsx?raw')
  },
  'toast-simple': {
    controls: toastTimeoutControls,
    source: () => import('@src/demos/heroui/toast/simple.tsx?raw')
  },
  'toast-callbacks': {
    controls: toastTimeoutControls,
    source: () => import('@src/demos/heroui/toast/callbacks.tsx?raw')
  },
  'toast-custom-indicator': {
    controls: toastTimeoutControls,
    source: () => import('@src/demos/heroui/toast/custom-indicator.tsx?raw')
  },
  'toast-variants': {
    controls: toastTimeoutControls,
    source: () => import('@src/demos/heroui/toast/variants.tsx?raw')
  },
  'toast-promise': {
    controls: toastTimeoutControls,
    source: () => import('@src/demos/heroui/toast/promise.tsx?raw')
  },
  'toast-custom-queue': {
    controls: toastProviderDemoControls,
    source: () => import('@src/demos/heroui/toast/custom-queue.tsx?raw')
  },
  'toast-custom-styles': {
    controls: toastProviderDemoControls,
    source: () => import('@src/demos/heroui/toast/custom-styles.tsx?raw')
  },
  'toast-custom-toast': {
    controls: toastProviderDemoControls,
    source: () => import('@src/demos/heroui/toast/custom-toast.tsx?raw')
  },
  'toast-expanded': {
    controls: toastExpandedDemoControls,
    source: () => import('@src/demos/heroui/toast/expanded.tsx?raw')
  },
  'toast-placements': {
    controls: toastProviderDemoControls,
    source: () => import('@src/demos/heroui/toast/placements.tsx?raw')
  },
  'typography-custom-styles': {
    controls: typographyControls,
    source: () => import('@src/demos/heroui/typography/custom-styles.tsx?raw')
  },
  'typography-primitives': {
    controls: typographyControls,
    source: () => import('@src/demos/heroui/typography/primitives.tsx?raw')
  },
  'typography-prose': {
    controls: typographyProseControls,
    source: () => import('@src/demos/heroui/typography/prose.tsx?raw')
  },
  'typography-render-props': {
    controls: typographyControls,
    source: () => import('@src/demos/heroui/typography/render-props.tsx?raw')
  },
  'typography-typography-scale': {
    controls: typographyControls,
    source: () =>
      import('@src/demos/heroui/typography/typography-scale.tsx?raw')
  },
  'color-picker-controlled': {
    controls: colorPickerPlacementControls,
    source: () => import('@src/demos/heroui/color-picker/controlled.tsx?raw')
  },
  'color-picker-custom-styles': {
    controls: colorPickerPlacementControls,
    source: () => import('@src/demos/heroui/color-picker/custom-styles.tsx?raw')
  },
  'color-picker-with-fields': {
    controls: colorPickerPlacementControls,
    source: () => import('@src/demos/heroui/color-picker/with-fields.tsx?raw')
  },
  'color-picker-with-sliders': {
    controls: colorPickerPlacementControls,
    source: () => import('@src/demos/heroui/color-picker/with-sliders.tsx?raw')
  },
  'color-picker-with-swatches': {
    controls: colorPickerPlacementControls,
    source: () => import('@src/demos/heroui/color-picker/with-swatches.tsx?raw')
  },
  'input-controlled': {
    controls: inputControls,
    source: () => import('@src/demos/heroui/input/controlled.tsx?raw')
  },
  'input-custom-styles': {
    controls: inputControls,
    source: () => import('@src/demos/heroui/input/custom-styles.tsx?raw')
  },
  'input-full-width': {
    controls: inputControls,
    source: () => import('@src/demos/heroui/input/full-width.tsx?raw')
  },
  'input-on-surface': {
    controls: inputOnSurfaceControls,
    source: () => import('@src/demos/heroui/input/on-surface.tsx?raw')
  },
  'input-types': {
    controls: inputControls,
    source: () => import('@src/demos/heroui/input/types.tsx?raw')
  },
  'input-variants': {
    controls: inputVariantsControls,
    source: () => import('@src/demos/heroui/input/variants.tsx?raw')
  },
  'textarea-controlled': {
    controls: textAreaControls,
    source: () => import('@src/demos/heroui/textarea/controlled.tsx?raw')
  },
  'text-area-custom-styles': {
    controls: textAreaControls,
    source: () => import('@src/demos/heroui/textarea/custom-styles.tsx?raw')
  },
  'textarea-full-width': {
    controls: textAreaControls,
    source: () => import('@src/demos/heroui/textarea/full-width.tsx?raw')
  },
  'textarea-on-surface': {
    controls: textareaOnSurfaceControls,
    source: () => import('@src/demos/heroui/textarea/on-surface.tsx?raw')
  },
  'textarea-rows': {
    controls: textAreaControls,
    source: () => import('@src/demos/heroui/textarea/rows.tsx?raw')
  },
  'textarea-variants': {
    controls: textareaVariantsControls,
    source: () => import('@src/demos/heroui/textarea/variants.tsx?raw')
  },
  'toggle-button-controlled': {
    controls: toggleButtonControls,
    source: () => import('@src/demos/heroui/toggle-button/controlled.tsx?raw')
  },
  'toggle-button-custom-styles': {
    controls: toggleButtonControls,
    source: () =>
      import('@src/demos/heroui/toggle-button/custom-styles.tsx?raw')
  },
  'toggle-button-disabled': {
    controls: toggleButtonDisabledControls,
    source: () => import('@src/demos/heroui/toggle-button/disabled.tsx?raw')
  },
  'toggle-button-icon-only': {
    controls: toggleButtonIconOnlyControls,
    source: () => import('@src/demos/heroui/toggle-button/icon-only.tsx?raw')
  },
  'toggle-button-sizes': {
    controls: toggleButtonSizesControls,
    source: () => import('@src/demos/heroui/toggle-button/sizes.tsx?raw')
  },
  'toggle-button-variants': {
    controls: toggleButtonVariantsControls,
    source: () => import('@src/demos/heroui/toggle-button/variants.tsx?raw')
  },
  'spinner-colors': {
    controls: spinnerColorsControls,
    source: () => import('@src/demos/heroui/spinner/colors.tsx?raw')
  },
  'spinner-custom-styles': {
    controls: spinnerCustomStylesControls,
    source: () => import('@src/demos/heroui/spinner/custom-styles.tsx?raw')
  },
  'spinner-sizes': {
    controls: spinnerSizesControls,
    source: () => import('@src/demos/heroui/spinner/sizes.tsx?raw')
  },
  'spinner-speed': {
    controls: spinnerControls,
    source: () => import('@src/demos/heroui/spinner/speed.tsx?raw')
  },
  'modal-backdrop-variants': {
    controls: modalBackdropVariantsControls,
    source: () => import('@src/demos/heroui/modal/backdrop-variants.tsx?raw')
  },
  'modal-close-methods': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/close-methods.tsx?raw')
  },
  'modal-controlled': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/controlled.tsx?raw')
  },
  'modal-custom-animations': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/custom-animations.tsx?raw')
  },
  'modal-custom-backdrop': {
    controls: modalCustomBackdropControls,
    source: () => import('@src/demos/heroui/modal/custom-backdrop.tsx?raw')
  },
  'modal-custom-portal': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/custom-portal.tsx?raw')
  },
  'modal-custom-styles': {
    controls: modalCustomStylesControls,
    source: () => import('@src/demos/heroui/modal/custom-styles.tsx?raw')
  },
  'modal-custom-trigger': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/custom-trigger.tsx?raw')
  },
  'modal-dismiss-behavior': {
    controls: modalDismissBehaviorControls,
    source: () => import('@src/demos/heroui/modal/dismiss-behavior.tsx?raw')
  },
  'modal-placements': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/placements.tsx?raw')
  },
  'modal-scroll-comparison': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/scroll-comparison.tsx?raw')
  },
  'modal-sizes': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/sizes.tsx?raw')
  },
  'modal-with-form': {
    controls: modalBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/modal/with-form.tsx?raw')
  },
  'alert-dialog-backdrop-variants': {
    controls: alertDialogBackdropVariantsControls,
    source: () =>
      import('@src/demos/heroui/alert-dialog/backdrop-variants.tsx?raw')
  },
  'alert-dialog-close-methods': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/alert-dialog/close-methods.tsx?raw')
  },
  'alert-dialog-controlled': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/alert-dialog/controlled.tsx?raw')
  },
  'alert-dialog-custom-animations': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () =>
      import('@src/demos/heroui/alert-dialog/custom-animations.tsx?raw')
  },
  'alert-dialog-custom-backdrop': {
    controls: alertDialogCustomBackdropControls,
    source: () =>
      import('@src/demos/heroui/alert-dialog/custom-backdrop.tsx?raw')
  },
  'alert-dialog-custom-icon': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/alert-dialog/custom-icon.tsx?raw')
  },
  'alert-dialog-custom-portal': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/alert-dialog/custom-portal.tsx?raw')
  },
  'alert-dialog-custom-styles': {
    controls: alertDialogCustomStylesControls,
    source: () => import('@src/demos/heroui/alert-dialog/custom-styles.tsx?raw')
  },
  'alert-dialog-custom-trigger': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () =>
      import('@src/demos/heroui/alert-dialog/custom-trigger.tsx?raw')
  },
  'alert-dialog-dismiss-behavior': {
    controls: alertDialogDismissBehaviorControls,
    source: () =>
      import('@src/demos/heroui/alert-dialog/dismiss-behavior.tsx?raw')
  },
  'alert-dialog-placements': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/alert-dialog/placements.tsx?raw')
  },
  'alert-dialog-sizes': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/alert-dialog/sizes.tsx?raw')
  },
  'alert-dialog-statuses': {
    controls: alertDialogBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/alert-dialog/statuses.tsx?raw')
  },
  'drawer-backdrop-variants': {
    controls: drawerBackdropVariantsControls,
    source: () => import('@src/demos/heroui/drawer/backdrop-variants.tsx?raw')
  },
  'drawer-controlled': {
    controls: drawerBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/drawer/controlled.tsx?raw')
  },
  'drawer-custom-styles': {
    controls: drawerCustomStylesControls,
    source: () => import('@src/demos/heroui/drawer/custom-styles.tsx?raw')
  },
  'drawer-navigation': {
    controls: drawerBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/drawer/navigation.tsx?raw')
  },
  'drawer-non-dismissable': {
    controls: drawerNonDismissableControls,
    source: () => import('@src/demos/heroui/drawer/non-dismissable.tsx?raw')
  },
  'drawer-placements': {
    controls: drawerBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/drawer/placements.tsx?raw')
  },
  'drawer-scrollable-content': {
    controls: drawerBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/drawer/scrollable-content.tsx?raw')
  },
  'drawer-with-form': {
    controls: drawerBackdropPropsExtraControls,
    source: () => import('@src/demos/heroui/drawer/with-form.tsx?raw')
  },
  'progress-bar-colors': {
    controls: progressBarColorsControls,
    source: () => import('@src/demos/heroui/progress-bar/colors.tsx?raw')
  },
  'progress-bar-custom-styles': {
    controls: progressBarCustomStylesControls,
    source: () => import('@src/demos/heroui/progress-bar/custom-styles.tsx?raw')
  },
  'progress-bar-custom-value': {
    controls: progressBarCustomValueControls,
    source: () => import('@src/demos/heroui/progress-bar/custom-value.tsx?raw')
  },
  'progress-bar-indeterminate': {
    controls: progressBarIndeterminateControls,
    source: () => import('@src/demos/heroui/progress-bar/indeterminate.tsx?raw')
  },
  'progress-bar-sizes': {
    controls: progressBarSizesControls,
    source: () => import('@src/demos/heroui/progress-bar/sizes.tsx?raw')
  },
  'progress-bar-without-label': {
    controls: progressBarWithoutLabelControls,
    source: () => import('@src/demos/heroui/progress-bar/without-label.tsx?raw')
  },
  'progress-circle-colors': {
    controls: progressCircleColorsControls,
    source: () => import('@src/demos/heroui/progress-circle/colors.tsx?raw')
  },
  'progress-circle-custom-styles': {
    controls: progressCircleCustomStylesControls,
    source: () =>
      import('@src/demos/heroui/progress-circle/custom-styles.tsx?raw')
  },
  'progress-circle-custom-svg': {
    controls: progressCircleCustomSvgControls,
    source: () => import('@src/demos/heroui/progress-circle/custom-svg.tsx?raw')
  },
  'progress-circle-indeterminate': {
    controls: progressCircleIndeterminateControls,
    source: () =>
      import('@src/demos/heroui/progress-circle/indeterminate.tsx?raw')
  },
  'progress-circle-sizes': {
    controls: progressCircleSizesControls,
    source: () => import('@src/demos/heroui/progress-circle/sizes.tsx?raw')
  },
  'progress-circle-with-label': {
    controls: progressCircleWithLabelControls,
    source: () => import('@src/demos/heroui/progress-circle/with-label.tsx?raw')
  },
  'meter-colors': {
    controls: meterColorsControls,
    source: () => import('@src/demos/heroui/meter/colors.tsx?raw')
  },
  'meter-custom-styles': {
    controls: meterCustomStylesControls,
    source: () => import('@src/demos/heroui/meter/custom-styles.tsx?raw')
  },
  'meter-custom-value': {
    controls: meterCustomValueControls,
    source: () => import('@src/demos/heroui/meter/custom-value.tsx?raw')
  },
  'meter-sizes': {
    controls: meterSizesControls,
    source: () => import('@src/demos/heroui/meter/sizes.tsx?raw')
  },
  'meter-without-label': {
    controls: meterWithoutLabelControls,
    source: () => import('@src/demos/heroui/meter/without-label.tsx?raw')
  },
  'color-slider-alpha-channel': {
    controls: colorSliderDemoControls,
    source: () => import('@src/demos/heroui/color-slider/alpha-channel.tsx?raw')
  },
  'color-slider-channels': {
    controls: colorSliderDemoControls,
    source: () => import('@src/demos/heroui/color-slider/channels.tsx?raw')
  },
  'color-slider-controlled': {
    controls: colorSliderDemoControls,
    source: () => import('@src/demos/heroui/color-slider/controlled.tsx?raw')
  },
  'color-slider-custom-styles': {
    controls: colorSliderDemoControls,
    source: () => import('@src/demos/heroui/color-slider/custom-styles.tsx?raw')
  },
  'color-slider-disabled': {
    controls: colorSliderDisabledDemoControls,
    source: () => import('@src/demos/heroui/color-slider/disabled.tsx?raw')
  },
  'color-slider-render-function': {
    controls: colorSliderDemoControls,
    source: () =>
      import('@src/demos/heroui/color-slider/render-function.tsx?raw')
  },
  'color-slider-rgb-channels': {
    controls: colorSliderDemoControls,
    source: () => import('@src/demos/heroui/color-slider/rgb-channels.tsx?raw')
  },
  'color-slider-vertical': {
    controls: colorSliderDemoControls,
    source: () => import('@src/demos/heroui/color-slider/vertical.tsx?raw')
  },
  'color-area-controlled': {
    controls: colorAreaControlledControls,
    source: () => import('@src/demos/heroui/color-area/controlled.tsx?raw')
  },
  'color-area-custom-styles': {
    controls: colorAreaControls,
    source: () => import('@src/demos/heroui/color-area/custom-styles.tsx?raw')
  },
  'color-area-disabled': {
    controls: colorAreaDisabledControls,
    source: () => import('@src/demos/heroui/color-area/disabled.tsx?raw')
  },
  'color-area-render-function': {
    controls: colorAreaControls,
    source: () => import('@src/demos/heroui/color-area/render-function.tsx?raw')
  },
  'color-area-space-and-channels': {
    controls: colorAreaSpaceAndChannelsControls,
    source: () =>
      import('@src/demos/heroui/color-area/space-and-channels.tsx?raw')
  },
  'color-area-with-dots': {
    controls: colorAreaWithDotsControls,
    source: () => import('@src/demos/heroui/color-area/with-dots.tsx?raw')
  },
  'color-swatch-accessibility': {
    controls: colorSwatchControls,
    source: () => import('@src/demos/heroui/color-swatch/accessibility.tsx?raw')
  },
  'color-swatch-custom-styles': {
    controls: colorSwatchCustomStylesControls,
    source: () => import('@src/demos/heroui/color-swatch/custom-styles.tsx?raw')
  },
  'color-swatch-render-function': {
    controls: colorSwatchControls,
    source: () =>
      import('@src/demos/heroui/color-swatch/render-function.tsx?raw')
  },
  'color-swatch-shapes': {
    controls: colorSwatchShapesControls,
    source: () => import('@src/demos/heroui/color-swatch/shapes.tsx?raw')
  },
  'color-swatch-sizes': {
    controls: colorSwatchSizesControls,
    source: () => import('@src/demos/heroui/color-swatch/sizes.tsx?raw')
  },
  'color-swatch-transparency': {
    controls: colorSwatchControls,
    source: () => import('@src/demos/heroui/color-swatch/transparency.tsx?raw')
  },
  'color-swatch-picker-controlled': {
    controls: colorSwatchPickerControls,
    source: () =>
      import('@src/demos/heroui/color-swatch-picker/controlled.tsx?raw')
  },
  'color-swatch-picker-custom-indicator': {
    controls: colorSwatchPickerControls,
    source: () =>
      import('@src/demos/heroui/color-swatch-picker/custom-indicator.tsx?raw')
  },
  'color-swatch-picker-custom-styles': {
    controls: colorSwatchPickerControls,
    source: () =>
      import('@src/demos/heroui/color-swatch-picker/custom-styles.tsx?raw')
  },
  'color-swatch-picker-default-value': {
    controls: colorSwatchPickerControls,
    source: () =>
      import('@src/demos/heroui/color-swatch-picker/default-value.tsx?raw')
  },
  'color-swatch-picker-disabled': {
    controls: colorSwatchPickerControls,
    source: () =>
      import('@src/demos/heroui/color-swatch-picker/disabled.tsx?raw')
  },
  'color-swatch-picker-render-function': {
    controls: colorSwatchPickerControls,
    source: () =>
      import('@src/demos/heroui/color-swatch-picker/render-function.tsx?raw')
  },
  'color-swatch-picker-sizes': {
    controls: swatchPickerSizeControls,
    source: () => import('@src/demos/heroui/color-swatch-picker/sizes.tsx?raw')
  },
  'color-swatch-picker-stack-layout': {
    controls: swatchPickerLayoutControls,
    source: () =>
      import('@src/demos/heroui/color-swatch-picker/stack-layout.tsx?raw')
  },
  'color-swatch-picker-variants': {
    controls: swatchPickerVariantControls,
    source: () =>
      import('@src/demos/heroui/color-swatch-picker/variants.tsx?raw')
  },
  'toggle-button-group-attached': {
    controls: toggleGroupAttachedControls,
    source: () =>
      import('@src/demos/heroui/toggle-button-group/attached.tsx?raw')
  },
  'toggle-button-group-controlled': {
    controls: toggleButtonGroupControls,
    source: () =>
      import('@src/demos/heroui/toggle-button-group/controlled.tsx?raw')
  },
  'toggle-button-group-custom-styles': {
    controls: toggleButtonGroupControls,
    source: () =>
      import('@src/demos/heroui/toggle-button-group/custom-styles.tsx?raw')
  },
  'toggle-button-group-disabled': {
    controls: toggleGroupDisabledControls,
    source: () =>
      import('@src/demos/heroui/toggle-button-group/disabled.tsx?raw')
  },
  'toggle-button-group-full-width': {
    controls: toggleButtonGroupControls,
    source: () =>
      import('@src/demos/heroui/toggle-button-group/full-width.tsx?raw')
  },
  'toggle-button-group-orientation': {
    controls: toggleGroupOrientationControls,
    source: () =>
      import('@src/demos/heroui/toggle-button-group/orientation.tsx?raw')
  },
  'toggle-button-group-selection-mode': {
    controls: toggleButtonGroupControls,
    source: () =>
      import('@src/demos/heroui/toggle-button-group/selection-mode.tsx?raw')
  },
  'toggle-button-group-sizes': {
    controls: toggleGroupSizeControls,
    source: () => import('@src/demos/heroui/toggle-button-group/sizes.tsx?raw')
  },
  'toggle-button-group-without-separator': {
    controls: toggleButtonGroupControls,
    source: () =>
      import('@src/demos/heroui/toggle-button-group/without-separator.tsx?raw')
  },
  'color-field-channel-editing': {
    controls: colorFieldChannelControls,
    source: () =>
      import('@src/demos/heroui/color-field/channel-editing.tsx?raw')
  },
  'color-field-controlled': {
    controls: colorFieldControls,
    source: () => import('@src/demos/heroui/color-field/controlled.tsx?raw')
  },
  'color-field-custom-styles': {
    controls: colorFieldControls,
    source: () => import('@src/demos/heroui/color-field/custom-styles.tsx?raw')
  },
  'color-field-disabled': {
    controls: colorFieldDisabledControls,
    source: () => import('@src/demos/heroui/color-field/disabled.tsx?raw')
  },
  'color-field-form-example': {
    controls: colorFieldRequiredControls,
    source: () => import('@src/demos/heroui/color-field/form-example.tsx?raw')
  },
  'color-field-full-width': {
    controls: colorFieldControls,
    source: () => import('@src/demos/heroui/color-field/full-width.tsx?raw')
  },
  'color-field-invalid': {
    controls: colorFieldInvalidControls,
    source: () => import('@src/demos/heroui/color-field/invalid.tsx?raw')
  },
  'color-field-on-surface': {
    controls: colorFieldControls,
    source: () => import('@src/demos/heroui/color-field/on-surface.tsx?raw')
  },
  'color-field-render-function': {
    controls: colorFieldControls,
    source: () =>
      import('@src/demos/heroui/color-field/render-function.tsx?raw')
  },
  'color-field-required': {
    controls: colorFieldRequiredControls,
    source: () => import('@src/demos/heroui/color-field/required.tsx?raw')
  },
  'color-field-variants': {
    controls: colorFieldControls,
    source: () => import('@src/demos/heroui/color-field/variants.tsx?raw')
  },
  'color-field-with-description': {
    controls: colorFieldControls,
    source: () =>
      import('@src/demos/heroui/color-field/with-description.tsx?raw')
  },
  'textfield-controlled': {
    controls: textFieldControls,
    source: () => import('@src/demos/heroui/textfield/controlled.tsx?raw')
  },
  'text-field-custom-styles': {
    controls: textFieldControls,
    source: () => import('@src/demos/heroui/textfield/custom-styles.tsx?raw')
  },
  'textfield-disabled': {
    controls: textFieldDisabledControls,
    source: () => import('@src/demos/heroui/textfield/disabled.tsx?raw')
  },
  'textfield-full-width': {
    controls: textFieldValidationControls,
    source: () => import('@src/demos/heroui/textfield/full-width.tsx?raw')
  },
  'textfield-input-types': {
    controls: textFieldControls,
    source: () => import('@src/demos/heroui/textfield/input-types.tsx?raw')
  },
  'textfield-on-surface': {
    controls: textFieldVariantControls,
    source: () => import('@src/demos/heroui/textfield/on-surface.tsx?raw')
  },
  'textfield-render-function': {
    controls: textFieldControls,
    source: () => import('@src/demos/heroui/textfield/render-function.tsx?raw')
  },
  'textfield-required': {
    controls: textFieldRequiredControls,
    source: () => import('@src/demos/heroui/textfield/required.tsx?raw')
  },
  'textfield-textarea': {
    controls: textFieldControls,
    source: () => import('@src/demos/heroui/textfield/textarea.tsx?raw')
  },
  'textfield-validation': {
    controls: textFieldValidationControls,
    source: () => import('@src/demos/heroui/textfield/validation.tsx?raw')
  },
  'textfield-with-description': {
    controls: textFieldControls,
    source: () => import('@src/demos/heroui/textfield/with-description.tsx?raw')
  },
  'textfield-with-error': {
    controls: textFieldInvalidControls,
    source: () => import('@src/demos/heroui/textfield/with-error.tsx?raw')
  },
  'radio-group-controlled': {
    controls: radioGroupControls,
    source: () => import('@src/demos/heroui/radio-group/controlled.tsx?raw')
  },
  'radio-group-custom-indicator': {
    controls: radioGroupControls,
    source: () =>
      import('@src/demos/heroui/radio-group/custom-indicator.tsx?raw')
  },
  'radio-group-custom-styles': {
    controls: radioGroupVariantControls,
    source: () => import('@src/demos/heroui/radio-group/custom-styles.tsx?raw')
  },
  'radio-group-delivery-and-payment': {
    controls: radioGroupVariantControls,
    source: () =>
      import('@src/demos/heroui/radio-group/delivery-and-payment.tsx?raw')
  },
  'radio-group-disabled': {
    controls: radioGroupDisabledControls,
    source: () => import('@src/demos/heroui/radio-group/disabled.tsx?raw')
  },
  'radio-group-horizontal': {
    controls: radioGroupHorizontalControls,
    source: () => import('@src/demos/heroui/radio-group/horizontal.tsx?raw')
  },
  'radio-group-on-surface': {
    controls: radioGroupVariantControls,
    source: () => import('@src/demos/heroui/radio-group/on-surface.tsx?raw')
  },
  'radio-group-render-function': {
    controls: radioGroupControls,
    source: () =>
      import('@src/demos/heroui/radio-group/render-function.tsx?raw')
  },
  'radio-group-uncontrolled': {
    controls: radioGroupControls,
    source: () => import('@src/demos/heroui/radio-group/uncontrolled.tsx?raw')
  },
  'radio-group-validation': {
    controls: radioGroupControls,
    source: () => import('@src/demos/heroui/radio-group/validation.tsx?raw')
  },
  'radio-group-variants': {
    controls: radioGroupVariantControls,
    source: () => import('@src/demos/heroui/radio-group/variants.tsx?raw')
  },
  'switch-controlled': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/controlled.tsx?raw')
  },
  'switch-custom-styles': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/custom-styles.tsx?raw')
  },
  'switch-default-selected': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/default-selected.tsx?raw')
  },
  'switch-disabled': {
    controls: switchDisabledControls,
    source: () => import('@src/demos/heroui/switch/disabled.tsx?raw')
  },
  'switch-form': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/form.tsx?raw')
  },
  'switch-group-horizontal': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/group-horizontal.tsx?raw')
  },
  'switch-group': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/group.tsx?raw')
  },
  'switch-label-position': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/label-position.tsx?raw')
  },
  'switch-render-function': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/render-function.tsx?raw')
  },
  'switch-render-props': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/render-props.tsx?raw')
  },
  'switch-sizes': {
    controls: switchSizeControls,
    source: () => import('@src/demos/heroui/switch/sizes.tsx?raw')
  },
  'switch-with-description': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/with-description.tsx?raw')
  },
  'switch-with-icons': {
    controls: switchSizeControls,
    source: () => import('@src/demos/heroui/switch/with-icons.tsx?raw')
  },
  'switch-without-label': {
    controls: switchControls,
    source: () => import('@src/demos/heroui/switch/without-label.tsx?raw')
  },
  'search-field-controlled': {
    controls: searchFieldControls,
    source: () => import('@src/demos/heroui/search-field/controlled.tsx?raw')
  },
  'search-field-custom-icons': {
    controls: searchFieldControls,
    source: () => import('@src/demos/heroui/search-field/custom-icons.tsx?raw')
  },
  'search-field-custom-styles': {
    controls: searchFieldVariantControls,
    source: () => import('@src/demos/heroui/search-field/custom-styles.tsx?raw')
  },
  'search-field-disabled': {
    controls: searchFieldDisabledControls,
    source: () => import('@src/demos/heroui/search-field/disabled.tsx?raw')
  },
  'search-field-form-example': {
    controls: searchFieldValidationControls,
    source: () => import('@src/demos/heroui/search-field/form-example.tsx?raw')
  },
  'search-field-full-width': {
    controls: searchFieldControls,
    source: () => import('@src/demos/heroui/search-field/full-width.tsx?raw')
  },
  'search-field-on-surface': {
    controls: searchFieldVariantControls,
    source: () => import('@src/demos/heroui/search-field/on-surface.tsx?raw')
  },
  'search-field-render-function': {
    controls: searchFieldControls,
    source: () =>
      import('@src/demos/heroui/search-field/render-function.tsx?raw')
  },
  'search-field-required': {
    controls: searchFieldControls,
    source: () => import('@src/demos/heroui/search-field/required.tsx?raw')
  },
  'search-field-validation': {
    controls: searchFieldValidationControls,
    source: () => import('@src/demos/heroui/search-field/validation.tsx?raw')
  },
  'search-field-variants': {
    controls: searchFieldVariantControls,
    source: () => import('@src/demos/heroui/search-field/variants.tsx?raw')
  },
  'search-field-with-description': {
    controls: searchFieldControls,
    source: () =>
      import('@src/demos/heroui/search-field/with-description.tsx?raw')
  },
  'search-field-with-keyboard-shortcut': {
    controls: searchFieldControls,
    source: () =>
      import('@src/demos/heroui/search-field/with-keyboard-shortcut.tsx?raw')
  },
  'search-field-with-validation': {
    controls: searchFieldValidationControls,
    source: () =>
      import('@src/demos/heroui/search-field/with-validation.tsx?raw')
  },
  'checkbox-controlled': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/controlled.tsx?raw')
  },
  'checkbox-custom-indicator': {
    controls: checkboxIndeterminateControls,
    source: () => import('@src/demos/heroui/checkbox/custom-indicator.tsx?raw')
  },
  'checkbox-custom-styles': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/custom-styles.tsx?raw')
  },
  'checkbox-default-selected': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/default-selected.tsx?raw')
  },
  'checkbox-disabled': {
    controls: checkboxDisabledControls,
    source: () => import('@src/demos/heroui/checkbox/disabled.tsx?raw')
  },
  'checkbox-external-label': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/external-label.tsx?raw')
  },
  'checkbox-form': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/form.tsx?raw')
  },
  'checkbox-full-rounded': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/full-rounded.tsx?raw')
  },
  'checkbox-indeterminate': {
    controls: checkboxIndeterminateControls,
    source: () => import('@src/demos/heroui/checkbox/indeterminate.tsx?raw')
  },
  'checkbox-invalid': {
    controls: checkboxInvalidControls,
    source: () => import('@src/demos/heroui/checkbox/invalid.tsx?raw')
  },
  'checkbox-render-function': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/render-function.tsx?raw')
  },
  'checkbox-render-props': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/render-props.tsx?raw')
  },
  'checkbox-variants': {
    controls: checkboxVariantsControls,
    source: () => import('@src/demos/heroui/checkbox/variants.tsx?raw')
  },
  'checkbox-with-description': {
    controls: checkboxControls,
    source: () => import('@src/demos/heroui/checkbox/with-description.tsx?raw')
  },
  'number-field-controlled': {
    controls: numberFieldControls,
    source: () => import('@src/demos/heroui/number-field/controlled.tsx?raw')
  },
  'number-field-custom-icons': {
    controls: numberFieldControls,
    source: () => import('@src/demos/heroui/number-field/custom-icons.tsx?raw')
  },
  'number-field-custom-styles': {
    controls: numberFieldControls,
    source: () => import('@src/demos/heroui/number-field/custom-styles.tsx?raw')
  },
  'number-field-form-example': {
    controls: withoutInvalidState(numberFieldControls),
    source: () => import('@src/demos/heroui/number-field/form-example.tsx?raw')
  },
  'number-field-render-function': {
    controls: numberFieldControls,
    source: () =>
      import('@src/demos/heroui/number-field/render-function.tsx?raw')
  },
  'number-field-with-chevrons': {
    controls: numberFieldControls,
    source: () => import('@src/demos/heroui/number-field/with-chevrons.tsx?raw')
  },
  'sheet-handle-only': {
    controls: sheetExtraControls,
    source: () => import('@src/demos/heroui/sheet/handle-only.tsx?raw')
  },
  'sheet-scrollable-content': {
    controls: sheetExtraControls,
    source: () => import('@src/demos/heroui/sheet/scrollable-content.tsx?raw')
  },
  'sheet-with-form': {
    controls: sheetExtraControls,
    source: () => import('@src/demos/heroui/sheet/with-form.tsx?raw')
  },
  'sheet-controlled': {
    controls: sheetExtraControls,
    source: () => import('@src/demos/heroui/sheet/controlled.tsx?raw')
  },
  'sheet-snap-points': {
    controls: sheetSnapControls,
    source: () => import('@src/demos/heroui/sheet/snap-points.tsx?raw')
  },
  'sheet-snap-points-sequential': {
    controls: sheetSnapControls,
    source: () =>
      import('@src/demos/heroui/sheet/snap-points-sequential.tsx?raw')
  },
  'sheet-snap-points-custom-fade': {
    controls: sheetSnapControls,
    source: () =>
      import('@src/demos/heroui/sheet/snap-points-custom-fade.tsx?raw')
  },
  'sheet-backdrop-variants': {
    controls: sheetExtraControls,
    source: () => import('@src/demos/heroui/sheet/backdrop-variants.tsx?raw')
  },
  'sheet-placements': {
    controls: sheetSnapControls,
    source: () => import('@src/demos/heroui/sheet/placements.tsx?raw')
  },
  'sheet-detached': {
    controls: sheetDismissControls,
    source: () => import('@src/demos/heroui/sheet/detached.tsx?raw')
  },
  'sheet-non-dismissable': {
    controls: sheetNonDismissControls,
    source: () => import('@src/demos/heroui/sheet/non-dismissable.tsx?raw')
  },
  'sheet-nested': {
    controls: sheetSnapControls,
    source: () => import('@src/demos/heroui/sheet/nested.tsx?raw')
  },
  'sheet-professions-picker': {
    controls: sheetSnapControls,
    source: () => import('@src/demos/heroui/sheet/professions-picker.tsx?raw')
  },
  'dropdown-with-keyboard-shortcuts': {
    controls: dropdownExtraControls,
    source: () =>
      import('@src/demos/heroui/dropdown/with-keyboard-shortcuts.tsx?raw')
  },
  'dropdown-with-disabled-items': {
    controls: dropdownExtraControls,
    source: () =>
      import('@src/demos/heroui/dropdown/with-disabled-items.tsx?raw')
  },
  'dropdown-single-with-custom-indicator': {
    controls: dropdownExtraControls,
    source: () =>
      import('@src/demos/heroui/dropdown/single-with-custom-indicator.tsx?raw')
  },
  'dropdown-with-sections': {
    controls: dropdownExtraControls,
    source: () => import('@src/demos/heroui/dropdown/with-sections.tsx?raw')
  },
  'dropdown-custom-trigger': {
    controls: dropdownExtraControls,
    source: () => import('@src/demos/heroui/dropdown/custom-trigger.tsx?raw')
  },
  'dropdown-controlled': {
    controls: dropdownExtraControls,
    source: () => import('@src/demos/heroui/dropdown/controlled.tsx?raw')
  },
  'dropdown-with-icons': {
    controls: dropdownExtraControls,
    source: () => import('@src/demos/heroui/dropdown/with-icons.tsx?raw')
  },
  'dropdown-long-press-trigger': {
    controls: dropdownLongPressControls,
    source: () =>
      import('@src/demos/heroui/dropdown/long-press-trigger.tsx?raw')
  },
  'dropdown-with-multiple-selection': {
    controls: dropdownExtraControls,
    source: () =>
      import('@src/demos/heroui/dropdown/with-multiple-selection.tsx?raw')
  },
  'dropdown-with-custom-submenu-indicator': {
    controls: dropdownExtraControls,
    source: () =>
      import('@src/demos/heroui/dropdown/with-custom-submenu-indicator.tsx?raw')
  },
  'dropdown-with-single-selection': {
    controls: dropdownExtraControls,
    source: () =>
      import('@src/demos/heroui/dropdown/with-single-selection.tsx?raw')
  },
  'dropdown-controlled-open-state': {
    controls: dropdownExtraControls,
    source: () =>
      import('@src/demos/heroui/dropdown/controlled-open-state.tsx?raw')
  },
  'dropdown-with-submenus': {
    controls: dropdownExtraControls,
    source: () => import('@src/demos/heroui/dropdown/with-submenus.tsx?raw')
  },
  'dropdown-with-section-level-selection': {
    controls: dropdownExtraControls,
    source: () =>
      import('@src/demos/heroui/dropdown/with-section-level-selection.tsx?raw')
  },
  'dropdown-with-descriptions': {
    controls: dropdownExtraControls,
    source: () => import('@src/demos/heroui/dropdown/with-descriptions.tsx?raw')
  },
  'dropdown-custom-styles': {
    controls: dropdownExtraControls,
    source: () => import('@src/demos/heroui/dropdown/custom-styles.tsx?raw')
  },
  'dropdown-default': {
    controls: dropdownExtraControls,
    source: () => import('@src/demos/heroui/dropdown/default.tsx?raw')
  },
  'form-custom-styles': {
    controls: formExtraControls,
    source: () => import('@src/demos/heroui/form/custom-styles.tsx?raw')
  },
  'form-render-function': {
    controls: formExtraControls,
    source: () => import('@src/demos/heroui/form/render-function.tsx?raw')
  },
  'form-basic': {
    controls: formExtraControls,
    source: () => import('@src/demos/heroui/form/basic.tsx?raw')
  },
  'list-box-custom-check-icon': {
    controls: listBoxExtraControls,
    source: () => import('@src/demos/heroui/list-box/custom-check-icon.tsx?raw')
  },
  'list-box-with-disabled-items': {
    controls: listBoxExtraControls,
    source: () =>
      import('@src/demos/heroui/list-box/with-disabled-items.tsx?raw')
  },
  'list-box-with-sections': {
    controls: listBoxExtraControls,
    source: () => import('@src/demos/heroui/list-box/with-sections.tsx?raw')
  },
  'list-box-controlled': {
    controls: listBoxExtraControls,
    source: () => import('@src/demos/heroui/list-box/controlled.tsx?raw')
  },
  'list-box-render-function': {
    controls: listBoxExtraControls,
    source: () => import('@src/demos/heroui/list-box/render-function.tsx?raw')
  },
  'list-box-custom-styles': {
    controls: listBoxExtraControls,
    source: () => import('@src/demos/heroui/list-box/custom-styles.tsx?raw')
  },
  'list-box-virtualization': {
    controls: listBoxExtraControls,
    source: () => import('@src/demos/heroui/list-box/virtualization.tsx?raw')
  },
  'list-box-multi-select': {
    controls: listBoxExtraControls,
    source: () => import('@src/demos/heroui/list-box/multi-select.tsx?raw')
  },
  'release-list-box-scrollbar-modes': {
    controls: listBoxExtraControls,
    source: () =>
      import('@src/demos/heroui/list-box/release-scrollbar-modes.tsx?raw')
  },
  'list-box-default': {
    controls: listBoxExtraControls,
    source: () => import('@src/demos/heroui/list-box/default.tsx?raw')
  },
  'disclosure-group-controlled': {
    controls: disclosureGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/disclosure-group/controlled.tsx?raw')
  },
  'disclosure-group-custom-styles': {
    controls: disclosureGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/disclosure-group/custom-styles.tsx?raw')
  },
  'disclosure-group-basic': {
    controls: disclosureGroupExtraControls,
    source: () => import('@src/demos/heroui/disclosure-group/basic.tsx?raw')
  },
  'button-group-basic': {
    controls: buttonGroupBasicControls,
    source: () => import('@src/demos/heroui/button-group/basic.tsx?raw')
  },
  'surface-basic': {
    controls: surfaceExtraControls,
    source: () => import('@src/demos/heroui/surface/basic.tsx?raw')
  },
  'select-default': {
    controls: selectControls,
    source: () => import('@src/demos/heroui/select/default.tsx?raw')
  },
  'autocomplete-default': {
    controls: autocompleteControls,
    source: () => import('@src/demos/heroui/autocomplete/default.tsx?raw')
  },
  'combo-box-default': {
    controls: comboBoxControls,
    source: () => import('@src/demos/heroui/combo-box/default.tsx?raw')
  },
  'tag-group-selection-modes': {
    controls: tagGroupControls,
    source: () => import('@src/demos/heroui/tag-group/selection-modes.tsx?raw')
  },
  'tag-group-with-list-data': {
    controls: tagGroupControls,
    source: () => import('@src/demos/heroui/tag-group/with-list-data.tsx?raw')
  },
  'tag-group-controlled': {
    controls: tagGroupControls,
    source: () => import('@src/demos/heroui/tag-group/controlled.tsx?raw')
  },
  'tag-group-with-remove-button': {
    controls: tagGroupControls,
    source: () =>
      import('@src/demos/heroui/tag-group/with-remove-button.tsx?raw')
  },
  'tag-group-render-function': {
    controls: tagGroupControls,
    source: () => import('@src/demos/heroui/tag-group/render-function.tsx?raw')
  },
  'tag-group-disabled': {
    controls: tagGroupControls,
    source: () => import('@src/demos/heroui/tag-group/disabled.tsx?raw')
  },
  'tag-group-custom-styles': {
    controls: tagGroupControls,
    source: () => import('@src/demos/heroui/tag-group/custom-styles.tsx?raw')
  },
  'tag-group-sizes': {
    controls: tagGroupSizeComparisonControls,
    source: () => import('@src/demos/heroui/tag-group/sizes.tsx?raw')
  },
  'tag-group-with-prefix': {
    controls: tagGroupControls,
    source: () => import('@src/demos/heroui/tag-group/with-prefix.tsx?raw')
  },
  'tag-group-variants': {
    controls: tagGroupVariantComparisonControls,
    source: () => import('@src/demos/heroui/tag-group/variants.tsx?raw')
  },
  'tag-group-with-error-message': {
    controls: tagGroupControls,
    source: () =>
      import('@src/demos/heroui/tag-group/with-error-message.tsx?raw')
  },
  'tag-group-basic': {
    controls: tagGroupControls,
    source: () => import('@src/demos/heroui/tag-group/basic.tsx?raw')
  },
  'alert-basic': {
    controls: alertComparisonControls,
    source: () => import('@src/demos/heroui/alert/basic.tsx?raw')
  },
  'close-button-default': {
    controls: closeButtonExtraControls,
    source: () => import('@src/demos/heroui/close-button/default.tsx?raw')
  },
  'scroll-shadow-custom-styles': {
    controls: scrollShadowExtraControls,
    source: () =>
      import('@src/demos/heroui/scroll-shadow/custom-styles.tsx?raw')
  },
  'scroll-shadow-hide-scroll-bar': {
    controls: scrollShadowHiddenControls,
    source: () =>
      import('@src/demos/heroui/scroll-shadow/hide-scroll-bar.tsx?raw')
  },
  'scroll-shadow-orientation': {
    controls: scrollShadowExtraControls,
    source: () => import('@src/demos/heroui/scroll-shadow/orientation.tsx?raw')
  },
  'scroll-shadow-size': {
    controls: scrollShadowExtraControls,
    source: () => import('@src/demos/heroui/scroll-shadow/size.tsx?raw')
  },
  'scroll-shadow-visibility-change': {
    controls: scrollShadowExtraControls,
    source: () =>
      import('@src/demos/heroui/scroll-shadow/visibility-change.tsx?raw')
  },
  'scroll-shadow-with-card': {
    controls: scrollShadowExtraControls,
    source: () => import('@src/demos/heroui/scroll-shadow/with-card.tsx?raw')
  },
  'scroll-shadow-default': {
    controls: scrollShadowExtraControls,
    source: () => import('@src/demos/heroui/scroll-shadow/default.tsx?raw')
  },
  'pagination-controlled': {
    controls: paginationExtraControls,
    source: () => import('@src/demos/heroui/pagination/controlled.tsx?raw')
  },
  'pagination-custom-icons': {
    controls: paginationExtraControls,
    source: () => import('@src/demos/heroui/pagination/custom-icons.tsx?raw')
  },
  'pagination-custom-styles': {
    controls: paginationExtraControls,
    source: () => import('@src/demos/heroui/pagination/custom-styles.tsx?raw')
  },
  'pagination-disabled': {
    controls: paginationExtraControls,
    source: () => import('@src/demos/heroui/pagination/disabled.tsx?raw')
  },
  'pagination-simple-prev-next': {
    controls: paginationExtraControls,
    source: () =>
      import('@src/demos/heroui/pagination/simple-prev-next.tsx?raw')
  },
  'pagination-sizes': {
    controls: paginationComparisonControls,
    source: () => import('@src/demos/heroui/pagination/sizes.tsx?raw')
  },
  'pagination-with-ellipsis': {
    controls: paginationExtraControls,
    source: () => import('@src/demos/heroui/pagination/with-ellipsis.tsx?raw')
  },
  'pagination-with-summary': {
    controls: paginationExtraControls,
    source: () => import('@src/demos/heroui/pagination/with-summary.tsx?raw')
  },
  'pagination-basic': {
    controls: paginationExtraControls,
    source: () => import('@src/demos/heroui/pagination/basic.tsx?raw')
  },
  'slider-controlled': {
    controls: sliderExtraControls,
    source: () => import('@src/demos/heroui/slider/controlled.tsx?raw')
  },
  'slider-with-marks': {
    controls: sliderExtraControls,
    source: () => import('@src/demos/heroui/slider/with-marks.tsx?raw')
  },
  'slider-vertical-with-steps-and-marks': {
    controls: sliderVerticalControls,
    source: () =>
      import('@src/demos/heroui/slider/vertical-with-steps-and-marks.tsx?raw')
  },
  'slider-with-steps-and-marks': {
    controls: sliderExtraControls,
    source: () =>
      import('@src/demos/heroui/slider/with-steps-and-marks.tsx?raw')
  },
  'slider-vertical': {
    controls: sliderVerticalControls,
    source: () => import('@src/demos/heroui/slider/vertical.tsx?raw')
  },
  'slider-custom-output': {
    controls: sliderExtraControls,
    source: () => import('@src/demos/heroui/slider/custom-output.tsx?raw')
  },
  'slider-with-steps': {
    controls: sliderExtraControls,
    source: () => import('@src/demos/heroui/slider/with-steps.tsx?raw')
  },
  'slider-render-function': {
    controls: sliderExtraControls,
    source: () => import('@src/demos/heroui/slider/render-function.tsx?raw')
  },
  'slider-custom-value-formatting': {
    controls: sliderExtraControls,
    source: () =>
      import('@src/demos/heroui/slider/custom-value-formatting.tsx?raw')
  },
  'slider-disabled': {
    controls: sliderDisabledControls,
    source: () => import('@src/demos/heroui/slider/disabled.tsx?raw')
  },
  'slider-custom-styles': {
    controls: sliderExtraControls,
    source: () => import('@src/demos/heroui/slider/custom-styles.tsx?raw')
  },
  'slider-range': {
    controls: sliderExtraControls,
    source: () => import('@src/demos/heroui/slider/range.tsx?raw')
  },
  'slider-range-with-steps-and-marks': {
    controls: sliderExtraControls,
    source: () =>
      import('@src/demos/heroui/slider/range-with-steps-and-marks.tsx?raw')
  },
  'slider-default': {
    controls: sliderBasicControls,
    source: () => import('@src/demos/heroui/slider/default.tsx?raw')
  },
  'card-default': {
    controls: cardExtraControls,
    source: () => import('@src/demos/heroui/card/default.tsx?raw')
  },
  'input-group-with-badge-suffix': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-badge-suffix.tsx?raw')
  },
  'input-group-full-width': {
    controls: inputGroupFullWidthControls,
    source: () => import('@src/demos/heroui/input-group/full-width.tsx?raw')
  },
  'input-group-with-prefix-icon': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-prefix-icon.tsx?raw')
  },
  'input-group-with-loading-suffix': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-loading-suffix.tsx?raw')
  },
  'input-group-with-text-suffix': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-text-suffix.tsx?raw')
  },
  'input-group-with-copy-suffix': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-copy-suffix.tsx?raw')
  },
  'input-group-with-suffix-icon': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-suffix-icon.tsx?raw')
  },
  'input-group-with-prefix-and-suffix': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-prefix-and-suffix.tsx?raw')
  },
  'input-group-with-keyboard-shortcut': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-keyboard-shortcut.tsx?raw')
  },
  'input-group-with-textarea': {
    controls: inputGroupFullWidthControls,
    source: () => import('@src/demos/heroui/input-group/with-textarea.tsx?raw')
  },
  'input-group-with-icon-prefix-and-copy-suffix': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-icon-prefix-and-copy-suffix.tsx?raw')
  },
  'input-group-with-icon-prefix-and-text-suffix': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-icon-prefix-and-text-suffix.tsx?raw')
  },
  'input-group-invalid': {
    controls: inputGroupExtraControls,
    source: () => import('@src/demos/heroui/input-group/invalid.tsx?raw')
  },
  'input-group-password-with-toggle': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/password-with-toggle.tsx?raw')
  },
  'input-group-disabled': {
    controls: inputGroupExtraControls,
    source: () => import('@src/demos/heroui/input-group/disabled.tsx?raw')
  },
  'input-group-on-surface': {
    controls: inputGroupSurfaceControls,
    source: () => import('@src/demos/heroui/input-group/on-surface.tsx?raw')
  },
  'input-group-custom-styles': {
    controls: inputGroupExtraControls,
    source: () => import('@src/demos/heroui/input-group/custom-styles.tsx?raw')
  },
  'input-group-variants': {
    controls: inputGroupComparisonControls,
    source: () => import('@src/demos/heroui/input-group/variants.tsx?raw')
  },
  'input-group-with-text-prefix': {
    controls: inputGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/input-group/with-text-prefix.tsx?raw')
  },
  'input-group-required': {
    controls: inputGroupExtraControls,
    source: () => import('@src/demos/heroui/input-group/required.tsx?raw')
  },
  'input-group-default': {
    controls: inputGroupExtraControls,
    source: () => import('@src/demos/heroui/input-group/default.tsx?raw')
  },
  'separator-basic': {
    controls: separatorBasicControls,
    source: () => import('@src/demos/heroui/separator/basic.tsx?raw')
  },
  'avatar-basic': {
    controls: avatarExtraControls,
    source: () => import('@src/demos/heroui/avatar/basic.tsx?raw')
  },
  'accordion-controlled': {
    controls: accordionMultipleControls,
    source: () => import('@src/demos/heroui/accordion/controlled.tsx?raw')
  },
  'accordion-custom-indicator': {
    controls: accordionSurfaceControls,
    source: () => import('@src/demos/heroui/accordion/custom-indicator.tsx?raw')
  },
  'accordion-custom-styles': {
    controls: accordionSurfaceControls,
    source: () => import('@src/demos/heroui/accordion/custom-styles.tsx?raw')
  },
  'accordion-disabled': {
    controls: accordionDisabledControls,
    source: () => import('@src/demos/heroui/accordion/disabled.tsx?raw')
  },
  'accordion-faq': {
    controls: accordionSurfaceControls,
    source: () => import('@src/demos/heroui/accordion/faq.tsx?raw')
  },
  'accordion-multiple': {
    controls: accordionMultipleControls,
    source: () => import('@src/demos/heroui/accordion/multiple.tsx?raw')
  },
  'accordion-render-function': {
    controls: accordionControls,
    source: () => import('@src/demos/heroui/accordion/render-function.tsx?raw')
  },
  'accordion-surface': {
    controls: accordionSurfaceControls,
    source: () => import('@src/demos/heroui/accordion/surface.tsx?raw')
  },
  'accordion-without-separator': {
    controls: accordionNoSeparatorControls,
    source: () =>
      import('@src/demos/heroui/accordion/without-separator.tsx?raw')
  },
  'accordion-basic': {
    controls: accordionControls,
    source: () => import('@src/demos/heroui/accordion/basic.tsx?raw')
  },
  'tabs-custom-styles': {
    controls: tabsControls,
    source: () => import('@src/demos/heroui/tabs/custom-styles.tsx?raw')
  },
  'tabs-disabled': {
    controls: tabsControls,
    source: () => import('@src/demos/heroui/tabs/disabled.tsx?raw')
  },
  'tabs-overflow': {
    controls: tabsControls,
    source: () => import('@src/demos/heroui/tabs/overflow.tsx?raw')
  },
  'tabs-render-function': {
    controls: tabsControls,
    source: () => import('@src/demos/heroui/tabs/render-function.tsx?raw')
  },
  'tabs-secondary-vertical': {
    controls: tabsSecondaryVerticalControls,
    source: () => import('@src/demos/heroui/tabs/secondary-vertical.tsx?raw')
  },
  'tabs-secondary': {
    controls: tabsSecondaryControls,
    source: () => import('@src/demos/heroui/tabs/secondary.tsx?raw')
  },
  'tabs-vertical-alignment': {
    controls: tabsVerticalAlignmentControls,
    source: () => import('@src/demos/heroui/tabs/vertical-alignment.tsx?raw')
  },
  'tabs-vertical': {
    controls: tabsVerticalControls,
    source: () => import('@src/demos/heroui/tabs/vertical.tsx?raw')
  },
  'tabs-with-separator': {
    controls: tabsControls,
    source: () => import('@src/demos/heroui/tabs/with-separator.tsx?raw')
  },
  'tabs-basic': {
    controls: tabsControls,
    source: () => import('@src/demos/heroui/tabs/basic.tsx?raw')
  },
  'checkbox-group-features-and-addons': {
    controls: checkboxGroupControls,
    source: () =>
      import('@src/demos/heroui/checkbox-group/features-and-addons.tsx?raw')
  },
  'checkbox-group-controlled': {
    controls: checkboxGroupControls,
    source: () => import('@src/demos/heroui/checkbox-group/controlled.tsx?raw')
  },
  'checkbox-group-indeterminate': {
    controls: checkboxGroupControls,
    source: () =>
      import('@src/demos/heroui/checkbox-group/indeterminate.tsx?raw')
  },
  'checkbox-group-with-custom-indicator': {
    controls: checkboxGroupControls,
    source: () =>
      import('@src/demos/heroui/checkbox-group/with-custom-indicator.tsx?raw')
  },
  'checkbox-group-render-function': {
    controls: checkboxGroupControls,
    source: () =>
      import('@src/demos/heroui/checkbox-group/render-function.tsx?raw')
  },
  'checkbox-group-disabled': {
    controls: disabledCheckboxGroupControls,
    source: () => import('@src/demos/heroui/checkbox-group/disabled.tsx?raw')
  },
  'checkbox-group-on-surface': {
    controls: checkboxGroupControls,
    source: () => import('@src/demos/heroui/checkbox-group/on-surface.tsx?raw')
  },
  'checkbox-group-custom-styles': {
    controls: checkboxGroupControls,
    source: () =>
      import('@src/demos/heroui/checkbox-group/custom-styles.tsx?raw')
  },
  'checkbox-group-validation': {
    controls: requiredCheckboxGroupControls,
    source: () => import('@src/demos/heroui/checkbox-group/validation.tsx?raw')
  },
  'checkbox-group-basic': {
    controls: checkboxGroupControls,
    source: () => import('@src/demos/heroui/checkbox-group/basic.tsx?raw')
  },
  'skeleton-animation-types': {
    controls: skeletonComparisonControls,
    source: () => import('@src/demos/heroui/skeleton/animation-types.tsx?raw')
  },
  'skeleton-custom-styles': {
    controls: skeletonControls,
    source: () => import('@src/demos/heroui/skeleton/custom-styles.tsx?raw')
  },
  'skeleton-grid': {
    controls: skeletonControls,
    source: () => import('@src/demos/heroui/skeleton/grid.tsx?raw')
  },
  'skeleton-list': {
    controls: skeletonControls,
    source: () => import('@src/demos/heroui/skeleton/list.tsx?raw')
  },
  'skeleton-single-shimmer': {
    controls: skeletonComparisonControls,
    source: () => import('@src/demos/heroui/skeleton/single-shimmer.tsx?raw')
  },
  'skeleton-text-content': {
    controls: skeletonControls,
    source: () => import('@src/demos/heroui/skeleton/text-content.tsx?raw')
  },
  'skeleton-user-profile': {
    controls: skeletonControls,
    source: () => import('@src/demos/heroui/skeleton/user-profile.tsx?raw')
  },
  'skeleton-basic': {
    controls: skeletonControls,
    source: () => import('@src/demos/heroui/skeleton/basic.tsx?raw')
  },
  'toolbar-attached': {
    controls: toolbarAttachedControls,
    source: () => import('@src/demos/heroui/toolbar/attached.tsx?raw')
  },
  'toolbar-custom-styles': {
    controls: toolbarControls,
    source: () => import('@src/demos/heroui/toolbar/custom-styles.tsx?raw')
  },
  'toolbar-vertical': {
    controls: toolbarVerticalControls,
    source: () => import('@src/demos/heroui/toolbar/vertical.tsx?raw')
  },
  'toolbar-with-button-group': {
    controls: toolbarControls,
    source: () => import('@src/demos/heroui/toolbar/with-button-group.tsx?raw')
  },
  'toolbar-basic': {
    controls: toolbarControls,
    source: () => import('@src/demos/heroui/toolbar/basic.tsx?raw')
  },
  'link-basic': {
    controls: linkControls,
    source: () => import('@src/demos/heroui/link/basic.tsx?raw')
  },
  'breadcrumbs-basic': {
    controls: breadcrumbsControls,
    source: () => import('@src/demos/heroui/breadcrumbs/basic.tsx?raw')
  },
  'chip-basic': {
    controls: chipControls,
    source: () => import('@src/demos/heroui/chip/basic.tsx?raw')
  },
  'kbd-basic': {
    controls: kbdControls,
    source: () => import('@src/demos/heroui/kbd/basic.tsx?raw')
  },
  'avatar-group-basic': {
    controls: avatarGroupControls,
    source: () => import('@src/demos/heroui/avatar-group/basic.tsx?raw')
  },
  'fieldset-on-surface': {
    controls: fieldsetControls,
    source: () => import('@src/demos/heroui/fieldset/on-surface.tsx?raw')
  },
  'fieldset-custom-styles': {
    controls: fieldsetControls,
    source: () => import('@src/demos/heroui/fieldset/custom-styles.tsx?raw')
  },
  'fieldset-basic': {
    controls: fieldsetControls,
    source: () => import('@src/demos/heroui/fieldset/basic.tsx?raw')
  },
  'input-otp-controlled': {
    controls: inputOtpControls,
    source: () => import('@src/demos/heroui/input-otp/controlled.tsx?raw')
  },
  'input-otp-custom-styles': {
    controls: inputOtpControls,
    source: () => import('@src/demos/heroui/input-otp/custom-styles.tsx?raw')
  },
  'input-otp-disabled': {
    controls: inputOtpDisabledControls,
    source: () => import('@src/demos/heroui/input-otp/disabled.tsx?raw')
  },
  'input-otp-form-example': {
    controls: inputOtpValidationControls,
    source: () => import('@src/demos/heroui/input-otp/form-example.tsx?raw')
  },
  'input-otp-four-digits': {
    controls: inputOtpControls,
    source: () => import('@src/demos/heroui/input-otp/four-digits.tsx?raw')
  },
  'input-otp-on-complete': {
    controls: inputOtpControls,
    source: () => import('@src/demos/heroui/input-otp/on-complete.tsx?raw')
  },
  'input-otp-on-surface': {
    controls: inputOtpControls,
    source: () => import('@src/demos/heroui/input-otp/on-surface.tsx?raw')
  },
  'input-otp-variants': {
    controls: inputOtpControls,
    source: () => import('@src/demos/heroui/input-otp/variants.tsx?raw')
  },
  'input-otp-with-pattern': {
    controls: inputOtpControls,
    source: () => import('@src/demos/heroui/input-otp/with-pattern.tsx?raw')
  },
  'input-otp-with-validation': {
    controls: inputOtpValidationControls,
    source: () => import('@src/demos/heroui/input-otp/with-validation.tsx?raw')
  },
  'input-otp-basic': {
    controls: inputOtpControls,
    source: () => import('@src/demos/heroui/input-otp/basic.tsx?raw')
  },
  'tooltip-custom-styles': {
    controls: tooltipControls,
    source: () => import('@src/demos/heroui/tooltip/custom-styles.tsx?raw')
  },
  'tooltip-custom-trigger': {
    controls: tooltipControls,
    source: () => import('@src/demos/heroui/tooltip/custom-trigger.tsx?raw')
  },
  'tooltip-placement': {
    controls: tooltipControls,
    source: () => import('@src/demos/heroui/tooltip/placement.tsx?raw')
  },
  'tooltip-render-function': {
    controls: tooltipControls,
    source: () => import('@src/demos/heroui/tooltip/render-function.tsx?raw')
  },
  'tooltip-with-arrow': {
    controls: tooltipControls,
    source: () => import('@src/demos/heroui/tooltip/with-arrow.tsx?raw')
  },
  'tooltip-basic': {
    controls: tooltipControls,
    source: () => import('@src/demos/heroui/tooltip/basic.tsx?raw')
  },
  'email-editor-bubble-menu': {
    controls: emailEditorControls,
    source: () => import('@src/demos/react/email/editor/bubble-menu.tsx?raw')
  },
  'email-editor-slash-commands': {
    controls: emailEditorControls,
    source: () => import('@src/demos/react/email/editor/slash-commands.tsx?raw')
  },
  'email-editor-column-layouts': {
    controls: emailEditorControls,
    source: () => import('@src/demos/react/email/editor/column-layouts.tsx?raw')
  },
  'email-editor-buttons': {
    controls: emailEditorControls,
    source: () => import('@src/demos/react/email/editor/buttons.tsx?raw')
  },
  'email-editor-email-theming': {
    controls: emailEditorControls,
    source: () => import('@src/demos/react/email/editor/email-theming.tsx?raw')
  },
  'email-editor-email-export': {
    controls: emailEditorControls,
    source: () => import('@src/demos/react/email/editor/email-export.tsx?raw')
  },
  'email-editor-custom-extensions': {
    controls: emailEditorControls,
    source: () =>
      import('@src/demos/react/email/editor/custom-extensions.tsx?raw')
  },
  'email-editor-image-upload': {
    controls: emailEditorControls,
    source: () => import('@src/demos/react/email/editor/image-upload.tsx?raw')
  },
  'email-composer': {
    controls: emailEditorControls,
    source: () => import('@src/demos/react/email/composer.tsx?raw')
  },
  'react-brand-default': {
    controls: brandControls,
    source: () => import('@src/demos/react/brand/default.tsx?raw')
  },
  'react-brand-channels': {
    controls: brandLogoControls,
    source: () => import('@src/demos/react/brand/channels.tsx?raw')
  },
  'react-brand-link': {
    controls: brandControls,
    source: () => import('@src/demos/react/brand/link.tsx?raw')
  },
  'react-brand-logo-sizes': {
    controls: brandChannelControls,
    source: () => import('@src/demos/react/brand/logo-sizes.tsx?raw')
  },
  'react-install-tabs-default': {
    controls: installTabsControls,
    source: () => import('@src/demos/react/install-tabs/default.tsx?raw')
  },
  'react-install-tabs-development': {
    controls: developmentInstallTabsControls,
    source: () => import('@src/demos/react/install-tabs/development.tsx?raw')
  },
  'react-video-player-default': {
    controls: videoPlayerControls,
    source: () => import('@src/demos/react/video-player/default.tsx?raw')
  },
  'react-video-player-themed': {
    controls: videoPlayerControls,
    source: () => import('@src/demos/react/video-player/themed.tsx?raw')
  },
  'color-picker-basic': {
    controls: colorPickerControls,
    source: () => import('@src/demos/heroui/color-picker/basic.tsx?raw')
  },
  'pro-area-chart-default': {
    controls: chartControls(200),
    source: () => import('@src/demos/heroui-pro/area-chart/default.tsx?raw')
  },
  'pro-area-chart-multi-area': {
    controls: chartControls(200),
    source: () => import('@src/demos/heroui-pro/area-chart/multi-area.tsx?raw')
  },
  'pro-area-chart-stacked': {
    controls: chartControls(240),
    source: () => import('@src/demos/heroui-pro/area-chart/stacked.tsx?raw')
  },
  'pro-area-chart-custom-tooltip': {
    controls: chartControls(200),
    source: () =>
      import('@src/demos/heroui-pro/area-chart/custom-tooltip.tsx?raw')
  },
  'pro-area-chart-sparkline': {
    controls: chartControls(48),
    source: () => import('@src/demos/heroui-pro/area-chart/sparkline.tsx?raw')
  },
  'pro-area-chart-kpiwith-area-chart': {
    controls: chartControls(70),
    source: () =>
      import('@src/demos/heroui-pro/area-chart/kpiwith-area-chart.tsx?raw')
  },
  'pro-bar-chart-default': {
    controls: chartControls(200),
    source: () => import('@src/demos/heroui-pro/bar-chart/default.tsx?raw')
  },
  'pro-bar-chart-grouped': {
    controls: chartControls(220),
    source: () => import('@src/demos/heroui-pro/bar-chart/grouped.tsx?raw')
  },
  'pro-bar-chart-stacked': {
    controls: chartControls(220),
    source: () => import('@src/demos/heroui-pro/bar-chart/stacked.tsx?raw')
  },
  'pro-bar-chart-horizontal': {
    controls: chartControls(220),
    source: () => import('@src/demos/heroui-pro/bar-chart/horizontal.tsx?raw')
  },
  'pro-bar-chart-horizontal-stacked': {
    controls: chartControls(280),
    source: () =>
      import('@src/demos/heroui-pro/bar-chart/horizontal-stacked.tsx?raw')
  },
  'pro-bar-chart-comparison': {
    controls: chartControls(200),
    source: () => import('@src/demos/heroui-pro/bar-chart/comparison.tsx?raw')
  },
  'pro-bar-chart-kpiwith-bar-chart': {
    controls: chartControls(160),
    source: () =>
      import('@src/demos/heroui-pro/bar-chart/kpiwith-bar-chart.tsx?raw')
  },
  'pro-bar-chart-custom-tooltip': {
    controls: chartControls(220),
    source: () =>
      import('@src/demos/heroui-pro/bar-chart/custom-tooltip.tsx?raw')
  },
  'pro-line-chart-default': {
    controls: chartControls(180),
    source: () => import('@src/demos/heroui-pro/line-chart/default.tsx?raw')
  },
  'pro-line-chart-sparkline': {
    controls: chartControls(40),
    source: () => import('@src/demos/heroui-pro/line-chart/sparkline.tsx?raw')
  },
  'pro-line-chart-kpiwith-chart': {
    controls: chartControls(70),
    source: () =>
      import('@src/demos/heroui-pro/line-chart/kpiwith-chart.tsx?raw')
  },
  'pro-line-chart-portfolio': {
    controls: chartControls(182),
    source: () => import('@src/demos/heroui-pro/line-chart/portfolio.tsx?raw')
  },
  'pro-line-chart-traffic-source': {
    controls: chartControls(180),
    source: () =>
      import('@src/demos/heroui-pro/line-chart/traffic-source.tsx?raw')
  },
  'pro-line-chart-multi-line-chart-colors': {
    controls: chartControls(240),
    source: () =>
      import('@src/demos/heroui-pro/line-chart/multi-line-chart-colors.tsx?raw')
  },
  'pro-line-chart-with-dots': {
    controls: chartControls(200),
    source: () => import('@src/demos/heroui-pro/line-chart/with-dots.tsx?raw')
  },
  'pro-line-chart-dashed-comparison': {
    controls: chartControls(200),
    source: () =>
      import('@src/demos/heroui-pro/line-chart/dashed-comparison.tsx?raw')
  },
  'pro-line-chart-custom-tooltip': {
    controls: chartControls(200),
    source: () =>
      import('@src/demos/heroui-pro/line-chart/custom-tooltip.tsx?raw')
  },
  'pro-line-chart-stats-with-chart': {
    controls: chartControls(200),
    source: () =>
      import('@src/demos/heroui-pro/line-chart/stats-with-chart.tsx?raw')
  },
  'pro-composed-chart-default': {
    controls: chartControls(260),
    source: () => import('@src/demos/heroui-pro/composed-chart/default.tsx?raw')
  },
  'pro-composed-chart-area-with-line': {
    controls: chartControls(260),
    source: () =>
      import('@src/demos/heroui-pro/composed-chart/area-with-line.tsx?raw')
  },
  'pro-composed-chart-bar-with-area': {
    controls: chartControls(260),
    source: () =>
      import('@src/demos/heroui-pro/composed-chart/bar-with-area.tsx?raw')
  },
  'pro-composed-chart-multi-type': {
    controls: chartControls(280),
    source: () =>
      import('@src/demos/heroui-pro/composed-chart/multi-type.tsx?raw')
  },
  'pro-composed-chart-stacked-bar-with-line': {
    controls: chartControls(300),
    source: () =>
      import('@src/demos/heroui-pro/composed-chart/stacked-bar-with-line.tsx?raw')
  },
  'pro-radar-chart-default': {
    controls: chartControls(280),
    source: () => import('@src/demos/heroui-pro/radar-chart/default.tsx?raw')
  },
  'pro-radar-chart-comparison': {
    controls: chartControls(300),
    source: () => import('@src/demos/heroui-pro/radar-chart/comparison.tsx?raw')
  },
  'pro-radar-chart-dots-only': {
    controls: chartControls(280),
    source: () => import('@src/demos/heroui-pro/radar-chart/dots-only.tsx?raw')
  },
  'pro-radar-chart-multi-series': {
    controls: chartControls(300),
    source: () =>
      import('@src/demos/heroui-pro/radar-chart/multi-series.tsx?raw')
  },
  'pro-radar-chart-with-radius-axis': {
    controls: chartControls(300),
    source: () =>
      import('@src/demos/heroui-pro/radar-chart/with-radius-axis.tsx?raw')
  },
  'pro-radial-chart-default': {
    controls: chartControls(200),
    source: () => import('@src/demos/heroui-pro/radial-chart/default.tsx?raw')
  },
  'pro-radial-chart-gauge-grid': {
    controls: chartControls(120),
    source: () =>
      import('@src/demos/heroui-pro/radial-chart/gauge-grid.tsx?raw')
  },
  'pro-radial-chart-gauge': {
    controls: chartControls(200),
    source: () => import('@src/demos/heroui-pro/radial-chart/gauge.tsx?raw')
  },
  'pro-radial-chart-progress-ring': {
    controls: chartControls(200),
    source: () =>
      import('@src/demos/heroui-pro/radial-chart/progress-ring.tsx?raw')
  },
  'pro-radial-chart-with-legend': {
    controls: chartControls(180),
    source: () =>
      import('@src/demos/heroui-pro/radial-chart/with-legend.tsx?raw')
  },
  'pro-pie-chart-default': {
    controls: chartControls(220),
    source: () => import('@src/demos/heroui-pro/pie-chart/default.tsx?raw')
  },
  'pro-pie-chart-custom-tooltip': {
    controls: chartControls(220),
    source: () =>
      import('@src/demos/heroui-pro/pie-chart/custom-tooltip.tsx?raw')
  },
  'pro-pie-chart-donut': {
    controls: chartControls(220),
    source: () => import('@src/demos/heroui-pro/pie-chart/donut.tsx?raw')
  },
  'pro-pie-chart-donut-with-content': {
    controls: chartControls(240),
    source: () =>
      import('@src/demos/heroui-pro/pie-chart/donut-with-content.tsx?raw')
  },
  'pro-pie-chart-donut-with-label': {
    controls: chartControls(220),
    source: () =>
      import('@src/demos/heroui-pro/pie-chart/donut-with-label.tsx?raw')
  },
  'pro-pie-chart-nested-donut': {
    controls: chartControls(240),
    source: () => import('@src/demos/heroui-pro/pie-chart/nested-donut.tsx?raw')
  },
  'pro-pie-chart-with-breakdown': {
    controls: chartControls(180),
    source: () =>
      import('@src/demos/heroui-pro/pie-chart/with-breakdown.tsx?raw')
  },
  'pro-holo-card-static': {
    controls: holoCardStaticControls,
    source: () => import('@src/demos/heroui-pro/holo-card/static.tsx?raw')
  },
  'pro-holo-card-membership-card': {
    controls: holoCardControls,
    source: () =>
      import('@src/demos/heroui-pro/holo-card/membership-card.tsx?raw')
  },
  'pro-holo-card-with-pattern': {
    controls: holoCardControls,
    source: () => import('@src/demos/heroui-pro/holo-card/with-pattern.tsx?raw')
  },
  'pro-holo-card-custom-gradient': {
    controls: holoCardControls,
    source: () =>
      import('@src/demos/heroui-pro/holo-card/custom-gradient.tsx?raw')
  },
  'pro-holo-card-image-gallery': {
    controls: holoCardControls,
    source: () =>
      import('@src/demos/heroui-pro/holo-card/image-gallery.tsx?raw')
  },
  'pro-holo-card-card-grid': {
    controls: holoCardGridControls,
    source: () => import('@src/demos/heroui-pro/holo-card/card-grid.tsx?raw')
  },
  'pro-holo-card-credit-card': {
    controls: holoCardControls,
    source: () => import('@src/demos/heroui-pro/holo-card/credit-card.tsx?raw')
  },
  'pro-holo-card-default': {
    controls: holoCardControls,
    source: () => import('@src/demos/heroui-pro/holo-card/default.tsx?raw')
  },
  'pro-file-tree-guide-lines': {
    controls: fileTreeControls,
    source: () => import('@src/demos/heroui-pro/file-tree/guide-lines.tsx?raw')
  },
  'pro-file-tree-custom-indicator': {
    controls: fileTreeControls,
    source: () =>
      import('@src/demos/heroui-pro/file-tree/custom-indicator.tsx?raw')
  },
  'pro-file-tree-with-icons': {
    controls: fileTreeControls,
    source: () => import('@src/demos/heroui-pro/file-tree/with-icons.tsx?raw')
  },
  'pro-file-tree-drag-and-drop': {
    controls: fileTreeControls,
    source: () =>
      import('@src/demos/heroui-pro/file-tree/drag-and-drop.tsx?raw')
  },
  'pro-file-tree-reduced-motion': {
    controls: fileTreeReducedMotionControls,
    source: () =>
      import('@src/demos/heroui-pro/file-tree/reduced-motion.tsx?raw')
  },
  'pro-file-tree-prfile-review': {
    controls: fileTreeControls,
    source: () =>
      import('@src/demos/heroui-pro/file-tree/prfile-review.tsx?raw')
  },
  'pro-file-tree-sizes': {
    controls: fileTreeSizeComparisonControls,
    source: () => import('@src/demos/heroui-pro/file-tree/sizes.tsx?raw')
  },
  'pro-file-tree-dynamic-collection': {
    controls: fileTreeControls,
    source: () =>
      import('@src/demos/heroui-pro/file-tree/dynamic-collection.tsx?raw')
  },
  'pro-file-tree-multiple-selection': {
    controls: fileTreeControls,
    source: () =>
      import('@src/demos/heroui-pro/file-tree/multiple-selection.tsx?raw')
  },
  'pro-file-tree-default': {
    controls: fileTreeControls,
    source: () => import('@src/demos/heroui-pro/file-tree/default.tsx?raw')
  },
  'pro-chat-loader-default': {
    controls: chatLoaderControls,
    source: () => import('@src/demos/heroui-pro/chat-loader/default.tsx?raw')
  },
  'pro-chat-tool-streaming': {
    controls: chatToolComparisonControls,
    source: () => import('@src/demos/heroui-pro/chat-tool/streaming.tsx?raw')
  },
  'pro-chat-tool-default-error': {
    controls: chatToolComparisonControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-tool/default-error.tsx?raw')
  },
  'pro-chat-tool-approval': {
    controls: chatToolComparisonControls,
    source: () => import('@src/demos/heroui-pro/chat-tool/approval.tsx?raw')
  },
  'pro-chat-tool-composable': {
    controls: chatToolComposableControls,
    source: () => import('@src/demos/heroui-pro/chat-tool/composable.tsx?raw')
  },
  'pro-chat-tool-grouped': {
    controls: chatToolComparisonControls,
    source: () => import('@src/demos/heroui-pro/chat-tool/grouped.tsx?raw')
  },
  'pro-chat-tool-default': {
    controls: chatToolControls,
    source: () => import('@src/demos/heroui-pro/chat-tool/default.tsx?raw')
  },
  'pro-chart-tooltip-default': {
    controls: chartTooltipControls,
    source: () => import('@src/demos/heroui-pro/chart-tooltip/default.tsx?raw')
  },
  'pro-chart-tooltip-auto-content': {
    controls: chartTooltipContentControls,
    source: () =>
      import('@src/demos/heroui-pro/chart-tooltip/auto-content.tsx?raw')
  },
  'pro-chart-tooltip-custom-formatters': {
    controls: chartTooltipContentControls,
    source: () =>
      import('@src/demos/heroui-pro/chart-tooltip/custom-formatters.tsx?raw')
  },
  'pro-chart-tooltip-line-indicator': {
    controls: chartTooltipControls,
    source: () =>
      import('@src/demos/heroui-pro/chart-tooltip/line-indicator.tsx?raw')
  },
  'pro-chart-tooltip-no-header': {
    controls: chartTooltipControls,
    source: () =>
      import('@src/demos/heroui-pro/chart-tooltip/no-header.tsx?raw')
  },
  'pro-chart-tooltip-chart-colors': {
    controls: chartTooltipControls,
    source: () =>
      import('@src/demos/heroui-pro/chart-tooltip/chart-colors.tsx?raw')
  },
  'pro-chart-tooltip-inactive': {
    controls: chartTooltipControls,
    source: () => import('@src/demos/heroui-pro/chart-tooltip/inactive.tsx?raw')
  },
  'pro-reasoning-custom-loader': {
    controls: reasoningControls,
    source: () =>
      import('@src/demos/heroui-pro/reasoning/custom-loader.tsx?raw')
  },
  'pro-reasoning-status': {
    controls: reasoningControls,
    source: () => import('@src/demos/heroui-pro/reasoning/status.tsx?raw')
  },
  'pro-reasoning-with-ai-sdk': {
    controls: reasoningControls,
    source: () => import('@src/demos/heroui-pro/reasoning/with-ai-sdk.tsx?raw')
  },
  'pro-reasoning-default': {
    controls: reasoningControls,
    source: () => import('@src/demos/heroui-pro/reasoning/default.tsx?raw')
  },
  'pro-chat-list-view-compact': {
    controls: compactChatListViewControls,
    source: () => import('@src/demos/heroui-pro/chat-list-view/compact.tsx?raw')
  },
  'pro-chat-list-view-default': {
    controls: chatListViewControls,
    source: () => import('@src/demos/heroui-pro/chat-list-view/default.tsx?raw')
  },
  'pro-code-block-default': {
    controls: codeBlockControls,
    source: () => import('@src/demos/heroui-pro/code-block/default.tsx?raw')
  },
  'pro-carousel-api-access': {
    controls: carouselControls,
    source: () => import('@src/demos/heroui-pro/carousel/api-access.tsx?raw')
  },
  'pro-carousel-multiple-slides': {
    controls: carouselControls,
    source: () =>
      import('@src/demos/heroui-pro/carousel/multiple-slides.tsx?raw')
  },
  'pro-carousel-modal-type': {
    controls: carouselModalControls,
    source: () => import('@src/demos/heroui-pro/carousel/modal-type.tsx?raw')
  },
  'pro-carousel-autoplay-demo': {
    controls: carouselControls,
    source: () => import('@src/demos/heroui-pro/carousel/autoplay-demo.tsx?raw')
  },
  'pro-carousel-loop': {
    controls: carouselControls,
    source: () => import('@src/demos/heroui-pro/carousel/loop.tsx?raw')
  },
  'pro-carousel-default': {
    controls: carouselControls,
    source: () => import('@src/demos/heroui-pro/carousel/default.tsx?raw')
  },
  'pro-resizable-nested': {
    controls: resizableControls,
    source: () => import('@src/demos/heroui-pro/resizable/nested.tsx?raw')
  },
  'pro-resizable-types': {
    controls: resizableControls,
    source: () => import('@src/demos/heroui-pro/resizable/types.tsx?raw')
  },
  'pro-resizable-variants': {
    controls: resizableControls,
    source: () => import('@src/demos/heroui-pro/resizable/variants.tsx?raw')
  },
  'pro-resizable-vertical': {
    controls: resizableVerticalControls,
    source: () => import('@src/demos/heroui-pro/resizable/vertical.tsx?raw')
  },
  'pro-resizable-with-collapse': {
    controls: resizableControls,
    source: () =>
      import('@src/demos/heroui-pro/resizable/with-collapse.tsx?raw')
  },
  'pro-resizable-with-indicator': {
    controls: resizableControls,
    source: () =>
      import('@src/demos/heroui-pro/resizable/with-indicator.tsx?raw')
  },
  'pro-resizable-resizable-layout': {
    controls: resizableControls,
    source: () =>
      import('@src/demos/heroui-pro/resizable/resizable-layout.tsx?raw')
  },
  'pro-resizable-default': {
    controls: resizableControls,
    source: () => import('@src/demos/heroui-pro/resizable/default.tsx?raw')
  },
  'pro-list-view-secondary': {
    controls: listViewSecondaryControls,
    source: () => import('@src/demos/heroui-pro/list-view/secondary.tsx?raw')
  },
  'pro-list-view-disabled-items': {
    controls: listViewVariantControls,
    source: () =>
      import('@src/demos/heroui-pro/list-view/disabled-items.tsx?raw')
  },
  'pro-list-view-with-actions': {
    controls: listViewVariantControls,
    source: () => import('@src/demos/heroui-pro/list-view/with-actions.tsx?raw')
  },
  'pro-list-view-selection-modes': {
    controls: listViewVariantControls,
    source: () =>
      import('@src/demos/heroui-pro/list-view/selection-modes.tsx?raw')
  },
  'pro-list-view-default': {
    controls: listViewControls,
    source: () => import('@src/demos/heroui-pro/list-view/default.tsx?raw')
  },
  'pro-command-default': {
    controls: commandBackdropControls,
    source: () => import('@src/demos/heroui-pro/command/default.tsx?raw')
  },
  'pro-command-launcher': {
    controls: commandBackdropControls,
    source: () => import('@src/demos/heroui-pro/command/launcher.tsx?raw')
  },
  'pro-command-minimal': {
    controls: commandBackdropControls,
    source: () => import('@src/demos/heroui-pro/command/minimal.tsx?raw')
  },
  'pro-command-dev-toolbar': {
    controls: commandBackdropControls,
    source: () => import('@src/demos/heroui-pro/command/dev-toolbar.tsx?raw')
  },
  'pro-command-multiple-search-terms': {
    controls: commandBackdropControls,
    source: () =>
      import('@src/demos/heroui-pro/command/multiple-search-terms.tsx?raw')
  },
  'pro-command-sizes': {
    controls: commandBackdropControls,
    source: () => import('@src/demos/heroui-pro/command/sizes.tsx?raw')
  },
  'pro-command-clean': {
    controls: commandBackdropControls,
    source: () => import('@src/demos/heroui-pro/command/clean.tsx?raw')
  },
  'pro-command-split-view': {
    controls: commandBackdropControls,
    source: () => import('@src/demos/heroui-pro/command/split-view.tsx?raw')
  },
  'pro-command-backdrop-variants': {
    controls: commandDismissControls,
    source: () =>
      import('@src/demos/heroui-pro/command/backdrop-variants.tsx?raw')
  },
  'pro-chat-message-card': {
    controls: chatMessageCardControls,
    source: () => import('@src/demos/heroui-pro/chat-message/card.tsx?raw')
  },
  'pro-chat-message-loading': {
    controls: chatMessageControls,
    source: () => import('@src/demos/heroui-pro/chat-message/loading.tsx?raw')
  },
  'pro-chat-message-with-markdown': {
    controls: chatMessageControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-message/with-markdown.tsx?raw')
  },
  'pro-chat-message-default': {
    controls: chatMessageControls,
    source: () => import('@src/demos/heroui-pro/chat-message/default.tsx?raw')
  },
  'pro-chain-of-thought-default': {
    controls: chainOfThoughtControls,
    source: () =>
      import('@src/demos/heroui-pro/chain-of-thought/default.tsx?raw')
  },
  'pro-chain-of-thought-status': {
    controls: chainOfThoughtControls,
    source: () =>
      import('@src/demos/heroui-pro/chain-of-thought/status.tsx?raw')
  },
  'react-bento-default': {
    controls: bentoCardControls,
    source: () => import('@src/demos/react/bento/default.tsx?raw')
  },
  'react-card-gallery-default': {
    controls: galleryCardControls,
    source: () => import('@src/demos/react/card-gallery/default.tsx?raw')
  },
  'pro-sidebar-default': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/default.tsx?raw')
  },
  'pro-sidebar-agent-hub': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/agent-hub.tsx?raw')
  },
  'pro-sidebar-agent-workspace': {
    controls: sidebarProviderControls,
    source: () =>
      import('@src/demos/heroui-pro/sidebar/agent-workspace.tsx?raw')
  },
  'pro-sidebar-compact-with-user-menu': {
    controls: sidebarProviderControls,
    source: () =>
      import('@src/demos/heroui-pro/sidebar/compact-with-user-menu.tsx?raw')
  },
  'pro-sidebar-complex': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/complex.tsx?raw')
  },
  'pro-sidebar-pages': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/pages.tsx?raw')
  },
  'pro-sidebar-with-groups': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/with-groups.tsx?raw')
  },
  'pro-sidebar-collapsible-groups': {
    controls: sidebarProviderControls,
    source: () =>
      import('@src/demos/heroui-pro/sidebar/collapsible-groups.tsx?raw')
  },
  'pro-sidebar-collapsible': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/collapsible.tsx?raw')
  },
  'pro-sidebar-floating-variant': {
    controls: sidebarProviderControls,
    source: () =>
      import('@src/demos/heroui-pro/sidebar/floating-variant.tsx?raw')
  },
  'pro-sidebar-inset-variant': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/inset-variant.tsx?raw')
  },
  'pro-sidebar-icon-only': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/icon-only.tsx?raw')
  },
  'pro-sidebar-meeting-notes': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/meeting-notes.tsx?raw')
  },
  'pro-sidebar-reduced-motion': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/reduced-motion.tsx?raw')
  },
  'pro-sidebar-right-side': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/right-side.tsx?raw')
  },
  'pro-sidebar-with-avatar': {
    controls: sidebarProviderControls,
    source: () => import('@src/demos/heroui-pro/sidebar/with-avatar.tsx?raw')
  },
  'pro-data-grid-default': {
    controls: dataGridSelectionControls,
    source: () => import('@src/demos/heroui-pro/data-grid/default.tsx?raw')
  },
  'pro-data-grid-async-loading': {
    controls: dataGridControls,
    source: () =>
      import('@src/demos/heroui-pro/data-grid/async-loading.tsx?raw')
  },
  'pro-data-grid-empty-state-demo': {
    controls: dataGridControls,
    source: () =>
      import('@src/demos/heroui-pro/data-grid/empty-state-demo.tsx?raw')
  },
  'pro-data-grid-with-footer': {
    controls: dataGridControls,
    source: () => import('@src/demos/heroui-pro/data-grid/with-footer.tsx?raw')
  },
  'pro-data-grid-bulk-actions': {
    controls: dataGridSelectionControls,
    source: () => import('@src/demos/heroui-pro/data-grid/bulk-actions.tsx?raw')
  },
  'pro-data-grid-editable-cells': {
    controls: dataGridControls,
    source: () =>
      import('@src/demos/heroui-pro/data-grid/editable-cells.tsx?raw')
  },
  'pro-data-grid-expandable-rows': {
    controls: dataGridControls,
    source: () =>
      import('@src/demos/heroui-pro/data-grid/expandable-rows.tsx?raw')
  },
  'pro-data-grid-users': {
    controls: dataGridControls,
    source: () => import('@src/demos/heroui-pro/data-grid/users.tsx?raw')
  },
  'pro-data-grid-drag-and-drop': {
    controls: dataGridControls,
    source: () =>
      import('@src/demos/heroui-pro/data-grid/drag-and-drop.tsx?raw')
  },
  'pro-data-grid-pinned-columns': {
    controls: dataGridSelectionControls,
    source: () =>
      import('@src/demos/heroui-pro/data-grid/pinned-columns.tsx?raw')
  },
  'pro-data-grid-servers': {
    controls: dataGridSelectionControls,
    source: () => import('@src/demos/heroui-pro/data-grid/servers.tsx?raw')
  },
  'pro-data-grid-team-members': {
    controls: dataGridSelectionControls,
    source: () => import('@src/demos/heroui-pro/data-grid/team-members.tsx?raw')
  },
  'pro-data-grid-virtualized': {
    controls: dataGridSelectionControls,
    source: () => import('@src/demos/heroui-pro/data-grid/virtualized.tsx?raw')
  },
  'pro-data-grid-sticky-header': {
    controls: dataGridStickyControls,
    source: () =>
      import('@src/demos/heroui-pro/data-grid/sticky-header.tsx?raw')
  },
  'pro-map-default': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/default.tsx?raw')
  },
  'pro-map-live-visitors': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/live-visitors.tsx?raw')
  },
  'pro-map-property-listings': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/property-listings.tsx?raw')
  },
  'pro-map-live-tracking': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/live-tracking.tsx?raw')
  },
  'pro-map-store-locator': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/store-locator.tsx?raw')
  },
  'pro-map-coverage-zones': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/coverage-zones.tsx?raw')
  },
  'pro-map-fleet-dispatch': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/fleet-dispatch.tsx?raw')
  },
  'pro-map-flight-paths': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/flight-paths.tsx?raw')
  },
  'pro-map-heatmap': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/heatmap.tsx?raw')
  },
  'pro-map-incident-monitor': {
    controls: mapControls,
    source: () => import('@src/demos/heroui-pro/map/incident-monitor.tsx?raw')
  },
  'pro-drop-zone-default': {
    controls: dropZoneInputControls,
    source: () => import('@src/demos/heroui-pro/drop-zone/default.tsx?raw')
  },
  'pro-drop-zone-custom-icon': {
    controls: dropZoneInputControls,
    source: () => import('@src/demos/heroui-pro/drop-zone/custom-icon.tsx?raw')
  },
  'pro-drop-zone-image-only': {
    controls: dropZoneInputControls,
    source: () => import('@src/demos/heroui-pro/drop-zone/image-only.tsx?raw')
  },
  'pro-drop-zone-disabled': {
    controls: dropZoneInputControls,
    source: () => import('@src/demos/heroui-pro/drop-zone/disabled.tsx?raw')
  },
  'pro-drop-zone-custom-triggers': {
    controls: dropZoneInputControls,
    source: () =>
      import('@src/demos/heroui-pro/drop-zone/custom-triggers.tsx?raw')
  },
  'pro-drop-zone-compact-file-list': {
    controls: dropZoneFileStatusControls,
    source: () =>
      import('@src/demos/heroui-pro/drop-zone/compact-file-list.tsx?raw')
  },
  'pro-drop-zone-max-size-limit': {
    controls: dropZoneInputControls,
    source: () =>
      import('@src/demos/heroui-pro/drop-zone/max-size-limit.tsx?raw')
  },
  'pro-drop-zone-multiple-files': {
    controls: dropZoneInputControls,
    source: () =>
      import('@src/demos/heroui-pro/drop-zone/multiple-files.tsx?raw')
  },
  'pro-drop-zone-with-file-list': {
    controls: dropZoneInputControls,
    source: () =>
      import('@src/demos/heroui-pro/drop-zone/with-file-list.tsx?raw')
  },
  'pro-pressable-feedback-default': {
    controls: rippleControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/default.tsx?raw')
  },
  'pro-pressable-feedback-comparison': {
    controls: rippleControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/comparison.tsx?raw')
  },
  'pro-pressable-feedback-standalone-ripple': {
    controls: rippleControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/standalone-ripple.tsx?raw')
  },
  'pro-pressable-feedback-with-ripple': {
    controls: rippleControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/with-ripple.tsx?raw')
  },
  'pro-pressable-feedback-pressable-cards': {
    controls: rippleControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/pressable-cards.tsx?raw')
  },
  'pro-pressable-feedback-standalone-highlight': {
    controls: highlightControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/standalone-highlight.tsx?raw')
  },
  'pro-pressable-feedback-disabled': {
    controls: feedbackInitiallyDisabledControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/disabled.tsx?raw')
  },
  'pro-pressable-feedback-with-highlight': {
    controls: highlightControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/with-highlight.tsx?raw')
  },
  'pro-pressable-feedback-hold-confirm-callback': {
    controls: holdFeedbackControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/hold-confirm-callback.tsx?raw')
  },
  'pro-pressable-feedback-progress-feedback-callback': {
    controls: progressFeedbackControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/progress-feedback-callback.tsx?raw')
  },
  'pro-pressable-feedback-hold-confirm-durations': {
    controls: feedbackDisabledControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/hold-confirm-durations.tsx?raw')
  },
  'pro-pressable-feedback-progress-feedback-durations': {
    controls: feedbackDisabledControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/progress-feedback-durations.tsx?raw')
  },
  'pro-pressable-feedback-hold-confirm-sweep': {
    controls: feedbackDisabledControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/hold-confirm-sweep.tsx?raw')
  },
  'pro-pressable-feedback-progress-feedback-sweep': {
    controls: feedbackDisabledControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/progress-feedback-sweep.tsx?raw')
  },
  'pro-pressable-feedback-progress-feedback-no-reset': {
    controls: progressFeedbackControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/progress-feedback-no-reset.tsx?raw')
  },
  'pro-pressable-feedback-with-hold-confirm': {
    controls: feedbackDisabledControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/with-hold-confirm.tsx?raw')
  },
  'pro-pressable-feedback-with-progress-feedback': {
    controls: feedbackDisabledControls,
    source: () =>
      import('@src/demos/heroui-pro/pressable-feedback/with-progress-feedback.tsx?raw')
  },
  'pro-inline-select-custom-indicator': {
    controls: inlineSelectControls,
    source: () =>
      import('@src/demos/heroui-pro/inline-select/custom-indicator.tsx?raw')
  },
  'pro-inline-select-multi-select': {
    controls: inlineSelectControls,
    source: () =>
      import('@src/demos/heroui-pro/inline-select/multi-select.tsx?raw')
  },
  'pro-inline-select-placements': {
    controls: inlineSelectControls,
    source: () =>
      import('@src/demos/heroui-pro/inline-select/placements.tsx?raw')
  },
  'pro-inline-select-team-switcher': {
    controls: inlineSelectControls,
    source: () =>
      import('@src/demos/heroui-pro/inline-select/team-switcher.tsx?raw')
  },
  'pro-inline-select-default': {
    controls: inlineSelectControls,
    source: () => import('@src/demos/heroui-pro/inline-select/default.tsx?raw')
  },
  'pro-chat-message-actions-minimal': {
    controls: chatMessageCopyControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-message-actions/minimal.tsx?raw')
  },
  'pro-chat-message-actions-custom-icons': {
    controls: chatMessageCopyControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-message-actions/custom-icons.tsx?raw')
  },
  'pro-chat-message-actions-default': {
    controls: chatMessageCopyControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-message-actions/default.tsx?raw')
  },
  'pro-agenda-default': {
    controls: agendaViewSelectorControls,
    source: () => import('@src/demos/heroui-pro/agenda/default.tsx?raw')
  },
  'pro-kpi-group-vertical': {
    controls: kpiGroupVerticalControls,
    source: () => import('@src/demos/heroui-pro/kpi-group/vertical.tsx?raw')
  },
  'pro-kpi-group-with-from-suffix': {
    controls: kpiGroupControls,
    source: () =>
      import('@src/demos/heroui-pro/kpi-group/with-from-suffix.tsx?raw')
  },
  'pro-kpi-group-horizontal': {
    controls: kpiGroupControls,
    source: () => import('@src/demos/heroui-pro/kpi-group/horizontal.tsx?raw')
  },
  'pro-markdown-streaming': {
    controls: markdownControls,
    source: () => import('@src/demos/heroui-pro/markdown/streaming.tsx?raw')
  },
  'pro-markdown-default': {
    controls: markdownControls,
    source: () => import('@src/demos/heroui-pro/markdown/default.tsx?raw')
  },
  'pro-markdown-with-streamdown': {
    controls: streamdownControls,
    source: () =>
      import('@src/demos/heroui-pro/markdown/with-streamdown.tsx?raw')
  },
  'react-notebook-default': {
    controls: notebookTabControls,
    source: () => import('@src/demos/react/notebook/default.tsx?raw')
  },
  'react-notebook-custom-controls': {
    controls: notebookTabControls,
    source: () => import('@src/demos/react/notebook/custom-controls.tsx?raw')
  },
  'toast-default': {
    controls: toastControls,
    source: () => import('@src/demos/heroui/toast/default.tsx?raw')
  },
  'react-sidebar-group-default': {
    controls: sidebarGroupControls,
    source: () => import('@src/demos/react/sidebar-group/default.tsx?raw')
  },
  'button-variants': {
    controls: buttonComparisonControls,
    source: () => import('@src/demos/heroui/button/variants.tsx?raw')
  },
  'button-sizes': {
    controls: buttonComparisonControls,
    source: () => import('@src/demos/heroui/button/sizes.tsx?raw')
  },
  'button-with-icons': {
    controls: buttonComparisonControls,
    source: () => import('@src/demos/heroui/button/with-icons.tsx?raw')
  },
  'button-icon-only': {
    controls: buttonComparisonControls,
    source: () => import('@src/demos/heroui/button/icon-only.tsx?raw')
  },
  'button-disabled': {
    controls: disabledButtonControls,
    source: () => import('@src/demos/heroui/button/disabled.tsx?raw')
  },
  'button-full-width': {
    controls: fullWidthButtonControls,
    source: () => import('@src/demos/heroui/button/full-width.tsx?raw')
  },
  'button-loading': {
    controls: pendingButtonControls,
    source: () => import('@src/demos/heroui/button/loading.tsx?raw')
  },
  'button-loading-state': {
    controls: pendingButtonControls,
    source: () => import('@src/demos/heroui/button/loading-state.tsx?raw')
  },
  'button-social': {
    controls: fullWidthButtonControls,
    source: () => import('@src/demos/heroui/button/social.tsx?raw')
  },
  'button-ripple-effect': {
    controls: fullWidthButtonControls,
    source: () => import('@src/demos/heroui/button/ripple-effect.tsx?raw')
  },
  'button-render-function': {
    controls: buttonComparisonControls,
    source: () => import('@src/demos/heroui/button/render-function.tsx?raw')
  },
  'button-custom-styles': {
    controls: buttonComparisonControls,
    source: () => import('@src/demos/heroui/button/custom-styles.tsx?raw')
  },
  'button-custom-variants': {
    controls: buttonComparisonControls,
    source: () => import('@src/demos/heroui/button/custom-variants.tsx?raw')
  },
  'button-group-sizes': {
    controls: buttonGroupExtraControls,
    source: () => import('@src/demos/heroui/button-group/sizes.tsx?raw')
  },
  'button-group-with-icons': {
    controls: buttonGroupExtraControls,
    source: () => import('@src/demos/heroui/button-group/with-icons.tsx?raw')
  },
  'button-group-without-separator': {
    controls: buttonGroupExtraControls,
    source: () =>
      import('@src/demos/heroui/button-group/without-separator.tsx?raw')
  },
  'button-group-custom-styles': {
    controls: buttonGroupExtraControls,
    source: () => import('@src/demos/heroui/button-group/custom-styles.tsx?raw')
  },
  'button-group-variants': {
    controls: buttonGroupExtraControls,
    source: () => import('@src/demos/heroui/button-group/variants.tsx?raw')
  },
  'button-group-orientation': {
    controls: orientationComparisonControls,
    source: () => import('@src/demos/heroui/button-group/orientation.tsx?raw')
  },
  'button-group-disabled': {
    controls: disabledGroupControls,
    source: () => import('@src/demos/heroui/button-group/disabled.tsx?raw')
  },
  'button-group-full-width': {
    controls: fullWidthGroupControls,
    source: () => import('@src/demos/heroui/button-group/full-width.tsx?raw')
  },
  'avatar-sizes': {
    controls: avatarSizeComparisonControls,
    source: () => import('@src/demos/heroui/avatar/sizes.tsx?raw')
  },
  'avatar-colors': {
    controls: avatarColorComparisonControls,
    source: () => import('@src/demos/heroui/avatar/colors.tsx?raw')
  },
  'avatar-variants': {
    controls: avatarVariantComparisonControls,
    source: () => import('@src/demos/heroui/avatar/variants.tsx?raw')
  },
  'avatar-fallback': {
    controls: avatarExtraControls,
    source: () => import('@src/demos/heroui/avatar/fallback.tsx?raw')
  },
  'avatar-custom-image-component': {
    controls: avatarExtraControls,
    source: () =>
      import('@src/demos/heroui/avatar/custom-image-component.tsx?raw')
  },
  'avatar-custom-styles': {
    controls: avatarExtraControls,
    source: () => import('@src/demos/heroui/avatar/custom-styles.tsx?raw')
  },
  'avatar-group-max': {
    controls: avatarGroupMaxControls,
    source: () => import('@src/demos/heroui/avatar-group/max.tsx?raw')
  },
  'avatar-group-count': {
    controls: avatarGroupSizeFixedControls,
    source: () => import('@src/demos/heroui/avatar-group/count.tsx?raw')
  },
  'avatar-group-grid': {
    controls: avatarGroupGridControls,
    source: () => import('@src/demos/heroui/avatar-group/grid.tsx?raw')
  },
  'avatar-group-custom-styles': {
    controls: avatarGroupSizeFixedControls,
    source: () => import('@src/demos/heroui/avatar-group/custom-styles.tsx?raw')
  },
  'avatar-group-sizes': {
    controls: avatarGroupSizeFixedControls,
    source: () => import('@src/demos/heroui/avatar-group/sizes.tsx?raw')
  },
  'avatar-group-overlap': {
    controls: avatarGroupOverlapControls,
    source: () => import('@src/demos/heroui/avatar-group/overlap.tsx?raw')
  },
  'chip-statuses': {
    controls: chipSizeControls,
    source: () => import('@src/demos/heroui/chip/statuses.tsx?raw')
  },
  'chip-variants': {
    controls: chipComparisonControls,
    source: () => import('@src/demos/heroui/chip/variants.tsx?raw')
  },
  'alert-custom-styles': {
    controls: styledAlertControls,
    source: () => import('@src/demos/heroui/alert/custom-styles.tsx?raw')
  },
  'breadcrumbs-level-2': {
    controls: breadcrumbsControls,
    source: () => import('@src/demos/heroui/breadcrumbs/level-2.tsx?raw')
  },
  'breadcrumbs-level-3': {
    controls: breadcrumbsControls,
    source: () => import('@src/demos/heroui/breadcrumbs/level-3.tsx?raw')
  },
  'breadcrumbs-custom-styles': {
    controls: breadcrumbsControls,
    source: () => import('@src/demos/heroui/breadcrumbs/custom-styles.tsx?raw')
  },
  'breadcrumbs-custom-separator': {
    controls: breadcrumbSeparatorControls,
    source: () =>
      import('@src/demos/heroui/breadcrumbs/custom-separator.tsx?raw')
  },
  'breadcrumbs-disabled': {
    controls: breadcrumbDisabledControls,
    source: () => import('@src/demos/heroui/breadcrumbs/disabled.tsx?raw')
  },
  'breadcrumbs-render-function': {
    controls: breadcrumbsControls,
    source: () =>
      import('@src/demos/heroui/breadcrumbs/render-function.tsx?raw')
  },
  'description-custom-styles': {
    controls: textContentControls(
      'Lowercase letters and hyphens only. Used in app.heroui.com/acme'
    ),
    source: () => import('@src/demos/heroui/description/custom-styles.tsx?raw')
  },
  'error-message-custom-styles': {
    controls: textContentControls('Choose at least one topic'),
    source: () =>
      import('@src/demos/heroui/error-message/custom-styles.tsx?raw')
  },
  'field-error-custom-styles': {
    controls: textContentControls('Handle must be at least 3 characters'),
    source: () => import('@src/demos/heroui/field-error/custom-styles.tsx?raw')
  },
  'label-custom-styles': {
    controls: labelExtraControls,
    source: () => import('@src/demos/heroui/label/custom-styles.tsx?raw')
  },
  'link-icon-placement': {
    controls: linkControls,
    source: () => import('@src/demos/heroui/link/icon-placement.tsx?raw')
  },
  'link-custom-icon': {
    controls: linkControls,
    source: () => import('@src/demos/heroui/link/custom-icon.tsx?raw')
  },
  'link-custom-styles': {
    controls: linkControls,
    source: () => import('@src/demos/heroui/link/custom-styles.tsx?raw')
  },
  'link-underline-and-offset': {
    controls: linkControls,
    source: () => import('@src/demos/heroui/link/underline-and-offset.tsx?raw')
  },
  'link-render-function': {
    controls: linkControls,
    source: () => import('@src/demos/heroui/link/render-function.tsx?raw')
  },
  'close-button-interactive': {
    controls: closeButtonExtraControls,
    source: () => import('@src/demos/heroui/close-button/interactive.tsx?raw')
  },
  'close-button-with-custom-icon': {
    controls: closeButtonExtraControls,
    source: () =>
      import('@src/demos/heroui/close-button/with-custom-icon.tsx?raw')
  },
  'close-button-custom-styles': {
    controls: closeButtonExtraControls,
    source: () => import('@src/demos/heroui/close-button/custom-styles.tsx?raw')
  },
  'surface-variants': {
    controls: surfaceComparisonControls,
    source: () => import('@src/demos/heroui/surface/variants.tsx?raw')
  },
  'surface-with-form-components': {
    controls: surfaceExtraControls,
    source: () =>
      import('@src/demos/heroui/surface/with-form-components.tsx?raw')
  },
  'surface-custom-styles': {
    controls: surfaceExtraControls,
    source: () => import('@src/demos/heroui/surface/custom-styles.tsx?raw')
  },
  'card-variants': {
    controls: cardComparisonControls,
    source: () => import('@src/demos/heroui/card/variants.tsx?raw')
  },
  'card-horizontal': {
    controls: cardExtraControls,
    source: () => import('@src/demos/heroui/card/horizontal.tsx?raw')
  },
  'card-with-avatar': {
    controls: cardExtraControls,
    source: () => import('@src/demos/heroui/card/with-avatar.tsx?raw')
  },
  'card-with-form': {
    controls: cardExtraControls,
    source: () => import('@src/demos/heroui/card/with-form.tsx?raw')
  },
  'card-custom-styles': {
    controls: cardExtraControls,
    source: () => import('@src/demos/heroui/card/custom-styles.tsx?raw')
  },
  'card-with-images': {
    controls: cardComparisonControls,
    source: () => import('@src/demos/heroui/card/with-images.tsx?raw')
  },
  'separator-variants': {
    controls: separatorComparisonControls,
    source: () => import('@src/demos/heroui/separator/variants.tsx?raw')
  },
  'separator-vertical': {
    controls: separatorExtraControls,
    source: () => import('@src/demos/heroui/separator/vertical.tsx?raw')
  },
  'separator-with-content': {
    controls: separatorExtraControls,
    source: () => import('@src/demos/heroui/separator/with-content.tsx?raw')
  },
  'separator-with-surface': {
    controls: separatorComparisonControls,
    source: () => import('@src/demos/heroui/separator/with-surface.tsx?raw')
  },
  'separator-custom-styles': {
    controls: separatorExtraControls,
    source: () => import('@src/demos/heroui/separator/custom-styles.tsx?raw')
  },
  'separator-render-function': {
    controls: separatorExtraControls,
    source: () => import('@src/demos/heroui/separator/render-function.tsx?raw')
  },
  'chip-with-icon': {
    controls: chipControls,
    source: () => import('@src/demos/heroui/chip/with-icon.tsx?raw')
  },
  'chip-custom-styles': {
    controls: chipSizeControls,
    source: () => import('@src/demos/heroui/chip/custom-styles.tsx?raw')
  },
  'badge-colors': {
    controls: badgeExtraControls,
    source: () => import('@src/demos/heroui/badge/colors.tsx?raw')
  },
  'badge-sizes': {
    controls: badgeVariantControl,
    source: () => import('@src/demos/heroui/badge/sizes.tsx?raw')
  },
  'badge-placements': {
    controls: badgeExtraControls,
    source: () => import('@src/demos/heroui/badge/placements.tsx?raw')
  },
  'badge-variants': {
    controls: badgeSizeControl,
    source: () => import('@src/demos/heroui/badge/variants.tsx?raw')
  },
  'badge-dot': {
    controls: badgeExtraControls,
    source: () => import('@src/demos/heroui/badge/dot.tsx?raw')
  },
  'badge-with-content': {
    controls: badgeExtraControls,
    source: () => import('@src/demos/heroui/badge/with-content.tsx?raw')
  },
  'badge-custom-styles': {
    controls: badgeSizeControl,
    source: () => import('@src/demos/heroui/badge/custom-styles.tsx?raw')
  },
  'kbd-custom-styles': {
    controls: kbdControls,
    source: () => import('@src/demos/heroui/kbd/custom-styles.tsx?raw')
  },
  'kbd-instructional-text': {
    controls: kbdControls,
    source: () => import('@src/demos/heroui/kbd/instructional.tsx?raw')
  },
  'kbd-special-keys': {
    controls: kbdControls,
    source: () => import('@src/demos/heroui/kbd/special.tsx?raw')
  },
  'kbd-navigation-keys': {
    controls: kbdControls,
    source: () => import('@src/demos/heroui/kbd/navigation.tsx?raw')
  },
  'kbd-inline-usage': {
    controls: kbdControls,
    source: () => import('@src/demos/heroui/kbd/inline.tsx?raw')
  },
  'kbd-variants': {
    controls: kbdComparisonControls,
    source: () => import('@src/demos/heroui/kbd/variants.tsx?raw')
  },
  'pro-cell-switch-controlled': {
    controls: cellSwitchExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-switch/controlled.tsx?raw')
  },
  'pro-cell-switch-disabled': {
    controls: cellSwitchExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-switch/disabled.tsx?raw')
  },
  'pro-cell-switch-feature-announcement': {
    controls: cellSwitchExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-switch/feature-announcement.tsx?raw')
  },
  'pro-cell-switch-secondary-group': {
    controls: cellSwitchSecondaryControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-switch/secondary-group.tsx?raw')
  },
  'pro-cell-switch-variants': {
    controls: cellSwitchComparisonControls,
    source: () => import('@src/demos/heroui-pro/cell-switch/variants.tsx?raw')
  },
  'pro-cell-switch-default': {
    controls: cellSwitchExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-switch/default.tsx?raw')
  },
  'pro-cell-slider-controlled': {
    controls: cellSliderExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-slider/controlled.tsx?raw')
  },
  'pro-cell-slider-integer-step': {
    controls: cellSliderExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-slider/integer-step.tsx?raw')
  },
  'pro-cell-slider-disabled': {
    controls: cellSliderExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-slider/disabled.tsx?raw')
  },
  'pro-cell-slider-variants': {
    controls: cellSliderComparisonControls,
    source: () => import('@src/demos/heroui-pro/cell-slider/variants.tsx?raw')
  },
  'pro-cell-slider-secondary-group': {
    controls: cellSliderSecondaryControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-slider/secondary-group.tsx?raw')
  },
  'pro-cell-slider-default': {
    controls: cellSliderExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-slider/default.tsx?raw')
  },
  'pro-cell-select-controlled': {
    controls: cellSelectExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-select/controlled.tsx?raw')
  },
  'pro-cell-select-custom-value': {
    controls: cellSelectExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-select/custom-value.tsx?raw')
  },
  'pro-cell-select-disabled': {
    controls: cellSelectExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-select/disabled.tsx?raw')
  },
  'pro-cell-select-font-family': {
    controls: cellSelectExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-select/font-family.tsx?raw')
  },
  'pro-cell-select-variants': {
    controls: cellSelectComparisonControls,
    source: () => import('@src/demos/heroui-pro/cell-select/variants.tsx?raw')
  },
  'pro-cell-select-default': {
    controls: cellSelectExtraControls,
    source: () => import('@src/demos/heroui-pro/cell-select/default.tsx?raw')
  },
  'pro-cell-color-picker-controlled': {
    controls: cellColorPickerExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-color-picker/controlled.tsx?raw')
  },
  'pro-cell-color-picker-with-presets': {
    controls: cellColorPickerExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-color-picker/with-presets.tsx?raw')
  },
  'pro-cell-color-picker-disabled': {
    controls: cellColorPickerExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-color-picker/disabled.tsx?raw')
  },
  'pro-cell-color-picker-variants': {
    controls: cellColorPickerComparisonControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-color-picker/variants.tsx?raw')
  },
  'pro-cell-color-picker-default': {
    controls: cellColorPickerExtraControls,
    source: () =>
      import('@src/demos/heroui-pro/cell-color-picker/default.tsx?raw')
  },
  'pro-kpi-with-footer': {
    controls: trendChipControls,
    source: () => import('@src/demos/heroui-pro/kpi/with-footer.tsx?raw')
  },
  'pro-kpi-with-actions': {
    controls: trendChipControls,
    source: () => import('@src/demos/heroui-pro/kpi/with-actions.tsx?raw')
  },
  'pro-kpi-with-chart-bottom': {
    controls: trendChipControls,
    source: () => import('@src/demos/heroui-pro/kpi/with-chart-bottom.tsx?raw')
  },
  'pro-kpi-with-icon': {
    controls: trendChipControls,
    source: () => import('@src/demos/heroui-pro/kpi/with-icon.tsx?raw')
  },
  'pro-kpi-default': {
    controls: trendChipControls,
    source: () => import('@src/demos/heroui-pro/kpi/default.tsx?raw')
  },
  'pro-kpi-with-progress': {
    controls: kpiProgressControls,
    source: () => import('@src/demos/heroui-pro/kpi/with-progress.tsx?raw')
  },
  'pro-kpi-with-chart-inline': {
    controls: trendChipControls,
    source: () => import('@src/demos/heroui-pro/kpi/with-chart-inline.tsx?raw')
  },
  'pro-kpi-with-chart-tooltip': {
    controls: trendChipControls,
    source: () => import('@src/demos/heroui-pro/kpi/with-chart-tooltip.tsx?raw')
  },
  'pro-kpi-with-chart-connect-nulls': {
    controls: trendChipControls,
    source: () =>
      import('@src/demos/heroui-pro/kpi/with-chart-connect-nulls.tsx?raw')
  },
  'pro-segment-disabled-item': {
    controls: segmentExampleControls,
    source: () => import('@src/demos/heroui-pro/segment/disabled-item.tsx?raw')
  },
  'pro-segment-controlled': {
    controls: segmentExampleControls,
    source: () => import('@src/demos/heroui-pro/segment/controlled.tsx?raw')
  },
  'pro-segment-with-icons': {
    controls: segmentExampleControls,
    source: () => import('@src/demos/heroui-pro/segment/with-icons.tsx?raw')
  },
  'pro-segment-ghost': {
    controls: segmentExampleControls,
    source: () => import('@src/demos/heroui-pro/segment/ghost.tsx?raw')
  },
  'pro-segment-with-separators': {
    controls: segmentExampleControls,
    source: () =>
      import('@src/demos/heroui-pro/segment/with-separators.tsx?raw')
  },
  'pro-segment-icon-expand': {
    controls: segmentExampleControls,
    source: () => import('@src/demos/heroui-pro/segment/icon-expand.tsx?raw')
  },
  'pro-segment-two-items': {
    controls: segmentExampleControls,
    source: () => import('@src/demos/heroui-pro/segment/two-items.tsx?raw')
  },
  'pro-segment-disabled': {
    controls: segmentDisabledControls,
    source: () => import('@src/demos/heroui-pro/segment/disabled.tsx?raw')
  },
  'pro-segment-sizes': {
    controls: segmentExampleControls,
    source: () => import('@src/demos/heroui-pro/segment/sizes.tsx?raw')
  },
  'pro-segment-default': {
    controls: segmentExtraControls,
    source: () => import('@src/demos/heroui-pro/segment/default.tsx?raw')
  },
  'pro-widget-with-line-chart': {
    controls: textContentControls('Traffic Sources'),
    source: () => import('@src/demos/heroui-pro/widget/with-line-chart.tsx?raw')
  },
  'pro-widget-with-table': {
    controls: textContentControls('Team Members'),
    source: () => import('@src/demos/heroui-pro/widget/with-table.tsx?raw')
  },
  'pro-widget-with-kpis': {
    controls: textContentControls('Key Metrics'),
    source: () => import('@src/demos/heroui-pro/widget/with-kpis.tsx?raw')
  },
  'pro-widget-dashboard-grid': {
    controls: textContentControls('Overview'),
    source: () => import('@src/demos/heroui-pro/widget/dashboard-grid.tsx?raw')
  },
  'pro-widget-with-bar-chart': {
    controls: textContentControls('Requests Over Time'),
    source: () => import('@src/demos/heroui-pro/widget/with-bar-chart.tsx?raw')
  },
  'pro-widget-with-pie-chart': {
    controls: textContentControls('Browser Usage'),
    source: () => import('@src/demos/heroui-pro/widget/with-pie-chart.tsx?raw')
  },
  'pro-widget-usage-summary': {
    controls: widgetUsageControls,
    source: () => import('@src/demos/heroui-pro/widget/usage-summary.tsx?raw')
  },
  'pro-widget-default': {
    controls: textContentControls('Tokens Over Time'),
    source: () => import('@src/demos/heroui-pro/widget/default.tsx?raw')
  },
  'pro-text-shimmer-default': {
    controls: textShimmerControls,
    source: () => import('@src/demos/heroui-pro/text-shimmer/default.tsx?raw')
  },
  'pro-loader-sizes': {
    controls: loaderSizeComparisonControls,
    source: () => import('@src/demos/heroui-pro/loader/sizes.tsx?raw')
  },
  'pro-loader-with-label': {
    controls: loaderWithLabelControls,
    source: () => import('@src/demos/heroui-pro/loader/with-label.tsx?raw')
  },
  'pro-loader-composition': {
    controls: loaderCompositionControls,
    source: () => import('@src/demos/heroui-pro/loader/composition.tsx?raw')
  },
  'pro-loader-default': {
    controls: loaderControls,
    source: () => import('@src/demos/heroui-pro/loader/default.tsx?raw')
  },
  'pro-rating-read-only-fractional': {
    controls: ratingControls,
    source: () =>
      import('@src/demos/heroui-pro/rating/read-only-fractional.tsx?raw')
  },
  'pro-rating-custom-icon-per-item': {
    controls: ratingControls,
    source: () =>
      import('@src/demos/heroui-pro/rating/custom-icon-per-item.tsx?raw')
  },
  'pro-rating-controlled': {
    controls: ratingControls,
    source: () => import('@src/demos/heroui-pro/rating/controlled.tsx?raw')
  },
  'pro-rating-custom-color': {
    controls: ratingControls,
    source: () => import('@src/demos/heroui-pro/rating/custom-color.tsx?raw')
  },
  'pro-rating-render-function': {
    controls: ratingControls,
    source: () => import('@src/demos/heroui-pro/rating/render-function.tsx?raw')
  },
  'pro-rating-product-review': {
    controls: ratingSmallControls,
    source: () => import('@src/demos/heroui-pro/rating/product-review.tsx?raw')
  },
  'pro-rating-disabled': {
    controls: ratingControls,
    source: () => import('@src/demos/heroui-pro/rating/disabled.tsx?raw')
  },
  'pro-rating-sizes': {
    controls: ratingSizeComparisonControls,
    source: () => import('@src/demos/heroui-pro/rating/sizes.tsx?raw')
  },
  'pro-rating-with-label': {
    controls: ratingControls,
    source: () => import('@src/demos/heroui-pro/rating/with-label.tsx?raw')
  },
  'pro-rating-read-only': {
    controls: ratingControls,
    source: () => import('@src/demos/heroui-pro/rating/read-only.tsx?raw')
  },
  'pro-rating-custom-icon-heart': {
    controls: ratingControls,
    source: () =>
      import('@src/demos/heroui-pro/rating/custom-icon-heart.tsx?raw')
  },
  'pro-rating-default': {
    controls: ratingControls,
    source: () => import('@src/demos/heroui-pro/rating/default.tsx?raw')
  },
  'pro-native-select-with-groups': {
    controls: nativeSelectControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/with-groups.tsx?raw')
  },
  'pro-native-select-custom-indicator': {
    controls: nativeSelectWideControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/custom-indicator.tsx?raw')
  },
  'pro-native-select-full-width': {
    controls: nativeSelectWideControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/full-width.tsx?raw')
  },
  'pro-native-select-controlled': {
    controls: nativeSelectWideControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/controlled.tsx?raw')
  },
  'pro-native-select-disabled-select': {
    controls: nativeSelectWideControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/disabled-select.tsx?raw')
  },
  'pro-native-select-with-disabled-options': {
    controls: nativeSelectWideControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/with-disabled-options.tsx?raw')
  },
  'pro-native-select-with-description': {
    controls: nativeSelectWideControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/with-description.tsx?raw')
  },
  'pro-native-select-form-example': {
    controls: nativeSelectWideControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/form-example.tsx?raw')
  },
  'pro-native-select-variants': {
    controls: nativeSelectComparisonControls,
    source: () => import('@src/demos/heroui-pro/native-select/variants.tsx?raw')
  },
  'pro-native-select-with-label': {
    controls: nativeSelectWideControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/with-label.tsx?raw')
  },
  'pro-native-select-invalid-state': {
    controls: nativeSelectInvalidControls,
    source: () =>
      import('@src/demos/heroui-pro/native-select/invalid-state.tsx?raw')
  },
  'pro-native-select-default': {
    controls: nativeSelectControls,
    source: () => import('@src/demos/heroui-pro/native-select/default.tsx?raw')
  },
  'pro-number-value-compact': {
    controls: numberValueComparisonControls,
    source: () => import('@src/demos/heroui-pro/number-value/compact.tsx?raw')
  },
  'pro-number-value-tabular-nums': {
    controls: numberValueComparisonControls,
    source: () =>
      import('@src/demos/heroui-pro/number-value/tabular-nums.tsx?raw')
  },
  'pro-number-value-currency': {
    controls: numberValueComparisonControls,
    source: () => import('@src/demos/heroui-pro/number-value/currency.tsx?raw')
  },
  'pro-number-value-with-prefix-suffix': {
    controls: numberValueComparisonControls,
    source: () =>
      import('@src/demos/heroui-pro/number-value/with-prefix-suffix.tsx?raw')
  },
  'pro-number-value-percent': {
    controls: numberValueComparisonControls,
    source: () => import('@src/demos/heroui-pro/number-value/percent.tsx?raw')
  },
  'pro-number-value-sign-display': {
    controls: numberValueComparisonControls,
    source: () =>
      import('@src/demos/heroui-pro/number-value/sign-display.tsx?raw')
  },
  'pro-number-value-format-options': {
    controls: numberValueFormatOptionsControls,
    source: () =>
      import('@src/demos/heroui-pro/number-value/format-options.tsx?raw')
  },
  'pro-number-value-default': {
    controls: numberValueControls,
    source: () => import('@src/demos/heroui-pro/number-value/default.tsx?raw')
  },
  'pro-trend-chip-custom-indicator': {
    controls: trendChipControls,
    source: () =>
      import('@src/demos/heroui-pro/trend-chip/custom-indicator.tsx?raw')
  },
  'pro-trend-chip-tabular-nums': {
    controls: trendChipControls,
    source: () =>
      import('@src/demos/heroui-pro/trend-chip/tabular-nums.tsx?raw')
  },
  'pro-trend-chip-sizes': {
    controls: trendChipSizeComparisonControls,
    source: () => import('@src/demos/heroui-pro/trend-chip/sizes.tsx?raw')
  },
  'pro-trend-chip-variants': {
    controls: trendChipVariantComparisonControls,
    source: () => import('@src/demos/heroui-pro/trend-chip/variants.tsx?raw')
  },
  'pro-trend-chip-prefix-and-suffix': {
    controls: trendChipControls,
    source: () =>
      import('@src/demos/heroui-pro/trend-chip/prefix-and-suffix.tsx?raw')
  },
  'pro-trend-chip-default': {
    controls: trendChipControls,
    source: () => import('@src/demos/heroui-pro/trend-chip/default.tsx?raw')
  },
  'pro-empty-state-with-avatar': {
    controls: emptyStateControls,
    source: () =>
      import('@src/demos/heroui-pro/empty-state/with-avatar.tsx?raw')
  },
  'pro-empty-state-with-avatar-group': {
    controls: emptyStateControls,
    source: () =>
      import('@src/demos/heroui-pro/empty-state/with-avatar-group.tsx?raw')
  },
  'pro-empty-state-outline': {
    controls: emptyStateControls,
    source: () => import('@src/demos/heroui-pro/empty-state/outline.tsx?raw')
  },
  'pro-empty-state-minimal': {
    controls: emptyStateControls,
    source: () => import('@src/demos/heroui-pro/empty-state/minimal.tsx?raw')
  },
  'pro-empty-state-full-height': {
    controls: emptyStateControls,
    source: () =>
      import('@src/demos/heroui-pro/empty-state/full-height.tsx?raw')
  },
  'pro-empty-state-sizes': {
    controls: emptyStateComparisonControls,
    source: () => import('@src/demos/heroui-pro/empty-state/sizes.tsx?raw')
  },
  'pro-empty-state-with-background': {
    controls: emptyStateControls,
    source: () =>
      import('@src/demos/heroui-pro/empty-state/with-background.tsx?raw')
  },
  'pro-empty-state-default': {
    controls: emptyStateControls,
    source: () => import('@src/demos/heroui-pro/empty-state/default.tsx?raw')
  },
  'pro-model-selector-effort-levels': {
    controls: modelSelectorControls,
    source: () =>
      import('@src/demos/heroui-pro/model-selector/effort-levels.tsx?raw')
  },
  'pro-model-selector-controlled': {
    controls: modelSelectorControls,
    source: () =>
      import('@src/demos/heroui-pro/model-selector/controlled.tsx?raw')
  },
  'pro-model-selector-composition': {
    controls: modelSelectorControls,
    source: () =>
      import('@src/demos/heroui-pro/model-selector/composition.tsx?raw')
  },
  'pro-model-selector-default': {
    controls: modelSelectorControls,
    source: () => import('@src/demos/heroui-pro/model-selector/default.tsx?raw')
  },
  'pro-prompt-input-default': {
    controls: promptInputControls,
    source: () => import('@src/demos/heroui-pro/prompt-input/default.tsx?raw')
  },
  'pro-prompt-input-compact': {
    controls: promptInputVisualControls,
    source: () => import('@src/demos/heroui-pro/prompt-input/compact.tsx?raw')
  },
  'pro-prompt-input-queue': {
    controls: promptInputVisualControls,
    source: () => import('@src/demos/heroui-pro/prompt-input/queue.tsx?raw')
  },
  'pro-prompt-input-default-with-attachments': {
    controls: promptInputVisualControls,
    source: () =>
      import('@src/demos/heroui-pro/prompt-input/default-with-attachments.tsx?raw')
  },
  'pro-prompt-input-token-mentions': {
    controls: promptInputVisualControls,
    source: () =>
      import('@src/demos/heroui-pro/prompt-input/token-mentions.tsx?raw')
  },
  'pro-prompt-input-with-suggestions': {
    controls: promptInputVisualControls,
    source: () =>
      import('@src/demos/heroui-pro/prompt-input/with-suggestions.tsx?raw')
  },
  'pro-prompt-input-review-composer': {
    controls: promptInputVisualControls,
    source: () =>
      import('@src/demos/heroui-pro/prompt-input/review-composer.tsx?raw')
  },
  'pro-prompt-input-run-state': {
    controls: promptInputVisualControls,
    source: () => import('@src/demos/heroui-pro/prompt-input/run-state.tsx?raw')
  },
  'pro-prompt-input-inline': {
    controls: promptInputVisualControls,
    source: () => import('@src/demos/heroui-pro/prompt-input/inline.tsx?raw')
  },
  'pro-prompt-input-secondary': {
    controls: promptInputVisualControls,
    source: () => import('@src/demos/heroui-pro/prompt-input/secondary.tsx?raw')
  },
  'pro-chat-attachment-composer': {
    controls: chatAttachmentComparisonControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-attachment/composer.tsx?raw')
  },
  'pro-chat-attachment-grouped': {
    controls: chatAttachmentComparisonControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-attachment/grouped.tsx?raw')
  },
  'pro-chat-attachment-default': {
    controls: chatAttachmentControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-attachment/default.tsx?raw')
  },
  'pro-chat-source-grouped': {
    controls: chatSourceControls,
    source: () => import('@src/demos/heroui-pro/chat-source/grouped.tsx?raw')
  },
  'pro-chat-source-composable': {
    controls: chatSourceComposableControls,
    source: () => import('@src/demos/heroui-pro/chat-source/composable.tsx?raw')
  },
  'pro-chat-source-max-visible': {
    controls: chatSourcesListControls,
    source: () =>
      import('@src/demos/heroui-pro/chat-source/max-visible.tsx?raw')
  },
  'pro-chat-source-default': {
    controls: chatSourceControls,
    source: () => import('@src/demos/heroui-pro/chat-source/default.tsx?raw')
  }
}

// vx-bot/NOTE: Reset restores explicit example values; selecting the component
// vx-bot/NOTE: default still overrides an example's explicit prop.
export const additionalControls = Object.fromEntries(
  Object.entries(registeredControls).map(([name, entry]) => {
    const defaults = exampleControlDefaults[name]
    if (!defaults) return [name, entry]
    const controls = { ...entry.controls }
    for (const [prop, value] of Object.entries(defaults)) {
      const control = controls[prop]
      if (control)
        controls[prop] = {
          ...control,
          default: value,
          initial: value
        } as typeof control
    }
    return [name, { ...entry, controls }]
  })
) as typeof registeredControls
