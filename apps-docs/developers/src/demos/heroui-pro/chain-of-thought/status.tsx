// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {ChainOfThought, Reasoning} from "@vezham/react-pro-v3";
import type {ChainOfThoughtProps} from "@vezham/react-pro-v3/chain-of-thought";

const steps = (
  <>
    <ChainOfThought.Step status="complete">
      <ChainOfThought.StepTitle>Read app/signup/actions.ts</ChainOfThought.StepTitle>
    </ChainOfThought.Step>
    <ChainOfThought.Step status="error">
      <ChainOfThought.StepTitle>Ran the type check</ChainOfThought.StepTitle>
      <ChainOfThought.StepDescription>signup-form.tsx: 1 type error</ChainOfThought.StepDescription>
    </ChainOfThought.Step>
    <ChainOfThought.Step status="active">
      <ChainOfThought.StepTitle>Fixing the type error</ChainOfThought.StepTitle>
    </ChainOfThought.Step>
    <ChainOfThought.Step status="pending">
      <ChainOfThought.StepTitle>Run the signup tests</ChainOfThought.StepTitle>
    </ChainOfThought.Step>
  </>
);

export function Status(props: Partial<ChainOfThoughtProps>) {
  return (
    <div className="flex w-full flex-col gap-6">
      <Reasoning defaultExpanded status="streaming">
        <Reasoning.Trigger />
        <Reasoning.Content>
          <ChainOfThought {...props}>{steps}</ChainOfThought>
        </Reasoning.Content>
      </Reasoning>
      <Reasoning defaultExpanded duration="5s" status="stopped">
        <Reasoning.Trigger />
        <Reasoning.Content>
          <ChainOfThought {...props}>{steps}</ChainOfThought>
        </Reasoning.Content>
      </Reasoning>
    </div>
  );
}
