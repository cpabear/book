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
  /** Show only after a wrong answer, only for a question worked with
   *  numbers, or only for one that is not. */
  when?: "wrong" | "calculation" | "no-calculation";
};

/** What decides which presets a question gets. */
export type PresetFacts = {
  /** Whether the reader picked a wrong choice. */
  wrong: boolean;
  /** Whether the question is worked with numbers (its choices or its
   *  answer are amounts), so a step-by-step solution helps. */
  calculation: boolean;
};

// Each scope offers three to start with, in this order; the panel offers
// the rest after an answer. A multiple-choice question answered wrong
// starts with "Why is my answer wrong?".
export const PRESETS: Preset[] = [
  {
    id: "mcq-my-answer",
    scope: "multiple-choice",
    label: "Why is my answer wrong?",
    prompt:
      "Explain why the choice I picked is wrong: what reasoning leads to it, and what I should do differently next time.",
    when: "wrong",
  },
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
    when: "calculation",
  },
  {
    id: "mcq-remember",
    scope: "multiple-choice",
    label: "Help me remember this rule",
    prompt:
      "Give me a short way to remember the rule this question tests: a memory aid, or a contrast with the rule it is most often confused with. Keep it brief.",
    when: "no-calculation",
  },
  {
    id: "problem-solution",
    scope: "problem",
    label: "Explain the solution step by step",
    prompt:
      "Explain the solution to this question step by step. Show every computation and say which rule each step applies.",
    when: "calculation",
  },
  {
    id: "problem-answer",
    scope: "problem",
    label: "Explain the answer in plain English",
    prompt:
      "Explain the book's answer to this question in plain English: what it says, and why it is right.",
    when: "no-calculation",
  },
  {
    id: "problem-concept",
    scope: "problem",
    label: "Explain the underlying concept",
    prompt:
      "Explain the concept this question tests: the idea in plain English, the rule, and how it applies here.",
  },
  {
    id: "problem-mistakes",
    scope: "problem",
    label: "What mistakes do candidates make here?",
    prompt:
      "What mistakes do candidates commonly make on a question like this one, and how do I avoid them?",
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
    id: "highlight-exam",
    scope: "highlight",
    label: "How is this tested on the exam?",
    prompt:
      "How does the CPA exam test the rule in the text I highlighted? Describe the kind of question it shows up in, and the trap to watch for.",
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

/** How many presets a chat starts with. */
export const FIRST_PRESETS = 3;

/** The presets that apply to a scope, in order. */
export function presetsFor(scope: PresetScope, facts: PresetFacts): Preset[] {
  return PRESETS.filter(
    (preset) =>
      preset.scope === scope &&
      (!preset.when ||
        (preset.when === "wrong" && facts.wrong) ||
        (preset.when === "calculation" && facts.calculation) ||
        (preset.when === "no-calculation" && !facts.calculation)),
  );
}

export function presetById(id: string | null | undefined): Preset | undefined {
  return id ? PRESETS.find((preset) => preset.id === id) : undefined;
}
