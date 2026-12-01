// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {Display, ShieldCheck, Smartphone} from "@gravity-ui/icons";
import {Button, Chip} from "@vezham/react-v3";

import {ItemCard} from "@vezham/react-pro-v3";
import type {ItemCardProps} from "@vezham/react-pro-v3";

export function DeviceList(props: Partial<Pick<ItemCardProps, "variant">>) {
  return (
    <div className="w-[500px] space-y-2 rounded-2xl p-6">
      <ItemCard {...props}>
        <ItemCard.Icon>
          <Smartphone />
        </ItemCard.Icon>
        <ItemCard.Content>
          <ItemCard.Title>MacBook Pro</ItemCard.Title>
          <ItemCard.Description>Last active: 2 minutes ago</ItemCard.Description>
        </ItemCard.Content>
        <ItemCard.Action>
          <Chip color="success" size="sm" variant="soft">
            Active
          </Chip>
        </ItemCard.Action>
      </ItemCard>

      <ItemCard {...props}>
        <ItemCard.Icon>
          <Display />
        </ItemCard.Icon>
        <ItemCard.Content>
          <ItemCard.Title>iMac</ItemCard.Title>
          <ItemCard.Description>Last active: 3 days ago</ItemCard.Description>
        </ItemCard.Content>
        <ItemCard.Action>
          <Button size="sm" variant="outline">
            Revoke
          </Button>
        </ItemCard.Action>
      </ItemCard>

      <ItemCard {...props}>
        <ItemCard.Icon>
          <ShieldCheck />
        </ItemCard.Icon>
        <ItemCard.Content>
          <ItemCard.Title>iPhone 15 Pro</ItemCard.Title>
          <ItemCard.Description>Last active: 1 hour ago</ItemCard.Description>
        </ItemCard.Content>
        <ItemCard.Action>
          <Button size="sm" variant="outline">
            Revoke
          </Button>
        </ItemCard.Action>
      </ItemCard>
    </div>
  );
}
