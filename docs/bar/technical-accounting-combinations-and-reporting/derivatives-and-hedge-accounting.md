---
uid: bar-derivatives-and-hedge-accounting
---

# Derivatives and Hedge Accounting

A **derivative** is a contract whose value comes from something else: an interest rate, a commodity price, an exchange rate, or a share price. Companies use derivatives mainly to manage risk, such as locking in the interest rate on a loan or the price of fuel. **ASC 815** requires every derivative to be recognized on the balance sheet at **fair value**, and it offers optional **hedge accounting** so that a derivative's gains and losses can be matched with the risk it is hedging. The 2027 BAR blueprint (Area II, Group H) asks you to identify freestanding and embedded derivatives, identify the criteria for hedge accounting, recall where gains and losses on swaps, options, and forwards are presented, and prepare the entries for an interest rate swap designated as a fair value hedge or a cash flow hedge. This chapter builds up in that order, from the definition to the two swap hedges.

---

## What Is a Derivative? {/* #what-is-a-derivative */}

A contract is a derivative under ASC 815 only if it has **all three** of these characteristics:

| Characteristic | What it means |
| --- | --- |
| **Underlying and notional amount** (or a payment provision) | The settlement depends on an underlying variable (an interest rate, price, or index) applied to a notional amount, such as a number of units or a dollar principal |
| **No or little initial net investment** | It costs nothing, or much less than buying the underlying asset itself would cost |
| **Net settlement** | It can be settled net in cash, through a market mechanism, or by delivering an asset that is readily convertible to cash |

If any one is missing, the contract is not a derivative. A plain purchase of 1,000 shares, for example, requires a full initial investment, so it is not a derivative even though its value moves with the share price.

Some contracts meet the definition but are **excluded** from ASC 815. The most commonly tested exclusion is **normal purchases and normal sales**: a contract to buy or sell something the entity will take or make delivery of in the normal course of business, such as a manufacturer's fixed-price contract to buy raw materials it will use. Others include certain insurance contracts and contracts indexed to the entity's own stock and classified in equity.

:::note[2027 update: ASU 2025-07 scope exception]

ASU 2025-07 (eligible for testing starting January 1, 2027) adds a scope exception for contracts that are not exchange-traded and whose underlying is based on **operations or activities specific to one of the parties**. Examples are payments tied to a party's EBITDA or net income, or to an event such as obtaining regulatory approval, reaching a product development milestone, or meeting a greenhouse gas emissions target. The exception does **not** cover underlyings based on a market rate, price, or index; on the price or performance of a party's financial asset or liability; contracts on the entity's own equity; or call and put options on debt.

:::

### Common Derivatives {/* #common-derivatives */}

| Instrument | What it is | Typical use |
| --- | --- | --- |
| **Forward** | A privately negotiated agreement to buy or sell an asset at a set price on a future date | Hedging a foreign currency payment or a commodity purchase |
| **Futures** | A standardized, exchange-traded forward, settled daily through margin | Hedging commodity or interest rate exposure |
| **Option** | The **right, but not the obligation**, to buy (call) or sell (put) at a strike price, for a premium | Protecting against an adverse move while keeping the upside |
| **Interest rate swap** | An agreement to exchange fixed-rate and variable-rate interest payments on a notional principal | Converting variable-rate debt to fixed, or fixed to variable |

<MultipleChoice>

Which of the following must Bear Co. account for as a derivative, measured at fair value, under ASC 815?

- [o] A 90-day forward contract to sell euros at a fixed exchange rate
  > A currency forward has an underlying (the exchange rate) and a notional amount, costs nothing at inception, and can be settled net or by delivering a currency that is readily convertible to cash. It has all three characteristics of a derivative.
- A note receivable whose interest resets each quarter to SOFR
  > Lending the principal is a full initial investment, so the note is not a derivative. Its variable interest rate is clearly and closely related to the debt host, so no embedded derivative is separated from it either.
- A purchase of 10,000 shares of Polar Co. common stock for cash
  > Buying shares outright means paying their full price, which fails the test of no or little initial net investment, even though the shares' value moves with a price.
- A contract to buy an office building at a fixed price in six months
  > The contract cannot be settled net, and a building is not readily convertible to cash, so it fails the net settlement test.

