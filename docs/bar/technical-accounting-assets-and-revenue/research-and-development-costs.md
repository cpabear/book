---
uid: bar-research-and-development-costs
---

# Research and Development Costs

Companies spend heavily on **research and development (R&D)**, but the future benefit of any single project is uncertain and hard to measure. GAAP responds with a blunt rule in ASC 730: R&D costs are **expensed as incurred**. The interesting questions are at the edges, which costs count as R&D, which assets escape the rule because they have another use, and how R&D performed for others or acquired from others is treated. The 2027 BAR blueprint (Area II, Group E) asks you to identify R&D costs, classify them as expense, and calculate the R&D expense for a period. This chapter covers the general rule, the costs included and excluded, contract and funded R&D, and acquired in-process R&D.

---

## The General Rule {/* #the-general-rule */}

ASC 730 defines the two activities this way:

- **Research** is planned search or critical investigation aimed at discovering new knowledge, in the hope that the knowledge will help develop a new product, service, process, or technique, or significantly improve an existing one.
- **Development** is turning research findings or other knowledge into a plan or design for a new product or process, or for a significant improvement to an existing one, whether it is meant for sale or for the entity's own use.

Typical R&D activities include laboratory research aimed at discovering new knowledge; designing and testing product or process alternatives; designing, building, and testing **preproduction prototypes and models**; designing tools, jigs, molds, and dies that involve **new technology**; and building and operating a **pilot plant** that is not of a scale economically feasible for commercial production.

Research and development are accounted for the same way, so the exam rarely asks you to tell them apart. What matters is whether a cost falls **inside or outside** ASC 730. If it is inside, it is expensed when incurred, and the entity discloses the total R&D cost charged to expense for each period presented.

Only a few R&D-related items ever appear on the balance sheet:

1. Materials, equipment, facilities, and purchased intangibles that have an **alternative future use**.
2. **In-process R&D acquired in a business combination**.
3. Software costs capitalized under the separate software standards (ASC 350-40 for internal-use software and ASC 985-20 for software to be sold; see [Internally Developed Software](./internally-developed-software.md)). For software to be sold, the costs incurred before technological feasibility are R&D expense.

Activities unique to the extractive industries (such as oil and gas exploration) are outside ASC 730.

<MultipleChoice>

Panda Industries incurs each of the following costs in Year 1. Which one should Panda capitalize rather than charge to research and development expense as incurred?

- Building and testing a preproduction prototype of a new kitchen appliance
  > A preproduction prototype comes before commercial production, so designing, building, and testing it is R&D, expensed as incurred.
- [o] Coding software for sale after technological feasibility, before release
  > Costs of producing the product masters of software to be sold, from technological feasibility to general release, are capitalized under ASC 985-20. Only the costs before feasibility are R&D.
- Materials consumed in a pilot plant too small for economical commercial production
  > A pilot plant that is not of a scale economically feasible for commercial production is an R&D activity, and the materials it consumes are R&D expense.
- Equipment built for one experiment, with no alternative future use
  > Equipment with no alternative future use is R&D expense in full when acquired, even if it will physically last for years.

ASC 730 expenses R&D as incurred, and only a few related costs reach the balance sheet: items with an alternative future use, in-process R&D acquired in a business combination, and software costs capitalized under the software standards. Coding software to be sold after technological feasibility is the only cost listed that falls in one of those groups. Prototypes, pilot plants, and single-use equipment are classic R&D.

</MultipleChoice>

---

## Costs Included in R&D {/* #costs-included-in-rd */}

### Materials, Equipment, Facilities, and Purchased Intangibles {/* #materials-equipment-facilities-and-purchased-intangibles */}

The **alternative future use** test is the most heavily tested idea in ASC 730. An item bought for R&D has an alternative future use if the entity can use it in other R&D projects or in its regular operations. If it can, the item is capitalized, and only the depreciation or amortization for the period is R&D expense. If it cannot (for example, equipment built for one experiment), its **full cost** is R&D expense when acquired, even if the equipment will physically last for years.

```mermaid
graph TD
    A["Item acquired for R&D"] --> B{"Alternative<br/>future use?"}
    B -->|Yes| C["Capitalize the asset"]
    C --> D["Depreciation or amortization<br/>for the period is R&D expense"]
    B -->|No| F["Expense the full cost<br/>as R&D now"]
    style B fill:#fef925,stroke:#333
    style C fill:#b4efbf,stroke:#333
    style F fill:#ffd2cc,stroke:#333
```

