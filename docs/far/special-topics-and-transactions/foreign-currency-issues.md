---
uid: far-foreign-currency-issues
---

# Foreign Currency Issues

When a U.S. company sells to a customer in London and agrees to be paid in pounds, the dollar value of its receivable changes every time the exchange rate moves. Accounting Standards Codification (ASC) 830, _Foreign Currency Matters_, says how to record those changes. FAR tests **foreign currency transactions**: recording them at the spot rate, adjusting receivables and payables at the balance sheet date, and computing the transaction gain or loss reported in net income. Two related topics, converting a foreign subsidiary's financial statements into dollars and hedging with forward contracts, are tested in BAR. This chapter covers transactions in full and closes with a short preview of the BAR material.

## What Counts as a Foreign Currency Transaction {/* #what-counts-as-a-foreign-currency-transaction */}

Every entity has a **functional currency**, the currency of the primary economic environment in which it operates. For a U.S. company, that is usually the U.S. dollar (USD). A **foreign currency transaction** is a transaction **denominated** (to be settled) in a currency other than the functional currency, such as a sale invoiced in pounds or a purchase payable in yen. What matters is the currency of settlement, not where the customer is: a sale to a British customer invoiced in dollars is not a foreign currency transaction for a U.S. company, because its receivable is fixed in dollars and the customer bears the exchange risk. The same test applies to borrowing and lending: a loan that must be repaid in euros is a foreign currency transaction for a U.S. company, even if the lender is a U.S. bank.

The accounting follows three dates:

1. **Transaction date:** record the transaction at the **spot rate**, the exchange rate on that date.
2. **Balance sheet date:** adjust **monetary items** (cash, receivables, and payables denominated in the foreign currency) to the current spot rate. The change is a **transaction gain or loss** in net income.
3. **Settlement date:** record the cash at the spot rate on that date. Any further change since the last balance sheet date is another transaction gain or loss.

Nonmonetary items, such as inventory or equipment bought with foreign currency, stay at the historical dollar amount. Only the receivable or payable is exposed to rate changes.

<MultipleChoice>

Bear Co.'s functional currency is the U.S. dollar. Which of the following is a foreign currency transaction for Bear?

- A sale to a customer in London, invoiced and collected in U.S. dollars
  > The currency of settlement decides, not the customer's location. A receivable fixed in dollars exposes Bear to no exchange rate changes.
- A purchase from a supplier in Japan, priced and paid in U.S. dollars
  > Bear owes a fixed number of dollars, so the purchase is not denominated in a foreign currency; the supplier bears the exchange risk.
- [o] A loan from a bank in Chicago that Bear must repay in euros
  > The loan is denominated in euros, a currency other than Bear's functional currency, so it is a foreign currency transaction even though the lender is a U.S. bank.
- Translating its Canadian subsidiary's statements into U.S. dollars
  > Restating a foreign subsidiary's statements in dollars for consolidation is translation, a separate topic tested in BAR. It is not a transaction of Bear's.

A foreign currency transaction is one that will be settled in a currency other than the entity's functional currency. The location of the other party does not matter: sales and purchases with foreign companies settled in dollars carry no exchange risk for Bear, while a euro loan from a U.S. bank does. Bear remeasures the loan at each balance sheet date at the current spot rate and reports the change as a transaction gain or loss in net income.

</MultipleChoice>

---

## A Foreign Currency Receivable {/* #a-foreign-currency-receivable */}

### Transaction Date {/* #transaction-date */}

On November 1, Bear Co. sells merchandise to a customer in the United Kingdom for £100,000 when the spot rate is \$1.30/£:

$$
\text{Receivable} = £100{,}000 \times \$1.30 = \$130{,}000
$$

```journal
Nov 1
Dr. Accounts receivable[a]    130,000
    Cr. Sales revenue[r]              130,000
```

The sale is recorded once, at \$130,000. Later rate changes affect the receivable, never the revenue.

<MultipleChoice>

On October 15, Year 1, Polar Co., whose functional currency is the U.S. dollar, sold goods to a customer in Mexico for 2,000,000 pesos, payable in pesos on January 15, Year 2. Exchange rates were:

| Rate | Dollars per peso |
|---|---:|
| Spot rate, October 15, Year 1 | \$0.050 |
| Forward rate on October 15, Year 1, for delivery on January 15, Year 2 | 0.051 |
| Spot rate, December 31, Year 1 | 0.055 |
| Spot rate, January 15, Year 2 | 0.052 |

