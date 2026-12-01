// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {NumberStepperProps} from "@vezham/react-pro-v3/number-stepper";

import {useState} from "react";

import {NumberStepper} from "@vezham/react-pro-v3/number-stepper";

export function Controlled(props: Partial<Pick<NumberStepperProps, "size">>) {
  const [value, setValue] = useState(5);

  return (
    <div className="flex flex-col items-center gap-4">
      <NumberStepper {...props}
        aria-label="Quantity"
        maxValue={20}
        minValue={0}
        value={value}
        onChange={setValue}
      >
        <NumberStepper.Group>
          <NumberStepper.DecrementButton />
          <NumberStepper.Value />
          <NumberStepper.IncrementButton />
        </NumberStepper.Group>
      </NumberStepper>
      <span className="text-muted text-sm">Value: {value}</span>
    </div>
  );
}
