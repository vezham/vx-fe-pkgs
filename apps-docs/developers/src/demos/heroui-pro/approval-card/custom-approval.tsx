// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ApprovalCardProps, ApprovalCardQuestion} from "@vezham/react-pro-v3";

import {StarFill} from "@gravity-ui/icons";
import {Avatar, Checkbox, Chip, Kbd, Label} from "@vezham/react-v3";
import {useId, useState} from "react";

import {ApprovalCard} from "@vezham/react-pro-v3";

const QUESTIONS: ApprovalCardQuestion[] = [{id: "book", title: "Book Casa Lago"}];

const FACTS = [
  {label: "Check-in", value: "Fri, Dec 20"},
  {label: "Check-out", value: "Mon, Dec 23"},
  {label: "Guests", value: "2 adults"},
  {label: "Room", value: "Deluxe king"},
];

const PRICES = [
  {label: "$289 × 3 nights", value: "$867.00"},
  {label: "Taxes and fees", value: "$112.71"},
];

export function CustomApproval(props: Partial<Pick<ApprovalCardProps, "variant">>) {
  const metaId = useId();
  const totalId = useId();
  const [alwaysAllow, setAlwaysAllow] = useState(false);
  const [outcome, setOutcome] = useState<string | null>(null);

  if (outcome) return <p className="text-muted text-sm">{outcome}</p>;

  return (
    <ApprovalCard
      {...props}
      aria-describedby={`${metaId} ${totalId}`}
      className="@container w-full max-w-120"
      questions={QUESTIONS}
      onSubmit={({answers}) =>
        setOutcome(
          "book" in answers
            ? alwaysAllow
              ? "Booked Casa Lago. Bookings under $1,000 won't ask again."
              : "Booked Casa Lago."
            : "Declined. Nothing was booked.",
        )
      }
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        setOutcome("Declined. Nothing was booked.");
      }}
    >
      <ApprovalCard.Header className="items-center">
        {/* Concentric with the card: its radius minus the 16px inset (card + header padding). */}
        <Avatar className="outline-foreground/10 size-14 outline -outline-offset-1 [--avatar-radius:calc(min(32px,var(--radius-3xl))-var(--spacing)*4)]">
          <Avatar.Image
            alt=""
            className="object-cover"
            src="https://nextuipro.nyc3.cdn.digitaloceanspaces.com/components-images/places/7.jpg"
          />
          <Avatar.Fallback>CL</Avatar.Fallback>
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ApprovalCard.Title />
          <p className="text-muted flex flex-wrap items-center gap-x-1.5 text-sm" id={metaId}>
            <span>Bellagio, Lake Como</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <StarFill aria-hidden="true" className="size-3.5" />
              4.9
            </span>
          </p>
        </div>
      </ApprovalCard.Header>
      <ApprovalCard.Content className="gap-6 px-2 pt-4 pb-3">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 @sm:grid-cols-4">
          {FACTS.map(({label, value}) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="text-muted text-xs">{label}</dt>
              <dd className="text-foreground text-sm">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col items-start gap-3">
          <dl className="flex w-full flex-col gap-2 text-sm">
            {PRICES.map(({label, value}) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-muted">{label}</dt>
                <dd className="text-foreground tabular-nums">{value}</dd>
              </div>
            ))}
            <div className="text-foreground flex justify-between gap-4 font-medium" id={totalId}>
              <dt>Total</dt>
              <dd className="tabular-nums">$979.71</dd>
            </div>
          </dl>
          <Chip color="success" size="sm" variant="soft">
            Free cancellation until Dec 18
          </Chip>
        </div>
      </ApprovalCard.Content>
      <ApprovalCard.Footer className="flex-wrap">
        <Checkbox isSelected={alwaysAllow} variant="secondary" onChange={setAlwaysAllow}>
          <Checkbox.Content className="gap-2">
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Label className="text-muted text-xs font-normal">Always allow under $1,000</Label>
          </Checkbox.Content>
        </Checkbox>
        {/* `h-8` keeps Button `sm` at 32px at every width; keycap radius = button radius - 6px gap.
            Keycaps tint from the button foreground and hide on touch. */}
        <ApprovalCard.Actions>
          <ApprovalCard.Skip
            aria-keyshortcuts="Escape"
            className="h-8 not-pointer-coarse:pe-1.5"
            variant="tertiary"
          >
            Decline
            <Kbd
              aria-hidden="true"
              className="h-5 min-w-5 rounded-[calc(var(--radius-3xl)-var(--spacing)*1.5)] bg-current/10 px-1 text-xs leading-none text-(--button-fg) inset-ring inset-ring-current/6 *:text-current/70 pointer-coarse:hidden"
            >
              <Kbd.Abbr keyValue="escape" />
            </Kbd>
          </ApprovalCard.Skip>
          <ApprovalCard.Continue
            aria-keyshortcuts="Meta+Enter Control+Enter"
            className="h-8 not-pointer-coarse:pe-1.5"
          >
            Book
            <Kbd
              aria-hidden="true"
              className="h-5 min-w-5 rounded-[calc(var(--radius-3xl)-var(--spacing)*1.5)] bg-current/16 px-1 text-xs leading-none text-(--button-fg) inset-ring inset-ring-current/6 *:text-current/70 pointer-coarse:hidden"
            >
              <Kbd.Abbr keyValue="command" />
              <Kbd.Abbr keyValue="enter" />
            </Kbd>
          </ApprovalCard.Continue>
        </ApprovalCard.Actions>
      </ApprovalCard.Footer>
    </ApprovalCard>
  );
}
