---
uid: far-consolidated-financial-statements
---

# Consolidated Financial Statements

When a parent controls a subsidiary, the two companies keep separate books, but investors in the parent care about the group as a whole. **Consolidated financial statements** present the parent and its subsidiaries as a **single economic entity**: their assets, liabilities, revenues, and expenses are combined, and every transaction between members of the group is removed. On FAR you will prepare consolidation adjustments and eliminations, report the noncontrolling interest, and find errors in consolidated amounts. This chapter explains when consolidation is required, walks through the common intercompany eliminations, and then shows how each consolidated statement is presented.

## When Consolidation Is Required {/* #when-consolidation-is-required */}

A parent must consolidate an entity in which it holds a **controlling financial interest**. Under the **voting interest model** in Accounting Standards Codification (ASC) 810, control is presumed when the parent owns **more than 50%** of the outstanding voting stock. Ownership levels below that call for other methods:

| Ownership Level | Accounting Method |
| --------------- | ----------------- |
| Less than 20% | Fair value (or the equity method if significant influence exists) |
| 20% to 50% | Equity method (significant influence presumed) |
| More than 50% | **Consolidation** (control presumed) |

A second model, the **variable interest entity (VIE)** model, can require consolidation without majority voting ownership. The **primary beneficiary** of a VIE consolidates it. VIEs are tested in BAR and covered in the BAR [Consolidated Financial Statements](../../bar/technical-accounting-combinations-and-reporting/consolidated-financial-statements.md) chapter.

The portion of a subsidiary's equity not owned by the parent is the **noncontrolling interest (NCI)**. Even when the parent owns less than 100%, the consolidated statements include **100%** of the subsidiary's assets, liabilities, revenues, and expenses. The NCI is then shown as a separate claim within equity.

Majority ownership creates a presumption of control, not a certainty. A parent does not consolidate a majority-owned subsidiary when control does not rest with the majority owner: for example, when the subsidiary is in legal reorganization or bankruptcy, or operates under foreign exchange restrictions, controls, or other government-imposed uncertainties so severe that they cast significant doubt on the parent's ability to control it. A subsidiary whose business differs from the parent's, one with a large or negative NCI, and one the parent plans to sell are all still consolidated.

<MultipleChoice>

Bear Co. owns more than 50% of the voting stock of each of the following companies. Which of them should Bear leave out of its consolidated financial statements?

- [o] A subsidiary in legal reorganization under the control of a bankruptcy court
  > Control of a company in legal reorganization rests with the court, not with the majority owner, so the presumption of control fails and Bear does not consolidate it.
- A finance subsidiary whose business is unlike Bear's manufacturing business
  > Differences in a subsidiary's line of business are not a reason to exclude it. A parent consolidates every entity it controls.
- A subsidiary that Bear has formally committed to sell within the next year
  > A subsidiary held for sale is still controlled, so it is consolidated, with its assets and liabilities presented as held for sale.
- A subsidiary whose recent losses have made its noncontrolling interest negative
  > Losses are attributed to the noncontrolling interest even when they drive its balance below zero. They do not affect whether Bear controls the subsidiary.

Owning more than 50% of the voting stock creates a presumption of control, and a parent consolidates every entity it controls, whatever its business and whatever the parent plans to do with it. A majority-owned subsidiary is left out only when control does not rest with the majority owner, as when a bankruptcy court controls a subsidiary in legal reorganization, or when severe foreign government restrictions cast significant doubt on the parent's control.

</MultipleChoice>

---

## The Consolidation Worksheet {/* #the-consolidation-worksheet */}

Consolidation happens in a worksheet, not in either company's books. Start with the parent's and the subsidiary's trial balances, add them line by line, and post **elimination entries** so that the totals show what the group would report if it were one company. Three kinds of eliminations come up:

1. The **investment elimination**, which replaces the parent's investment account with the subsidiary's equity and records acquisition-date fair value adjustments, goodwill, and the NCI. It is shown in the [Business Combinations](./business-combinations.md) chapter.
2. **Intercompany balances and transactions**, such as receivables and payables, loans, interest, and sales.
3. **Unrealized profits** on assets sold within the group that are still held at year-end.