The same test applies to materials and supplies (consumed materials are expensed) and to intangibles purchased from others, such as a patent or license bought for use in R&D.

<MultipleChoice>

At the start of Year 1, Kodiak Corp. acquired the following for its research department:

| Item | Cost |
|---|---:|
| Laboratory building used for all of Kodiak's research projects, 20-year life | \$1,800,000 |
| License to a patented process used in several current and future research projects, 5-year remaining life | 300,000 |
| Testing rig built for one research project, with no other use, 4-year physical life | 160,000 |
| Laboratory supplies (\$50,000 used in Year 1; the rest on hand for future projects) | 80,000 |

Kodiak uses the straight-line method with no residual values. What amount should Kodiak report as research and development expense for Year 1 from these items?

- \$240,000
  > This depreciates the testing rig over its 4-year physical life (\$40,000). With no alternative future use, its full cost is R&D expense when it is acquired, however long it will last.
- \$270,000
  > This leaves out the building's depreciation. Facilities used for R&D that have an alternative future use are capitalized, and their depreciation for the period is R&D expense.
- [o] \$360,000
  > Depreciation of the building (\$90,000), amortization of the license (\$60,000), the full cost of the testing rig (\$160,000), and the supplies used (\$50,000).
- \$600,000
  > This expenses the license in full. A purchased intangible used in several research projects has an alternative future use, so it is capitalized and only its amortization (\$60,000) is R&D expense.

Items acquired for R&D that have an alternative future use, in other research projects or in operations, are capitalized, and only their depreciation or amortization for the period is R&D expense: \$1,800,000 ÷ 20 = \$90,000 for the building and \$300,000 ÷ 5 = \$60,000 for the license. The testing rig has no other use, so its \$160,000 cost is expensed at once, and only the \$50,000 of supplies consumed is expensed. R&D expense is \$90,000 + \$60,000 + \$160,000 + \$50,000 = \$360,000.

</MultipleChoice>

### Personnel, Contract Services, and Indirect Costs {/* #personnel-contract-services-and-indirect-costs */}

R&D expense also includes:

- **Salaries, wages, and benefits** of employees engaged in R&D.
- **Contract services**, meaning the cost of work that outside parties (contract labs, universities) perform for the entity's own R&D.
- A **reasonable allocation of indirect costs** clearly related to R&D. General and administrative costs that are not clearly related to R&D are excluded.

<MultipleChoice>

Grizzly Inc. incurred the following costs in Year 1 on a project to develop a new water filter:

| Cost | Amount |
|---|--:|
| Salaries of employees working on the project | \$260,000 |
| Benefits of those employees | 40,000 |
| Fees paid to a university laboratory for tests on the project | 90,000 |
| Patent bought for use on this project only, with no alternative future use (10-year remaining legal life) | 200,000 |
| Materials bought for research (\$110,000 consumed in Year 1; the rest is on hand for future research projects) | 150,000 |
| General and administrative costs not clearly related to research | 70,000 |

What amount should Grizzly report as research and development expense for Year 1?

- \$520,000
  > This capitalizes the patent and amortizes it over 10 years (\$20,000). A purchased intangible with no alternative future use is R&D expense in full when acquired.
- \$610,000
  > This leaves out the university laboratory's fees. Contract services that outside parties perform for the entity's own R&D are R&D expense.
- [o] \$700,000
  > Salaries, benefits, the university laboratory's fees, the patent, and the materials consumed: \$260,000 + \$40,000 + \$90,000 + \$200,000 + \$110,000.
- \$740,000
  > This expenses all the materials bought. Materials on hand for future research projects have an alternative future use, so only the \$110,000 consumed is R&D expense.

R&D expense includes the salaries and benefits of the people doing the work, contract services performed for the entity's own R&D, intangibles and materials with no alternative future use, and materials consumed: \$260,000 + \$40,000 + \$90,000 + \$200,000 + \$110,000 = \$700,000. The \$40,000 of materials still on hand stays an asset until used. General and administrative costs that are not clearly related to R&D are excluded; Grizzly expenses them as general and administrative expense.

</MultipleChoice>

---

## Costs That Are Not R&D {/* #costs-that-are-not-rd */}

