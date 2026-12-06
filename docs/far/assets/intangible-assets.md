---
uid: far-intangible-assets
---

# Intangible Assets

Intangible assets are **long-lived assets without physical substance**: patents, copyrights, trademarks, franchises, software licenses, and goodwill. For many modern companies they are worth more than all the property and equipment on the balance sheet, yet many of the most valuable ones, such as a brand built over decades, never appear there at all. The accounting turns on two questions. Was the intangible **purchased** or **developed internally**? And is its useful life **finite** or **indefinite**? FAR focuses on finite-lived intangibles, purchased software, and cloud computing arrangements; goodwill impairment, other indefinite-lived intangibles, internally developed software, and research and development are covered in more depth in BAR. This chapter covers recognition, amortization, impairment, software and cloud computing, and a few special cases.

## Recognizing Intangible Assets {/* #recognizing-intangible-assets */}

Common intangibles and their typical lives:

| Intangible                 | Description                                                                                   | Typical Life                     |
| -------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------- |
| **Patent**                 | Exclusive right to manufacture, use, or sell an invention                                     | Legal: 20 years                  |
| **Copyright**              | Exclusive right to reproduce and sell artistic or literary works                              | Legal: creator's life + 70 years |
| **Trademark or trade name** | Symbol, word, or phrase identifying a product or company                                     | Often indefinite (renewable)     |
| **Franchise or license**   | Right to operate under another company's brand, or to use its property                        | Contract term                    |
| **Goodwill**               | Excess of the price paid for a business over the fair value of its net identifiable assets    | Indefinite                       |

Whether an intangible is recognized depends mainly on how it was obtained:

| Source                                                          | Treatment                                                                |
| --------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Purchased** from a third party                                 | Capitalize at cost, including costs to get it ready for use               |
| **Acquired in a business combination**                           | Recognize identifiable intangibles at fair value, apart from goodwill    |
| **Internally developed**                                        | Generally **expensed as incurred**, including research and development (R&D), advertising, and employee training |

The logic for expensing internally developed intangibles is that their costs are hard to separate from the cost of running the business. Under ASC 350-30, costs of developing, maintaining, or restoring intangibles that are not specifically identifiable, that have indeterminate lives, or that are inherent in a continuing business are expensed as incurred. That is why internally generated **goodwill**, **brands**, and **customer lists** are never capitalized under U.S. generally accepted accounting principles (GAAP). The direct costs of obtaining legal protection for an internally developed intangible, such as the legal and registration fees for a patent, are capitalized. So are the legal costs of successfully defending a patent; if the defense fails, the costs are expensed and the patent is written off.

<MultipleChoice>

Panda Industries incurred each of the following costs in Year 2. Which of them should Panda capitalize as an intangible asset?

- Salaries of engineers who designed a new product in Panda's laboratory
  > These are research and development costs, which are expensed as incurred, even when the work leads to a valuable product or patent.
- Costs of a campaign to build a customer list for Panda's new product line
  > A customer list that Panda develops internally is never capitalized. Only a customer list bought from a third party or acquired in a business combination is recognized.
- [o] Legal and filing fees to obtain a patent on a process Panda developed
  > The direct costs of obtaining legal protection for an internally developed intangible, such as patent legal and registration fees, are capitalized as the cost of the patent.
- Costs of opening a new sales office in another state
  > These are start-up costs, which are expensed as incurred for financial reporting, even though tax law allows part of them to be amortized.

Internally developed intangibles are generally expensed as incurred, because their costs are hard to separate from the cost of running the business. The exception is the direct cost of securing legal rights, such as the fees to register a patent, which Panda capitalizes and amortizes over the shorter of the patent's useful life and its legal life.

</MultipleChoice>

<MultipleChoice>

Panda Industries' patent had a cost of \$150,000 and accumulated amortization of \$60,000 at December 31, Year 2, after Year 2 amortization was recorded. During Year 2, Panda paid \$25,000 in legal fees to defend the patent against a competitor's claim that it was invalid. On December 31, Year 2, the court ruled the patent invalid, and Panda does not plan to appeal. What amount should Panda report as the patent, net of accumulated amortization, in its December 31, Year 2, balance sheet?

