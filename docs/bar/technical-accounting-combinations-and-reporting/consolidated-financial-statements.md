---
uid: bar-consolidated-financial-statements
---

# Consolidated Financial Statements

Consolidated statements present a parent and the entities it controls as if they were one company. FAR covers the mechanics of combining and eliminating (see the FAR [Consolidated Financial Statements](../../far/special-topics-and-transactions/consolidated-financial-statements.md) chapter). BAR asks the question that comes before them: **when** must an entity consolidate another, under the voting interest model or the variable interest entity model? The 2027 BAR blueprint (Area II, Group G) asks you to recall the basic consolidation terms (controlling interest, noncontrolling interest, primary beneficiary, and variable interest entity). This chapter covers ASC 810: the two routes to control, the noncontrolling interest, and how changes in the parent's ownership are accounted for, and it ends with a short note on foreign subsidiaries. The same blueprint group also tests the functional currency and foreign currency translation adjustments, which have their own chapter, [Foreign Currency Translation and Remeasurement](./foreign-currency-translation.md).

---

## Two Ways to Have Control {/* #two-ways-to-have-control */}

ASC 810 requires a reporting entity to consolidate any entity in which it has a **controlling financial interest**. There are two routes to that conclusion. Most companies are controlled through votes, so the **voting interest model** asks who holds a majority of the voting shares. Some entities are designed so that votes do not tell you who is really in charge or who bears the risks, and for them the **variable interest entity (VIE) model** looks past the votes to power and economic exposure. The VIE analysis comes first: if the other entity is a VIE, the voting interest model does not apply to it.

```mermaid
graph TD
    A["Does the entity have a<br/>variable interest in<br/>another entity?"] -->|Yes| B{"Is the other entity<br/>a VIE?"}
    A -->|No| C["Apply voting<br/>interest model"]
    B -->|Yes| D["Apply VIE model"]
    B -->|No| C
    C --> E{"Does the entity own<br/>more than 50% of the<br/>voting shares?"}
    E -->|Yes| F["Consolidate"]
    E -->|No| G["Do not consolidate<br/>use equity method<br/>or fair value"]
    D --> H{"Is the entity the<br/>primary beneficiary?"}
    H -->|Yes| F
    H -->|No| G
    style F fill:#d9ead3,stroke:#333
    style G fill:#f4cccc,stroke:#333
```

A few terms recur throughout. The **parent** holds a controlling financial interest in a **subsidiary**. The **noncontrolling interest (NCI)** is the part of a subsidiary's equity not owned by the parent. **Elimination entries** remove intercompany balances and transactions so the consolidated statements show only dealings with outsiders.

---

## The Voting Interest Model {/* #the-voting-interest-model */}

Under the voting interest model, a parent consolidates an entity in which it owns **more than 50%** of the outstanding voting shares. Exactly 50% is not enough; a 50-50 joint venture is usually accounted for by the equity method. Below the consolidation threshold, the usual guide is that 20% to 50% gives significant influence (equity method) and less than 20% does not (fair value), although the facts can rebut either presumption. Even a majority owner does not consolidate if control does not actually rest with it, for example when the subsidiary is in legal reorganization or bankruptcy.

Consolidating means four things:

1. **Combine** 100% of the subsidiary's assets, liabilities, revenues, and expenses with the parent's, even if the parent owns less than 100%.
2. **Eliminate** 100% of intercompany balances and transactions, whatever the ownership percentage.
3. **Present the NCI** as a separate component of equity.
4. **Attribute** consolidated net income and comprehensive income between the parent and the NCI.

<MultipleChoice>

Bear Co. owns 60% of the voting shares of Polar Co. and controls it. For Year 2, Bear reports revenue of \$2,400,000, including \$300,000 of sales to Polar, and Polar reports revenue of \$1,000,000, including \$100,000 of sales to Bear. Each company resold to outside customers, before December 31, Year 2, all of the goods it bought from the other. Net income attributable to the noncontrolling interest is \$48,000. What amount should Bear report as revenue in its Year 2 consolidated income statement?

- [o] \$3,000,000
  > Combined revenue of \$3,400,000 less all \$400,000 of intercompany sales, in both directions, regardless of the 60% ownership.
- \$3,100,000
  > This eliminates only Bear's \$300,000 of sales to Polar. Upstream sales from the subsidiary to the parent are intercompany too, and they are eliminated in full.
- \$3,160,000
  > This eliminates only 60% of the intercompany sales (\$240,000). Intercompany transactions are eliminated in full, whatever the parent's ownership percentage.