A contract is a derivative only if it has an underlying and a notional amount (or a payment provision), requires no or little initial net investment, and can be settled net. The forward has all three. The note and the shares require a full initial investment, and the building contract cannot be settled net. Because Bear has not designated the forward as a hedge, every change in its fair value goes to earnings.

</MultipleChoice>

---

## Freestanding and Embedded Derivatives {/* #freestanding-and-embedded-derivatives */}

A **freestanding derivative** is a separate contract, such as a purchased option, a commodity forward, or a swap. It is recognized at fair value.

An **embedded derivative** is a feature inside a larger **host contract** that makes some of the hybrid instrument's cash flows behave like a derivative. Examples are a bond whose interest payments are tied to the S&P 500 or to the price of gold. The question is whether to **bifurcate** it, that is, separate it from the host and account for it as a freestanding derivative at fair value. Bifurcation is required only if **all three** of these are true:

1. The embedded feature's economic characteristics are **not clearly and closely related** to the host's. (Equity- or commodity-indexed interest on a debt host is not clearly and closely related; an ordinary interest rate feature usually is.)
2. The hybrid instrument is **not** already remeasured at fair value through earnings.
3. A separate instrument with the same terms **would be a derivative**.

```mermaid
graph TD
    A["Embedded feature<br/>in a host contract"] --> B{"Clearly and closely<br/>related to the host?"}
    B -->|Yes| NB["Do not bifurcate"]
    B -->|No| C{"Is the hybrid measured<br/>at fair value through<br/>earnings?"}
    C -->|Yes| NB
    C -->|No| D{"Would the feature be<br/>a derivative if it<br/>stood alone?"}
    D -->|No| NB
    D -->|Yes| BIF["Bifurcate and carry<br/>at fair value"]
    style BIF fill:#fff2cc,stroke:#333
    style NB fill:#d9ead3,stroke:#333
```

The second condition is a common trap. If the whole hybrid is already carried at fair value through earnings, its derivative-like changes are already captured, so there is nothing to separate. An entity can also elect fair value for the entire hybrid instead of bifurcating.

The third condition brings in the scope exceptions. If a contract with the feature's terms would fall within one of them, it would not be a derivative on its own, so nothing is separated. Interest that rises and falls with the issuer's own sales is an example: a contract based on one party's sales volume is excluded from ASC 815, as are the other operations-specific underlyings described in the note above.

<MultipleChoice>

Which of the following contains an embedded derivative that Bear Co. must bifurcate, that is, separate from the host contract and account for at fair value?

- A note payable whose interest rises and falls with Bear's own annual sales
  > A separate contract based on one party's own sales would fall within a scope exception from ASC 815, so it would not be a derivative. The third condition fails, and nothing is bifurcated.
- A note payable whose interest resets each quarter to SOFR plus 2%
  > A variable interest rate on a debt host is clearly and closely related to the host, so the first condition fails.
- A bond investment indexed to the S&P 500, carried under the fair value option
  > The equity-indexed interest is not clearly and closely related to the debt host, but the whole hybrid is already remeasured at fair value through earnings, so the second condition fails.
- [o] A note payable at amortized cost whose interest is indexed to gold prices
  > Commodity-indexed interest is not clearly and closely related to a debt host, the note is not carried at fair value through earnings, and a gold-indexed contract would be a derivative on its own. All three conditions are met.

An embedded derivative is bifurcated only if it is not clearly and closely related to the host, the hybrid is not remeasured at fair value through earnings, and a separate instrument with the same terms would be a derivative. Only the gold-indexed note meets all three. The SOFR note fails the first condition, the S&P 500 bond fails the second, and the sales-based note fails the third.

</MultipleChoice>

---

## Derivatives Without Hedge Accounting {/* #derivatives-without-hedge-accounting */}

The default is simple. A derivative that is not designated as a hedge is carried at fair value, and **every change in fair value goes to earnings** in the period it occurs. An increase is recorded as a debit to the derivative asset and a credit to a gain; a decrease is a debit to a loss and a credit to the derivative (or a derivative liability).

