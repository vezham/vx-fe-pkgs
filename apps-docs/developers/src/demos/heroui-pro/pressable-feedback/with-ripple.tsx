// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Ellipsis, Envelope, Gear, Globe, Plus, TrashBin} from "@gravity-ui/icons";
import {Button} from "@vezham/react-v3";

import {PressableFeedback} from "@vezham/react-pro-v3";
import type {PressableFeedbackRippleProps} from "@vezham/react-pro-v3/pressable-feedback";

export function WithRipple(props: Partial<PressableFeedbackRippleProps>) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-3">
        <Button>
          <PressableFeedback.Ripple {...props} />
          Primary
        </Button>
        <Button variant="secondary">
          <PressableFeedback.Ripple {...props} />
          Secondary
        </Button>
        <Button variant="tertiary">
          <PressableFeedback.Ripple {...props} />
          Tertiary
        </Button>
        <Button variant="outline">
          <PressableFeedback.Ripple {...props} />
          Outline
        </Button>
        <Button variant="ghost">
          <PressableFeedback.Ripple {...props} />
          Ghost
        </Button>
        <Button variant="danger">
          <PressableFeedback.Ripple />
          Danger
        </Button>
        <Button variant="danger-soft">
          <PressableFeedback.Ripple />
          Danger Soft
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button>
          <PressableFeedback.Ripple />
          <Globe />
          Search
        </Button>
        <Button variant="secondary">
          <PressableFeedback.Ripple />
          <Plus />
          Add Member
        </Button>
        <Button variant="tertiary">
          <PressableFeedback.Ripple />
          <Envelope />
          Email
        </Button>
        <Button variant="danger">
          <PressableFeedback.Ripple />
          <TrashBin />
          Delete
        </Button>
      </div>

      <div className="flex gap-3">
        <Button isIconOnly variant="tertiary">
          <PressableFeedback.Ripple />
          <Ellipsis />
        </Button>
        <Button isIconOnly variant="secondary">
          <PressableFeedback.Ripple />
          <Gear />
        </Button>
        <Button isIconOnly variant="danger">
          <PressableFeedback.Ripple />
          <TrashBin />
        </Button>
      </div>
    </div>
  );
}
