---
uid: far-comprehensive-income
---

# Statement of Comprehensive Income

Net income does not capture every change in a company's equity from nonowner sources. A few kinds of gains and losses, mostly unrealized changes in the value of certain assets and liabilities, are kept out of net income so that it is not whipsawed by remeasurements that may reverse before they are ever realized. Those items are **other comprehensive income (OCI)**, and **comprehensive income** is the total of the two:

$$
\text{Comprehensive income} = \text{Net income} + \text{Other comprehensive income (OCI)}
$$

The FAR blueprint asks you to know the purpose and structure of the statement of comprehensive income and to identify which items belong in OCI. This chapter covers the OCI items, how they accumulate in equity, the two presentation formats, and the reclassification adjustments that move items into net income when they are realized.

---

## What Goes in OCI {/* #what-goes-in-oci */}

OCI includes gains and losses that U.S. generally accepted accounting principles (GAAP) recognize in equity but **exclude from net income**. Most are unrealized, so they are held in equity until they are realized or reclassified. The list is short and specific: if an item is not on it, it goes through net income.

:::tip[Remember PUFI]

| Letter | Component |
|--------|-----------|
| **P** | **P**ension and other postretirement benefit adjustments (prior service cost and net actuarial gains and losses not yet recognized in expense) |
| **U** | **U**nrealized gains and losses on available-for-sale (AFS) debt securities, plus gains and losses on cash flow hedges |
| **F** | **F**oreign currency translation adjustments |
| **I** | **I**nstrument-specific credit risk (the part of the change in fair value of a liability measured under the fair value option that is caused by the entity's own credit risk) |

:::

**Pension adjustments.** When an employer sponsors a defined benefit plan, two kinds of change are recognized first in OCI rather than in pension expense: **prior service cost**, from plan amendments that grant credit for past service, and **net actuarial gains and losses**, from changes in assumptions and from differences between actual and expected returns on plan assets. Both are later amortized from accumulated OCI into pension expense.

**AFS debt securities and cash flow hedges.** AFS debt securities are reported at fair value, and their unrealized gains and losses go to OCI. The exception is credit losses, which go to net income through an allowance (see the investments chapter). For a **cash flow hedge**, the change in the hedging instrument's fair value that is included in the assessment of hedge effectiveness is recorded in OCI and reclassified to earnings when the hedged transaction affects earnings. Since ASU 2017-12, the older idea of separating an "effective portion" no longer applies.

**Foreign currency translation adjustments.** When a foreign subsidiary's statements are **translated** from its functional currency into the parent's reporting currency, the resulting translation adjustment goes to OCI. Do not confuse translation with **remeasurement**, which is used when the subsidiary's functional currency is the parent's currency, or with foreign currency **transaction** gains and losses on receivables and payables. Both of those go to net income.

**Instrument-specific credit risk.** When an entity elects the **fair value option** for a financial liability, the part of the change in fair value caused by a change in its own credit risk is reported in OCI rather than net income (ASC 825).

Just as important is what is **not** in OCI. Equity securities with readily determinable fair values are measured at fair value through **net income** under ASC 321, so their fair value changes never touch OCI. Unrealized gains and losses on trading debt securities also go to net income.

<MultipleChoice>

Polar Co. had each of the following items in Year 2. Which of them should Polar report in other comprehensive income?

- An unrealized gain on equity securities with a readily determinable fair value
  > Under ASC 321, equity securities with readily determinable fair values are measured at fair value through net income. Their unrealized gains never pass through OCI.
- A foreign currency transaction loss on a payable denominated in euros
  > Transaction gains and losses on foreign-currency receivables and payables go to net income. Only translation adjustments from translating a foreign operation's statements go to OCI.
- [o] A noncredit decline in fair value of available-for-sale debt securities
  > Unrealized gains and losses on AFS debt securities go to OCI. Only the credit loss portion of a decline goes to net income, through an allowance.
- An unrealized gain on debt securities classified as trading
  > Trading debt securities are measured at fair value with every change in net income, because they are held for short-term profit.

OCI is a short, specific list: pension adjustments, unrealized gains and losses on AFS debt securities (other than credit losses) and cash flow hedges, foreign currency translation adjustments, and instrument-specific credit risk on liabilities measured under the fair value option. Every other gain or loss, including the other three items here, flows through net income.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s reporting currency is the U.S. dollar. In Year 2, Bear had the following items, all before income taxes:

| Item | Amount |
|---|---:|
| Translation loss on a subsidiary whose functional currency is the euro | \$30,000 |
| Remeasurement gain on a subsidiary whose functional currency is the U.S. dollar | 20,000 |
| Transaction loss on a payable denominated in yen | 5,000 |
| Prior service cost from a pension plan amendment, not yet recognized in pension expense | 12,000 |

What amount should Bear report as other comprehensive loss, before income taxes, for Year 2?

- \$22,000
  > This nets the remeasurement gain against the OCI items. Remeasurement gains and losses go to net income, so the gain does not reduce the loss in OCI.
- \$30,000
  > This leaves out the prior service cost. Prior service cost from a plan amendment is recognized first in OCI and amortized into pension expense later.
- [o] \$42,000
  > The translation loss and the prior service cost are both OCI items, and the other two items go to net income.
- \$47,000
  > This adds the transaction loss. Gains and losses on payables denominated in a foreign currency are transaction gains and losses, which go to net income.

Other comprehensive loss before tax is \$30,000 + \$12,000 = \$42,000. Translating a subsidiary whose functional currency is not the reporting currency produces a translation adjustment in OCI, and prior service cost goes to OCI until it is amortized. The remeasurement gain and the transaction loss are both in net income.

</MultipleChoice>

### Recording an OCI Item {/* #recording-an-oci-item */}

Bear Co. holds AFS debt securities with an amortized cost of \$200,000 and a year-end fair value of \$215,000. The \$15,000 increase is an unrealized gain recorded in OCI:

```journal
Dr. Fair value adjustment (AFS)[a]           15,000
    Cr. OCI (unrealized gain on AFS securities)[oci]   15,000
```

OCI items have tax effects, just like items in net income. At a 25% rate, Bear also records deferred tax of \$3,750 (\$15,000 × 25%) against OCI, so the gain adds \$11,250 to equity net of tax:

```journal
Dr. OCI (tax effect)[oci]          3,750
    Cr. Deferred tax liability[l]      3,750
```

<MultipleChoice>

During Year 2, Grizzly Inc. bought available-for-sale debt securities at their par amount of \$300,000. Their fair value at December 31, Year 2, was \$340,000, and they have no credit losses. The unrealized gain is taxable only when the securities are sold, and Grizzly's income tax rate is 25%. Which entry should Grizzly make for the income tax effect of the unrealized gain at December 31, Year 2?

- Debit income tax expense; credit deferred tax liability
  > The tax effect follows the item it relates to. The gain is in OCI, not net income, so its tax effect is charged to OCI rather than to income tax expense.
- Debit OCI; credit income taxes payable
  > The gain is not taxable until the securities are sold, so no tax is payable for Year 2. The tax is deferred.
- No entry until Grizzly sells the securities
  > The securities' carrying amount now exceeds their tax basis by \$40,000, a temporary difference. Grizzly recognizes the deferred tax on it now, not when the securities are sold.
- [o] Debit OCI; credit deferred tax liability
  > The gain creates a taxable temporary difference, and its tax effect is recorded in OCI with the gain.

Grizzly records the unrealized gain in OCI, then the deferred tax on it, \$40,000 × 25% = \$10,000, also against OCI:

```journal
Dr. Fair value adjustment (AFS)[a]                 40,000
    Cr. OCI (unrealized gain on AFS securities)[oci]   40,000
Dr. OCI (tax effect)[oci]                          10,000
    Cr. Deferred tax liability[l]                      10,000
```

The gain increases accumulated other comprehensive income by \$30,000, net of tax.

</MultipleChoice>

---

## Accumulated Other Comprehensive Income {/* #accumulated-other-comprehensive-income */}

Each period's OCI flows into **accumulated other comprehensive income (AOCI)**, a separate component of stockholders' equity, in the same way that net income flows into retained earnings. AOCI decreases when items are reclassified into net income. Companies track AOCI by component, and the notes show a rollforward like this one for Polar Co.:

| Component | Beginning AOCI | Current OCI | Reclassification | Ending AOCI |
|---|---:|---:|---:|---:|
| AFS unrealized gains | \$12,000 | \$8,000 | (\$3,000) | \$17,000 |
| Pension adjustments | (25,000) | (10,000) | 5,000 | (30,000) |
| Translation adjustments | 18,000 | (6,000) | 0 | 12,000 |
| **Total AOCI** | **\$5,000** | **(\$8,000)** | **\$2,000** | **(\$1,000)** |

<MultipleChoice>

Bear Co.'s accumulated other comprehensive income was a \$60,000 credit balance, net of tax, at January 1, Year 2. During Year 2, Bear had the following items, all before income taxes:

| Item | Amount |
|---|---:|
| Unrealized holding gain on available-for-sale debt securities | \$24,000 |
| Unrealized holding gain on equity securities with readily determinable fair values | 10,000 |
| Reclassification adjustment for a gain realized on the sale of available-for-sale debt securities | 8,000 |
| Net actuarial loss on the defined benefit pension plan, not yet recognized in pension expense | 20,000 |

Bear's income tax rate is 25%. What amount should Bear report as accumulated other comprehensive income in its December 31, Year 2, balance sheet?

- [o] \$57,000
  > OCI for Year 2 is a \$4,000 loss before tax (\$24,000 - \$8,000 - \$20,000), or \$3,000 after tax, which reduces AOCI from \$60,000.
- \$63,000
  > This leaves out the reclassification adjustment. The \$8,000 realized gain moved into net income, so it comes out of AOCI.
- \$64,500
  > This includes the gain on equity securities. Equity securities with readily determinable fair values are measured at fair value through net income, so their gains never enter OCI.
- \$72,000
  > This treats the actuarial loss as part of pension expense. Net actuarial gains and losses are recognized first in OCI and amortized into pension expense later.

| Year 2 other comprehensive income | Amount |
|---|---:|
| Unrealized holding gain on AFS debt securities | \$24,000 |
| Reclassification adjustment | (8,000) |
| Net actuarial loss | (20,000) |
| OCI before tax | (4,000) |
| Income tax effect (25%) | 1,000 |
| **OCI, net of tax** | **(\$3,000)** |

AOCI at December 31, Year 2, is \$60,000 - \$3,000 = \$57,000. The \$10,000 gain on equity securities is in net income, so it reaches retained earnings, not AOCI.

</MultipleChoice>

---

## Presenting Comprehensive Income {/* #presenting-comprehensive-income */}

GAAP allows two formats. Under either one, OCI must appear in a **statement of comprehensive income**; it may not be presented only in the statement of changes in stockholders' equity. (An entity with no OCI items does not need to report comprehensive income, and not-for-profit entities are not required to report it.)

**A single continuous statement** shows net income and OCI together:

| Cub Entertainment | Year Ended Dec. 31 |
|---|---:|
| Revenues | \$900,000 |
| Expenses | (650,000) |
| **Net income** | **\$250,000** |
| **Other comprehensive income:** | |
| &emsp;Unrealized gain on AFS debt securities (net of \$6,000 tax) | 18,000 |
| &emsp;Foreign currency translation loss (net of \$3,000 tax benefit) | (9,000) |
| &emsp;Pension adjustment (net of \$2,000 tax benefit) | (6,000) |
| **Total other comprehensive income** | **3,000** |
| **Comprehensive income** | **\$253,000** |

**Two separate but consecutive statements** consist of a traditional income statement that ends with net income, followed immediately by a statement of comprehensive income that begins with net income and adds the OCI items. For Cub, the second statement would start at net income of \$250,000 and end at the same \$253,000.

Either way, each OCI component can be shown **net of tax**, as above, or **before tax**, with a single line for the aggregate tax effect. The tax effect of each component must be shown on the face of the statement or disclosed in the notes. Cub's OCI presented before tax looks like this:

| Item | Amount |
|---|---:|
| Unrealized gain on AFS debt securities | \$24,000 |
| Foreign currency translation loss | (12,000) |
| Pension adjustment | (8,000) |
| Total OCI before tax | 4,000 |
| Income tax effect | (1,000) |
| **Total OCI, net of tax** | **\$3,000** |

When a company has a noncontrolling interest, comprehensive income is also split between the amount attributable to the parent and the amount attributable to the noncontrolling interest.

<MultipleChoice>

Cub Entertainment, a for-profit company, had unrealized gains on available-for-sale debt securities and foreign currency translation adjustments in Year 2. Which of the following ways of presenting its other comprehensive income (OCI) is permitted under U.S. GAAP?

- OCI shown only in the statement of changes in stockholders' equity
  > OCI may not be presented only in the statement of changes in equity. It must appear in a statement of comprehensive income, either a single continuous statement or two consecutive statements.
- OCI shown only in the notes, with the AOCI balance reported in the balance sheet
  > Disclosure in the notes does not replace presentation. The OCI items must appear in a statement of comprehensive income, and AOCI is then a component of equity.
- OCI listed with other gains in the income statement, before net income
  > OCI items are excluded from net income. In a single continuous statement they come after net income, and the total is comprehensive income.
- [o] A statement of comprehensive income immediately after the income statement
  > Two separate but consecutive statements are one of the two permitted formats. The income statement ends with net income, and the next statement starts there and adds the OCI items.

GAAP allows OCI to be presented in a single continuous statement of comprehensive income, or in two separate but consecutive statements: an income statement followed immediately by a statement of comprehensive income. Either way, OCI must appear in a statement of comprehensive income, below net income, and the tax effect of each component is shown on the face of the statement or in the notes.

</MultipleChoice>

<MultipleChoice>

Polar Co. presents each component of other comprehensive income before tax, with a single line for the aggregate income tax effect. For Year 2, Polar reported net income of \$250,000 and had the following OCI items, all before tax:

| Item | Amount |
|---|---:|
| Unrealized gain on available-for-sale debt securities | \$30,000 |
| Foreign currency translation loss | 10,000 |
| Net actuarial loss on the defined benefit pension plan | 4,000 |

Polar's income tax rate of 25% applies to all three items. What amount should Polar report on the aggregate income tax line in other comprehensive income for Year 2?

- [o] \$4,000
  > The three items net to \$16,000 of OCI before tax, and the tax effect is 25% of that net amount.
- \$5,000
  > This leaves out the net actuarial loss. Actuarial losses not yet recognized in pension expense are OCI items, and their tax benefit reduces the aggregate tax effect.
- \$7,500
  > This is the tax on the AFS gain alone. The losses have tax benefits that offset part of it, so the aggregate line shows the net effect.
- \$11,000
  > This takes 25% of \$44,000, adding the losses to the gain. The losses reduce OCI, so they are subtracted before the tax effect is computed.

| Year 2 other comprehensive income | Amount |
|---|---:|
| Unrealized gain on AFS debt securities | \$30,000 |
| Foreign currency translation loss | (10,000) |
| Net actuarial loss | (4,000) |
| Total OCI before tax | 16,000 |
| Income tax effect (25%) | (4,000) |
| **Total OCI, net of tax** | **\$12,000** |

Comprehensive income is \$250,000 + \$12,000 = \$262,000. The tax effect of each component must still be shown on the face of the statement or disclosed in the notes.

</MultipleChoice>

---

## Reclassification Adjustments {/* #reclassification-adjustments */}

When an OCI item is **realized**, for example when AFS securities are sold, the gain or loss is recognized in net income. Because the same gain was already included in OCI when it arose, a **reclassification adjustment** removes it from OCI in the same period. Without it, the gain would be counted twice in comprehensive income.

Kodiak Partners holds AFS debt securities with an amortized cost of \$100,000. It previously recorded a \$10,000 unrealized gain in OCI, so the securities are carried at \$110,000. In the current year, it sells them for \$110,000. The sale produces a realized gain of \$10,000 in net income:

```journal
Dr. Cash[a]                               110,000
    Cr. AFS debt securities[a]                100,000
    Cr. Realized gain on sale of securities[g]    10,000
```

The reclassification adjustment removes the gain from OCI and eliminates the fair value adjustment:

```journal
Dr. OCI (reclassification adjustment)[oci]     10,000
    Cr. Fair value adjustment (AFS)[a]        10,000
```

For the year, net income includes the \$10,000 gain and OCI includes a \$10,000 reduction, so comprehensive income is unaffected by the sale: the gain was already in comprehensive income in the year the value rose. AOCI for these securities returns to zero. Companies disclose the amounts reclassified out of AOCI, by component and by the income statement line affected, either on the face of the statement or in the notes.

| Feature                      | Net Income | Comprehensive Income                 |
| ---------------------------- | ---------- | ------------------------------------ |
| Includes operating results   | Yes        | Yes                                  |
| Includes OCI items           | No         | Yes                                  |
| Closed to                    | Retained earnings | Net income portion to retained earnings; OCI portion to AOCI |
| Realized OCI items           | Included when realized | Reclassified out of OCI, so not counted twice |

:::warning[Common exam traps]

Fair value changes on **equity securities** go to net income, not OCI. Foreign currency **transaction** gains and losses go to net income; only **translation** adjustments go to OCI. And presenting OCI only in the statement of changes in equity is not allowed.

:::

<MultipleChoice>

At December 31, Year 1, Grizzly Inc. held one available-for-sale (AFS) debt security, bought at its par amount of \$80,000 and carried at its fair value of \$90,000. On June 30, Year 2, Grizzly sold it for \$93,000. During Year 2, Grizzly also bought another AFS debt security at its par amount of \$50,000; its fair value at December 31, Year 2, was \$70,000. Neither security had a credit loss. Ignore income taxes. What amount should Grizzly report as other comprehensive income for Year 2?

- \$7,000
  > This reclassifies the \$13,000 realized gain but leaves out the \$3,000 rise in the sold security's fair value during Year 2, before the sale. That rise is Year 2 OCI before the whole gain is reclassified.
- [o] \$10,000
  > The new security adds a \$20,000 unrealized gain. The sold security adds a \$3,000 holding gain and then a \$13,000 reclassification out of OCI, a net decrease of \$10,000.
- \$20,000
  > This counts only the new security's unrealized gain and ignores the sale. The gain on the sold security that sat in AOCI at the start of the year leaves OCI when it is realized.
- \$23,000
  > This omits the reclassification adjustment. The \$13,000 realized gain is in net income, and the parts of it already recorded in OCI (\$10,000 in Year 1 and \$3,000 in Year 2) must be removed, or they are counted in comprehensive income twice.

| Year 2 OCI | Amount |
|---|---:|
| Unrealized gain on the new security (\$70,000 - \$50,000) | \$20,000 |
| Holding gain on the sold security before the sale (\$93,000 - \$90,000) | 3,000 |
| Reclassification of the realized gain (\$93,000 - \$80,000) | (13,000) |
| **Other comprehensive income** | **\$10,000** |

Net income includes the \$13,000 realized gain, so comprehensive income from the two securities is \$23,000 for Year 2: exactly the \$3,000 and \$20,000 increases in value that arose during the year. The \$10,000 gain that arose in Year 1 was in Year 1's comprehensive income and is not counted again.

</MultipleChoice>

---

## Practice Problem {/* #practice-problem */}

Grizzly Inc. reports the following for the year ended December 31:

- Net income: \$400,000
- Unrealized loss on AFS debt securities (pretax): \$20,000
- Foreign currency translation gain: \$35,000 (no tax effect, because the subsidiary's earnings are indefinitely reinvested)
- Prior service cost from a pension plan amendment (pretax): \$50,000
- Tax rate: 25%

**Required:** Calculate comprehensive income.

<details>
<summary>Solution</summary>

| Item | Pretax | Tax Effect | Net of Tax |
|---|---:|---:|---:|
| Net income | | | \$400,000 |
| Unrealized loss on AFS | (\$20,000) | \$5,000 | (\$15,000) |
| Translation gain | \$35,000 | None | \$35,000 |
| Prior service cost | (\$50,000) | \$12,500 | (\$37,500) |
| **Comprehensive income** | | | **\$382,500** |

Other comprehensive income is a net loss of \$17,500, so comprehensive income is lower than net income.

</details>

<MultipleChoice>

Panda Industries reported net income of \$300,000 for Year 2, which includes a \$15,000 unrealized gain on equity securities with readily determinable fair values. Panda also had the following Year 2 items:

| Item | Amount |
|---|---:|
| Unrealized gain on available-for-sale debt securities, before tax | \$40,000 |
| Foreign currency translation loss on a foreign subsidiary, before tax | 12,000 |
| Correction of a Year 1 error, credited to beginning retained earnings, net of tax | 30,000 |
| Cash dividends declared | 50,000 |

Panda's income tax rate is 25%, and it applies to both the available-for-sale gain and the translation loss. What amount should Panda report as comprehensive income for Year 2?

- \$271,000
  > This subtracts the dividends. Dividends are distributions to owners, which reduce retained earnings but are not part of comprehensive income.
- [o] \$321,000
  > Net income of \$300,000 plus OCI of \$21,000: the \$28,000 net of the AFS gain and the translation loss, less 25% tax.
- \$328,000
  > This adds OCI before tax. Each OCI item is reported net of its tax effect, which reduces the \$28,000 to \$21,000.
- \$351,000
  > This adds the error correction. A prior period adjustment goes directly to beginning retained earnings; it is not part of the current period's net income or comprehensive income.

OCI is (\$40,000 - \$12,000) × 75% = \$21,000, so comprehensive income is \$300,000 + \$21,000 = \$321,000. The \$15,000 gain on equity securities is already in net income and is not added again, and neither the dividends nor the error correction is part of comprehensive income.

</MultipleChoice>
