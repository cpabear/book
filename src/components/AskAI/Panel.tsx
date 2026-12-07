import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import clsx from "clsx";
import { useLocation } from "@docusaurus/router";
import { Drawer } from "@base-ui/react/drawer";
import {
  ArrowUp,
  BookOpen,
  Check,
  Copy,
  Quote,
  ScrollText,
  Sparkles,
  Square,
  SquarePen,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import Answer from "./Answer";
import { PRESETS, type Preset, type PresetScope } from "./presets";
import { FEEDBACK_REASONS, LIMITS, type Provider } from "./protocol";
import { currentSection, headingTitle } from "./page";
import {
  ASK_AI_NAME,
  answerTo,
  ask,
  closeAskAI,
  closeFeedback,
  dismissNotice,
  newChat,
  openAskAI,
  rate,
  removeQuestion,
  removeQuote,
  setDraft,
  signIn,
  signOut,
  stop,
  useAskAI,
  type AskState,
  type AssistantMessage,
  type UserMessage,
} from "./store";
import styles from "./panel.module.css";

// The Ask AI panel. On desktop it sits along the right edge, below the
// navbar, and custom.css hides the sidebar and the table of contents to make
// room (see the data-ask-ai-panel attribute in Root.tsx). On phones it is a bottom
// sheet, like the reader settings. Both hold the same chat.

const PHONE_QUERY = "(max-width: 996px)";

function useIsPhone(): boolean {
  return useSyncExternalStore(
    (listener) => {
      const query = window.matchMedia(PHONE_QUERY);
      query.addEventListener("change", listener);
      return () => query.removeEventListener("change", listener);
    },
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

export default function Panel(): React.JSX.Element {
  const phone = useIsPhone();
  const { open } = useAskAI();
  return phone ? <Sheet open={open} /> : <Aside open={open} />;
}

/* Desktop */

function Aside({ open }: { open: boolean }): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);

  // The panel starts where the navbar ends, which moves while the
  // announcement bar above it scrolls away.
  useEffect(() => {
    if (!open) return;
    const panel = ref.current;
    const navbar = document.querySelector(".navbar");
    if (!panel || !navbar) return;
    let frame = 0;
    const place = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bottom = Math.max(0, navbar.getBoundingClientRect().bottom);
        panel.style.setProperty("--ask-ai-top", `${bottom}px`);
      });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(document.body);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", place);
    };
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    closeAskAI();
    document
      .querySelector<HTMLElement>('[aria-controls="ask-ai-panel"]')
      ?.focus();
  };

  return (
    <aside
      ref={ref}
      id="ask-ai-panel"
      className={styles.aside}
      aria-label={ASK_AI_NAME}
      hidden={!open}
      onKeyDown={onKeyDown}
    >
      <Chat phone={false} />
    </aside>
  );
}

/* Phones */

