// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {AskUserInput} from "./mock-chat";
import type {ApprovalCardProps, ApprovalCardQuestion, ApprovalCardSubmitResult} from "@vezham/react-pro-v3";

import {ApprovalCard} from "@vezham/react-pro-v3";

import {useChat} from "./mock-chat";

// Models send labels, so each label doubles as the option id. Only the last question takes a typed answer.
const toQuestions = ({questions}: AskUserInput): ApprovalCardQuestion[] =>
  questions.map(({multiSelect, options, question}, index) => ({
    allowCustom: index === questions.length - 1,
    id: question,
    options: options.map((option) => ({...option, id: option.label})),
    selectionMode: multiSelect ? "multiple" : "single",
    title: question,
  }));

const toSummary = ({input, output}: {input: AskUserInput; output: ApprovalCardSubmitResult}) => {
  const total = input.questions.length;

  return `Answered ${Object.keys(output.answers).length} of ${total} ${total === 1 ? "question" : "questions"}`;
};

export function WithAiSdk(props: Partial<Pick<ApprovalCardProps, "variant">>) {
  const {addToolOutput, messages, ref} = useChat();

  return (
    <div ref={ref} className="flex w-full max-w-100 flex-col gap-4">
      {messages.map((message) => (
        <div key={message.id} className="flex flex-col gap-3">
          {message.parts.map((part, index) => {
            if (part.type === "text") {
              return (
                <p
                  key={index}
                  className={message.role === "user" ? "text-sm font-medium" : "text-sm"}
                >
                  {part.text}
                </p>
              );
            }

            // A finished part keeps a trace of the decision when the chat reloads.
            if (part.state === "output-error" || part.state === "output-available") {
              return (
                <p key={part.toolCallId} className="text-muted text-sm">
                  {part.state === "output-error" ? "Dismissed" : toSummary(part)}
                </p>
              );
            }

            if (part.state !== "input-available") return null;

            const {toolCallId} = part;
            const questions = toQuestions(part.input);

            return (
              <ApprovalCard
                {...props}
                key={toolCallId}
                questions={questions}
                onSubmit={(output) => addToolOutput({output, tool: "ask_user", toolCallId})}
                onDismiss={() =>
                  addToolOutput({
                    errorText: "The user dismissed the questions.",
                    state: "output-error",
                    tool: "ask_user",
                    toolCallId,
                  })
                }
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
                  {/* Placed parts always render, so hide the dots and count for one question. */}
                  {questions.length > 1 ? (
                    <>
                      <ApprovalCard.Steps>
                        {({question}) => <ApprovalCard.Step id={question.id} />}
                      </ApprovalCard.Steps>
                      <ApprovalCard.StepCount />
                    </>
                  ) : null}
                  <ApprovalCard.SkippedCount />
                  <ApprovalCard.Actions>
                    <ApprovalCard.Skip />
                    <ApprovalCard.Continue />
                  </ApprovalCard.Actions>
                </ApprovalCard.Footer>
              </ApprovalCard>
            );
          })}
        </div>
      ))}
    </div>
  );
}