Intercompany items are eliminated **at 100%**, regardless of the parent's ownership percentage. A company cannot owe money to itself or earn a profit selling to itself, so the full amount comes out.

<MultipleChoice>

At December 31, Year 1, Bear Co. owns 70% of the voting stock of Polar Co. Bear's accounts payable of \$250,000 include \$30,000 it owes Polar for services. Polar's accounts payable of \$120,000 are all owed to outside suppliers, and its accounts receivable of \$90,000 include the \$30,000 due from Bear. What amount should be reported as accounts payable in the consolidated balance sheet at December 31, Year 1?

- \$304,000
  > This includes only 70% of Polar's payables. Consolidation includes all of a subsidiary's liabilities; the noncontrolling interest's share of the subsidiary appears in equity instead.
- [o] \$340,000
  > All of both companies' payables, \$370,000, less the full \$30,000 Bear owes Polar, which the group owes to itself.
- \$349,000
  > This eliminates only 70% of the intercompany payable (\$21,000), matching Bear's ownership. Intercompany balances are eliminated in full, whatever the ownership percentage.
- \$370,000
  > This adds the two companies' payables without eliminating the \$30,000 Bear owes Polar. A group cannot owe money to itself.

The worksheet adds the two companies' balances line by line, 100% of each, and then eliminates intercompany items in full. Combined payables are \$250,000 + \$120,000 = \$370,000. The \$30,000 Bear owes Polar is eliminated against Polar's receivable, so consolidated accounts payable is \$340,000 and consolidated accounts receivable includes only Polar's \$60,000 due from outsiders, plus any of Bear's.

</MultipleChoice>

---

## Intercompany Balances and Transactions {/* #intercompany-balances-and-transactions */}

Bear Co. (parent) has lent Polar Co. (subsidiary) \$100,000 and charged \$3,000 of interest on the loan during the year. Bear also has a \$50,000 trade receivable from Polar. Each pair of matching accounts is eliminated:

```journal
Dr. Notes payable (Polar)[l]  100,000
    Cr. Notes receivable (Bear)[a]    100,000
```

```journal
Dr. Interest revenue (Bear)[r]  3,000
    Cr. Interest expense (Polar)[x]     3,000
```

```journal
Dr. Accounts payable (Polar)[l]    50,000
    Cr. Accounts receivable (Bear)[a]  50,000
```

None of these eliminations changes consolidated net income. Each removes equal amounts from both sides.

Dividends the subsidiary pays to the parent are intercompany too: the group is only moving cash from one pocket to another. If Polar declares \$20,000 of dividends and Bear owns 80%, the \$16,000 Bear received is eliminated against Polar's dividends. (Under the cost method, Bear recorded the \$16,000 as dividend income, so the elimination debits dividend income. Under the equity method, Bear recorded it as a reduction of its investment account, so it is eliminated along with that account.) The other \$4,000, paid to the noncontrolling shareholders, reduces the NCI balance.

<MultipleChoice>

Bear Co. owns 75% of the voting stock of Polar Co. and accounts for its investment by the cost method in its own books. For Year 2, Polar reported net income of \$100,000 and paid dividends of \$60,000. Bear's separate net income for Year 2 was \$400,000, including \$45,000 of dividend income from Polar. There were no other intercompany transactions and no acquisition-date fair value adjustments to amortize. What amount should be reported as consolidated net income for Year 2?

- \$355,000
  > This eliminates the dividend income but leaves out Polar's net income. Consolidation adds all of the subsidiary's revenues and expenses, so Polar's \$100,000 is part of consolidated net income.
- \$430,000
  > This is the net income attributable to Bear, after the noncontrolling interest's \$25,000 share. Consolidated net income includes the share that belongs to the noncontrolling interest.
- \$440,000
  > This subtracts all \$60,000 of Polar's dividends. Only the \$45,000 Bear received is in Bear's income; the \$15,000 paid to the noncontrolling shareholders reduces their balance in equity.
- [o] \$455,000
  > Bear's income without the intercompany dividend (\$400,000 - \$45,000) plus all of Polar's \$100,000 of net income.