Many activities around a new product look like R&D but are part of commercial production, marketing, or legal work. ASC 730 excludes them, and they are expensed (or capitalized) under other GAAP.

| Activity | Why it is not R&D |
| --- | --- |
| Routine or periodic **quality control testing** during commercial production | Supports ongoing operations |
| **Engineering follow-through** in an early phase of commercial production | Production start-up, not experimentation |
| **Troubleshooting** breakdowns during commercial production | Operations and maintenance |
| Routine design of **tools, jigs, molds, and dies** | Part of manufacturing |
| Designing, building, relocating, or starting up **production facilities or equipment** (other than pilot plants and facilities used only for one R&D project) | Builds production capacity, not new knowledge |
| **Adapting an existing capability** to a particular customer's requirements | Customization within a continuing commercial activity |
| **Seasonal or periodic design changes** and routine efforts to refine an existing product | Sustaining engineering |
| **Legal work** on patent applications or litigation | Legal cost (patent application costs may be capitalized as part of the patent) |
| **Market research and market testing** | Selling and marketing |

Engineering follow-through and adaptation for a customer are common distractors. If the work applies a known process to production or tailors an existing product for one customer, it is not R&D. The opposite trap is a prototype or a pilot plant: both come before commercial production, so their costs are R&D.

<MultipleChoice>

Polar Inc. incurred the following costs in Year 2:

| Cost | Amount |
|---|---:|
| Salaries of laboratory staff searching for a new battery material | \$250,000 |
| Designing, building, and testing preproduction prototypes | 180,000 |
| Operating a pilot plant too small for economical commercial production | 120,000 |
| Engineering follow-through in an early phase of commercial production | 90,000 |
| Modifying an existing product to meet one customer's specifications | 70,000 |
| Routine quality control testing of products in commercial production | 45,000 |

What amount should Polar report as research and development expense for Year 2?

- [o] \$550,000
  > The laboratory research (\$250,000), the prototypes (\$180,000), and the pilot plant (\$120,000) all come before commercial production and aim at new knowledge or a new product.
- \$595,000
  > This adds the quality control testing. Routine testing during commercial production supports ongoing operations and is not R&D.
- \$620,000
  > This adds the customer modification. Adapting an existing product to one customer's requirements is part of a continuing commercial activity, not R&D.
- \$640,000
  > This adds the engineering follow-through. Engineering work in an early phase of commercial production is production start-up, not R&D.

ASC 730 covers the search for new knowledge and the work of turning it into a design for a new product or process, up to the start of commercial production: laboratory research, preproduction prototypes, and a pilot plant that is not of a scale economically feasible for commercial production. R&D expense is \$250,000 + \$180,000 + \$120,000 = \$550,000. The other \$205,000 supports production or serves one customer. Polar expenses it too, but as production or contract costs, not as R&D.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp. manufactures industrial pumps. Which of the following Year 2 activities should Kodiak classify as research and development?

- Designing a new factory to produce an approved pump model
  > Designing and building production facilities adds production capacity rather than new knowledge. Only pilot plants and facilities used for a single R&D project are R&D.
- Making a seasonal design change to an existing pump
  > Seasonal or periodic design changes and routine efforts to refine an existing product are sustaining engineering, not R&D.
- Troubleshooting a breakdown on the production line
  > Troubleshooting breakdowns during commercial production is part of operations and maintenance, not R&D.
- [o] Designing molds that involve a new casting technology
  > Designing tools, jigs, molds, and dies that involve new technology is an R&D activity. Only the routine design of such tools is excluded.

ASC 730 covers activities aimed at new knowledge or at turning knowledge into a design for a new product or process. Designing molds around a new casting technology does that. Designing production facilities, seasonal design changes, and troubleshooting on the production line all support commercial production of existing or approved products, so they are excluded from R&D and accounted for under other GAAP.

</MultipleChoice>

---

## Example: Bear Co. Computes R&D Expense {/* #example-bear-co-computes-rd-expense */}

Bear Co. incurs these costs in Year 1 while developing a new product.

