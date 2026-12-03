// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {DateField, Description, Label} from "@vezham/react-v3";
import type {DateFieldProps, DateValue} from "@vezham/react-v3";
import {getLocalTimeZone, toCalendarDateTime, today} from "@internationalized/date";

export function Disabled(props: Partial<Pick<DateFieldProps<DateValue>, "granularity" | "isInvalid" | "isReadOnly" | "isRequired">>) {
  return (
    <div className="flex flex-col gap-4">
      <DateField isDisabled className="w-[256px]" granularity="day" name="date" value={toCalendarDateTime(today(getLocalTimeZone()))} {...props}>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
        </DateField.Group>
        <Description>This date field is disabled</Description>
      </DateField>
      <DateField isDisabled className="w-[256px]" name="date-empty" {...props}>
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
        </DateField.Group>
        <Description>This date field is disabled</Description>
      </DateField>
    </div>
  );
}
