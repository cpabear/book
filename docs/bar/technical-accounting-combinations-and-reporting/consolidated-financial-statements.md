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
