// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {NumberStepper} from "@vezham/react-pro-v3/number-stepper";
import type {NumberStepperProps} from "@vezham/react-pro-v3/number-stepper";

export function Default(props: Partial<Pick<NumberStepperProps, "size">>) {
  return (
    <NumberStepper {...props} aria-label="Quantity" defaultValue={1} maxValue={99} minValue={0}>
      <NumberStepper.Group>
        <NumberStepper.DecrementButton />
        <NumberStepper.Value />
        <NumberStepper.IncrementButton />
      </NumberStepper.Group>
    </NumberStepper>
  );
}