The problem with the default is mismatched timing. Suppose a company uses a swap to fix the interest on a variable-rate loan. The swap's fair value changes hit earnings now, while the higher or lower interest on the loan hits earnings in later years. Earnings swing even though the company has reduced its economic risk. Hedge accounting exists to fix that mismatch.

---

## Qualifying for Hedge Accounting {/* #qualifying-for-hedge-accounting */}

Hedge accounting is **elective**, and it must be earned. The entity must meet all of these requirements:

| Requirement | What it involves |
| --- | --- |
| **Formal designation and documentation at inception** | Identify the hedging instrument, the hedged item, the nature of the risk being hedged, the risk management objective and strategy, and how effectiveness will be assessed |
| **Eligible hedged item** | A recognized asset or liability, a firm commitment, or (for cash flow hedges) a forecasted transaction that is **probable** and specifically identified, exposed to a risk that could affect earnings |
| **Eligible hedging instrument** | Generally a derivative; a few foreign currency hedges may use nonderivative instruments |
| **Highly effective** | Expected to be highly effective, at inception and on an ongoing basis, in offsetting changes in fair value or cash flows from the hedged risk (in practice, offsetting about 80% to 125%) |

If the documentation is missing at inception, hedge accounting is not available, and the derivative gets the default treatment. If a hedge later stops being highly effective, hedge accounting is discontinued prospectively.

ASU 2025-09 (effective for public business entities for annual periods beginning after December 15, 2026, and eligible for testing starting January 1, 2027) makes targeted improvements. For example, a group of forecasted transactions may now be hedged together if they share a **similar** risk exposure rather than the same one, and there are new rules for hedges of choose-your-rate debt and nonfinancial forecasted transactions. The basic fair value and cash flow hedge mechanics in this chapter do not change.

<MultipleChoice>

On March 1, Year 1, Kodiak Corp., a public business entity, enters into a pay-fixed, receive-variable interest rate swap to hedge the interest payments on its variable-rate bank loan, intending to apply cash flow hedge accounting. Which of the following, by itself, would prevent Kodiak from applying hedge accounting to the swap from March 1?

- [o] Kodiak documented the hedging relationship four months after inception
  > Formal designation and documentation must exist at the inception of the hedge. Kodiak can apply hedge accounting only from the date it designates and documents the hedge; until then, the swap's fair value changes go to earnings.
- Kodiak expects the swap to offset about 90% of the hedged cash flow changes
  > An offset of about 90% is within the 80% to 125% range commonly used to judge whether a hedge is highly effective, so it does not disqualify the hedge.
- The hedged interest payments are forecasted transactions, not recognized items
  > A cash flow hedge may hedge forecasted transactions, as long as they are probable and specifically identified. Future interest payments on existing variable-rate debt qualify.
- Kodiak hedged with an interest rate swap rather than with a forward contract
  > A derivative of any common type, including a swap, can serve as a hedging instrument. A pay-fixed swap is the standard instrument for hedging variable interest payments.

Hedge accounting is elective, and it must be earned. The entity must formally designate and document the hedging relationship at inception (the hedging instrument, the hedged item, the risk, the strategy, and how effectiveness will be assessed), hedge an eligible item, and expect the hedge to be highly effective. Late documentation is the one fact here that disqualifies the hedge from March 1.

</MultipleChoice>

---

## Three Kinds of Hedges {/* #three-kinds-of-hedges */}

| Hedge | What is hedged | Change in the derivative's fair value | Hedged item |
| --- | --- | --- | --- |
| **Fair value hedge** | Changes in the **fair value** of a recognized asset or liability, or a firm commitment | Earnings | Carrying amount adjusted for the hedged risk, through earnings |
| **Cash flow hedge** | Variability in **future cash flows** of a recognized asset or liability, or a forecasted transaction | OCI, then reclassified to earnings when the hedged transaction affects earnings | No adjustment |
| **Net investment hedge** | Foreign currency exposure of a **net investment in a foreign operation** | OCI, as part of the cumulative translation adjustment | No adjustment |

The rest of the chapter works through the two interest rate swap hedges the blueprint names. In both examples, each year's variable rate is set at the start of the year, and the swap settles at the end of the year.

---

## Fair Value Hedges {/* #fair-value-hedges */}