Under the cost method, Bear recorded the dividends it received as income, but within the group they only move cash from one pocket to another, so the \$45,000 is eliminated. Consolidated net income is Bear's \$355,000 of other income plus Polar's \$100,000, or \$455,000. It is then divided: \$25,000 (25% × \$100,000) to the noncontrolling interest and \$430,000 to Bear.

</MultipleChoice>

---

## Intercompany Inventory Transactions {/* #intercompany-inventory-transactions */}

When one affiliate sells inventory to another, consolidation eliminates the **intercompany sale**, the related **cost of goods sold (COGS)**, and any **unrealized profit** left in ending inventory. From the group's point of view, the profit is earned only when the goods are sold to an outside customer.

The direction of the sale matters for the NCI. In a **downstream** sale (parent to subsidiary), the profit was recorded by the parent, so the entire elimination reduces the parent's share of income. In an **upstream** sale (subsidiary to parent), the profit was recorded by the subsidiary, so the elimination is shared between the parent and the NCI in proportion to their ownership.

### Downstream Sale (Parent to Subsidiary) {/* #downstream-sale-parent-to-subsidiary */}

Bear Co. sells inventory costing \$60,000 to Polar Co. for \$80,000. At year-end, Polar Co. still holds 25% of this inventory.

**Step 1: Eliminate the intercompany sale and COGS.**

```journal
Dr. Sales (Bear)[r]            80,000
    Cr. Cost of goods sold[x]          80,000
```

**Step 2: Eliminate the unrealized profit in ending inventory.** Unrealized profit = (\$80,000 - \$60,000) × 25% = \$5,000.

```journal
Dr. Cost of goods sold[x]       5,000
    Cr. Inventory (Polar)[a]            5,000
```

Together, the two entries reduce consolidated sales by \$80,000 and consolidated cost of goods sold by \$75,000 (\$80,000 - \$5,000). Consolidated income keeps only the \$15,000 of Bear's profit on the 75% of the goods that Polar has sold to outside customers.

<MultipleChoice>

Bear Co. owns 80% of Polar Co. During Year 2, Bear sold goods that cost it \$100,000 to Polar for \$150,000. At December 31, Year 2, Polar still held 30% of these goods; no intercompany goods were on hand at the start of the year. The companies' separate income statements for Year 2 report cost of goods sold of \$600,000 for Bear and \$400,000 for Polar. What amount should be reported as cost of goods sold in the consolidated income statement for Year 2?

- [o] \$865,000
  > Combined cost of goods sold of \$1,000,000, less the \$150,000 intercompany sale, plus the \$15,000 of profit still in Polar's ending inventory (30% × \$50,000).
- \$900,000
  > This adds back the whole \$50,000 intercompany profit. Only the profit on goods still held at year-end is unrealized; the profit on the 70% sold to outside customers has been earned.
- \$1,000,000
  > This simply adds the two companies' amounts. The intercompany sale and its cost of goods sold must be eliminated, because a group cannot sell to itself.
- \$1,015,000
  > This defers the unrealized profit but does not eliminate the \$150,000 intercompany sale from cost of goods sold.

Consolidation eliminates the intercompany sale and its cost of goods sold, then removes the unrealized profit from ending inventory. Bear's profit on the sale was \$50,000, and \$15,000 of it is in the 30% of the goods Polar still holds. Consolidated cost of goods sold is \$1,000,000 - \$150,000 + \$15,000 = \$865,000. Intercompany items are eliminated in full whatever the ownership percentage, so the 80% is not used. Because the sale is downstream, the whole \$15,000 reduces Bear's share of income.

</MultipleChoice>

### Upstream Sale (Subsidiary to Parent) {/* #upstream-sale-subsidiary-to-parent */}

Polar Co. (an 80%-owned subsidiary) sells inventory costing \$40,000 to Bear Co. for \$55,000. Bear Co. still holds 40% of it at year-end.

**Step 1: Eliminate the intercompany sale and COGS.**

```journal
Dr. Sales (Polar)[r]            55,000
    Cr. Cost of goods sold[x]          55,000
```

**Step 2: Eliminate the unrealized profit.** Unrealized profit = (\$55,000 - \$40,000) × 40% = \$6,000.

```journal
Dr. Cost of goods sold[x]       6,000
    Cr. Inventory (Bear)[a]             6,000
```

