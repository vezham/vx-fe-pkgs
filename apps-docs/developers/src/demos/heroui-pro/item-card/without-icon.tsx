// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Button} from "@vezham/react-v3";

import {ItemCard} from "@vezham/react-pro-v3";
import type {ItemCardProps} from "@vezham/react-pro-v3";

export function WithoutIcon(props: Partial<Pick<ItemCardProps, "variant">>) {
  return (
    <div className="w-[500px] rounded-2xl p-6">
      <ItemCard {...props}>
        <ItemCard.Content>
          <ItemCard.Title>Delete account</ItemCard.Title>
          <ItemCard.Description>Permanently remove your account and all data</ItemCard.Description>
        </ItemCard.Content>
        <ItemCard.Action>
          <Button size="sm" variant="danger-soft">
            Delete
          </Button>
        </ItemCard.Action>
      </ItemCard>
    </div>
  );
}