What amount should Polar report as sales revenue from this sale in its Year 1 income statement?

- [o] \$100,000
  > The sale is recorded at the spot rate on the transaction date, 2,000,000 × \$0.050, and later rate changes never change it.
- \$102,000
  > This uses the forward rate. A foreign currency sale is recorded at the spot rate on the transaction date; the forward rate matters only for a forward contract, which Polar does not have.
- \$104,000
  > This uses the rate on the date Polar collects. Revenue is measured when the sale is made; the change from then to settlement is a transaction gain or loss.
- \$110,000
  > This uses the year-end spot rate. At December 31, Polar adjusts the receivable, not the revenue, and the \$10,000 increase is a transaction gain.

Polar records the sale and the receivable at the spot rate on October 15: 2,000,000 × \$0.050 = \$100,000. At December 31, the receivable is remeasured to 2,000,000 × \$0.055 = \$110,000, and the \$10,000 increase is a foreign currency transaction gain in Year 1 net income, separate from revenue. Sales revenue stays at \$100,000.

</MultipleChoice>

### Balance Sheet Date {/* #balance-sheet-date */}

On December 31, the spot rate is \$1.35/£. The pound has **strengthened**, so the receivable is worth more dollars:

$$
\text{Foreign currency gain} = £100{,}000 \times (\$1.35 - \$1.30) = \$5{,}000
$$

```journal
Dec 31
Dr. Accounts receivable[a]      5,000
    Cr. Foreign currency gain[g]        5,000
```

<MultipleChoice>

On November 20, Year 1, Kodiak Corp., whose functional currency is the U.S. dollar, sold equipment parts to a customer in Switzerland for 400,000 Swiss francs, to be collected in francs on February 15, Year 2. Kodiak issues its Year 1 financial statements on March 10, Year 2. Exchange rates were:

| Rate | Dollars per franc |
|---|---:|
| Spot rate, November 20, Year 1 | \$1.10 |
| Spot rate, December 31, Year 1 | 1.15 |
| Forward rate on December 31, Year 1, for delivery on February 15, Year 2 | 1.16 |
| Spot rate, February 15, Year 2 | 1.12 |

What amount should Kodiak report as the accounts receivable from this sale in its December 31, Year 1, balance sheet?

- \$440,000
  > This leaves the receivable at the rate on the date of the sale. A receivable denominated in a foreign currency is a monetary item, remeasured at each balance sheet date.
- \$448,000
  > This uses the rate on the date Kodiak collected, which was known before the statements were issued. The receivable is measured at the spot rate on the balance sheet date, and later changes belong to Year 2.
- [o] \$460,000
  > The receivable is remeasured to the December 31 spot rate: 400,000 × \$1.15, a \$20,000 transaction gain for Year 1.
- \$464,000
  > This uses the forward rate. Monetary items are remeasured at the current spot rate, not at a rate for future delivery.

Kodiak recorded the sale and receivable at 400,000 × \$1.10 = \$440,000. At December 31, Year 1, it remeasures the receivable at the spot rate, 400,000 × \$1.15 = \$460,000, and reports a \$20,000 foreign currency transaction gain in Year 1. The franc's later fall to \$1.12 is a \$12,000 loss in Year 2, when it occurred, even though Kodiak knew of it before issuing its statements.

</MultipleChoice>

### Settlement Date {/* #settlement-date */}

On February 1, Bear Co. collects the £100,000 when the spot rate is \$1.28/£. The receivable was carried at \$135,000, and the cash received is only \$128,000:

$$
\text{Foreign currency loss} = £100{,}000 \times (\$1.35 - \$1.28) = \$7{,}000
$$

```journal
Feb 1
Dr. Cash[a]                   128,000
Dr. Foreign currency loss[lo]   7,000
    Cr. Accounts receivable[a]        135,000
```

Over the life of the transaction, Bear Co. recognized a \$5,000 gain in the first year and a \$7,000 loss in the second, a net loss of \$2,000. That equals the difference between the \$130,000 recorded at the sale and the \$128,000 actually collected.

<MultipleChoice>

On November 1, Year 1, Bear Co., whose functional currency is the U.S. dollar, sold goods to a customer in the United Kingdom for £200,000, payable in pounds. Bear collected £80,000 on December 1, Year 1, and the rest on February 1, Year 2. Spot rates for the pound were:

