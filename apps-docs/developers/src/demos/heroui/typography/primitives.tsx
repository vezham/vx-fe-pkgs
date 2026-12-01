// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Typography} from "@vezham/react-v3";
import type {TypographyProps} from "@vezham/react-v3";

export function Primitives(props: Partial<Pick<TypographyProps, "align" | "color" | "weight" | "truncate">>) {
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <Typography.Heading {...props} level={1}>Dashboard</Typography.Heading>
      <Typography.Paragraph {...props}>
        Convenience primitives are thin wrappers over Typography, so you can choose explicit
        composition without learning a second styling system.
      </Typography.Paragraph>
      <Typography.Paragraph {...props} color="muted" size="sm">
        Paragraph supports base, sm, and xs sizes.
      </Typography.Paragraph>
      <Typography.Code {...props}>Typography.Code</Typography.Code>
    </div>
  );
}
