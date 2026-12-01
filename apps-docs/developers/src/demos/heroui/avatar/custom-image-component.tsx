// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Avatar} from "@vezham/react-v3";
import type {AvatarProps} from "@vezham/react-v3";
import type {ComponentProps} from "react";

const Image = (imageProps: ComponentProps<"img">) => <img {...imageProps} />;

const SRC = "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg";

export function CustomImageComponent(props: AvatarProps) {
  return (
    <Avatar {...props}>
      <Avatar.Image asChild height={40} src={SRC} width={40}>
        <Image alt="John Doe" src={SRC} />
      </Avatar.Image>
      <Avatar.Fallback>JD</Avatar.Fallback>
    </Avatar>
  );
}
