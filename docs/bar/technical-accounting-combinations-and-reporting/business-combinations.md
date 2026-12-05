---
uid: bar-business-combinations
---

# Business Combinations

When one company buys another, the buyer's balance sheet suddenly has to show assets and liabilities it never recorded before, plus whatever premium it paid for the business as a whole. **ASC 805** governs how that happens: every business combination uses the **acquisition method**, under which the acquirer records what it bought at fair value on the date it obtains control. The 2027 BAR blueprint (Area II, Group F) asks you to recall the key concepts (business versus asset acquisition, contingent consideration, measurement period adjustments), calculate the consideration transferred, and prepare the acquisition entry when the deal produces goodwill, a bargain purchase gain, or a noncontrolling interest. This chapter follows a deal from the threshold question (is it a business at all?) through the acquisition-date entry and the adjustments that come after.

---

## The Acquisition Method {/* #the-acquisition-method */}

The acquisition method has four steps:

1. **Identify the acquirer**, the entity that obtains control.
2. **Determine the acquisition date**, the date control passes.
3. **Recognize and measure** the identifiable assets acquired, the liabilities assumed, and any noncontrolling interest, generally at fair value.
4. **Recognize goodwill** or, rarely, a **bargain purchase gain**.

Three principles run through all four steps. First, the acquisition method is the only method; pooling of interests is prohibited. Second, everything is measured at the acquisition date, so later changes in value are post-acquisition events. Third, the acquirer's own costs of doing the deal (legal, advisory, valuation, and due diligence fees) are **expensed as incurred**. They are not part of the price paid for the business.

---

## Business or Asset Acquisition? {/* #business-or-asset-acquisition */}

ASC 805 applies only when the acquired set of assets and activities is a **business**. If it is not, the transaction is an **asset acquisition**, and the accounting changes in important ways.

The analysis starts with a required **screen test**. If **substantially all** of the fair value of the gross assets acquired is concentrated in a **single identifiable asset or a group of similar identifiable assets** (one building, or a portfolio of similar leases), the set is not a business. If the screen is not met, the set is a business only if it includes, at a minimum, an **input and a substantive process** that together significantly contribute to the ability to create outputs.

```mermaid
graph TD
    A["Apply the<br/>screen test"] -->|"Substantially all FV<br/>in one asset or group"| B["Asset acquisition<br/>not ASC 805"]
    A -->|"FV not<br/>concentrated"| C["Evaluate whether a<br/>business was acquired"]
    C -->|"Input and substantive<br/>process"| D["Business combination<br/>ASC 805"]
    C -->|"No substantive<br/>process"| B
    style B fill:#f4cccc,stroke:#333
    style D fill:#d9ead3,stroke:#333
```

| Feature | Business combination (ASC 805) | Asset acquisition |
| --- | --- | --- |
| Excess of cost over fair value of identifiable net assets | Goodwill | No goodwill; total cost is allocated to the assets based on relative fair values |
| Price below fair value | Bargain purchase gain in earnings | No gain; total cost is allocated based on relative fair values |
| Transaction costs | Expensed | Capitalized as part of the cost of the assets |
| Contingent consideration | Recognized at fair value at the acquisition date | Not measured at fair value at acquisition; generally recognized when payment is probable and reasonably estimable |
| In-process R&D | Capitalized at fair value | Expensed unless it has an alternative future use |

---

## Identifying the Acquirer and the Acquisition Date {/* #identifying-the-acquirer-and-the-acquisition-date */}

The **acquirer** is the entity that obtains control. When the deal is paid for in cash or other assets, or by taking on liabilities, the entity that pays is usually the acquirer. When the deal is done mainly by exchanging shares, the acquirer is usually the entity that issues them, but not always. The acquirer weighs factors such as which group of former owners holds the larger share of the combined entity's voting rights, which group controls the board and senior management, which entity is significantly larger, and which entity paid a premium. If the entity that issues shares turns out not to be the acquirer, the deal is a **reverse acquisition**: the legal acquiree is the acquirer for accounting purposes.

