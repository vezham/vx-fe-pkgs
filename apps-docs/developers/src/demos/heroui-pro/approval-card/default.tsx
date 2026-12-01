// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {ApprovalCardQuestion} from "@vezham/react-pro-v3";

import {useState} from "react";

import {ApprovalCard} from "@vezham/react-pro-v3";
import type {ApprovalCardProps} from "@vezham/react-pro-v3";

const QUESTIONS: ApprovalCardQuestion[] = [
  {
    id: "method",
    options: [
      {description: "Face ID or Touch ID, no passwords", id: "passkeys", label: "Passkeys"},
      {description: "A one-time link sent to their inbox", id: "magic-link", label: "Magic link"},
      {description: "One click with an account they have", id: "oauth", label: "Google or GitHub"},
    ],
    title: "How should users sign in?",
  },
  {
    id: "pages",
    options: [
      {description: "Projects, usage, and billing", id: "dashboard", label: "Dashboard"},
      {description: "Profile, team members, and API keys", id: "settings", label: "Settings"},
      {description: "Feature flags and support tools", id: "admin", label: "Admin"},
    ],
    selectionMode: "multiple",
    title: "Which pages need sign-in?",
  },
  {
    allowCustom: true,
    id: "sessions",
    options: [
      {description: "Sign out any device instantly", id: "database", label: "Database"},
      {description: "Nothing to store or look up", id: "cookie", label: "Signed cookie"},
      {description: "Fast reads that expire on their own", id: "redis", label: "Redis"},
    ],
    title: "Where do sessions live?",
  },
];

export function Default(props: Partial<Pick<ApprovalCardProps, "variant">>) {
  const [outcome, setOutcome] = useState<string | null>(null);

  if (outcome) return <p className="text-muted text-sm">{outcome}</p>;

  return (
    <ApprovalCard {...props}
      className="w-full max-w-100"
      questions={QUESTIONS}
      onDismiss={() => setOutcome("Dismissed. The agent stops here.")}
      onSubmit={({answers, skipped}) => {
        const count = Object.keys(answers).length;

        setOutcome(
          `Sent ${count} ${count === 1 ? "answer" : "answers"}, ${skipped.length} skipped.`,
        );
      }}
    >
      <ApprovalCard.Header>
        <ApprovalCard.Title />
        <ApprovalCard.Dismiss />
      </ApprovalCard.Header>
      <ApprovalCard.Content>
        <ApprovalCard.Options>
          {(option) => <ApprovalCard.Option value={option.id} />}
        </ApprovalCard.Options>
        <ApprovalCard.CustomInput />
      </ApprovalCard.Content>
      <ApprovalCard.Footer>
        <ApprovalCard.Steps>
          {({question}) => <ApprovalCard.Step id={question.id} />}
        </ApprovalCard.Steps>
        <ApprovalCard.StepCount />
        <ApprovalCard.SkippedCount />
        <ApprovalCard.Actions>
          <ApprovalCard.Skip />
          <ApprovalCard.Continue />
        </ApprovalCard.Actions>
      </ApprovalCard.Footer>
    </ApprovalCard>
  );
}