- [o] \$0
  > The defense failed, so the patent no longer gives Panda an exclusive right. Panda writes off its \$90,000 carrying amount and expenses the \$25,000 of legal fees.
- \$25,000
  > This writes off the patent but keeps the legal fees as an asset, as if patent legal costs were always capitalized. The costs of defending a patent are capitalized only when the defense succeeds.
- \$90,000
  > This expenses the legal fees but keeps the patent on the books. A patent ruled invalid has no future benefit, so its carrying amount is written off.
- \$115,000
  > This capitalizes the legal fees and keeps the patent, the treatment for a successful defense. Here the defense failed.

The legal costs of a successful defense are capitalized because they protect a right that still has value. When the defense fails, the costs are expensed and the patent is written off. Panda charges \$115,000 to Year 2 income: the \$25,000 of legal fees and a \$90,000 loss on the patent (\$150,000 - \$60,000).

```journal
Dec 31, Year 2
Dr. Accumulated amortization (patent)[ca] 60,000
Dr. Loss on patent write-off[lo] 90,000
    Cr. Patent[a] 150,000
```

</MultipleChoice>

## Finite-Lived Intangibles: Amortization {/* #finite-lived-intangibles-amortization */}

A finite-lived intangible is amortized over the **shorter of** its economic life and its legal life. Use the **straight-line method** unless another pattern better reflects how the benefits are used up. Intangibles usually have no residual value, so the entire cost is generally amortized.

$$
\text{Amortization period} = \min(\text{Economic life},\; \text{Legal life})
$$

Bear Co. acquires a patent from an independent inventor for \$120,000 and pays \$5,000 in legal fees to register it:

```journal
Dr. Patent[a]                        125,000
    Cr. Cash[a]                          125,000
```

The patent has 16 years remaining on its legal life, but Bear expects the technology to be useful for only 8 years, so the amortization period is 8 years:

$$
\text{Annual amortization} = \frac{\$125{,}000}{8} = \$15{,}625
$$

```journal
Dr. Amortization expense[x]          15,625
    Cr. Accumulated amortization (patent)[ca]  15,625
```

Many companies credit the patent account directly instead of using accumulated amortization; either presentation is acceptable. If Bear later concludes the useful life is shorter or longer, it amortizes the remaining carrying amount over the revised remaining life. That is a change in estimate, applied prospectively.

<MultipleChoice>

On January 1, Year 1, Bear Co. bought a patent for \$240,000. The patent had 12 years of legal life remaining, but Bear expected it to provide benefits for only 8 years. On January 1, Year 3, Bear paid \$54,000 in legal fees to successfully defend the patent against an infringement claim. Bear's estimate of the patent's useful life did not change. Bear amortizes the patent on a straight-line basis with no residual value. What amount should Bear report as patent amortization expense for Year 3?

- \$25,400
  > This amortizes over the 12-year legal life: \$200,000 left at January 1, Year 3, plus \$54,000, spread over 10 years. A patent is amortized over the shorter of its legal life and its useful life, which is 8 years.
- \$30,000
  > This expenses the defense costs and keeps amortizing only the original cost (\$240,000 ÷ 8). The legal costs of a successful patent defense are capitalized.
- \$36,750
  > This adds the defense costs but amortizes them over the full 8-year life (\$54,000 ÷ 8 = \$6,750). Only 6 years of the patent's useful life remain at January 1, Year 3.
- [o] \$39,000
  > The carrying amount at January 1, Year 3, is \$180,000 (\$240,000 less two years at \$30,000), and the \$54,000 of defense costs raises it to \$234,000, amortized over the remaining 6 years.

Bear amortizes the patent over its 8-year useful life, the shorter of the useful and legal lives: \$30,000 a year for Years 1 and 2, leaving \$180,000. The successful defense costs are added to the patent, giving \$234,000, which is amortized over the 6 years that remain: \$234,000 ÷ 6 = \$39,000. Had the defense failed, Bear would have expensed the legal fees and written the patent off.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Bear Co. bought a patent for \$96,000. The patent had 15 years of legal life remaining, and Bear expected it to provide benefits for 8 years. Bear amortizes the patent on a straight-line basis with no residual value. On January 1, Year 4, Bear decided to replace the patented process sooner than planned and revised the patent's remaining useful life to 3 years. The patent's carrying amount is recoverable. What amount should Bear report as patent amortization expense for Year 4?

