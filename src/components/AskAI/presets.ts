// The questions Ask AI offers as one-click buttons on a multiple-choice
// question. Other chats (an open-ended question, highlighted text, or the
// section the reader is on) start from the message box alone. The panel
// shows a preset's label and sends only its ID; the chat API
// (worker/chat.ts) sends the model the prompt kept here. A stable ID per
// preset lets the API record which preset each message used, and later
// serve saved answers for the most common ones. Change a prompt's wording
// freely, but give it a new ID if it starts asking for something else.

export type Preset = {
  id: string;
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
  /** Whether most of the question's choices are amounts, so a
   *  step-by-step solution helps. */
  calculation: boolean;
};

// A chat starts with three, in this order; the panel offers the rest after
// an answer. A question answered wrong starts with "Why is my answer
// wrong?".
export const PRESETS: Preset[] = [
  {
    id: "mcq-my-answer",
    label: "Why is my answer wrong?",
    prompt:
      "Explain why the choice I picked is wrong: what reasoning leads to it, and what I should do differently next time.",
    when: "wrong",
  },
  {
    id: "mcq-explain-choices",
    label: "Explain why each answer choice is right or wrong",
    prompt:
      "Explain why each answer choice is right or wrong, in detail. Take the choices in the order they are listed. For the correct one, explain why it is right. For each wrong one, name the mistake that leads to it.",
  },
  {
    id: "mcq-concept",
    label: "Explain the underlying concept",
    prompt:
      "Explain the concept this question tests: the idea in plain English, the rule, and how it applies to this question.",
  },
  {
    id: "mcq-steps",
    label: "Walk me through the solution step by step",
    prompt:
      "Walk me through solving this question step by step, the way I should work it on the exam. Show every computation.",
    when: "calculation",
  },
  {
    id: "mcq-remember",
    label: "Help me remember this rule",
    prompt:
      "Give me a short way to remember the rule this question tests: a memory aid, or a contrast with the rule it is most often confused with. Keep it brief.",
    when: "no-calculation",
  },
];

/** How many presets a chat starts with. */
export const FIRST_PRESETS = 3;

/** The presets that apply to a question, in order. */
export function presetsFor(facts: PresetFacts): Preset[] {
  return PRESETS.filter(
    (preset) =>
      !preset.when ||
      (preset.when === "wrong" && facts.wrong) ||
      (preset.when === "calculation" && facts.calculation) ||
      (preset.when === "no-calculation" && !facts.calculation),
  );
}

export function presetById(id: string | null | undefined): Preset | undefined {
  return id ? PRESETS.find((preset) => preset.id === id) : undefined;
}
