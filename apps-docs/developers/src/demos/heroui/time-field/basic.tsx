// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import type {TimeFieldProps, TimeValue} from "@vezham/react-v3";

import {Label, TimeField} from "@vezham/react-v3";

export function Basic(props: TimeFieldProps<TimeValue>) {
  return (
    <TimeField {...props} className="w-[256px]" name="time">
      <Label>Time</Label>
      <TimeField.Group>
        <TimeField.Input>{(segment) => <TimeField.Segment segment={segment} />}</TimeField.Input>
      </TimeField.Group>
    </TimeField>
  );
}
