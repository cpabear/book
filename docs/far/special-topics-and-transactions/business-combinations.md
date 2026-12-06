---
uid: far-business-combinations
---

# Business Combinations

A **business combination** occurs when one company, the **acquirer**, obtains control of a business. FAR tests consolidated financial statements, and every consolidation of an acquired subsidiary starts from numbers set on the acquisition date: the fair value of what was acquired, the noncontrolling interest, and goodwill. This chapter covers those foundations and the elimination entry they produce, which the [Consolidated Financial Statements](./consolidated-financial-statements.md) chapter then builds on. The topic as a whole, including business versus asset acquisitions, the consideration transferred, contingent consideration, and measurement period adjustments, is tested in the BAR section and covered in depth in the BAR [Business Combinations](../../bar/technical-accounting-combinations-and-reporting/business-combinations.md) chapter.

## The Acquisition Method {/* #the-acquisition-method */}

Under Accounting Standards Codification (ASC) 805, every business combination is accounted for using the **acquisition method**. (The older pooling-of-interests method is no longer permitted.) The acquirer:

1. Identifies the **acquirer**
2. Determines the **acquisition date**, the date it obtains control
3. Recognizes and measures the **identifiable assets acquired**, the **liabilities assumed**, and any **noncontrolling interest (NCI)**
4. Recognizes and measures **goodwill** or a **gain from a bargain purchase**

In most FAR questions the acquirer is obvious: it is the company that pays for and gains control of the other. Harder cases, such as share exchanges in which the legal acquirer is not the accounting acquirer, and the ASU 2025-03 change for acquisitions of variable interest entities that takes effect in 2027, are BAR topics.

The guiding idea is that the acquirer has bought the acquiree's assets and liabilities at current prices. Identifiable assets acquired and liabilities assumed are therefore measured at **fair value (FV)** on the acquisition date, with limited exceptions such as deferred taxes and employee benefits, which follow their own standards. The acquiree's old book values do not carry over.

<MultipleChoice>

On January 1, Year 1, Bear Co. acquired 100% of the voting stock of Polar Co. for \$900,000 in cash. On that date, the two companies' land had the following values:

| | Carrying amount | Fair value |
|---|---:|---:|
| Bear Co. | \$400,000 | \$600,000 |
| Polar Co. | 200,000 | 350,000 |

Polar bought its land 10 years earlier. What amount should Bear report as land in its consolidated balance sheet immediately after the acquisition?

- \$600,000
  > This adds the two carrying amounts. The acquirer has bought Polar's land at its current price, so Polar's land enters the consolidated balance sheet at its \$350,000 fair value.
- [o] \$750,000
  > Bear's own land stays at its \$400,000 carrying amount, and Polar's land is measured at its \$350,000 acquisition-date fair value.
- \$800,000
  > This reverses the roles of the two companies, measuring Bear's land at fair value and Polar's at its carrying amount. Only the acquiree's assets are remeasured.
- \$950,000
  > This measures both companies' land at fair value. The acquisition method remeasures the assets acquired, not the acquirer's own assets, which stay at their carrying amounts.

The acquisition method treats Bear as having bought Polar's identifiable assets and assumed its liabilities at their acquisition-date fair values, so Polar's \$200,000 book value does not carry over. Bear has bought nothing of its own, so its land stays at \$400,000. Consolidated land is \$400,000 + \$350,000 = \$750,000. When Polar bought its land does not matter.

</MultipleChoice>

---

## Goodwill and Bargain Purchases {/* #goodwill-and-bargain-purchases */}

**Goodwill** is what the acquirer pays for that cannot be identified as a separate asset, such as an assembled workforce and expected synergies. It is measured as a residual:

$$
\text{Goodwill} = (\text{Consideration Transferred} + \text{NCI at FV}) - \text{FV of Identifiable Net Assets}
$$

Goodwill is recognized only in a business combination; internally generated goodwill is never capitalized. It is **not amortized**. Instead, it is tested for **impairment** at least annually at the reporting unit level. Private companies (and not-for-profit entities) may elect an alternative that amortizes goodwill straight-line over 10 years or less.

