// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {DateValue} from "@internationalized/date";

import {Button, Calendar, DateField, DatePicker, Description, Label} from "@vezham/react-v3";
import type {DatePickerProps} from "@vezham/react-v3";
import {getLocalTimeZone, toCalendarDate, toCalendarDateTime, today} from "@internationalized/date";
import {useState} from "react";

type ControlledProps = Partial<Pick<DatePickerProps<DateValue>, "granularity" | "isDisabled" | "isInvalid" | "isReadOnly" | "isRequired">>;

function ControlledExample({granularity = "day", ...otherProps}: ControlledProps) {
  const [value, setValue] = useState<DateValue | null>(today(getLocalTimeZone()));

  const displayedValue = !value || granularity === "day" || "hour" in value
    ? value
    : toCalendarDateTime(toCalendarDate(value));

  return (
    <div className="flex w-72 flex-col gap-4">
      <DatePicker name="date" granularity={granularity} value={displayedValue} onChange={setValue} {...otherProps}>
        <Label>Date</Label>
        <DateField.Group fullWidth>
          <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
          <DateField.Suffix>
            <DatePicker.Trigger>
              <DatePicker.TriggerIndicator />
            </DatePicker.Trigger>
          </DateField.Suffix>
        </DateField.Group>
        <DatePicker.Popover>
          <Calendar aria-label="Event date">
            <Calendar.Header>
              <Calendar.YearPickerTrigger>
                <Calendar.YearPickerTriggerHeading />
                <Calendar.YearPickerTriggerIndicator />
              </Calendar.YearPickerTrigger>
              <Calendar.NavButton slot="previous" />
              <Calendar.NavButton slot="next" />
            </Calendar.Header>
            <Calendar.Grid>
              <Calendar.GridHeader>
                {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
              </Calendar.GridHeader>
              <Calendar.GridBody>{(date) => <Calendar.Cell date={date} />}</Calendar.GridBody>
            </Calendar.Grid>
            <Calendar.YearPickerGrid>
              <Calendar.YearPickerGridBody>
                {({year}) => <Calendar.YearPickerCell year={year} />}
              </Calendar.YearPickerGridBody>
            </Calendar.YearPickerGrid>
          </Calendar>
        </DatePicker.Popover>
      </DatePicker>
      <Description>Current value: {value ? value.toString() : "(empty)"}</Description>
      <div className="flex gap-2">
        <Button variant="tertiary" onPress={() => setValue(today(getLocalTimeZone()))}>
          Set today
        </Button>
        <Button variant="tertiary" onPress={() => setValue(null)}>
          Clear
        </Button>
      </div>
    </div>
  );
}

export function Controlled(props: ControlledProps) {
  return <ControlledExample {...props} />;
}
