// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Heart, HeartFill} from "@gravity-ui/icons";
import {ToggleButton} from "@vezham/react-v3";
import type {ToggleButtonProps} from "@vezham/react-v3";
import {useState} from "react";

export function Controlled(props: Partial<Pick<ToggleButtonProps, "variant" | "size" | "isDisabled">>) {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <ToggleButton {...props} isSelected={isSelected} onChange={setIsSelected}>
        {({isSelected: selected}) => (
          <>
            {selected ? <HeartFill /> : <Heart />}
            {selected ? "Liked" : "Like"}
          </>
        )}
      </ToggleButton>
      <p className="text-sm text-muted">
        Status: <span className="font-medium">{isSelected ? "Selected" : "Not selected"}</span>
      </p>
    </div>
  );
}