| Cost | Amount | In R&D expense? |
| --- | --: | --- |
| Salaries of R&D lab staff | \$400,000 | Yes |
| Materials consumed in experiments | \$120,000 | Yes |
| Equipment bought solely for this project (no alternative future use) | \$250,000 | Yes, full cost |
| Equipment with alternative future use (5-year life, no residual value, used in R&D all year) | \$300,000 | Depreciation only |
| Fees paid to an outside testing laboratory | \$85,000 | Yes |
| Overhead clearly related to R&D | \$60,000 | Yes |
| Quality control testing during regular production | \$45,000 | No |
| Legal fees for a patent application | \$30,000 | No |

Depreciation on the multi-use equipment is \$300,000 / 5 = \$60,000. Total R&D expense is:

| Component | Amount |
| --- | --: |
| R&D salaries | \$400,000 |
| Materials consumed | \$120,000 |
| Equipment with no alternative future use | \$250,000 |
| Depreciation on equipment with alternative future use | \$60,000 |
| Outside testing laboratory | \$85,000 |
| Overhead | \$60,000 |
| **Total R&D expense** | **\$975,000** |

The \$300,000 of multi-use equipment was recorded as equipment when purchased. The R&D entry for the year is:

```journal
Dr. Research and Development Expense[x] 975,000
Cr. Cash[a] 915,000
Cr. Accumulated Depreciation (Equipment)[ca] 60,000
```

The two pieces of equipment show why the alternative future use test matters: the single-use equipment adds \$250,000 to R&D expense this year, while the multi-use equipment adds only \$60,000.

<MultipleChoice>

Panda Industries incurred the following costs in Year 2 while developing a new line of cookware:

| Cost | Amount |
|---|---:|
| Salaries of research and development staff | \$300,000 |
| Materials consumed in experiments | 60,000 |
| Overhead clearly related to research and development | 40,000 |
| Legal fees to file a patent application on the new cookware | 25,000 |
| Market research on consumer demand for the new cookware | 35,000 |
| General corporate administrative costs not clearly related to research | 55,000 |

What amount should Panda report as research and development expense for Year 2?

- [o] \$400,000
  > The R&D salaries, materials consumed, and overhead clearly related to R&D: \$300,000 + \$60,000 + \$40,000.
- \$425,000
  > This adds the legal fees for the patent application. Legal work on patents is a legal cost, not R&D; patent application costs may be capitalized as part of the patent.
- \$435,000
  > This adds the market research. Market research and market testing are selling and marketing activities, not R&D.
- \$455,000
  > This adds the general administrative costs. Only a reasonable allocation of indirect costs clearly related to R&D is included.

R&D expense includes the salaries of the people doing the work, materials consumed, and indirect costs clearly related to R&D: \$300,000 + \$60,000 + \$40,000 = \$400,000. The patent legal fees, the market research, and the general administrative costs are not R&D, even though they relate to the same new product.

</MultipleChoice>

---

## R&D Performed for Others and Funded R&D {/* #rd-performed-for-others-and-funded-rd */}

When a company performs R&D **under contract for someone else**, and the other party owns the results, the work is not the company's own R&D. Its costs are contract costs (cost of services) matched with the contract revenue under the revenue guidance, and they are not reported as R&D expense.

A related case is an **R&D funding arrangement** (ASC 730-20), in which outside investors provide money for the company's R&D. The key question is who bears the risk that the project fails:

- If the company is **obligated to repay** the funds regardless of the outcome, the funding is in substance a **borrowing**. The company records a liability for the amount it must repay, and it still charges its R&D costs to **R&D expense** as incurred.
- If the company **does not have to repay** unless the project succeeds (the funders bear the risk), the company is in substance performing R&D **for others**, and it accounts for its obligation as a contract to perform services.

<MultipleChoice>

In Year 2, Grizzly Inc. worked on its own new-product research and also performed a research project for Bear Co. under a contract. Bear owns the results and pays Grizzly a fixed fee of \$300,000. Grizzly's Year 2 costs were:

| Cost | Own research | Contract for Bear |
|---|---:|---:|
| Personnel | \$260,000 | \$140,000 |
| Materials consumed | 70,000 | 50,000 |
| Depreciation on shared research equipment | 30,000 | 10,000 |
| Equipment bought for the contract only, with no alternative future use | 0 | 40,000 |

What amount should Grizzly report as research and development expense for Year 2?

- \$60,000
  > This subtracts Bear's \$300,000 fee from Grizzly's own R&D. The fee is contract revenue for work Grizzly performs for Bear, not a recovery of Grizzly's R&D costs.