A fixed-rate borrower has a fair value exposure: if market rates fall, its fixed-rate debt becomes more expensive relative to the market, and the debt's fair value rises. A **receive-fixed, pay-variable** swap converts the debt to variable rate, so the borrower's interest cost floats with the market, and changes in the debt's fair value are offset by opposite changes in the swap's fair value.

In a fair value hedge:

1. The **swap** is carried at fair value, with changes in **earnings**.
2. The **hedged item's** carrying amount is adjusted for the change in its fair value caused by the hedged risk, also through **earnings**.
3. The two changes largely **offset**, and both are presented in the same income statement line as the hedged item's earnings effect (here, interest expense).

### Example: Bear Co. Hedges Fixed-Rate Debt {/* #example-bear-co-hedges-fixed-rate-debt */}

On January 1, Year 1, Bear Co. issues a \$1,000,000, 3-year note payable at 5% fixed, with interest paid each December 31. It also enters a 3-year interest rate swap with a notional amount of \$1,000,000: Bear Co. **receives 5% fixed and pays SOFR**. SOFR is 5% on January 1, Year 1. Bear Co. designates the swap as a fair value hedge of the note's benchmark interest rate risk.

**At inception**, both legs of the swap are at 5%, so its fair value is zero and no entry is needed.

**At December 31, Year 1**, Bear Co. pays the year's interest. Because SOFR for Year 1 was set at 5%, the swap's two legs cancel and there is no net settlement this year.

```journal
Dec 31, Year 1
Dr. Interest Expense[x] 50,000
Cr. Cash[a] 50,000
```

On the same date, SOFR resets to **6%** for Year 2. Bear Co. now expects to pay 1% more on the swap than it receives for each of the two remaining years, so the swap has become a **liability**. Valuations show a swap fair value of \$18,000 (a liability, roughly the present value at 6% of the two \$10,000 net payments), and a decrease of \$18,000 in the note's fair value due to the rise in the benchmark rate. The swap loss and the note gain offset, and both are presented in interest expense, the line where the note's interest appears:

```journal
Dec 31, Year 1
Dr. Loss on Interest Rate Swap[lo] 18,000
Cr. Interest Rate Swap[l] 18,000
```

```journal
Dec 31, Year 1
Dr. Note Payable[l] 18,000
Cr. Gain on Hedged Note Payable[g] 18,000
```

The note's carrying amount is now \$982,000. In Year 2, Bear Co. will pay \$50,000 of interest on the note plus a net swap settlement of (6% - 5%) × \$1,000,000 = \$10,000, for a total interest cost of \$60,000, or 6%. That is the point of the hedge: Bear Co.'s fixed-rate debt now behaves like variable-rate debt.

The giveaway for a fair value hedge on the exam is that the **carrying amount of the hedged item is adjusted**, and both sides go to earnings in the same period.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. issues a \$2,000,000, five-year note payable at par, with 6% fixed interest paid each December 31. It also enters a five-year interest rate swap with a notional amount of \$2,000,000, under which it receives 6% fixed and pays SOFR, and designates the swap as a fair value hedge of the note's benchmark interest rate risk. SOFR was 6% for Year 1, so the swap had no net settlement. At December 31, Year 1, after market rates fall, the swap has a fair value of \$25,000 (an asset). The note's fair value has risen by \$34,000: \$26,000 from the fall in the benchmark rate and \$8,000 from a narrowing of Grizzly's credit spread. What amount should Grizzly report as the carrying amount of the note payable in its December 31, Year 1, balance sheet?

- \$1,974,000
  > This moves the note's carrying amount the wrong way. Falling rates increase the fair value of fixed-rate debt, so the hedge adjustment increases the liability, with a loss in earnings that offsets the swap's gain.
- \$2,000,000
  > This leaves the note at its original carrying amount, as in a cash flow hedge. In a fair value hedge, the hedged item's carrying amount is adjusted for the change in its fair value caused by the hedged risk.
- [o] \$2,026,000
  > The \$2,000,000 carrying amount plus the \$26,000 change in fair value attributable to the hedged risk, the benchmark interest rate.
- \$2,034,000
  > This adjusts the note for its whole change in fair value. Only the change caused by the hedged risk is recorded; the \$8,000 from Grizzly's credit spread is not hedged.