Because the sale was upstream, the \$6,000 reduction in consolidated income is shared: \$4,800 (80%) reduces the parent's share and \$1,200 (20%) reduces the NCI's share.

Unrealized profit carries over from one year to the next. The \$6,000 deferred at the end of this year is still in Bear's beginning inventory next year, and when Bear sells those goods to outside customers, the group earns it. Next year's worksheet therefore **reduces** cost of goods sold by the profit in beginning inventory, just as it **increases** cost of goods sold by any profit in ending inventory. For an upstream sale, the profit realized this way is shared with the NCI, in the same 80/20 split.

<MultipleChoice>

Bear Co. owns 80% of Polar Co., which sells goods to Bear at a markup. Polar's sales to Bear in Year 2 were \$200,000. Bear's inventory held \$10,000 of unrealized profit on goods bought from Polar at January 1, Year 2, all of which Bear sold to outside customers during Year 2, and \$16,000 of unrealized profit on goods bought from Polar at December 31, Year 2. The companies' separate income statements for Year 2 report cost of goods sold of \$900,000 for Bear and \$600,000 for Polar. What amount should be reported as cost of goods sold in the consolidated income statement for Year 2?

- \$1,294,000
  > This reverses the two adjustments. Profit in ending inventory is deferred by increasing cost of goods sold, and profit in beginning inventory is realized by decreasing it.
- \$1,300,000
  > This eliminates the intercompany sale but makes no adjustment for unrealized profit, in either the beginning or the ending inventory.
- \$1,304,800
  > This adjusts for only 80% of each amount of unrealized profit. Intercompany profit is eliminated in full; the ownership percentage decides only how an upstream elimination is shared with the noncontrolling interest.
- [o] \$1,306,000
  > Combined cost of goods sold of \$1,500,000, less the \$200,000 intercompany sale, less the \$10,000 of profit realized from beginning inventory, plus the \$16,000 deferred in ending inventory.

Consolidated cost of goods sold is \$1,500,000 - \$200,000 - \$10,000 + \$16,000 = \$1,306,000. The \$10,000 of profit in Bear's beginning inventory was eliminated in the Year 1 statements; Bear sold those goods to outsiders in Year 2, so the group earns that profit now, and consolidated cost of goods sold is reduced. The \$16,000 in ending inventory is deferred until Bear sells those goods. Because the sales are upstream, the net \$6,000 reduction in consolidated income (\$16,000 - \$10,000) is shared 80% to Bear and 20% to the noncontrolling interest.

</MultipleChoice>

---

## Intercompany Land and Depreciable Assets {/* #intercompany-land-and-depreciable-assets */}

When one affiliate sells land to another, the **unrealized gain or loss** is eliminated until the land is sold to an outside party. Bear Co. sells land with a book value of \$100,000 to Polar Co. for \$130,000:

```journal
Dr. Gain on sale of land[g]    30,000
    Cr. Land[a]                        30,000
```

The land stays on the consolidated balance sheet at its **original cost** of \$100,000 until it is sold outside the group. Until then, each year's worksheet repeats the elimination, charging the \$30,000 to the seller's beginning retained earnings (or, if the parent uses the equity method, to its investment account) instead of the gain. When the buyer finally sells the land to an outside party, the deferred gain is realized: the consolidated gain is the outside price less the group's original cost.

A depreciable asset needs one more step, because the buyer depreciates the higher price it paid. Consolidation must (1) eliminate the unrealized gain and restore the asset and accumulated depreciation to their original amounts, and (2) eliminate the excess depreciation each year.

Panda Industries sells equipment (cost \$80,000, accumulated depreciation \$30,000) to its subsidiary Cub Entertainment for \$70,000. The remaining life is 5 years.

Gain on intercompany sale = \$70,000 - (\$80,000 - \$30,000) = \$20,000

**Step 1: Eliminate the gain and restore the original cost basis.** Equipment goes from the buyer's \$70,000 back to the original \$80,000 cost, and the original \$30,000 of accumulated depreciation is reinstated:

```journal
Dr. Gain on sale of equipment[g]  20,000
Dr. Equipment[a]               10,000
    Cr. Accumulated depreciation[ca]   30,000
```