function Sheet({ open }: { open: boolean }): React.JSX.Element {
  return (
    <Drawer.Root
      open={open}
      onOpenChange={(next) => (next ? openAskAI({ focus: false }) : closeAskAI())}
    >
      <Drawer.Portal>
        <Drawer.Backdrop className={styles.backdrop} />
        <Drawer.Viewport className={styles.viewport}>
          <Drawer.Popup className={styles.sheet} id="ask-ai-panel">
            <div className={styles.handle} aria-hidden="true" />
            <Drawer.Content className={styles.sheetContent}>
              <Chat phone />
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

/* The chat */

function IconButton({
  label,
  onClick,
  disabled,
  pressed,
  className,
  children,
}: {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  pressed?: boolean;
  className?: string;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <button
      type="button"
      className={clsx(styles.iconButton, className)}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Chat({ phone }: { phone: boolean }): React.JSX.Element {
  const s = useAskAI();
  const Title = phone ? Drawer.Title : "h2";
  const empty = s.messages.length === 0 && !s.question && s.quotes.length === 0;
  const signedIn = Boolean(s.status?.available && s.status.user);

  return (
    <div className={styles.chat}>
      <header className={styles.header}>
        <Title className={styles.title}>
          <Sparkles aria-hidden="true" />
          {ASK_AI_NAME}
        </Title>
        <div className={styles.headerActions}>
          {signedIn ? (
            <IconButton label="New chat" onClick={newChat} disabled={empty}>
              <SquarePen aria-hidden="true" />
            </IconButton>
          ) : null}
          {phone ? (
            <Drawer.Close
              className={styles.iconButton}
              aria-label={`Close ${ASK_AI_NAME}`}
            >
              <X aria-hidden="true" />
            </Drawer.Close>
          ) : (
            <IconButton label={`Close ${ASK_AI_NAME}`} onClick={closeAskAI}>
              <X aria-hidden="true" />
            </IconButton>
          )}
        </div>
      </header>
      <Body state={s} phone={phone} />
    </div>
  );
}

function Body({ state, phone }: { state: AskState; phone: boolean }): React.JSX.Element {
  if (!state.status) {
    return (
      <div className={styles.center}>
        {state.statusState === "error" ? (
          <p className={styles.quiet}>
            {ASK_AI_NAME} is not available right now. Try again later.
          </p>
        ) : (
          <p className={clsx(styles.quiet, styles.thinking)}>Loading</p>
        )}
      </div>
    );
  }
  if (!state.status.available) {
    return (
      <div className={styles.center}>
        <p className={styles.quiet}>
          {ASK_AI_NAME} is not available right now. Try again later.
        </p>
      </div>
    );
  }
  if (!state.status.user) return <SignIn state={state} />;
  return <Conversation state={state} phone={phone} />;
}

/* Signing in */

const PROVIDER_NAMES: Record<Provider, string> = {
  google: "Google",
  github: "GitHub",
};

function ProviderLogo({ provider }: { provider: Provider }): React.JSX.Element {
  if (provider === "google") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
      />
    </svg>
  );
}

function SignIn({ state }: { state: AskState }): React.JSX.Element {
  const status = state.status!;
  const [pending, setPending] = useState<Provider | null>(null);
  return (
    <div className={styles.scroll}>
      <div className={styles.signIn}>
        <h3 className={styles.signInTitle}>Sign in to ask questions</h3>
        <p className={styles.lead}>
          {ASK_AI_NAME} explains the book's rules and practice questions, using
          the chapter you are reading. It is free, for up to {status.limit}{" "}
          questions a day.
        </p>
        <Attachments state={state} removable={false} />
        <div className={styles.providers}>
          {status.providers.map((provider) => (
            <button
              key={provider}
              type="button"
              className={styles.providerButton}
              disabled={pending !== null}
              onClick={() => {
                setPending(provider);
                void signIn(provider).finally(() => setPending(null));
              }}
            >
              <ProviderLogo provider={provider} />
              Continue with {PROVIDER_NAMES[provider]}
            </button>
          ))}
        </div>
        {state.notice ? <p className={styles.error}>{state.notice.message}</p> : null}
        <p className={styles.fine}>
          Your questions and {ASK_AI_NAME}'s answers are saved to improve it.
        </p>
      </div>
    </div>
  );
}

/* Suggested questions */

function suggestions(state: AskState, hasChapter: boolean): Preset[] {
  let scope: PresetScope | null = null;
  if (state.quotes.length > 0) scope = "highlight";
  else if (state.question && (!state.questionSent || state.messages.length === 0)) {
    scope = state.question.kind;
  } else if (state.messages.length === 0 && hasChapter) scope = "page";
  if (!scope) return [];
  const answer = state.question ? answerTo(state.question.id) : null;
  return PRESETS.filter(
    (preset) =>
      preset.scope === scope &&
      (!preset.when ||
        (preset.when === "unanswered"
          ? answer?.picked == null
          : answer?.correct === false)),
  );
}

function Suggestions({
  presets,
  disabled,
}: {
  presets: Preset[];
  disabled: boolean;
}): React.JSX.Element | null {
  if (presets.length === 0) return null;
  return (
    <ul className={styles.suggestions} aria-label="Suggested questions">
      {presets.map((preset) => (
        <li key={preset.id}>
          <button
            type="button"
            className={styles.suggestion}
            disabled={disabled}
            onClick={() => void ask({ presetId: preset.id })}
          >
            {preset.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

/* Where the reader is */

/** The section the reader is reading, kept up to date as they scroll and
 *  move between pages, or the chapter's title in its opening. */
function useReading(): { title: string | null; hasChapter: boolean } {
  const location = useLocation();
  const [reading, setReading] = useState<{ title: string | null; hasChapter: boolean }>({
    title: null,
    hasChapter: false,
  });
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const chapter = document.querySelector("article .markdown");
        const section = currentSection();
        const title =
          (section && headingTitle(section)) ||
          chapter?.querySelector("h1")?.textContent?.trim() ||
          null;
        setReading((previous) =>
          previous.title === title && previous.hasChapter === Boolean(chapter)
            ? previous
            : { title, hasChapter: Boolean(chapter) },
        );
      });
    };
    update();
    // The new page renders just after the location changes.
    const timer = window.setTimeout(update, 150);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", update);
    };
  }, [location.pathname]);
  return reading;
}

/* The conversation */

function Conversation({ state, phone }: { state: AskState; phone: boolean }): React.JSX.Element {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stick = useRef(true);
  const reading = useReading();
  const presets = suggestions(state, reading.hasChapter);
  const count = state.messages.length;

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
  };

  // A new question scrolls to the bottom; an answer coming in keeps the
  // view at the bottom only if the reader has not scrolled up to read.
  const last = state.messages[count - 1];
  useLayoutEffect(() => {
    stick.current = true;
  }, [count]);
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [count, last?.role === "assistant" ? last.text : null, state.notice]);

  return (
    <>
      <div className={styles.scroll} ref={scrollRef} onScroll={onScroll}>
        {count === 0 ? (
          <div className={styles.intro}>
            <p className={styles.lead}>
              Ask about anything in the book. {ASK_AI_NAME} reads the section
              you are on, and any question or passage you add. Select text in a
              chapter to ask about it.
            </p>
            <Suggestions presets={presets} disabled={state.busy} />
          </div>
        ) : (
          <div className={styles.messages}>
            {state.messages.map((message) =>
              message.role === "user" ? (
                <UserBubble key={message.key} message={message} />
              ) : (
                <AnswerBlock key={message.key} message={message} phone={phone} />
              ),
            )}
          </div>
        )}
      </div>
      <Composer
        state={state}
        phone={phone}
        reading={reading.title}
        presets={count > 0 ? presets : []}
      />
    </>
  );
}

function UserBubble({ message }: { message: UserMessage }): React.JSX.Element {
  return (
    <div className={styles.userTurn}>
      {message.question ? (
        <span className={styles.attachmentLabel}>
          <ScrollText aria-hidden="true" />
          {message.question.label}
        </span>
      ) : null}
      {message.quotes.map((quote) => (
        <blockquote key={quote.key} className={styles.sentQuote}>
          {quote.text}
        </blockquote>
      ))}
      <div className={styles.userText}>{message.text}</div>
    </div>
  );
}

function AnswerBlock({
  message,
  phone,
}: {
  message: AssistantMessage;
  phone: boolean;
}): React.JSX.Element {
  return (
    <div className={styles.answerTurn}>
      {message.state === "thinking" ? (
        <p className={clsx(styles.quiet, styles.thinking)}>Thinking</p>
      ) : message.text ? (
        <Answer
          text={message.text}
          streaming={message.state === "streaming"}
          onNavigate={phone ? closeAskAI : undefined}
        />
      ) : null}
      {message.state === "stopped" ? <p className={styles.quiet}>Stopped.</p> : null}
      {message.state === "refusal" ? (
        <p className={styles.quiet}>
          {ASK_AI_NAME} can't help with that one. Try a question about the
          book's topics.
        </p>
      ) : null}
      {message.state === "error" ? <p className={styles.error}>{message.error}</p> : null}
      {message.id && (message.state === "done" || message.state === "stopped") ? (
        <AnswerActions message={message} />
      ) : null}
    </div>
  );
}

function AnswerActions({ message }: { message: AssistantMessage }): React.JSX.Element {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: nothing to do.
    }
  };
  return (
    <>
      <div className={styles.actions}>
        <IconButton label={copied ? "Copied" : "Copy answer"} onClick={() => void copy()}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </IconButton>
        <IconButton
          label="Good answer"
          pressed={message.rating === 1}
          className={message.rating === 1 ? styles.rated : undefined}
          onClick={() => void rate(message.key, message.rating === 1 ? 0 : 1)}
        >
          <ThumbsUp aria-hidden="true" />
        </IconButton>
        <IconButton
          label="Bad answer"
          pressed={message.rating === -1}
          className={message.rating === -1 ? styles.rated : undefined}
          onClick={() => void rate(message.key, message.rating === -1 ? 0 : -1)}
        >
          <ThumbsDown aria-hidden="true" />
        </IconButton>
      </div>
      {message.feedback === "asking" ? <FeedbackForm message={message} /> : null}
      {message.feedback === "sent" ? (
        <p className={styles.quiet}>Thanks for the feedback.</p>
      ) : null}
    </>
  );
}