If the formula produces a negative number, the acquirer has made a **bargain purchase**: the fair value of the identifiable net assets exceeds the consideration plus the NCI. Because a bargain is unusual, the acquirer must first **reassess** whether it has identified and measured all assets acquired and liabilities assumed correctly, and **review** the procedures used to measure the fair values. If a bargain still exists, the acquirer recognizes the gain in **earnings** on the acquisition date.

Grizzly Inc. acquires 100% of Sloth Security for \$400,000. After the required reassessment, Sloth's identifiable net assets have a fair value of \$450,000, so Grizzly recognizes a \$50,000 bargain purchase gain:

```journal
Dr. Net identifiable assets[a]    450,000
    Cr. Cash[a]                        400,000
    Cr. Gain on bargain purchase[g]     50,000
```

<MultipleChoice>

On January 1, Year 1, Grizzly Inc., a public business entity, acquired 70% of the voting stock of Kodiak Corp. for \$560,000 in cash. The fair value of the noncontrolling interest was \$240,000. Kodiak's identifiable net assets had a book value of \$500,000 and a fair value of \$650,000. Grizzly's annual impairment tests in Year 1 and Year 2 found no impairment. What amount should Grizzly report as goodwill in its December 31, Year 2, consolidated balance sheet?

- \$105,000
  > This compares Grizzly's \$560,000 price with only its 70% share of Kodiak's identifiable net assets, leaving out the noncontrolling interest's share of goodwill. U.S. GAAP measures the noncontrolling interest at fair value, so goodwill is recognized for all of Kodiak.
- \$120,000
  > This amortizes goodwill over 10 years. That is an accounting alternative for private companies and not-for-profit entities; a public business entity does not amortize goodwill.
- [o] \$150,000
  > The \$560,000 consideration plus the \$240,000 noncontrolling interest, less the \$650,000 fair value of Kodiak's identifiable net assets. With no impairment, goodwill is unchanged.
- \$300,000
  > This measures goodwill against the book value of Kodiak's net assets. Goodwill is the excess over their fair value; the \$150,000 by which fair value exceeds book value goes to the individual assets.

Goodwill is (\$560,000 + \$240,000) - \$650,000 = \$150,000. It is recorded in the consolidation worksheet each year as part of the investment elimination, and it stays at \$150,000: a public business entity does not amortize goodwill but tests it for impairment, and the tests found none. (Impairment testing itself is a BAR topic.)

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. acquired 80% of the voting stock of Sloth Security for \$340,000 in cash. The fair value of the noncontrolling interest was \$85,000. Grizzly first measured Sloth's identifiable net assets at a fair value of \$540,000. Because the price looked like a bargain, Grizzly reassessed its measurements and found a \$40,000 warranty obligation for past sales that Sloth had assumed but not recorded. The carrying amount of Sloth's net assets was \$380,000. What amount should Grizzly recognize as a gain on bargain purchase?

- [o] \$75,000
  > After the reassessment, the identifiable net assets are worth \$500,000, which exceeds the \$425,000 of consideration and noncontrolling interest by \$75,000.
- \$115,000
  > This uses the fair value before the reassessment. The warranty obligation is a liability assumed in the combination, so it reduces the identifiable net assets to \$500,000.
- \$120,000
  > This is the excess of the net assets' fair value over Sloth's carrying amount. That excess is the step-up to fair value; the gain compares fair value with the consideration plus the noncontrolling interest.
- \$160,000
  > This compares Grizzly's \$340,000 price with 100% of Sloth's identifiable net assets and leaves out the \$85,000 noncontrolling interest.

A bargain purchase arises when the fair value of the identifiable net assets exceeds the consideration transferred plus the fair value of the noncontrolling interest. Before recognizing a gain, the acquirer reassesses whether it has identified all assets acquired and liabilities assumed, and here it found an unrecorded \$40,000 obligation. Identifiable net assets are \$540,000 - \$40,000 = \$500,000, and the gain is \$500,000 - (\$340,000 + \$85,000) = \$75,000, recognized in earnings on the acquisition date. Sloth's carrying amount plays no part.

</MultipleChoice>

---

## Example: Acquisition with a Noncontrolling Interest {/* #example-acquisition-with-a-noncontrolling-interest */}