**Step 2: Eliminate the excess depreciation.** Cub records depreciation of \$70,000 ÷ 5 = \$14,000 per year. The consolidated amount is \$50,000 ÷ 5 = \$10,000. The \$4,000 difference (\$20,000 ÷ 5) is eliminated each year:

```journal
Dr. Accumulated depreciation[ca]    4,000
    Cr. Depreciation expense[x]         4,000
```

At the end of Year 1, Cub carries the equipment at \$56,000 (\$70,000 - \$14,000). The consolidated carrying amount is \$40,000 (\$80,000 cost - \$40,000 accumulated depreciation). The \$16,000 difference is the part of the gain not yet realized (\$20,000 - \$4,000). Each year, another \$4,000 of the gain is realized through the lower consolidated depreciation.

<MultipleChoice>

In Year 1, Bear Co. sold land that had cost it \$100,000 to Polar Co., its 80%-owned subsidiary, for \$130,000. In Year 3, Polar sold the land to an unrelated buyer for \$150,000. What amount should be reported as a gain on the sale of land in the consolidated income statement for Year 3?

- \$20,000
  > This is the gain Polar recorded, based on its \$130,000 cost. To the group, the land still cost the original \$100,000.
- \$30,000
  > This is only the intercompany gain deferred since Year 1. It is realized now, but the group also earns the \$20,000 by which the land rose in value after Polar bought it.
- \$44,000
  > This realizes only 80% of the deferred gain. Intercompany profit is eliminated in full, and on a downstream sale all of it belongs to Bear, so all \$30,000 is realized when the land leaves the group.
- [o] \$50,000
  > The group bought the land for \$100,000 and sold it to an outsider for \$150,000: Polar's \$20,000 gain plus the \$30,000 deferred since Year 1.

The Year 1 gain was eliminated in consolidation, and the land stayed at its \$100,000 original cost to the group. In Year 3 the land leaves the group, so the deferred gain is realized, and the consolidated gain is \$150,000 - \$100,000 = \$50,000. The worksheet keeps Polar's \$20,000 gain and adds the \$30,000 deferred since Year 1.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Bear Co. sold equipment to Polar Co., its 80%-owned subsidiary, for \$120,000. The equipment had cost Bear \$150,000, and its accumulated depreciation was \$60,000. Polar depreciates it by the straight-line method over its remaining life of 5 years, with no salvage value. For Year 2, Bear reported depreciation expense of \$200,000 and Polar reported \$90,000, including \$24,000 on this equipment. Polar's net income for Year 2 was \$150,000. What amount should be reported as depreciation expense in the consolidated income statement for Year 2?

- \$266,000
  > This removes all \$24,000 of Polar's depreciation on the equipment. The group still uses the asset and depreciates its \$90,000 original book value, \$18,000 a year; only the \$6,000 of excess depreciation is eliminated.
- \$278,000
  > This eliminates two years of excess depreciation. Each year's worksheet eliminates that year's \$6,000; Year 1's excess affects opening retained earnings, not Year 2 expense.
- [o] \$284,000
  > The two companies' \$290,000 of depreciation, less the \$6,000 by which Polar's depreciation on its \$120,000 cost exceeds depreciation on the group's \$90,000 book value.
- \$290,000
  > This adds the two companies' depreciation without eliminating the excess. Polar depreciates a price that includes Bear's \$30,000 unrealized gain.

Bear's gain on the sale was \$120,000 - (\$150,000 - \$60,000) = \$30,000, which the group has not realized. Polar depreciates its \$120,000 cost at \$24,000 a year, but the group's book value of \$90,000 supports only \$18,000 a year. The \$6,000 difference (\$30,000 ÷ 5) is eliminated each year, so consolidated Year 2 depreciation is \$200,000 + \$90,000 - \$6,000 = \$284,000.

</MultipleChoice>

---

## Intercompany Bonds {/* #intercompany-bonds */}

When one affiliate buys the bonds of another from outside investors, the debt is effectively **retired** from the group's point of view: the group now owes the money to itself. The difference between the bonds' carrying amount and the price paid is a **constructive gain or loss** on retirement, reported in consolidated income even though neither company recorded it.

