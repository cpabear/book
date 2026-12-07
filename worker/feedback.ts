import {
  FEEDBACK_REASONS,
  LIMITS,
  type FeedbackRequest,
} from "../src/components/AskAI/protocol";
import { currentUser } from "./auth";
import type { Env } from "./env";
import { apiError, fromOwnSite, json, readJson } from "./http";

// POST /api/ask-ai/feedback: a reader's thumbs up or down on one of their
// answers, with an optional reason and comment for a thumbs down. A reader
// can change a rating, or take it back with a rating of 0.

export async function handleFeedback(
  request: Request,
  env: Env,
): Promise<Response> {
  if (!fromOwnSite(request, env)) {
    return apiError(403, "origin", "Ask AI only answers the book's own pages.");
  }
  const user = await currentUser(request, env);
  if (!user) return apiError(401, "signin", "Sign in to rate answers.");

  const body = await readJson<FeedbackRequest>(request);
  if (
    !body ||
    typeof body.messageId !== "string" ||
    ![1, -1, 0].includes(body.rating)
  ) {
    return apiError(400, "invalid", "The rating is not valid.");
  }
  const reason =
    typeof body.reason === "string" &&
    (FEEDBACK_REASONS as readonly string[]).includes(body.reason)
      ? body.reason
      : null;
  const comment =
    typeof body.comment === "string" && body.comment.trim()
      ? body.comment.trim().slice(0, LIMITS.comment)
      : null;

  // Only the reader who got the answer can rate it.
  const answer = await env.DB.prepare(
    `select "m"."id" from "ai_message" "m"
     join "ai_conversation" "c" on "c"."id" = "m"."conversation_id"
     where "m"."id" = ?1 and "m"."role" = 'assistant' and "c"."user_id" = ?2`,
  )
    .bind(body.messageId, user.id)
    .first();
  if (!answer) return apiError(404, "not-found", "That answer was not found.");

  if (body.rating === 0) {
    await env.DB.prepare(`delete from "ai_feedback" where "message_id" = ?1`)
      .bind(body.messageId)
      .run();
    return json({ ok: true });
  }

  const now = Date.now();
  await env.DB.prepare(
    `insert into "ai_feedback" ("message_id", "user_id", "rating", "reason", "comment", "created_at", "updated_at")
     values (?1, ?2, ?3, ?4, ?5, ?6, ?6)
     on conflict ("message_id") do update set
       "rating" = excluded."rating", "reason" = excluded."reason",
       "comment" = excluded."comment", "updated_at" = excluded."updated_at"`,
  )
    .bind(
      body.messageId,
      user.id,
      body.rating,
      body.rating === -1 ? reason : null,
      body.rating === -1 ? comment : null,
      now,
    )
    .run();
  return json({ ok: true });
}
