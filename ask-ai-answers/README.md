# Saved answers for Ask AI

This folder holds Ask AI's saved answers: an answer, written in advance, to each suggested question about each multiple-choice question. When a reader picks a suggested question that has a saved answer, the panel plays it back at once, a few words at a time like a live answer, with no call to the Claude API, nothing written to D1, and nothing taken from the reader's daily limit. If the reader then asks a live question in the same chat, the Worker records the saved answers they played with it, so the model sees them. Questions with no saved answer, and every question a reader types, get a live answer as before.

There is one file per question, in its exam section's folder: `far/MCQ-FAR-00012.json`. `npm run write-ask-ai-answers` writes them (see `scripts/write-ask-ai-answers.ts`); do not edit them by hand. It can ask the Claude API for them, or file answers written elsewhere, such as in a Claude Code session, with `--import`: a Markdown file that names each answer's question and suggested question in comments, with its follow-up questions after it (the script's header shows the format). Either way, the script checks each answer and gives it its ID and version.

Each suggested question has one answer per question. "Why is my answer wrong?" depends on the reader's pick, so its saved answer is written for every reader at once: it walks through each wrong choice, the mistake behind it, and what to do next time, so the reader finds theirs (`savedPrompt` in `src/components/AskAI/presets.ts` is the question it answers). The answers so far cover the FAR chapter Financial Reporting Foundations (`far-introduction`), written in a Claude Code session (`"model": "claude-code"`).

```json
{
  "question": "MCQ-FAR-00012",
  "hash": "the question's hash in refs.json when its answers were written",
  "answers": [
    {
      "id": "MCQ-FAR-00012.mcq-explain-choices.v1",
      "preset": "mcq-explain-choices",
      "text": "The answer, in Markdown, as the model wrote it.",
      "followups": ["Three follow-up questions the panel suggests next."],
      "model": "who wrote it: a model ID, or claude-code",
      "written": "2026-12-10"
    }
  ],
  "versions": { "MCQ-FAR-00012.mcq-explain-choices": 1 }
}
```

- **IDs.** Each answer's ID names its question, its suggested question, and a version: `MCQ-FAR-00012.mcq-explain-choices.v1`. A suggested question marked `byChoice` in `presets.ts` would have an answer for each wrong choice instead, numbered from 1 as the choices appear (`MCQ-FAR-00012.mcq-my-answer.choice-2.v1` for a reader who picked the second choice, with `picked` 1 in the file, counting from 0); none is marked for now. Ratings of saved answers are kept in D1 by this ID (`ai_saved_feedback`), so an ID is never reused: when an answer is written again, it gets the next version, which `versions` keeps even after the answer is gone.
- **When a question changes.** The build serves a file only while its `hash` matches the question's current hash, so a reader never gets an answer to an older version of a question. Until the script writes new answers, a changed question's suggested questions get live answers, and the build lists it.
- **What the build serves.** `plugins/ask-ai-context.ts` checks each file and writes the answers, without `hash`, `written`, or `versions`, to `/ask-ai-context/answers/mcq-far-00012.json`. A malformed file or answer fails a production build.
