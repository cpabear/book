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
    style B fill:#ffd2cc,stroke:#333
    style D fill:#b4efbf,stroke:#333
```

| Feature | Business combination (ASC 805) | Asset acquisition |
| --- | --- | --- |
| Excess of cost over fair value of identifiable net assets | Goodwill | No goodwill; total cost is allocated to the assets based on relative fair values |
| Price below fair value | Bargain purchase gain in earnings | No gain; total cost is allocated based on relative fair values |
| Transaction costs | Expensed | Capitalized as part of the cost of the assets |
| Contingent consideration | Recognized at fair value at the acquisition date | Not measured at fair value at acquisition; generally recognized when payment is probable and reasonably estimable |
| In-process R&D | Capitalized at fair value | Expensed unless it has an alternative future use |

Because an asset acquisition recognizes no goodwill and no gain, its cost (the consideration paid plus the transaction costs) is spread over the assets acquired in proportion to their fair values. Suppose Bear Co. pays \$950,000 in cash plus \$50,000 of legal fees for a warehouse and a delivery fleet with fair values of \$800,000 and \$450,000, and the set has no substantive process. The \$1,000,000 cost is 80% of the \$1,250,000 of combined fair value, so Bear Co. records the warehouse at \$640,000 and the fleet at \$360,000. Had the set been a business, Bear Co. would have recorded both assets at fair value, expensed the fees, and recognized a \$300,000 bargain purchase gain.

<MultipleChoice>

On January 1, Year 1, Polar Inc. buys land, an office building, and equipment from Kodiak Corp. for \$1,160,000 in cash and pays \$40,000 of legal and closing costs. The acquired set has no employees and no processes, so it is not a business. Fair values and Kodiak's carrying amounts on that date are:

| Asset | Fair value | Kodiak's carrying amount |
|---|---:|---:|
| Land | \$300,000 | \$200,000 |
| Building | 600,000 | 450,000 |
| Equipment | 100,000 | 150,000 |

What amount should Polar record for the building?

- \$600,000
  > This records the building at fair value, as in a business combination, with the \$160,000 excess of the price over fair value treated as goodwill. An asset acquisition recognizes no goodwill; the whole cost is spread over the assets.
- \$675,000
  > This allocates the cost using Kodiak's carrying amounts (\$450,000 of \$800,000). The cost of an asset acquisition is allocated by relative fair values; the seller's carrying amounts play no role.
- \$696,000
  > This allocates only the \$1,160,000 price (60% × \$1,160,000) and expenses the legal and closing costs. In an asset acquisition, transaction costs are part of the cost of the assets.
- [o] \$720,000
  > The \$1,200,000 total cost (the price plus the transaction costs) times the building's 60% share of the combined fair value (\$600,000 of \$1,000,000).

Because the set is not a business, Polar accounts for an asset acquisition rather than a business combination. The cost is the \$1,160,000 paid plus the \$40,000 of transaction costs, or \$1,200,000, and it is allocated to the assets by relative fair value, with no goodwill: land \$360,000 (30%), building \$720,000 (60%), and equipment \$120,000 (10%). In a business combination, by contrast, each asset would be recorded at fair value, the \$40,000 would be expensed, and the \$160,000 excess of the price over fair value would be goodwill.

</MultipleChoice>

<MultipleChoice>

On March 1, Year 1, Kodiak Corp. pays \$20,500,000 in cash for a set of assets and activities: an office building with a fair value of \$19,400,000, office furniture with a fair value of \$600,000, and the building's property management staff, who carry out its leasing and maintenance processes. Kodiak also pays \$300,000 of legal and closing costs. Which of the following describes how Kodiak should account for the purchase?

- A business combination, with \$500,000 of goodwill and the costs expensed
  > This skips the screen test and treats the staff and their processes as making the set a business. The screen comes first, and with 97% of the fair value in one building, the set is not a business.
- [o] An asset acquisition, with no goodwill and the costs capitalized
  > Substantially all of the fair value of the gross assets is in a single identifiable asset, so the set is not a business. The \$20,800,000 cost, including the transaction costs, is allocated to the assets by relative fair value.
- An asset acquisition, with no goodwill and the costs expensed
  > This applies the business combination rule for transaction costs. In an asset acquisition, transaction costs are part of the cost of the assets acquired.
- An asset acquisition, with \$500,000 of goodwill and the costs capitalized
  > An asset acquisition recognizes no goodwill. The excess of the price over the assets' fair values is spread over the assets with the rest of the cost.

The screen test is applied first. The building's \$19,400,000 is 97% of the \$20,000,000 fair value of the gross assets acquired, so substantially all of the value is in a single identifiable asset, and the set is not a business, whatever processes the staff perform. Kodiak accounts for an asset acquisition: its cost of \$20,500,000 + \$300,000 = \$20,800,000 is allocated by relative fair value, \$20,176,000 (97%) to the building and \$624,000 (3%) to the furniture, with no goodwill.

</MultipleChoice>

---

## Identifying the Acquirer and the Acquisition Date {/* #identifying-the-acquirer-and-the-acquisition-date */}

The **acquirer** is the entity that obtains control. When the deal is paid for in cash or other assets, or by taking on liabilities, the entity that pays is usually the acquirer. When the deal is done mainly by exchanging shares, the acquirer is usually the entity that issues them, but not always. The acquirer weighs factors such as which group of former owners holds the larger share of the combined entity's voting rights, which group controls the board and senior management, which entity is significantly larger, and which entity paid a premium. If the entity that issues shares turns out not to be the acquirer, the deal is a **reverse acquisition**: the legal acquiree is the acquirer for accounting purposes.

**Change for 2027 (ASU 2025-03).** Before ASU 2025-03, when the legal acquiree was a variable interest entity (VIE), its primary beneficiary was always treated as the acquirer. Under ASU 2025-03, when the deal is done mainly by exchanging equity interests and the legal acquiree is a VIE that meets the definition of a business, the entity applies the same acquirer factors described above. More of these deals will therefore be accounted for as reverse acquisitions, just as with entities consolidated under the voting interest model. ASU 2025-03 is effective for annual periods beginning after December 15, 2026, applies prospectively to acquisitions after adoption, and is eligible for testing starting January 1, 2027.

The **acquisition date** is the date the acquirer obtains control, usually the closing date. It is the measurement date for every fair value in the entry.

<MultipleChoice>

On July 1, Year 1, Bear Co. acquires all of the equity of Polar Inc. by issuing new Bear shares to Polar's owners; no cash changes hands. Polar is a variable interest entity that meets the definition of a business, and after the exchange Bear is its primary beneficiary. Polar's former owners now hold 65% of the combined entity's voting rights and appoint a majority of its board, and Polar's revenue and assets are about twice Bear's. Under current U.S. GAAP, which entity is the acquirer for accounting purposes?

- [o] Polar, because its former owners hold most of the votes and board seats
  > When a deal is effected mainly by exchanging equity interests, the general acquirer factors now apply even when the legal acquiree is a VIE that is a business. Voting rights, board control, and relative size all point to Polar, so this is a reverse acquisition.
- Bear, because it is the primary beneficiary of a VIE that is a business
  > This was the rule before the recent amendment, under which the primary beneficiary of a VIE was always the acquirer. A VIE acquired mainly through an exchange of equity interests is now evaluated with the general factors.
- Bear, because it issued the equity interests that carried out the exchange
  > The entity that issues shares is usually the acquirer, but not always. When the other factors point the other way, as here, the issuer is only the legal acquirer, and the deal is a reverse acquisition.
- Neither, because the exchange creates a joint venture under joint control
  > Nothing in the facts gives two or more parties joint control. One group of former owners controls the combined entity, so this is a business combination with an acquirer.

The acquirer is the entity that obtains control. In a deal effected mainly by exchanging equity interests, the issuer is usually, but not always, the acquirer; the factors include which group of former owners holds the larger share of the voting rights, which controls the board and senior management, and which entity is significantly larger. The amendment described above applies these factors when the legal acquiree is a VIE that is a business, instead of automatically naming the primary beneficiary. All three factors point to Polar, so Polar is the accounting acquirer and Bear the legal acquirer: a reverse acquisition, in which Bear's assets and liabilities are the ones measured at fair value.

</MultipleChoice>

<MultipleChoice>

On March 1, Year 1, Grizzly Inc. announces an agreement to acquire all of the shares of Panda Industries for \$500,000 in cash and 40,000 shares of Grizzly's \$1 par common stock. The number of shares was set using Grizzly's average share price of \$32 for the 20 days before the announcement, and the share price is \$34 on March 1. The deal closes on June 30, Year 1, when Grizzly obtains control, pays the cash, and issues the shares; the share price that day is \$30. Grizzly pays \$60,000 of legal fees for the deal. What amount should Grizzly report as the consideration transferred?

- [o] \$1,700,000
  > The \$500,000 of cash plus the 40,000 shares at their \$30 fair value on June 30, the acquisition date, when Grizzly obtains control.
- \$1,760,000
  > This adds the \$60,000 of legal fees. Acquisition-related costs are expensed as incurred; they are not part of the price paid for the business.
- \$1,780,000
  > This values the shares at the \$32 average price used to set the number of shares. Shares issued are measured at their fair value on the acquisition date.
- \$1,860,000
  > This values the shares at the \$34 price on the announcement date. Every fair value in the acquisition is measured on the date control passes, June 30.

The acquisition date is the date the acquirer obtains control, usually the closing date, and it is the measurement date for the consideration transferred. On June 30, the shares are worth 40,000 × \$30 = \$1,200,000, so the consideration is \$500,000 + \$1,200,000 = \$1,700,000. The \$60,000 of legal fees is expensed.

</MultipleChoice>

---

## Recognizing Identifiable Assets and Liabilities {/* #recognizing-identifiable-assets-and-liabilities */}

On the acquisition date, the acquirer recognizes all identifiable assets acquired and liabilities assumed, generally at fair value, even items the acquiree never recorded. A few items, such as income taxes, employee benefits, and leases, follow their own standards instead of fair value. Contract assets and contract liabilities from the acquiree's revenue contracts are one such exception: the acquirer measures them under ASC 606 as if it had originated the contracts itself (ASU 2021-08).

The most common examples of previously unrecorded assets are intangibles. An intangible asset is recognized **separately from goodwill** if it meets either of two criteria:

- **Contractual-legal**: it arises from contractual or other legal rights, such as patents, trademarks, licenses, franchise agreements, customer contracts, and noncompete agreements.
- **Separability**: it can be separated from the business and sold, transferred, or licensed, such as a customer list.

An **assembled workforce** meets neither criterion and is never recognized separately; its value is part of goodwill. Acquired in-process research and development is recognized at fair value as an indefinite-lived intangible until the project is completed or abandoned.

Private companies may elect an accounting alternative under which they do not recognize customer-related intangibles (unless they can be sold or licensed separately) or noncompete agreements apart from goodwill. A private company that makes this election must also adopt the alternative to amortize goodwill.

<MultipleChoice>

On April 1, Year 1, Bear Co., a public business entity, pays \$2,000,000 in cash for all of the shares of Panda Industries. The identifiable assets and liabilities Panda has recorded have a net fair value of \$1,300,000. Bear also identifies the following items that Panda never recorded:

| Item | Fair value |
|---|---:|
| Customer list that could be sold separately | \$150,000 |
| Noncompete agreement signed by Panda's founder | 50,000 |
| Registered trademark that Panda developed internally | 200,000 |
| Assembled workforce | 120,000 |

What amount should Bear recognize as goodwill?

- \$180,000
  > This recognizes the assembled workforce as a separate asset. A workforce arises from no contract and cannot be sold or transferred apart from the business, so its value stays in goodwill.
- [o] \$300,000
  > The \$2,000,000 price less identifiable net assets of \$1,700,000: the \$1,300,000 already recorded plus the customer list, the noncompete agreement, and the trademark.
- \$350,000
  > This leaves the noncompete agreement in goodwill. A noncompete arises from a contract, so it meets the contractual-legal criterion; only a private company that elects the accounting alternative may subsume it into goodwill.
- \$500,000
  > This leaves out the trademark because Panda never recorded it. The acquirer recognizes identifiable intangibles at fair value whether or not the acquiree recorded them, and a registered trademark arises from legal rights.

An intangible asset is recognized apart from goodwill if it arises from contractual or other legal rights or is separable. The customer list is separable, and the noncompete agreement and the trademark arise from contractual or legal rights, so identifiable net assets are \$1,300,000 + \$150,000 + \$50,000 + \$200,000 = \$1,700,000. Goodwill is \$2,000,000 - \$1,700,000 = \$300,000, and it includes the value of the assembled workforce, which meets neither criterion.

</MultipleChoice>

<MultipleChoice>

On July 1, Year 1, Bear Co. acquires all of the shares of Polar Inc. in a business combination. Polar sells annual software support contracts. Its remaining performance obligations under them total \$250,000, of which customers have paid \$100,000 in advance; the rest has not yet been billed. Polar applies ASC 606 correctly and reports a contract liability of \$100,000, the same amount Bear would have recognized had it originated the contracts. The fair value of the support Polar still owes for the advance payments, based on the cost to provide it plus a normal profit margin, is \$60,000. What amount should Bear recognize as a contract liability for the support contracts on July 1, Year 1?

- \$0
  > This assumes nothing is owed because Polar, not Bear, received the cash. Bear has taken on Polar's obligation to provide the support that customers have already paid for, so it recognizes the contract liability.
- \$60,000
  > This measures the contract liability at fair value, as for most liabilities assumed. Contract liabilities from the acquiree's revenue contracts are measured under ASC 606, as if the acquirer had originated the contracts.
- [o] \$100,000
  > Measured under ASC 606 as if Bear had originated the contracts, the liability equals the \$100,000 customers paid in advance for support not yet provided.
- \$250,000
  > This includes the support customers have not yet been billed for or paid. A contract liability arises only for consideration received before the performance it pays for.

The acquirer generally measures assets acquired and liabilities assumed at fair value, but contract assets and contract liabilities from the acquiree's revenue contracts are an exception: they are measured under ASC 606 as if the acquirer had originated the contracts. Had Bear originated them, it would report a contract liability for the \$100,000 received in advance, so it recognizes \$100,000, not the \$60,000 fair value. The \$150,000 not yet billed is a remaining performance obligation but not a liability.

</MultipleChoice>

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

<MultipleChoice>

On October 1, Year 1, Panda Industries acquires all of the shares of Kodiak Corp. Panda pays \$400,000 in cash and issues the sellers a 3-year note with a face amount of \$500,000 and an acquisition-date fair value of \$460,000. Panda pays \$15,000 of costs to issue the note and \$35,000 of legal fees for the acquisition. What amount should Panda report as the consideration transferred?

- [o] \$860,000
  > The \$400,000 of cash plus the note to the sellers at its \$460,000 acquisition-date fair value.
- \$875,000
  > This adds the \$15,000 cost of issuing the note. Debt issue costs reduce the carrying amount of the debt; they are not part of the consideration.
- \$895,000
  > This adds the \$35,000 of legal fees. Acquisition-related costs are expensed as incurred, not added to the price paid for the business.
- \$900,000
  > This measures the note at its \$500,000 face amount. A liability incurred to the former owners is measured at its fair value on the acquisition date.

The consideration transferred is the acquisition-date fair value of what Panda gives up: \$400,000 of cash and a note worth \$460,000, or \$860,000. The \$35,000 of legal fees is expensed, and the \$15,000 of issue costs reduces the note's carrying amount.

</MultipleChoice>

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

<MultipleChoice>

On January 1, Year 1, Kodiak Corp., a private company, pays \$2,000,000 in cash for all of the shares of Cub Entertainment. Cub's identifiable net assets have a fair value of \$1,520,000 and a book value of \$1,100,000. Kodiak has elected the private company alternative to amortize goodwill and uses a 10-year life, and goodwill is not impaired in Year 1 or Year 2. What carrying amount of goodwill should Kodiak report in its December 31, Year 2, balance sheet?

- [o] \$384,000
  > Goodwill of \$480,000 (\$2,000,000 - \$1,520,000) less two years of amortization at \$48,000 a year.
- \$432,000
  > This records only one year of amortization. By December 31, Year 2, goodwill has been amortized for two years.
- \$480,000
  > This leaves goodwill unamortized, as a public business entity would. Kodiak elected the private company alternative, so it amortizes goodwill over 10 years.
- \$720,000
  > This measures goodwill against the \$1,100,000 book value of Cub's net assets (\$900,000, less two years of amortization). Goodwill is the excess over the fair value of the identifiable net assets.

Goodwill is the consideration transferred less the fair value of the identifiable net assets: \$2,000,000 - \$1,520,000 = \$480,000. A public business entity would not amortize it and would only test it for impairment, but a private company may elect to amortize goodwill over 10 years or less. Kodiak amortizes \$48,000 a year, so goodwill is \$480,000 - \$96,000 = \$384,000 at the end of Year 2.

</MultipleChoice>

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

<MultipleChoice>

On October 1, Year 1, Polar Inc. pays \$600,000 in cash for 80% of the shares of Kodiak Corp. in a forced sale. The fair value of the 20% noncontrolling interest is \$140,000. After reassessing how it identified and measured Kodiak's assets and liabilities, Polar confirms that Kodiak's identifiable net assets have a fair value of \$800,000. Polar also pays \$25,000 of legal fees for the acquisition. What amount, if any, should Polar recognize as a gain on bargain purchase?

- \$0
  > This treats the excess as something other than a gain, as older standards did by reducing the acquired noncurrent assets. Under ASC 805, an excess that remains after the reassessment is a gain in earnings on the acquisition date.
- \$40,000
  > This measures the noncontrolling interest at its 20% share of the identifiable net assets (\$160,000), a method IFRS permits. U.S. GAAP measures it at fair value, \$140,000.
- [o] \$60,000
  > Identifiable net assets of \$800,000 exceed the \$600,000 paid plus the \$140,000 fair value of the noncontrolling interest by \$60,000.
- \$200,000
  > This compares the net assets with the price alone. Polar recognizes 100% of Kodiak's net assets, so the fair value of the noncontrolling interest is added to the consideration before the comparison.

A bargain purchase gain is the excess of the fair value of the identifiable net assets over the consideration transferred plus the fair value of the noncontrolling interest: \$800,000 - (\$600,000 + \$140,000) = \$60,000. Having confirmed its measurements, Polar recognizes the gain in earnings on the acquisition date, all of it attributed to Polar. The \$25,000 of legal fees is expensed and does not affect the gain.

</MultipleChoice>

<MultipleChoice>

On May 1, Year 1, Panda Industries pays \$800,000 in cash for all of the shares of Kodiak Corp., whose owner must sell quickly. Panda's first measurement puts the fair value of Kodiak's identifiable net assets at \$900,000. Because that exceeds the price, Panda reassesses its work and finds two items it missed: a registered trademark that Kodiak never recorded, with a fair value of \$30,000, and a warranty obligation that Kodiak never recorded, with a fair value of \$40,000. Panda also pays \$20,000 of legal fees for the acquisition. What amount should Panda recognize as a gain on bargain purchase?

- \$60,000
  > This adds the warranty obligation but leaves out the trademark. A registered trademark arises from legal rights, so it is recognized at fair value even though Kodiak never recorded it.
- [o] \$90,000
  > The reassessed identifiable net assets of \$890,000 (\$900,000 + \$30,000 - \$40,000) exceed the \$800,000 price by \$90,000.
- \$100,000
  > This uses the first measurement and ignores what the reassessment found. The reassessment exists to catch missed assets and liabilities, and the gain is only the excess that remains after it.
- \$130,000
  > This adds the trademark but leaves out the warranty obligation. Liabilities assumed reduce the identifiable net assets, whether or not the acquiree recorded them.

Before recognizing a bargain purchase gain, the acquirer must reassess whether it has identified every asset acquired and liability assumed and review how it measured them. Here the reassessment adds a \$30,000 trademark and a \$40,000 warranty obligation, so identifiable net assets are \$900,000 + \$30,000 - \$40,000 = \$890,000, and the gain is \$890,000 - \$800,000 = \$90,000, recognized in earnings on the acquisition date. The \$20,000 of legal fees is expensed separately and does not affect the gain.

</MultipleChoice>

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

<MultipleChoice>

On January 1, Year 1, Polar Inc. pays \$1,200,000 in cash, or \$16 a share, for 75,000 of the 100,000 outstanding shares of Kodiak Corp. and obtains control. The other 25,000 shares trade at \$14 a share, so the fair value of the noncontrolling interest is \$350,000. Kodiak's identifiable net assets have a fair value of \$1,240,000. How much of the goodwill Polar recognizes is attributable to the noncontrolling interest?

- \$0
  > This treats all of the goodwill as Polar's, as when the noncontrolling interest is measured at its share of the identifiable net assets, a method IFRS permits. U.S. GAAP measures it at fair value, so goodwill includes a noncontrolling portion.
- [o] \$40,000
  > The noncontrolling interest's \$350,000 fair value less its 25% share of the identifiable net assets, \$310,000.
- \$77,500
  > This splits the \$310,000 of total goodwill by ownership percentage. Polar paid a premium for control, so each party's goodwill is its own fair value less its share of the identifiable net assets.
- \$90,000
  > This values the noncontrolling shares at the \$16 Polar paid per share (\$400,000). Polar's price includes a premium for control that the noncontrolling shares do not carry.

Total goodwill is (\$1,200,000 + \$350,000) - \$1,240,000 = \$310,000. Polar's portion is \$1,200,000 - 75% × \$1,240,000 = \$270,000, and the noncontrolling interest's portion is \$350,000 - 25% × \$1,240,000 = \$40,000. Because Polar paid \$16 a share and the noncontrolling shares are worth \$14, the goodwill is not split 75% and 25%.

</MultipleChoice>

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

<MultipleChoice>

On January 1, Year 1, Bear Co. acquires all of Cub Entertainment. Besides paying cash, Bear agrees to two earn-outs if Cub meets revenue targets over the next two years: a cash payment of up to \$100,000, with an acquisition-date fair value of \$60,000, and the issue of a fixed 5,000 shares of Bear common stock, classified in equity, with an acquisition-date fair value of \$40,000. By December 31, Year 1, Cub's revenue has grown faster than expected, and the fair values are \$85,000 for the cash earn-out and \$55,000 for the share earn-out. Both changes result from events after the acquisition date. What amount of loss should Bear recognize in its Year 1 earnings on the earn-outs?

- \$0
  > This adds the changes to goodwill. Changes in the fair value of contingent consideration that result from events after the acquisition date, such as progress toward a target, are not measurement period adjustments and never adjust goodwill.
- \$15,000
  > This remeasures the share earn-out instead of the cash earn-out. An obligation to pay cash is a liability, remeasured through earnings; an obligation to issue a fixed number of shares is equity and is not remeasured.
- [o] \$25,000
  > Only the liability-classified cash earn-out is remeasured, from \$60,000 to \$85,000, with the increase recognized as a loss in earnings.
- \$40,000
  > This also remeasures the equity-classified share earn-out (\$15,000). Equity-classified contingent consideration is not remeasured; its settlement is accounted for within equity.

Contingent consideration is recognized at its acquisition-date fair value as part of the consideration transferred. Afterward, liability-classified contingent consideration is remeasured to fair value at each reporting date, with the changes in earnings, while equity-classified contingent consideration is not remeasured. Bear records a \$25,000 loss on the cash earn-out and nothing on the share earn-out:

```journal
Dec 31, Year 1
Dr. Loss on Contingent Consideration[lo] 25,000
Cr. Contingent Consideration Liability[l] 25,000
```

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Polar Inc. acquires all of Panda Industries. Part of the consideration is an earn-out, classified as a liability: Polar will pay the sellers \$90,000 in cash if Panda's Year 2 revenue exceeds a target. The earn-out's fair value is \$50,000 on January 1, Year 1, and \$65,000 on December 31, Year 1. Panda's Year 2 revenue falls short of the target, so Polar pays nothing. What amount of gain should Polar recognize in its Year 2 earnings on the earn-out?

- \$0
  > This takes the unpaid earn-out out of goodwill. Changes in the fair value of contingent consideration after the acquisition date go to earnings and never adjust goodwill.
- \$15,000
  > This reverses only the Year 1 increase in fair value through earnings and takes the \$50,000 acquisition-date amount out of goodwill. Goodwill is not adjusted, so the whole liability is released to earnings.
- \$50,000
  > This releases only the acquisition-date fair value. The liability was remeasured to \$65,000 at the end of Year 1, and that is the amount released when the target is missed.
- [o] \$65,000
  > The \$65,000 liability carried at the end of Year 1 falls to zero when the target is missed, and the whole decrease is a gain in earnings.

Liability-classified contingent consideration is remeasured to fair value at each reporting date until it is settled, with the changes in earnings, and it never adjusts goodwill after the acquisition date. Polar recorded a \$15,000 loss in Year 1 as the liability rose from \$50,000 to \$65,000. When the target is missed in Year 2, the liability's fair value falls to zero, and Polar recognizes a \$65,000 gain:

```journal
Year 2
Dr. Contingent Consideration Liability[l] 65,000
Cr. Gain on Contingent Consideration[g] 65,000
```

</MultipleChoice>

---

## Measurement Period Adjustments {/* #measurement-period-adjustments */}

Valuations of a newly acquired business often are not finished by the first reporting date, so the acquirer records **provisional amounts** and refines them during the **measurement period**. The measurement period ends when the acquirer has the information it was seeking (or learns it cannot get it), and it can never last more than **one year** from the acquisition date.

Only new information about **facts and circumstances that existed at the acquisition date** qualifies. An appraisal that shows a building was worth more on the acquisition date is a measurement period adjustment. A fire that damages the building a month after closing is not; it is a post-acquisition event recognized in earnings.

A measurement period adjustment changes the provisional asset or liability and **adjusts goodwill**. It is recognized in the reporting period in which the adjustment is determined, **not** by restating prior periods. If the adjustment changes depreciation, amortization, or other income effects, the acquirer records in current-period earnings the full amount, calculated as if the accounting had been completed on the acquisition date, and discloses (or presents) the portion that relates to earlier periods.

After the measurement period ends, the acquisition accounting is revised only to correct an error under ASC 250.

<MultipleChoice>

On October 1, Year 1, Bear Co. acquires all of Sloth Security and records Sloth's equipment at a provisional fair value of \$300,000, depreciated by the straight-line method over a 5-year remaining life with no residual value. Bear issues its Year 1 financial statements using the provisional amounts. On March 31, Year 2, the appraisal Bear ordered for the acquisition shows that the equipment was worth \$340,000 on October 1, Year 1. Bear reports annually on a calendar year. What amount of depreciation on the \$40,000 increase should Bear recognize in its Year 2 earnings?

- \$6,000
  > This depreciates the increase only from April 1, Year 2, after the appraisal. The effect on earnings is calculated as if the accounting had been completed on the acquisition date, so the increase is depreciated from October 1, Year 1.
- \$8,000
  > This records only Year 2's depreciation on the increase, as if Year 1 were restated for its \$2,000 share. Prior periods are not restated; that \$2,000 is recognized in Year 2.
- [o] \$10,000
  > A full year of depreciation on the increase for Year 2 (\$8,000) plus the \$2,000 for October 1 to December 31, Year 1, all recognized in the period the adjustment is determined.
- \$16,000
  > This catches up a full year of depreciation for Year 1. Bear owned the equipment for only the last three months of Year 1, so the catch-up is \$2,000.

The appraisal gives new information about the equipment's value on the acquisition date and arrives within one year of it, so it is a measurement period adjustment: equipment rises by \$40,000 and goodwill falls by \$40,000. Prior periods are not restated. Instead, Bear records in Year 2 the full effect on earnings calculated as if the accounting had been complete on October 1, Year 1. The increase is depreciated at \$40,000 / 5 = \$8,000 a year, so Year 2 includes \$2,000 for the three months of Year 1 plus \$8,000 for Year 2, or \$10,000.

</MultipleChoice>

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

<MultipleChoice>

On April 1, Year 1, Polar Inc. acquires 80% of the shares of Sun Bear Sporting. It pays \$1,000,000 in cash, agrees to an earn-out with an acquisition-date fair value of \$50,000, and pays \$30,000 of advisory fees. The fair value of the 20% noncontrolling interest is \$250,000. Sun Bear's balance sheet on that date shows:

| Item | Book value | Fair value |
|---|---:|---:|
| Cash and receivables | \$400,000 | \$400,000 |
| Inventory | 200,000 | 240,000 |
| Property, plant, and equipment | 500,000 | 600,000 |
| Liabilities | 300,000 | 300,000 |

Polar also identifies customer relationships that Sun Bear never recorded, with a fair value of \$80,000. What amount should Polar recognize as goodwill?

- \$230,000
  > This leaves out the earn-out. Contingent consideration is part of the consideration transferred, at its acquisition-date fair value.
- [o] \$280,000
  > The \$1,050,000 of consideration plus the \$250,000 noncontrolling interest, less identifiable net assets of \$1,020,000 at fair value.
- \$310,000
  > This adds the \$30,000 of advisory fees to the consideration. Acquisition-related costs are expensed, so they do not affect goodwill.
- \$500,000
  > This uses Sun Bear's book values (net assets of \$800,000). Goodwill is measured against the fair values of the identifiable assets and liabilities, including the unrecorded customer relationships.

Identifiable net assets at fair value are \$400,000 + \$240,000 + \$600,000 + \$80,000 - \$300,000 = \$1,020,000. The consideration is the \$1,000,000 of cash plus the \$50,000 earn-out, or \$1,050,000. Goodwill is (\$1,050,000 + \$250,000) - \$1,020,000 = \$280,000. The \$30,000 of advisory fees is expensed.

</MultipleChoice>

---

## Related Topic: Joint Venture Formations {/* #related-topic-joint-venture-formations */}

A newly formed **joint venture** is not a business combination, because no party obtains control. Under ASC 805-60 (added by ASU 2023-05 for joint ventures formed on or after January 1, 2025), the joint venture applies a **new basis of accounting** in its own financial statements. It measures its identifiable net assets at fair value (with the same exceptions as a business combination) and measures its total net assets at the fair value of 100% of its equity. Any excess is goodwill. If the identifiable net assets exceed the fair value of the equity, the difference is an adjustment to additional paid-in capital, not a bargain purchase gain.

<MultipleChoice>

Grizzly Inc. and Polar Inc. form Kodiak Ventures, a new joint venture that they control jointly, by contributing businesses to it. On the formation date, the fair value of 100% of Kodiak's equity is \$5,000,000, and the fair value of its identifiable net assets is \$5,300,000. The contributed net assets were carried at \$4,100,000 in the two venturers' books. How should Kodiak report the \$300,000 difference in its own financial statements at formation?

- A gain on bargain purchase in its income statement
  > Forming a joint venture is not a business combination, because no party obtains control, so no bargain purchase gain arises. ASC 805-60 records the difference in equity.
- A deferred credit amortized into income over five years
  > No standard defers this difference and amortizes it into income. ASC 805-60 records it directly in additional paid-in capital.
- A reduction of the fair values of its noncurrent assets
  > Reducing noncurrent assets was how older standards handled an excess of fair value over cost in an acquisition. A joint venture measures its identifiable net assets at fair value and puts the difference in equity.
- [o] An adjustment to its additional paid-in capital
  > When the identifiable net assets exceed the fair value of the joint venture's equity, ASC 805-60 records the difference as an adjustment to additional paid-in capital, not as a gain.

Under ASC 805-60, a newly formed joint venture applies a new basis of accounting. It measures its identifiable net assets at fair value and its total net assets at the fair value of 100% of its equity, and any excess of that fair value over the identifiable net assets is goodwill. Here the identifiable net assets of \$5,300,000 exceed the \$5,000,000 fair value of the equity, so there is no goodwill, and the \$300,000 is an adjustment to additional paid-in capital. The venturers' \$4,100,000 carrying amounts play no role in the joint venture's new basis.

</MultipleChoice>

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
