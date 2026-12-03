import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

import { proDemos } from '../../../demos/heroui-pro/index'
import { controlledSources } from '../../../demos/heroui/controlled-sources'
import { demos as ossDemos } from '../../../demos/heroui/index'
import { authDemos } from '../../../demos/react/auth/index'
import { reactDemos } from '../../../demos/react/index'
import { additionalControls } from './additional-controls'
import {
  getChangedProps,
  getInitialControlValues,
  renderDemoSource
} from './demo-controls'
import { exampleControlDefaults } from './example-control-defaults'

const syntaxErrors = (source: string, name: string) => {
  const file = ts.createSourceFile(
    `${name}.tsx`,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  return (
    file as ts.SourceFile & { parseDiagnostics: readonly ts.Diagnostic[] }
  ).parseDiagnostics.map(diagnostic =>
    ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')
  )
}

const unboundPropsReferences = (source: string, name: string) => {
  const file = ts.createSourceFile(
    `${name}.tsx`,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  const lines: number[] = []
  const visit = (node: ts.Node) => {
    if (
      ts.isIdentifier(node) &&
      node.text === 'props' &&
      !(
        ts.isPropertyAccessExpression(node.parent) && node.parent.name === node
      ) &&
      !(ts.isParameter(node.parent) && node.parent.name === node)
    ) {
      let scope: ts.Node | undefined = node.parent
      let hasParameter = false
      while (scope) {
        if (
          ts.isFunctionLike(scope) &&
          scope.parameters.some(
            parameter => parameter.name.getText(file) === 'props'
          )
        ) {
          hasParameter = true
          break
        }
        scope = scope.parent
      }
      if (!hasParameter)
        lines.push(
          file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1
        )
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return lines
}

const overriddenControlProps = (source: string, names: string[]) => {
  const file = ts.createSourceFile(
    'demo.tsx',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  const controlled = new Set(names)
  const overridden: string[] = []
  const visit = (node: ts.Node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const attributes = node.attributes.properties
      const spread = attributes.findIndex(
        attribute =>
          ts.isJsxSpreadAttribute(attribute) &&
          attribute.expression.getText(file) === 'props'
      )
      if (spread >= 0)
        for (const attribute of attributes.slice(spread + 1))
          if (
            ts.isJsxAttribute(attribute) &&
            controlled.has(attribute.name.getText(file))
          )
            overridden.push(attribute.name.getText(file))
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return overridden
}

const pages = {
  'number-field-disabled':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-full-width':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-on-surface':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-required':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-validation':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-variants':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-with-description':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-with-format-options':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-with-step':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-with-validation':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'toast-simple': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-callbacks': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-custom-indicator': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-variants': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-promise': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-custom-queue': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-custom-styles': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-custom-toast': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-expanded': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'toast-placements': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'typography-custom-styles':
    'docs-react-v3/web/components/(typography)/typography.mdx',
  'typography-primitives':
    'docs-react-v3/web/components/(typography)/typography.mdx',
  'typography-prose':
    'docs-react-v3/web/components/(typography)/typography.mdx',
  'pro-markdown-with-streamdown':
    'docs-react-pro-v3/web/components/(ai)/markdown.mdx',
  'react-notebook-default':
    'docs-react/web/layouts/(documentation)/notebook.mdx',
  'react-notebook-custom-controls':
    'docs-react/web/layouts/(documentation)/notebook.mdx',
  'typography-render-props':
    'docs-react-v3/web/components/(typography)/typography.mdx',
  'typography-typography-scale':
    'docs-react-v3/web/components/(typography)/typography.mdx',
  'color-picker-controlled':
    'docs-react-v3/web/components/(colors)/color-picker.mdx',
  'color-picker-custom-styles':
    'docs-react-v3/web/components/(colors)/color-picker.mdx',
  'color-picker-with-fields':
    'docs-react-v3/web/components/(colors)/color-picker.mdx',
  'color-picker-with-sliders':
    'docs-react-v3/web/components/(colors)/color-picker.mdx',
  'color-picker-with-swatches':
    'docs-react-v3/web/components/(colors)/color-picker.mdx',
  'input-controlled': 'docs-react-v3/web/components/(forms)/input.mdx',
  'input-custom-styles': 'docs-react-v3/web/components/(forms)/input.mdx',
  'input-full-width': 'docs-react-v3/web/components/(forms)/input.mdx',
  'input-on-surface': 'docs-react-v3/web/components/(forms)/input.mdx',
  'input-types': 'docs-react-v3/web/components/(forms)/input.mdx',
  'input-variants': 'docs-react-v3/web/components/(forms)/input.mdx',
  'textarea-controlled': 'docs-react-v3/web/components/(forms)/text-area.mdx',
  'text-area-custom-styles':
    'docs-react-v3/web/components/(forms)/text-area.mdx',
  'textarea-full-width': 'docs-react-v3/web/components/(forms)/text-area.mdx',
  'textarea-on-surface': 'docs-react-v3/web/components/(forms)/text-area.mdx',
  'textarea-rows': 'docs-react-v3/web/components/(forms)/text-area.mdx',
  'textarea-variants': 'docs-react-v3/web/components/(forms)/text-area.mdx',
  'toggle-button-controlled':
    'docs-react-v3/web/components/(buttons)/toggle-button.mdx',
  'toggle-button-custom-styles':
    'docs-react-v3/web/components/(buttons)/toggle-button.mdx',
  'toggle-button-disabled':
    'docs-react-v3/web/components/(buttons)/toggle-button.mdx',
  'toggle-button-icon-only':
    'docs-react-v3/web/components/(buttons)/toggle-button.mdx',
  'toggle-button-sizes':
    'docs-react-v3/web/components/(buttons)/toggle-button.mdx',
  'toggle-button-variants':
    'docs-react-v3/web/components/(buttons)/toggle-button.mdx',
  'spinner-colors': 'docs-react-v3/web/components/(feedback)/spinner.mdx',
  'spinner-custom-styles':
    'docs-react-v3/web/components/(feedback)/spinner.mdx',
  'spinner-sizes': 'docs-react-v3/web/components/(feedback)/spinner.mdx',
  'spinner-speed': 'docs-react-v3/web/components/(feedback)/spinner.mdx',
  'modal-backdrop-variants':
    'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-close-methods': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-controlled': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-custom-animations':
    'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-custom-backdrop': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-custom-portal': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-custom-styles': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-custom-trigger': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-dismiss-behavior': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-placements': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-scroll-comparison':
    'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-sizes': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'modal-with-form': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'alert-dialog-backdrop-variants':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-close-methods':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-controlled':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-custom-animations':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-custom-backdrop':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-custom-icon':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-custom-portal':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-custom-styles':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-custom-trigger':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-dismiss-behavior':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-placements':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-sizes':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'alert-dialog-statuses':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'drawer-backdrop-variants':
    'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'drawer-controlled': 'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'drawer-custom-styles': 'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'drawer-navigation': 'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'drawer-non-dismissable':
    'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'drawer-placements': 'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'drawer-scrollable-content':
    'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'drawer-with-form': 'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'progress-bar-colors':
    'docs-react-v3/web/components/(feedback)/progress-bar.mdx',
  'progress-bar-custom-styles':
    'docs-react-v3/web/components/(feedback)/progress-bar.mdx',
  'progress-bar-custom-value':
    'docs-react-v3/web/components/(feedback)/progress-bar.mdx',
  'progress-bar-indeterminate':
    'docs-react-v3/web/components/(feedback)/progress-bar.mdx',
  'progress-bar-sizes':
    'docs-react-v3/web/components/(feedback)/progress-bar.mdx',
  'progress-bar-without-label':
    'docs-react-v3/web/components/(feedback)/progress-bar.mdx',
  'progress-circle-colors':
    'docs-react-v3/web/components/(feedback)/progress-circle.mdx',
  'progress-circle-custom-styles':
    'docs-react-v3/web/components/(feedback)/progress-circle.mdx',
  'progress-circle-custom-svg':
    'docs-react-v3/web/components/(feedback)/progress-circle.mdx',
  'progress-circle-indeterminate':
    'docs-react-v3/web/components/(feedback)/progress-circle.mdx',
  'progress-circle-sizes':
    'docs-react-v3/web/components/(feedback)/progress-circle.mdx',
  'progress-circle-with-label':
    'docs-react-v3/web/components/(feedback)/progress-circle.mdx',
  'meter-colors': 'docs-react-v3/web/components/(feedback)/meter.mdx',
  'meter-custom-styles': 'docs-react-v3/web/components/(feedback)/meter.mdx',
  'meter-custom-value': 'docs-react-v3/web/components/(feedback)/meter.mdx',
  'meter-sizes': 'docs-react-v3/web/components/(feedback)/meter.mdx',
  'meter-without-label': 'docs-react-v3/web/components/(feedback)/meter.mdx',
  'color-slider-alpha-channel':
    'docs-react-v3/web/components/(colors)/color-slider.mdx',
  'color-slider-channels':
    'docs-react-v3/web/components/(colors)/color-slider.mdx',
  'color-slider-controlled':
    'docs-react-v3/web/components/(colors)/color-slider.mdx',
  'color-slider-custom-styles':
    'docs-react-v3/web/components/(colors)/color-slider.mdx',
  'color-slider-disabled':
    'docs-react-v3/web/components/(colors)/color-slider.mdx',
  'color-slider-render-function':
    'docs-react-v3/web/components/(colors)/color-slider.mdx',
  'color-slider-rgb-channels':
    'docs-react-v3/web/components/(colors)/color-slider.mdx',
  'color-slider-vertical':
    'docs-react-v3/web/components/(colors)/color-slider.mdx',
  'color-area-controlled':
    'docs-react-v3/web/components/(colors)/color-area.mdx',
  'color-area-custom-styles':
    'docs-react-v3/web/components/(colors)/color-area.mdx',
  'color-area-disabled': 'docs-react-v3/web/components/(colors)/color-area.mdx',
  'color-area-render-function':
    'docs-react-v3/web/components/(colors)/color-area.mdx',
  'color-area-space-and-channels':
    'docs-react-v3/web/components/(colors)/color-area.mdx',
  'color-area-with-dots':
    'docs-react-v3/web/components/(colors)/color-area.mdx',
  'color-swatch-accessibility':
    'docs-react-v3/web/components/(colors)/color-swatch.mdx',
  'color-swatch-custom-styles':
    'docs-react-v3/web/components/(colors)/color-swatch.mdx',
  'color-swatch-render-function':
    'docs-react-v3/web/components/(colors)/color-swatch.mdx',
  'color-swatch-shapes':
    'docs-react-v3/web/components/(colors)/color-swatch.mdx',
  'color-swatch-sizes':
    'docs-react-v3/web/components/(colors)/color-swatch.mdx',
  'color-swatch-transparency':
    'docs-react-v3/web/components/(colors)/color-swatch.mdx',
  'color-swatch-picker-controlled':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'color-swatch-picker-custom-indicator':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'color-swatch-picker-custom-styles':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'color-swatch-picker-default-value':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'color-swatch-picker-disabled':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'color-swatch-picker-render-function':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'color-swatch-picker-sizes':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'color-swatch-picker-stack-layout':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'color-swatch-picker-variants':
    'docs-react-v3/web/components/(colors)/color-swatch-picker.mdx',
  'toggle-button-group-attached':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'toggle-button-group-controlled':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'toggle-button-group-custom-styles':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'toggle-button-group-disabled':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'toggle-button-group-full-width':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'toggle-button-group-orientation':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'toggle-button-group-selection-mode':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'toggle-button-group-sizes':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'toggle-button-group-without-separator':
    'docs-react-v3/web/components/(buttons)/toggle-button-group.mdx',
  'color-field-channel-editing':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-controlled':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-custom-styles':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-disabled':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-form-example':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-full-width':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-invalid':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-on-surface':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-render-function':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-required':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-variants':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'color-field-with-description':
    'docs-react-v3/web/components/(colors)/color-field.mdx',
  'textfield-controlled': 'docs-react-v3/web/components/(forms)/text-field.mdx',
  'text-field-custom-styles':
    'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-disabled': 'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-full-width': 'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-input-types':
    'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-on-surface': 'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-render-function':
    'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-required': 'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-textarea': 'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-validation': 'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-with-description':
    'docs-react-v3/web/components/(forms)/text-field.mdx',
  'textfield-with-error': 'docs-react-v3/web/components/(forms)/text-field.mdx',
  'radio-group-controlled':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-custom-indicator':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-custom-styles':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-delivery-and-payment':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-disabled':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-horizontal':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-on-surface':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-render-function':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-uncontrolled':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-validation':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'radio-group-variants':
    'docs-react-v3/web/components/(forms)/radio-group.mdx',
  'switch-controlled': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-custom-styles': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-default-selected':
    'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-disabled': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-form': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-group-horizontal':
    'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-group': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-label-position': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-render-function':
    'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-render-props': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-sizes': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-with-description':
    'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-with-icons': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'switch-without-label': 'docs-react-v3/web/components/(controls)/switch.mdx',
  'search-field-controlled':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-custom-icons':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-custom-styles':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-disabled':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-form-example':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-full-width':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-on-surface':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-render-function':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-required':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-validation':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-variants':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-with-description':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-with-keyboard-shortcut':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'search-field-with-validation':
    'docs-react-v3/web/components/(forms)/search-field.mdx',
  'checkbox-controlled': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-custom-indicator':
    'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-custom-styles': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-default-selected':
    'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-disabled': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-external-label':
    'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-form': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-full-rounded': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-indeterminate': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-invalid': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-render-function':
    'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-render-props': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-variants': 'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'checkbox-with-description':
    'docs-react-v3/web/components/(forms)/checkbox.mdx',
  'number-field-controlled':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-custom-icons':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-custom-styles':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-form-example':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-render-function':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'number-field-with-chevrons':
    'docs-react-v3/web/components/(forms)/number-field.mdx',
  'date-range-picker-disabled':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'date-range-picker-form-example':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'date-range-picker-format-options':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'release-date-range-picker-input-container':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'release-button-outline-variant':
    'docs-react-v3/web/components/(buttons)/button.mdx',
  'release-chip-vibrant-palette':
    'docs-react-v3/web/components/(data-display)/chip.mdx',
  'date-range-picker-with-validation':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'date-range-picker-controlled':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'date-range-picker-custom-styles':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'date-range-picker-international-calendar':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'date-range-picker-render-function':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'date-range-picker-with-custom-indicator':
    'docs-react-v3/web/components/(date-and-time)/date-range-picker.mdx',
  'date-picker-form-example':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'date-picker-format-options':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'date-picker-with-validation':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'date-picker-disabled':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'date-picker-controlled':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'date-picker-custom-styles':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'date-picker-render-function':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'date-picker-with-custom-indicator':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'date-picker-international-calendar':
    'docs-react-v3/web/components/(date-and-time)/date-picker.mdx',
  'time-field-disabled':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-invalid':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-required':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-with-validation':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-form-example':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-render-function':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-on-surface':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-full-width':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-with-description':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-controlled':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-custom-styles':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-with-prefix-icon':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-with-suffix-icon':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'time-field-with-prefix-and-suffix':
    'docs-react-v3/web/components/(date-and-time)/time-field.mdx',
  'date-field-granularity':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-variants':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-with-validation':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-disabled':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-invalid':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-required':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-form-example':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-on-surface':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-render-function':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-with-description':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-full-width':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-custom-styles':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-controlled':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-with-prefix-icon':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-with-suffix-icon':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'date-field-with-prefix-and-suffix':
    'docs-react-v3/web/components/(date-and-time)/date-field.mdx',
  'range-calendar-disabled':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-read-only':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-custom-styles':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-default-value':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-multiple-months':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-day-view':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-week-view':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-invalid':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-allows-non-contiguous-ranges':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-anchor-unavailable-dates':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-booking-calendar':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-controlled':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-focused-value':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-unavailable-dates':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-with-indicators':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-year-picker':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-international-calendar':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-min-max-dates':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'range-calendar-weeks-in-month':
    'docs-react-v3/web/components/(date-and-time)/range-calendar.mdx',
  'calendar-disabled':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-read-only':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-custom-styles':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-day-view':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-week-view':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-international-calendar':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-multiple-months':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-weeks-in-month':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-booking-calendar':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-controlled':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-focused-value':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-min-max-dates':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-multiple-selection':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-unavailable-dates':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-custom-icons':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-default-value':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-with-indicators':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'calendar-year-picker':
    'docs-react-v3/web/components/(date-and-time)/calendar.mdx',
  'select-disabled': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-required': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-on-surface': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-render-function': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-variants': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-controlled': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-controlled-multiple':
    'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-controlled-open-state':
    'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-custom-styles': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-full-width': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-asynchronous-loading':
    'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-custom-indicator':
    'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-custom-value': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-multiple-select': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-with-clear-button':
    'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-with-description':
    'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-with-disabled-options':
    'docs-react-v3/web/components/(pickers)/select.mdx',
  'select-with-sections': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'combo-box-form-value':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-validation-behavior':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-menu-trigger':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-render-function':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-custom-validation':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-full-width':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-required': 'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-on-surface':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-disabled': 'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-read-only': 'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-asynchronous-loading':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-controlled-input-value':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-controlled':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-custom-filtering':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-custom-value':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-custom-styles':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-allows-custom-value':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-custom-indicator':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-default-selected-key':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-multiple-selection':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-with-description':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-with-disabled-options':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'combo-box-with-sections':
    'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'autocomplete-required':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-variants':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-custom-styles':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-full-width':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-disabled':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-user-selection':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-user-selection-multiple':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-tag-group-selection':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-virtualization':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-email-recipients':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-controlled-open-state':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-custom-value':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-with-description':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-multiple-select':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-on-surface':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-location-search':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-allows-empty-collection':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-asynchronous-filtering':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-controlled':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-controlled-multiple':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-custom-indicator':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-with-sections':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'autocomplete-with-disabled-options':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'sheet-nested': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-professions-picker':
    'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-backdrop-variants':
    'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-placements': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-detached': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-non-dismissable': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-snap-points': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-snap-points-sequential':
    'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-snap-points-custom-fade':
    'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-handle-only': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-scrollable-content':
    'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-with-form': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'sheet-controlled': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'react-install-tabs-development':
    'docs-react/web/components/(utilities)/install-tabs.mdx',
  'react-video-player-themed':
    'docs-react/web/components/(media)/video-player.mdx',
  'react-brand-channels': 'docs-react/web/components/(navigation)/brand.mdx',
  'react-brand-link': 'docs-react/web/components/(navigation)/brand.mdx',
  'react-brand-logo-sizes': 'docs-react/web/components/(navigation)/brand.mdx',
  'pro-pressable-feedback-with-highlight':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-disabled':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-standalone-highlight':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-pressable-cards':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-progress-feedback-no-reset':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-with-hold-confirm':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-with-progress-feedback':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-hold-confirm-sweep':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-progress-feedback-sweep':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-hold-confirm-durations':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-progress-feedback-durations':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-hold-confirm-callback':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-progress-feedback-callback':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-comparison':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-standalone-ripple':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-pressable-feedback-with-ripple':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-sidebar-meeting-notes':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-reduced-motion':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-right-side':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-with-avatar':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-collapsible-groups':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-collapsible':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-floating-variant':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-inset-variant':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-icon-only':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-agent-hub':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-agent-workspace':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-compact-with-user-menu':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-complex':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-pages':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-sidebar-with-groups':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'pro-app-layout-resizable-aside':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-resizable-sidebar':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-with-aside':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-collapsible':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-content-scroll':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-inset-dashboard':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-offcanvas':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-with-toolbar':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-complex':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-docs-site':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-floating-sidebar':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-with-breadcrumbs':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-app-layout-with-inset-sidebar':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-data-grid-sticky-header':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-drag-and-drop':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-pinned-columns':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-servers':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-team-members':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-virtualized':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-bulk-actions':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-editable-cells':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-expandable-rows':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-users':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-async-loading':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-empty-state-demo':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-data-grid-with-footer':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-command-clean':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-command-split-view':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-command-backdrop-variants':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-command-launcher':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-command-minimal':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-command-dev-toolbar':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-command-multiple-search-terms':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-command-sizes':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-rich-text-editor-extensible':
    'docs-react-pro-v3/web/components/(forms)/rich-text-editor.mdx',
  'pro-rich-text-editor-controlled':
    'docs-react-pro-v3/web/components/(forms)/rich-text-editor.mdx',
  'pro-rich-text-editor-disabled':
    'docs-react-pro-v3/web/components/(forms)/rich-text-editor.mdx',
  'pro-rich-text-editor-placeholder':
    'docs-react-pro-v3/web/components/(forms)/rich-text-editor.mdx',
  'pro-rich-text-editor-character-count':
    'docs-react-pro-v3/web/components/(forms)/rich-text-editor.mdx',
  'pro-rich-text-editor-custom-composition':
    'docs-react-pro-v3/web/components/(forms)/rich-text-editor.mdx',
  'pro-rich-text-editor-secondary':
    'docs-react-pro-v3/web/components/(forms)/rich-text-editor.mdx',
  'pro-item-card-device-list':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-vertical-stack':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-pressable':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-with-select':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-with-multi-select':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-variants':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-title-only':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-without-icon':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-email-setting':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-wallet-card':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-with-switch':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-group-variants':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-multiple-sections':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-notification-preferences':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-permission-levels':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-pressable':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-wallet-list':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-with-header':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-grid':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-grid-three-columns':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-linked-accounts':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-item-card-group-list':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-floating-toc-left-placement':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-floating-toc-left-aligned-bars':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-floating-toc-press-mode':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-floating-toc-press-mode-in-page':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-floating-toc-custom-delays':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-floating-toc-hierarchical':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-floating-toc-in-page-context':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-floating-toc-controlled':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-floating-toc-virtualized':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-drop-zone-compact-file-list':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-drop-zone-custom-triggers':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-prompt-input-default-with-attachments':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-kanban-notion-board':
    'docs-react-pro-v3/web/components/(data-display)/kanban.mdx',
  'pro-kanban-project-board':
    'docs-react-pro-v3/web/components/(data-display)/kanban.mdx',
  'pro-kanban-sizes':
    'docs-react-pro-v3/web/components/(data-display)/kanban.mdx',
  'pro-chain-of-thought-status':
    'docs-react-pro-v3/web/components/(ai)/chain-of-thought.mdx',
  'pro-approval-card-custom-approval':
    'docs-react-pro-v3/web/components/(ai)/approval-card.mdx',
  'pro-approval-card-with-ai-sdk':
    'docs-react-pro-v3/web/components/(ai)/approval-card.mdx',
  'pro-hover-card-placements':
    'docs-react-pro-v3/web/components/(data-display)/hover-card.mdx',
  'pro-emoji-picker-custom-categories':
    'docs-react-pro-v3/web/components/(overlays)/emoji-picker.mdx',
  'pro-emoji-picker-inline':
    'docs-react-pro-v3/web/components/(overlays)/emoji-picker.mdx',
  'pro-emoji-picker-sizes':
    'docs-react-pro-v3/web/components/(overlays)/emoji-picker.mdx',
  'pro-area-chart-kpiwith-area-chart':
    'docs-react-pro-v3/web/components/(charts)/area-chart.mdx',
  'pro-line-chart-sparkline':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-line-chart-kpiwith-chart':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-line-chart-portfolio':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-chart-tooltip-auto-content':
    'docs-react-pro-v3/web/components/(charts)/chart-tooltip.mdx',
  'pro-chart-tooltip-custom-formatters':
    'docs-react-pro-v3/web/components/(charts)/chart-tooltip.mdx',
  'pro-radial-chart-gauge-grid':
    'docs-react-pro-v3/web/components/(charts)/radial-chart.mdx',
  'pro-radial-chart-gauge':
    'docs-react-pro-v3/web/components/(charts)/radial-chart.mdx',
  'pro-radial-chart-progress-ring':
    'docs-react-pro-v3/web/components/(charts)/radial-chart.mdx',
  'pro-radial-chart-with-legend':
    'docs-react-pro-v3/web/components/(charts)/radial-chart.mdx',
  'pro-radar-chart-comparison':
    'docs-react-pro-v3/web/components/(charts)/radar-chart.mdx',
  'pro-radar-chart-dots-only':
    'docs-react-pro-v3/web/components/(charts)/radar-chart.mdx',
  'pro-radar-chart-multi-series':
    'docs-react-pro-v3/web/components/(charts)/radar-chart.mdx',
  'pro-radar-chart-with-radius-axis':
    'docs-react-pro-v3/web/components/(charts)/radar-chart.mdx',
  'pro-composed-chart-area-with-line':
    'docs-react-pro-v3/web/components/(charts)/composed-chart.mdx',
  'pro-composed-chart-bar-with-area':
    'docs-react-pro-v3/web/components/(charts)/composed-chart.mdx',
  'pro-composed-chart-multi-type':
    'docs-react-pro-v3/web/components/(charts)/composed-chart.mdx',
  'pro-composed-chart-stacked-bar-with-line':
    'docs-react-pro-v3/web/components/(charts)/composed-chart.mdx',
  'pro-prompt-input-queue':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-prompt-input-token-mentions':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-prompt-input-with-suggestions':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-prompt-input-review-composer':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-prompt-input-run-state':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-map-live-visitors':
    'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-map-property-listings':
    'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-map-live-tracking':
    'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-map-store-locator':
    'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-map-coverage-zones':
    'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-map-fleet-dispatch':
    'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-map-flight-paths':
    'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-map-heatmap': 'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-map-incident-monitor':
    'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-drop-zone-custom-icon':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-drop-zone-image-only':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-drop-zone-disabled':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-drop-zone-max-size-limit':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-drop-zone-multiple-files':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-drop-zone-with-file-list':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-context-menu-disabled':
    'docs-react-pro-v3/web/components/(navigation)/context-menu.mdx',
  'pro-context-menu-long-press':
    'docs-react-pro-v3/web/components/(navigation)/context-menu.mdx',
  'pro-context-menu-with-sections':
    'docs-react-pro-v3/web/components/(navigation)/context-menu.mdx',
  'pro-context-menu-with-selection':
    'docs-react-pro-v3/web/components/(navigation)/context-menu.mdx',
  'pro-context-menu-with-submenus':
    'docs-react-pro-v3/web/components/(navigation)/context-menu.mdx',
  'pro-context-menu-controlled':
    'docs-react-pro-v3/web/components/(navigation)/context-menu.mdx',
  'pro-emoji-reaction-button-disabled':
    'docs-react-pro-v3/web/components/(feedback)/emoji-reaction-button.mdx',
  'pro-emoji-reaction-button-read-only':
    'docs-react-pro-v3/web/components/(feedback)/emoji-reaction-button.mdx',
  'pro-emoji-reaction-button-sizes':
    'docs-react-pro-v3/web/components/(feedback)/emoji-reaction-button.mdx',
  'pro-pie-chart-custom-tooltip':
    'docs-react-pro-v3/web/components/(charts)/pie-chart.mdx',
  'pro-pie-chart-donut':
    'docs-react-pro-v3/web/components/(charts)/pie-chart.mdx',
  'pro-pie-chart-donut-with-content':
    'docs-react-pro-v3/web/components/(charts)/pie-chart.mdx',
  'pro-pie-chart-donut-with-label':
    'docs-react-pro-v3/web/components/(charts)/pie-chart.mdx',
  'pro-pie-chart-nested-donut':
    'docs-react-pro-v3/web/components/(charts)/pie-chart.mdx',
  'pro-pie-chart-with-breakdown':
    'docs-react-pro-v3/web/components/(charts)/pie-chart.mdx',
  'pro-chart-tooltip-line-indicator':
    'docs-react-pro-v3/web/components/(charts)/chart-tooltip.mdx',
  'pro-chart-tooltip-no-header':
    'docs-react-pro-v3/web/components/(charts)/chart-tooltip.mdx',
  'pro-chart-tooltip-chart-colors':
    'docs-react-pro-v3/web/components/(charts)/chart-tooltip.mdx',
  'pro-chart-tooltip-inactive':
    'docs-react-pro-v3/web/components/(charts)/chart-tooltip.mdx',
  'pro-line-chart-traffic-source':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-line-chart-multi-line-chart-colors':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-line-chart-with-dots':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-line-chart-dashed-comparison':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-line-chart-custom-tooltip':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-line-chart-stats-with-chart':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-bar-chart-grouped':
    'docs-react-pro-v3/web/components/(charts)/bar-chart.mdx',
  'pro-bar-chart-stacked':
    'docs-react-pro-v3/web/components/(charts)/bar-chart.mdx',
  'pro-bar-chart-horizontal':
    'docs-react-pro-v3/web/components/(charts)/bar-chart.mdx',
  'pro-bar-chart-horizontal-stacked':
    'docs-react-pro-v3/web/components/(charts)/bar-chart.mdx',
  'pro-bar-chart-comparison':
    'docs-react-pro-v3/web/components/(charts)/bar-chart.mdx',
  'pro-bar-chart-kpiwith-bar-chart':
    'docs-react-pro-v3/web/components/(charts)/bar-chart.mdx',
  'pro-bar-chart-custom-tooltip':
    'docs-react-pro-v3/web/components/(charts)/bar-chart.mdx',
  'pro-area-chart-multi-area':
    'docs-react-pro-v3/web/components/(charts)/area-chart.mdx',
  'pro-area-chart-stacked':
    'docs-react-pro-v3/web/components/(charts)/area-chart.mdx',
  'pro-area-chart-custom-tooltip':
    'docs-react-pro-v3/web/components/(charts)/area-chart.mdx',
  'pro-area-chart-sparkline':
    'docs-react-pro-v3/web/components/(charts)/area-chart.mdx',
  'pro-hover-card-with-arrow':
    'docs-react-pro-v3/web/components/(data-display)/hover-card.mdx',
  'pro-hover-card-with-image':
    'docs-react-pro-v3/web/components/(data-display)/hover-card.mdx',
  'pro-hover-card-custom-delays':
    'docs-react-pro-v3/web/components/(data-display)/hover-card.mdx',
  'pro-hover-card-controlled':
    'docs-react-pro-v3/web/components/(data-display)/hover-card.mdx',
  'pro-kpi-with-progress':
    'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-kpi-with-chart-inline':
    'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-kpi-with-chart-tooltip':
    'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-kpi-with-chart-connect-nulls':
    'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-kpi-with-footer':
    'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-kpi-with-actions':
    'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-kpi-with-chart-bottom':
    'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-kpi-with-icon':
    'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-kpi-group-vertical':
    'docs-react-pro-v3/web/components/(data-display)/kpi-group.mdx',
  'pro-kpi-group-with-from-suffix':
    'docs-react-pro-v3/web/components/(data-display)/kpi-group.mdx',
  'pro-file-tree-guide-lines':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-file-tree-custom-indicator':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-file-tree-with-icons':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-file-tree-drag-and-drop':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-file-tree-reduced-motion':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-file-tree-prfile-review':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-file-tree-sizes':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-file-tree-dynamic-collection':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-file-tree-multiple-selection':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-segment-disabled-item':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-segment-controlled':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-segment-with-icons':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-segment-ghost':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-segment-with-separators':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-segment-icon-expand':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-segment-two-items':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-segment-disabled':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-segment-sizes':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-navbar-dashboard':
    'docs-react-pro-v3/web/components/(navigation)/navbar.mdx',
  'pro-navbar-compact':
    'docs-react-pro-v3/web/components/(navigation)/navbar.mdx',
  'pro-navbar-docs-site':
    'docs-react-pro-v3/web/components/(navigation)/navbar.mdx',
  'pro-navbar-hide-on-scroll':
    'docs-react-pro-v3/web/components/(navigation)/navbar.mdx',
  'pro-navbar-with-menu':
    'docs-react-pro-v3/web/components/(navigation)/navbar.mdx',
  'pro-navbar-with-dropdowns':
    'docs-react-pro-v3/web/components/(navigation)/navbar.mdx',
  'pro-action-bar-with-data-grid':
    'docs-react-pro-v3/web/components/(data-display)/action-bar.mdx',
  'pro-stepper-package-tracking':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-controlled-vertical':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-dynamic-icon':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-bullet-steps':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-onboarding-timeline':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-controlled':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-vertical-with-icons':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-with-icons':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-custom-color':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-vertical':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-vertical-sizes':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-display-only':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-custom-completed-icon':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-render-function':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-with-descriptions':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-custom-color-vertical':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-sizes':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-stepper-free-trial-timeline':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-timeline-studio-review':
    'docs-react-pro-v3/web/components/(data-display)/timeline.mdx',
  'pro-timeline-split-content':
    'docs-react-pro-v3/web/components/(data-display)/timeline.mdx',
  'pro-timeline-centered-milestones':
    'docs-react-pro-v3/web/components/(data-display)/timeline.mdx',
  'pro-timeline-repository-activity':
    'docs-react-pro-v3/web/components/(data-display)/timeline.mdx',
  'pro-timeline-document-revisions':
    'docs-react-pro-v3/web/components/(data-display)/timeline.mdx',
  'pro-timeline-incident-response':
    'docs-react-pro-v3/web/components/(data-display)/timeline.mdx',
  'pro-timeline-compact-log':
    'docs-react-pro-v3/web/components/(data-display)/timeline.mdx',
  'pro-resizable-resizable-layout':
    'docs-react-pro-v3/web/components/(layout)/resizable.mdx',
  'pro-resizable-nested':
    'docs-react-pro-v3/web/components/(layout)/resizable.mdx',
  'pro-resizable-types':
    'docs-react-pro-v3/web/components/(layout)/resizable.mdx',
  'pro-resizable-variants':
    'docs-react-pro-v3/web/components/(layout)/resizable.mdx',
  'pro-resizable-vertical':
    'docs-react-pro-v3/web/components/(layout)/resizable.mdx',
  'pro-resizable-with-collapse':
    'docs-react-pro-v3/web/components/(layout)/resizable.mdx',
  'pro-resizable-with-indicator':
    'docs-react-pro-v3/web/components/(layout)/resizable.mdx',
  'pro-carousel-api-access':
    'docs-react-pro-v3/web/components/(data-display)/carousel.mdx',
  'pro-carousel-multiple-slides':
    'docs-react-pro-v3/web/components/(data-display)/carousel.mdx',
  'pro-carousel-modal-type':
    'docs-react-pro-v3/web/components/(data-display)/carousel.mdx',
  'pro-carousel-autoplay-demo':
    'docs-react-pro-v3/web/components/(data-display)/carousel.mdx',
  'pro-carousel-loop':
    'docs-react-pro-v3/web/components/(data-display)/carousel.mdx',
  'pro-holo-card-static':
    'docs-react-pro-v3/web/components/(data-display)/holo-card.mdx',
  'pro-holo-card-membership-card':
    'docs-react-pro-v3/web/components/(data-display)/holo-card.mdx',
  'pro-holo-card-with-pattern':
    'docs-react-pro-v3/web/components/(data-display)/holo-card.mdx',
  'pro-holo-card-custom-gradient':
    'docs-react-pro-v3/web/components/(data-display)/holo-card.mdx',
  'pro-holo-card-image-gallery':
    'docs-react-pro-v3/web/components/(data-display)/holo-card.mdx',
  'pro-holo-card-card-grid':
    'docs-react-pro-v3/web/components/(data-display)/holo-card.mdx',
  'pro-holo-card-credit-card':
    'docs-react-pro-v3/web/components/(data-display)/holo-card.mdx',
  'pro-widget-usage-summary':
    'docs-react-pro-v3/web/components/(data-display)/widget.mdx',
  'pro-widget-with-line-chart':
    'docs-react-pro-v3/web/components/(data-display)/widget.mdx',
  'pro-widget-with-table':
    'docs-react-pro-v3/web/components/(data-display)/widget.mdx',
  'pro-widget-with-kpis':
    'docs-react-pro-v3/web/components/(data-display)/widget.mdx',
  'pro-widget-dashboard-grid':
    'docs-react-pro-v3/web/components/(data-display)/widget.mdx',
  'pro-widget-with-bar-chart':
    'docs-react-pro-v3/web/components/(data-display)/widget.mdx',
  'pro-widget-with-pie-chart':
    'docs-react-pro-v3/web/components/(data-display)/widget.mdx',
  'pro-number-stepper-with-custom-buttons':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-guest-picker':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-with-format-options':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-controlled':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-with-step':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-reversed-layout':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-custom-icons':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-min-max-values':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-custom-value':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-disabled':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-sizes':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-number-stepper-with-label':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-checkbox-button-group-grid-layout':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-custom-indicator':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-no-indicator':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-controlled':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-with-icons':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-subscription-plans':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-icon-cards':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-render-prop-children':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-with-ripple':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-checkbox-button-group-disabled-group':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-radio-button-group-grid-layout':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-custom-indicator':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-no-indicator':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-controlled':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-with-icons':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-subscription-plans':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-icon-cards':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-render-prop-children':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-with-ripple':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-delivery-and-payment':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-radio-button-group-disabled-group':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-cell-slider-controlled':
    'docs-react-pro-v3/web/components/(forms)/cell-slider.mdx',
  'pro-cell-slider-integer-step':
    'docs-react-pro-v3/web/components/(forms)/cell-slider.mdx',
  'pro-cell-slider-disabled':
    'docs-react-pro-v3/web/components/(forms)/cell-slider.mdx',
  'pro-cell-slider-variants':
    'docs-react-pro-v3/web/components/(forms)/cell-slider.mdx',
  'pro-cell-slider-secondary-group':
    'docs-react-pro-v3/web/components/(forms)/cell-slider.mdx',
  'pro-cell-select-controlled':
    'docs-react-pro-v3/web/components/(forms)/cell-select.mdx',
  'pro-cell-select-custom-value':
    'docs-react-pro-v3/web/components/(forms)/cell-select.mdx',
  'pro-cell-select-disabled':
    'docs-react-pro-v3/web/components/(forms)/cell-select.mdx',
  'pro-cell-select-font-family':
    'docs-react-pro-v3/web/components/(forms)/cell-select.mdx',
  'pro-cell-select-variants':
    'docs-react-pro-v3/web/components/(forms)/cell-select.mdx',
  'pro-cell-color-picker-controlled':
    'docs-react-pro-v3/web/components/(forms)/cell-color-picker.mdx',
  'pro-cell-color-picker-with-presets':
    'docs-react-pro-v3/web/components/(forms)/cell-color-picker.mdx',
  'pro-cell-color-picker-disabled':
    'docs-react-pro-v3/web/components/(forms)/cell-color-picker.mdx',
  'pro-cell-color-picker-variants':
    'docs-react-pro-v3/web/components/(forms)/cell-color-picker.mdx',
  'pro-cell-switch-controlled':
    'docs-react-pro-v3/web/components/(forms)/cell-switch.mdx',
  'pro-cell-switch-disabled':
    'docs-react-pro-v3/web/components/(forms)/cell-switch.mdx',
  'pro-cell-switch-feature-announcement':
    'docs-react-pro-v3/web/components/(forms)/cell-switch.mdx',
  'pro-cell-switch-secondary-group':
    'docs-react-pro-v3/web/components/(forms)/cell-switch.mdx',
  'pro-cell-switch-variants':
    'docs-react-pro-v3/web/components/(forms)/cell-switch.mdx',
  'pro-inline-select-custom-indicator':
    'docs-react-pro-v3/web/components/(forms)/inline-select.mdx',
  'pro-inline-select-multi-select':
    'docs-react-pro-v3/web/components/(forms)/inline-select.mdx',
  'pro-inline-select-placements':
    'docs-react-pro-v3/web/components/(forms)/inline-select.mdx',
  'pro-inline-select-team-switcher':
    'docs-react-pro-v3/web/components/(forms)/inline-select.mdx',
  'pro-list-view-secondary':
    'docs-react-pro-v3/web/components/(data-display)/list-view.mdx',
  'pro-list-view-disabled-items':
    'docs-react-pro-v3/web/components/(data-display)/list-view.mdx',
  'pro-list-view-with-actions':
    'docs-react-pro-v3/web/components/(data-display)/list-view.mdx',
  'pro-list-view-selection-modes':
    'docs-react-pro-v3/web/components/(data-display)/list-view.mdx',
  'pro-markdown-streaming':
    'docs-react-pro-v3/web/components/(ai)/markdown.mdx',
  'pro-chat-message-card':
    'docs-react-pro-v3/web/components/(ai)/chat-message.mdx',
  'pro-chat-message-loading':
    'docs-react-pro-v3/web/components/(ai)/chat-message.mdx',
  'pro-chat-message-with-markdown':
    'docs-react-pro-v3/web/components/(ai)/chat-message.mdx',
  'pro-prompt-suggestion-cards':
    'docs-react-pro-v3/web/components/(ai)/prompt-suggestion.mdx',
  'pro-model-selector-effort-levels':
    'docs-react-pro-v3/web/components/(ai)/model-selector.mdx',
  'pro-model-selector-controlled':
    'docs-react-pro-v3/web/components/(ai)/model-selector.mdx',
  'pro-model-selector-composition':
    'docs-react-pro-v3/web/components/(ai)/model-selector.mdx',
  'pro-chat-list-view-compact':
    'docs-react-pro-v3/web/components/(ai)/chat-list-view.mdx',
  'pro-chat-tool-streaming':
    'docs-react-pro-v3/web/components/(ai)/chat-tool.mdx',
  'pro-chat-tool-default-error':
    'docs-react-pro-v3/web/components/(ai)/chat-tool.mdx',
  'pro-chat-tool-approval':
    'docs-react-pro-v3/web/components/(ai)/chat-tool.mdx',
  'pro-chat-tool-composable':
    'docs-react-pro-v3/web/components/(ai)/chat-tool.mdx',
  'pro-chat-tool-grouped':
    'docs-react-pro-v3/web/components/(ai)/chat-tool.mdx',
  'pro-reasoning-custom-loader':
    'docs-react-pro-v3/web/components/(ai)/reasoning.mdx',
  'pro-reasoning-status': 'docs-react-pro-v3/web/components/(ai)/reasoning.mdx',
  'pro-reasoning-with-ai-sdk':
    'docs-react-pro-v3/web/components/(ai)/reasoning.mdx',
  'pro-chat-conversation-full-chat':
    'docs-react-pro-v3/web/components/(ai)/chat-conversation.mdx',
  'pro-chat-conversation-scroll-button':
    'docs-react-pro-v3/web/components/(ai)/chat-conversation.mdx',
  'pro-chat-message-actions-minimal':
    'docs-react-pro-v3/web/components/(ai)/chat-message-actions.mdx',
  'pro-chat-message-actions-custom-icons':
    'docs-react-pro-v3/web/components/(ai)/chat-message-actions.mdx',
  'pro-chat-attachment-composer':
    'docs-react-pro-v3/web/components/(ai)/chat-attachment.mdx',
  'pro-chat-attachment-grouped':
    'docs-react-pro-v3/web/components/(ai)/chat-attachment.mdx',
  'pro-chat-source-grouped':
    'docs-react-pro-v3/web/components/(ai)/chat-source.mdx',
  'pro-chat-source-composable':
    'docs-react-pro-v3/web/components/(ai)/chat-source.mdx',
  'pro-chat-source-max-visible':
    'docs-react-pro-v3/web/components/(ai)/chat-source.mdx',
  'pro-native-select-with-groups':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-custom-indicator':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-full-width':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-controlled':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-disabled-select':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-with-disabled-options':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-with-description':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-form-example':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-variants':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-with-label':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-native-select-invalid-state':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-rating-read-only-fractional':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-custom-icon-per-item':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-controlled':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-custom-color':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-render-function':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-product-review':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-disabled':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-sizes': 'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-with-label':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-read-only':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-rating-custom-icon-heart':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-empty-state-with-avatar':
    'docs-react-pro-v3/web/components/(data-display)/empty-state.mdx',
  'pro-empty-state-with-avatar-group':
    'docs-react-pro-v3/web/components/(data-display)/empty-state.mdx',
  'pro-empty-state-outline':
    'docs-react-pro-v3/web/components/(data-display)/empty-state.mdx',
  'pro-empty-state-minimal':
    'docs-react-pro-v3/web/components/(data-display)/empty-state.mdx',
  'pro-empty-state-full-height':
    'docs-react-pro-v3/web/components/(data-display)/empty-state.mdx',
  'pro-empty-state-sizes':
    'docs-react-pro-v3/web/components/(data-display)/empty-state.mdx',
  'pro-empty-state-with-background':
    'docs-react-pro-v3/web/components/(data-display)/empty-state.mdx',
  'pro-trend-chip-custom-indicator':
    'docs-react-pro-v3/web/components/(feedback)/trend-chip.mdx',
  'pro-trend-chip-tabular-nums':
    'docs-react-pro-v3/web/components/(feedback)/trend-chip.mdx',
  'pro-trend-chip-sizes':
    'docs-react-pro-v3/web/components/(feedback)/trend-chip.mdx',
  'pro-trend-chip-variants':
    'docs-react-pro-v3/web/components/(feedback)/trend-chip.mdx',
  'pro-trend-chip-prefix-and-suffix':
    'docs-react-pro-v3/web/components/(feedback)/trend-chip.mdx',
  'pro-number-value-compact':
    'docs-react-pro-v3/web/components/(feedback)/number-value.mdx',
  'pro-number-value-tabular-nums':
    'docs-react-pro-v3/web/components/(feedback)/number-value.mdx',
  'pro-number-value-currency':
    'docs-react-pro-v3/web/components/(feedback)/number-value.mdx',
  'pro-number-value-with-prefix-suffix':
    'docs-react-pro-v3/web/components/(feedback)/number-value.mdx',
  'pro-number-value-percent':
    'docs-react-pro-v3/web/components/(feedback)/number-value.mdx',
  'pro-number-value-sign-display':
    'docs-react-pro-v3/web/components/(feedback)/number-value.mdx',
  'pro-number-value-format-options':
    'docs-react-pro-v3/web/components/(feedback)/number-value.mdx',
  'pro-loader-sizes': 'docs-react-pro-v3/web/components/(ai)/loader.mdx',
  'pro-loader-with-label': 'docs-react-pro-v3/web/components/(ai)/loader.mdx',
  'pro-loader-composition': 'docs-react-pro-v3/web/components/(ai)/loader.mdx',
  'form-custom-styles': 'docs-react-v3/web/components/(forms)/form.mdx',
  'form-render-function': 'docs-react-v3/web/components/(forms)/form.mdx',
  'dropdown-with-keyboard-shortcuts':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-disabled-items':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-single-with-custom-indicator':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-sections':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-custom-trigger':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-controlled':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-icons':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-long-press-trigger':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-multiple-selection':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-custom-submenu-indicator':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-single-selection':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-controlled-open-state':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-submenus':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-section-level-selection':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-with-descriptions':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'dropdown-custom-styles':
    'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'slider-controlled': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-with-marks': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-vertical-with-steps-and-marks':
    'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-with-steps-and-marks':
    'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-vertical': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-custom-output': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-with-steps': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-render-function':
    'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-custom-value-formatting':
    'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-disabled': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-custom-styles': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-range': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'slider-range-with-steps-and-marks':
    'docs-react-v3/web/components/(controls)/slider.mdx',
  'input-group-with-badge-suffix':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-full-width':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-prefix-icon':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-loading-suffix':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-text-suffix':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-copy-suffix':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-suffix-icon':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-prefix-and-suffix':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-keyboard-shortcut':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-textarea':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-icon-prefix-and-copy-suffix':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-icon-prefix-and-text-suffix':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-invalid': 'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-password-with-toggle':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-disabled':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-on-surface':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-custom-styles':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-variants':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-with-text-prefix':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'input-group-required':
    'docs-react-v3/web/components/(forms)/input-group.mdx',
  'checkbox-group-features-and-addons':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'checkbox-group-controlled':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'checkbox-group-indeterminate':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'checkbox-group-with-custom-indicator':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'checkbox-group-render-function':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'checkbox-group-disabled':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'checkbox-group-on-surface':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'checkbox-group-custom-styles':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'checkbox-group-validation':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'list-box-custom-check-icon':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'list-box-with-disabled-items':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'list-box-with-sections':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'list-box-controlled':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'list-box-render-function':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'list-box-custom-styles':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'list-box-virtualization':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'list-box-multi-select':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'release-list-box-scrollbar-modes':
    'docs-react-v3/web/components/(collections)/list-box.mdx',
  'tag-group-selection-modes':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-with-list-data':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-controlled':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-with-remove-button':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-render-function':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-disabled':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-custom-styles':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-sizes': 'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-with-prefix':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-variants':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'tag-group-with-error-message':
    'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'table-selection': 'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-pagination': 'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-empty-state': 'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-async-loading':
    'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-sorting': 'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-secondary-variant':
    'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-custom-styles':
    'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-tanstack-table':
    'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-virtualization':
    'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-expandable-rows':
    'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-column-resizing':
    'docs-react-v3/web/components/(data-display)/table.mdx',
  'table-custom-cells': 'docs-react-v3/web/components/(data-display)/table.mdx',
  'popover-custom-styles':
    'docs-react-v3/web/components/(overlays)/popover.mdx',
  'popover-interactive': 'docs-react-v3/web/components/(overlays)/popover.mdx',
  'popover-placement': 'docs-react-v3/web/components/(overlays)/popover.mdx',
  'popover-render-function':
    'docs-react-v3/web/components/(overlays)/popover.mdx',
  'popover-with-arrow': 'docs-react-v3/web/components/(overlays)/popover.mdx',
  'tooltip-custom-styles':
    'docs-react-v3/web/components/(overlays)/tooltip.mdx',
  'tooltip-custom-trigger':
    'docs-react-v3/web/components/(overlays)/tooltip.mdx',
  'tooltip-placement': 'docs-react-v3/web/components/(overlays)/tooltip.mdx',
  'tooltip-render-function':
    'docs-react-v3/web/components/(overlays)/tooltip.mdx',
  'tooltip-with-arrow': 'docs-react-v3/web/components/(overlays)/tooltip.mdx',
  'tabs-custom-styles': 'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'tabs-disabled': 'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'tabs-overflow': 'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'tabs-render-function': 'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'tabs-secondary-vertical':
    'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'tabs-secondary': 'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'tabs-vertical-alignment':
    'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'tabs-vertical': 'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'tabs-with-separator': 'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'pagination-controlled':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'pagination-custom-icons':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'pagination-custom-styles':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'pagination-disabled':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'pagination-simple-prev-next':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'pagination-sizes':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'pagination-with-ellipsis':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'pagination-with-summary':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'input-otp-controlled': 'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-custom-styles':
    'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-disabled': 'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-form-example':
    'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-four-digits': 'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-on-complete': 'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-on-surface': 'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-variants': 'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-with-pattern':
    'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'input-otp-with-validation':
    'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'fieldset-on-surface': 'docs-react-v3/web/components/(forms)/fieldset.mdx',
  'fieldset-custom-styles': 'docs-react-v3/web/components/(forms)/fieldset.mdx',
  'toolbar-attached': 'docs-react-v3/web/components/(layout)/toolbar.mdx',
  'toolbar-custom-styles': 'docs-react-v3/web/components/(layout)/toolbar.mdx',
  'toolbar-vertical': 'docs-react-v3/web/components/(layout)/toolbar.mdx',
  'toolbar-with-button-group':
    'docs-react-v3/web/components/(layout)/toolbar.mdx',
  'skeleton-animation-types':
    'docs-react-v3/web/components/(feedback)/skeleton.mdx',
  'skeleton-custom-styles':
    'docs-react-v3/web/components/(feedback)/skeleton.mdx',
  'skeleton-grid': 'docs-react-v3/web/components/(feedback)/skeleton.mdx',
  'skeleton-list': 'docs-react-v3/web/components/(feedback)/skeleton.mdx',
  'skeleton-single-shimmer':
    'docs-react-v3/web/components/(feedback)/skeleton.mdx',
  'skeleton-text-content':
    'docs-react-v3/web/components/(feedback)/skeleton.mdx',
  'skeleton-user-profile':
    'docs-react-v3/web/components/(feedback)/skeleton.mdx',
  'disclosure-group-controlled':
    'docs-react-v3/web/components/(navigation)/disclosure-group.mdx',
  'disclosure-group-custom-styles':
    'docs-react-v3/web/components/(navigation)/disclosure-group.mdx',
  'scroll-shadow-custom-styles':
    'docs-react-v3/web/components/(utilities)/scroll-shadow.mdx',
  'scroll-shadow-hide-scroll-bar':
    'docs-react-v3/web/components/(utilities)/scroll-shadow.mdx',
  'scroll-shadow-orientation':
    'docs-react-v3/web/components/(utilities)/scroll-shadow.mdx',
  'scroll-shadow-size':
    'docs-react-v3/web/components/(utilities)/scroll-shadow.mdx',
  'scroll-shadow-visibility-change':
    'docs-react-v3/web/components/(utilities)/scroll-shadow.mdx',
  'scroll-shadow-with-card':
    'docs-react-v3/web/components/(utilities)/scroll-shadow.mdx',
  'disclosure-custom-styles':
    'docs-react-v3/web/components/(navigation)/disclosure.mdx',
  'disclosure-render-function':
    'docs-react-v3/web/components/(navigation)/disclosure.mdx',
  'accordion-controlled':
    'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'accordion-custom-indicator':
    'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'accordion-custom-styles':
    'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'accordion-disabled':
    'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'accordion-faq': 'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'accordion-multiple':
    'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'accordion-render-function':
    'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'accordion-surface':
    'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'accordion-without-separator':
    'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'separator-render-function':
    'docs-react-v3/web/components/(layout)/separator.mdx',
  'separator-variants': 'docs-react-v3/web/components/(layout)/separator.mdx',
  'separator-vertical': 'docs-react-v3/web/components/(layout)/separator.mdx',
  'separator-with-content':
    'docs-react-v3/web/components/(layout)/separator.mdx',
  'separator-with-surface':
    'docs-react-v3/web/components/(layout)/separator.mdx',
  'separator-custom-styles':
    'docs-react-v3/web/components/(layout)/separator.mdx',
  'card-with-form': 'docs-react-v3/web/components/(layout)/card.mdx',
  'card-custom-styles': 'docs-react-v3/web/components/(layout)/card.mdx',
  'card-with-images': 'docs-react-v3/web/components/(layout)/card.mdx',
  'card-variants': 'docs-react-v3/web/components/(layout)/card.mdx',
  'card-horizontal': 'docs-react-v3/web/components/(layout)/card.mdx',
  'card-with-avatar': 'docs-react-v3/web/components/(layout)/card.mdx',
  'surface-variants': 'docs-react-v3/web/components/(layout)/surface.mdx',
  'surface-with-form-components':
    'docs-react-v3/web/components/(layout)/surface.mdx',
  'surface-custom-styles': 'docs-react-v3/web/components/(layout)/surface.mdx',
  'close-button-interactive':
    'docs-react-v3/web/components/(buttons)/close-button.mdx',
  'close-button-with-custom-icon':
    'docs-react-v3/web/components/(buttons)/close-button.mdx',
  'close-button-custom-styles':
    'docs-react-v3/web/components/(buttons)/close-button.mdx',
  'link-render-function': 'docs-react-v3/web/components/(navigation)/link.mdx',
  'link-icon-placement': 'docs-react-v3/web/components/(navigation)/link.mdx',
  'link-custom-icon': 'docs-react-v3/web/components/(navigation)/link.mdx',
  'link-custom-styles': 'docs-react-v3/web/components/(navigation)/link.mdx',
  'link-underline-and-offset':
    'docs-react-v3/web/components/(navigation)/link.mdx',
  'description-custom-styles':
    'docs-react-v3/web/components/(forms)/description.mdx',
  'error-message-custom-styles':
    'docs-react-v3/web/components/(forms)/error-message.mdx',
  'field-error-custom-styles':
    'docs-react-v3/web/components/(forms)/field-error.mdx',
  'label-custom-styles': 'docs-react-v3/web/components/(forms)/label.mdx',
  'breadcrumbs-render-function':
    'docs-react-v3/web/components/(navigation)/breadcrumbs.mdx',
  'breadcrumbs-level-2':
    'docs-react-v3/web/components/(navigation)/breadcrumbs.mdx',
  'breadcrumbs-level-3':
    'docs-react-v3/web/components/(navigation)/breadcrumbs.mdx',
  'breadcrumbs-custom-styles':
    'docs-react-v3/web/components/(navigation)/breadcrumbs.mdx',
  'breadcrumbs-custom-separator':
    'docs-react-v3/web/components/(navigation)/breadcrumbs.mdx',
  'breadcrumbs-disabled':
    'docs-react-v3/web/components/(navigation)/breadcrumbs.mdx',
  'alert-custom-styles': 'docs-react-v3/web/components/(feedback)/alert.mdx',
  'chip-variants': 'docs-react-v3/web/components/(data-display)/chip.mdx',
  'kbd-variants': 'docs-react-v3/web/components/(typography)/kbd.mdx',
  'kbd-navigation-keys': 'docs-react-v3/web/components/(typography)/kbd.mdx',
  'kbd-inline-usage': 'docs-react-v3/web/components/(typography)/kbd.mdx',
  'kbd-custom-styles': 'docs-react-v3/web/components/(typography)/kbd.mdx',
  'kbd-instructional-text': 'docs-react-v3/web/components/(typography)/kbd.mdx',
  'kbd-special-keys': 'docs-react-v3/web/components/(typography)/kbd.mdx',
  'badge-dot': 'docs-react-v3/web/components/(data-display)/badge.mdx',
  'badge-with-content': 'docs-react-v3/web/components/(data-display)/badge.mdx',
  'badge-custom-styles':
    'docs-react-v3/web/components/(data-display)/badge.mdx',
  'badge-colors': 'docs-react-v3/web/components/(data-display)/badge.mdx',
  'badge-sizes': 'docs-react-v3/web/components/(data-display)/badge.mdx',
  'badge-placements': 'docs-react-v3/web/components/(data-display)/badge.mdx',
  'badge-variants': 'docs-react-v3/web/components/(data-display)/badge.mdx',
  'chip-custom-styles': 'docs-react-v3/web/components/(data-display)/chip.mdx',
  'chip-statuses': 'docs-react-v3/web/components/(data-display)/chip.mdx',
  'chip-with-icon': 'docs-react-v3/web/components/(data-display)/chip.mdx',
  'avatar-group-sizes': 'docs-react-v3/web/components/(media)/avatar-group.mdx',
  'avatar-group-overlap':
    'docs-react-v3/web/components/(media)/avatar-group.mdx',
  'avatar-group-max': 'docs-react-v3/web/components/(media)/avatar-group.mdx',
  'avatar-group-count': 'docs-react-v3/web/components/(media)/avatar-group.mdx',
  'avatar-group-grid': 'docs-react-v3/web/components/(media)/avatar-group.mdx',
  'avatar-group-custom-styles':
    'docs-react-v3/web/components/(media)/avatar-group.mdx',
  'avatar-custom-image-component':
    'docs-react-v3/web/components/(media)/avatar.mdx',
  'avatar-custom-styles': 'docs-react-v3/web/components/(media)/avatar.mdx',
  'avatar-sizes': 'docs-react-v3/web/components/(media)/avatar.mdx',
  'avatar-colors': 'docs-react-v3/web/components/(media)/avatar.mdx',
  'avatar-variants': 'docs-react-v3/web/components/(media)/avatar.mdx',
  'avatar-fallback': 'docs-react-v3/web/components/(media)/avatar.mdx',
  'button-group-variants':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'button-group-orientation':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'button-group-disabled':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'button-group-full-width':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'button-group-sizes':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'button-group-with-icons':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'button-group-without-separator':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'button-group-custom-styles':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'button-render-function': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-custom-styles': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-custom-variants': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-loading': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-loading-state': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-social': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-ripple-effect': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-disabled': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-full-width': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-with-icons': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-icon-only': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-variants': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'button-sizes': 'docs-react-v3/web/components/(buttons)/button.mdx',
  'react-sidebar-group-default':
    'docs-react/web/components/(navigation)/sidebar-group.mdx',
  'toast-default': 'docs-react-v3/web/components/(overlays)/toast.mdx',
  'pro-markdown-default': 'docs-react-pro-v3/web/components/(ai)/markdown.mdx',
  'pro-kpi-group-horizontal':
    'docs-react-pro-v3/web/components/(data-display)/kpi-group.mdx',
  'pro-agenda-default':
    'docs-react-pro-v3/web/components/(data-display)/agenda.mdx',
  'pro-chat-message-actions-default':
    'docs-react-pro-v3/web/components/(ai)/chat-message-actions.mdx',
  'pro-kpi-default': 'docs-react-pro-v3/web/components/(data-display)/kpi.mdx',
  'pro-cell-switch-default':
    'docs-react-pro-v3/web/components/(forms)/cell-switch.mdx',
  'pro-cell-slider-default':
    'docs-react-pro-v3/web/components/(forms)/cell-slider.mdx',
  'pro-cell-select-default':
    'docs-react-pro-v3/web/components/(forms)/cell-select.mdx',
  'pro-cell-color-picker-default':
    'docs-react-pro-v3/web/components/(forms)/cell-color-picker.mdx',
  'pro-inline-select-default':
    'docs-react-pro-v3/web/components/(forms)/inline-select.mdx',
  'pro-pressable-feedback-default':
    'docs-react-pro-v3/web/components/(feedback)/pressable-feedback.mdx',
  'pro-drop-zone-default':
    'docs-react-pro-v3/web/components/(forms)/drop-zone.mdx',
  'pro-map-default': 'docs-react-pro-v3/web/components/(data-display)/map.mdx',
  'pro-segment-default':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-data-grid-default':
    'docs-react-pro-v3/web/components/(data-display)/data-grid.mdx',
  'pro-sidebar-default':
    'docs-react-pro-v3/web/components/(navigation)/sidebar.mdx',
  'react-bento-default': 'docs-react/web/layouts/(content)/bento.mdx',
  'react-card-gallery-default':
    'docs-react/web/layouts/(content)/card-gallery.mdx',
  'pro-chat-message-default':
    'docs-react-pro-v3/web/components/(ai)/chat-message.mdx',
  'pro-chain-of-thought-default':
    'docs-react-pro-v3/web/components/(ai)/chain-of-thought.mdx',
  'pro-list-view-default':
    'docs-react-pro-v3/web/components/(data-display)/list-view.mdx',
  'pro-command-default':
    'docs-react-pro-v3/web/components/(navigation)/command.mdx',
  'pro-widget-default':
    'docs-react-pro-v3/web/components/(data-display)/widget.mdx',
  'pro-resizable-default':
    'docs-react-pro-v3/web/components/(layout)/resizable.mdx',
  'pro-carousel-default':
    'docs-react-pro-v3/web/components/(data-display)/carousel.mdx',
  'pro-code-block-default':
    'docs-react-pro-v3/web/components/(ai)/code-block.mdx',
  'pro-chat-list-view-default':
    'docs-react-pro-v3/web/components/(ai)/chat-list-view.mdx',
  'pro-reasoning-default':
    'docs-react-pro-v3/web/components/(ai)/reasoning.mdx',
  'pro-chart-tooltip-default':
    'docs-react-pro-v3/web/components/(charts)/chart-tooltip.mdx',
  'color-picker-basic':
    'docs-react-v3/web/components/(colors)/color-picker.mdx',
  'pro-loader-default': 'docs-react-pro-v3/web/components/(ai)/loader.mdx',
  'pro-chat-tool-default':
    'docs-react-pro-v3/web/components/(ai)/chat-tool.mdx',
  'pro-text-shimmer-default':
    'docs-react-pro-v3/web/components/(ai)/text-shimmer.mdx',
  'description-basic': 'docs-react-v3/web/components/(forms)/description.mdx',
  'error-message-basic':
    'docs-react-v3/web/components/(forms)/error-message.mdx',
  'field-error-basic': 'docs-react-v3/web/components/(forms)/field-error.mdx',
  'pro-approval-card-default':
    'docs-react-pro-v3/web/components/(ai)/approval-card.mdx',
  'pro-app-layout-default':
    'docs-react-pro-v3/web/components/(navigation)/app-layout.mdx',
  'pro-chat-conversation-default':
    'docs-react-pro-v3/web/components/(ai)/chat-conversation.mdx',
  'pro-rich-text-editor-default':
    'docs-react-pro-v3/web/components/(forms)/rich-text-editor.mdx',
  'pro-context-menu-default':
    'docs-react-pro-v3/web/components/(navigation)/context-menu.mdx',
  'pro-hover-card-default':
    'docs-react-pro-v3/web/components/(data-display)/hover-card.mdx',
  'pro-emoji-picker-default':
    'docs-react-pro-v3/web/components/(overlays)/emoji-picker.mdx',
  'pro-stepper-default':
    'docs-react-pro-v3/web/components/(navigation)/stepper.mdx',
  'pro-segment-theme-switcher':
    'docs-react-pro-v3/web/components/(navigation)/segment.mdx',
  'pro-navbar-default':
    'docs-react-pro-v3/web/components/(navigation)/navbar.mdx',
  'pro-radio-button-group-default':
    'docs-react-pro-v3/web/components/(forms)/radio-button-group.mdx',
  'pro-number-stepper-default':
    'docs-react-pro-v3/web/components/(forms)/number-stepper.mdx',
  'pro-checkbox-button-group-default':
    'docs-react-pro-v3/web/components/(forms)/checkbox-button-group.mdx',
  'pro-cell-switch-settings-group':
    'docs-react-pro-v3/web/components/(forms)/cell-switch.mdx',
  'pro-cell-slider-settings-group':
    'docs-react-pro-v3/web/components/(forms)/cell-slider.mdx',
  'pro-cell-select-settings-group':
    'docs-react-pro-v3/web/components/(forms)/cell-select.mdx',
  'pro-cell-color-picker-settings-group':
    'docs-react-pro-v3/web/components/(forms)/cell-color-picker.mdx',
  'pro-emoji-reaction-button-default':
    'docs-react-pro-v3/web/components/(feedback)/emoji-reaction-button.mdx',
  'pro-timeline-default':
    'docs-react-pro-v3/web/components/(data-display)/timeline.mdx',
  'pro-kanban-default':
    'docs-react-pro-v3/web/components/(data-display)/kanban.mdx',
  'pro-item-card-default':
    'docs-react-pro-v3/web/components/(data-display)/item-card.mdx',
  'pro-item-card-group-developer-settings':
    'docs-react-pro-v3/web/components/(data-display)/item-card-group.mdx',
  'pro-floating-toc-default':
    'docs-react-pro-v3/web/components/(data-display)/floating-toc.mdx',
  'pro-action-bar-default':
    'docs-react-pro-v3/web/components/(data-display)/action-bar.mdx',
  'pro-prompt-suggestion-default':
    'docs-react-pro-v3/web/components/(ai)/prompt-suggestion.mdx',
  'popover-basic': 'docs-react-v3/web/components/(overlays)/popover.mdx',
  'modal-default': 'docs-react-v3/web/components/(overlays)/modal.mdx',
  'drawer-basic': 'docs-react-v3/web/components/(overlays)/drawer.mdx',
  'alert-dialog-default':
    'docs-react-v3/web/components/(overlays)/alert-dialog.mdx',
  'typography-default':
    'docs-react-v3/web/components/(typography)/typography.mdx',
  'disclosure-basic':
    'docs-react-v3/web/components/(navigation)/disclosure.mdx',
  'label-basic': 'docs-react-v3/web/components/(forms)/label.mdx',
  'table-basic': 'docs-react-v3/web/components/(data-display)/table.mdx',
  'badge-basic': 'docs-react-v3/web/components/(data-display)/badge.mdx',
  'sheet-basic': 'docs-react-v3/web/components/(overlays)/sheet.mdx',
  'dropdown-default': 'docs-react-v3/web/components/(collections)/dropdown.mdx',
  'form-basic': 'docs-react-v3/web/components/(forms)/form.mdx',
  'list-box-default': 'docs-react-v3/web/components/(collections)/list-box.mdx',
  'disclosure-group-basic':
    'docs-react-v3/web/components/(navigation)/disclosure-group.mdx',
  'button-group-basic':
    'docs-react-v3/web/components/(buttons)/button-group.mdx',
  'surface-basic': 'docs-react-v3/web/components/(layout)/surface.mdx',
  'select-default': 'docs-react-v3/web/components/(pickers)/select.mdx',
  'autocomplete-default':
    'docs-react-v3/web/components/(pickers)/autocomplete.mdx',
  'combo-box-default': 'docs-react-v3/web/components/(pickers)/combo-box.mdx',
  'tag-group-basic': 'docs-react-v3/web/components/(collections)/tag-group.mdx',
  'alert-basic': 'docs-react-v3/web/components/(feedback)/alert.mdx',
  'close-button-default':
    'docs-react-v3/web/components/(buttons)/close-button.mdx',
  'scroll-shadow-default':
    'docs-react-v3/web/components/(utilities)/scroll-shadow.mdx',
  'pagination-basic':
    'docs-react-v3/web/components/(navigation)/pagination.mdx',
  'slider-default': 'docs-react-v3/web/components/(controls)/slider.mdx',
  'card-default': 'docs-react-v3/web/components/(layout)/card.mdx',
  'input-group-default': 'docs-react-v3/web/components/(forms)/input-group.mdx',
  'separator-basic': 'docs-react-v3/web/components/(layout)/separator.mdx',
  'avatar-basic': 'docs-react-v3/web/components/(media)/avatar.mdx',
  'accordion-basic': 'docs-react-v3/web/components/(navigation)/accordion.mdx',
  'tabs-basic': 'docs-react-v3/web/components/(navigation)/tabs.mdx',
  'checkbox-group-basic':
    'docs-react-v3/web/components/(forms)/checkbox-group.mdx',
  'skeleton-basic': 'docs-react-v3/web/components/(feedback)/skeleton.mdx',
  'toolbar-basic': 'docs-react-v3/web/components/(layout)/toolbar.mdx',
  'link-basic': 'docs-react-v3/web/components/(navigation)/link.mdx',
  'breadcrumbs-basic':
    'docs-react-v3/web/components/(navigation)/breadcrumbs.mdx',
  'chip-basic': 'docs-react-v3/web/components/(data-display)/chip.mdx',
  'kbd-basic': 'docs-react-v3/web/components/(typography)/kbd.mdx',
  'avatar-group-basic': 'docs-react-v3/web/components/(media)/avatar-group.mdx',
  'fieldset-basic': 'docs-react-v3/web/components/(forms)/fieldset.mdx',
  'input-otp-basic': 'docs-react-v3/web/components/(forms)/input-otp.mdx',
  'tooltip-basic': 'docs-react-v3/web/components/(overlays)/tooltip.mdx',
  'email-composer': 'docs-email/web/getting-started/editor-and-preview.mdx',
  'react-brand-default': 'docs-react/web/components/(navigation)/brand.mdx',
  'react-install-tabs-default':
    'docs-react/web/components/(utilities)/install-tabs.mdx',
  'react-video-player-default':
    'docs-react/web/components/(media)/video-player.mdx',
  'pro-area-chart-default':
    'docs-react-pro-v3/web/components/(charts)/area-chart.mdx',
  'pro-bar-chart-default':
    'docs-react-pro-v3/web/components/(charts)/bar-chart.mdx',
  'pro-line-chart-default':
    'docs-react-pro-v3/web/components/(charts)/line-chart.mdx',
  'pro-composed-chart-default':
    'docs-react-pro-v3/web/components/(charts)/composed-chart.mdx',
  'pro-radar-chart-default':
    'docs-react-pro-v3/web/components/(charts)/radar-chart.mdx',
  'pro-radial-chart-default':
    'docs-react-pro-v3/web/components/(charts)/radial-chart.mdx',
  'pro-pie-chart-default':
    'docs-react-pro-v3/web/components/(charts)/pie-chart.mdx',
  'pro-holo-card-default':
    'docs-react-pro-v3/web/components/(data-display)/holo-card.mdx',
  'pro-file-tree-default':
    'docs-react-pro-v3/web/components/(data-display)/file-tree.mdx',
  'pro-chat-loader-default':
    'docs-react-pro-v3/web/components/(ai)/chat-loader.mdx',
  'pro-rating-default':
    'docs-react-pro-v3/web/components/(feedback)/rating.mdx',
  'pro-native-select-default':
    'docs-react-pro-v3/web/components/(forms)/native-select.mdx',
  'pro-number-value-default':
    'docs-react-pro-v3/web/components/(feedback)/number-value.mdx',
  'pro-trend-chip-default':
    'docs-react-pro-v3/web/components/(feedback)/trend-chip.mdx',
  'pro-empty-state-default':
    'docs-react-pro-v3/web/components/(data-display)/empty-state.mdx',
  'pro-model-selector-default':
    'docs-react-pro-v3/web/components/(ai)/model-selector.mdx',
  'pro-prompt-input-default':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-prompt-input-compact':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-prompt-input-inline':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-prompt-input-secondary':
    'docs-react-pro-v3/web/components/(ai)/prompt-input.mdx',
  'pro-chat-attachment-default':
    'docs-react-pro-v3/web/components/(ai)/chat-attachment.mdx',
  'pro-chat-source-default':
    'docs-react-pro-v3/web/components/(ai)/chat-source.mdx'
} as const

describe('preview controls', () => {
  it('detects fixed props that override a demo control', () => {
    expect(
      overriddenControlProps('<Example {...props} isDisabled />', [
        'isDisabled'
      ])
    ).toEqual(['isDisabled'])
    expect(
      overriddenControlProps('<Example isDisabled {...props} />', [
        'isDisabled'
      ])
    ).toEqual([])
  })
  it('preserves literal spread text entered into a control', () => {
    const code = renderDemoSource(
      'export function Demo(props: { label?: string }) { return <Example {...props} /> }',
      { label: { type: 'string' } },
      { label: 'literal {...props}' }
    )
    expect(code).toContain('literal {...props}')
    expect(syntaxErrors(code, 'literal-spread')).toEqual([])
  })
  it('forwards selected defaults when an example starts with a different value', async () => {
    let checked = 0
    for (const [name, entry] of Object.entries(additionalControls)) {
      const initial = getInitialControlValues(entry.controls)
      for (const [prop, control] of Object.entries(entry.controls)) {
        const fallback =
          control.type === 'boolean'
            ? (control.default ?? false)
            : control.default
        if (
          control.initial === undefined ||
          fallback === undefined ||
          control.initial === fallback
        )
          continue
        const selected = { ...initial, [prop]: fallback }
        expect(
          getChangedProps(entry.controls, selected),
          `${name}: ${prop}`
        ).toHaveProperty(prop, fallback)
        const source = (await entry.source()).default
        expect(
          renderDemoSource(source, entry.controls, selected),
          `${name}: ${prop}`
        ).not.toBe(renderDemoSource(source, entry.controls, initial))
        checked++
      }
    }
    expect(checked).toBeGreaterThan(0)
  }, 30000)
  it('detects removed wrapper references without flagging callback parameters', () => {
    const code =
      'export function Demo() { return <Example render={(props) => <div {...props} />} label={props.label} /> }'
    expect(unboundPropsReferences(code, 'example')).toEqual([1])
  })
  it('preserves control precedence and removes wrapper references in generated sources', async () => {
    for (const [name, entry] of Object.entries(additionalControls)) {
      const source = await entry.source()
      expect(
        overriddenControlProps(source.default, Object.keys(entry.controls)),
        name
      ).toEqual([])
      const code = renderDemoSource(
        source.default,
        entry.controls,
        getInitialControlValues(entry.controls)
      )
      expect(unboundPropsReferences(code, name), name).toEqual([])
    }
  }, 30000)
  it('registers controls for every auth demo', () => {
    const missing = Object.keys(authDemos).filter(
      name => !additionalControls[name]
    )
    expect(missing).toEqual([])
  })
  it('registers controls and live source for every React demo', () => {
    const missing = [
      ...Object.entries(ossDemos)
        .filter(([name, entry]) =>
          entry.controls
            ? !controlledSources[name] && !additionalControls[name]
            : !additionalControls[name]
        )
        .map(([name]) => name),
      ...Object.keys(proDemos).filter(name => !additionalControls[name]),
      ...Object.keys(reactDemos).filter(name => !additionalControls[name])
    ]
    expect(missing).toEqual([])
  })
  it.each([
    ['api-key-api-keys', 'plugins/(authorization)/api-key', 'ApiKeysProps'],
    [
      'delete-user-danger-zone',
      'plugins/(utility)/delete-user',
      'DangerZoneProps'
    ],
    [
      'device-authorization-device-authorization',
      'plugins/(utility)/device-authorization',
      'DeviceAuthorizationProps'
    ],
    [
      'magic-link-magic-link',
      'plugins/(authentication)/magic-link',
      'MagicLinkProps'
    ],
    [
      'multi-session-manage-accounts',
      'plugins/(utility)/multi-session',
      'ManageAccountsProps'
    ],
    ['multi-session-switch-account-submenu', 'components/user/user-button', ''],
    ['passkey-passkey-sign-in', 'components/auth/sign-in', ''],
    [
      'settings-security-passkeys',
      'plugins/(authentication)/passkey',
      'PasskeysProps'
    ],
    ['theme-appearance', 'plugins/(utility)/theme', 'AppearanceProps'],
    ['theme-theme-toggle-item', 'components/user/user-button', ''],
    [
      'username-sign-in',
      'plugins/(authentication)/username',
      'SignInUsernameProps'
    ],
    ['username-sign-up', 'components/auth/sign-up', ''],
    ['username-user-profile', 'components/settings/account/user-profile', '']
  ])('uses documented plugin controls for %s', async (name, page, type) => {
    const entry = additionalControls[`react-auth-${name}`]
    const markdown = readFileSync(
      join(process.cwd(), 'content/docs-auth/web', `${page}.mdx`),
      'utf8'
    )
    const props = type
      ? markdown.split(`\`\`\`tsx title="${type}"`)[1]?.split('```')[0]
      : markdown.split('## Props')[1]
    expect(props).toBeDefined()
    for (const key of Object.keys(entry.controls))
      expect(props).toContain(type ? `${key}?:` : `\`${key}\``)
    const values = Object.fromEntries(
      Object.entries(entry.controls).map(([key, item]) => [
        key,
        item.type === 'boolean'
          ? true
          : item.type === 'enum' && Array.isArray(item.options)
            ? item.options.find(option => option !== item.default)
            : undefined
      ])
    )
    const code = renderDemoSource(
      (await entry.source()).default,
      entry.controls,
      values
    )
    expect(code).not.toContain('{...props}')
    expect(syntaxErrors(code, name)).toEqual([])
  })
  it.each([
    'change-email-confirmation-email',
    'delete-account-verification-email',
    'email-changed-email',
    'email-verification-email',
    'magic-link-email',
    'new-device-email',
    'organization-invitation-email',
    'otp-email',
    'password-changed-email',
    'reset-password-email'
  ])('uses documented email controls for %s', async name => {
    const entry = additionalControls[`react-auth-email-${name}`]
    const markdown = readFileSync(
      join(
        process.cwd(),
        'content/docs-auth/web/components/email',
        `${name}.mdx`
      ),
      'utf8'
    )
    const props = markdown.split('## Props')[1]
    expect(props).toBeDefined()
    for (const key of Object.keys(entry.controls))
      expect(props).toContain(`\`${key}\``)
    const source = (await entry.source()).default
    const code = renderDemoSource(source, entry.controls, {
      appName: 'Example'
    })
    expect(code).toContain('appName="Example"')
    expect(code).not.toContain('{...props}')
    expect(syntaxErrors(code, name)).toEqual([])
  })
  it.each([
    ['organization', 'OrganizationProps'],
    ['organization-settings', 'OrganizationSettingsProps'],
    ['organization-profile', 'OrganizationProfileProps'],
    ['organizations', 'OrganizationsProps'],
    ['organizations-settings', 'OrganizationsSettingsProps'],
    ['organization-danger-zone', 'OrganizationDangerZoneProps'],
    ['user-invitations', 'UserInvitationsProps'],
    ['organization-members', 'OrganizationMembersProps'],
    ['organization-switcher', 'OrganizationSwitcherProps'],
    ['organization-people', 'OrganizationPeopleProps'],
    ['organization-invitations', 'OrganizationInvitationsProps']
  ])('uses documented organization controls for %s', async (name, type) => {
    const entry = additionalControls[`react-auth-organization-${name}`]
    const markdown = readFileSync(
      join(
        process.cwd(),
        'content/docs-auth/web/plugins/(authorization)/organization.mdx'
      ),
      'utf8'
    )
    const props = markdown
      .split(`\`\`\`tsx title="${type}"`)[1]
      ?.split('```')[0]
    expect(props).toBeDefined()
    for (const key of Object.keys(entry.controls))
      expect(props).toContain(`${key}?:`)
    const source = (await entry.source()).default
    const values = Object.fromEntries(
      Object.entries(entry.controls).map(([key, item]) => [
        key,
        item.type === 'boolean'
          ? true
          : item.type === 'number'
            ? 5
            : 'secondary'
      ])
    )
    const code = renderDemoSource(source, entry.controls, values)
    expect(code).not.toContain('{...props}')
    expect(syntaxErrors(code, name)).toEqual([])
  })
  it('uses the documented sign-out class name control', async () => {
    const entry = additionalControls['react-auth-sign-out']
    const markdown = readFileSync(
      join(process.cwd(), 'content/docs-auth/web/components/auth/sign-out.mdx'),
      'utf8'
    )
    expect(markdown.split('## Props')[1]).toContain('`className`')
    const source = (await entry.source()).default
    const code = renderDemoSource(source, entry.controls, { className: 'p-4' })
    expect(code).toContain('className="p-4"')
    expect(syntaxErrors(code, 'sign-out')).toEqual([])
  })
  it.each([
    ['react-auth-user-avatar', 'user-avatar'],
    ['react-auth-user-view', 'user-view'],
    ['react-auth-user-button', 'user-button'],
    ['react-auth-user-user-button-icon', 'user-button'],
    ['react-auth-user-user-button-links', 'user-button']
  ])('uses documented user controls for %s', async (name, page) => {
    const entry = additionalControls[name]
    const markdown = readFileSync(
      join(
        process.cwd(),
        'content/docs-auth/web/components/user',
        `${page}.mdx`
      ),
      'utf8'
    )
    for (const key of Object.keys(entry.controls))
      expect(markdown.split('## Props')[1]).toContain(`\`${key}\``)
    const source = (await entry.source()).default
    const size = name.includes('user-button') ? 'icon' : 'lg'
    const code = renderDemoSource(source, entry.controls, { size })
    expect(code).toContain(`size="${size}"`)
    expect(code).not.toContain('{...props}')
    expect(syntaxErrors(code, name)).toEqual([])
  })
  it.each([
    ['settings', 'settings/settings'],
    ['account-settings', 'settings/account/account-settings'],
    ['change-email', 'settings/account/change-email'],
    ['user-profile', 'settings/account/user-profile'],
    ['active-sessions', 'settings/security/active-sessions'],
    ['change-password', 'settings/security/change-password'],
    ['linked-accounts', 'settings/security/linked-accounts'],
    ['security-settings', 'settings/security/security-settings']
  ])('uses documented controls for auth %s', async (name, page) => {
    const entry = additionalControls[`react-auth-${name}`]
    const markdown = readFileSync(
      join(process.cwd(), 'content/docs-auth/web/components', `${page}.mdx`),
      'utf8'
    )
    for (const key of Object.keys(entry.controls))
      expect(markdown.split('## Props')[1]).toContain(`\`${key}\``)
    const source = (await entry.source()).default
    const code = renderDemoSource(source, entry.controls, {
      variant: 'secondary'
    })
    expect(code).toContain('variant="secondary"')
    expect(code).not.toContain('{...props}')
    expect(syntaxErrors(code, name)).toEqual([])
  })
  it.each([
    'auth',
    'sign-in',
    'sign-up',
    'forgot-password',
    'reset-password',
    'verify-email'
  ])('exposes documented auth props and valid source for %s', async name => {
    const control = additionalControls[`react-auth-${name}`]
    const markdown = readFileSync(
      join(
        process.cwd(),
        'content/docs-auth/web/components/auth',
        `${name}.mdx`
      ),
      'utf8'
    )
    const props = markdown.split('## Props')[1]
    expect(props).toBeDefined()
    for (const key of Object.keys(control.controls))
      expect(props).toContain(`\`${key}\``)
    const source = (await control.source()).default
    const values = Object.fromEntries(
      Object.entries(control.controls).map(([key, item]) => [
        key,
        item.type === 'enum' && Array.isArray(item.options)
          ? item.options.find(option => option !== item.default)
          : undefined
      ])
    )
    const code = renderDemoSource(source, control.controls, values)
    expect(code).not.toContain('{...props}')
    expect(syntaxErrors(code, name)).toEqual([])
  })
  it('prints the compact file list status without an unbound control parameter', async () => {
    const entry = additionalControls['pro-drop-zone-compact-file-list']
    const source = (await entry.source()).default
    for (const status of [undefined, 'failed'] as const) {
      const code = renderDemoSource(source, entry.controls, { status })
      expect(code).not.toContain('props.status')
      expect(code).not.toContain('{...props}')
      expect(syntaxErrors(code, 'compact-file-list')).toEqual([])
      if (status) expect(code).toContain('status="failed"')
    }
  })
  it('uses each example’s explicit value as the control reset value', async () => {
    for (const [name, defaults] of Object.entries(exampleControlDefaults)) {
      const entry = additionalControls[name]
      expect(entry).toBeDefined()
      for (const [prop, value] of Object.entries(defaults)) {
        expect(entry.controls[prop]).toBeDefined()
        expect(getInitialControlValues(entry.controls)[prop]).toBe(value)
      }
    }
    const entry = additionalControls['pro-area-chart-stacked']
    const source = (await entry.source()).default
    expect(renderDemoSource(source, entry.controls, { height: 300 })).toContain(
      'height={300}'
    )
    expect(renderDemoSource(source, entry.controls, { height: 240 })).toContain(
      'height={240}'
    )
  })
  it.each([
    'date-field-form-example',
    'time-field-form-example',
    'date-picker-form-example',
    'date-range-picker-form-example',
    'number-field-form-example'
  ])('keeps validation state owned by the %s demo', name => {
    expect(additionalControls[name].controls).not.toHaveProperty('isInvalid')
  })
  it('preserves icon helper props in the linked accounts example', async () => {
    const entry = additionalControls['pro-item-card-group-linked-accounts']
    const source = (await entry.source()).default
    const code = renderDemoSource(source, entry.controls, { layout: 'list' })
    expect(code.match(/\{\.\.\.svgProps\}/g)).toHaveLength(5)
    expect(code).toContain('layout="list"')
  })
  it('prints a selected size across the emoji comparison', async () => {
    const entry = additionalControls['pro-emoji-reaction-button-sizes']
    const source = (await entry.source()).default
    const code = renderDemoSource(source, entry.controls, { size: 'md' })
    expect(code.match(/size="md"/g)).toHaveLength(3)
    expect(code).not.toContain('size={size}')
    expect(syntaxErrors(code, 'emoji-sizes')).toEqual([])
  })
  it('prints the middle size in the emoji picker comparison', async () => {
    const entry = additionalControls['pro-emoji-picker-sizes']
    const source = (await entry.source()).default
    expect(getInitialControlValues(entry.controls).size).toBeUndefined()
    const code = renderDemoSource(source, entry.controls, { size: 'md' })
    expect(code).toContain('size="md"')
    expect(code).not.toContain('size={size}')
    expect(syntaxErrors(code, 'emoji-picker-sizes')).toEqual([])
  })
  it.each([
    ['pro-data-grid-sticky-header', 'stickyHeader'],
    ['pro-drop-zone-multiple-files', 'multiple'],
    ['pro-app-layout-resizable-aside', 'asideResizable']
  ])('can disable an initially enabled %s control', async (name, prop) => {
    const entry = additionalControls[name]
    const source = (await entry.source()).default
    const initial = getInitialControlValues(entry.controls)
    expect(initial[prop]).toBe(true)
    const code = renderDemoSource(source, entry.controls, {
      ...initial,
      [prop]: false
    })
    expect(code).toContain(`${prop}={false}`)
    expect(syntaxErrors(code, name)).toEqual([])
  })
  it('keeps nested render-function props in generated JSX', () => {
    const code = renderDemoSource(
      'export function Demo(props: Props) { return <Separator {...props} render={(renderProps) => <div {...renderProps} />} />; }',
      { isDecorative: { type: 'boolean' } },
      { isDecorative: true }
    )
    expect(code).toContain('isDecorative')
    expect(code).toContain('{...renderProps}')
    expect(code).not.toContain('{...props}')
  })
  it('handles nested JSX before the controlled spread', () => {
    const code = renderDemoSource(
      'export function Demo(props: Props) { return <Button render={() => <span />} {...props} />; }',
      { isDisabled: { type: 'boolean' } },
      { isDisabled: true }
    )
    expect(code).toContain('render={() => <span />}')
    expect(code).toContain('isDisabled')
    expect(code).not.toContain('{...props}')
    expect(syntaxErrors(code, 'nested-jsx')).toEqual([])
  })
  it('preserves props belonging to a shadowing render callback', () => {
    const source =
      'export function Demo(props: Props) { return <Button {...props} render={(props) => <button {...props} />} />; }'
    const controls = { isDisabled: { type: 'boolean' as const } }
    const code = renderDemoSource(source, controls, { isDisabled: true })
    expect(code).toContain('isDisabled')
    expect(code).toContain('render={(props) => <button {...props} />}')
    expect(code).not.toContain('__previewShadowedProps')
    expect(syntaxErrors(code, 'shadowed-render-props')).toEqual([])
  })
  it('prints control changes on each item in a comparison example', () => {
    const code = renderDemoSource(
      'export function Demo(props: Props) { return <><Button {...props}>One</Button><Button {...props}>Two</Button></>; }',
      { isDisabled: { type: 'boolean' } },
      { isDisabled: true }
    )
    expect(code.match(/isDisabled/g)).toHaveLength(2)
    expect(code).not.toContain('{...props}')
  })
  it('prints function options and removes the demo props spread', () => {
    const code = renderDemoSource(
      'export function Default(props: Props) {\n  toast("Hi", {\n    ...props,\n  });\n}',
      {
        variant: {
          type: 'enum',
          options: ['default', 'success'],
          default: 'default'
        }
      },
      { variant: 'success' }
    )
    expect(code).toContain('variant: "success",')
    expect(code).not.toContain('...props')
  })
  it('prints object options when the final spread has no trailing comma', () => {
    const source =
      'export const Demo = (props: Props) => <Example item={{\n  ...item,\n  ...props\n}} />'
    const controls = { name: { type: 'string' as const } }
    const initial = renderDemoSource(source, controls, {})
    const changed = renderDemoSource(source, controls, { name: 'Guides' })
    expect(initial).not.toContain('...props')
    expect(changed).toContain('name: "Guides",')
    expect(changed).not.toContain('...props')
    expect(syntaxErrors(initial, 'object-spread')).toEqual([])
    expect(syntaxErrors(changed, 'object-spread')).toEqual([])
  })
  it('removes the control parameter from arrow function examples', () => {
    const code = renderDemoSource(
      'export const Demo = (props: Props) => <Button {...props} />',
      { isDisabled: { type: 'boolean' } },
      { isDisabled: true }
    )
    expect(code).toContain('export const Demo = () =>')
    expect(code).toContain('isDisabled')
    expect(code).not.toContain('props')
  })
  it('escapes multiline and quoted control values in JSX', () => {
    const code = renderDemoSource(
      'export function Default(props: Props) { return <Example {...props} />; }',
      { label: { type: 'string' } },
      { label: 'First line\n"Second" \\ path' }
    )
    expect(code).toContain('label={"First line\\n\\"Second\\" \\\\ path"}')
  })
  it('prints the overriding value once when a demo already sets a prop', () => {
    const code = renderDemoSource(
      'export function Default(props: Props) { return <Example status="ready" {...props} />; }',
      { status: { type: 'string' } },
      { status: 'error' }
    )
    expect(code).toContain('status="error"')
    expect(code).not.toContain('status="ready"')
  })
  it.each(Object.entries(pages))(
    'only exposes documented props for %s',
    async (demo, page) => {
      const markdown = readFileSync(
        join(process.cwd(), 'content', page),
        'utf8'
      )
      const reference = markdown.split('## API Reference')[1]
      expect(reference).toBeDefined()
      for (const [prop, control] of Object.entries(
        additionalControls[demo].controls
      )) {
        const row = reference
          ?.split('\n')
          .find(line => line.startsWith('|') && line.includes(`\`${prop}\``))
        expect(row).toBeDefined()
        if (control.type === 'enum' && Array.isArray(control.options))
          for (const option of control.options) expect(row).toContain(option)
      }
      const source = await additionalControls[demo].source()
      expect(source.default).toMatch(/\{\.\.\.props\}|^\s*\.\.\.props,?\s*$/m)
      const generated = renderDemoSource(
        source.default,
        additionalControls[demo].controls,
        {}
      )
      if (!/render\s*=\s*\{\s*(?:\(\s*props\b|props\s*=>)/.test(generated))
        expect(generated).not.toContain('{...props}')
      expect(generated).not.toMatch(/^\s*\.\.\.props,?\s*$/m)
      expect(generated).not.toMatch(
        /export\s+(?:default\s+)?function\s+\w+\(\s*props\s*:/
      )
      expect(syntaxErrors(generated, demo)).toEqual([])
      for (const [prop, control] of Object.entries(
        additionalControls[demo].controls
      )) {
        if (control.type === 'enum' && 'by' in control.options) {
          for (const [dependency, options] of Object.entries(
            control.options.options
          )) {
            const base = { [control.options.by]: dependency }
            const unchanged = renderDemoSource(
              source.default,
              additionalControls[demo].controls,
              base
            )
            const alternatives = options.map(value =>
              renderDemoSource(
                source.default,
                additionalControls[demo].controls,
                {
                  ...base,
                  [prop]: value
                }
              )
            )
            for (const changed of alternatives)
              expect(syntaxErrors(changed, demo), `${demo}: ${prop}`).toEqual(
                []
              )
            expect(
              alternatives.some(changed => changed !== unchanged),
              `${demo}: ${prop} must update the source for ${dependency}`
            ).toBe(true)
          }
          continue
        }
        const values =
          control.type === 'boolean'
            ? [!(control.default ?? false)]
            : control.type === 'enum'
              ? Array.isArray(control.options)
                ? control.options
                : []
              : control.type === 'number'
                ? [(control.default ?? 0) + 1]
                : control.type === 'color'
                  ? ['#ff0000']
                  : ['example']
        if (values.length === 0) continue
        const alternatives = values.map(value =>
          renderDemoSource(source.default, additionalControls[demo].controls, {
            [prop]: value
          })
        )
        for (const changed of alternatives)
          expect(syntaxErrors(changed, demo), `${demo}: ${prop}`).toEqual([])
        expect(
          alternatives.some(changed => changed !== generated),
          `${demo}: ${prop} must update the example source`
        ).toBe(true)
      }
    }
  )
})