- \$3,400,000
  > This combines the two companies' revenue without eliminating the intercompany sales. Consolidated revenue includes only sales to outsiders.

Consolidation combines 100% of the subsidiary's revenues and expenses with the parent's and eliminates 100% of intercompany transactions, even when the parent owns less than 100%. Revenue is \$2,400,000 + \$1,000,000 - \$300,000 - \$100,000 = \$3,000,000. The noncontrolling interest affects only how net income is attributed, not the revenue line, and because all the goods were resold to outsiders, there is no unrealized intercompany profit to defer.

</MultipleChoice>

---

## The Variable Interest Entity Model {/* #the-variable-interest-entity-model */}

### Variable Interests and VIEs {/* #variable-interests-and-vies */}

A **variable interest** is a contractual, ownership, or other financial interest whose value changes as the entity's net assets change in value. Equity investments, loans and subordinated debt, guarantees of the entity's debt, residual value guarantees, and some fee arrangements can all be variable interests.

An entity is a **VIE** if any of the following is true:

| Condition | What it means |
| --- | --- |
| **Insufficient equity at risk** | The equity at risk is not enough to finance the entity's activities without additional subordinated financial support |
| **Equity holders lack power** | The equity holders as a group cannot direct the activities that most significantly affect the entity's economic performance |
| **Equity holders lack economics** | The equity holders as a group do not absorb the entity's expected losses or receive its expected residual returns |
| **Nonsubstantive voting rights** | Some investors' voting rights are out of proportion to their economic interests, and substantially all of the entity's activities involve or are conducted on behalf of an investor with disproportionately few votes |

### The Primary Beneficiary {/* #the-primary-beneficiary */}

A VIE is consolidated by its **primary beneficiary**, the party that has **both**:

1. **Power**: the power to direct the activities that most significantly affect the VIE's economic performance, and
2. **Economics**: the obligation to absorb losses of, or the right to receive benefits from, the VIE that could potentially be significant to it.

```mermaid
graph LR
    P["Power to direct the<br/>most significant activities"] --- PB["Primary<br/>beneficiary"]
    E["Exposure to significant<br/>losses or benefits"] --- PB
    PB --> C["Consolidates<br/>the VIE"]
    style PB fill:#cfe2f3,stroke:#333
    style C fill:#d9ead3,stroke:#333
```

Only one party can be the primary beneficiary. Ownership percentages do not decide it, and a small equity holder can be required to consolidate.

The primary beneficiary consolidates all of the VIE's assets and liabilities, not a percentage of them, and presents the other parties' equity in the VIE as a noncontrolling interest. A party that holds a variable interest but is not the primary beneficiary does not consolidate; it discloses the nature of its involvement with the VIE and its maximum exposure to loss.

When the primary beneficiary first consolidates a VIE that is a business, it applies the acquisition method described in [Business Combinations](./business-combinations.md). If the VIE is not a business, the primary beneficiary still measures the VIE's identifiable assets and liabilities and the NCI at fair value, but it recognizes **no goodwill**: any difference is a gain or loss.

Private companies may elect not to apply the VIE guidance to a legal entity when both it and the private company are under common control and certain other conditions are met. Not-for-profit entities and employee benefit plans are outside the VIE guidance altogether.

### Example: Bear Co. and Kodiak Receivables {/* #example-bear-co-and-kodiak-receivables */}

Kodiak Receivables LLC was formed to buy and collect a portfolio of receivables. Its equity is only 5% of its total assets, and the rest is borrowed. Bear Co. owns 30% of the equity, guarantees 80% of Kodiak's debt, and decides which receivables Kodiak buys and how they are collected.

| Question | Answer |
| --- | --- |
| Is there sufficient equity at risk? | No. Equity of 5% of assets needs the guarantee to support it |
| Is Kodiak a VIE? | Yes |
| Does Bear Co. have the power to direct the most significant activities? | Yes. It controls purchasing and collections |
| Is Bear Co. exposed to potentially significant losses? | Yes. It guarantees 80% of the debt |
| Is Bear Co. the primary beneficiary? | Yes |

Bear Co. consolidates Kodiak even though it owns only 30% of the equity. On the exam, a VIE fact pattern usually features thin equity plus one party that supplies guarantees or management. Find the party that has both power and exposure.

:::note[2027 update: acquiring a VIE]