**Change for 2027 (ASU 2025-03).** Before ASU 2025-03, when the legal acquiree was a variable interest entity (VIE), its primary beneficiary was always treated as the acquirer. Under ASU 2025-03, when the deal is done mainly by exchanging equity interests and the legal acquiree is a VIE that meets the definition of a business, the entity applies the same acquirer factors described above. More of these deals will therefore be accounted for as reverse acquisitions, just as with entities consolidated under the voting interest model. ASU 2025-03 is effective for annual periods beginning after December 15, 2026, applies prospectively to acquisitions after adoption, and is eligible for testing starting January 1, 2027.

The **acquisition date** is the date the acquirer obtains control, usually the closing date. It is the measurement date for every fair value in the entry.

---

## Recognizing Identifiable Assets and Liabilities {/* #recognizing-identifiable-assets-and-liabilities */}

On the acquisition date, the acquirer recognizes all identifiable assets acquired and liabilities assumed, generally at fair value, even items the acquiree never recorded. A few items, such as income taxes, employee benefits, and leases, follow their own standards instead of fair value. Contract assets and contract liabilities from the acquiree's revenue contracts are one such exception: the acquirer measures them under ASC 606 as if it had originated the contracts itself (ASU 2021-08).

The most common examples of previously unrecorded assets are intangibles. An intangible asset is recognized **separately from goodwill** if it meets either of two criteria:

- **Contractual-legal**: it arises from contractual or other legal rights, such as patents, trademarks, licenses, franchise agreements, customer contracts, and noncompete agreements.
- **Separability**: it can be separated from the business and sold, transferred, or licensed, such as a customer list.

An **assembled workforce** meets neither criterion and is never recognized separately; its value is part of goodwill. Acquired in-process research and development is recognized at fair value as an indefinite-lived intangible until the project is completed or abandoned.

Private companies may elect an accounting alternative under which they do not recognize customer-related intangibles (unless they can be sold or licensed separately) or noncompete agreements apart from goodwill. A private company that makes this election must also adopt the alternative to amortize goodwill.

---

## Measuring the Consideration Transferred {/* #measuring-the-consideration-transferred */}

The **consideration transferred** is the sum of the acquisition-date fair values of what the acquirer gives up:

| Component | Measured at |
| --- | --- |
| Cash | Amount paid |
| Shares issued by the acquirer | Fair value of the shares on the acquisition date |
| Other assets transferred | Fair value on the acquisition date (any difference from carrying amount is a gain or loss) |
| Liabilities incurred to the former owners, such as a note to the sellers | Fair value on the acquisition date |
| Contingent consideration | Fair value on the acquisition date |

Transaction costs are **never** part of the consideration. They are expensed, with one exception: costs to **issue shares** reduce additional paid-in capital, and costs to **issue debt** reduce the carrying amount of the debt.

### Example: Bear Co. Acquires Cub Entertainment {/* #example-bear-co-acquires-cub-entertainment */}

On July 1, Bear Co. acquires 100% of Cub Entertainment. Bear Co. pays \$500,000 in cash, issues 20,000 shares of its \$1 par common stock with a fair value of \$30 per share, and agrees to an earn-out payable if Cub's revenue exceeds a target, with a fair value of \$80,000. Bear Co. also pays its investment bank \$45,000 in advisory fees.

$$
\text{Consideration transferred} = \$500{,}000 + (20{,}000 \times \$30) + \$80{,}000 = \$1{,}180{,}000
$$

The \$45,000 fee is excluded and expensed:

```journal
Jul 1
Dr. Acquisition Expense[x] 45,000
Cr. Cash[a] 45,000
```

<MultipleChoice>

On July 1, Year 1, Polar Inc. acquires all of the shares of Kodiak Corp. Polar pays \$600,000 in cash, issues 30,000 shares of its \$1 par common stock with a fair value of \$25 per share, and transfers land with a carrying amount of \$200,000 and a fair value of \$260,000. Polar also agrees to pay the sellers up to \$150,000 more if Kodiak meets an earnings target; the acquisition-date fair value of that obligation is \$90,000. Polar pays \$70,000 of legal and advisory fees and \$20,000 to register and issue the shares. What amount should Polar report as the consideration transferred?

