// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Avatar} from "@vezham/react-v3";
import type {AvatarProps} from "@vezham/react-v3";

export function Colors(props: AvatarProps) {
  return (
    <div className="flex items-center gap-4">
      <Avatar color="default" {...props}>
        <Avatar.Fallback>DF</Avatar.Fallback>
      </Avatar>
      <Avatar color="accent" {...props}>
        <Avatar.Fallback>AC</Avatar.Fallback>
      </Avatar>
      <Avatar color="success" {...props}>
        <Avatar.Fallback>SC</Avatar.Fallback>
      </Avatar>
      <Avatar color="warning" {...props}>
        <Avatar.Fallback>WR</Avatar.Fallback>
      </Avatar>
      <Avatar color="danger" {...props}>
        <Avatar.Fallback>DG</Avatar.Fallback>
      </Avatar>
    </div>
  );
}
