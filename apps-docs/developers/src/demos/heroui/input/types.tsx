// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Input, Label} from "@vezham/react-v3";
import type {InputProps} from "@vezham/react-v3";

export function Types(props: Partial<Pick<InputProps, "variant" | "disabled">>) {
  return (
    <div className="flex w-80 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="input-type-email">Email</Label>
        <Input {...props} id="input-type-email" placeholder="jane@example.com" type="email" />
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="input-type-number">Age</Label>
        <Input {...props} id="input-type-number" min={0} placeholder="30" type="number" />
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="input-type-password">Password</Label>
        <Input {...props} id="input-type-password" placeholder="••••••••" type="password" />
      </div>
    </div>
  );
}
