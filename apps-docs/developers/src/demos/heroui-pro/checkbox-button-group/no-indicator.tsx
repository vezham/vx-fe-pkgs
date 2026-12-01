// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {CheckboxButtonGroupProps} from "@vezham/react-pro-v3/checkbox-button-group";

import {Description, Label} from "@vezham/react-v3";

import {CheckboxButtonGroup} from "@vezham/react-pro-v3";

const features = [
  {description: "Real-time threat detection and prevention", value: "security"},
  {description: "Cloud-based storage with automatic backups", value: "storage"},
  {description: "Usage reports and performance dashboards", value: "analytics"},
];

export function NoIndicator(props: Partial<Pick<CheckboxButtonGroupProps, "layout">>) {
  return (
    <CheckboxButtonGroup {...props}
      className="w-[360px]"
      defaultValue={["security"]}
      name="features-no-indicator"
    >
      <Label>Select features</Label>
      {features.map((feature) => (
        <CheckboxButtonGroup.Item key={feature.value} value={feature.value}>
          <CheckboxButtonGroup.ItemContent>
            <Label className="capitalize">{feature.value}</Label>
            <Description>{feature.description}</Description>
          </CheckboxButtonGroup.ItemContent>
        </CheckboxButtonGroup.Item>
      ))}
    </CheckboxButtonGroup>
  );
}
