// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Ellipsis, Envelope, Gear, Globe, Plus, TrashBin} from "@gravity-ui/icons";
import {Button} from "@vezham/react-v3";

import {PressableFeedback} from "@vezham/react-pro-v3";

export function WithHighlight(props: {className?: string}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-3">
        <Button>
          <PressableFeedback.Highlight {...props} />
          Primary
        </Button>
        <Button variant="secondary">
          <PressableFeedback.Highlight {...props} />
          Secondary
        </Button>
        <Button variant="tertiary">
          <PressableFeedback.Highlight {...props} />
          Tertiary
        </Button>
        <Button variant="outline">
          <PressableFeedback.Highlight {...props} />
          Outline
        </Button>
        <Button variant="ghost">
          <PressableFeedback.Highlight {...props} />
          Ghost
        </Button>
        <Button variant="danger">
          <PressableFeedback.Highlight {...props} />
          Danger
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button>
          <PressableFeedback.Highlight {...props} />
          <Globe />
          Search
        </Button>
        <Button variant="secondary">
          <PressableFeedback.Highlight {...props} />
          <Plus />
          Add Member
        </Button>
        <Button variant="tertiary">
          <PressableFeedback.Highlight {...props} />
          <Envelope />
          Email
        </Button>
        <Button variant="danger">
          <PressableFeedback.Highlight {...props} />
          <TrashBin />
          Delete
        </Button>
      </div>

      <div className="flex gap-3">
        <Button isIconOnly variant="tertiary">
          <PressableFeedback.Highlight {...props} />
          <Ellipsis />
        </Button>
        <Button isIconOnly variant="secondary">
          <PressableFeedback.Highlight {...props} />
          <Gear />
        </Button>
        <Button isIconOnly variant="danger">
          <PressableFeedback.Highlight {...props} />
          <TrashBin />
        </Button>
      </div>
    </div>
  );
}
