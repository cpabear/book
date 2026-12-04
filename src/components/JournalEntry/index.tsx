import React, { useEffect, useId, useRef, useState } from "react";
import styles from "./styles.module.css";
import clsx from "clsx";

// Account types, keyed by the code an author appends to an account name in
// brackets, such as `Cash[a]`. The label appears when a reader hovers over,
// focuses, or taps the account name. Keep this table in sync with AGENTS.md.
const ACCOUNT_TYPES = {
  // Balance sheet
  a: "Asset",
  ca: "Contra-asset",
  l: "Liability",
  cl: "Contra-liability",
  e: "Equity",
  ce: "Contra-equity",
  // Income statement and comprehensive income
  r: "Revenue",
  cr: "Contra-revenue",
  x: "Expense",
  cx: "Contra-expense",
  g: "Gain",
  lo: "Loss",
  oci: "Other comprehensive income",
  // Temporary accounts that collect amounts and are then closed out
  clr: "Clearing account",
  var: "Variance account",
  // State and local governments (GASB)
  do: "Deferred outflow of resources",
  di: "Deferred inflow of resources",
  xp: "Expenditure",
  ofs: "Other financing source",
  ofu: "Other financing use",
  tr: "Transfer",
  bud: "Budgetary account",
  add: "Addition",
  ded: "Deduction",
} as const;

type AccountTypeCode = keyof typeof ACCOUNT_TYPES;

const isAccountTypeCode = (code: string): code is AccountTypeCode =>
  Object.prototype.hasOwnProperty.call(ACCOUNT_TYPES, code);

// One line item in the journal
interface Entry {
  account: string;
  amount: number;
  isDebitRow: boolean;
  isCreditRow: boolean;
  // For example "Asset", or "Asset or liability" for `[a/l]`
  accountType?: string;
}

interface JournalEntryProps {
  code: string;
}

// Turns the codes in `[a]` or `[a/l]` into a label. An unknown code stops
// the build, so a typo cannot reach the page.
const accountTypeLabel = (codes: string, line: string): string =>
  codes
    .split("/")
    .map((code, index) => {
      if (!isAccountTypeCode(code)) {
        throw new Error(
          `Unknown account type code "${code}" in journal line "${line}". ` +
            `Known codes: ${Object.keys(ACCOUNT_TYPES).join(", ")}.`
        );
      }
      const label: string = ACCOUNT_TYPES[code];
      return index === 0 ? label : label[0].toLowerCase() + label.slice(1);
    })
    .join(" or ");

const parseJournalEntry = (
  code: string
): { date?: string; entries: Entry[] } => {
  const lines = code
    .trim()
    .split("\n")
    .filter((line) => line.trim() !== "");
  let date: string | undefined = undefined;

  // An optional date on the first line
  const firstLineTrimmed = lines[0]?.trim();
  if (
    firstLineTrimmed &&
    !firstLineTrimmed.startsWith("Dr.") &&
    !firstLineTrimmed.startsWith("Cr.")
  ) {
    date = lines.shift()?.trim();
  }

  const entries: Entry[] = [];

  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;

    const isDebitRow = trimmedLine.startsWith("Dr.");
    const isCreditRow = trimmedLine.startsWith("Cr.");

    // Remove the 'Dr.' or 'Cr.' prefix
    const content = trimmedLine.replace(/^(Dr\.|Cr\.)\s*/, "");

    // The amount is at the end of the line
    const amountMatch = content.match(/\s+([$.,\d]+)$/);
    if (!amountMatch) continue;

    const amount = parseFloat(amountMatch[1].replace(/[$,]/g, ""));

    // The rest is the account name, with an optional type code in brackets
    let account = content.substring(0, amountMatch.index).trim();
    let accountType: string | undefined;

    const typeMatch = account.match(/^(.*?)\[([a-z]+(?:\/[a-z]+)*)\]$/);
    if (typeMatch) {
      account = typeMatch[1].trim();
      accountType = accountTypeLabel(typeMatch[2], trimmedLine);
    }

    if (account && !isNaN(amount)) {
      entries.push({ account, amount, isDebitRow, isCreditRow, accountType });
    }
  }

  return { date, entries };
};