- \$12,000
  > This keeps the original amortization (\$96,000 ÷ 8). A revised useful life changes amortization from the date of the revision.
- [o] \$20,000
  > The carrying amount at January 1, Year 4, is \$60,000 (\$96,000 less three years at \$12,000), amortized over the 3 years that remain.
- \$28,000
  > This applies the revised 6-year total life from the start and catches up the difference in Year 4: \$16,000 for Year 4 plus \$12,000 for Years 1 to 3. A change in estimate is applied prospectively, with no catch-up.
- \$32,000
  > This spreads the original \$96,000 cost over the 3 remaining years, ignoring the \$36,000 already amortized. Only the remaining carrying amount is left to amortize.

A change in useful life is a change in estimate, applied prospectively. Bear amortized \$12,000 a year for Years 1 through 3 over the 8-year useful life, the shorter of the useful and legal lives, leaving \$60,000. From Year 4, that amount is spread over the 3 remaining years: \$60,000 ÷ 3 = \$20,000. Earlier years are not restated.

</MultipleChoice>

## Impairment of Finite-Lived Intangibles {/* #impairment-of-finite-lived-intangibles */}

Finite-lived intangibles follow the **same two-step test** as property, plant, and equipment (PP&E) under Accounting Standards Codification (ASC) 360. When a triggering event suggests the carrying amount may not be recoverable, compare the carrying amount with the **undiscounted** future cash flows. If the cash flows are lower, write the asset down to **fair value**.

Grizzly Inc. holds a patent with a carrying amount of \$80,000. After a competitor's breakthrough, expected undiscounted future cash flows are \$60,000 and fair value is \$45,000. The patent fails the recoverability test (\$60,000 is less than \$80,000), so the loss is \$35,000 (\$80,000 - \$45,000):

```journal
Dr. Impairment loss[lo]               35,000
    Cr. Accumulated amortization (patent)[ca]  35,000
```

The \$45,000 becomes the new cost basis and is amortized over the remaining useful life. Under U.S. GAAP, impairment losses on intangibles held for use are **never reversed**.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. bought a patent for \$180,000. The patent had 15 years of legal life remaining, and Grizzly expected it to provide benefits for 10 years. Grizzly amortizes the patent on a straight-line basis with no residual value. At December 31, Year 3, a competitor's new product led Grizzly to test the patent for recoverability. It estimated undiscounted future cash flows from the patent of \$130,000 and a fair value of \$110,000. What amount, if any, should Grizzly report as an impairment loss on the patent in its Year 3 income statement?

- [o] \$0
  > After three years of amortization at \$18,000, the carrying amount is \$126,000. The undiscounted cash flows of \$130,000 exceed it, so the patent passes the recoverability test, and no loss is recognized.
- \$16,000
  > This writes the patent down to fair value (\$126,000 - \$110,000) without first applying the recoverability test. A loss is recognized only when the undiscounted cash flows are less than the carrying amount.
- \$34,000
  > This tests the carrying amount before Year 3 amortization (\$144,000), which the cash flows do not recover. The test applies to the carrying amount at December 31, Year 3, after the year's amortization.
- \$70,000
  > This compares fair value with the patent's original cost. The recoverability test and any loss use the carrying amount, cost less accumulated amortization.

The patent is amortized over the shorter of its useful and legal lives, 10 years, at \$18,000 a year, so its carrying amount at December 31, Year 3, is \$126,000. Because the undiscounted future cash flows (\$130,000) exceed that amount, the carrying amount is recoverable, and Grizzly recognizes no impairment loss, even though fair value is lower. Grizzly continues to amortize the \$126,000 over the remaining 7 years.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. bought a patent for \$90,000 and began amortizing it on a straight-line basis over its 9-year useful life, which is shorter than its legal life. At December 31, Year 4, after recording Year 4 amortization, Grizzly tested the patent for recoverability because sales of the patented product had fallen. The patent's undiscounted future cash flows were \$45,000, its fair value was \$35,000, and its remaining useful life was still 5 years. By December 31, Year 5, its fair value had recovered to \$48,000. What amount should Grizzly report as the carrying amount of the patent in its December 31, Year 5, balance sheet?

