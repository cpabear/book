import { betterAuth, type BetterAuthOptions } from "better-auth";
import { admin } from "better-auth/plugins";
import { waitUntil } from "cloudflare:workers";
import type { Provider } from "../src/components/AskAI/protocol";
import type { Env } from "./env";
import { hostPatterns } from "./http";
import { adminEmails, DEFAULT_PLAN, type Member } from "./plans";

// Sign-in with better-auth, stored in D1. Readers sign in with Google or
// GitHub; the panel (src/components/AskAI) calls better-auth's routes under
// /api/auth/ on the same domain, so the session is a first-party cookie.
//
// Each OAuth app needs its callback URL registered:
//   https://book.cpabear.com/api/auth/callback/google
//   https://book.cpabear.com/api/auth/callback/github
// and, for local development, the same paths on http://localhost:3030.

/** The providers whose client ID and secret are set. */
export function configuredProviders(env: Env): Provider[] {
  const providers: Provider[] = [];
  if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) providers.push("google");
  if (env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET) providers.push("github");
  return providers;
}

function createAuth(env: Env) {
  const socialProviders: BetterAuthOptions["socialProviders"] = {};
  if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) {
    socialProviders.google = {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      // Always show Google's account chooser, so a reader with several
      // Google accounts picks one.
      prompt: "select_account",
    };
  }
  if (env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET) {
    socialProviders.github = {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    };
  }

  return betterAuth({
    appName: "CPA Bear Book",
    // better-auth talks to D1 directly through its built-in Kysely dialect.
    database: env.DB,
    secret: env.BETTER_AUTH_SECRET,
    // The site is served at one production host, and previews at
    // workers.dev hosts; the base URL is whichever of them the request came
    // to.
    baseURL: { allowedHosts: hostPatterns(env), protocol: "auto" },
    basePath: "/api/auth",
    socialProviders,
    user: {
      additionalFields: {
        // The membership plan (worker/plans.ts). Readers cannot set it.
        plan: {
          type: "string",
          required: false,
          defaultValue: DEFAULT_PLAN,
          input: false,
        },
      },
    },
    // Roles ("user" or "admin") and bans, with endpoints under
    // /api/auth/admin/ that only admins may call.
    plugins: [admin({ defaultRole: "user", adminRoles: ["admin"] })],
    databaseHooks: {
      session: {
        create: {
          // Make a reader listed in ADMIN_EMAILS an admin when they sign in,
          // once their email is verified. Taking an address off the list
          // does not demote anyone: change their role instead.
          before: async (session) => {
            await promoteListedAdmin(env, session.userId);
          },
        },
      },
    },
    session: {
      // Keep sessions for 30 days, and refresh them once a day of use.
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
      // Check most requests against a signed cookie instead of D1.
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    advanced: {
      // Workers send the visitor's address in cf-connecting-ip, not
      // x-forwarded-for.
      ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
      backgroundTasks: { handler: waitUntil },
    },
    telemetry: { enabled: false },
  });
}

export type Auth = ReturnType<typeof createAuth>;

// One instance per isolate: the bindings object stays the same between
// requests, and better-auth sets itself up lazily.
const instances = new WeakMap<Env, Auth>();

export function getAuth(env: Env): Auth {
  let auth = instances.get(env);
  if (!auth) {
    auth = createAuth(env);
    instances.set(env, auth);
  }
  return auth;
}

async function promoteListedAdmin(env: Env, userId: string): Promise<void> {
  const emails = adminEmails(env);
  if (emails.length === 0) return;
  await env.DB.prepare(
    `update "user" set "role" = 'admin'
     where "id" = ?1 and "role" <> 'admin' and "emailVerified" = 1
       and lower("email") in (select value from json_each(?2))`,
  )
    .bind(userId, JSON.stringify(emails))
    .run();
}

export type SessionUser = Member & { name: string; image: string | null };

/** The signed-in reader, or null. */
export async function currentUser(
  request: Request,
  env: Env,
): Promise<SessionUser | null> {
  if (!env.BETTER_AUTH_SECRET) return null;
  const session = await getAuth(env).api.getSession({
    headers: request.headers,
  });
  if (!session) return null;
  const { id, name, email, emailVerified, image, role, plan } = session.user;
  return {
    id,
    name,
    email,
    emailVerified,
    image: image ?? null,
    role: role ?? null,
    plan: plan ?? null,
  };
}