export default function JournalEntry({
  code,
}: JournalEntryProps): React.JSX.Element | null {
  const { date, entries } = parseJournalEntry(code);
  const baseId = useId();

  // Mouse users see an account's type on hover and keyboard users on focus,
  // both in CSS. A tap toggles it, since touch screens have no hover, and
  // Escape hides it until the pointer or focus leaves.
  const [tappedIndex, setTappedIndex] = useState<number | null>(null);
  const [dismissedIndex, setDismissedIndex] = useState<number | null>(null);
  const pointerType = useRef<string>("mouse");
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tappedIndex === null) return;
    const close = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const tapped = gridRef.current?.querySelector(
        `[data-index="${tappedIndex}"]`
      );
      if (!tapped?.contains(target)) setTappedIndex(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTappedIndex(null);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [tappedIndex]);

  if (entries.length === 0) {
    return null;
  }

  const hasDate = Boolean(date);

  const firstDebitIndex = entries.findIndex((entry) => !entry.isCreditRow);
  const firstCreditIndex = entries.findIndex((entry) => entry.isCreditRow);

  return (
    <div className={styles.journalContainer}>
      <div
        ref={gridRef}
        className={clsx(
          styles.journalGrid,
          hasDate ? styles.withDate : styles.withoutDate
        )}
      >
        {/* Header Row */}
        {hasDate && <div className={styles.headerDate} />}
        <div className={styles.headerAccount} />
        <div className={clsx(styles.headerAmount, styles.headerDebit)}>
          Debit
        </div>
        <div className={clsx(styles.headerAmount, styles.headerCredit)}>
          Credit
        </div>

        {/* Date cell */}
        {hasDate && (
          <div
            className={styles.dateCell}
            style={{ gridColumn: 1, gridRow: `2 / span ${entries.length}` }}
          >
            {date}
          </div>
        )}

        {/* Entry rows */}
        {entries.map((entry, index) => {
          const rowIndex = 2 + index;
          const isFirstDebit = !entry.isCreditRow && index === firstDebitIndex;
          const isFirstCredit = entry.isCreditRow && index === firstCreditIndex;
          const hasDecimals = entry.amount % 1 !== 0;

          const options: Intl.NumberFormatOptions = {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: hasDecimals ? 2 : 0,
            maximumFractionDigits: hasDecimals ? 2 : 0,
          };

          const parts = new Intl.NumberFormat("en-US", options).formatToParts(
            entry.amount
          );
          const currencySymbol =
            isFirstDebit || isFirstCredit
              ? parts.find((p) => p.type === "currency")?.value
              : "";
          const numberValue = parts
            .filter((p) => p.type !== "currency")
            .map((p) => p.value)
            .join("");

          const accountCellClasses = clsx(styles.accountCell, {
            [styles.isCreditRow]: entry.isCreditRow,
            [styles.isDebitRow]: entry.isDebitRow,
          });

          const amountCellClasses = clsx(styles.amountCell, {
            [styles.isCreditRow]: entry.isCreditRow,
            [styles.isDebitRow]: entry.isDebitRow,
          });

          const typeId = `${baseId}-type-${index}`;

          return (
            <React.Fragment key={index}>
              <div className={accountCellClasses} style={{ gridRow: rowIndex }}>
                {entry.accountType ? (
                  <span
                    className={styles.account}
                    tabIndex={0}
                    aria-describedby={typeId}
                    data-index={index}
                    data-open={tappedIndex === index || undefined}
                    data-dismissed={dismissedIndex === index || undefined}
                    onPointerDown={(event) => {
                      pointerType.current = event.pointerType;
                    }}
                    onClick={() => {
                      if (pointerType.current === "mouse") return;
                      setDismissedIndex(null);
                      setTappedIndex(tappedIndex === index ? null : index);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setDismissedIndex(index);
                    }}
                    onBlur={() => setDismissedIndex(null)}
                    onPointerLeave={() => setDismissedIndex(null)}
                  >
                    {entry.account}
                    <span
                      id={typeId}
                      role="tooltip"
                      className={styles.accountType}
                      data-pagefind-ignore
                    >
                      {entry.accountType}
                    </span>
                  </span>
                ) : (
                  entry.account
                )}
              </div>
              <div
                className={clsx([amountCellClasses, styles.debit])}
                style={{ gridRow: rowIndex }}
              >
                {!entry.isCreditRow && (
                  <>
                    <span className={styles.currencySymbol}>
                      {currencySymbol}
                    </span>
                    <span>{numberValue}</span>
                  </>
                )}
              </div>
              <div
                className={clsx([amountCellClasses, styles.credit])}
                style={{ gridRow: rowIndex }}
              >
                {entry.isCreditRow && (
                  <>
                    <span className={styles.currencySymbol}>
                      {currencySymbol}
                    </span>
                    <span>{numberValue}</span>
                  </>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
