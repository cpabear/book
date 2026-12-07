---
uid: bar-foreign-currency-translation
---

# Foreign Currency Translation and Remeasurement

When Bear Co. owns a subsidiary in London, the subsidiary keeps its books in pounds. Bear Co. reports in dollars, so before the subsidiary can be consolidated, every amount in its statements has to be restated in dollars. ASC 830, _Foreign Currency Matters_, says how. The method depends on which currency really drives the subsidiary's business, and that judgment decides whether the effect of exchange rate changes lands in net income or in other comprehensive income (OCI). For a company with large foreign operations, it can move reported earnings by millions with no change in how the business performs.

The BAR blueprint tests this topic with two tasks at the **Application** level: "Calculate foreign currency translation adjustments (local currency to functional currency and/or functional currency to reporting currency) to prepare consolidated financial statements." and "Determine the appropriate presentation of foreign currency translation adjustments in the consolidated statement of comprehensive income." Both rest on a third task, at the **Remembering and Understanding** level: "Recall the basic functional currency concepts including the indicators to be considered when determining a subsidiary's functional currency."

The chapter starts with the functional currency. It then works through translation under the current rate method with one running example, Bear Co.'s U.K. subsidiary Grizzly Ltd., and uses the same numbers to show how the translation adjustment is presented in comprehensive income, how a noncontrolling interest shares in it, and when it is released into net income. It then covers remeasurement under the temporal method, highly inflationary economies, the two-step case in which both methods apply, and where these steps fit in the consolidation process, and closes with a summary, common traps, and practice questions. Foreign currency **transactions** (receivables and payables in a foreign currency, and their transaction gains and losses) are FAR material, covered in [Foreign Currency Issues](../../far/special-topics-and-transactions/foreign-currency-issues.md). When a parent must consolidate at all is covered in [Consolidated Financial Statements](./consolidated-financial-statements.md).

---

## Functional Currency {/* #functional-currency */}

Three currencies can be involved. The **local currency** is the one the subsidiary keeps its books in, usually the currency of the country where it operates. The **functional currency** is the currency of the primary economic environment in which the subsidiary operates: the currency in which it mainly generates and spends cash. The **reporting currency** is the one the consolidated statements are presented in, which for a U.S. parent is the U.S. dollar. The local and functional currencies are usually the same, but not always.

The functional currency decides the method. ASC 830 lists economic indicators that point one way or the other:

| Indicator | Points to the local currency | Points to the parent's currency |
| --- | --- | --- |
| **Cash flows** | Mainly in local currency; do not directly affect the parent's cash flows | Directly affect the parent's cash flows and are readily available for remittance |
| **Sales prices** | Set by local competition and regulation; not responsive to short-term exchange rate changes | Set by worldwide markets; responsive to short-term exchange rate changes |
| **Sales market** | Active local market | Mainly in the parent's country, or priced in the parent's currency |
| **Expenses** | Mainly local labor, materials, and costs | Mainly components obtained from the parent's country |
| **Financing** | Mainly in local currency, serviced by local operations | Mainly from the parent or in the parent's currency, or needs the parent's cash to service |
| **Intercompany transactions** | Few, with little interrelationship with the parent | Many, with extensive interrelationship with the parent |

No single indicator decides the question. When the indicators are mixed, management uses judgment to pick the currency that best reflects the subsidiary's economic results. A subsidiary that is essentially a local business has a local functional currency. One that is an extension of the parent, selling the parent's products and funded by the parent, has the parent's currency as its functional currency. Once chosen, the functional currency is used consistently unless the economic facts change significantly.

