// The questions Ask AI offers as one-click buttons. The panel shows a
// preset's label and sends only its ID; the chat API (worker/chat.ts) sends
// the model the prompt kept here. A stable ID per preset lets the API record
// which preset each message used, and later serve saved answers for the most
// common ones. Change a prompt's wording freely, but give it a new ID if it
// starts asking for something else.

export type PresetScope =
  /** A multiple-choice question the reader opened Ask AI from. */
  | "multiple-choice"
  /** An open-ended practice question or a review exercise. */
  | "problem"
  /** Text the reader highlighted in the chapter. */
  | "highlight"
  /** The chapter section the reader is reading. */
  | "page";

export type Preset = {
  id: string;
  scope: PresetScope;
  label: string;
  prompt: string;
  /** Show only before the reader answers, or only after a wrong answer. */
  when?: "unanswered" | "wrong";
};

export const PRESETS: Preset[] = [
  {
    id: "mcq-explain-choices",
    scope: "multiple-choice",
    label: "Explain why each answer choice is right or wrong",
    prompt:
      "Explain why each answer choice is right or wrong, in detail. Take the choices in the order they are listed. For the correct one, explain why it is right. For each wrong one, name the mistake that leads to it.",
  },
  {
    id: "mcq-concept",
    scope: "multiple-choice",
    label: "Explain the underlying concept",
    prompt:
      "Explain the concept this question tests: the idea in plain English, the rule, and how it applies to this question.",
  },
  {
    id: "mcq-steps",
    scope: "multiple-choice",
    label: "Walk me through the solution step by step",
    prompt:
      "Walk me through solving this question step by step, the way I should work it on the exam. Show every computation.",
  },
  {
    id: "mcq-my-answer",
    scope: "multiple-choice",
    label: "Why is my answer wrong?",
    prompt:
      "Explain why the choice I picked is wrong: what reasoning leads to it, and what I should do differently next time.",
    when: "wrong",
  },
  {
    id: "mcq-hint",
    scope: "multiple-choice",
    label: "Give me a hint",
    prompt:
      "Give me a hint that points me in the right direction without revealing the answer or ruling out any choice.",
    when: "unanswered",
  },
  {
    id: "mcq-similar",
    scope: "multiple-choice",
    label: "Give me a similar question to practice",
    prompt:
      "Write one new multiple-choice question that tests the same point with different facts, in the style of the CPA exam, with four choices. Do not give the answer or any explanation until I reply with my answer.",
  },
  {
    id: "problem-hint",
    scope: "problem",
    label: "Give me a hint",
    prompt:
      "Give me a hint for this question that points me in the right direction without giving away the answer.",
  },
  {
    id: "problem-solution",
    scope: "problem",
    label: "Explain the solution step by step",
    prompt:
      "Explain the solution to this question step by step. Show every computation and say which rule each step applies.",
  },
  {
    id: "problem-concept",
    scope: "problem",
    label: "Explain the underlying concept",
    prompt:
      "Explain the concept this question tests: the idea in plain English, the rule, and how it applies here.",
  },
  {
    id: "highlight-explain",
    scope: "highlight",
    label: "Explain the highlighted text",
    prompt:
      "Explain the text I highlighted in plain English, and how it fits into the section around it.",
  },
  {
    id: "highlight-example",
    scope: "highlight",
    label: "Give me an example of this",
    prompt:
      "Give me a short worked example, with round numbers, of the rule in the text I highlighted.",
  },
  {
    id: "page-explain",
    scope: "page",
    label: "Explain this section in plain English",
    prompt:
      "Explain the section I am reading in plain English, then state its key rules precisely.",
  },
  {
    id: "page-example",
    scope: "page",
    label: "Give me a worked example",
    prompt:
      "Give me a short worked example, with round numbers, of the main rule in the section I am reading.",
  },
  {
    id: "page-traps",
    scope: "page",
    label: "What are the common traps here?",
    prompt:
      "What mistakes do candidates commonly make on the topic of the section I am reading, and how do I avoid them?",
  },
];

export function presetById(id: string | null | undefined): Preset | undefined {
  return id ? PRESETS.find((preset) => preset.id === id) : undefined;
}