In a fair value hedge, the swap is carried at fair value, and the hedged item's carrying amount is adjusted for the change in its fair value attributable to the hedged risk, both through earnings and in the same income statement line. Grizzly records a \$25,000 gain on the swap and a \$26,000 loss on the note, so interest expense rises by a net \$1,000:

```journal
Dec 31, Year 1
Dr. Interest Rate Swap[a] 25,000
Cr. Gain on Interest Rate Swap[g] 25,000
```

```journal
Dec 31, Year 1
Dr. Loss on Hedged Note Payable[lo] 26,000
Cr. Note Payable[l] 26,000
```

The note's carrying amount is \$2,000,000 + \$26,000 = \$2,026,000.

</MultipleChoice>

---

## Cash Flow Hedges {/* #cash-flow-hedges */}

A variable-rate borrower has the opposite exposure: its interest payments rise if rates rise. A **pay-fixed, receive-variable** swap locks in the interest cost.

In a cash flow hedge:

1. The **swap** is carried at fair value on the balance sheet.
2. The change in its fair value goes to **other comprehensive income (OCI)** and accumulates in AOCI.
3. Amounts in AOCI are **reclassified** into earnings when the hedged transaction (here, each interest payment) affects earnings, and they are presented in the same line as the hedged item.

Before ASU 2017-12, the "ineffective portion" of a cash flow hedge was measured and recorded in earnings separately. That is no longer done: the entire change in the fair value of the hedging instrument (other than any components excluded from the effectiveness assessment) goes to OCI.

### Example: Polar Inc. Hedges Variable-Rate Debt {/* #example-polar-inc-hedges-variable-rate-debt */}

On January 1, Year 1, Polar Inc. borrows \$2,000,000 for 2 years at a variable rate equal to SOFR, set at the start of each year, with interest paid each December 31. SOFR is 4% on January 1, Year 1. Polar Inc. enters a 2-year swap with a notional amount of \$2,000,000: it **pays 4% fixed and receives SOFR**. It designates the swap as a cash flow hedge of its variable interest payments.

**Year 1.** Interest is \$2,000,000 × 4% = \$80,000, and the swap's legs cancel, so there is no settlement.

```journal
Dec 31, Year 1
Dr. Interest Expense[x] 80,000
Cr. Cash[a] 80,000
```

At year-end, SOFR resets to **5%** for Year 2. Polar Inc. will now receive 1% more than it pays on the swap, so the swap is an **asset**. Its fair value is \$19,000, the present value of the \$20,000 net receipt expected at the end of Year 2. The gain goes to OCI:

```journal
Dec 31, Year 1
Dr. Interest Rate Swap[a] 19,000
Cr. Other Comprehensive Income[oci] 19,000
```

**Year 2.** Interest on the loan is \$2,000,000 × 5% = \$100,000:

```journal
Dec 31, Year 2
Dr. Interest Expense[x] 100,000
Cr. Cash[a] 100,000
```

Just before settlement, the swap is worth the full \$20,000 Polar Inc. is about to receive, so it rises \$1,000 in value, again through OCI:

```journal
Dec 31, Year 2
Dr. Interest Rate Swap[a] 1,000
Cr. Other Comprehensive Income[oci] 1,000
```

The counterparty pays the net settlement of (5% - 4%) × \$2,000,000 = \$20,000, which settles the swap asset:

```journal
Dec 31, Year 2
Dr. Cash[a] 20,000
Cr. Interest Rate Swap[a] 20,000
```

Finally, because the hedged interest payment has now affected earnings, the \$20,000 in AOCI is reclassified to interest expense:

```journal
Dec 31, Year 2
Dr. Other Comprehensive Income[oci] 20,000
Cr. Interest Expense[x] 20,000
```

| | Year 1 | Year 2 |
| --- | --: | --: |
| Interest on the loan | \$80,000 | \$100,000 |
| Reclassified from AOCI | | (\$20,000) |
| **Net interest expense** | **\$80,000** | **\$80,000** |
| Swap fair value at year-end | \$19,000 asset | \$0 |
| AOCI at year-end | \$19,000 credit | \$0 |