Under ASU 2025-03 (eligible for testing starting January 1, 2027), when a VIE that is a business is acquired mainly by exchanging equity interests, the primary beneficiary is no longer automatically the accounting acquirer. The parties weigh the general factors for identifying the acquirer, so some of these deals become reverse acquisitions. See [Business Combinations](./business-combinations.md).

:::

<MultipleChoice>

Cub Leasing LLC buys equipment and leases it to customers. Its equity at risk is only 4% of its total assets, too little to finance its activities without additional subordinated financial support, so Cub is a variable interest entity. Polar Co. owns 25% of Cub's equity, has made a subordinated loan to Cub equal to 40% of Cub's total assets, and, under a management agreement, decides which equipment Cub buys and to whom it leases it. An unrelated investor owns the other 75% of the equity and has no say over those decisions. How should Polar account for its interest in Cub?

- [o] Consolidate Cub as its primary beneficiary
  > Polar has the power to direct the activities that most affect Cub's performance (buying and leasing equipment) and is exposed to potentially significant losses through its equity and its subordinated loan. Having both makes it the primary beneficiary.
- Apply the equity method to its 25% interest
  > This applies the voting interest model, under which 25% would usually mean significant influence. For a VIE, the VIE model applies instead, and ownership percentages do not decide who consolidates.
- Disclose its involvement with Cub but not consolidate
  > Disclosure without consolidation is for a party that holds a variable interest but is not the primary beneficiary. Polar has both the power and the economic exposure, so it consolidates.
- Consolidate 25% of Cub's assets and liabilities
  > Consolidation is never proportionate. The primary beneficiary consolidates all of Cub's assets and liabilities and presents the other investor's 75% as a noncontrolling interest.

Because Cub's equity at risk is insufficient, Cub is a VIE, and the VIE model applies rather than the voting interest model. The primary beneficiary is the one party with both the power to direct the activities that most significantly affect the VIE's economic performance and the obligation to absorb losses, or the right to receive benefits, that could be significant to it. Polar directs Cub's purchasing and leasing and is exposed to potentially significant losses through its equity and its subordinated loan, while the 75% investor has no power. Polar therefore consolidates 100% of Cub and reports the other investor's 75% as a noncontrolling interest, even though Polar owns only a quarter of the equity.

</MultipleChoice>

---

## Noncontrolling Interest {/* #noncontrolling-interest */}

When a subsidiary is not wholly owned, the outside shareholders' stake is presented as follows:

| Statement | NCI presentation |
| --- | --- |
| **Balance sheet** | A separate line in equity, apart from the parent's equity (not a liability and not mezzanine) |
| **Income statement** | Consolidated net income, then the amounts attributable to the NCI and to the parent, shown on the face |
| **Statement of comprehensive income** | Comprehensive income attributable to the NCI and to the parent |

Losses are attributed to the NCI even if that drives the NCI balance below zero.

### Example: Attributing Net Income {/* #example-attributing-net-income */}

Bear Co. owns 80% of Sloth Security. This year, Bear Co.'s own operations earn \$500,000 and Sloth earns \$200,000, with no intercompany items. The NCI's share is 20% × \$200,000 = \$40,000.

| | Amount |
| --- | --: |
| Consolidated net income | \$700,000 |
| Less: net income attributable to the NCI | (\$40,000) |
| **Net income attributable to Bear Co.** | **\$660,000** |

<MultipleChoice>

Bear Co. owns 80% of Sloth Security. At January 1, Year 2, the noncontrolling interest in Sloth is carried at \$30,000 in Bear's consolidated balance sheet. For Year 2, Bear's own operations earn \$400,000, and Sloth reports a net loss of \$250,000. There are no intercompany transactions, and Sloth paid no dividends. What amount should Bear report as net income attributable to Bear Co. for Year 2?

- \$150,000
  > This is consolidated net income. The NCI's 20% share of Sloth's loss is attributed to it, so net income attributable to Bear is higher than the consolidated total.
- \$180,000
  > This stops attributing losses to the NCI once its \$30,000 balance reaches zero and charges the other \$20,000 to Bear. Losses are attributed to the NCI even when that drives its balance below zero.
- [o] \$200,000
  > Consolidated net income of \$150,000 plus the NCI's \$50,000 share of Sloth's loss, which is attributed to the NCI.
- \$350,000
  > This charges Bear with only 20% of Sloth's loss. Bear's 80% share (\$200,000) reduces its income, and the NCI bears the other 20%.

