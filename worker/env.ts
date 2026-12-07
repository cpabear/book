/** The Worker's bindings, from wrangler.jsonc, and its secrets. */
export interface Env {
  /** The static build of the book. */
  ASSETS: Fetcher;
  DB: D1Database;

  /** The Claude model that answers, such as "claude-haiku-5-5". */
  AI_MODEL: string;
  /** Questions a reader on the free plan may ask per day (UTC). */
  AI_DAILY_LIMIT: string;
  /** Comma-separated hosts that sign-in accepts as the site's own address,
   *  such as "book.cpabear.com" or "*.workers.dev". */
  AUTH_HOSTS: string;

  // Secrets. Ask AI reports itself unavailable until the API key, the auth
  // secret, and at least one sign-in provider are set.
  ANTHROPIC_API_KEY?: string;
  /** A random string of at least 32 characters that signs sessions. */
  BETTER_AUTH_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
  /** Comma-separated emails of the book's admins, who have no daily limit.
   *  A secret rather than a var, so the addresses stay out of the repo. */
  ADMIN_EMAILS?: string;

  /** Resend's API key, for verification and password reset emails. Email
   *  and password sign-in is off until it is set (worker/email.ts). */
  RESEND_API_KEY?: string;
  /** The sender, on a domain verified in Resend, such as
   *  "CPA Bear Book <no-reply@cpabear.com>". */
  EMAIL_FROM?: string;

  /** For local testing only: another address for the Claude API, such as a
   *  mock server. Leave it unset in production. */
  ANTHROPIC_BASE_URL?: string;
  /** For local testing only: "1" prints each email's link to the console
   *  instead of sending it. */
  EMAIL_LOG?: string;
}