Polar Inc.'s interest cost is \$80,000, or 4%, in both years: it has locked in the fixed rate. Many textbooks shorten Year 2 by crediting the \$20,000 cash receipt directly to interest expense; the result is the same.

<MultipleChoice>

On January 1, Year 1, Kodiak Corp. borrows \$3,000,000 for two years at a variable rate equal to SOFR, reset at the start of each year, with interest paid each December 31. SOFR is 6% on January 1, Year 1. Kodiak also enters a two-year interest rate swap with a notional amount of \$3,000,000, under which it pays 6% fixed and receives SOFR, settled each December 31, and designates the swap as a cash flow hedge of its interest payments. On December 31, Year 1, SOFR resets to 5% for Year 2, and the swap's fair value is a liability of \$28,571. What amount should Kodiak report as interest expense for Year 2?

- \$120,000
  > This subtracts the \$30,000 swap payment from the loan interest. Kodiak pays the net settlement because SOFR fell below the 6% fixed rate, so the amount reclassified from AOCI adds to interest expense.
- \$150,000
  > This is only the interest on the loan at 5%. The \$30,000 net swap payment is reclassified from AOCI into interest expense when the hedged interest payment affects earnings.
- \$151,429
  > This is the result without hedge accounting: the loan interest plus the swap's \$1,429 fair value loss for Year 2 (its Year 1 loss would have hit Year 1 earnings). As a designated cash flow hedge, the swap's fair value changes go to OCI instead.
- [o] \$180,000
  > Interest on the loan of \$3,000,000 × 5% = \$150,000, plus the \$30,000 net swap payment reclassified from AOCI, which locks in the 6% fixed rate.

The swap's fair value changes go to OCI: a \$28,571 loss in Year 1 and a further \$1,429 loss in Year 2, as the swap's value moves to the full \$30,000 that Kodiak is about to pay. Kodiak pays the net settlement of (6% - 5%) × \$3,000,000 = \$30,000, which settles the swap liability. Because the hedged interest payment now affects earnings, the \$30,000 in AOCI is reclassified to interest expense:

```journal
Dec 31, Year 2
Dr. Interest Expense[x] 30,000
Cr. Other Comprehensive Income[oci] 30,000
```

Interest expense is \$150,000 + \$30,000 = \$180,000, the 6% fixed rate Kodiak locked in.

</MultipleChoice>

### Comparing the Two Interest Rate Swap Hedges {/* #comparing-the-two-interest-rate-swap-hedges */}

| Feature | Fair value hedge | Cash flow hedge |
| --- | --- | --- |
| Risk hedged | Change in fair value of an existing item | Variability of future cash flows |
| Typical setting | Fixed-rate debt | Variable-rate debt |
| Swap | Receive fixed, pay variable | Pay fixed, receive variable |
| Swap's change in fair value | Earnings | OCI, reclassified later |
| Hedged item | Carrying amount adjusted through earnings | Not adjusted |
| Result | Debt behaves like variable-rate debt | Interest cost is fixed |

---

## Where Gains and Losses Go {/* #where-gains-and-losses-go */}

| Situation | Presentation of the derivative's gains and losses |
| --- | --- |
| No hedge designation (swaps, options, forwards alike) | Earnings, as they occur |
| Fair value hedge | Earnings, in the same line as the offsetting change in the hedged item |
| Cash flow hedge | OCI, accumulated in AOCI, then reclassified to earnings (same line as the hedged item) when the hedged transaction affects earnings |
| Net investment hedge | OCI, as part of the cumulative translation adjustment, until the foreign operation is sold or liquidated |
| Components excluded from the effectiveness assessment, such as an option's time value | Earnings, generally through a systematic and rational amortization |

<MultipleChoice>

At December 31, Year 1, Bear Co. holds four derivatives. None has components excluded from the assessment of effectiveness, and no amounts were reclassified during Year 1. Ignore income taxes.

| Derivative | Year 1 change in fair value |
|---|---:|
| Foreign currency forward, not designated as a hedge | \$8,000 gain |
| Pay-fixed swap designated as a cash flow hedge of variable-rate debt | 15,000 gain |
| Forward designated as a hedge of Bear's net investment in its euro subsidiary | 10,000 gain |
| Receive-fixed swap designated as a fair value hedge of fixed-rate debt | 20,000 gain |