- \$1,610,000
  > This leaves out the earn-out. Contingent consideration in a business combination is part of the consideration transferred, at its acquisition-date fair value of \$90,000, however uncertain the payment.
- \$1,640,000
  > This includes the land at its \$200,000 carrying amount. Assets transferred are measured at fair value, \$260,000, and Polar recognizes a \$60,000 gain on the land.
- \$1,680,000
  > This measures the shares net of the \$20,000 of issuance costs. Issuance costs reduce additional paid-in capital; they do not change the fair value of the shares given for the business.
- [o] \$1,700,000
  > Cash of \$600,000, shares of \$750,000 (30,000 × \$25), land at its \$260,000 fair value, and the earn-out at its \$90,000 fair value.

The consideration transferred is the acquisition-date fair value of everything Polar gives up: \$600,000 + \$750,000 + \$260,000 + \$90,000 = \$1,700,000. The \$150,000 maximum earn-out is not used, because the fair value already reflects the chance of paying it. The \$70,000 of legal and advisory fees is expensed, and the \$20,000 of registration and issuance costs reduces additional paid-in capital; neither is part of the consideration. Transferring the land also produces a \$60,000 gain in Polar's earnings.

</MultipleChoice>

---

## Goodwill {/* #goodwill */}

**Goodwill** is the residual. It is what the acquirer paid for the business as a whole beyond the identifiable net assets, reflecting expected synergies, the assembled workforce, and other benefits that cannot be recognized separately.

$$
\text{Goodwill} = \text{Consideration transferred} + \text{FV of NCI} + \text{FV of previously held interest} - \text{FV of identifiable net assets}
$$

When the acquirer buys 100% in one transaction, the middle two terms are zero. The NCI term is covered below, and the previously held interest term in the section on business combinations achieved in stages.

Goodwill arises only in a business combination; internally generated goodwill is never recorded. Goodwill is not amortized. Instead, it is tested for impairment at least annually at the reporting unit level. Private companies and not-for-profit entities may elect an alternative that amortizes goodwill over 10 years or less.

Continuing the example, Cub Entertainment's identifiable assets have a fair value of \$1,250,000 and its liabilities \$200,000, so its identifiable net assets are \$1,050,000. With no noncontrolling interest, goodwill is \$1,180,000 - \$1,050,000 = \$130,000. Bear Co.'s shares are recorded at \$20,000 of par value plus \$580,000 of APIC.

```journal
Jul 1
Dr. Identifiable Assets[a] 1,250,000
Dr. Goodwill[a] 130,000
Cr. Liabilities Assumed[l] 200,000
Cr. Cash[a] 500,000
Cr. Common Stock[e] 20,000
Cr. Additional Paid-In Capital[e] 580,000
Cr. Contingent Consideration Liability[l] 80,000
```

---

## Bargain Purchase {/* #bargain-purchase */}

A **bargain purchase** occurs when the fair value of the identifiable net assets exceeds the consideration transferred plus the fair value of any NCI (and of any previously held interest). It can happen in a forced or distressed sale, but it can also signal a mistake in the valuation. So before recognizing a gain, the acquirer must **reassess** whether it has identified every asset and liability and must review the procedures it used to measure them. If an excess remains after that review, it is recognized as a **gain in earnings** on the acquisition date and attributed to the acquirer.

### Example: Bear Co. Acquires Sloth Security {/* #example-bear-co-acquires-sloth-security */}

Bear Co. acquires 100% of Sloth Security from a seller that must sell quickly, paying \$400,000 in cash. After reassessment, Sloth's identifiable assets have a fair value of \$560,000 and its liabilities \$100,000, for identifiable net assets of \$460,000. The bargain purchase gain is \$460,000 - \$400,000 = \$60,000.

```journal
Jul 1
Dr. Identifiable Assets[a] 560,000
Cr. Liabilities Assumed[l] 100,000
Cr. Cash[a] 400,000
Cr. Gain on Bargain Purchase[g] 60,000
```

---

## Noncontrolling Interest {/* #noncontrolling-interest */}

When the acquirer obtains control with **less than 100%** of the shares, the shares held by outsiders are the **noncontrolling interest (NCI)**. The acquirer still records 100% of the acquiree's identifiable assets and liabilities, because it controls all of them, and records the NCI in **equity**, separately from the parent's equity.