function FeedbackForm({ message }: { message: AssistantMessage }): React.JSX.Element {
  const [reason, setReason] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  return (
    <div className={styles.feedback}>
      <p className={styles.feedbackPrompt}>What was wrong with it?</p>
      <div className={styles.reasons}>
        {FEEDBACK_REASONS.map((item) => (
          <button
            key={item}
            type="button"
            className={styles.chipButton}
            aria-pressed={reason === item}
            onClick={() => setReason(reason === item ? null : item)}
          >
            {item}
          </button>
        ))}
      </div>
      <textarea
        className={styles.feedbackComment}
        rows={2}
        maxLength={LIMITS.comment}
        placeholder="Add a comment (optional)"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
      />
      <div className={styles.feedbackButtons}>
        <button
          type="button"
          className={styles.textButton}
          onClick={() => closeFeedback(message.key)}
        >
          Skip
        </button>
        <button
          type="button"
          className={styles.primaryButton}
          disabled={!reason && !comment.trim()}
          onClick={() =>
            void rate(message.key, -1, {
              reason: reason ?? undefined,
              comment: comment.trim() || undefined,
            })
          }
        >
          Send
        </button>
      </div>
    </div>
  );
}

/* Attachments and the message box */

function Attachments({
  state,
  removable = true,
  reading = null,
}: {
  state: AskState;
  removable?: boolean;
  reading?: string | null;
}): React.JSX.Element | null {
  const question = state.question && !state.questionSent ? state.question : null;
  if (!reading && !question && state.quotes.length === 0) return null;
  return (
    <div className={styles.attachments}>
      {reading ? (
        <span className={styles.reading} title="The section you are reading">
          <BookOpen aria-hidden="true" />
          <span className={styles.chipText}>{reading}</span>
        </span>
      ) : null}
      {question ? (
        <span className={styles.chip}>
          <ScrollText aria-hidden="true" />
          <span className={styles.chipText}>{question.label}</span>
          {removable ? (
            <button
              type="button"
              className={styles.chipRemove}
              aria-label={`Remove ${question.label}`}
              onClick={removeQuestion}
            >
              <X aria-hidden="true" />
            </button>
          ) : null}
        </span>
      ) : null}
      {state.quotes.map((quote) => (
        <span key={quote.key} className={styles.chip} title={quote.text}>
          <Quote aria-hidden="true" />
          <span className={styles.chipText}>{quote.text}</span>
          {removable ? (
            <button
              type="button"
              className={styles.chipRemove}
              aria-label="Remove the highlighted text"
              onClick={() => removeQuote(quote.key)}
            >
              <X aria-hidden="true" />
            </button>
          ) : null}
        </span>
      ))}
    </div>
  );
}

