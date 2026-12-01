// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {ChevronDown, Clock} from "@gravity-ui/icons";
import {Description, Label, TimeField} from "@vezham/react-v3";
import type {TimeFieldProps, TimeValue} from "@vezham/react-v3";

export function WithPrefixAndSuffix(props: Partial<Pick<TimeFieldProps<TimeValue>, "granularity" | "isDisabled" | "isInvalid" | "isReadOnly" | "isRequired">>) {
  return (
    <TimeField className="w-[256px]" name="time" {...props}>
      <Label>Time</Label>
      <TimeField.Group>
        <TimeField.Prefix>
          <Clock className="size-4 text-muted" />
        </TimeField.Prefix>
        <TimeField.Input>{(segment) => <TimeField.Segment segment={segment} />}</TimeField.Input>
        <TimeField.Suffix>
          <ChevronDown className="size-4 text-muted" />
        </TimeField.Suffix>
      </TimeField.Group>
      <Description>Enter a time</Description>
    </TimeField>
  );
}