U.S. GAAP requires the NCI to be measured at its **acquisition-date fair value**, usually based on the market price of the shares the acquirer did not buy. Goodwill therefore includes the portion attributable to the NCI (often called **full goodwill**). The NCI's fair value per share may be lower than the price the acquirer paid per share, because the acquirer's price can include a premium for control.

### Example: Bear Co. Acquires 80% of Grizzly Inc. {/* #example-bear-co-acquires-80-of-grizzly-inc */}

On January 1, Bear Co. pays \$720,000 in cash for 80% of Grizzly Inc. Grizzly's identifiable assets have a fair value of \$1,100,000 and its liabilities \$250,000, so its identifiable net assets are \$850,000. The fair value of the 20% NCI is \$175,000.

$$
\text{Goodwill} = (\$720{,}000 + \$175{,}000) - \$850{,}000 = \$45{,}000
$$

```journal
Jan 1
Dr. Identifiable Assets[a] 1,100,000
Dr. Goodwill[a] 45,000
Cr. Liabilities Assumed[l] 250,000
Cr. Cash[a] 720,000
Cr. Noncontrolling Interest[e] 175,000
```

Of the \$45,000 of goodwill, \$40,000 belongs to Bear Co. (\$720,000 - 80% × \$850,000) and \$5,000 to the NCI (\$175,000 - 20% × \$850,000). IFRS also permits measuring NCI at its proportionate share of identifiable net assets, which records only the parent's goodwill, but U.S. GAAP does not allow that method.

---

## Business Combinations Achieved in Stages {/* #business-combinations-achieved-in-stages */}

Sometimes the acquirer already owns part of the acquiree, often as an equity method investment, before it buys enough to gain control. This is a **business combination achieved in stages** (a step acquisition). On the date control is obtained, the acquirer **remeasures its previously held interest to fair value** and recognizes the difference from its carrying amount as a **gain or loss in earnings**, as if it had sold the old interest and bought it back. Any amounts it had recognized in OCI for that interest are reclassified the same way. The previously held interest then enters the goodwill calculation at fair value, alongside the consideration transferred and the NCI.

### Example: Bear Co. Gains Control of Sun Bear Sporting {/* #example-bear-co-gains-control-of-sun-bear-sporting */}

Bear Co. owns 30% of Sun Bear Sporting, accounted for by the equity method at a carrying amount of \$260,000. On July 1, it pays \$560,000 in cash for another 50%, bringing its stake to 80%. On that date, the 30% interest has a fair value of \$330,000, the 20% NCI has a fair value of \$220,000, and Sun Bear's identifiable assets and liabilities have fair values of \$1,250,000 and \$300,000, for identifiable net assets of \$950,000.

First, Bear Co. remeasures the old interest, and the \$70,000 increase (\$330,000 - \$260,000) is a gain:

```journal
Jul 1
Dr. Investment in Sun Bear Sporting[a] 70,000
Cr. Gain on Previously Held Interest[g] 70,000
```

Goodwill then uses the fair values of all three pieces: the new consideration, the NCI, and the old interest.

$$
\text{Goodwill} = \$560{,}000 + \$220{,}000 + \$330{,}000 - \$950{,}000 = \$160{,}000
$$

In consolidation, Bear Co. records Sun Bear's identifiable net assets, the goodwill, and the NCI, and the remeasured investment is eliminated:

```journal
Jul 1
Dr. Identifiable Assets[a] 1,250,000
Dr. Goodwill[a] 160,000
Cr. Liabilities Assumed[l] 300,000
Cr. Cash[a] 560,000
Cr. Investment in Sun Bear Sporting[a] 330,000
Cr. Noncontrolling Interest[e] 220,000
```

The trap is to plug the old interest in at its \$260,000 carrying amount. That would understate goodwill by \$70,000 and leave out the gain.

<MultipleChoice>

Bear Co. owns 20% of Cub Entertainment and accounts for it by the equity method at a carrying amount of \$170,000. On July 1, Year 2, Bear pays \$720,000 in cash for another 60% of Cub's shares and obtains control. On that date, Bear's original 20% interest has a fair value of \$230,000, the 20% held by other shareholders has a fair value of \$230,000, and Cub's identifiable net assets have a fair value of \$1,000,000. What amount of goodwill should Bear recognize?