- [o] \$360,000
  > Only Grizzly's own research is R&D: \$260,000 + \$70,000 + \$30,000.
- \$400,000
  > This adds the equipment bought for the contract because it has no alternative future use. That test applies to Grizzly's own R&D; equipment bought for work performed for Bear is a cost of the contract.
- \$600,000
  > This includes the contract costs. R&D that a company performs under contract for another party, which owns the results, is a cost of contract services, not R&D expense.

When a company performs R&D for someone else who owns the results, the work is not its own R&D. Its costs are contract costs matched with the contract revenue under the revenue guidance. Grizzly's R&D expense is its own research, \$260,000 + \$70,000 + \$30,000 = \$360,000. The \$240,000 spent on Bear's project is cost of contract services, matched against the \$300,000 fee.

</MultipleChoice>

### Example: Contract R&D Alongside the Company's Own Projects {/* #example-contract-rd-alongside-the-companys-own-projects */}

In Year 2, Bear Co. runs two of its own projects and performs one project for a client that owns the results and pays a fixed \$200,000.

| Cost | Project Alpha | Project Beta | Client contract |
| --- | --: | --: | --: |
| Personnel | \$200,000 | \$150,000 | \$100,000 |
| Materials consumed | \$50,000 | \$70,000 | \$40,000 |
| Depreciation on shared R&D equipment | \$30,000 | \$20,000 | \$10,000 |
| Equipment with no alternative future use | \$80,000 | \$0 | \$0 |
| Allocated overhead | \$15,000 | \$10,000 | \$5,000 |
| **Total** | **\$375,000** | **\$250,000** | **\$155,000** |

R&D expense includes only Alpha and Beta: \$375,000 + \$250,000 = \$625,000. The \$155,000 for the client is cost of contract services, matched against the \$200,000 of contract revenue.

```journal
Dr. Research and Development Expense[x] 625,000
Cr. Cash[a] 575,000
Cr. Accumulated Depreciation (Equipment)[ca] 50,000
```

```journal
Dr. Cost of Contract Services[x] 155,000
Cr. Cash[a] 145,000
Cr. Accumulated Depreciation (Equipment)[ca] 10,000
```

<MultipleChoice>

Polar Inc. worked on three research projects in Year 2. Investors provided money for two of them:

| Project | Funding terms | Polar's Year 2 costs |
|---|---|--:|
| Own project | No outside funding | \$400,000 |
| Project Gamma | Investors provided \$350,000, which Polar must repay with interest whether or not the project succeeds | 500,000 |
| Project Delta | Investors provided \$400,000, which Polar repays only if the project succeeds | 300,000 |

What amount should Polar report as research and development expense for Year 2?

- \$400,000
  > This treats both funded projects as R&D performed for others. Polar must repay Gamma's funding whatever the outcome, so Polar bears the risk, the funding is a borrowing, and Gamma's costs are Polar's own R&D.
- \$550,000
  > This nets Gamma's \$350,000 of funding against its \$500,000 of costs. Funding that must be repaid is a liability, not a reduction of R&D expense.
- \$700,000
  > This reverses the risk test. Gamma's investors are repaid regardless of outcome, so Gamma is Polar's own R&D; Delta's investors bear the risk, so Delta is R&D performed for others.
- [o] \$900,000
  > Polar's own project (\$400,000) plus Project Gamma (\$500,000), whose funding is a borrowing because Polar must repay it regardless of the outcome.

Under ASC 730-20, the question is who bears the risk that the project fails. Polar must repay Gamma's investors whatever happens, so the \$350,000 is a liability and Gamma's costs are R&D expense. Delta's investors are repaid only if the project succeeds, so they bear the risk; Polar is performing R&D for them and accounts for Delta as a contract to perform services, not as R&D expense. R&D expense is \$400,000 + \$500,000 = \$900,000.

</MultipleChoice>

---

## Acquired In-Process R&D {/* #acquired-in-process-rd */}

**In-process R&D (IPR&D)** is a research project that is under way but not finished when it is acquired. Its treatment depends on how it is acquired, so the first question is whether the buyer acquired a **business** (a business combination under ASC 805) or only a group of assets (an asset acquisition). That test, including the screen for deals in which substantially all of the value sits in one asset, is covered in [Business Combinations](../technical-accounting-combinations-and-reporting/business-combinations.md).