function resetTime(resetsAt: string): string {
  return new Date(resetsAt).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function Composer({
  state,
  phone,
  reading,
  presets,
}: {
  state: AskState;
  phone: boolean;
  reading: string | null;
  presets: Preset[];
}): React.JSX.Element {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const usage = state.status?.usage ?? null;
  // Null when signed out or with no daily limit (admins).
  const left =
    usage && usage.limit !== null ? Math.max(0, usage.limit - usage.used) : null;

  useEffect(() => {
    if (!phone && state.open) inputRef.current?.focus();
  }, [state.focusRequest, state.open, phone]);

  // The box grows with its text, up to about eight lines.
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 192)}px`;
  }, [state.draft]);

  const submit = () => {
    if (!state.busy && state.draft.trim()) void ask({ text: state.draft });
  };
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className={styles.composer}>
      {state.notice ? (
        <div className={styles.notice} role="status">
          <span>
            {state.notice.message}
            {state.notice.kind === "limit" && usage
              ? ` More questions at ${resetTime(usage.resetsAt)}.`
              : null}
          </span>
          {state.notice.kind === "too-long" || state.notice.kind === "ended" ? (
            <button type="button" className={styles.textButton} onClick={newChat}>
              New chat
            </button>
          ) : (
            <IconButton label="Dismiss" onClick={dismissNotice}>
              <X aria-hidden="true" />
            </IconButton>
          )}
        </div>
      ) : null}
      <Suggestions presets={presets} disabled={state.busy} />
      <Attachments state={state} reading={reading} />
      <div className={styles.inputBox}>
        <textarea
          ref={inputRef}
          className={styles.input}
          rows={1}
          maxLength={LIMITS.message}
          placeholder={state.messages.length ? "Ask a follow-up" : "Ask a question"}
          aria-label="Your question"
          value={state.draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          data-base-ui-swipe-ignore="y"
        />
        {state.busy ? (
          <button
            type="button"
            className={clsx(styles.send, styles.stop)}
            aria-label="Stop the answer"
            title="Stop"
            onClick={stop}
          >
            <Square aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className={styles.send}
            aria-label="Send"
            title="Send"
            disabled={!state.draft.trim() || left === 0}
            onClick={submit}
          >
            <ArrowUp aria-hidden="true" />
          </button>
        )}
      </div>
      <div className={styles.footnote}>
        <span>
          {left === null
            ? "Answers can be wrong. Check them against the chapter."
            : left === 0
              ? `No questions left today. More at ${resetTime(usage!.resetsAt)}.`
              : `${left} of ${usage!.limit ?? 0} questions left today. Answers can be wrong.`}
        </span>
        <button type="button" className={styles.textButton} onClick={() => void signOut()}>
          Sign out
        </button>
      </div>
    </div>
  );
}