Bear Co. acquires 80% of Polar Co. on January 1 for **\$640,000** of consideration. The fair value of the 20% NCI is **\$160,000**. Polar Co.'s balances at acquisition are:

| Account | Book Value | Fair Value |
|---|--:|--:|
| Total assets | \$700,000 | \$850,000 |
| Total liabilities | \$200,000 | \$200,000 |
| **Net assets** | **\$500,000** | **\$650,000** |

Polar Co.'s book equity consists of common stock of \$100,000, additional paid-in capital (APIC) of \$150,000, and retained earnings of \$250,000, a total of \$500,000.

Goodwill is:

$$
\text{Goodwill} = (\$640{,}000 + \$160{,}000) - \$650{,}000 = \$150{,}000
$$

The assets must also be stepped up from book value to fair value: \$850,000 - \$700,000 = \$150,000. Assume \$50,000 of that step-up is a customer relationship intangible that Polar never recorded (internally developed intangibles are not on the acquiree's books), and \$100,000 relates to Polar's equipment.

<MultipleChoice>

On January 1, Year 1, Bear Co. acquired 80% of the voting stock of Polar Co. for \$720,000 in cash. The fair value of the 20% noncontrolling interest was \$180,000. On that date, Bear's own equipment had a carrying amount of \$900,000, and Polar's equipment had a carrying amount of \$300,000 and a fair value of \$380,000. What amount should Bear report as equipment in its consolidated balance sheet immediately after the acquisition?

- \$1,200,000
  > This adds the two carrying amounts. Polar's equipment is measured at its acquisition-date fair value, not at Polar's book value.
- \$1,204,000
  > This includes only Bear's 80% share of Polar's equipment at fair value. Consolidation brings in all of a subsidiary's assets, and the noncontrolling interest's share is shown in equity.
- \$1,264,000
  > This steps Polar's equipment up for only Bear's 80% share of the \$80,000 excess over book value. Under U.S. GAAP, the subsidiary's assets are stepped up to 100% of fair value.
- [o] \$1,280,000
  > Bear's equipment at its \$900,000 carrying amount plus all of Polar's equipment at its \$380,000 fair value, even though Bear owns only 80% of Polar.

Because Bear controls Polar, the consolidated balance sheet includes all of Polar's assets, not 80% of them, and the acquisition method measures them at their full fair value. Polar's equipment is stepped up by \$80,000 to \$380,000, and consolidated equipment is \$900,000 + \$380,000 = \$1,280,000. The noncontrolling interest's 20% claim appears in equity at its \$180,000 fair value, which together with Bear's \$720,000 measures 100% of Polar.

</MultipleChoice>

### The Elimination Entry {/* #the-elimination-entry */}

In the consolidation workpapers, the parent's investment account is replaced with the subsidiary's assets and liabilities at fair value. The entry is often remembered as **CAR IN BIG**:

| Letter | Action | Side |
|---|---|---|
| **C** | Eliminate subsidiary **Common stock** | Debit |
| **A** | Eliminate subsidiary **APIC** | Debit |
| **R** | Eliminate subsidiary **Retained earnings** | Debit |
| **I** | Eliminate the parent's **Investment** account | Credit |
| **N** | Record the **Noncontrolling interest** at fair value | Credit |
| **B** | Adjust net assets from **Book value** to 100% fair value | Debit (credit if FV is below book) |
| **I** | Record **Identifiable intangibles** at fair value | Debit |
| **G** | Record **Goodwill** | Debit |

```journal
Dr. Common stock (Polar)[e]    100,000
Dr. APIC (Polar)[e]            150,000
Dr. Retained earnings (Polar)[e]  250,000
Dr. Equipment step-up[a]       100,000
Dr. Customer relationships[a]   50,000
Dr. Goodwill[a]                150,000
    Cr. Investment in Polar[a]         640,000
    Cr. Noncontrolling interest[e]     160,000
```

The debits total \$800,000, the **full (100%) fair value** of Polar: the parent's \$640,000 plus the NCI's \$160,000. That is also the fair value of the identifiable net assets (\$650,000) plus goodwill (\$150,000), a quick way to check your entry.

Because the entry removes all of Polar's equity accounts, the consolidated balance sheet on the acquisition date shows Bear's own equity (including any shares Bear issued to pay for Polar) plus the \$160,000 NCI, presented within equity. Consolidated retained earnings is Bear's alone: Polar's earnings before the acquisition were earned for its former owners, not for the group. U.S. GAAP measures the NCI at its acquisition-date fair value, so goodwill includes the NCI's share. IFRS also allows the NCI to be measured at its proportionate share of the identifiable net assets (here 20% × \$650,000 = \$130,000), which leaves the NCI's share of goodwill unrecorded.

<MultipleChoice>

On January 1, Year 1, Bear Co. acquired 75% of the voting stock of Polar Co. for \$600,000 in cash. The fair value of the noncontrolling interest was \$200,000, and the fair value of Polar's identifiable net assets was \$700,000. Immediately before the acquisition, the stockholders' equity of the two companies was:

| | Bear Co. | Polar Co. |
|---|---:|---:|
| Common stock | \$500,000 | \$100,000 |
| Retained earnings | 900,000 | 300,000 |
| Total stockholders' equity | 1,400,000 | 400,000 |

What amount should Bear report as total equity in its consolidated balance sheet immediately after the acquisition?

- \$1,400,000
  > This is Bear's equity alone. The noncontrolling interest is the claim of Polar's other owners and is presented within consolidated equity, not as a liability or outside equity.
- \$1,575,000
  > This measures the noncontrolling interest at 25% of Polar's identifiable net assets (\$175,000), an option under IFRS. U.S. GAAP measures it at its \$200,000 acquisition-date fair value.
- [o] \$1,600,000
  > Bear's \$1,400,000 of equity plus the \$200,000 noncontrolling interest at fair value. Polar's own equity is eliminated against Bear's investment.
- \$1,800,000
  > This adds Polar's \$400,000 of book equity instead of the noncontrolling interest. The elimination entry removes all of the subsidiary's equity accounts.

Bear paid cash, so its own equity is unchanged at \$1,400,000. In consolidation, Polar's common stock and retained earnings are eliminated against Bear's \$600,000 investment, and the noncontrolling interest is recorded at its \$200,000 fair value, within equity. Consolidated equity is \$1,400,000 + \$200,000 = \$1,600,000, and consolidated retained earnings is Bear's \$900,000 alone. The elimination entry also steps Polar's net assets up by \$300,000 to fair value and records \$100,000 of goodwill (\$600,000 + \$200,000 - \$700,000):

```journal
Jan 1, Year 1
Dr. Common stock (Polar)[e] 100,000
Dr. Retained earnings (Polar)[e] 300,000
Dr. Net assets step-up[a] 300,000
Dr. Goodwill[a] 100,000
    Cr. Investment in Polar[a] 600,000
    Cr. Noncontrolling interest[e] 200,000
```

</MultipleChoice>

---

## Identifiable Intangible Assets {/* #identifiable-intangible-assets */}

The acquirer recognizes an intangible asset **separately from goodwill** if it meets either of two criteria:

- **Contractual-legal criterion:** the asset arises from contractual or legal rights, whether or not it can be separated from the business.
- **Separability criterion:** the asset can be sold, transferred, licensed, rented, or exchanged on its own.

| Intangible Asset | Criterion Met |
|---|---|
| Patents, trademarks, and registered trade names | Contractual-legal |
| Customer contracts and the related relationships | Contractual-legal |
| Non-compete agreements and licenses | Contractual-legal |
| Customer lists | Separability |
| Unpatented technology and databases | Separability |

In-process research and development acquired in a business combination is also recognized at fair value, as an indefinite-lived intangible until the project is completed or abandoned.

Items that meet neither criterion are not recognized separately; their value is part of goodwill. The most common are an **assembled workforce**, the **synergies** the acquirer expects from combining the businesses, and **potential contracts** the acquiree is still negotiating at the acquisition date.

<MultipleChoice>

When Bear Co. acquired all of the stock of Polar Co., Polar had the following items, none of which it had recorded in its own books. Which of them should Bear report as an intangible asset separate from goodwill in its consolidated balance sheet?

- Polar's assembled and trained workforce of 200 employees
  > An assembled workforce is not an identifiable asset: it arises from no contract and cannot be sold on its own, so its value is part of goodwill.
- Cost savings Bear expects from combining the two companies
  > Expected synergies are a classic part of goodwill. They are not an asset Polar owns, and they cannot be separated from the combined business.
- Contracts Polar was negotiating with new customers at the acquisition date
  > Potential contracts are not assets at the acquisition date, so whatever value they have is part of goodwill.
- [o] Polar's list of customers, which could be sold or licensed
  > A customer list meets the separability criterion: it could be sold, licensed, or exchanged on its own, so it is recognized at fair value apart from goodwill.

In consolidation, an intangible asset of the acquiree is recognized separately from goodwill if it arises from contractual or legal rights or is separable. A customer list is separable, so it is recognized even though Polar never recorded it. An assembled workforce, expected synergies, and contracts still under negotiation meet neither criterion and are part of goodwill.

</MultipleChoice>

---

## Acquisition-Related Costs {/* #acquisition-related-costs */}

Costs incurred to complete the acquisition, such as finder's fees, advisory, legal, and accounting fees, and due diligence costs, are **expensed as incurred**. They are not part of the consideration transferred and never become part of goodwill.

Bear Co. pays \$25,000 of legal and advisory fees related to the acquisition:

```journal
Dr. Acquisition expense[x]      25,000
    Cr. Cash[a]                         25,000
```

The one exception is the cost of issuing the debt or equity securities used to pay for the acquisition. Those costs follow the related standard: debt issue costs reduce the carrying amount of the debt, and stock issue costs reduce APIC.

<MultipleChoice>

On January 1, Year 1, Bear Co. acquired all of the outstanding stock of Polar Co. by issuing 20,000 shares of its \$1 par common stock, which had a fair value of \$40 per share. Bear paid \$35,000 of legal and advisory fees for the acquisition and \$15,000 to register and issue the shares. By what amount should Bear's additional paid-in capital increase as a result of the acquisition?

- \$730,000
  > This also deducts the \$35,000 of legal and advisory fees. Those are acquisition-related costs, expensed as incurred; only the costs of issuing the shares reduce additional paid-in capital.
- [o] \$765,000
  > The shares' \$800,000 fair value, less the \$20,000 of par value credited to common stock and the \$15,000 cost of issuing the shares.
- \$780,000
  > This ignores the registration and issue costs. Costs of issuing equity securities reduce additional paid-in capital; they are not an expense or part of the investment.
- \$785,000
  > This credits the shares' whole fair value, less the issue costs, to additional paid-in capital. The \$20,000 par value of the 20,000 shares is credited to common stock.

Bear records its investment at the \$800,000 fair value of the shares issued, crediting \$20,000 to common stock and \$780,000 to additional paid-in capital. The \$15,000 cost of registering and issuing the shares reduces additional paid-in capital to \$765,000. The \$35,000 of legal and advisory fees is an acquisition-related cost, expensed in Year 1 and never part of the investment or goodwill.

```journal
Jan 1, Year 1
Dr. Investment in Polar[a] 800,000
Dr. Acquisition expense[x] 35,000
    Cr. Common stock[e] 20,000
    Cr. Additional paid-in capital[e] 765,000
    Cr. Cash[a] 50,000
```

</MultipleChoice>

---

## Later Adjustments: A Preview of BAR {/* #later-adjustments-a-preview-of-bar */}

Two features of ASC 805 can change the acquisition-date numbers after the deal closes. They are covered fully in BAR, but the basic rules are short.

**Contingent consideration**, such as an earn-out tied to future revenue targets, is measured at **fair value** on the acquisition date and included in the consideration transferred. If it is classified as a liability, it is remeasured to fair value each period, with changes reported in **earnings**, not goodwill. If it is classified as equity, it is not remeasured.

**Measurement period adjustments** fix provisional amounts. The acquirer has up to **one year** from the acquisition date to finalize its accounting for facts and circumstances that existed at that date. An adjustment, for example discovering that an acquired building was undervalued, usually changes goodwill. It is recorded in the period it is determined, without restating prior periods, and includes any catch-up effect on earnings, such as extra depreciation since the acquisition date.
