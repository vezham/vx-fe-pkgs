// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {NativeSelectProps} from "@vezham/react-pro-v3";

import {FieldError, Label} from "@vezham/react-v3";

import {NativeSelect} from "@vezham/react-pro-v3";

export function InvalidState(props: Partial<NativeSelectProps>) {
  return (
    <div className="w-[220px]">
      <NativeSelect {...props} className="w-full">
        <Label>Status</Label>
        <NativeSelect.Trigger name="status">
          <NativeSelect.Option value="">Select status</NativeSelect.Option>
          <NativeSelect.Option value="todo">Todo</NativeSelect.Option>
          <NativeSelect.Option value="in-progress">In Progress</NativeSelect.Option>
          <NativeSelect.Option value="done">Done</NativeSelect.Option>
          <NativeSelect.Option value="cancelled">Cancelled</NativeSelect.Option>
          <NativeSelect.Indicator />
        </NativeSelect.Trigger>
        <FieldError>Please select a status</FieldError>
      </NativeSelect>
    </div>
  );
}
