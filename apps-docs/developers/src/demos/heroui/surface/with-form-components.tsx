// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Input, Surface, TextArea} from "@vezham/react-v3";
import type {SurfaceProps} from "@vezham/react-v3";

export function WithFormComponents(props: SurfaceProps) {
  return (
    <Surface className="flex min-w-[320px] flex-col gap-4 rounded-3xl p-6" variant="default" {...props}>
      <Input placeholder="Input with secondary variant" variant="secondary" />
      <TextArea placeholder="TextArea with secondary variant" variant="secondary" />
    </Surface>
  );
}