- \$25,000
  > This keeps amortizing at the original \$10,000 a year. After the write-down, the \$35,000 new basis is amortized over the 5 remaining years, \$7,000 a year.
- [o] \$28,000
  > The patent is written down to its \$35,000 fair value at December 31, Year 4, and Year 5 amortization of \$7,000 (\$35,000 ÷ 5) leaves \$28,000.
- \$36,000
  > This writes the patent down to its \$45,000 of undiscounted cash flows. Those cash flows only decide whether the patent is impaired; the write-down is to fair value.
- \$48,000
  > This writes the patent back up to its recovered fair value. Under U.S. GAAP, an impairment loss on an intangible held for use is never reversed.

At December 31, Year 4, the carrying amount is \$50,000 (\$90,000 less four years at \$10,000). The undiscounted cash flows of \$45,000 do not recover it, so Grizzly writes the patent down to its \$35,000 fair value, a \$15,000 loss. The \$35,000 becomes the new cost basis, amortized over the 5 remaining years at \$7,000 a year, and the later recovery in fair value is not recognized.

</MultipleChoice>

## Indefinite-Lived Intangibles and Goodwill {/* #indefinite-lived-intangibles-and-goodwill */}

An intangible has an **indefinite** life when no legal, regulatory, contractual, competitive, or economic factor limits the period over which it will generate cash flows. Examples include a trademark the entity intends and is able to renew indefinitely and a broadcast license that can be renewed at little cost. Indefinite-lived intangibles are **not amortized**. Instead, they are tested for impairment **at least annually**, and more often if a triggering event occurs, by comparing carrying amount with fair value (after an optional qualitative assessment). Each period the entity also reassesses whether the life is still indefinite; if it has become finite, the entity tests the asset for impairment and then amortizes it over its remaining useful life. An impairment loss alone does not make the life finite: an impaired trademark is written down to fair value and keeps being tested, not amortized, unless something now limits its life.

**Goodwill** arises only in a **business combination**, when the price paid exceeds the fair value of the identifiable net assets acquired:

$$
\text{Goodwill} = \text{Consideration transferred} - \text{Fair value of identifiable net assets}
$$

If Panda Industries pays \$2,000,000 for a business whose identifiable assets have a fair value of \$2,800,000 and whose liabilities have a fair value of \$1,200,000, the identifiable net assets are \$1,600,000 and goodwill is \$400,000.

Goodwill is not amortized by public companies. It is tested for impairment at the reporting unit level at least annually, and any loss is limited to the goodwill balance and never reversed. Private companies may elect to amortize goodwill on a straight-line basis over 10 years or less. The details of goodwill and indefinite-lived intangible impairment testing are BAR topics; see [Indefinite-Lived Intangible Assets](../../bar/technical-accounting-assets-and-revenue/indefinite-lived-intangible-assets.md).

<MultipleChoice>

Bear Co., a public business entity, reported each of the following assets at December 31, Year 1, without amortizing it. Which of them should Bear begin to amortize in Year 2?

- Goodwill recognized when Bear acquired a business in Year 1
  > A public business entity does not amortize goodwill. It tests goodwill for impairment at least annually; only private companies may elect to amortize it.
- A broadcast license it can renew at little cost and intends to renew indefinitely
  > No legal, regulatory, or economic factor limits the period over which the license will produce cash flows, so it remains indefinite-lived and is not amortized.
- A trademark whose fair value fell below its carrying amount during Year 2
  > A decline in fair value calls for an impairment loss, which writes the trademark down to fair value. It does not by itself limit the trademark's life, so the trademark is still not amortized.
- [o] A trademark that a new competitor now limits to five more years of cash flows
  > The annual reassessment shows that competition now limits the trademark's life, so it is finite-lived. Bear tests it for impairment and then amortizes it over the five years that remain.

Indefinite-lived intangibles are not amortized, but each period the entity reassesses whether the life is still indefinite. Once a legal, regulatory, contractual, competitive, or economic factor limits the life, the asset is finite-lived: it is tested for impairment and then amortized prospectively over its remaining useful life.

</MultipleChoice>

## Purchased Software {/* #purchased-software */}