| Date | Dollars per pound |
|---|---:|
| November 1, Year 1 | \$1.25 |
| December 1, Year 1 | 1.28 |
| December 31, Year 1 | 1.31 |

At December 31, Year 1, the forward rate for delivery of pounds on February 1, Year 2, was \$1.34. What amount should Bear report as a foreign currency transaction gain in its Year 1 income statement?

- \$7,200
  > This remeasures only the £120,000 still owed at year-end and leaves out the \$2,400 gain on the £80,000 collected December 1, when the pound had risen to \$1.28.
- [o] \$9,600
  > The £80,000 collected December 1 brought a \$2,400 gain (£80,000 × \$0.03), and remeasuring the £120,000 still owed at \$1.31 adds \$7,200 (£120,000 × \$0.06).
- \$12,000
  > This remeasures the whole £200,000 at the year-end rate, as if nothing had been collected. The £80,000 collected December 1 was settled at \$1.28.
- \$13,200
  > This remeasures the year-end balance at the forward rate. A foreign currency receivable is adjusted to the spot rate at the balance sheet date.

The sale is recorded once, at £200,000 × \$1.25 = \$250,000, and later rate changes affect only the receivable. The December 1 collection realized a gain of £80,000 × (\$1.28 - \$1.25) = \$2,400. At December 31, the £120,000 still owed is remeasured to the spot rate, a gain of £120,000 × (\$1.31 - \$1.25) = \$7,200. Bear reports \$9,600 of transaction gains in Year 1 net income; any change between December 31 and February 1 belongs to Year 2.

</MultipleChoice>

---

## A Foreign Currency Payable {/* #a-foreign-currency-payable */}

A payable works the same way, but the direction of the gain or loss reverses. On December 1, Bear Co. buys inventory from a supplier in Japan for ¥10,000,000, payable in 60 days, when the spot rate is \$0.0070/¥:

```journal
Dec 1
Dr. Inventory[a] 70,000
    Cr. Accounts payable[l] 70,000
```

On December 31, the spot rate is \$0.0072/¥. The yen has strengthened, so Bear Co. now needs more dollars to pay the same yen debt. The payable rises to \$72,000, a \$2,000 loss:

```journal
Dec 31
Dr. Foreign currency loss[lo] 2,000
    Cr. Accounts payable[l] 2,000
```

On January 30, Bear Co. pays when the spot rate is \$0.0069/¥. The payment costs \$69,000, so Bear Co. recognizes a \$3,000 gain:

```journal
Jan 30
Dr. Accounts payable[l] 72,000
    Cr. Cash[a] 69,000
    Cr. Foreign currency gain[g] 3,000
```

The inventory stays at its original \$70,000 cost throughout.

<MultipleChoice>

On December 10, Year 1, Panda Industries, whose functional currency is the U.S. dollar, bought inventory from a supplier in the United Kingdom for £300,000, payable in pounds on February 10, Year 2. The spot rate was \$1.25 per pound on December 10 and \$1.29 per pound on December 31, Year 1. At year-end, Panda still held all of the inventory, and its net realizable value was well above cost. What amounts should Panda report for the inventory and for the accounts payable, respectively, in its December 31, Year 1, balance sheet?

- \$375,000; \$375,000
  > The inventory is right, but the payable is a monetary item denominated in pounds, so it is remeasured to the year-end spot rate.
- [o] \$375,000; \$387,000
  > The inventory stays at its historical cost of £300,000 × \$1.25, and the payable is remeasured to £300,000 × \$1.29.
- \$387,000; \$375,000
  > This remeasures the wrong item. The inventory is nonmonetary and stays at its historical dollar cost; the payable is the item exposed to the exchange rate.
- \$387,000; \$387,000
  > The payable is right, but the inventory is a nonmonetary item. It stays at the dollar cost recorded on the date of purchase.

Panda recorded the inventory and the payable at £300,000 × \$1.25 = \$375,000. At December 31, only the payable is remeasured: the pound has strengthened, so Panda needs £300,000 × \$1.29 = \$387,000 to settle it, and it recognizes a \$12,000 loss:

```journal
Dec 31, Year 1
Dr. Foreign currency loss[lo] 12,000
    Cr. Accounts payable[l] 12,000
```

