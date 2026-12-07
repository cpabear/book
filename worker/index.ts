import { API, type Status } from "../src/components/AskAI/protocol";
import { configuredProviders, currentUser, getAuth } from "./auth";
import { handleChat, isAvailable } from "./chat";
import { emailConfigured } from "./email";
import type { Env } from "./env";
import { handleFeedback } from "./feedback";
import { apiError, json, onOwnHost } from "./http";
import { isAdmin, planOf, questionLimit } from "./plans";
import { readUsage } from "./usage";

// The book's Worker. Static assets serve every page; wrangler.jsonc sends
// only /api/* here (run_worker_first), for Ask AI:
//
//   /api/auth/*           sign-in with Google, GitHub, or an email and
//                         password (better-auth)
//   /api/ask-ai/status    whether Ask AI is set up, the reader, and their
//                         questions left today
//   /api/ask-ai/chat      ask a question; the answer streams back
//   /api/ask-ai/feedback  rate an answer
//
// See "Ask AI" in AGENTS.md for the setup.

async function handleStatus(request: Request, env: Env): Promise<Response> {
  const available = isAvailable(request, env);
  const user = available ? await currentUser(request, env) : null;
  const status: Status = {
    available,
    providers: available ? configuredProviders(env) : [],
    email: available && emailConfigured(env),
    limit: questionLimit(null, env) ?? 0,
    user: user
      ? {
          name: user.name,
          email: user.email,
          image: user.image,
          plan: planOf(user),
          admin: isAdmin(user, env),
        }
      : null,
    usage: user ? await readUsage(env, user.id, questionLimit(user, env)) : null,
  };
  return json(status);
}

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const { pathname } = new URL(request.url);
    try {
      if (pathname.startsWith("/api/auth/")) {
        if (!env.BETTER_AUTH_SECRET || !onOwnHost(request, env)) {
          return apiError(503, "unavailable", "Sign-in is not set up yet.");
        }
        return await getAuth(env).handler(request);
      }
      if (pathname === API.status && request.method === "GET") {
        return await handleStatus(request, env);
      }
      if (pathname === API.chat && request.method === "POST") {
        return await handleChat(request, env, ctx);
      }
      if (pathname === API.feedback && request.method === "POST") {
        return await handleFeedback(request, env);
      }
      return apiError(404, "not-found", "Not found.");
    } catch (error) {
      console.error("Ask AI: request failed", error);
      return apiError(500, "server", "Something went wrong. Try again.");
    }
  },
} satisfies ExportedHandler<Env>;