Grizzly Inc. (parent) has \$200,000 of bonds outstanding with a carrying amount of \$196,000. Its subsidiary, Kodiak Partners, buys these bonds on the open market for \$193,000. The constructive gain is \$196,000 - \$193,000 = \$3,000:

```journal
Dr. Bonds payable (Grizzly)[l]         200,000
    Cr. Discount on bonds (Grizzly)[cl]          4,000
    Cr. Investment in bonds (Kodiak)[a]        193,000
    Cr. Gain on constructive retirement[g]       3,000
```

<MultipleChoice>

Polar Co., an 80%-owned subsidiary of Bear Co., has \$1,000,000 face amount of bonds outstanding. On December 31, Year 2, when the bonds' carrying amount was \$980,000, Bear bought \$400,000 face amount of them from outside investors for \$410,000. What amount should be reported in the Year 2 consolidated income statement for the constructive retirement of the bonds?

- \$10,000 loss
  > This compares the price with the face amount. The bonds are carried at a discount, so the carrying amount of the bonds retired is only \$392,000 (40% of \$980,000).
- \$18,000 gain
  > This gets the direction backward. The group paid \$410,000 to retire debt it carried at \$392,000, which is a loss.
- [o] \$18,000 loss
  > Bear paid \$410,000 for bonds the group carried at \$392,000 (40% of \$980,000), so the group retired them at an \$18,000 loss.
- \$30,000 loss
  > This deducts the whole \$20,000 discount from the \$400,000 face amount bought. Only 40% of the discount, \$8,000, relates to the bonds Bear acquired.

From the group's point of view, Bear's purchase retires 40% of Polar's bonds: the group now owes that money to itself. The carrying amount retired is 40% × \$980,000 = \$392,000, and the price was \$410,000, so consolidated income for Year 2 includes an \$18,000 loss that neither company recorded. The other \$600,000 of face amount is still owed to outsiders and stays in consolidated debt.

</MultipleChoice>

---

## Noncontrolling Interest in Net Income {/* #noncontrolling-interest-in-net-income */}

Consolidated net income belongs to two groups of owners, so the income statement divides it. The **NCI's share** is the NCI percentage times the subsidiary's net income, after adjusting that income for amortization or depreciation of the acquisition-date fair value adjustments and for unrealized profits on **upstream** sales.

Continue the Bear Co. and Polar Co. acquisition from the [Business Combinations](./business-combinations.md) chapter: Bear owns 80%, and Polar's equipment was stepped up by \$100,000 at acquisition. Assume the equipment has a remaining life of 10 years, Polar reports net income of \$100,000 for the year, and the \$6,000 of upstream unrealized profit computed above is still in Bear's inventory:

| Item | Amount |
|---|--:|
| Polar's reported net income | \$100,000 |
| Less: depreciation of the equipment step-up (\$100,000 ÷ 10) | (10,000) |
| Less: unrealized profit on upstream sale | (6,000) |
| Polar's adjusted net income | \$84,000 |
| **NCI share (20%)** | **\$16,800** |

If consolidated net income is \$500,000, the consolidated income statement ends:

| Line Item | Amount |
|---|--:|
| **Consolidated net income** | **\$500,000** |
| Less: Net income attributable to the noncontrolling interest | (16,800) |
| **Net income attributable to Bear Co.** | **\$483,200** |

The NCI balance in equity grows by the NCI's share of income and shrinks by dividends paid to the noncontrolling shareholders. Starting from \$160,000 at acquisition, it would be \$176,800 at year-end if Polar paid no dividends. Losses are attributed the same way, even if they drive the NCI balance below zero.

If Bear later buys or sells some Polar shares but keeps control, the change is a transaction between owners, not a sale of a business. No gain or loss is recognized: the NCI balance is adjusted for the change in ownership, and any difference between the price and that adjustment goes to Bear's additional paid-in capital. Losing control is different: the subsidiary is deconsolidated and a gain or loss is recognized, as the BAR chapter on [consolidated financial statements](../../bar/technical-accounting-combinations-and-reporting/consolidated-financial-statements.md#control-is-lost-deconsolidation) shows.

<MultipleChoice>