- \$120,000
  > This includes the previously held interest at its \$170,000 carrying amount. Bear remeasures that interest to its \$230,000 fair value, recognizes a \$60,000 gain, and uses the fair value in the goodwill calculation.
- \$150,000
  > This measures the noncontrolling interest at its 20% share of the identifiable net assets (\$200,000), a method IFRS permits. U.S. GAAP measures the noncontrolling interest at fair value, \$230,000.
- [o] \$180,000
  > The \$720,000 paid, plus the \$230,000 fair value of the noncontrolling interest and the \$230,000 fair value of the previously held interest, less the \$1,000,000 of identifiable net assets.
- \$190,000
  > This values the noncontrolling interest at the price Bear paid per share (\$720,000 ÷ 60% × 20% = \$240,000). Bear's price includes a premium for control that the noncontrolling shares do not carry.

Goodwill in a business combination achieved in stages uses the fair values of all three pieces: \$720,000 + \$230,000 + \$230,000 - \$1,000,000 = \$180,000. Before computing it, Bear remeasures its old 20% interest to fair value and recognizes the increase in earnings:

```journal
Jul 1, Year 2
Dr. Investment in Cub Entertainment[a] 60,000
Cr. Gain on Previously Held Interest[g] 60,000
```

</MultipleChoice>

---

## Contingent Consideration {/* #contingent-consideration */}

**Contingent consideration** is the acquirer's obligation to pay the former owners more (or, occasionally, its right to get some back) if specified future events occur, such as an earn-out tied to revenue or earnings targets. It is recognized at **fair value on the acquisition date** as part of the consideration transferred, whatever the probability of payment; the probability is reflected in the fair value.

What happens afterward depends on how the obligation is classified:

| Classification | After the acquisition date |
| --- | --- |
| **Liability** (the usual case, for example an obligation to pay cash) | Remeasured at fair value each reporting date until settled, with changes in **earnings** |
| **Equity** (for example, an obligation to issue a fixed number of shares) | Not remeasured; settlement is accounted for within equity |

Changes in the fair value of contingent consideration after the acquisition date (such as the target becoming more likely) **never adjust goodwill**. Only measurement period adjustments, discussed next, do that.

### Example: Bear Co. Acquires Panda Industries with an Earn-Out {/* #example-bear-co-acquires-panda-industries-with-an-earn-out */}

On January 1, Bear Co. acquires 100% of Panda Industries for \$300,000 in cash plus an earn-out of \$75,000 payable if Panda meets revenue targets within two years. The earn-out's acquisition-date fair value is \$50,000. Panda's identifiable assets have a fair value of \$410,000 and its liabilities \$100,000, for identifiable net assets of \$310,000. Total consideration is \$350,000, so goodwill is \$40,000.

```journal
Jan 1
Dr. Identifiable Assets[a] 410,000
Dr. Goodwill[a] 40,000
Cr. Liabilities Assumed[l] 100,000
Cr. Cash[a] 300,000
Cr. Contingent Consideration Liability[l] 50,000
```

By December 31, the targets look more achievable and the earn-out's fair value rises to \$65,000. The \$15,000 increase is a loss:

```journal
Dec 31, Year 1
Dr. Loss on Contingent Consideration[lo] 15,000
Cr. Contingent Consideration Liability[l] 15,000
```

In Year 2, Panda meets the targets and Bear Co. pays the full \$75,000, recognizing a further \$10,000 loss:

```journal
Year 2
Dr. Contingent Consideration Liability[l] 65,000
Dr. Loss on Contingent Consideration[lo] 10,000
Cr. Cash[a] 75,000
```

---

## Measurement Period Adjustments {/* #measurement-period-adjustments */}

Valuations of a newly acquired business often are not finished by the first reporting date, so the acquirer records **provisional amounts** and refines them during the **measurement period**. The measurement period ends when the acquirer has the information it was seeking (or learns it cannot get it), and it can never last more than **one year** from the acquisition date.

