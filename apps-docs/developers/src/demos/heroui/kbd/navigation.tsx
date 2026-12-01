// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Kbd} from "@vezham/react-v3";
import type {KbdProps} from "@vezham/react-v3";

export function NavigationKeys(props: KbdProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted">Arrow Keys:</span>
        <div className="flex items-center gap-2">
          <Kbd {...props}>
            <Kbd.Abbr keyValue="up" />
          </Kbd>
          <Kbd {...props}>
            <Kbd.Abbr keyValue="down" />
          </Kbd>
          <Kbd {...props}>
            <Kbd.Abbr keyValue="left" />
          </Kbd>
          <Kbd {...props}>
            <Kbd.Abbr keyValue="right" />
          </Kbd>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted">Page Navigation:</span>
        <div className="flex items-center gap-2">
          <Kbd {...props}>
            <Kbd.Abbr keyValue="pageup" />
          </Kbd>
          <Kbd {...props}>
            <Kbd.Abbr keyValue="pagedown" />
          </Kbd>
          <Kbd {...props}>
            <Kbd.Abbr keyValue="home" />
          </Kbd>
          <Kbd {...props}>
            <Kbd.Abbr keyValue="end" />
          </Kbd>
        </div>
      </div>
    </div>
  );
}