Bear Co. acquired 80% of Polar Co. several years ago. At the acquisition date, Polar's building was written up by \$120,000 to fair value; it had a remaining life of 10 years. For Year 2, Polar reports net income of \$200,000 and pays dividends of \$50,000. At December 31, Year 2, Bear's inventory includes \$10,000 of unrealized profit on goods bought from Polar, and Polar's inventory includes \$15,000 of unrealized profit on goods bought from Bear. Neither company held intercompany goods at the start of the year. What amount should be reported as net income attributable to the noncontrolling interest for Year 2?

- \$32,600
  > This also deducts the \$15,000 of profit on Bear's downstream sales. Bear recorded that profit, so its elimination falls entirely on Bear's share of income.
- [o] \$35,600
  > 20% of Polar's net income after the \$12,000 of depreciation on the building write-up and the \$10,000 of unrealized upstream profit (20% × \$178,000).
- \$37,600
  > This adjusts for the write-up but not for the \$10,000 of profit on Polar's upstream sales, which Polar recorded and which is shared with the noncontrolling interest.
- \$40,000
  > This is 20% of Polar's reported net income. The noncontrolling interest's share is based on Polar's income adjusted for the acquisition-date write-ups and for unrealized upstream profit.

| Item | Amount |
|---|---:|
| Polar's reported net income | \$200,000 |
| Depreciation of the building write-up (\$120,000 ÷ 10) | (12,000) |
| Unrealized profit on upstream sales | (10,000) |
| Polar's adjusted net income | \$178,000 |
| Noncontrolling interest's share (20%) | \$35,600 |

The downstream profit was recorded by Bear and does not affect the noncontrolling interest. Dividends reduce the noncontrolling interest's balance in equity, not its share of net income.

</MultipleChoice>

<MultipleChoice>

Bear Co. owns 80% of the voting stock of Polar Co. The noncontrolling interest in Polar was \$300,000 at January 1, Year 2. For Year 2, Polar reported net income of \$150,000 and paid dividends of \$40,000, and depreciation of the acquisition-date fair value adjustments was \$20,000. There were no intercompany sales, and Bear's own net income was \$500,000. What amount should Bear report as the noncontrolling interest in its December 31, Year 2, consolidated balance sheet?

- \$286,000
  > This subtracts all \$40,000 of Polar's dividends. Only the 20% paid to the noncontrolling shareholders, \$8,000, reduces their balance; the rest went to Bear and is eliminated.
- [o] \$318,000
  > The opening \$300,000, plus 20% of Polar's \$130,000 of adjusted net income, less the \$8,000 of dividends paid to the noncontrolling shareholders.
- \$322,000
  > This gives the noncontrolling interest 20% of Polar's reported net income. Its share is based on income after the \$20,000 of depreciation on the fair value adjustments.
- \$326,000
  > This adds the noncontrolling interest's share of income but does not subtract the \$8,000 of dividends paid to the noncontrolling shareholders.

The noncontrolling interest's balance grows by its share of the subsidiary's adjusted income and shrinks by the dividends paid to the noncontrolling shareholders. Polar's adjusted net income is \$150,000 - \$20,000 = \$130,000, so the noncontrolling interest's share is \$26,000, and its dividends are 20% × \$40,000 = \$8,000. The balance at December 31, Year 2, is \$300,000 + \$26,000 - \$8,000 = \$318,000. Bear's own income does not affect it.

</MultipleChoice>

---

## Presenting the Consolidated Statements {/* #presenting-the-consolidated-statements */}

**Balance sheet.** Combine the parent's and subsidiary's assets and liabilities, then eliminate the subsidiary's stockholders' equity and the parent's investment account, add the remaining acquisition-date fair value adjustments, and report goodwill as an asset. The NCI is presented **within equity**, separately from the parent's equity. It is not a liability.

**Income statement.** Include 100% of the parent's revenues and expenses for the full year and 100% of the subsidiary's revenues and expenses for the **post-acquisition period only**. Eliminate intercompany revenues and expenses, then divide consolidated net income between the NCI and the parent, as shown above.

**Comprehensive income.** The other comprehensive income (OCI) items of the parent and subsidiary are combined, and comprehensive income is divided between the parent and the NCI in the same way.