Software that a company buys or licenses from a vendor to run its own business is **internal-use software** (ASC 350-40), an intangible asset. Its cost includes the purchase or license price and the external costs of getting the software ready for use, such as installation, configuration, coding, and testing. Training and data conversion are expensed as incurred, because they prepare the company's people and records, not the software. The capitalized cost is amortized on a straight-line basis over the software's estimated useful life, starting when the software is ready for its intended use, and it is tested for impairment like other long-lived assets.

Polar Co. buys a perpetual license for warehouse software for \$60,000. It pays a consultant \$15,000 to configure and test the software, spends \$5,000 training employees, and spends \$3,000 converting old data. It capitalizes \$75,000 (\$60,000 + \$15,000) and expenses the \$8,000 of training and data conversion:

```journal
Dr. Software[a]                       75,000
Dr. Training and data conversion expense[x]  8,000
    Cr. Cash[a]                           83,000
```

Over a five-year useful life, annual amortization is \$15,000 (\$75,000 ÷ 5).

Software a company **develops** itself, whether for internal use or for sale to customers, follows separate capitalization rules (ASC 350-40 and ASC 985-20) that are tested in BAR; see [Internally Developed Software](../../bar/technical-accounting-assets-and-revenue/internally-developed-software.md).

<MultipleChoice>

On March 1, Year 2, Polar Co. bought a perpetual license for accounting software to use in its own business for \$90,000. It paid an outside consultant \$30,000 to install and configure the software and \$6,000 to test it, spent \$8,000 training employees, and spent \$4,000 converting data from its old system. The software was ready for its intended use on July 1, Year 2. Polar amortizes software on a straight-line basis over five years with no residual value. What amount should Polar report as the carrying amount of the software in its December 31, Year 2, balance sheet?

- \$100,800
  > This takes a full year of amortization (\$25,200). Amortization begins when the software is ready for its intended use, July 1, so Year 2 has six months.
- \$105,000
  > This starts amortization on March 1, when Polar bought the license. Amortization begins when the software is ready for use, so the four months of installation and testing are not included.
- [o] \$113,400
  > Polar capitalizes \$126,000 (\$90,000 + \$30,000 + \$6,000) and amortizes it for six months: \$126,000 ÷ 5 × 6/12 = \$12,600.
- \$124,200
  > This capitalizes the training and data conversion, for a cost of \$138,000 less \$13,800 of amortization. Training and data conversion are expensed as incurred, because they prepare Polar's people and records, not the software.

The cost of purchased internal-use software is the license price plus the external costs of getting the software ready for use: \$90,000 + \$30,000 + \$6,000 = \$126,000. The \$8,000 of training and \$4,000 of data conversion are expensed. Amortization of \$25,200 a year starts July 1, so Year 2 bears \$12,600, and the carrying amount is \$113,400.

</MultipleChoice>

## Cloud Computing Arrangements {/* #cloud-computing-arrangements */}

Many companies no longer install software at all. They pay a vendor a subscription to use software hosted on the vendor's servers. The first question in a **cloud computing arrangement (CCA)** is whether the company has bought a software license or a service:

- If the customer has the contractual right to take possession of the software at any time without significant penalty, **and** it is feasible for the customer to run the software on its own hardware (or a third party's), the arrangement includes a **software license**. The customer accounts for the license as purchased internal-use software, as above.
- Otherwise, the arrangement is a **service contract**. The subscription fees are expensed as the service is received.

Even in a service contract, the customer often pays significant **implementation costs** to configure and integrate the hosted software. Under ASU 2018-15, the customer applies the internal-use software stage model to those costs:

| Stage | Treatment |
|-------|-----------|
| **Preliminary project stage** (evaluating alternatives, selecting a vendor) | Expense |
| **Application development stage** (configuration, integration, testing) | **Capitalize** |
| **Post-implementation and operation stage** (training, maintenance) | Expense |

Capitalized implementation costs are **not** an intangible asset. They are presented in the same balance sheet line as prepaid hosting fees, amortized on a straight-line basis over the term of the hosting arrangement (including renewals the customer is reasonably certain to exercise), and the amortization is presented in the same income statement line as the hosting fees. Amortization begins when the hosted software, or a module of it, is ready for its intended use and runs to the end of that term. They are tested for impairment under the same long-lived asset model as purchased software.

Kodiak Partners signs a three-year hosting arrangement that is a service contract. It spends \$6,000 evaluating vendors, \$36,000 configuring and testing the hosted software, and \$4,000 training staff. Kodiak expenses the \$10,000 of evaluation and training costs and capitalizes \$36,000:

```journal
Dr. Prepaid hosting implementation costs[a] 36,000
    Cr. Cash[a]                                 36,000
```

Each year it amortizes \$12,000 (\$36,000 ÷ 3) to the same expense line as its hosting fees:

```journal
Dr. Hosting service expense[x]          12,000
    Cr. Prepaid hosting implementation costs[a] 12,000
```

:::note[Coming change: ASU 2025-06]

ASU 2025-06 removes the project stages from the internal-use software guidance, including for CCA implementation costs. Capitalization will start when management has authorized and committed to funding the project and it is probable that the project will be completed and the software will perform its intended function. ASU 2025-06 is eligible for testing starting January 1, 2028. Through December 31, 2027, the stage model above is the tested rule.

:::

<MultipleChoice>

On January 1, Year 2, Polar Co. signed a three-year agreement to use a vendor's hosted inventory software. The agreement is a service contract: Polar has no right to take possession of the software. Polar incurred the following costs related to the arrangement:

| Cost | Amount |
|---|---:|
| Consultant's evaluation of competing vendors, before Polar chose this one | \$15,000 |
| Configuring the hosted software and integrating it with Polar's systems | 60,000 |
| Testing the configured software before go-live | 18,000 |
| Training employees to use the software | 9,000 |
| Monthly hosting fees for Year 2 | 36,000 |

What amount should Polar capitalize as implementation costs of the arrangement?

- [o] \$78,000
  > The configuration and integration (\$60,000) and the testing (\$18,000) are application development stage costs, which are capitalized.
- \$87,000
  > This also capitalizes the \$9,000 of training. Training is a post-implementation cost and is expensed as incurred.
- \$93,000
  > This also capitalizes the \$15,000 evaluation of vendors. Evaluating alternatives and selecting a vendor are preliminary project stage activities, which are expensed.
- \$114,000
  > This also capitalizes the \$36,000 of hosting fees. Fees for the hosting service itself are expensed as the service is received; only implementation costs are capitalized.

A cloud computing arrangement that is a service contract has no software asset, but its implementation costs follow the internal-use software stage model. Polar capitalizes the application development costs, \$60,000 + \$18,000 = \$78,000, as a prepaid asset presented with prepaid hosting fees, and amortizes them over the three-year hosting term, \$26,000 a year, in the same income statement line as the hosting fees.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 2, Bear Co. signed a three-year hosting arrangement for a vendor's software that is a service contract. Bear may renew the arrangement for two more years and, because of its large investment in implementation, is reasonably certain to do so. Bear capitalized \$90,000 of implementation costs, and the hosted software was ready for its intended use on July 1, Year 2. What amount should Bear report as capitalized implementation costs in its December 31, Year 2, balance sheet?

- \$60,000
  > This takes a full year of amortization over the three-year noncancelable term (\$30,000). Amortization starts when the software is ready for use, and the term includes the renewal Bear is reasonably certain to exercise.
- \$72,000
  > This leaves out the renewal and amortizes over the 30 months from July 1, Year 2, to the end of the noncancelable term (\$18,000 for six months). The term includes renewals that Bear is reasonably certain to exercise.
- [o] \$80,000
  > With the renewal, the term runs through December 31, Year 6, so 54 months remain on July 1, Year 2. Six months of amortization is \$10,000 (\$90,000 × 6/54).
- \$81,000
  > This amortizes over five full years from July 1, Year 2 (\$9,000 for six months). The arrangement ends December 31, Year 6, so only 54 months remain when the software is ready for use.

Capitalized implementation costs of a hosting arrangement that is a service contract are amortized on a straight-line basis over the term of the arrangement, including renewals the customer is reasonably certain to exercise, starting when the software is ready for its intended use. Bear's term ends December 31, Year 6, and amortization starts July 1, Year 2, so 54 months remain: \$90,000 × 6/54 = \$10,000, leaving \$80,000, presented with prepaid hosting fees.

</MultipleChoice>

## Franchises {/* #franchises */}

When a franchisee pays an initial franchise fee, it records an **intangible asset** at the **present value** of the payments and amortizes it over the period of expected benefit, usually the franchise term.

Bear Co. acquires a franchise from a national chain. The initial fee is \$50,000, payable \$10,000 at signing and \$10,000 at the end of each of the next four years. The appropriate discount rate is 8%:

$$
\text{PV of remaining payments} = \$10{,}000 \times 3.3121 = \$33{,}121 \qquad \text{Franchise cost} = \$10{,}000 + \$33{,}121 = \$43{,}121
$$

```journal
Dr. Franchise[a]                      43,121
Dr. Discount on note payable[cl]       6,879
    Cr. Cash[a]                           10,000
    Cr. Note payable[l]                   40,000
```

Over a 20-year franchise term, annual amortization is \$2,156 (\$43,121 ÷ 20). The \$6,879 discount is recognized as interest expense over the four years of the note.

<MultipleChoice>

On January 1, Year 1, Kodiak Corp. bought a 10-year franchise for an initial fee of \$60,000. It paid \$20,000 at signing and signed a non-interest-bearing note for the rest, payable in four annual installments of \$10,000 beginning December 31, Year 1. The appropriate interest rate is 8%. Kodiak also pays the franchisor a continuing fee of 3% of sales, which came to \$15,000 for Year 1. Present value factors at 8% for four periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 3.312127 |
| Present value of an annuity due of \$1 | 3.577097 |

Kodiak amortizes the franchise on a straight-line basis over its term. What amount should Kodiak report for the franchise, net of accumulated amortization, in its December 31, Year 1, balance sheet?

- \$29,809
  > This records only the present value of the note (\$33,121) and amortizes it. The \$20,000 paid at signing is part of the franchise's cost too.
- [o] \$47,809
  > The franchise costs \$53,121 (\$20,000 + \$10,000 × 3.312127), and a year of amortization over 10 years (\$5,312) leaves \$47,809.
- \$50,194
  > This uses the annuity due factor. The first installment is due at the end of the first year, December 31, Year 1, so the installments are an ordinary annuity.
- \$54,000
  > This records the franchise at the \$60,000 total of the payments. A non-interest-bearing note is recorded at its present value; the \$6,879 difference is interest, recognized over the four years of the note.

The initial franchise fee is capitalized at the present value of the payments: \$20,000 + \$10,000 × 3.312127 = \$53,121. Amortization over the 10-year term is \$5,312 a year, so the net franchise is \$47,809 at the end of Year 1. The continuing fee is an expense as sales occur, and the note's discount becomes interest expense, not part of the franchise's amortization.

</MultipleChoice>

## Costs That Are Always Expensed {/* #costs-that-are-always-expensed */}

Two categories of cost look like they create long-term benefits but are expensed as incurred.

**Start-up and organization costs** (ASC 720), such as the costs of opening a new facility or forming a new entity, are expensed as incurred for financial reporting, even though tax law allows part of them to be amortized.

**Research and development costs** (ASC 730) are expensed as incurred, including salaries, materials, contract research performed by others, and a reasonable allocation of indirect costs. Equipment and facilities bought for R&D are capitalized only if they have an **alternative future use**; the depreciation on them is then R&D expense. Items with no alternative future use are expensed when acquired. Intangible R&D acquired in a business combination is the main exception: it is recognized at fair value as an indefinite-lived intangible until the project is completed or abandoned. R&D is covered in depth in BAR; see [Research and Development Costs](../../bar/technical-accounting-assets-and-revenue/research-and-development-costs.md).

<MultipleChoice>

In Year 2, Kodiak Corp. prepared to open a new distribution center, which began operating on January 2, Year 3. Before the opening, Kodiak incurred the following costs:

| Cost | Amount |
|---|---:|
| Conveyor equipment for the center | \$300,000 |
| Training the center's new employees | 40,000 |
| Rent on the building for the months before the opening | 25,000 |

On its tax return, Kodiak will amortize the training and rent over 15 years as start-up costs. Ignore depreciation. What amount should Kodiak report as expense in Year 2 for these costs?

- \$0
  > This defers the start-up costs as an asset, as the tax return does. For financial reporting, start-up costs are expensed as incurred.
- \$25,000
  > This capitalizes the training as a cost of getting the center ready. Training prepares people, not an asset, and it is a start-up cost, expensed as incurred.
- [o] \$65,000
  > The training (\$40,000) and the rent before the opening (\$25,000) are start-up costs, expensed as incurred. The equipment is capitalized.
- \$365,000
  > This treats the equipment as a start-up cost. The cost of buying long-lived assets is capitalized as property, plant, and equipment, even when the assets are bought for a new facility.

Start-up costs, such as training new employees and paying rent before a new facility opens, are expensed as incurred under ASC 720, even though tax law lets them be amortized. The equipment is not a start-up cost: Kodiak capitalizes it as property, plant, and equipment at \$300,000 and depreciates it once it is placed in service.

</MultipleChoice>

## Crypto Assets {/* #crypto-assets */}

A **crypto asset** (such as bitcoin or ether) is a digital asset recorded on a blockchain. Because it is not cash, a financial instrument, or tangible property, it is an **intangible asset**. Under ASC 350-60, added by ASU 2023-08 and eligible for testing since January 1, 2025, a crypto asset is measured at **fair value**, with changes recognized in **net income**, when it meets **all** of the following conditions:

1. It meets the definition of an intangible asset.
2. It does **not** give the holder enforceable rights to underlying goods, services, or other assets.
3. It is created or resides on a distributed ledger based on blockchain or similar technology.
4. It is secured through cryptography.
5. It is fungible.
6. It is **not** created or issued by the reporting entity or its related parties.

Bear Co. holds 5 bitcoin purchased at \$30,000 each. At year-end, the fair value is \$35,000 per bitcoin, an unrealized gain of \$25,000 (5 × \$5,000):

```journal
Dec 31
Dr. Crypto assets[a] 25,000
    Cr. Unrealized gain on crypto assets[g] 25,000
```

Crypto assets measured at fair value are presented separately from other intangibles on the balance sheet, and their remeasurement gains and losses are presented separately from changes in other intangibles in the income statement. A crypto asset that does **not** meet all six conditions, such as a non-fungible token (NFT), follows the general intangible asset guidance: it is carried at cost less impairment.

<MultipleChoice>

At December 31, Year 2, Bear Co. holds each of the following digital assets. Which of them should Bear measure at fair value, with changes in fair value recognized in net income?

- A non-fungible token that represents a piece of digital art
  > An NFT is unique, so it fails the condition that the asset be fungible. It follows the general intangible asset guidance and is carried at cost less impairment.
- Tokens created and issued by one of Bear's related parties
  > A crypto asset created or issued by the reporting entity or its related parties is outside the fair value guidance.
- Tokens that each entitle the holder to redeem one ounce of gold
  > A token that gives its holder an enforceable right to underlying goods or other assets fails the second condition, so it is outside the fair value guidance.
- [o] Bitcoin bought on a crypto exchange as an investment
  > Bitcoin meets all six conditions: it is an intangible asset, gives no claim on underlying assets, resides on a blockchain, is secured through cryptography, is fungible, and was not created by Bear or its related parties.

ASC 350-60 measures a crypto asset at fair value through net income only when it meets all six conditions: it is an intangible asset; it gives no enforceable rights to underlying goods, services, or other assets; it resides on a blockchain or similar distributed ledger; it is secured through cryptography; it is fungible; and it was not created or issued by the entity or its related parties. A holding that fails any condition follows the general intangible asset guidance and is carried at cost less impairment.

</MultipleChoice>

---

## Summary {/* #summary */}

| Category                                    | Amortization                   | Impairment Test                            |
| ------------------------------------------- | ------------------------------ | ------------------------------------------ |
| Finite-lived intangible                     | Shorter of legal and economic life, usually straight-line | Two-step test (same as PP&E); no reversal |
| Indefinite-lived intangible (other than goodwill) | None                     | Compare carrying amount with fair value at least annually |
| Goodwill                                    | None (private company alternative: 10 years or less) | At least annually at the reporting unit level (BAR) |
| Purchased internal-use software             | Straight-line over useful life | Same as PP&E                               |
| CCA implementation costs (service contract) | Straight-line over the hosting term, with hosting expense | Same as PP&E                   |
| R&D and start-up costs                      | Not applicable (expensed as incurred) | Not applicable                      |
| Crypto assets (qualifying)                  | None (fair value through net income) | Not applicable (remeasured each period) |