| How IPR&D is acquired | Treatment |
| --- | --- |
| In a **business combination** | Recognize as an intangible asset at fair value, whether or not it has an alternative future use. Classify it as **indefinite-lived** until the project is completed or abandoned. |
| In an **asset acquisition**, no alternative future use | Expense immediately as R&D |
| In an **asset acquisition**, with an alternative future use | Capitalize and amortize |

While IPR&D from a business combination is indefinite-lived, it is not amortized and is tested for impairment at least annually. When the project is **completed**, the asset becomes finite-lived and is amortized over its useful life. When the project is **abandoned**, the carrying amount is written off.

:::warning[Common Trap]

IPR&D acquired in a **business combination** is capitalized even if it has no alternative future use. That is the main exception to the expense-as-incurred rule, and it does not extend to IPR&D bought in an asset acquisition.

:::

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. acquired Kodiak Biotech in a business combination and recognized \$600,000 for Kodiak's in-process research and development project. The project was completed on January 1, Year 2, and the resulting technology has a 5-year useful life. Also on January 1, Year 1, in an asset acquisition, Grizzly paid \$200,000 for an unfinished research compound that it can use in several of its other research programs; it estimates the compound's useful life at 4 years. Grizzly uses the straight-line method with no residual values, and neither asset is impaired. What total carrying amount should Grizzly report for these two assets in its December 31, Year 2, balance sheet?

- \$460,000
  > This amortizes Kodiak's project from the acquisition date. While the project was in process, it was an indefinite-lived intangible and was not amortized; amortization began when it was completed.
- \$480,000
  > This expenses the compound. In-process R&D bought in an asset acquisition is expensed only when it has no alternative future use; this compound can be used in other programs, so it is capitalized and amortized.
- [o] \$580,000
  > Kodiak's project, \$600,000 less one year of amortization (\$120,000), plus the compound, \$200,000 less two years of amortization (\$100,000).
- \$700,000
  > This leaves Kodiak's project unamortized after completion. When the project is completed, the asset becomes finite-lived and is amortized over its useful life.

In-process R&D acquired in a business combination is capitalized at fair value as an indefinite-lived intangible until the project is completed or abandoned. Kodiak's project was not amortized in Year 1, and Year 2 amortization is \$600,000 ÷ 5 = \$120,000, leaving \$480,000. In-process R&D bought in an asset acquisition is capitalized when it has an alternative future use, so the compound is amortized at \$200,000 ÷ 4 = \$50,000 a year, leaving \$100,000 after two years. The total is \$480,000 + \$100,000 = \$580,000.

</MultipleChoice>

### Example: Polar Inc. Acquires a Biotech Company {/* #example-polar-inc-acquires-a-biotech-company */}

Polar Inc. acquires 100% of Kodiak Biotech in a business combination for \$8,000,000 cash. The acquisition-date fair values of the identifiable net assets are:

| Item | Fair value |
| --- | --: |
| Tangible net assets | \$4,500,000 |
| Customer relationships (finite-lived) | \$800,000 |
| IPR&D (a drug in Phase II clinical trials) | \$1,200,000 |
| **Total identifiable net assets** | **\$6,500,000** |

Goodwill is \$8,000,000 - \$6,500,000 = \$1,500,000.

```journal
Dr. Tangible Net Assets[a] 4,500,000
Dr. Customer Relationships[a] 800,000
Dr. In-Process R&D[a] 1,200,000
Dr. Goodwill[a] 1,500,000
Cr. Cash[a] 8,000,000
```

If the drug is later approved and has a 10-year useful life, Polar Inc. begins amortizing \$1,200,000 / 10 = \$120,000 per year:

```journal
Dr. Amortization Expense[x] 120,000
Cr. Accumulated Amortization (Patent and Technology)[ca] 120,000
```

If instead the project is abandoned, the whole carrying amount is written off:

```journal
Dr. Impairment Loss (IPR&D)[lo] 1,200,000
Cr. In-Process R&D[a] 1,200,000
```

Compare an **asset acquisition**. Suppose Polar Inc. instead bought only the rights to the Phase II drug from Kodiak Biotech for \$1,200,000, with no employees or processes, so the deal is not a business. The drug project has no alternative future use, so its cost is R&D expense on the purchase date, and no goodwill is recorded:

```journal
Dr. Research and Development Expense[x] 1,200,000
Cr. Cash[a] 1,200,000
```

<MultipleChoice>

During Year 1, Bear Co. acquired all of Kodiak Biotech in a business combination. The acquisition-date fair value of Kodiak's in-process research and development project, which has no alternative future use, was \$900,000. In a separate transaction that was not a business combination, Bear paid an unrelated company \$400,000 for the rights to an unfinished drug compound that also has no alternative future use. On January 1, Year 1, Bear bought laboratory equipment for \$250,000 that it will use on this and future research projects; the equipment has a 5-year life and no residual value. What amount should Bear report as research and development expense for Year 1 from these transactions?

- \$50,000
  > This capitalizes the \$400,000 compound as if it had been acquired in a business combination. In-process R&D bought in an asset acquisition with no alternative future use is expensed at once.
- [o] \$450,000
  > The \$400,000 compound, bought outside a business combination with no alternative future use, plus a year's depreciation on the multi-use equipment (\$250,000 ÷ 5 = \$50,000).
- \$650,000
  > This expenses the full \$250,000 cost of the equipment. Equipment with an alternative future use is capitalized, and only its depreciation is R&D expense.
- \$1,350,000
  > This also expenses Kodiak's \$900,000 project. In-process R&D acquired in a business combination is capitalized at fair value as an indefinite-lived intangible, whether or not it has an alternative future use.

Three rules apply. In-process R&D acquired in a business combination is recognized at its \$900,000 fair value as an indefinite-lived intangible asset, tested for impairment until the project is completed (then amortized) or abandoned (then written off). In-process R&D bought in an asset acquisition is expensed at once if it has no alternative future use, so the \$400,000 is R&D expense. Equipment with an alternative future use is capitalized, and its \$50,000 of depreciation for Year 1 is R&D expense. The total is \$400,000 + \$50,000 = \$450,000.

</MultipleChoice>

---

## Presentation and Summary {/* #presentation-and-summary */}

Total R&D expense is shown on the face of the income statement or disclosed in the notes for each period. Equipment with an alternative future use is reported in property, plant, and equipment, and acquired IPR&D is a separate intangible asset until the project is completed or abandoned.

| Question | Answer |
| --- | --- |
| General rule for R&D costs? | Expense as incurred |
| Equipment or intangible with no alternative future use? | Expense the full cost immediately |
| Equipment or intangible with an alternative future use? | Capitalize; the period's depreciation or amortization is R&D expense |
| R&D performed under contract for others? | Cost of contract services, not R&D expense |
| Funded R&D the company must repay regardless of outcome? | Liability for the repayment; costs are still R&D expense |
| IPR&D acquired in a business combination? | Capitalize at fair value as indefinite-lived until completed or abandoned |
| IPR&D acquired in an asset acquisition, no alternative future use? | Expense immediately |
| Prototypes, pilot plants, tools involving new technology? | R&D expense |
| Quality control, engineering follow-through, patent legal fees? | Not R&D |

<MultipleChoice>

At December 31, Year 2, Polar Inc. holds laboratory equipment that it uses in several research projects. It also holds an in-process research and development project that it acquired in a business combination and that is still under way. How should Polar report the equipment and the project in its balance sheet, respectively?

- [o] Property, plant, and equipment; a separate intangible asset
  > Equipment with an alternative future use is capitalized and reported with property, plant, and equipment, and acquired in-process R&D is a separate intangible asset until the project is completed or abandoned.
- Property, plant, and equipment; included in goodwill
  > In-process R&D acquired in a business combination is an identifiable intangible asset, recognized at fair value apart from goodwill.
- Not an asset, because it was expensed; a separate intangible asset
  > Equipment is expensed in full only when it has no alternative future use. Equipment used in several research projects is capitalized, and only its depreciation is R&D expense.
- Property, plant, and equipment; not an asset, because it was expensed
  > In-process R&D acquired in a business combination is capitalized even if it has no alternative future use. Immediate expensing applies to in-process R&D bought in an asset acquisition with no alternative future use.

Few R&D items reach the balance sheet. Equipment with an alternative future use is reported in property, plant, and equipment, and its depreciation is R&D expense. In-process R&D acquired in a business combination is a separate intangible asset, not part of goodwill, until the project is completed (then amortized) or abandoned (then written off).

</MultipleChoice>