**Statement of changes in equity.** Show the parent's equity accounts (common stock, additional paid-in capital, retained earnings, and accumulated other comprehensive income) and, in a separate column, the NCI balance and its changes.

**Statement of cash flows.** Cash paid for an acquisition is an **investing** outflow, reported net of the subsidiary's cash acquired. Only the subsidiary's post-acquisition cash flows are included, and intercompany cash flows are eliminated. If Bear Co. pays \$640,000 cash for 80% of Polar Co. and Polar holds \$40,000 of cash at acquisition, Bear reports an investing outflow of \$600,000 (\$640,000 - \$40,000). Dividends the subsidiary pays to noncontrolling shareholders leave the group, so they are a **financing** outflow; dividends paid to the parent are eliminated.

<MultipleChoice>

On July 1, Year 1, Bear Co. acquired 80% of the voting stock of Polar Co. For Year 1, Bear reported revenue of \$1,000,000. Polar reported revenue of \$600,000, earned evenly over the year, which includes \$50,000 of sales to Bear made after July 1. What amount should be reported as revenue in the consolidated income statement for Year 1?

- \$1,190,000
  > This includes only 80% of Polar's revenue after the acquisition. Consolidation includes 100% of the subsidiary's revenues and expenses; the noncontrolling interest's share is separated only at net income.
- [o] \$1,250,000
  > Bear's \$1,000,000, plus Polar's \$300,000 of revenue for July through December, less the \$50,000 of sales within the group.
- \$1,300,000
  > This does not eliminate Polar's \$50,000 of sales to Bear. Sales within the group are eliminated in full.
- \$1,550,000
  > This includes Polar's revenue for the whole year. Revenue Polar earned before July 1 belongs to the period before Bear controlled it.

The consolidated income statement includes the parent's revenues for the full year and the subsidiary's only for the period after the acquisition, and it eliminates sales between them. Polar's revenue after July 1 is \$600,000 × 6/12 = \$300,000, so consolidated revenue is \$1,000,000 + \$300,000 - \$50,000 = \$1,250,000.

</MultipleChoice>

<MultipleChoice>

On July 1, Year 1, Bear Co. paid \$900,000 in cash for 70% of the voting stock of Polar Co., whose balance sheet on that date included \$60,000 of cash. Bear also paid \$20,000 of legal fees for the acquisition, which it expensed. The fair value of the noncontrolling interest was \$360,000. What amount should Bear report as an investing cash outflow for the acquisition in its Year 1 consolidated statement of cash flows?

- [o] \$840,000
  > The \$900,000 paid, less the \$60,000 of Polar's cash that came into the group with the acquisition.
- \$858,000
  > This deducts only 70% of Polar's cash. The consolidated balance sheet includes all of Polar's cash, so all \$60,000 is netted against the price.
- \$900,000
  > This reports the gross price. Cash paid for an acquisition is reported net of the subsidiary's cash acquired, because that cash becomes part of the group's.
- \$920,000
  > This adds the legal fees. Acquisition-related costs are expensed, so the cash paid for them is an operating outflow, not part of the investing outflow.

The group spent \$900,000 of cash but gained Polar's \$60,000, so the net investing outflow for the acquisition is \$840,000. The \$20,000 of legal fees is an expense, and its payment is an operating cash outflow. The noncontrolling interest's fair value affects goodwill and equity but involves no cash.

</MultipleChoice>

---

## Pushdown Accounting {/* #pushdown-accounting */}

Normally the acquirer's new basis in the subsidiary's assets exists only in the consolidation worksheet. **Pushdown accounting** is an optional election that lets the acquired company reflect that new basis in its **own standalone financial statements**. The subsidiary may elect it each time an acquirer obtains control, in the period of the change in control or later (a later election is a change in accounting principle). Once made, the election is irrevocable.

Under pushdown accounting, the subsidiary restates its assets and liabilities to the amounts the acquirer recognized (generally fair value) and records the goodwill on its own books, with the offset to **additional paid-in capital**. A bargain purchase gain is also recorded in APIC, not in earnings. Pushdown accounting does not change the consolidated statements at all; it affects only the subsidiary's separate statements.