Only new information about **facts and circumstances that existed at the acquisition date** qualifies. An appraisal that shows a building was worth more on the acquisition date is a measurement period adjustment. A fire that damages the building a month after closing is not; it is a post-acquisition event recognized in earnings.

A measurement period adjustment changes the provisional asset or liability and **adjusts goodwill**. It is recognized in the reporting period in which the adjustment is determined, **not** by restating prior periods. If the adjustment changes depreciation, amortization, or other income effects, the acquirer records in current-period earnings the full amount, calculated as if the accounting had been completed on the acquisition date, and discloses (or presents) the portion that relates to earlier periods.

After the measurement period ends, the acquisition accounting is revised only to correct an error under ASC 250.

### Example: Grizzly Inc. Patent Appraisal {/* #example-grizzly-inc-patent-appraisal */}

Return to Bear Co.'s January 1 acquisition of 80% of Grizzly Inc., which recorded provisional goodwill of \$45,000. On June 15, an appraisal shows that a patent was worth \$25,000 more on January 1 than the provisional amount. Revised identifiable net assets are \$875,000, and revised goodwill is (\$720,000 + \$175,000) - \$875,000 = \$20,000.

```journal
Jun 15
Dr. Patent[a] 25,000
Cr. Goodwill[a] 25,000
```

Bear Co. also records, in the current period, any extra amortization on the \$25,000 back to January 1. If the appraisal had instead shown the patent was overvalued by \$25,000, the entry would be reversed (debit goodwill, credit patent).

<MultipleChoice>

On March 1, Year 1, Grizzly Inc. acquired all of Panda Industries. It recorded provisional goodwill of \$400,000, along with a liability for contingent consideration. On June 1, Year 1, a storm damaged one of Panda's warehouses, causing a \$45,000 loss. On September 10, Year 1, an independent appraisal ordered for the acquisition showed that Panda's equipment had been worth \$60,000 more on March 1 than its provisional amount. On November 30, Year 1, the fair value of the contingent consideration rose by \$30,000 because Panda's sales exceeded expectations. Goodwill is not impaired. What amount should Grizzly report as goodwill in its December 31, Year 1, balance sheet?

- [o] \$340,000
  > Only the appraisal is a measurement period adjustment: it is new information about the equipment's value on March 1, so equipment rises by \$60,000 and goodwill falls by the same amount.
- \$370,000
  > This also adds the \$30,000 increase in the contingent consideration liability to goodwill. Changes in the fair value of contingent consideration after the acquisition date go to earnings.
- \$385,000
  > This also adds the \$45,000 storm loss to goodwill. The storm happened after the acquisition date, so it is a loss in earnings, not new information about conditions on March 1.
- \$460,000
  > This moves goodwill the wrong way. A higher fair value for the equipment increases the identifiable net assets, which decreases goodwill.

A measurement period adjustment reflects new information about facts and circumstances that existed at the acquisition date, learned within one year of that date, and it adjusts goodwill. The appraisal qualifies:

```journal
Sep 10, Year 1
Dr. Equipment[a] 60,000
Cr. Goodwill[a] 60,000
```

Goodwill is \$400,000 - \$60,000 = \$340,000. Grizzly also records in Year 1 the extra depreciation on the \$60,000 back to March 1. The storm loss and the \$30,000 increase in the contingent consideration both arise after the acquisition date, so both go to Year 1 earnings and leave goodwill alone.

</MultipleChoice>

---

## Comprehensive Example: Bear Co. Acquires 75% of Polar Inc. {/* #comprehensive-example-bear-co-acquires-75-of-polar-inc */}

On April 1, Bear Co. acquires 75% of Polar Inc. It pays \$450,000 in cash, issues 15,000 shares of \$1 par common stock with a fair value of \$20 per share (\$300,000), and agrees to an earn-out with an acquisition-date fair value of \$60,000. Total consideration is **\$810,000**. Bear Co. also pays \$30,000 of advisory fees. The fair value of the 25% NCI is **\$260,000**.

