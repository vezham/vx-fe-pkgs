// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Typography} from "@vezham/react-v3";
import type {TypographyProps} from "@vezham/react-v3";

export function Default(props: Partial<TypographyProps>) {
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <Typography type="h1" {...props}>Build better interfaces</Typography>
      <Typography type="h2" {...props}>Typography that stays semantic</Typography>
      <Typography type="h3" {...props}>Composable by default</Typography>
      <Typography type="h4" {...props}>Small heading</Typography>
      <Typography {...props}>
        HeroUI Typography uses React Aria Components Text as the primitive, with semantic typography
        types and render-prop polymorphism.
      </Typography>
      <Typography color="muted" type="body-sm" {...props}>
        Smaller muted body copy for secondary descriptions.
      </Typography>
      <Typography type="code" {...props}>pnpm add @vezham/react-v3</Typography>
    </div>
  );
}
