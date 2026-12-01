// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {DateField, Description, Label} from "@vezham/react-v3";
import type {DateFieldProps, DateValue} from "@vezham/react-v3";

export function Required(props: Partial<Pick<DateFieldProps<DateValue>, "granularity" | "isDisabled" | "isInvalid" | "isReadOnly">>) {
  return (
    <div className="flex flex-col gap-4">
      <DateField isRequired className="w-[256px]" name="date" {...props}>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
        </DateField.Group>
      </DateField>
      <DateField isRequired className="w-[256px]" name="start-date" {...props}>
        <Label>Start date</Label>
        <DateField.Group>
          <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
        </DateField.Group>
        <Description>Required field</Description>
      </DateField>
    </div>
  );
}
