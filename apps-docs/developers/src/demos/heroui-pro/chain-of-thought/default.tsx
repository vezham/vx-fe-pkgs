// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {FilePlus, FileText, PencilToSquare, Terminal} from "@gravity-ui/icons";
import {useEffect, useRef, useState} from "react";

import {ChainOfThought, Reasoning, TextShimmer, useReducedMotion} from "@vezham/react-pro-v3";
import type {ChainOfThoughtProps} from "@vezham/react-pro-v3/chain-of-thought";

const THOUGHT =
  "The user wants a login page. I will check the layout and the existing form components first, then build the page with them.".split(
    /(?<= )/,
  );

const GROUPS = [
  {
    activeTitle: "Exploring files",
    steps: [
      {activeTitle: "Reading app/layout.tsx", icon: <FileText />, title: "Read app/layout.tsx"},
      {activeTitle: "Reading app/globals.css", icon: <FileText />, title: "Read app/globals.css"},
      {
        activeTitle: "Reading components/ui/input.tsx",
        description: "Exports Input and Label",
        icon: <FileText />,
        title: "Read components/ui/input.tsx",
      },
    ],
    title: "Explored 3 files",
  },
  {
    activeTitle: "Editing files",
    steps: [
      {
        activeTitle: "Creating app/login/page.tsx",
        description: "Email and password fields",
        icon: <FilePlus />,
        title: "Created app/login/page.tsx",
      },
      {
        activeTitle: "Updating app/layout.tsx",
        description: "Linked the login page from the header",
        icon: <PencilToSquare />,
        title: "Updated app/layout.tsx",
      },
    ],
    title: "Edited 2 files",
  },
  {
    activeTitle: "Running checks",
    steps: [
      {
        activeTitle: "Running the type check",
        description: "No errors",
        icon: <Terminal />,
        title: "Ran the type check",
      },
      {
        activeTitle: "Running the linter",
        description: "No warnings",
        icon: <Terminal />,
        title: "Ran the linter",
      },
    ],
    title: "Ran 2 checks",
  },
];

// One tick per word, then one per step. A block completes on the tick the next one starts.
const startOf = (groupIndex: number) =>
  THOUGHT.length +
  1 +
  GROUPS.slice(0, groupIndex).reduce((ticks, group) => ticks + group.steps.length, 0);

const LAST_TICK = startOf(GROUPS.length);

const FIRST_WORD_MS = 1200;
const WORD_MS = 80;
const STEP_MS = 900;

// Plays once it is on screen, pausing while off screen.
export function Default(props: Partial<ChainOfThoughtProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [tick, setTick] = useState(0);
  const thoughtStatus = tick > THOUGHT.length ? "complete" : "streaming";

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(!!entry?.isIntersecting));

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || tick === LAST_TICK) return;

    const delay = tick === 0 ? FIRST_WORD_MS : tick < THOUGHT.length ? WORD_MS : STEP_MS;
    const timer = setTimeout(
      () => setTick(shouldReduceMotion ? LAST_TICK : tick + 1),
      shouldReduceMotion ? 0 : delay,
    );

    return () => clearTimeout(timer);
  }, [isVisible, shouldReduceMotion, tick]);

  return (
    <div ref={ref} className="flex w-full flex-col gap-3">
      <Reasoning defaultExpanded collapseDelay={Infinity} duration="2s" status={thoughtStatus}>
        <Reasoning.Trigger />
        <Reasoning.Content>
          <Reasoning.Text>{THOUGHT.slice(0, tick).join("")}</Reasoning.Text>
        </Reasoning.Content>
      </Reasoning>
      {GROUPS.map((group, groupIndex) => {
        const current = tick - startOf(groupIndex);

        if (current < 0) return null;

        const status = current < group.steps.length ? "streaming" : "complete";

        return (
          <Reasoning key={group.title} defaultExpanded collapseDelay={Infinity} status={status}>
            <Reasoning.Trigger>
              <Reasoning.Loader />
              <Reasoning.Label>
                {status === "streaming" ? (
                  <TextShimmer>{group.activeTitle}</TextShimmer>
                ) : (
                  group.title
                )}
              </Reasoning.Label>
              <Reasoning.Indicator />
            </Reasoning.Trigger>
            <Reasoning.Content>
              <ChainOfThought {...props}>
                {group.steps.slice(0, current + 1).map((step, stepIndex) => {
                  const isActive = stepIndex === current;

                  return (
                    <ChainOfThought.Step
                      key={step.title}
                      indicator={step.icon}
                      status={isActive ? "active" : "complete"}
                    >
                      <ChainOfThought.StepTitle>
                        {isActive ? step.activeTitle : step.title}
                      </ChainOfThought.StepTitle>
                      {!isActive && step.description ? (
                        <ChainOfThought.StepDescription>
                          {step.description}
                        </ChainOfThought.StepDescription>
                      ) : null}
                    </ChainOfThought.Step>
                  );
                })}
              </ChainOfThought>
            </Reasoning.Content>
          </Reasoning>
        );
      })}
    </div>
  );
}
