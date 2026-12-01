// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {DateField, Label} from "@vezham/react-v3";
import type {DateFieldProps, DateValue} from "@vezham/react-v3";

export function RenderFunction(props: Partial<Pick<DateFieldProps<DateValue>, "granularity" | "isDisabled" | "isInvalid" | "isReadOnly" | "isRequired">>) {
  return (
    <DateField
      {...props}
      className="w-[256px]"
      name="date"
      render={(props) => <div {...props} data-custom="date-field" />}
    >
      <Label render={(props) => <span {...props} data-custom="date-field-label" />}>Date</Label>
      <DateField.Group render={(props) => <div {...props} data-custom="date-field-group" />}>
        <DateField.Input render={(props) => <div {...props} data-custom="date-field-input" />}>
          {(segment) => <DateField.Segment segment={segment} />}
        </DateField.Input>
      </DateField.Group>
    </DateField>
  );
}