Consolidated net income is \$400,000 - \$250,000 = \$150,000. The NCI's share is 20% × \$250,000 = a \$50,000 loss, so net income attributable to Bear is \$150,000 + \$50,000 = \$200,000, which equals Bear's \$400,000 less its 80% share of the loss. The NCI's balance falls to \$30,000 - \$50,000, a \$20,000 deficit reported in equity, because losses are attributed to the NCI even when that makes its balance negative.

</MultipleChoice>

---

## Changes in the Parent's Ownership Interest {/* #changes-in-the-parents-ownership-interest */}

Once a parent controls a subsidiary, it may buy more shares from the noncontrolling owners or sell some of its own. The accounting turns on one question: does the parent still have control afterward?

### Control Is Kept: An Equity Transaction {/* #control-is-kept-an-equity-transaction */}

If the parent keeps control, the purchase or sale is a transaction between the owners of the consolidated group, not a sale of a business. The parent adjusts the NCI's carrying amount for the change in ownership and records any difference between the price and that adjustment in **additional paid-in capital**. There is **no gain or loss**, and goodwill and the subsidiary's net assets do not change.

For example, Bear Co. owns 80% of Sloth Security. In the consolidated statements, Sloth's net assets (including goodwill) are \$1,000,000, and the NCI's carrying amount is \$200,000. Bear Co. sells 10% of Sloth to outside investors for \$130,000, keeping 70% and control. The NCI grows by 10% × \$1,000,000 = \$100,000, and the \$30,000 excess of the price over that amount goes to APIC:

```journal
Dr. Cash[a] 130,000
Cr. Noncontrolling Interest[e] 100,000
Cr. Additional Paid-In Capital[e] 30,000
```

A purchase of shares from the NCI works the same way in reverse: debit the NCI for the carrying amount of the shares bought, and the difference from the price paid goes to APIC.

<MultipleChoice>

Polar Co. owns 70% of Kodiak Corp. On March 1, Year 3, Kodiak's net assets, including goodwill, are carried at \$1,500,000 in Polar's consolidated statements, and the noncontrolling interest is carried at \$450,000. On that date, Polar buys half of the noncontrolling shares, 15% of Kodiak, from the outside owners for \$270,000 in cash, raising its stake to 85%. An appraisal values Kodiak as a whole at \$1,900,000. How should Polar report the purchase in its consolidated statements?

- A \$45,000 loss in consolidated net income
  > A purchase of shares from the NCI while the parent keeps control is a transaction between owners, so it produces no gain or loss in net income.
- [o] A \$45,000 decrease in additional paid-in capital
  > The NCI falls by the carrying amount of the shares bought (\$225,000), and the \$45,000 Polar paid above that amount reduces additional paid-in capital.
- A \$45,000 increase in consolidated goodwill
  > Goodwill is measured once, when control is obtained. Buying more shares after that is an equity transaction and does not change goodwill or the subsidiary's net assets.
- A \$15,000 increase in additional paid-in capital
  > This measures the shares bought at 15% of the \$1,900,000 appraisal (\$285,000). The NCI is reduced by its carrying amount, not by fair value, so Polar paid \$45,000 more than the amount removed.

Because Polar controls Kodiak before and after the purchase, the purchase is an equity transaction. Polar reduces the NCI by the carrying amount of the shares it bought, half of \$450,000 (equivalently, 15% × \$1,500,000), or \$225,000, and records the \$45,000 difference from the \$270,000 price in additional paid-in capital. The appraisal is not used.

```journal
Mar 1, Year 3
Dr. Noncontrolling Interest[e] 225,000
Dr. Additional Paid-In Capital[e] 45,000
Cr. Cash[a] 270,000
```

</MultipleChoice>

### Control Is Lost: Deconsolidation {/* #control-is-lost-deconsolidation */}

If the parent loses control, it **deconsolidates** the subsidiary: it removes the subsidiary's assets, liabilities (including goodwill), and NCI from the consolidated balance sheet and recognizes a **gain or loss in net income**:

$$
\text{Gain or loss} = (\text{FV of consideration received} + \text{FV of any retained investment} + \text{Carrying amount of NCI}) - \text{Carrying amount of subsidiary's net assets}
$$

The retained investment is remeasured to fair value, which becomes its starting carrying amount (for example, under the equity method). Amounts in AOCI that relate to the subsidiary, such as the cumulative translation adjustment of a foreign subsidiary (see [Releasing the Cumulative Translation Adjustment](./foreign-currency-translation.md#releasing-the-cumulative-translation-adjustment)), are reclassified into the gain or loss.

Return to the original facts: Bear Co. owns 80% of Sloth Security, with net assets of \$1,000,000 and an NCI of \$200,000. Bear Co. sells 60% of Sloth for \$900,000 in cash and keeps 20%, which gives it significant influence. The retained 20% has a fair value of \$300,000. The gain is (\$900,000 + \$300,000 + \$200,000) - \$1,000,000 = \$400,000:

```journal
Dr. Cash[a] 900,000
Dr. Investment in Sloth Security[a] 300,000
Dr. Noncontrolling Interest[e] 200,000
Cr. Net Assets of Sloth Security[a] 1,000,000
Cr. Gain on Deconsolidation[g] 400,000
```

The gain has two parts: \$300,000 on the shares sold (\$900,000 - 60% × \$1,000,000) and \$100,000 from remeasuring the retained 20% (\$300,000 - 20% × \$1,000,000). The contrast with the first example is the exam point: selling shares while keeping control never produces a gain or loss in net income, but losing control is treated as a sale, with the gain or loss in net income.

<MultipleChoice>

Polar Co. owns 75% of Kodiak Corp. On July 1, Year 3, Kodiak's net assets, including goodwill, are carried at \$2,000,000 in Polar's consolidated statements, and the noncontrolling interest is carried at \$500,000. On that date, Polar sells 45% of Kodiak's shares to outside investors for \$1,170,000 in cash. It keeps 30%, which gives it significant influence but not control, and the retained 30% has a fair value of \$780,000. Kodiak has no accumulated other comprehensive income. What amount of gain should Polar report in its Year 3 net income on the transaction?

- \$0
  > This treats the sale as a transaction between owners, recorded in additional paid-in capital. That treatment applies only when the parent keeps control, and Polar's remaining 30% gives it significant influence, not control.
- \$180,000
  > This is only the gain from remeasuring the retained 30% to fair value (\$780,000 - 30% × \$2,000,000). It leaves out the gain on the shares sold.
- \$270,000
  > This is only the gain on the shares sold (\$1,170,000 - 45% × \$2,000,000). On a loss of control, the retained investment is remeasured to fair value, and that gain is part of the result too.
- [o] \$450,000
  > The cash received, the fair value of the retained 30%, and the carrying amount of the NCI total \$2,450,000, which exceeds Kodiak's \$2,000,000 carrying amount by \$450,000.

Selling 45% takes Polar from 75% to 30%, so it loses control and deconsolidates Kodiak. The gain is (\$1,170,000 + \$780,000 + \$500,000) - \$2,000,000 = \$450,000, reported in net income: \$270,000 on the shares sold and \$180,000 from remeasuring the retained interest. The \$780,000 fair value becomes the starting carrying amount of Polar's equity method investment.

```journal
Jul 1, Year 3
Dr. Cash[a] 1,170,000
Dr. Investment in Kodiak Corp.[a] 780,000
Dr. Noncontrolling Interest[e] 500,000
Cr. Net Assets of Kodiak Corp.[a] 2,000,000
Cr. Gain on Deconsolidation[g] 450,000
```

</MultipleChoice>

---

## Foreign Subsidiaries {/* #foreign-subsidiaries */}

A foreign subsidiary's statements must be expressed in the parent's reporting currency before they can be consolidated. How depends on the subsidiary's **functional currency**, the currency of the primary economic environment in which it operates: if that is its local currency, the statements are **translated** at current rates and the translation adjustment goes to other comprehensive income, while if it is the parent's currency, or the economy is highly inflationary, they are **remeasured** and the gain or loss goes to net income. Translation comes before the intercompany eliminations, and the noncontrolling interest shares in the translation adjustment. [Foreign Currency Translation and Remeasurement](./foreign-currency-translation.md) covers the functional currency indicators, both methods, the presentation of the adjustment in comprehensive income, and its release into net income on a sale.

---

## Summary {/* #summary */}

| Topic | Key rule |
| --- | --- |
| Voting interest model | Consolidate with more than 50% of the voting shares, unless control does not rest with the majority owner |
| VIE model | Evaluated first; the primary beneficiary (power plus significant economic exposure) consolidates |
| Noncontrolling interest | Separate component of equity; income and losses attributed even if NCI goes negative |
| Ownership change, control kept | Equity transaction: adjust the NCI, difference to APIC, no gain or loss |
| Loss of control | Deconsolidate; gain or loss in net income; any retained investment remeasured to fair value |
| Foreign subsidiaries | Translated (adjustment to OCI) or remeasured (gain or loss to net income) into the reporting currency before the eliminations; see [Foreign Currency Translation and Remeasurement](./foreign-currency-translation.md) |