| Polar Inc. | Book value | Fair value |
| --- | --: | --: |
| Cash | \$80,000 | \$80,000 |
| Accounts receivable | \$120,000 | \$115,000 |
| Inventory | \$200,000 | \$230,000 |
| Property, plant, and equipment | \$400,000 | \$520,000 |
| Customer relationships (unrecorded) | \$0 | \$75,000 |
| **Total identifiable assets** | **\$800,000** | **\$1,020,000** |
| Accounts payable | \$90,000 | \$90,000 |
| Notes payable | \$150,000 | \$150,000 |
| **Total liabilities** | **\$240,000** | **\$240,000** |
| **Identifiable net assets** | **\$560,000** | **\$780,000** |

**Goodwill.** Fair values, not book values, drive the calculation:

$$
\text{Goodwill} = (\$810{,}000 + \$260{,}000) - \$780{,}000 = \$290{,}000
$$

**Advisory fees.** These are expensed:

```journal
Apr 1
Dr. Acquisition Expense[x] 30,000
Cr. Cash[a] 30,000
```

**The acquisition.** Bear Co. records each identifiable asset and liability at fair value, goodwill, each form of consideration, and the NCI:

```journal
Apr 1
Dr. Cash[a] 80,000
Dr. Accounts Receivable[a] 115,000
Dr. Inventory[a] 230,000
Dr. Property, Plant, and Equipment[a] 520,000
Dr. Customer Relationships[a] 75,000
Dr. Goodwill[a] 290,000
Cr. Accounts Payable[l] 90,000
Cr. Notes Payable[l] 150,000
Cr. Cash[a] 450,000
Cr. Common Stock[e] 15,000
Cr. Additional Paid-In Capital[e] 285,000
Cr. Contingent Consideration Liability[l] 60,000
Cr. Noncontrolling Interest[e] 260,000
```

**Measurement period adjustment (August 15).** An updated appraisal shows the PP&E was worth \$40,000 more on April 1. Identifiable net assets become \$820,000, and goodwill falls to \$1,070,000 - \$820,000 = \$250,000:

```journal
Aug 15
Dr. Property, Plant, and Equipment[a] 40,000
Cr. Goodwill[a] 40,000
```

**Earn-out remeasurement (December 31).** The earn-out's fair value rises to \$72,000. This is a post-acquisition change in fair value, so it goes to earnings and goodwill is unaffected:

```journal
Dec 31
Dr. Loss on Contingent Consideration[lo] 12,000
Cr. Contingent Consideration Liability[l] 12,000
```

---

## Related Topic: Joint Venture Formations {/* #related-topic-joint-venture-formations */}

A newly formed **joint venture** is not a business combination, because no party obtains control. Under ASC 805-60 (added by ASU 2023-05 for joint ventures formed on or after January 1, 2025), the joint venture applies a **new basis of accounting** in its own financial statements. It measures its identifiable net assets at fair value (with the same exceptions as a business combination) and measures its total net assets at the fair value of 100% of its equity. Any excess is goodwill. If the identifiable net assets exceed the fair value of the equity, the difference is an adjustment to additional paid-in capital, not a bargain purchase gain.

---

## Summary {/* #summary */}

| Topic | Key point |
| --- | --- |
| Business or asset acquisition | Screen test first; a business needs at least an input and a substantive process. Asset acquisitions have no goodwill or gain and capitalize transaction costs |
| Acquirer | The entity that obtains control; in a share exchange, weigh voting rights, board, management, and size (now including VIE acquirees under ASU 2025-03) |
| Consideration transferred | Cash plus fair value of shares, other assets, liabilities to former owners, and contingent consideration; transaction costs excluded |
| Goodwill | Consideration + fair value of NCI + fair value of any previously held interest - fair value of identifiable net assets |
| Bargain purchase | Reassess, then recognize the remaining excess as a gain in earnings |
| Noncontrolling interest | Measured at fair value (U.S. GAAP); presented in equity |
| Achieved in stages | Remeasure the previously held interest to fair value, with the gain or loss in earnings |
| Contingent consideration | Fair value at acquisition; liability-classified remeasured through earnings, equity-classified not remeasured |
| Measurement period | Up to one year; acquisition-date facts only; adjust goodwill in the current period, no restatement |
| Transaction costs | Expensed, except share and debt issuance costs |