There is one override. If the subsidiary operates in a **highly inflationary economy**, its statements are remeasured as if the **reporting currency** were its functional currency, whatever the indicators say. That rule has its own section [below](#highly-inflationary-economies).

The functional currency decision determines which method applies:

```mermaid
graph TD
    A["What is the subsidiary's<br/>functional currency?"] -->|"Its local currency"| C["Translate<br/>current rate method"]
    A -->|"Parent's currency,<br/>or highly inflationary"| D["Remeasure<br/>temporal method"]
    A -->|"A third currency"| E["Remeasure into it,<br/>then translate"]
    C --> G["Translation adjustment<br/>to OCI"]
    D --> H["Remeasurement gain<br/>or loss to net income"]
    E --> I["Gain or loss to net income,<br/>then adjustment to OCI"]
    style C fill:#c2e2ff,stroke:#333
    style D fill:#fef925,stroke:#333
    style E fill:#fef925,stroke:#333
    style G fill:#b4efbf,stroke:#333
    style H fill:#ffd2cc,stroke:#333
    style I fill:#b4efbf,stroke:#333
```

<MultipleChoice id="q-48fmqs">

Sun Bear GmbH, a German subsidiary of Bear Co., keeps its books in euros. Which of the following facts points to the euro, rather than the U.S. dollar, as Sun Bear's functional currency?

- Its sales prices move with short-term changes in exchange rates
  > Sales prices that respond to short-term exchange rate changes, as in a worldwide market, point to the parent's currency. A local functional currency goes with prices set by local competition and regulation.
- It buys most of its components from Bear Co. in the United States
  > Expenses that are mainly for components from the parent's country point to the parent's currency, and the heavy intercompany activity points the same way.
- [o] Its labor and material costs are incurred mainly in Germany
  > Expenses that are mainly local labor, materials, and other local costs point to the local currency, the euro, as the functional currency.
- Its borrowings come from Bear Co. and are repaid with Bear Co.'s cash
  > Financing that comes from the parent and needs the parent's cash to service points to the parent's currency as the functional currency.

The functional currency is the currency of the primary economic environment in which the subsidiary operates, judged from indicators about its cash flows, sales prices, sales market, expenses, financing, and intercompany transactions. Local costs are the one fact here that marks Sun Bear as a self-contained local business; the other three tie it to Bear Co. and the dollar. No single indicator decides the question, so management weighs them together.

</MultipleChoice>

<MultipleChoice id="q-hqwm7g">

Polar Canada Ltd., a subsidiary of Bear Co., operates in Canada and keeps its books in Canadian dollars. Bear Co. presents its consolidated financial statements in U.S. dollars. Which of the following describes Polar Canada's functional currency?

- [o] The currency in which it mainly generates and spends cash
  > The functional currency is the currency of the primary economic environment in which the subsidiary operates: the currency in which it mainly generates and spends cash.
- The currency in which it keeps its books
  > That is the local currency. The local and functional currencies are usually the same, but not always: a subsidiary can keep its books in one currency while its business runs in another.
- The currency in which Bear Co. presents its consolidated statements
  > That is the reporting currency. It is the subsidiary's functional currency only when the indicators point to the parent's currency, and the statements are remeasured into it in a highly inflationary economy.
- The currency in which most of its borrowings are denominated
  > Financing is only one of the indicators. No single indicator decides the functional currency; management weighs cash flows, sales prices, the sales market, expenses, financing, and intercompany transactions together.

Up to three currencies are involved. The local currency is the one the subsidiary keeps its books in, the functional currency is the currency of the primary economic environment in which it operates, and the reporting currency is the one the parent presents its consolidated statements in. Polar Canada's functional currency is the currency in which it mainly generates and spends cash, judged from the indicators. That is often, but not necessarily, the Canadian dollar it keeps its books in.

</MultipleChoice>

### Changing the Functional Currency {/* #changing-the-functional-currency */}

A subsidiary's functional currency changes only when significant changes in economic facts and circumstances clearly show that it has: a sales office that grows into a self-funded local business, say, or a local business that becomes an extension of the parent. The change is reported prospectively from the date it occurs, and statements for earlier periods are not restated. What happens on that date depends on the direction of the change:

| Change | Nonmonetary assets | Cumulative translation adjustment |
| --- | --- | --- |
| From the local currency to the reporting currency | Their translated amounts at the end of the prior period become their historical basis for remeasurement | Stays in AOCI |
| From the reporting currency to the local currency | Translated at the current rate on the date of the change, with the adjustment reported in OCI | Receives that adjustment |

The first direction works like an economy becoming highly inflationary, described [below](#highly-inflationary-economies). The second needs an example. Take Panda Industries, the Mexican subsidiary remeasured with the dollar as its functional currency in the [example below](#example-bear-co-remeasures-panda-industries). Suppose Panda grows into a self-funded local business, and its functional currency becomes the peso at the start of the next year, when the peso is still worth \$0.055. Its fixed assets of MXN 10,000,000, carried at \$650,000 at the \$0.065 rate when they were bought, are now translated at MXN 10,000,000 × \$0.055 = \$550,000, and its inventory of MXN 4,000,000 moves from \$240,000 (at \$0.060) to \$220,000. The \$120,000 total decrease is a translation adjustment in OCI, the first amount in Panda's CTA, not a remeasurement loss in net income. Panda's monetary items were already at the current rate, so they need no adjustment.

<MultipleChoice id="q-g3y48r">

Bear Co. owns 100% of Polar Brasil Ltda., which keeps its books in Brazilian reais (BRL). Through Year 3, Polar Brasil's functional currency was the U.S. dollar, and its statements were remeasured. On January 1, Year 4, after significant changes in its business, its functional currency becomes the real. At that date, its only nonmonetary asset is a building with a carrying amount of BRL 2,000,000, bought when the real was worth \$0.30. The real is worth \$0.20 on January 1, Year 4, and \$0.18 on December 31, Year 4. How should Bear report the effect of the change in functional currency on the building's dollar amount on January 1, Year 4?

- A \$200,000 loss in net income
  > A loss in net income is how a remeasurement loss is reported. From January 1, Year 4, Polar Brasil is translated, and the adjustment from translating its nonmonetary assets at the current rate on the date of the change goes to OCI.
- A \$200,000 decrease in opening retained earnings
  > This treats the change as a retrospective change in accounting principle. A change in functional currency is reported prospectively, and earlier statements are not restated.
- No adjustment; the building stays at \$600,000
  > Keeping the prior dollar amount is the rule for a change in the other direction, from the local currency to the reporting currency. Once the real is the functional currency, the building is translated at the current rate.
- [o] A \$200,000 loss in OCI
  > Translating the building at the January 1, Year 4, rate gives BRL 2,000,000 × \$0.20 = \$400,000, which is \$200,000 below its remeasured amount of \$600,000, and that adjustment is reported in OCI.

When the functional currency changes from the reporting currency to a foreign currency, the change is reported prospectively. On the date of the change, nonmonetary assets, which remeasurement had carried at historical rates, are translated at the current rate, and the adjustment goes to OCI, where it starts the subsidiary's cumulative translation adjustment. The building was carried at BRL 2,000,000 × \$0.30 = \$600,000 and is now translated at \$0.20, or \$400,000: a \$200,000 loss in OCI. The December 31 rate of \$0.18 affects the building's year-end amount and the Year 4 translation adjustment, not the effect of the change itself.

</MultipleChoice>

---

## Translation: The Current Rate Method {/* #translation-the-current-rate-method */}

**Translation** applies when the subsidiary's functional currency is its local currency. The goal is to express the subsidiary's results in dollars while keeping its financial relationships (its margins and ratios) intact, so nearly everything is translated at current or average rates.

| Item | Rate |
| --- | --- |
| All assets and liabilities | Current rate at the balance sheet date |
| Common stock and APIC | Historical rate when issued |
| Retained earnings | Carried forward: beginning balance in dollars, plus translated net income, minus translated dividends |
| Revenues and expenses | Rates when recognized; a weighted-average rate in practice |
| Dividends | Rate on the declaration date |

Because net assets are translated at the current rate while equity is carried at historical rates, the translated balance sheet does not balance on its own. The difference is the **translation adjustment**. It is reported in **other comprehensive income (OCI)** each period and accumulates in **accumulated other comprehensive income (AOCI)**, where it is often called the **cumulative translation adjustment (CTA)**. It does not go to net income while the subsidiary is held, because it is an unrealized effect of rate changes on a long-term investment that will not be turned into cash any time soon.

The direction of the adjustment is intuitive: when the foreign currency weakens against the dollar, the parent's investment in the subsidiary's net assets is worth fewer dollars, and the adjustment is a debit (a loss in OCI). When the foreign currency strengthens, the adjustment is a credit.

<MultipleChoice id="q-246fqy">

Polar Ltd., a U.K. subsidiary of Bear Co., uses the British pound as its functional currency. At January 1, Year 2, Polar's retained earnings were £400,000, translated at \$520,000 in the prior year's statements. During Year 2, Polar earned net income of £150,000 evenly through the year and declared and paid dividends of £40,000. Exchange rates, in U.S. dollars per pound, were:

| Rate | Dollars per pound |
|---|---:|
| January 1, Year 2 | \$1.34 |
| Weighted average, Year 2 | 1.30 |
| Dividend declaration and payment date | 1.28 |
| December 31, Year 2 | 1.25 |

What amount should appear as retained earnings in Polar's translated balance sheet at December 31, Year 2?

- \$637,500
  > This translates the ending retained earnings in pounds (£510,000) at the year-end rate. Retained earnings are carried forward in dollars: the translated opening balance, plus net income at the average rate, less dividends at the declaration-date rate.
- \$656,300
  > This translates net income at the year-end rate. Revenues and expenses are translated at the rates when they were recognized, in practice the weighted-average rate of \$1.30.
- [o] \$663,800
  > The \$520,000 opening balance, plus net income of £150,000 × \$1.30 = \$195,000, less dividends of £40,000 × \$1.28 = \$51,200.
- \$665,000
  > This translates the dividends at the year-end rate. Dividends are translated at the rate on the declaration date, \$1.28.

Under the current rate method, retained earnings are not translated at any single rate. They roll forward in dollars from the prior year's translated balance: \$520,000 + \$195,000 - \$51,200 = \$663,800. Assets and liabilities are translated at the year-end rate of \$1.25, and the difference that results is the translation adjustment in OCI, not a change in retained earnings. The January 1 rate affects the year's translation adjustment but not retained earnings.

</MultipleChoice>

<MultipleChoice id="q-shg2kb">

Sun Bear GmbH, a German subsidiary of Bear Co., uses the euro as its functional currency. For Year 2, Sun Bear reported revenues of €2,000,000, cost of goods sold of €1,200,000, other operating expenses of €200,000, and depreciation of €300,000 on equipment it bought when the euro was worth \$1.40. Revenues and expenses were recognized evenly during the year. Exchange rates for Year 2, in U.S. dollars per euro, were:

| Rate | Dollars per euro |
|---|---:|
| January 1, Year 2 | \$1.10 |
| Weighted average, Year 2 | 1.15 |
| December 31, Year 2 | 1.20 |

What amount should appear as net income in Sun Bear's Year 2 income statement translated into dollars?

- \$270,000
  > This translates depreciation at the equipment's \$1.40 historical rate, as the temporal method would. Under the current rate method, depreciation is translated at the average rate like any other expense.
- \$330,000
  > This translates net income at the January 1 rate. Revenues and expenses are translated at the rates when they were recognized, in practice the weighted-average rate for the year.
- [o] \$345,000
  > Net income of €300,000 (€2,000,000 - €1,200,000 - €200,000 - €300,000), with every revenue and expense, including depreciation, at the \$1.15 average rate.
- \$360,000
  > This translates net income at the year-end rate. The year-end rate is for assets and liabilities; revenues and expenses use the weighted-average rate.

Under the current rate method, revenues and expenses are translated at the rates when they were recognized, and a weighted-average rate stands in for those rates when they occur evenly. That includes cost of goods sold and depreciation: only remeasurement under the temporal method ties them to the historical rates of the related assets. Net income is €300,000 × \$1.15 = \$345,000. The equipment itself is translated at the \$1.20 year-end rate in the balance sheet, and its \$1.40 historical rate is not used.

</MultipleChoice>

### Example: Bear Co. Translates Grizzly Ltd. {/* #example-bear-co-translates-grizzly-ltd */}

Bear Co. owns 100% of Grizzly Ltd., a U.K. subsidiary whose functional currency is the British pound. Rates for Year 2, in U.S. dollars per pound:

| Rate | Dollars per pound |
| --- | --: |
| January 1, Year 2 | \$1.25 |
| December 31, Year 2 | \$1.20 |
| Weighted average, Year 2 | \$1.22 |
| When common stock was issued | \$1.50 |
| When dividends were declared | \$1.23 |

Grizzly's Year 2 figures in pounds: total assets £960,000, total liabilities £400,000, common stock £200,000, beginning retained earnings £300,000, revenues £500,000, expenses £420,000, and dividends declared £20,000. From last year's translation, beginning retained earnings were \$380,000 and beginning AOCI was a debit of \$55,000.

**Step 1: Income statement at the average rate.** Revenues are £500,000 × \$1.22 = \$610,000, and expenses are £420,000 × \$1.22 = \$512,400, so net income is **\$97,600**.

**Step 2: Dividends at the declaration-date rate.** £20,000 × \$1.23 = **\$24,600**.

**Step 3: Retained earnings.** \$380,000 + \$97,600 - \$24,600 = **\$453,000**.

**Step 4: Balance sheet.**

| Account | Pounds | Rate | Dollars |
| --- | --: | --- | --: |
| Total assets | £960,000 | \$1.20 current | \$1,152,000 |
| Total liabilities | £400,000 | \$1.20 current | \$480,000 |
| Common stock | £200,000 | \$1.50 historical | \$300,000 |
| Retained earnings | | From Step 3 | \$453,000 |

**Step 5: Cumulative translation adjustment (the plug).** Net assets in dollars are \$1,152,000 - \$480,000 = \$672,000. Common stock and retained earnings total \$753,000. The AOCI balance must therefore be \$672,000 - \$753,000 = a **debit of \$81,000**.

**Step 6: Translation adjustment for Year 2.** AOCI moved from a \$55,000 debit to an \$81,000 debit, so the Year 2 adjustment in OCI is a **\$26,000 loss**. You can confirm it directly by applying each rate change to the items it affected. Grizzly began the year with net assets of £500,000 (£200,000 of stock plus £300,000 of retained earnings):

| Source | Calculation | Effect |
| --- | --- | --: |
| Beginning net assets | £500,000 × (\$1.20 - \$1.25) | (\$25,000) |
| Net income | £80,000 × (\$1.20 - \$1.22) | (\$1,600) |
| Dividends | -£20,000 × (\$1.20 - \$1.23) | \$600 |
| **Translation adjustment** | | **(\$26,000)** |

The loss makes sense: the pound weakened during the year, so Grizzly's net assets are worth fewer dollars. The dividend line is a small gain because the pounds paid out left the company at \$1.23, before the pound fell to \$1.20.

<MultipleChoice id="q-2qsyzu">

Bear Co. owns 100% of Kodiak SA, whose functional currency is the euro. Kodiak began Year 2 with net assets of €600,000, earned net income of €90,000 evenly during the year, and declared and paid dividends of €30,000. Its common stock was issued when the euro was worth \$1.30. Exchange rates for Year 2, in U.S. dollars per euro, were:

| Rate | Dollars per euro |
|---|---:|
| January 1, Year 2 | \$1.20 |
| Weighted average, Year 2 | 1.15 |
| Dividend declaration and payment date | 1.14 |
| December 31, Year 2 | 1.10 |

What amount should Bear Co. report as the foreign currency translation loss in other comprehensive income for Year 2?

- \$60,000
  > This is only the loss on Kodiak's opening net assets, €600,000 × (\$1.10 - \$1.20). The year's income and dividends were also translated at rates that differ from the year-end rate.
- [o] \$63,300
  > The \$60,000 loss on opening net assets, plus the loss on income translated at the average rate (€90,000 × \$0.05 = \$4,500), less the gain on dividends paid out at \$1.14 before the euro fell further (€30,000 × \$0.04 = \$1,200).
- \$64,500
  > This leaves out the dividends. The €30,000 left Kodiak at \$1.14, above the year-end rate of \$1.10, which reduces the loss by \$1,200.
- \$66,000
  > This applies the full year's rate change to ending net assets of €660,000. Only the opening net assets were exposed for the whole year; the income came in at the average rate, and the dividends went out at \$1.14.

Under the current rate method, net assets are translated at the year-end rate, income at the average rate, and dividends at the declaration-date rate, and the translation adjustment is the balancing figure, reported in OCI. Ending net assets are €660,000 × \$1.10 = \$726,000, and opening net assets were €600,000 × \$1.20 = \$720,000. The \$6,000 increase equals net income of €90,000 × \$1.15 = \$103,500, less dividends of €30,000 × \$1.14 = \$34,200, plus the translation adjustment, so the adjustment is \$6,000 - \$103,500 + \$34,200 = a \$63,300 loss. The euro weakened during the year, so a loss is what you should expect. The \$1.30 historical rate for common stock does not change the year's adjustment.

</MultipleChoice>

<MultipleChoice id="q-pjpcnq">

Bear Co. owns 100% of Kodiak SA, whose functional currency is the euro. At December 31, Year 3, Kodiak reports total assets of €1,500,000 and total liabilities of €700,000. Its equity consists of common stock of €300,000, issued when the euro was worth \$1.30, and retained earnings of €500,000, which have been carried forward in Kodiak's translated statements at \$620,000. The euro was worth \$1.10 at December 31, Year 3, and averaged \$1.12 during Year 3. What amount should appear as the cumulative translation adjustment in Kodiak's translated balance sheet at December 31, Year 3?

- \$60,000 debit
  > This translates retained earnings at the year-end rate (€500,000 × \$1.10 = \$550,000). Retained earnings are carried forward in dollars, at \$620,000, not retranslated.
- \$70,000 debit
  > This translates common stock at the year-end rate (€300,000 × \$1.10 = \$330,000). Common stock stays at the \$1.30 historical rate when it was issued.
- \$114,000 debit
  > This translates net assets at the average rate (€800,000 × \$1.12 = \$896,000). Assets and liabilities are translated at the year-end rate; the average rate is for revenues and expenses.
- [o] \$130,000 debit
  > Net assets of €800,000 × \$1.10 = \$880,000, less common stock of \$390,000 and retained earnings of \$620,000, leaves a \$130,000 debit.

The cumulative translation adjustment is the plug that makes the translated balance sheet balance. Net assets are translated at the year-end rate: (€1,500,000 - €700,000) × \$1.10 = \$880,000. Common stock stays at its historical rate, €300,000 × \$1.30 = \$390,000, and retained earnings are carried forward at \$620,000, for a total of \$1,010,000. Equity must equal net assets, so AOCI is \$880,000 - \$1,010,000 = a \$130,000 debit, an accumulated translation loss from the euro's fall since the stock was issued and the earnings were made.

</MultipleChoice>

### Reading and Choosing Exchange Rates {/* #reading-and-choosing-exchange-rates */}

Two details about rates catch candidates who know the method. The first is how a rate is quoted. A **direct quote** states dollars per unit of foreign currency, such as \$1.25 per pound, and you multiply by it. An **indirect quote** states foreign currency per dollar, such as £0.80 per dollar, and you divide by it (£1,000 ÷ 0.80 = \$1,250), which is the same as multiplying by the direct rate, 1 ÷ 0.80 = \$1.25. The direction of a change flips too: a rising direct quote means the foreign currency strengthened, but a rising indirect quote means it weakened, because each dollar buys more of it. Converting indirect quotes to direct ones before you start avoids both mistakes.

The second is the rate for revenues, expenses, gains, and losses. The rule is the rate on the date each item is recognized; a weighted-average rate is only a practical stand-in for many items spread across the period. It does not fit an item recognized on a single date, such as a gain on the sale of land, which takes the rate on that date, or revenue bunched into one season, which needs an average weighted to match its timing. Suppose Grizzly's Year 2 results had also included a £30,000 gain on selling land in March, when the pound was worth \$1.26. The gain would be translated at £30,000 × \$1.26 = \$37,800, not at the \$1.22 average, and translated net income would be \$97,600 + \$37,800 = \$135,400.

<MultipleChoice id="q-rqymbc">

Polar Holdings Ltd., a U.K. subsidiary of Bear Co. whose functional currency is the British pound, held net assets of £720,000 throughout Year 2. It had no income or expenses, paid no dividends, and issued no stock. Exchange rates were quoted in pounds per U.S. dollar:

| Date | Pounds per dollar |
|---|---:|
| January 1, Year 2 | £0.72 |
| Weighted average, Year 2 | 0.75 |
| December 31, Year 2 | 0.80 |

What effect does translating Polar Holdings' statements have on Bear's Year 2 other comprehensive income?

- \$0
  > Polar Holdings' net assets did not change in pounds, but their dollar value did, because the rate changed. Translating them at the year-end rate captures that change in OCI.
- \$57,600 increase
  > This multiplies the pound amounts by the quotes (£720,000 × 0.80 less £720,000 × 0.72), as if they were dollars per pound. These quotes are pounds per dollar, so you divide by them.
- \$100,000 increase
  > The amount is right, but the direction is reversed. A rise from £0.72 to £0.80 per dollar means each dollar buys more pounds, so the pound weakened and the net assets are worth fewer dollars.
- [o] \$100,000 decrease
  > The net assets were worth £720,000 ÷ 0.72 = \$1,000,000 at the start of the year and £720,000 ÷ 0.80 = \$900,000 at the end, a \$100,000 translation loss in OCI.

With indirect quotes (pounds per dollar), divide the pound amounts by the rate to get dollars. Polar Holdings' net assets translate to £720,000 ÷ 0.72 = \$1,000,000 at January 1 and £720,000 ÷ 0.80 = \$900,000 at December 31. With no income, dividends, or stock issued, the whole \$100,000 decrease is the translation adjustment, a loss in OCI. The pound weakened, which is what a rising indirect quote means. The weighted-average rate is not needed, because there are no revenues or expenses to translate.

</MultipleChoice>

<MultipleChoice id="q-bsyb73">

Grizzly France SAS, a French subsidiary of Bear Co., uses the euro as its functional currency. For Year 2, it reported revenues of €1,000,000 and expenses of €700,000, both recognized evenly during the year, and a €100,000 gain on the sale of land on October 1, Year 2. Exchange rates for Year 2, in U.S. dollars per euro, were:

| Rate | Dollars per euro |
|---|---:|
| January 1, Year 2 | \$1.20 |
| Weighted average, Year 2 | 1.15 |
| October 1, Year 2 | 1.08 |
| December 31, Year 2 | 1.10 |

What amount should appear as net income in Grizzly France's Year 2 income statement translated into dollars?

- [o] \$453,000
  > Income from operations of €300,000 at the \$1.15 average rate (\$345,000), plus the €100,000 gain at the \$1.08 rate on the date of the sale (\$108,000).
- \$455,000
  > This translates the gain at the year-end rate. The gain was recognized on October 1, so it takes the rate on that date; the year-end rate is for assets and liabilities.
- \$460,000
  > This translates the gain at the weighted-average rate along with everything else. An average stands in for items recognized evenly through the year, not for a gain recognized on a single date.
- \$480,000
  > This translates net income at the January 1 rate. Revenues, expenses, gains, and losses take the rates on the dates they are recognized, not the opening rate.

Revenues, expenses, gains, and losses are translated at the rates on the dates they are recognized. A weighted-average rate is a practical substitute for items spread evenly over the year, so the revenues and expenses take the \$1.15 average: €300,000 × \$1.15 = \$345,000. The gain on the land sale was recognized on one date and takes that date's rate: €100,000 × \$1.08 = \$108,000. Translated net income is \$453,000.

</MultipleChoice>

---

## Presenting the Translation Adjustment {/* #presenting-the-translation-adjustment */}

The year's translation adjustment is a component of OCI, and the cumulative amount sits in AOCI within equity. For Grizzly, the Year 2 amounts that flow into Bear Co.'s consolidated statements are:

| Grizzly's contribution to comprehensive income, Year 2 | Amount |
| --- | --: |
| Net income | \$97,600 |
| Other comprehensive loss: foreign currency translation adjustment | (\$26,000) |
| **Comprehensive income** | **\$71,600** |

| Equity attributable to Grizzly in consolidation | Amount |
| --- | --: |
| Common stock | \$300,000 |
| Retained earnings | \$453,000 |
| AOCI (translation adjustment) | (\$81,000) |
| **Total** | **\$672,000** |

The general OCI rules in the FAR [Statement of Comprehensive Income](../../far/financial-statement-presentation/comprehensive-income.md#presenting-comprehensive-income) chapter apply. The adjustment appears in a single continuous statement of comprehensive income or in a separate statement right after the income statement, never only in the statement of changes in equity, and it is shown net of tax or before tax with the tax effect on its own line. Often there is no tax effect, because a parent that intends to reinvest the subsidiary's earnings indefinitely records no deferred taxes on its investment. The notes roll the CTA forward from its beginning to its ending balance, showing the period's adjustment, the taxes allocated to it, and any amounts reclassified into net income. Gains and losses on a hedge of a net investment in a foreign operation join the CTA and are released with it (see [Derivatives and Hedge Accounting](./derivatives-and-hedge-accounting.md#three-kinds-of-hedges)).

<MultipleChoice id="q-gs2ptm">

Bear Co. reports the following foreign currency items for Year 2:

| Item | Amount |
|---|---:|
| Translation adjustment on its U.K. subsidiary, whose functional currency is the pound | \$50,000 gain |
| Remeasurement gain on its Mexican subsidiary, whose functional currency is the U.S. dollar | 12,000 gain |
| Transaction loss on a payable to a German supplier, denominated in euros | 8,000 loss |

Bear does not plan to reinvest the U.K. subsidiary's earnings indefinitely, so it records deferred taxes at 25% on the translation adjustment. Bear has no other items of other comprehensive income. What amount should Bear report as other comprehensive income for Year 2, net of tax?

- [o] \$37,500
  > The \$50,000 translation gain less the \$12,500 of deferred tax allocated to it. The remeasurement gain and the transaction loss go to net income.
- \$41,500
  > This adds the \$12,000 remeasurement gain and subtracts the \$8,000 transaction loss. Remeasurement and transaction gains and losses are reported in net income; only the translation adjustment goes to OCI.
- \$49,500
  > This adds the \$12,000 remeasurement gain. A subsidiary whose functional currency is the U.S. dollar is remeasured, and its remeasurement gain or loss goes to net income.
- \$50,000
  > This ignores the tax effect. OCI is presented net of tax, or before tax with the tax shown on its own line, so the amount net of tax is \$37,500.

Only translation adjustments go to OCI; remeasurement gains and losses and transaction gains and losses go to net income. The translation gain is reported net of its tax effect (or before tax, with the tax on its own line): \$50,000 - 25% × \$50,000 = \$37,500. Bear's Year 2 net income includes the \$12,000 remeasurement gain and the \$8,000 transaction loss.

</MultipleChoice>

<MultipleChoice id="q-tct7fb">

Bear Co. presents a separate income statement. For Year 2, it has a \$45,000 translation loss on its U.K. subsidiary, whose functional currency is the British pound. Which of the following is an acceptable way for Bear to present the translation loss?

- Within other expenses, as a deduction in arriving at net income
  > Reporting the loss in net income is the treatment for remeasurement and transaction gains and losses. A translation adjustment bypasses net income and is reported in other comprehensive income.
- [o] In OCI, in a separate statement right after the income statement
  > When a company presents a separate income statement, its other comprehensive income, including the translation adjustment, appears in a statement of comprehensive income that immediately follows it.
- Only in the statement of changes in stockholders' equity
  > The translation adjustment must appear in a statement of comprehensive income, either a single continuous statement or a separate one after the income statement, never only in the statement of changes in equity.
- Directly in retained earnings, as an adjustment to the opening balance
  > Translation adjustments are not error corrections or accounting changes. They are reported in other comprehensive income each period and accumulate in AOCI, not in retained earnings.

The year's translation adjustment is a component of other comprehensive income, and the cumulative amount sits in AOCI within equity. OCI appears either in a single continuous statement of comprehensive income or in a separate statement immediately after the income statement. Because Bear presents a separate income statement, the loss goes in the statement of comprehensive income that follows it, net of tax or before tax with the tax effect on its own line. It stays out of net income until Bear sells or liquidates the subsidiary.

</MultipleChoice>

### When the Subsidiary Is Not Wholly Owned {/* #when-the-subsidiary-is-not-wholly-owned */}

When a noncontrolling interest (NCI) owns part of a foreign subsidiary, it bears its share of the exchange rate effect, so its share of the translation adjustment is attributed to it, just like its share of net income (ASC 830-30-45-17). The consolidated statement of comprehensive income shows, on its face, net income and comprehensive income each split between the parent and the NCI.

Suppose Bear Co. owns 80% of Grizzly instead of 100%, its own operations earn \$500,000 (excluding anything from Grizzly), and there are no intercompany items, goodwill, or fair value adjustments. The NCI's share of Grizzly's net income is 20% × \$97,600 = \$19,520, and its share of the translation loss is 20% × \$26,000 = \$5,200.

| Bear Co. consolidated, Year 2 | Amount |
| --- | --: |
| Net income | \$597,600 |
| Other comprehensive loss: foreign currency translation adjustment | (26,000) |
| **Comprehensive income** | **\$571,600** |
| Net income attributable to Bear Co. | \$578,080 |
| Net income attributable to the NCI | 19,520 |
| Comprehensive income attributable to Bear Co. | \$557,280 |
| Comprehensive income attributable to the NCI | 14,320 |

The NCI's comprehensive income is \$19,520 - \$5,200 = \$14,320, which is 20% of Grizzly's \$71,600. Bear Co.'s is \$578,080 - \$20,800 = \$557,280. Note that the full \$26,000 appears in consolidated OCI; the split happens only in the attribution lines below comprehensive income.

On the balance sheet, the AOCI line in Bear Co.'s equity holds only Bear Co.'s 80% of the CTA: a debit of \$44,000 at the start of the year, plus its \$20,800 share of the year's loss, for \$64,800 at year-end. The NCI's 20% (a \$16,200 debit) is not in that line. It is part of the NCI balance, which is 20% × \$672,000 = \$134,400.

<MultipleChoice id="q-8u7v5z">

Bear Co. owns 80% of Cub Outfitters Ltd., a U.K. subsidiary whose functional currency is the British pound. For Year 3, Cub's net income translated into dollars is \$250,000, and its translation adjustment is a \$40,000 gain. Bear Co.'s own operations earn net income of \$900,000, excluding anything from Cub. There are no intercompany transactions, goodwill, fair value adjustments, or tax effects. What amount should Bear Co. report as consolidated comprehensive income for Year 3?

- \$1,132,000
  > This is comprehensive income attributable to Bear Co.: \$1,100,000 of net income plus 80% of the \$40,000 gain. Consolidated comprehensive income also includes the NCI's 20% share of Cub's net income and translation gain.
- \$1,150,000
  > This is consolidated net income. Comprehensive income adds other comprehensive income, which includes the translation gain.
- \$1,182,000
  > This includes only Bear Co.'s 80% of the translation gain. The full \$40,000 appears in consolidated OCI; the NCI's \$8,000 share is split off only in the attribution lines below comprehensive income.
- [o] \$1,190,000
  > Consolidated net income of \$1,150,000 (\$900,000 + \$250,000) plus the full \$40,000 translation gain in OCI.

Consolidated statements combine 100% of the subsidiary, so consolidated net income is \$900,000 + \$250,000 = \$1,150,000, and consolidated OCI includes the whole \$40,000 translation gain, for comprehensive income of \$1,190,000. The attribution lines then split it: the NCI gets 20% × (\$250,000 + \$40,000) = \$58,000, and Bear Co. gets \$1,190,000 - \$58,000 = \$1,132,000.

</MultipleChoice>

<MultipleChoice id="q-5pav2u">

On January 1, Year 1, Bear Co. acquired 70% of Bruin AG, a Swiss subsidiary whose functional currency is the Swiss franc. The translation adjustments on Bruin's net assets since then total a \$90,000 credit: a \$40,000 gain in Year 1 and a \$50,000 gain in Year 2. Bruin's translated net income for Year 2 was \$200,000. Bear has no other items of other comprehensive income, and there are no tax effects. What amount should Bear report as accumulated other comprehensive income in its December 31, Year 2, consolidated balance sheet?

- \$28,000
  > This is Bear's 70% of the \$40,000 balance at the start of Year 2. Bear's share of the Year 2 translation gain is added to AOCI by year-end.
- \$35,000
  > This is Bear's 70% of the Year 2 translation gain, the other comprehensive income attributable to Bear for the year. The balance sheet reports the amount accumulated since the acquisition.
- [o] \$63,000
  > Bear's 70% of the \$90,000 cumulative translation adjustment. The NCI's 30%, \$27,000, is part of the noncontrolling interest balance.
- \$90,000
  > This puts the whole cumulative translation adjustment in Bear's AOCI. The NCI's share of the translation adjustment is attributed to it and carried in the noncontrolling interest balance, not in the parent's AOCI.

The NCI bears its share of the exchange rate effect, so its share of each year's translation adjustment is attributed to it, just like its share of net income. Consolidated OCI for Year 2 shows the full \$50,000, split between Bear (\$35,000) and the NCI (\$15,000) in the attribution lines. On the balance sheet, the AOCI line in Bear's equity holds only Bear's 70% of the cumulative amount, 70% × \$90,000 = \$63,000, and the NCI's \$27,000 is part of the noncontrolling interest. Bruin's net income does not affect AOCI.

</MultipleChoice>

### Hedging a Net Investment {/* #hedging-a-net-investment */}

A parent that owns a foreign subsidiary is exposed to the foreign currency through its whole net investment, and it can protect that exposure the way it would protect a receivable: by owing the same currency. If Bear Co. borrows pounds, a fall in the pound shrinks both Grizzly's net assets and the loan in dollars, so the loss on one is offset by a gain on the other.

ASC 815 lets the parent designate a derivative, such as a forward contract to sell the currency, or a **nonderivative** financial instrument, such as a loan payable denominated in the subsidiary's functional currency, as a hedge of its net investment in the foreign operation. The designation needs formal documentation when the hedge begins. Once designated, the hedging instrument's exchange gains and losses go to OCI alongside the translation adjustment, accumulate in the CTA, and are released into net income with it when the subsidiary is sold or liquidated. Without the designation, the loan is an ordinary foreign currency transaction, and its gains and losses go to net income. Either way, the interest on the loan is an expense in net income.

Suppose Bear Co. had borrowed £400,000 on January 1, Year 2, and designated the loan as a hedge of its net investment in Grizzly. As the pound fell from \$1.25 to \$1.20, the loan's dollar amount fell by £400,000 × \$0.05 = \$20,000, a gain:

```journal
Dec 31, Year 2
Dr. Loan Payable[l] 20,000
Cr. OCI: Translation Adjustment[oci] 20,000
```

Bear's OCI from Grizzly for Year 2 becomes the \$26,000 translation loss less the \$20,000 hedge gain, a net loss of \$6,000.

<MultipleChoice id="q-qqjyu8">

On January 1, Year 3, Bear Co. borrows £600,000 and documents the loan as a hedge of its net investment in Polar Ltd., a wholly owned U.K. subsidiary whose functional currency is the pound and whose net assets exceed £600,000 throughout Year 3. Polar's Year 3 translation adjustment is a \$50,000 loss. The pound was worth \$1.30 on January 1, Year 3, averaged \$1.27 during Year 3, and was worth \$1.24 on December 31, Year 3. Ignore income taxes and interest. What amounts should Bear report in its Year 3 consolidated net income and other comprehensive income, respectively, from the loan and the translation of Polar?

- [o] \$0; \$14,000 loss
  > The loan's \$36,000 exchange gain (£600,000 × \$0.06) goes to OCI as a hedge of the net investment and offsets part of the \$50,000 translation loss, leaving a \$14,000 loss.
- \$0; \$32,000 loss
  > This measures the loan's gain from the average rate (£600,000 × \$0.03 = \$18,000). The loan is a monetary liability outstanding from January 1, so its gain runs from the \$1.30 rate when Bear borrowed.
- \$0; \$86,000 loss
  > This treats the loan's exchange effect as a loss. A weaker pound means Bear needs fewer dollars to repay the pounds it owes, which is a gain that offsets the translation loss.
- \$36,000 gain; \$50,000 loss
  > This is the result without the hedge designation, when the loan is an ordinary foreign currency transaction. Because Bear documented the loan as a hedge of its net investment, its exchange gain goes to OCI with the translation adjustment.

A nonderivative financial instrument denominated in the subsidiary's functional currency, such as a loan payable in pounds, can be designated as a hedge of the net investment. Its exchange gains and losses then go to OCI with the translation adjustment rather than to net income. The pound fell \$0.06 while the loan was outstanding, so the loan's dollar amount fell by £600,000 × \$0.06 = \$36,000, a gain. OCI is the \$50,000 translation loss less the \$36,000 hedge gain, a \$14,000 loss, and net income is not affected. The average rate does not enter the calculation.

</MultipleChoice>

### A Foreign Investee Under the Equity Method {/* #a-foreign-investee-under-the-equity-method */}

ASC 830 applies to any foreign entity whose results a company reports, not only to consolidated subsidiaries. An investor that accounts for a foreign investee by the equity method first translates (or remeasures) the investee's statements into dollars under the same rules, and only then applies the equity method to the dollar amounts. Its share of the investee's translated net income goes to its own net income, and its share of the investee's translation adjustment goes to its own OCI, with both added to the investment account. Dividends reduce the investment at the dollar amount received.

Suppose Bear Co. owns 30% of Ursa SA, a French company whose functional currency is the euro, and carries the investment at \$600,000 at the start of Year 2. Ursa's translated statements show net income of \$200,000 and a \$50,000 translation loss, and Ursa declares and pays dividends of €100,000 on a day when the euro is worth \$1.12. Bear records its 30% shares of the income (\$60,000) and of the translation loss (\$15,000), and its dividend of €30,000 × \$1.12 = \$33,600:

```journal
Dec 31, Year 2
Dr. Investment in Ursa SA[a] 45,000
Dr. OCI: Translation Adjustment[oci] 15,000
Cr. Equity in Earnings of Ursa SA[r] 60,000
```

```journal
Dr. Cash[a] 33,600
Cr. Investment in Ursa SA[a] 33,600
```

The investment ends Year 2 at \$600,000 + \$45,000 - \$33,600 = \$611,400. The \$15,000 sits in Bear's AOCI until it sells the investment, when it is released as the [release rules above](#releasing-the-cumulative-translation-adjustment) describe.

<MultipleChoice id="q-48sebd">

On January 1, Year 2, Polar Inc. carries its 25% investment in Bruin Canada Ltd. at \$400,000 and accounts for it by the equity method; it paid \$350,000 for the shares several years ago. Bruin's functional currency is the Canadian dollar. Bruin's Year 2 statements, translated into U.S. dollars, show net income of \$120,000 and a \$40,000 translation gain. During Year 2, Bruin declared and paid dividends of CAD 80,000 on a day when the Canadian dollar was worth \$0.75. The Canadian dollar was worth \$0.78 on December 31, Year 2. What amount should Polar report as its investment in Bruin in its December 31, Year 2, balance sheet?

- \$415,000
  > This leaves out Polar's share of Bruin's translation adjustment. An equity method investor records its share of the investee's OCI, including the translation adjustment, in the investment account and its own OCI.
- [o] \$425,000
  > The \$400,000 opening balance, plus 25% of the \$120,000 net income and 25% of the \$40,000 translation gain, less the \$15,000 dividend received (CAD 20,000 × \$0.75).
- \$440,000
  > This leaves out the dividend. Dividends from an equity method investee are a return of the investment and reduce its carrying amount.
- \$455,000
  > This adds the whole \$40,000 translation gain. Polar owns 25% of Bruin, so it records only its 25% share, \$10,000.

The equity method is applied to the investee's translated statements. Polar records 25% × \$120,000 = \$30,000 of equity in earnings and 25% × \$40,000 = \$10,000 of translation gain in its own OCI, both added to the investment. Its dividend of 25% × CAD 80,000 = CAD 20,000 was received at \$0.75, so it reduces the investment by \$15,000. The investment is \$400,000 + \$30,000 + \$10,000 - \$15,000 = \$425,000. The original cost and the year-end rate do not enter the calculation.

</MultipleChoice>

### Translating the Statement of Cash Flows {/* #translating-the-statement-of-cash-flows */}

A translated statement of cash flows cannot be built from the changes in the translated balance sheet, because every balance sheet change in dollars mixes real cash flows with the effect of the rate change. ASC 830 instead translates each cash flow at the exchange rate when it occurred, and an appropriately weighted average rate may be used if the result is substantially the same. The effect of exchange rate changes on the cash held in foreign currency is then reported as a separate line in the reconciliation of the change in cash. It is not an operating, investing, or financing activity, because no cash moved.

Suppose Cub Outfitters Ltd., a U.K. subsidiary whose functional currency is the pound, began Year 2 with cash of £100,000 and ended it with £140,000. Operations brought in £60,000 evenly over the year, and it paid £20,000 for equipment when the pound was worth \$1.23. With Grizzly's Year 2 rates (\$1.25 on January 1, a \$1.22 average, and \$1.20 on December 31):

| Cash flow line | Pounds | Rate | Dollars |
| --- | --: | --- | --: |
| Net cash from operating activities | £60,000 | \$1.22 average | \$73,200 |
| Purchase of equipment | (20,000) | \$1.23 when paid | (24,600) |
| Effect of exchange rate changes on cash | | | (5,600) |
| **Net increase in cash** | **£40,000** | | **\$43,000** |
| Cash, January 1 | 100,000 | \$1.25 | 125,000 |
| Cash, December 31 | £140,000 | \$1.20 | \$168,000 |

The \$5,600 is the difference between the \$43,000 change in translated cash and the \$48,600 of translated cash flows. It can be checked the same way as the translation adjustment: the opening cash lost £100,000 × \$0.05 = \$5,000, the operating inflow lost £60,000 × \$0.02 = \$1,200, and the pounds spent on equipment at \$1.23 escaped £20,000 × \$0.03 = \$600 of the fall.

<MultipleChoice id="q-dsupu4">

Sun Bear GmbH, a German subsidiary of Bear Co., uses the euro as its functional currency. Its cash rose from €200,000 on January 1, Year 2, to €300,000 on December 31, Year 2. During Year 2, its operations provided €150,000 of cash evenly over the year, and it paid €50,000 for equipment when the euro was worth \$1.12. It also had a €30,000 noncash gain on the sale of land for a note receivable. The euro was worth \$1.10 on January 1, averaged \$1.15 for the year, and was worth \$1.20 on December 31, Year 2. What amount should Sun Bear report as the effect of exchange rate changes on cash in its Year 2 statement of cash flows translated into dollars?

- \$20,000
  > This is only the effect on the opening cash, €200,000 × \$0.10. The euro also rose after the operating cash came in at the average rate, and after the equipment was paid for at \$1.12.
- [o] \$23,500
  > The change in translated cash of \$140,000 (\$360,000 - \$220,000), less operating cash flows of \$172,500 (€150,000 × \$1.15) and plus the \$56,000 paid for equipment (€50,000 × \$1.12).
- \$27,500
  > This leaves out the equipment purchase. The €50,000 left before the euro rose from \$1.12 to \$1.20, which reduces the effect on cash by €50,000 × \$0.08 = \$4,000.
- \$30,000
  > This applies the full year's rate change to the ending cash of €300,000. Only the opening cash was held for the whole year; the year's cash flows came and went at other rates.

Each cash flow is translated at the rate when it occurred, and the effect of exchange rate changes on cash is the balancing line in the reconciliation of the change in cash. Translated cash rose from €200,000 × \$1.10 = \$220,000 to €300,000 × \$1.20 = \$360,000, or \$140,000. The translated cash flows are \$172,500 from operations less \$56,000 for equipment, or \$116,500, so the effect of exchange rate changes is \$140,000 - \$116,500 = \$23,500. As a check: €200,000 × \$0.10 + €150,000 × \$0.05 - €50,000 × \$0.08 = \$20,000 + \$7,500 - \$4,000 = \$23,500. The noncash land sale is not a cash flow.

</MultipleChoice>

<MultipleChoice id="q-8eh7ww">

Kodiak SA, a French subsidiary of Bear Co., uses the euro as its functional currency. In Year 2, its operating activities provided €400,000 of cash, received evenly during the year, and it had no investing or financing cash flows. Its cash rose from €100,000 on January 1 to €500,000 on December 31, Year 2. The euro was worth \$1.20 on January 1, averaged \$1.15 for the year, and was worth \$1.10 on December 31, Year 2. What amount should Kodiak report as net cash provided by operating activities in its Year 2 statement of cash flows translated into dollars?

- \$430,000
  > This is the change in translated cash (\$550,000 - \$120,000), which includes the effect of exchange rate changes. That effect, a \$30,000 decrease, is reported on its own line, not within operating activities.
- \$440,000
  > This translates the operating cash flows at the year-end rate. Cash flows are translated at the rates when they occurred, here the weighted-average rate, because they came in evenly.
- [o] \$460,000
  > The €400,000 of operating cash flows at the \$1.15 average rate, a fair stand-in for the rates on the dates the cash came in evenly during the year.
- \$480,000
  > This translates the operating cash flows at the January 1 rate. Cash flows are translated at the rates when they occurred, not at the opening rate.

Cash flows are translated at the exchange rates in effect when they occurred, and a weighted-average rate may be used when the result is substantially the same, as it is for cash received evenly: €400,000 × \$1.15 = \$460,000. Translated cash rose by €500,000 × \$1.10 - €100,000 × \$1.20 = \$430,000, so the effect of exchange rate changes on cash is a separate \$30,000 decrease in the reconciliation: €100,000 × \$0.10 on the opening cash plus €400,000 × \$0.05 on the year's inflow.

</MultipleChoice>

---

## Releasing the Cumulative Translation Adjustment {/* #releasing-the-cumulative-translation-adjustment */}

The CTA stays in AOCI for as long as the parent holds the foreign entity, because until then the exchange rate effect is unrealized. ASC 830-30-40-1 releases it when the investment is **sold** or the foreign entity is **completely or substantially completely liquidated**. The amount attributable to that entity is removed from AOCI and reported in net income as part of the gain or loss on the sale or liquidation, in the same period.

Return to the 100%-owned case. On January 1, Year 3, while the rate is still \$1.20, Bear Co. sells Grizzly for \$700,000 in cash. In consolidation, Grizzly's net assets are carried at \$672,000 and its CTA is the \$81,000 debit. The price exceeds the carrying amount by \$28,000, but the \$81,000 of accumulated translation losses must now be recognized, so the net result is a **loss of \$53,000**:

```journal
Jan 1, Year 3
Dr. Cash[a] 700,000
Dr. Loss on Sale of Grizzly Ltd.[lo] 53,000
Cr. Net Assets of Grizzly Ltd.[a] 672,000
Cr. AOCI (Translation Adjustment)[e] 81,000
```

In Year 3 OCI, the release appears as a **reclassification adjustment** of \$81,000, a positive item that offsets the \$81,000 of translation losses now inside the loss on sale. Without it, the same exchange loss would be counted twice in comprehensive income: once in OCI in the years it arose and again in net income now. The sale's net effect on Year 3 comprehensive income is the \$53,000 loss in net income plus the \$81,000 reclassification, or \$28,000, the excess of the price over the carrying amount.

The exam point is which events release the CTA:

| Event | CTA released into net income |
| --- | --- |
| Sale of the entire investment | All of it |
| Complete or substantially complete liquidation | All of it |
| Loss of control, even if the parent keeps an interest | All of it |
| Partial sale of a subsidiary, control kept | None; a pro rata share moves to the NCI |
| Partial sale of an equity method investment in a foreign entity | A pro rata share |
| Sale of a business or assets within a foreign entity, short of liquidating it | None |
| Dividends from the subsidiary | None |

The rows on control follow the consolidation rules in [Changes in the Parent's Ownership Interest](./consolidated-financial-statements.md#changes-in-the-parents-ownership-interest). If Bear Co. sold only 20% of Grizzly and kept control, the sale would be an equity transaction with no gain or loss in net income, and none of the CTA would be released. Instead, 20% of the \$81,000 debit, or \$16,200, would be reattributed from Bear Co.'s AOCI to the NCI, with the offset in additional paid-in capital. If Bear Co. sold 60% and kept 40%, it would lose control and deconsolidate Grizzly, and the **entire** \$81,000 would be released into the gain or loss, even though Bear Co. keeps an equity method investment.

<MultipleChoice id="q-rgj7m6">

Bear Co. owns 100% of Sun Bear GmbH, whose functional currency is the euro. On July 1, Year 3, Sun Bear's net assets are carried at \$900,000 in Bear's consolidated statements, and Bear's AOCI includes a \$60,000 credit cumulative translation adjustment (CTA) for Sun Bear. On that date, Bear sells 70% of Sun Bear's shares for \$700,000 in cash and keeps 30%, which gives it significant influence. The retained 30% has a fair value of \$300,000. What amount of gain should Bear report in its Year 3 net income on the sale?

- \$40,000
  > This subtracts the \$60,000 CTA as if it were a debit balance. A credit CTA is an accumulated translation gain, so releasing it increases the gain on the sale.
- \$100,000
  > This leaves the CTA in AOCI. When Bear loses control of the foreign entity, the entire CTA is released into net income as part of the gain.
- \$142,000
  > This releases only 70% of the CTA, as for a partial sale of an equity method investment. Losing control of a subsidiary releases all of it, even though Bear keeps an equity method interest.
- [o] \$160,000
  > The \$700,000 received plus the \$300,000 fair value of the retained interest, less the \$900,000 carrying amount, plus the entire \$60,000 credit CTA released from AOCI.

Selling 70% takes Bear from control to significant influence, so it deconsolidates Sun Bear, remeasures the retained interest to fair value, and releases the entire CTA into the gain: \$700,000 + \$300,000 - \$900,000 + \$60,000 = \$160,000. Year 3 OCI shows a \$60,000 reclassification adjustment, so the accumulated translation gain is not counted twice in comprehensive income.

```journal
Jul 1, Year 3
Dr. Cash[a] 700,000
Dr. Investment in Sun Bear GmbH[a] 300,000
Dr. AOCI (Translation Adjustment)[e] 60,000
Cr. Net Assets of Sun Bear GmbH[a] 900,000
Cr. Gain on Sale of Sun Bear GmbH[g] 160,000
```

</MultipleChoice>

<MultipleChoice id="q-h5kjsb">

Grizzly Inc. owns 40% of Kodiak SA, a French company whose functional currency is the euro, and accounts for the investment by the equity method. On October 1, Year 3, the investment is carried at \$800,000, and Grizzly's AOCI includes a \$60,000 credit translation adjustment from it. On that date, Grizzly sells half of its shares (20% of Kodiak) for \$450,000 and keeps the other 20%, which still gives it significant influence. What amount of gain should Grizzly report in its Year 3 net income on the sale?

- \$20,000
  > This subtracts the released translation adjustment as if it were a loss. A credit balance is an accumulated translation gain, so releasing half of it adds \$30,000 to the gain.
- \$50,000
  > This releases none of the translation adjustment. A partial sale of an equity method investment in a foreign entity releases a pro rata share of the related amount into net income.
- [o] \$80,000
  > The \$450,000 price less half the carrying amount (\$400,000), plus half of the \$60,000 credit translation adjustment (\$30,000) released into net income.
- \$110,000
  > This releases the entire translation adjustment. Grizzly sold half of its investment and keeps significant influence, so only a pro rata half is released; the rest stays in AOCI.

For an equity method investment in a foreign entity, a partial sale releases a pro rata share of the related translation adjustment into net income. Grizzly sold half of its shares, so it removes half of the carrying amount (\$400,000) and releases half of the \$60,000 (\$30,000): \$450,000 - \$400,000 + \$30,000 = \$80,000. The remaining \$400,000 investment and \$30,000 of translation adjustment stay on the books under the equity method. A subsidiary is different: a partial sale that keeps control releases none of the CTA, and a loss of control releases all of it.

```journal
Oct 1, Year 3
Dr. Cash[a] 450,000
Dr. AOCI (Translation Adjustment)[e] 30,000
Cr. Investment in Kodiak SA[a] 400,000
Cr. Gain on Sale of Investment[g] 80,000
```

</MultipleChoice>

---

## Remeasurement: The Temporal Method {/* #remeasurement-the-temporal-method */}

**Remeasurement** applies when the subsidiary's functional currency is the parent's reporting currency (or the economy is highly inflationary). The aim is to produce the same dollar amounts that would have resulted if the subsidiary had recorded its transactions in dollars from the start. So items carried at historical cost keep their historical rates, and only monetary items (cash and amounts to be received or paid in a fixed number of currency units) move with the current rate.

| Item | Rate |
| --- | --- |
| Monetary assets and liabilities (cash, receivables, payables, debt) | Current rate |
| Nonmonetary assets and liabilities (inventory at cost, fixed assets, intangibles, prepaid expenses, deferred revenue) | Historical rates |
| Common stock and APIC | Historical rate |
| Revenues and most expenses | Average rate |
| Cost of goods sold, depreciation, and amortization | Historical rates of the related assets |

Cost of goods sold is usually remeasured in pieces: beginning inventory at the rates when it was bought, plus purchases at the rates when they were made (the average rate, if they were made evenly through the year), less ending inventory at its own historical rates. The ending inventory figure is the same one that appears in the remeasured balance sheet.

The balancing figure is a **remeasurement gain or loss**, and it is reported in **net income**, not OCI, because a subsidiary whose functional currency is the dollar is in substance part of the parent's dollar business, and its local currency balances behave like the parent's own foreign currency receivables and payables. A subsidiary with more monetary liabilities than monetary assets gains when the local currency weakens (it owes fewer dollars) and loses when the currency strengthens.

| Feature | Translation (current rate) | Remeasurement (temporal) |
| --- | --- | --- |
| When used | Functional currency is the local currency | Functional currency is the reporting currency, or highly inflationary economy |
| Assets and liabilities | All at current rate | Monetary at current, nonmonetary at historical |
| Revenues and expenses | Average rate | Average rate, except historical for COGS and depreciation |
| Resulting adjustment | Translation adjustment in **OCI** | Remeasurement gain or loss in **net income** |

:::tip[Memory Aid]

**C**urrent rate method produces the **C**TA, which goes to O**C**I. **T**emporal method goes **T**o income.

:::

<MultipleChoice id="q-a64pef">

Panda Industries, a subsidiary of Bear Co., keeps its books in Mexican pesos (MXN), but its functional currency is the U.S. dollar. It uses the FIFO method. For Year 2:

| Item | Pesos | Rate when acquired |
|---|---:|---:|
| Beginning inventory | MXN 1,000,000 | \$0.040 |
| Purchases, made evenly during the year | 6,000,000 | 0.045 (average) |
| Ending inventory, bought in the fourth quarter | 1,500,000 | 0.047 |

The exchange rate at December 31, Year 2, is \$0.050 per peso. What amount should Panda report as cost of goods sold in its Year 2 income statement remeasured into dollars?

- \$235,000
  > This remeasures ending inventory at the current rate. Inventory carried at cost is nonmonetary, so it keeps the \$0.047 rate from when it was bought.
- [o] \$239,500
  > Beginning inventory of \$40,000 plus purchases of \$270,000, less ending inventory of \$70,500, each at its own historical rate.
- \$247,500
  > This remeasures the MXN 5,500,000 of cost of goods sold at the average rate. Under the temporal method, cost of goods sold follows the historical rates of the inventory sold, and the beginning inventory was bought at \$0.040.
- \$275,000
  > This uses the year-end rate for all of cost of goods sold (MXN 5,500,000 × \$0.050). Even the current rate method uses the average rate for expenses; the temporal method uses historical rates for cost of goods sold.

Under the temporal method, cost of goods sold follows the historical rates of the inventory sold, so it is remeasured in pieces: beginning inventory of MXN 1,000,000 × \$0.040 = \$40,000, plus purchases of MXN 6,000,000 × \$0.045 = \$270,000, less ending inventory of MXN 1,500,000 × \$0.047 = \$70,500, for \$239,500. Ending inventory appears in the remeasured balance sheet at the same \$70,500.

</MultipleChoice>

<MultipleChoice id="q-byv3qu">

Panda Industries, a subsidiary of Bear Co., keeps its books in Mexican pesos, but its functional currency is the U.S. dollar. Which of the following items in Panda's December 31, Year 2, balance sheet should be remeasured into dollars at the exchange rate on that date?

- Prepaid insurance covering Year 3
  > A prepaid expense is nonmonetary: it will be used up as coverage, not collected as a fixed number of pesos. It keeps the historical rate when the premium was paid.
- Inventory carried at cost
  > Inventory carried at cost is nonmonetary, so it keeps the historical rates when it was bought.
- Revenue collected in advance from customers
  > Deferred revenue is nonmonetary: Panda will settle it by delivering goods or services, not by paying a fixed number of pesos. It keeps the historical rate when the cash was received.
- [o] A note payable due in pesos in Year 5
  > A note payable is a monetary item, an amount to be paid in a fixed number of pesos, so it is remeasured at the current rate.

Under the temporal method, monetary items (cash and amounts to be received or paid in a fixed number of currency units) are remeasured at the current rate, so their dollar amounts move with the exchange rate. Nonmonetary items, such as inventory at cost, prepaid expenses, fixed assets, and deferred revenue, keep their historical rates, which gives the dollar amounts Panda would have recorded had it kept its books in dollars. Of the four items, only the note payable is monetary.

</MultipleChoice>

### Example: Bear Co. Remeasures Panda Industries {/* #example-bear-co-remeasures-panda-industries */}

Bear Co. owns 100% of Panda Industries, a subsidiary in Mexico that keeps its books in pesos (MXN). Panda sells mainly to U.S. customers and is financed in dollars by Bear Co., so its functional currency is the U.S. dollar.

| Rate | Dollars per peso |
| --- | --: |
| Current (December 31) | \$0.055 |
| When fixed assets were bought | \$0.065 |
| When inventory was bought (both the goods sold and ending inventory) | \$0.060 |
| When common stock was issued | \$0.070 |
| Weighted average for the year | \$0.058 |

| Balance sheet | Pesos | Rate | Dollars |
| --- | --: | --- | --: |
| Cash | MXN 2,000,000 | \$0.055 current | \$110,000 |
| Accounts receivable | MXN 3,000,000 | \$0.055 current | \$165,000 |
| Inventory at cost | MXN 4,000,000 | \$0.060 historical | \$240,000 |
| Fixed assets, net | MXN 10,000,000 | \$0.065 historical | \$650,000 |
| **Total assets** | **MXN 19,000,000** | | **\$1,165,000** |
| Accounts payable | MXN 2,500,000 | \$0.055 current | \$137,500 |
| Long-term debt | MXN 5,000,000 | \$0.055 current | \$275,000 |
| **Total liabilities** | **MXN 7,500,000** | | **\$412,500** |
| Common stock | MXN 5,000,000 | \$0.070 historical | \$350,000 |
| Beginning retained earnings | | From last year | \$297,500 |

| Income statement | Pesos | Rate | Dollars |
| --- | --: | --- | --: |
| Revenues | MXN 12,000,000 | \$0.058 average | \$696,000 |
| Cost of goods sold | MXN 7,000,000 | \$0.060 historical | (\$420,000) |
| Depreciation | MXN 1,000,000 | \$0.065 historical | (\$65,000) |
| Other expenses | MXN 2,000,000 | \$0.058 average | (\$116,000) |
| **Income before remeasurement gain or loss** | | | **\$95,000** |

Equity must equal remeasured net assets: \$1,165,000 - \$412,500 = \$752,500. Before the remeasurement item, equity is \$350,000 + \$297,500 + \$95,000 = \$742,500. The \$10,000 difference is a **remeasurement gain**, reported in net income:

$$
\text{Net income} = \$95{,}000 + \$10{,}000 = \$105{,}000
$$

Ending retained earnings are \$297,500 + \$105,000 = \$402,500, and total equity is \$350,000 + \$402,500 = \$752,500. The gain makes sense: Panda owes more pesos (MXN 7,500,000 of monetary liabilities) than it holds (MXN 5,000,000 of monetary assets), and the peso weakened (the year-end rate of \$0.055 is below the average of \$0.058), so its net peso debt now costs fewer dollars.

<MultipleChoice id="q-nws6mj">

Sloth SARL, a French subsidiary of Bear Co., keeps its books in euros, but its functional currency is the U.S. dollar. At December 31, Year 2, Sloth reports the following assets, along with accounts payable of €120,000:

| Asset | Euros | Rate when acquired |
|---|---:|---:|
| Cash | €100,000 | |
| Accounts receivable | 200,000 | |
| Inventory, at cost | 150,000 | \$1.15 |
| Equipment, net | 500,000 | 1.05 |

The exchange rate is \$1.20 per euro at December 31, Year 2, and the weighted average for Year 2 is \$1.18. What amount should Sloth report as total assets in its statements remeasured into dollars?

- [o] \$1,057,500
  > Cash and receivables are monetary, so they take the current rate (€300,000 × \$1.20 = \$360,000); inventory (\$172,500) and equipment (\$525,000) keep their historical rates.
- \$1,065,000
  > This remeasures inventory at the current rate, as if it were monetary. Inventory carried at cost is nonmonetary, so it keeps the \$1.15 rate from when it was bought.
- \$1,121,000
  > This uses the weighted-average rate for every asset. The average rate is for revenues and most expenses, not for balance sheet items.
- \$1,140,000
  > This translates every asset at the current rate, which is the current rate method for a subsidiary whose functional currency is the euro. Sloth's functional currency is the dollar, so its statements are remeasured under the temporal method.

The temporal method produces the dollar amounts Sloth would have reported had it kept its books in dollars. Monetary items take the current rate: (€100,000 + €200,000) × \$1.20 = \$360,000. Nonmonetary items keep their historical rates: inventory of €150,000 × \$1.15 = \$172,500 and equipment of €500,000 × \$1.05 = \$525,000. Total assets are \$1,057,500. The accounts payable do not affect total assets, and the remeasurement gain or loss that balances the statements goes to net income.

</MultipleChoice>

<MultipleChoice id="q-gn8c2d">

Cub Mining Ltd., an Australian subsidiary of Bear Co., keeps its books in Australian dollars, but its functional currency is the U.S. dollar. Throughout Year 2, its monetary liabilities, mainly Australian-dollar bank loans, exceed its monetary assets, while most of its assets are equipment and inventory and its total assets exceed its total liabilities. During Year 2, the Australian dollar strengthens against the U.S. dollar. What is the effect of converting Cub's Year 2 statements into U.S. dollars on Bear's consolidated net income and other comprehensive income, respectively?

- [o] Loss; no effect
  > Cub is remeasured, so the exchange effect goes to net income. With more monetary liabilities than monetary assets, a stronger Australian dollar means Cub's net debt costs more U.S. dollars, a loss.
- Gain; no effect
  > The effect does go to net income, but its direction is reversed. A net monetary liability position gains when the local currency weakens and loses when it strengthens.
- No effect; loss
  > This puts the remeasurement loss in OCI. Remeasurement gains and losses go to net income; only translation adjustments go to OCI.
- No effect; gain
  > This translates Cub as if its functional currency were the Australian dollar, which would give a translation gain in OCI on its positive net assets. Cub's functional currency is the U.S. dollar, so it is remeasured instead.

Because Cub's functional currency is the U.S. dollar, its Australian-dollar books are remeasured under the temporal method, and the remeasurement gain or loss goes to net income. Monetary items take the current rate, while equipment and inventory keep their historical rates and are not affected. Cub's monetary liabilities exceed its monetary assets, so when the Australian dollar strengthens, the net liability costs more U.S. dollars to settle, and Cub reports a remeasurement loss. OCI is not affected.

</MultipleChoice>

### Computing the Remeasurement Gain or Loss Directly {/* #computing-the-remeasurement-gain-or-loss-directly */}

The remeasurement gain or loss can be found without building the whole balance sheet, because under the temporal method only monetary items are exposed to the rate. Everything else keeps a historical rate and cannot gain or lose. So the gain or loss comes from the **net monetary position** (monetary assets less monetary liabilities), and it is worked out the same way as the check on the translation adjustment: each part of the position is multiplied by the change in rate from the day it arose to year-end. The opening position is exposed for the whole year. Cash flows from operations, received and paid evenly, are exposed from the average rate. A purchase of equipment or inventory takes pesos out of the position at the rate on its date, so it removes that much exposure from then on.

Suppose that in the year after the [example](#example-bear-co-remeasures-panda-industries), Panda begins with its net monetary liability of MXN 2,500,000 (MXN 7,500,000 of monetary liabilities less MXN 5,000,000 of monetary assets) at \$0.055. Its operations add a net MXN 3,000,000 to its monetary items evenly over the year, at an average rate of \$0.052, and in October it pays MXN 1,000,000 for equipment when the peso is worth \$0.051. The year-end rate is \$0.050.

| Source | Calculation | Effect |
| --- | --- | --: |
| Opening net monetary liability | -MXN 2,500,000 × (\$0.050 - \$0.055) | \$12,500 |
| Net inflow from operations | MXN 3,000,000 × (\$0.050 - \$0.052) | (6,000) |
| Equipment bought in October | -MXN 1,000,000 × (\$0.050 - \$0.051) | 1,000 |
| **Remeasurement gain** | | **\$7,500** |

Panda gains on the debt it owed while the peso fell, loses on the pesos it collected during the year, and avoids part of that loss by spending pesos on equipment before the peso fell further.

<MultipleChoice id="q-bk4t3b">

Sloth SARL, a French subsidiary of Bear Co., keeps its books in euros, but its functional currency is the U.S. dollar. On January 1, Year 2, its monetary assets are €300,000 and its monetary liabilities are €800,000; it also holds inventory of €250,000 and equipment of €600,000. During Year 2, its operations add a net €200,000 to its monetary items, evenly over the year, and it has no other transactions that affect its monetary items. The euro was worth \$1.20 on January 1, averaged \$1.15 for the year, and was worth \$1.10 on December 31, Year 2. What amount should Sloth report as the remeasurement gain in its Year 2 income statement remeasured into dollars?

- \$30,000
  > This applies the full year's rate change to the ending net monetary liability of €300,000. The opening liability of €500,000 was exposed for the whole year, and the €200,000 added during the year was exposed only from the average rate.
- [o] \$40,000
  > A \$50,000 gain on the opening net monetary liability of €500,000 (× \$0.10), less a \$10,000 loss on the €200,000 added during the year (× \$0.05).
- \$50,000
  > This is only the gain on the opening net monetary liability. The €200,000 added from operations came in at the average rate and lost \$0.05 per euro by year-end.
- \$80,000
  > This treats only the monetary liabilities as exposed (€800,000 × \$0.10). Monetary assets are remeasured at the current rate too, so the exposure is the net monetary position.

Under the temporal method, only monetary items are exposed to rate changes, so the remeasurement gain or loss comes from the net monetary position. Sloth began with a net monetary liability of €800,000 - €300,000 = €500,000, and the euro fell \$0.10, a gain of \$50,000. The €200,000 of net monetary items from operations arrived at the \$1.15 average rate and fell to \$1.10, a loss of \$10,000. The remeasurement gain is \$40,000. The inventory and equipment keep their historical rates and do not affect it.

</MultipleChoice>

### Assets Carried at Current Value {/* #assets-carried-at-current-value */}

The temporal method takes its name from timing: each nonmonetary item is remeasured at the rate on the date of the price it is carried at. For an item carried at historical cost, that date is the purchase date. For an item carried at a current price, such as an equity security measured at fair value, it is the balance sheet date, so the item takes the current rate. Suppose Panda had bought shares for MXN 1,000,000 when the peso was worth \$0.060, and their fair value at year-end is MXN 1,200,000. They are remeasured at MXN 1,200,000 × \$0.055 = \$66,000, not at the \$0.060 purchase rate.

The same idea makes lower of cost and net realizable value tricky. The test is applied in the functional currency, the dollar: cost at historical rates is compared with net realizable value at the current rate. A write-down can therefore be needed in dollars when none is needed in pesos, and a write-down in the peso books may have to be reversed in dollars if dollar NRV still exceeds dollar cost. Suppose the inventory in the Panda example, which cost MXN 4,000,000 at \$0.060 (\$240,000), had an NRV of MXN 4,200,000. In pesos there is no write-down. In dollars, NRV is MXN 4,200,000 × \$0.055 = \$231,000, so the inventory is written down by \$9,000 to \$231,000, and the loss goes to remeasured net income.

<MultipleChoice id="q-njwyu8">

Panda Industries, a subsidiary of Bear Co., keeps its books in Mexican pesos, but its functional currency is the U.S. dollar. At December 31, Year 3, it holds inventory that cost MXN 2,000,000 when the peso was worth \$0.060. The inventory's net realizable value is MXN 2,100,000, and Panda's normal profit on it would be MXN 210,000. The peso is worth \$0.055 at December 31, Year 3, and averaged \$0.057 during Year 3. What amount should Panda report as inventory in its December 31, Year 3, balance sheet remeasured into dollars?

- \$103,950
  > This deducts the normal profit from net realizable value (MXN 1,890,000 × \$0.055), a floor from the old lower of cost or market rule. Inventory measured at the lower of cost and net realizable value is compared with NRV itself, with no margin deducted.
- \$110,000
  > This remeasures the inventory's cost at the current rate, as if it were monetary. Cost is remeasured at the \$0.060 historical rate, and only NRV, a current price, takes the current rate.
- [o] \$115,500
  > Dollar cost of \$120,000 (MXN 2,000,000 × \$0.060) exceeds dollar NRV of \$115,500 (MXN 2,100,000 × \$0.055), so the inventory is written down to NRV.
- \$120,000
  > This compares cost and NRV in pesos, where no write-down is needed. The test is applied in the functional currency, and in dollars NRV is below cost.

The lower of cost and net realizable value test is applied in the functional currency. Cost is remeasured at the historical rate, MXN 2,000,000 × \$0.060 = \$120,000, and NRV, a current price, at the current rate, MXN 2,100,000 × \$0.055 = \$115,500. NRV is lower, so Panda writes the inventory down by \$4,500 in its remeasured statements even though no write-down is needed in pesos. The average rate and the normal profit are not used.

</MultipleChoice>

<MultipleChoice id="q-usu32f">

Sloth SARL, a French subsidiary of Bear Co., keeps its books in euros, but its functional currency is the U.S. dollar. During Year 1, it bought equity securities for €100,000 when the euro was worth \$1.05. It measures them at fair value through net income, and their fair value is €130,000 at December 31, Year 2. The euro averaged \$1.15 during Year 2 and was worth \$1.20 at December 31, Year 2. What amount should Sloth report for the equity securities in its December 31, Year 2, balance sheet remeasured into dollars?

- \$105,000
  > This remeasures the securities' cost at the historical rate, the treatment for securities carried at cost. These securities are carried at fair value.
- \$136,500
  > This remeasures the fair value at the historical rate when the securities were bought. A fair value is a current price, so it takes the rate on the date it is measured.
- \$149,500
  > This uses the Year 2 average rate. The average rate is for revenues and most expenses, not for balance sheet amounts.
- [o] \$156,000
  > Securities carried at fair value are remeasured at the current rate, because their carrying amount is a price at the balance sheet date: €130,000 × \$1.20.

Under the temporal method, a nonmonetary item takes the rate on the date of the price it is carried at. Equity securities measured at fair value carry a current price, so they are remeasured at the current rate: €130,000 × \$1.20 = \$156,000. Only securities carried at cost keep their historical rate. Changes in that dollar amount, from both the price and the rate, go to remeasured net income.

</MultipleChoice>

---

## Highly Inflationary Economies {/* #highly-inflationary-economies */}

Translation at current rates works only when the functional currency holds its value reasonably well. Suppose a subsidiary bought a building for 10,000,000 local currency units (LCU) when one LCU was worth \$0.10, so the building cost \$1,000,000. After three years of high inflation, the LCU is worth \$0.04. Translated at the current rate, the building would appear at \$400,000, eroded by the currency alone (the "disappearing plant" problem).

So ASC 830 overrides the indicators. The statements of a foreign entity in a **highly inflationary economy** are remeasured as if the functional currency were the reporting currency, using the temporal method, with the remeasurement gain or loss in net income. A highly inflationary economy is one with **cumulative inflation of approximately 100% or more over a three-year period**. The test is cumulative, so compound the annual rates: inflation of 30%, 25%, and 35% adds up to only 90%, but it compounds to 1.30 × 1.25 × 1.35 - 1 = 119%, which is highly inflationary. The 100% figure is a guide rather than a bright line, and the trend matters too. Under remeasurement, the building stays at \$1,000,000, less depreciation at the same historical rate.

An economy's status can change, and the change is applied prospectively. When an economy becomes highly inflationary, the translated dollar amounts of nonmonetary assets and liabilities at the end of the prior period become their historical basis going forward, and the CTA already in AOCI stays there until a sale or liquidation; the change of method does not release it. When an economy stops being highly inflationary, the dollar amounts of nonmonetary items are converted back into the local currency at the current rate on the date of the change, and those amounts become the new local currency basis for translation.

<MultipleChoice id="q-t4m6ue">

Polar Inc. owns a foreign subsidiary whose functional currency, judged from the indicators, is its local currency unit (LCU). The subsidiary bought land for LCU 5,000,000 when one LCU was worth \$0.20. Through December 31, Year 2, Polar translated the subsidiary's statements with the current rate method. Cumulative inflation in the subsidiary's country for the three years ended December 31, Year 2, was 120%, so the economy is treated as highly inflationary beginning January 1, Year 3. Exchange rates were:

| Date | Dollars per LCU |
|---|---:|
| December 31, Year 2 | \$0.12 |
| Weighted average, Year 3 | 0.10 |
| December 31, Year 3 | 0.08 |

What amount should Polar report for the land in its December 31, Year 3, consolidated balance sheet?

- \$400,000
  > This translates the land at the current rate, which is the current rate method. In a highly inflationary economy, the statements are remeasured, and land is a nonmonetary asset that keeps its historical dollar amount.
- \$500,000
  > This uses the Year 3 average rate. Under remeasurement, the average rate is for revenues and most expenses, not for nonmonetary assets.
- [o] \$600,000
  > When the economy became highly inflationary, the land's translated amount at the end of the prior period, LCU 5,000,000 × \$0.12, became its historical basis for remeasurement.
- \$1,000,000
  > This goes back to the rate when the land was bought, as if the change in method were retroactive. The change is applied prospectively, starting from the translated amounts at the end of Year 2.

The statements of a foreign entity in a highly inflationary economy are remeasured as if the reporting currency were its functional currency. When an economy becomes highly inflationary, the change is applied prospectively: the translated amounts of nonmonetary assets and liabilities at the end of the prior period become their historical basis. The land was translated at \$600,000 at December 31, Year 2, and as a nonmonetary asset it stays at \$600,000. The CTA already in AOCI stays there until the subsidiary is sold or liquidated.

</MultipleChoice>

<MultipleChoice id="q-qvac4d">

Bear Co. owns a foreign subsidiary whose functional currency, judged from the economic indicators, is its local currency. Annual inflation in the subsidiary's country was 25% in Year 1, 30% in Year 2, and 30% in Year 3. How should Bear convert the subsidiary's Year 4 financial statements into U.S. dollars?

- Translate them, with the translation adjustment in OCI
  > This follows the indicators, which is right only if the economy is not highly inflationary. Adding the three annual rates gives 85%, but inflation compounds: 1.25 × 1.30 × 1.30 - 1 = 111%.
- [o] Remeasure them, with the remeasurement gain or loss in net income
  > Cumulative inflation over the three years is 1.25 × 1.30 × 1.30 - 1 = 111%, so the economy is highly inflationary, and the statements are remeasured as if the dollar were the functional currency.
- Remeasure them, with the remeasurement gain or loss in OCI
  > Remeasurement is the right method, but its gain or loss goes to net income. Only translation adjustments go to OCI.
- Restate them for general inflation, then translate at the current rate
  > Restating for inflation before translating is the IFRS approach to hyperinflation. U.S. GAAP does not restate; it remeasures the statements into the reporting currency.

A highly inflationary economy is one with cumulative inflation of approximately 100% or more over a three-year period, and the test compounds the annual rates: 1.25 × 1.30 × 1.30 = 2.1125, or cumulative inflation of 111%. The simple sum, 85%, understates it. In a highly inflationary economy, ASC 830 overrides the indicators: the subsidiary's statements are remeasured with the temporal method as if the reporting currency were its functional currency, and the remeasurement gain or loss goes to net income.

</MultipleChoice>

---

## Two Steps: Local to Functional to Reporting Currency {/* #two-steps-local-to-functional-to-reporting-currency */}

Occasionally a subsidiary keeps its books in a local currency that is neither its functional currency nor the parent's reporting currency. Then both methods apply, in order:

| Step | Method | Adjustment goes to |
| --- | --- | --- |
| 1. Local currency to functional currency | Remeasure (temporal) | Net income |
| 2. Functional currency to reporting currency | Translate (current rate) | OCI |

Always remeasure first, then translate: the first step produces the statements the subsidiary would have kept in its functional currency, and the second translates them like any others.

<MultipleChoice id="q-gzwy5j">

Kodiak Asia Pte. Ltd., a Singapore subsidiary of Bear Co., keeps its books in Singapore dollars, but its business is tied to the Japanese market, so its functional currency is the yen. Bear reports in U.S. dollars. How should Bear convert Kodiak Asia's financial statements for consolidation?

- Translate them into yen, then remeasure them into U.S. dollars
  > This reverses the order. The first step must produce the statements Kodiak Asia would have kept in its functional currency, which takes remeasurement; only then are they translated into the reporting currency.
- [o] Remeasure them into yen, then translate them into U.S. dollars
  > Remeasurement from the local currency into the functional currency comes first, with its gain or loss in net income; translation from the functional currency into dollars follows, with its adjustment in OCI.
- Remeasure them directly into U.S. dollars
  > This treats the U.S. dollar as the functional currency. Kodiak Asia's functional currency is the yen, so the yen statements are translated into dollars, not remeasured.
- Translate them directly into U.S. dollars
  > This treats the Singapore dollar as the functional currency. Books kept in a currency other than the functional currency must first be remeasured into the functional currency.

When a subsidiary keeps its books in a local currency that is neither its functional currency nor the reporting currency, both methods apply, in order. First, the Singapore-dollar books are remeasured into yen under the temporal method, as if Kodiak Asia had kept them in yen, and the remeasurement gain or loss goes to net income. Then the yen statements are translated into U.S. dollars under the current rate method, and the translation adjustment goes to OCI.

</MultipleChoice>

### Example: Cub Entertainment {/* #example-cub-entertainment */}

Cub Entertainment operates in Hong Kong and keeps its books in Hong Kong dollars (HK\$), but its business is tied to the Japanese market, so its functional currency is the yen. Its parent, Bear Co., reports in U.S. dollars. Cub began operations on January 1, Year 1, when it issued common stock for HK\$1,000,000 and bought equipment for HK\$600,000 in cash. During the year it earned cash revenues of HK\$800,000, paid cash expenses of HK\$500,000, and recorded depreciation of HK\$60,000. At December 31 it has cash of HK\$700,000, equipment, net, of HK\$540,000, no liabilities, and retained earnings of HK\$240,000.

| Rate | Yen per HK\$ | U.S. dollars per yen |
| --- | --: | --: |
| January 1 (stock issued, equipment bought) | ¥16.0 | \$0.0080 |
| Weighted average for the year | ¥17.0 | \$0.0075 |
| December 31 | ¥18.0 | \$0.0070 |

**Step 1: Remeasure into yen.** Cash is monetary and gets the current rate. Equipment, depreciation, and common stock get the January 1 rate. Revenues and cash expenses get the average rate.

| Item | HK\$ | Rate | Yen |
| --- | --: | --- | --: |
| Cash | 700,000 | ¥18.0 current | 12,600,000 |
| Equipment, net | 540,000 | ¥16.0 historical | 8,640,000 |
| **Net assets** | **1,240,000** | | **21,240,000** |
| Common stock | 1,000,000 | ¥16.0 historical | 16,000,000 |
| Revenues | 800,000 | ¥17.0 average | 13,600,000 |
| Expenses | (500,000) | ¥17.0 average | (8,500,000) |
| Depreciation | (60,000) | ¥16.0 historical | (960,000) |
| **Income before remeasurement gain** | **240,000** | | **4,140,000** |

Equity before the remeasurement item is ¥16,000,000 + ¥4,140,000 = ¥20,140,000, which is ¥1,100,000 less than net assets. The difference is a **remeasurement gain of ¥1,100,000** in net income, so Cub's net income in yen is ¥5,240,000. The gain arises because Cub held Hong Kong dollars while they rose against the yen: its HK\$400,000 of cash on January 1 gained ¥2 per HK\$ (¥800,000), and the HK\$300,000 of net cash it added during the year gained ¥1 per HK\$ over the average rate (¥300,000).

**Step 2: Translate into U.S. dollars.** The yen statements are now translated as in the Grizzly example: all assets at the current rate, common stock at the historical rate, and net income, including the remeasurement gain, at the average rate.

| Item | Yen | Rate | U.S. dollars |
| --- | --: | --- | --: |
| Net assets | 21,240,000 | \$0.0070 current | \$148,680 |
| Common stock | 16,000,000 | \$0.0080 historical | \$128,000 |
| Retained earnings (Year 1 net income) | 5,240,000 | \$0.0075 average | 39,300 |
| AOCI: translation adjustment | | Plug | (18,620) |
| **Total equity** | **21,240,000** | | **\$148,680** |

Common stock and net income total \$167,300, which is \$18,620 more than net assets, so the translation adjustment is an **\$18,620 loss** in OCI. As a check, the yen fell \$0.0010 against the dollar on the opening net assets of ¥16,000,000 (\$16,000) and \$0.0005 below the average rate on the year's income of ¥5,240,000 (\$2,620).

Cub therefore adds \$39,300 to consolidated net income, including the remeasurement gain of ¥1,100,000 × \$0.0075 = \$8,250, and an \$18,620 loss to OCI, for comprehensive income of \$20,680. The same year's rate movements land in two places: the Hong Kong dollar's rise against the functional currency in net income, and the functional currency's fall against the dollar in OCI.

<MultipleChoice id="q-j4qefg">

Cub Holdings Ltd., a Hong Kong subsidiary of Bear Co., keeps its books in Hong Kong dollars (HK\$), but its functional currency is the Japanese yen. Bear reports in U.S. dollars. Throughout Year 2, Cub's only asset is HK\$500,000 of cash, and it has no liabilities and no other transactions. Exchange rates were:

| Date | Yen per HK\$ | U.S. dollars per yen |
|---|---:|---:|
| January 1, Year 2 | ¥16.0 | \$0.0080 |
| Weighted average, Year 2 | 17.0 | 0.0075 |
| December 31, Year 2 | 18.0 | 0.0070 |

What amounts should Bear report from Cub in its Year 2 consolidated net income and other comprehensive income, respectively?

- \$0; \$1,000 loss
  > This translates the Hong Kong dollars straight into U.S. dollars, as if they were the functional currency. The books must first be remeasured into yen, the functional currency, with that gain in net income.
- \$1,000 loss; \$0
  > This remeasures straight into U.S. dollars, as if the U.S. dollar were the functional currency. With the yen as the functional currency, the yen statements are translated, and that step's adjustment goes to OCI.
- \$7,000 gain; \$8,000 loss
  > This translates the remeasurement gain at the year-end rate. Income, including a remeasurement gain, is translated at the average rate, \$0.0075.
- [o] \$7,500 gain; \$8,500 loss
  > Remeasuring the cash into yen gives a gain of HK\$500,000 × (¥18 - ¥16) = ¥1,000,000, or \$7,500 at the average rate, in net income. Translating the yen statements gives an \$8,500 loss in OCI.

Remeasure first, then translate. In yen, the cash was ¥8,000,000 on January 1 (HK\$500,000 × ¥16) and ¥9,000,000 on December 31 (× ¥18), so the remeasurement gain is ¥1,000,000, reported in net income and translated at the average rate: \$7,500. Translation then compares the yen net assets in dollars: ¥9,000,000 × \$0.0070 = \$63,000 at year-end, against ¥8,000,000 × \$0.0080 = \$64,000 at the start. The \$1,000 decrease equals the \$7,500 of net income plus an \$8,500 translation loss in OCI (\$8,000 on the opening net assets and \$500 on the year's income).

</MultipleChoice>

<MultipleChoice id="q-8awe4m">

Grizzly Trading Ltd., a Hong Kong subsidiary of Bear Co., keeps its books in Hong Kong dollars (HK\$), but its functional currency is the Japanese yen. Bear reports in U.S. dollars. On January 1, Year 1, Grizzly Trading bought equipment for HK\$800,000 and began depreciating it straight-line over 10 years with no salvage value. Exchange rates were:

| Date | Yen per HK\$ | U.S. dollars per yen |
|---|---:|---:|
| January 1, Year 1 | ¥16.0 | \$0.0080 |
| Weighted average, Year 1 | 17.0 | 0.0075 |
| December 31, Year 1 | 18.0 | 0.0070 |

What amount should Bear report for Grizzly Trading's equipment, net, in its December 31, Year 1, consolidated balance sheet?

- [o] \$80,640
  > The HK\$720,000 net carrying amount is remeasured into yen at the historical rate (¥11,520,000), then translated into dollars at the year-end rate of \$0.0070.
- \$86,400
  > This translates the yen amount at the average rate. In the translation step, every asset, including equipment, is translated at the year-end rate.
- \$90,720
  > This remeasures the equipment into yen at the current rate of ¥18.0, as if it were monetary. In the remeasurement step, equipment keeps the ¥16.0 rate from when it was bought.
- \$92,160
  > This keeps the historical rate in the translation step as well. Once the books are in yen, the yen statements are translated with the current rate method, so equipment takes the year-end rate.

Remeasure first, then translate. In the remeasurement into yen, equipment is nonmonetary and keeps its historical rate: HK\$800,000 less HK\$80,000 of Year 1 depreciation is HK\$720,000, and HK\$720,000 × ¥16.0 = ¥11,520,000. In the translation into dollars, all assets are translated at the current rate: ¥11,520,000 × \$0.0070 = \$80,640. The same equipment takes a historical rate in the first step and the current rate in the second.

</MultipleChoice>

---

## Translation in the Consolidation Process {/* #translation-in-the-consolidation-process */}

Translation is not a separate report. It is one step in preparing the consolidated statements, and it comes before the eliminations. For each foreign subsidiary, the order is:

1. **Conform** the subsidiary's statements to U.S. GAAP in its own currency, including the acquisition-date fair value adjustments and goodwill.
2. **Remeasure** into the functional currency if the books are kept in another currency, with the gain or loss in net income.
3. **Translate** from the functional currency into the reporting currency if they differ, with the adjustment in OCI.
4. **Combine and eliminate** in dollars: intercompany balances, intercompany sales and profits, and the parent's investment against the subsidiary's equity.
5. **Attribute** net income and OCI between the parent and the NCI.

The eliminations themselves are FAR material (see the FAR [Consolidated Financial Statements](../../far/special-topics-and-transactions/consolidated-financial-statements.md#intercompany-balances-and-transactions) chapter); BAR adds that they work on translated dollar amounts. Suppose Bear Co. carries its 100% investment in Grizzly by the equity method in its own books. In Year 2 it records Grizzly's translated net income (\$97,600), the dividend (\$24,600), and the translation adjustment (a \$26,000 debit to its own OCI), so the investment ends the year at \$672,000, matching Grizzly's translated equity. Shown after closing for simplicity, the elimination removes Grizzly's equity, including its AOCI, against the investment:

```journal
Dec 31, Year 2
Dr. Common Stock (Grizzly)[e] 300,000
Dr. Retained Earnings (Grizzly)[e] 453,000
Cr. AOCI (Grizzly)[e] 81,000
Cr. Investment in Grizzly Ltd.[a] 672,000
```

The CTA survives in consolidated equity once, through Bear Co.'s own AOCI. Two other points matter:

- **Goodwill and fair value adjustments** from acquiring a foreign entity are assets and liabilities of that entity. They are kept in its functional currency and translated at the current rate, so they change with the rate. Suppose goodwill of £100,000 arose when Bear Co. bought Grizzly, when the pound was worth \$1.40. It was first reported at \$140,000; at the end of Year 2 it is reported at £100,000 × \$1.20 = \$120,000. The \$20,000 decline has gone through OCI as part of the translation adjustments since the acquisition (\$5,000 of it in Year 2, as the pound fell from \$1.25 to \$1.20). It is not an impairment loss.
- **Intercompany balances** must agree in dollars before they can be eliminated. A balance denominated in one party's currency is a foreign currency transaction for the other, which records a transaction gain or loss in net income (see the FAR [Foreign Currency Issues](../../far/special-topics-and-transactions/foreign-currency-issues.md) chapter). That gain or loss is not eliminated, because the group really is exposed to the rate. The exception is an intercompany balance of a **long-term investment nature**, one whose settlement is not planned or anticipated in the foreseeable future: its exchange gains and losses go to OCI with the translation adjustment.

<MultipleChoice id="q-wbtyye">

Bear Co. acquired 100% of Grizzly Ltd., a U.K. subsidiary whose functional currency is the British pound, when the pound was worth \$1.40. The acquisition produced goodwill of £200,000, which has never been impaired. Exchange rates since then were:

| Date | Dollars per pound |
|---|---:|
| December 31, Year 1 | \$1.30 |
| Weighted average, Year 2 | 1.28 |
| December 31, Year 2 | 1.25 |

What amount should Bear report as goodwill in its December 31, Year 2, consolidated balance sheet?

- [o] \$250,000
  > Goodwill from acquiring a foreign entity is an asset of that entity, kept in pounds and translated at the current rate: £200,000 × \$1.25.
- \$256,000
  > This uses the Year 2 average rate. The average rate is for income statement items; assets, including goodwill, are translated at the year-end rate.
- \$260,000
  > This uses the rate at the end of Year 1. Goodwill is translated at the current rate at each balance sheet date, so its dollar amount changed again during Year 2.
- \$280,000
  > This keeps goodwill at the acquisition-date rate, as if it were Bear's own asset. Goodwill from acquiring a foreign entity is kept in that entity's functional currency and translated at the current rate.

Goodwill and fair value adjustments from acquiring a foreign entity are treated as that entity's assets and liabilities, in its functional currency, and translated at the current rate. At December 31, Year 2, goodwill is £200,000 × \$1.25 = \$250,000. The \$30,000 decline from \$280,000 at acquisition has gone through OCI as part of the translation adjustments (\$10,000 of it in Year 2, as the pound fell from \$1.30 to \$1.25). It is not an impairment loss.

</MultipleChoice>

<MultipleChoice id="q-zjynzw">

Bear Co. reports in U.S. dollars, and its U.K. subsidiary, Grizzly Ltd., uses the British pound as its functional currency. Throughout Year 2, Bear has a £1,000,000 loan receivable from Grizzly, denominated in pounds, that Bear neither plans nor expects Grizzly to repay in the foreseeable future. On October 1, Year 2, Bear sells inventory to Grizzly for £200,000, payable in pounds on January 30, Year 3; Grizzly resells the inventory to outside customers before year-end. The pound was worth \$1.30 on January 1, \$1.28 on October 1, and \$1.25 on December 31, Year 2. What amount of foreign currency loss on these two receivables should Bear report in its Year 2 consolidated net income?

- \$0
  > This eliminates the exchange losses along with the intercompany balances. The group really is exposed to the pound, so a transaction loss on an intercompany balance that will be settled is not eliminated.
- [o] \$6,000
  > Only the trade receivable, which will be settled, produces a transaction loss in net income: £200,000 × (\$1.28 - \$1.25).
- \$10,000
  > This measures the trade receivable's loss from January 1. The receivable arose on October 1, when the pound was worth \$1.28, so its loss is £200,000 × \$0.03.
- \$56,000
  > This also includes the \$50,000 loss on the loan. A loan whose settlement is not planned or anticipated in the foreseeable future is of a long-term investment nature, and its exchange gains and losses go to OCI with the translation adjustment.

Both receivables are foreign currency transactions for Bear, because they are denominated in pounds. A transaction gain or loss on an intercompany balance normally goes to net income and is not eliminated, because the group really is exposed to the rate: the trade receivable loses £200,000 × (\$1.28 - \$1.25) = \$6,000. The exception is a balance of a long-term investment nature: the loan's loss of £1,000,000 × (\$1.30 - \$1.25) = \$50,000 goes to OCI with the translation adjustment. Grizzly, whose functional currency is the pound, has no exchange effect on either balance.

</MultipleChoice>

### Eliminating Intercompany Profit {/* #eliminating-intercompany-profit */}

When a foreign subsidiary sells inventory to its parent at a profit and the parent still holds the goods at year-end, the unrealized profit must be eliminated in consolidation, as in any consolidation. The foreign currency question is which rate measures it. ASC 830 answers: the exchange rate on the date of the sale or transfer, with reasonable averages or approximations allowed. Later rate changes do not change the amount eliminated, because the profit was earned, and the parent's dollar cost fixed, on that date.

Suppose Grizzly sells goods that cost it £60,000 to Bear Co. for £80,000 on November 1, Year 2, when the pound is worth \$1.21, and Bear still holds them at December 31. Bear recorded the goods at £80,000 × \$1.21 = \$96,800. The profit to eliminate is £20,000 × \$1.21 = \$24,200, not £20,000 at the \$1.20 year-end rate or the \$1.22 average, and the goods are carried in the consolidated balance sheet at \$96,800 - \$24,200 = \$72,600, which is Grizzly's cost of £60,000 at the same rate:

```journal
Dec 31, Year 2
Dr. Cost of Goods Sold[x] 24,200
Cr. Inventory[a] 24,200
```

The same rule applies to a downstream sale from the parent to the subsidiary: the profit eliminated is the profit measured at the rate on the date of the sale.

<MultipleChoice id="q-vzgzpz">

Sun Bear GmbH, a wholly owned German subsidiary of Bear Co., uses the euro as its functional currency. On October 1, Year 2, Sun Bear sold goods that cost it €150,000 to Bear for €200,000, when the euro was worth \$1.10. At December 31, Year 2, Bear still held half of the goods; it had resold the other half to outside customers for \$140,000. The euro averaged \$1.12 during Year 2 and was worth \$1.15 at December 31, Year 2. What amount of unrealized intercompany profit should Bear eliminate in its December 31, Year 2, consolidated statements?

- [o] \$27,500
  > Half of Sun Bear's €50,000 profit is still in Bear's inventory, and it is measured at the \$1.10 rate on the date of the sale: €25,000 × \$1.10.
- \$28,000
  > This measures the profit at the Year 2 average rate. Intercompany profit is eliminated at the rate on the date of the sale, \$1.10; an average is acceptable only as an approximation of the rates on the sale dates.
- \$28,750
  > This measures the profit at the year-end rate. Later rate changes do not change the profit eliminated, which is fixed at the rate on the date of the sale.
- \$55,000
  > This eliminates the whole profit on the sale. The half that Bear resold to outside customers is realized, so only the profit in the goods Bear still holds is eliminated.

The profit on the intercompany sale is €200,000 - €150,000 = €50,000, and half of it is still in Bear's ending inventory: €25,000. ASC 830 eliminates intercompany profit at the exchange rate on the date of the sale: €25,000 × \$1.10 = \$27,500. The average and year-end rates do not change it, and the \$140,000 Bear received from outside customers does not enter the calculation.

</MultipleChoice>

### A Subsidiary Acquired During the Year {/* #a-subsidiary-acquired-during-the-year */}

When a parent buys a foreign subsidiary partway through a year, the acquisition date becomes the starting point for everything. The subsidiary's identifiable net assets, fair value adjustments, and goodwill are translated at the spot rate on the acquisition date, and that rate becomes the historical rate for the equity eliminated against the parent's investment. Only the subsidiary's income after the acquisition enters consolidated net income, translated at the average rate for that part of the year, and the consolidated CTA for the subsidiary starts at zero on the acquisition date. Rate changes before the parent owned the subsidiary are not part of the group's results.

Suppose Bear Co. acquires 100% of Polar Iberia SA, whose functional currency is the euro, on July 1, Year 1, when its net assets, after fair value adjustments, are €800,000 and the euro is worth \$1.30: \$1,040,000. Polar Iberia earns €120,000 in Year 1, €60,000 of it after July 1, when the euro averages \$1.27, and pays no dividends. At December 31, the euro is worth \$1.25.

| Item | Euros | Rate | Dollars |
| --- | --: | --- | --: |
| Net assets acquired, July 1 | €800,000 | \$1.30 spot | \$1,040,000 |
| Net income after July 1 | 60,000 | \$1.27 average, July to December | 76,200 |
| Translation adjustment | | Plug | (41,200) |
| **Net assets, December 31** | **€860,000** | \$1.25 current | **\$1,075,000** |

The \$41,200 loss in OCI is €800,000 × \$0.05 = \$40,000 on the net assets acquired, plus €60,000 × \$0.02 = \$1,200 on the income earned after the acquisition. The €60,000 earned before July 1 is part of the net assets Bear paid for, not part of consolidated net income.

<MultipleChoice id="q-4ycp9y">

On April 1, Year 2, Grizzly Inc. acquires 100% of Cub Nordic AB, whose functional currency is the Swedish krona (SEK). On that date, Cub Nordic's net assets, after fair value adjustments, are SEK 10,000,000. Cub Nordic earns SEK 1,200,000 in Year 2, SEK 900,000 of it after April 1, evenly, and pays no dividends. Exchange rates, in U.S. dollars per krona, were:

| Date or period | Dollars per krona |
|---|---:|
| January 1, Year 2 | \$0.100 |
| April 1, Year 2 | 0.096 |
| Weighted average, April 1 to December 31, Year 2 | 0.094 |
| Weighted average, Year 2 | 0.095 |
| December 31, Year 2 | 0.090 |

What amount should Grizzly report as the translation adjustment from Cub Nordic in its Year 2 consolidated other comprehensive income?

- [o] \$63,600 loss
  > A \$60,000 loss on the SEK 10,000,000 of net assets acquired (× \$0.006 from April 1), plus a \$3,600 loss on the SEK 900,000 earned after the acquisition (× \$0.004 from the April to December average).
- \$64,500 loss
  > This translates the income earned after the acquisition at the full-year average rate. That income arose from April through December, so it takes the average rate for that period, \$0.094.
- \$65,400 loss
  > This applies the full rate change since April 1 to the ending net assets of SEK 10,900,000. The income earned during the year came in at the average rate for April through December, not at the April 1 rate.
- \$103,600 loss
  > This measures the change on the net assets from January 1. Grizzly owned Cub Nordic only from April 1, so the translation adjustment starts from the acquisition-date rate.

The acquisition date is the starting point: the net assets acquired are translated at the April 1 rate of \$0.096, and only income earned after that date enters consolidated results, at the April to December average of \$0.094. At year-end, net assets of SEK 10,900,000 × \$0.090 = \$981,000 compare with \$960,000 of net assets acquired plus \$84,600 of post-acquisition income (SEK 900,000 × \$0.094), or \$1,044,600, so the translation adjustment is a \$63,600 loss. The January 1 rate, the full-year average, and the income earned before April 1 do not enter the calculation.

</MultipleChoice>

<MultipleChoice id="q-62jyv6">

On October 1, Year 2, Bear Co. acquires 100% of Kodiak Australia Pty Ltd., whose functional currency is the Australian dollar. Kodiak Australia earns net income of A\$400,000 in Year 2, evenly through the year. Exchange rates, in U.S. dollars per Australian dollar, were:

| Date or period | U.S. dollars per A\$ |
|---|---:|
| Weighted average, Year 2 | \$0.66 |
| October 1, Year 2 | 0.65 |
| Weighted average, October 1 to December 31, Year 2 | 0.64 |
| December 31, Year 2 | 0.62 |

What amount of Kodiak Australia's net income should Bear include in its Year 2 consolidated net income?

- [o] \$64,000
  > The A\$100,000 earned after the acquisition (a quarter of the year's A\$400,000) at the \$0.64 average rate for October through December.
- \$65,000
  > This translates the post-acquisition income at the October 1 spot rate. The acquisition-date rate is for the net assets acquired; income is translated at the rates when it was earned, here the average for October through December.
- \$66,000
  > This translates the post-acquisition income at the full-year average rate. That rate reflects January through September as well, when the income was not Bear's.
- \$264,000
  > This includes the whole year's income at the full-year average rate. Income earned before October 1 is part of the net assets Bear acquired, not part of consolidated net income.

Consolidated net income includes a subsidiary's income only from the acquisition date. Kodiak Australia earned its A\$400,000 evenly, so A\$100,000 of it was earned from October through December. That income is translated at the average rate for those months: A\$100,000 × \$0.64 = \$64,000. The October 1 rate is used for the net assets acquired, not for income, and the December 31 rate is used for the year-end balance sheet.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
| --- | --- |
| Functional currency | The currency of the primary economic environment, judged from cash flows, sales prices, sales market, expenses, financing, and intercompany transactions |
| Translation (current rate) | Functional currency is the local currency. Assets and liabilities at the current rate, income at the average rate, stock at the historical rate, retained earnings carried forward |
| Translation adjustment | The plug; reported in OCI each period and accumulated in AOCI as the CTA |
| Presentation | Comprehensive income and its attribution to the parent and the NCI on the face; net of tax, or before tax with the tax shown |
| Noncontrolling interest | Its share of the translation adjustment is attributed to it and carried in the NCI balance |
| Release of the CTA | Into net income as part of the gain or loss on a sale, loss of control, or complete or substantially complete liquidation; shown in OCI as a reclassification adjustment |
| Partial sale, control kept | No release; a pro rata share of the CTA moves to the NCI |
| Remeasurement (temporal) | Functional currency is the reporting currency. Monetary items at the current rate, nonmonetary at historical; gain or loss to net income |
| Highly inflationary economy | Cumulative inflation of about 100% or more over three years, compounded; remeasure into the reporting currency |
| Two steps | Remeasure the books into the functional currency (net income), then translate into the reporting currency (OCI) |
| Consolidation order | Conform to GAAP, remeasure, translate, then eliminate and attribute |
| Goodwill of a foreign subsidiary | Translated at the current rate; the change goes to the CTA, not to impairment |

---

## Common Traps {/* #common-traps */}

- **Three kinds of exchange effects, two homes.** Transaction gains and losses and remeasurement gains and losses go to net income. Only translation adjustments go to OCI.
- **Equity rates.** Common stock stays at the historical rate, retained earnings are carried forward, and dividends use the declaration-date rate. Translating all of equity at the current rate makes the CTA disappear, a sure sign of an error.
- **Temporal method rates.** Cost of goods sold and depreciation follow the historical rates of the inventory and fixed assets, not the average rate.
- **NCI.** The full translation adjustment appears in consolidated OCI, but the NCI's share is attributed to it and kept out of the parent's AOCI.
- **Release of the CTA.** Nothing is released on a partial sale that keeps control; everything is released on a loss of control, even if an equity method interest remains.
- **Compounding and order.** Test highly inflationary status on compounded inflation, not the sum of the annual rates. In the two-step case, remeasure first, then translate.

---

## Practice Questions {/* #practice-questions */}

1. {/* #q-9zx8dm */} Sloth SARL, a French subsidiary of Bear Co., buys nearly all of its inventory from Bear Co., sells mainly to U.S. customers at dollar prices that follow world markets, and is financed by Bear Co. It keeps its books in euros. Which method converts its statements into dollars, and where does the resulting adjustment go?

2. {/* #q-57qham */} Sun Bear GmbH's functional currency is the euro. It began the year with net assets of €400,000, earned net income of €50,000, and paid no dividends. The rate was \$1.10 per euro on January 1, \$1.12 on average, and \$1.15 on December 31. Compute the translated net income and the year's translation adjustment, and say where each is reported.

3. {/* #q-a5hms8 */} Panda Industries' functional currency is the U.S. dollar. At which rate is each of these remeasured: (a) equipment, (b) accounts payable, (c) depreciation expense, (d) sales, (e) prepaid insurance?

4. {/* #q-e95q64 */} Bear Co. owns 75% of Kodiak SA, whose functional currency is the euro. This year Kodiak's translated net income is \$200,000 and its translation adjustment is a \$40,000 loss. Bear Co.'s own operations earn \$600,000, and there are no intercompany items. Present consolidated net income, comprehensive income, and the amounts attributable to Bear Co. and to the NCI.

5. {/* #q-yw3ytn */} Bear Co. sells all of Polar GmbH, a wholly owned German subsidiary, for \$480,000. In consolidation, Polar's net assets are carried at \$500,000, and its CTA is a \$30,000 credit. What gain or loss does Bear Co. report, and what appears in OCI for the year of the sale?

6. {/* #q-a8c4q4 */} Using the facts in question 5, how much of the CTA is recognized in net income if, instead of selling all of Polar, Bear Co. (a) sells 30% and keeps control, or (b) sells 60% and keeps a 40% interest that gives it significant influence?

7. {/* #q-xrbyjj */} A subsidiary's functional currency, judged from the indicators, is its local currency. Inflation in its country was 20%, 25%, and 40% in the last three years. How are its statements converted into dollars, and where does the adjustment go?

8. {/* #q-pampqg */} A staff accountant converting the statements of a subsidiary whose functional currency is the euro translated inventory and equipment at historical rates, cash and payables at the current rate, and reported the balancing figure as a gain in net income. What went wrong?

:::tip[Answers]

1. **Remeasurement** under the temporal method, with the gain or loss in **net income**. The indicators (sales market and prices, expenses, financing, and heavy intercompany activity) all point to the U.S. dollar as the functional currency, so the euro books are remeasured as if they had been kept in dollars.

2. Translated net income is €50,000 × \$1.12 = **\$56,000**, in net income. The translation adjustment is a **\$21,500 gain** in OCI: €400,000 × (\$1.15 - \$1.10) = \$20,000 on opening net assets, plus €50,000 × (\$1.15 - \$1.12) = \$1,500 on the year's income. As a check, ending net assets of €450,000 × \$1.15 = \$517,500, less opening net assets of €400,000 × \$1.10 = \$440,000, less net income of \$56,000, leaves \$21,500. The euro strengthened, so the adjustment is a gain.

3. (a) Historical rate when the equipment was bought. (b) Current rate, because payables are monetary. (c) The historical rate of the related equipment. (d) Average rate. (e) Historical rate when the premium was paid, because a prepaid expense is nonmonetary.

4. Consolidated net income is \$600,000 + \$200,000 = **\$800,000**, OCI is a **(\$40,000)** translation loss, and comprehensive income is **\$760,000**. The NCI's share of net income is 25% × \$200,000 = \$50,000, so net income attributable to Bear Co. is \$750,000. The NCI's comprehensive income is \$50,000 - \$10,000 = **\$40,000**, and Bear Co.'s is \$750,000 - \$30,000 = **\$720,000**.

5. A **gain of \$10,000**: the price is \$20,000 less than the carrying amount, but the \$30,000 CTA credit is released into the result (\$480,000 - \$500,000 + \$30,000). OCI for the year includes a **(\$30,000)** reclassification adjustment, so the accumulated gain is not counted twice in comprehensive income.

6. (a) **None.** Selling shares while keeping control is an equity transaction. 30% of the credit, \$9,000, is reattributed from Bear Co.'s AOCI to the NCI, with the offset in APIC. (b) **All \$30,000.** Bear Co. loses control and deconsolidates Polar, so the entire CTA is released into the gain or loss, even though it keeps an equity method investment.

7. Cumulative inflation is 1.20 × 1.25 × 1.40 - 1 = **110%**, so the economy is highly inflationary (the simple sum, 85%, would wrongly suggest otherwise). The statements are **remeasured** as if the dollar were the functional currency, and the remeasurement gain or loss goes to **net income**, whatever the indicators say.

8. The accountant applied the temporal method, which is for a subsidiary whose functional currency is the dollar. With the euro as the functional currency, the statements must be **translated**: all assets and liabilities, including inventory and equipment, at the current rate, income at the average rate, and stock at the historical rate. The balancing figure is a translation adjustment reported in **OCI**, not a gain in net income.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-v9qkxr">

Grizzly Canada Ltd., a subsidiary of Bear Co., keeps its books in Canadian dollars. It sells mainly in Canada at prices set by local competition, buys its labor and materials locally, and borrows from Canadian banks. Throughout Year 2, its monetary liabilities exceed its monetary assets, and its total assets, mostly equipment and inventory, exceed its total liabilities. During Year 2, the Canadian dollar weakens against the U.S. dollar. What is the effect of converting Grizzly Canada's Year 2 statements into U.S. dollars on Bear's consolidated net income and other comprehensive income, respectively?

- Gain; loss
  > This reports a remeasurement gain on the net monetary liabilities as well as a translation loss. Only one method applies: with the Canadian dollar as the functional currency, the statements are translated, and the exchange effect stays out of net income.
- Gain; no effect
  > This remeasures the statements, as if the U.S. dollar were the functional currency. The local sales market, prices, costs, and financing all point to the Canadian dollar, so the statements are translated.
- No effect; gain
  > This measures the exposure by the net monetary liabilities, as remeasurement does. Translation applies the current rate to all assets and liabilities, so the exposure is the positive net assets, and a weaker Canadian dollar reduces their value in U.S. dollars.
- [o] No effect; loss
  > The indicators make the Canadian dollar the functional currency, so the statements are translated, and the fall in the U.S. dollar value of Grizzly Canada's positive net assets is a translation loss in OCI.

The functional currency decides the method. Grizzly Canada's sales market, sales prices, costs, and financing are all local, so its functional currency is the Canadian dollar, and its statements are translated under the current rate method. Translation puts every asset and liability at the current rate, so the exposure is the net assets, not the net monetary position. With positive net assets and a weakening Canadian dollar, the translation adjustment is a loss, reported in OCI, and net income is not affected.

</MultipleChoice>

<MultipleChoice id="q-m6fs7t">

Polar Nederland BV, a wholly owned Dutch subsidiary of Bear Co., uses the euro as its functional currency. It began Year 3 with net assets of €500,000, including common stock issued at its formation when the euro was worth \$1.30. During Year 3, it earned net income of €80,000 evenly, paid no dividends, and on April 1, Year 3, issued additional common stock to Bear for €100,000, when the euro was worth \$1.12. Exchange rates for Year 3, in U.S. dollars per euro, were:

| Rate | Dollars per euro |
|---|---:|
| January 1, Year 3 | \$1.10 |
| Weighted average, Year 3 | 1.14 |
| December 31, Year 3 | 1.20 |

What amount should Bear report as the Year 3 translation adjustment from Polar Nederland in other comprehensive income?

- \$54,800 gain
  > This leaves out the stock issued on April 1. The €100,000 came in at \$1.12 and was worth \$1.20 a euro by year-end, which adds €100,000 × \$0.08 = \$8,000 to the gain.
- \$58,000 gain
  > This translates net income at the year-end rate, so the income adds nothing to the adjustment. Income is translated at the \$1.14 average rate, and the euro's rise to \$1.20 adds €80,000 × \$0.06 = \$4,800.
- [o] \$62,800 gain
  > The \$50,000 gain on opening net assets (€500,000 × \$0.10), plus \$4,800 on the income (€80,000 × \$0.06) and \$8,000 on the new stock (€100,000 × \$0.08).
- \$68,000 gain
  > This applies the full year's rate change to ending net assets of €680,000. The income and the new stock came in during the year, at \$1.14 and \$1.12, so they were exposed only to the rise from those rates.

Ending net assets are €680,000 × \$1.20 = \$816,000. Opening net assets were €500,000 × \$1.10 = \$550,000, net income adds €80,000 × \$1.14 = \$91,200, and the new stock, translated at the historical rate when it was issued, adds €100,000 × \$1.12 = \$112,000, for \$753,200. The translation adjustment is the \$62,800 difference, a gain because the euro strengthened. The \$1.30 rate for the original stock affects the balance sheet's equity accounts but not the year's adjustment.

</MultipleChoice>

<MultipleChoice id="q-wg6bcc">

Grizzly Benelux BV, a wholly owned subsidiary of Bear Co., uses the euro as its functional currency. In Year 2, its net assets rose from €900,000 to €1,000,000: it earned net income of €150,000 evenly during the year and declared and paid dividends of €50,000 when the euro was worth \$1.12. The euro was worth \$1.10 on January 1, averaged \$1.13 for the year, and was worth \$1.15 on December 31, Year 2. There are no tax effects. What amount of comprehensive income from Grizzly Benelux should Bear include in its Year 2 consolidated statement of comprehensive income?

- \$160,000
  > This is the change in Grizzly Benelux's translated net assets (\$1,150,000 - \$990,000), which is reduced by the dividends. Dividends are distributions to the owner, not a reduction of comprehensive income.
- \$169,500
  > This is net income alone (€150,000 × \$1.13). Comprehensive income also includes the translation adjustment reported in OCI.
- [o] \$216,000
  > Net income of \$169,500 plus a translation gain of \$46,500 in OCI.
- \$217,500
  > This leaves the dividends out of the translation adjustment. The €50,000 left at \$1.12, before the euro rose to \$1.15, so they reduce the gain by €50,000 × \$0.03 = \$1,500.

Comprehensive income is net income plus OCI. Net income is translated at the average rate: €150,000 × \$1.13 = \$169,500. The translation adjustment is the plug that reconciles the change in translated net assets: ending net assets of €1,000,000 × \$1.15 = \$1,150,000, less opening net assets of €900,000 × \$1.10 = \$990,000, less net income of \$169,500, plus dividends of €50,000 × \$1.12 = \$56,000, gives a \$46,500 gain. Comprehensive income is \$169,500 + \$46,500 = \$216,000.

</MultipleChoice>

<MultipleChoice id="q-v97jsz">

Bear Co. owns 80% of Cub Outfitters Ltd., a U.K. subsidiary whose functional currency is the British pound. There were no fair value adjustments or goodwill at the acquisition. At December 31, Year 4, Cub's net assets are £800,000, made up of common stock of £300,000, issued when the pound was worth \$1.40, and retained earnings of £500,000, carried forward in Cub's translated statements at \$650,000. The pound is worth \$1.25 at December 31, Year 4, and averaged \$1.28 during Year 4. What amount should Bear report as the noncontrolling interest in its December 31, Year 4, consolidated balance sheet?

- [o] \$200,000
  > 20% of Cub's translated net assets of £800,000 × \$1.25 = \$1,000,000, which include the NCI's share of the translation adjustment.
- \$204,800
  > This translates the net assets at the Year 4 average rate. Assets and liabilities are translated at the year-end rate, and the average rate is for income.
- \$214,000
  > This is 20% of Cub's common stock and retained earnings (\$420,000 + \$650,000) without its \$70,000 debit translation adjustment. The NCI's share of the translation adjustment is part of the NCI balance.
- \$224,000
  > This translates the net assets at the \$1.40 historical rate of the common stock. Under the current rate method, net assets take the year-end rate.

The NCI's share of the translation adjustment is attributed to it and carried in the NCI balance, so the NCI equals 20% of Cub's translated equity, which equals its translated net assets: 20% × £800,000 × \$1.25 = \$200,000. Cub's translated equity is common stock of £300,000 × \$1.40 = \$420,000, retained earnings of \$650,000, and a translation adjustment of \$1,000,000 - \$1,070,000 = a \$70,000 debit. The NCI's 20% of that debit, \$14,000, is in the NCI balance; Bear's 80%, \$56,000, is in Bear's AOCI.

</MultipleChoice>

<MultipleChoice id="q-crdvm9">

Bear Co. owns 100% of Grizzly Deutschland GmbH, whose functional currency is the euro. At January 1, Year 3, Bear's AOCI includes a \$50,000 credit cumulative translation adjustment for Grizzly Deutschland, and the translation adjustment for Year 3 is a \$10,000 gain. On December 31, Year 3, Bear sells all of Grizzly Deutschland for \$900,000, when its net assets are carried at \$870,000 in consolidation. Ignore income taxes. What net amount should Bear report in its Year 3 other comprehensive income (loss) for Grizzly Deutschland's translation adjustments?

- (\$60,000)
  > This reports only the reclassification adjustment. Year 3 OCI also includes the \$10,000 translation gain that arose during the year, before the sale.
- [o] (\$50,000)
  > The \$10,000 translation gain for Year 3, less the \$60,000 reclassification adjustment for the whole CTA released into the gain on the sale.
- (\$40,000)
  > This reclassifies only the \$50,000 opening balance. The CTA released on the sale is the whole balance on that date, including the \$10,000 that arose in Year 3.
- \$10,000
  > This leaves out the reclassification adjustment. The \$60,000 CTA is released into net income as part of the gain on the sale, so OCI shows it as a reclassification, or the same gain would be counted twice in comprehensive income.

On the sale of the entire investment, the whole CTA, \$50,000 + \$10,000 = \$60,000, is removed from AOCI and reported in net income as part of the gain on the sale: \$900,000 - \$870,000 + \$60,000 = \$90,000. Year 3 OCI shows the year's \$10,000 translation gain and a \$60,000 reclassification adjustment, a net \$50,000 decrease, so that the gain recognized in OCI in earlier years and in Year 3 is not counted again in comprehensive income when it moves into net income.

</MultipleChoice>

<MultipleChoice id="q-fa2twp">

Bear Co. owns 100% of Polar GmbH, a German subsidiary whose functional currency is the euro, and Bear's AOCI includes a cumulative translation adjustment for Polar. Which of the following events requires Bear to release the entire cumulative translation adjustment into net income?

- Polar pays Bear a dividend of half its retained earnings
  > Dividends from the subsidiary release none of the CTA. Bear still holds its whole investment in Polar.
- Polar sells one of its three factories to an outside buyer
  > The sale of a business or assets within a foreign entity, short of liquidating it, releases none of the CTA. Polar continues to operate.
- [o] Polar sells its operations and is substantially liquidated
  > The CTA is released when the investment is sold or the foreign entity is completely or substantially completely liquidated.
- Bear sells 20% of Polar's shares to an investor and keeps control
  > A partial sale that keeps control is an equity transaction. None of the CTA is released; 20% of it is reattributed to the NCI.

The CTA stays in AOCI as long as Bear holds the foreign entity, because until then the exchange effect is unrealized. It is released into net income, in full, when the investment is sold, when control is lost, or when the foreign entity is completely or substantially completely liquidated. Dividends, the sale of part of the entity's assets, and a partial sale of shares that keeps control release none of it.

</MultipleChoice>

<MultipleChoice id="q-zcpjkc">

Grizzly Inc. owns 35% of Panda Japan KK, a Japanese company whose functional currency is the yen, and accounts for the investment by the equity method. Since Grizzly bought its shares, Panda Japan's translation adjustments have totaled a \$150,000 debit, and Grizzly has recorded its share of them in its own AOCI. On December 31, Year 4, the investment is carried at \$820,000, and Grizzly sells all of it for \$900,000. What amount should Grizzly report as gain (loss) on the sale in its Year 4 net income?

- (\$70,000)
  > This releases all of Panda Japan's \$150,000 of translation adjustments. Grizzly recorded only its 35% share, \$52,500, in its AOCI, and only that amount is released.
- [o] \$27,500
  > The \$900,000 price less the \$820,000 carrying amount, less Grizzly's \$52,500 share of the translation losses (35% × \$150,000) released from AOCI.
- \$80,000
  > This leaves Grizzly's share of the translation adjustments in AOCI. When an equity method investment in a foreign entity is sold, the related amount in AOCI is released into the gain or loss.
- \$132,500
  > This adds the released amount, as if it were a credit. A debit balance is an accumulated translation loss, so releasing it reduces the gain.

An equity method investor records its share of the investee's translation adjustments in its own OCI, so Grizzly's AOCI holds 35% × \$150,000 = a \$52,500 debit. On the sale of the entire investment, that amount is released into net income as part of the gain or loss: \$900,000 - \$820,000 - \$52,500 = a \$27,500 gain. Year 4 OCI shows a \$52,500 reclassification adjustment.

</MultipleChoice>

<MultipleChoice id="q-a9hf2f">

Panda Industries, a subsidiary of Bear Co., keeps its books in Mexican pesos, but its functional currency is the U.S. dollar. Its Year 2 expenses, other than cost of goods sold, were:

| Expense | Pesos | Rate when paid or bought |
|---|---:|---:|
| Insurance, all from a policy paid in advance on October 1, Year 1 | MXN 600,000 | \$0.060 |
| Depreciation of equipment | 1,000,000 | 0.065 |
| Other operating expenses, paid evenly during Year 2 | 2,000,000 | 0.052 (average) |

The peso was worth \$0.050 at December 31, Year 2. What total amount should Panda report for these expenses in its Year 2 income statement remeasured into dollars?

- \$187,200
  > This uses the average rate for every expense, as translation would. Under remeasurement, insurance and depreciation follow the historical rates of the prepaid insurance and the equipment.
- \$192,000
  > This remeasures depreciation at the average rate. Depreciation follows the historical rate of the equipment, \$0.065.
- \$200,200
  > This remeasures insurance expense at the average rate. The expense uses up a prepaid asset, a nonmonetary item, so it takes the \$0.060 rate when the premium was paid.
- [o] \$205,000
  > Insurance of \$36,000 (at \$0.060) and depreciation of \$65,000 (at \$0.065), at the historical rates of the assets used up, plus other expenses of \$104,000 at the average rate.

Under the temporal method, an expense that uses up a nonmonetary asset takes that asset's historical rate. Insurance expense comes from prepaid insurance paid at \$0.060: MXN 600,000 × \$0.060 = \$36,000. Depreciation follows the equipment's rate: MXN 1,000,000 × \$0.065 = \$65,000. Expenses paid in cash during the year take the average rate: MXN 2,000,000 × \$0.052 = \$104,000. The total is \$205,000, and the year-end rate is not used for any of them.

</MultipleChoice>

<MultipleChoice id="q-mwfzqt">

Polar Inc. owns a foreign subsidiary whose functional currency, judged from the indicators, is its local currency unit (LCU). While the subsidiary's economy was highly inflationary, its statements were remeasured into dollars, and its land, bought for LCU 1,500,000 when one LCU was worth \$0.30, was carried at \$450,000. On January 1, Year 5, the economy stops being highly inflationary, when the LCU is worth \$0.09. The LCU averaged \$0.088 during Year 5 and was worth \$0.085 on December 31, Year 5. What amount should Polar report for the land in its December 31, Year 5, consolidated balance sheet?

- \$127,500
  > This translates the land's original cost of LCU 1,500,000 at the current rate. When the economy stops being highly inflationary, the land's new local currency basis is its dollar amount converted at the rate on that date, LCU 5,000,000.
- [o] \$425,000
  > The \$450,000 is converted into LCU 5,000,000 at the \$0.09 rate on January 1, Year 5, which becomes the land's basis for translation; at year-end it is translated at the current rate of \$0.085.
- \$440,000
  > This translates the new LCU 5,000,000 basis at the Year 5 average rate. Once the subsidiary is translated again, assets take the year-end rate.
- \$450,000
  > This keeps the land at its historical dollar amount, as remeasurement would. Once the economy stops being highly inflationary, the subsidiary's statements are translated under the current rate method.

When an economy stops being highly inflationary, the dollar amounts of nonmonetary items are converted back into the local currency at the rate on the date of the change, and those amounts become their new local currency basis: \$450,000 ÷ \$0.09 = LCU 5,000,000. From then on, the subsidiary's statements are translated with the current rate method, so at December 31, Year 5, the land is LCU 5,000,000 × \$0.085 = \$425,000. The decrease from \$450,000 is part of the translation adjustment in OCI.

</MultipleChoice>

<MultipleChoice id="q-kc4acp">

Cub Alpine AG, a subsidiary of Bear Co., keeps its books in Swiss francs, but its functional currency is the euro. Bear reports in U.S. dollars. Throughout Year 2, Cub Alpine's monetary liabilities, all in francs, exceed its monetary assets, and its total assets exceed its total liabilities. During Year 2, the franc strengthens against the euro, and the euro strengthens against the U.S. dollar. What is the effect of converting Cub Alpine's Year 2 statements into U.S. dollars on Bear's consolidated net income and other comprehensive income, respectively?

- Gain; gain
  > The translation gain is right, but the remeasurement effect is reversed. A net monetary liability in francs costs more euros to settle when the franc strengthens, which is a loss.
- Loss; no effect
  > This remeasures the franc books directly into U.S. dollars, as if the dollar were the functional currency. Cub Alpine's functional currency is the euro, so the euro statements are then translated, and that step goes to OCI.
- [o] Loss; gain
  > Remeasuring the franc books into euros gives a loss in net income on the net monetary liability, and translating the euro statements into dollars gives a gain in OCI on the positive net assets.
- No effect; gain
  > This translates the franc books directly into U.S. dollars, as if the franc were the functional currency. Books kept in a currency other than the functional currency are first remeasured into it, with the gain or loss in net income.

Two steps apply. First, the franc books are remeasured into euros: monetary items take the current rate, so Cub Alpine's net monetary liability in francs costs more euros after the franc strengthens, a remeasurement loss in net income. Then the euro statements are translated into U.S. dollars: all assets and liabilities take the current rate, so the positive net assets are worth more dollars after the euro strengthens, a translation gain in OCI.

</MultipleChoice>

<MultipleChoice id="q-rcr5tk">

Bear Co. acquired 100% of Grizzly Ltd., a U.K. subsidiary whose functional currency is the British pound, on January 1, Year 1, when the pound was worth \$1.40. At the acquisition, Grizzly's equipment had a fair value £100,000 above its carrying amount, and the equipment had a remaining life of 10 years with no salvage value. Exchange rates for Year 2, in U.S. dollars per pound, were:

| Rate | Dollars per pound |
|---|---:|
| January 1, Year 2 | \$1.25 |
| Weighted average, Year 2 | 1.22 |
| December 31, Year 2 | 1.20 |

What amount should Bear report as depreciation of the fair value adjustment in its Year 2 consolidated income statement?

- \$12,000
  > This uses the year-end rate. The fair value adjustment itself is translated at the year-end rate in the balance sheet, but its depreciation is an expense, translated at the average rate.
- [o] \$12,200
  > The £10,000 of yearly depreciation (£100,000 ÷ 10) translated at the \$1.22 average rate, like Grizzly's other expenses.
- \$12,500
  > This uses the rate at the start of Year 2. Expenses are translated at the rates when they are recognized, in practice the average rate for the year.
- \$14,000
  > This keeps the acquisition-date rate, as if the adjustment were Bear's own dollar asset. Fair value adjustments from acquiring a foreign entity are that entity's assets, kept in pounds and translated like its other items.

Fair value adjustments from acquiring a foreign entity are treated as that entity's assets and liabilities, in its functional currency. The adjustment is depreciated in pounds, £100,000 ÷ 10 = £10,000 a year, and that expense is translated like Grizzly's other expenses, at the \$1.22 average rate: \$12,200. In the balance sheet, the remaining adjustment of £80,000 is translated at the \$1.20 year-end rate, \$96,000.

</MultipleChoice>

<MultipleChoice id="q-6289rp">

Bear Co. acquired 100% of Panda Industries, a Mexican subsidiary whose functional currency is the U.S. dollar, when the peso was worth \$0.065. The acquisition produced goodwill of MXN 20,000,000, or \$1,300,000 at that rate, which has never been impaired. The peso was worth \$0.055 on January 1, Year 3, averaged \$0.052 during Year 3, and was worth \$0.050 on December 31, Year 3. What amount should Bear report as goodwill in its December 31, Year 3, consolidated balance sheet?

- \$1,000,000
  > This translates goodwill at the current rate, the rule for a subsidiary whose functional currency is a foreign currency. Panda's functional currency is the dollar, so its statements are remeasured, and goodwill is a nonmonetary asset.
- \$1,040,000
  > This uses the Year 3 average rate. The average rate is for revenues and most expenses, not for balance sheet items.
- \$1,100,000
  > This uses the rate at the start of Year 3. Under remeasurement, a nonmonetary asset such as goodwill keeps the historical rate from when it arose.
- [o] \$1,300,000
  > Panda is remeasured with the dollar as its functional currency, so goodwill, a nonmonetary asset, keeps its historical dollar amount.

Goodwill from acquiring a foreign entity follows the method used for that entity. For a subsidiary whose functional currency is a foreign currency, goodwill is kept in that currency and translated at the current rate. Panda's functional currency is the dollar, so its statements are remeasured under the temporal method, and goodwill, like other nonmonetary assets, keeps its historical rate: MXN 20,000,000 × \$0.065 = \$1,300,000, with no exchange effect in any year.

</MultipleChoice>