The inventory stays at \$375,000, its historical cost, which is below its net realizable value.

</MultipleChoice>

---

## Summary of Exchange Rate Effects {/* #summary-of-exchange-rate-effects */}

| Situation | Foreign Currency Strengthens | Foreign Currency Weakens |
| --------- | ---------------------------- | ------------------------ |
| **Receivable in foreign currency** | Gain | Loss |
| **Payable in foreign currency** | Loss | Gain |

The logic is simple once you ask how many dollars the company will receive or pay. A stronger foreign currency means more dollars: good news for the holder of a receivable, bad news for the debtor on a payable.

:::tip[Exam Tip]

Foreign currency **transaction** gains and losses are reported in **net income**, typically in other income and expense. They are not part of other comprehensive income. Exam questions often ask for the gain or loss in one particular year, so measure it from the rate at the **later** of the transaction date and the last balance sheet date.

:::

<MultipleChoice>

On November 15, Year 1, Bear Co., whose functional currency is the U.S. dollar, bought equipment from a supplier in Germany for €200,000, payable on February 15, Year 2. Bear depreciates the equipment straight-line over 10 years. The spot rates for the euro were:

| Date | Dollars per euro |
|---|---:|
| November 15, Year 1 | \$1.10 |
| December 31, Year 1 | 1.14 |
| February 15, Year 2 | 1.08 |

Bear paid the supplier on February 15, Year 2. What amount should Bear report as a foreign currency transaction gain or loss in its Year 2 income statement?

- \$4,000 gain
  > This compares the payment with the \$220,000 recorded on November 15, which is the net effect over the payable's whole life. Bear already remeasured the payable to \$228,000 at December 31, Year 1, so the Year 2 effect is measured from that amount.
- \$8,000 loss
  > This is the Year 1 effect: the euro strengthened from \$1.10 to \$1.14 by year-end, so the payable rose by \$8,000 and Bear reported a loss in Year 1. The question asks about Year 2.
- \$12,000 loss
  > This gets the direction backward. The euro weakened during Year 2, so Bear needed fewer dollars to settle its euro debt. A weaker foreign currency means a gain on a payable and a loss only on a receivable.
- [o] \$12,000 gain
  > Bear carried the payable at \$228,000 (€200,000 × \$1.14) at December 31, Year 1, and settled it for \$216,000 (€200,000 × \$1.08), a \$12,000 gain.

The equipment is a nonmonetary item: it is recorded once, at \$220,000 (€200,000 × \$1.10), and stays at that cost, and its depreciation does not affect the answer. Only the payable is exposed to rate changes. At December 31, Year 1, Bear remeasures it to \$228,000 and reports an \$8,000 loss in Year 1. In Year 2, the gain runs from the last balance sheet rate to the settlement rate: €200,000 × (\$1.14 - \$1.08) = \$12,000, reported in net income.

```journal
Feb 15, Year 2
Dr. Accounts payable[l] 228,000
    Cr. Cash[a] 216,000
    Cr. Foreign currency gain[g] 12,000
```

</MultipleChoice>

---

## Looking Ahead to BAR: Hedging and Translation {/* #looking-ahead-to-bar-hedging-and-translation */}

**Forward contracts.** A company can lock in a future exchange rate with a **forward contract** to buy or sell foreign currency. The contract is a derivative, recorded on the balance sheet at fair value, and its gains and losses largely offset the transaction gains and losses on the hedged receivable or payable. Hedge accounting is covered in the BAR [Derivatives and Hedge Accounting](../../bar/technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting.md) chapter.

**Foreign subsidiaries.** A U.S. parent with a foreign subsidiary must restate the subsidiary's financial statements in dollars before consolidating them. The method depends on the subsidiary's functional currency:

| Subsidiary's Functional Currency | Method | Where the Adjustment Goes |
|---|---|---|
| Its local (foreign) currency | **Translation** (current rate method) | Other comprehensive income, as the cumulative translation adjustment (CTA) |
| The U.S. dollar | **Remeasurement** (temporal method) | Net income |

A subsidiary in a highly inflationary economy (cumulative inflation of about 100% or more over three years) is remeasured as if its functional currency were the dollar. Both methods are worked through in the BAR [Foreign Currency Translation and Remeasurement](../../bar/technical-accounting-combinations-and-reporting/foreign-currency-translation.md) chapter.