In the fair value hedge, Bear also increased the carrying amount of the hedged debt by \$20,000 for the hedged risk. What amount should Bear report in other comprehensive income for Year 1 from these derivatives?

- \$15,000
  > This includes only the cash flow hedge. Gains on a hedge of a net investment in a foreign operation also go to OCI, as part of the cumulative translation adjustment.
- [o] \$25,000
  > The \$15,000 gain on the cash flow hedge and the \$10,000 gain on the net investment hedge, both reported in OCI.
- \$33,000
  > This also includes the \$8,000 gain on the undesignated forward. A derivative that is not designated as a hedge reports its fair value changes in earnings.
- \$45,000
  > This also includes the \$20,000 gain on the fair value hedge swap. In a fair value hedge, the swap's gain goes to earnings, where it offsets the \$20,000 loss on the hedged debt.

Where a derivative's gains and losses go depends on its designation. Cash flow hedges and net investment hedges report the change in fair value in OCI: \$15,000 + \$10,000 = \$25,000. The undesignated forward's \$8,000 gain and the fair value hedge swap's \$20,000 gain go to earnings, where the swap's gain is offset by the \$20,000 loss on the hedged debt, so the four derivatives add \$8,000 to Year 1 net income.

</MultipleChoice>

---

## Discontinuing Hedge Accounting {/* #discontinuing-hedge-accounting */}

Hedge accounting stops **prospectively** when the derivative expires or is sold or terminated, when the hedge is no longer highly effective, or when the entity removes the designation. What happens to amounts already recorded depends on the type of hedge:

- **Fair value hedge.** No further adjustments are made to the hedged item. The adjustments already made stay in its carrying amount and are amortized to earnings over the item's remaining life, like any other part of its carrying amount.
- **Cash flow hedge.** The amount in AOCI generally **stays there** and is reclassified when the forecasted transaction affects earnings. The exception: if it becomes **probable that the forecasted transaction will not occur** (by the end of the originally specified period or within two months after), the AOCI amount is reclassified to earnings **immediately**.

A delay alone does not trigger that exception. If a forecasted purchase slips a month past the documented period but is still expected within the two months that follow, the gain or loss stays in AOCI until the purchase affects earnings. Removing the designation works the same way: hedge accounting stops, but the amount already in AOCI waits for the hedged transaction.

<MultipleChoice>

During Year 2, Panda Industries has three cash flow hedges of forecasted transactions, each with a gain deferred in AOCI:

| Hedged transaction | What happened in Year 2 | Gain in AOCI |
|---|---|---:|
| Purchase of natural gas | The purchase is now expected one month after the period documented at inception | \$12,000 |
| Purchase of copper | Panda removed the hedge designation; the purchase is still probable | 18,000 |
| Sale of equipment to a customer | The customer canceled the order, and it is probable the sale will not occur | 30,000 |

None of the forecasted transactions has affected earnings yet. What amount should Panda reclassify from AOCI into its Year 2 earnings?

- [o] \$30,000
  > Only the canceled sale is probable not to occur, so only its \$30,000 gain is reclassified into earnings at once.
- \$42,000
  > This also reclassifies the natural gas hedge. A delay does not release the AOCI amount as long as the transaction is still expected within two months after the originally documented period.
- \$48,000
  > This also reclassifies the copper hedge. Removing the designation stops hedge accounting prospectively, but the gain stays in AOCI until the purchase affects earnings.
- \$60,000
  > This reclassifies every hedge whose accounting has stopped. Ending hedge accounting leaves the AOCI amount in place; only a forecasted transaction that is probable not to occur releases it immediately.

When a cash flow hedge is discontinued, the amount in AOCI generally stays there and is reclassified when the hedged transaction affects earnings. The exception is a forecasted transaction that is probable not to occur by the end of the originally specified period or within two months after it: its AOCI amount is reclassified into earnings immediately. Only the canceled equipment sale fits. The \$12,000 and \$18,000 stay in AOCI until the gas and copper purchases affect earnings, for example when the inventory made with them is sold.

</MultipleChoice>
