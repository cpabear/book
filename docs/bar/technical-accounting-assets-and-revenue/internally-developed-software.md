---
uid: bar-internally-developed-software
---

# Internally Developed Software

Companies build software for two very different reasons: to run their own operations, or to sell to customers. GAAP treats the two cases differently. Internal-use software follows **ASC 350-40**, which starts capitalizing costs once a project moves past the planning stage. Software to be sold follows **ASC 985-20**, which treats nearly everything as research and development until the product is technologically feasible. This chapter works through each model in turn (what to capitalize, when to start and stop, how to amortize, and how to test for impairment) and ends with a side-by-side summary. The 2027 BAR blueprint (Area II, Group B) asks you to recall the capitalization criteria for both kinds of software and to calculate the capitalized cost and the related amortization.

---

## Part 1: Software for Internal Use (ASC 350-40) {/* #part-1-software-for-internal-use-asc-350-40 */}

### Scope {/* #scope */}

ASC 350-40 applies when software is developed or obtained **solely to meet the entity's internal needs** and there is **no substantive plan** to market it externally. Typical examples are an ERP system, an internal accounting platform, and a company intranet. If a plan to sell the software exists, the project falls under ASC 985-20 instead. Software bought from a vendor, and the implementation costs of a cloud computing arrangement, also follow ASC 350-40; FAR covers both in [Intangible Assets](../../far/assets/intangible-assets.md#cloud-computing-arrangements).

<MultipleChoice>

Grizzly Inc. incurred costs on four software projects during Year 2. Which of these projects should Grizzly account for under ASC 350-40 as internal-use software?

- Coding a scheduling product to sell to dental offices
  > Software developed to be sold, leased, or otherwise marketed follows ASC 985-20, which treats costs as research and development until technological feasibility.
- Building an internal ERP system it has a substantive plan to market
  > Software is internal-use only when there is no substantive plan to market it externally. With such a plan, the project falls under ASC 985-20.
- Developing a working model of an app it will lease to clients
  > Software to be leased is software to be marketed, so ASC 985-20 applies; the working model is how the project reaches technological feasibility.
- [o] Implementing a cloud payroll service it subscribes to
  > The implementation costs of a cloud computing arrangement follow ASC 350-40, like software developed or obtained solely for internal needs.

ASC 350-40 applies to software developed or obtained solely to meet the entity's internal needs, with no substantive plan to market it, and to the implementation costs of cloud computing arrangements. Software developed to be sold, leased, or otherwise marketed follows ASC 985-20, and so does software built for internal use once a substantive plan to market it exists. Only the cloud payroll implementation falls under ASC 350-40.

</MultipleChoice>

### The Three Stages {/* #the-three-stages */}

An internal-use project moves through three stages, and the stage in which a cost is incurred decides whether it is expensed or capitalized. The logic is simple: until management has chosen a path and committed money to it, the project is still an idea, so its costs are expensed. Once the company is actually building the software, the costs create an asset. Once the software is running, the remaining costs keep it running and are expensed.

```mermaid
graph LR
    A["Preliminary project<br/>Expense"] --> B["Application development<br/>Capitalize"]
    B --> C["Post-implementation<br/>Expense"]
    style A fill:#ffd2cc,stroke:#333
    style B fill:#b4efbf,stroke:#333
    style C fill:#ffd2cc,stroke:#333
```

| Stage | Typical activities | Treatment |
| --- | --- | --- |
| **1. Preliminary project** | Conceptual formulation, evaluating alternatives, choosing the technology, selecting vendors | Expense as incurred |
| **2. Application development** | Designing the chosen path, coding, installing hardware, testing (including parallel processing) | Capitalize |
| **3. Post-implementation and operation** | Training, maintenance, minor bug fixes | Expense as incurred |

Capitalization **begins** when two things are true: the preliminary project stage is complete, and management with the relevant authority commits to funding the project and believes it is probable the project will be completed and the software will be used as intended. Capitalization **stops** when the software is substantially complete and ready for its intended use, which means all substantial testing is done.

<MultipleChoice>

Bear Co. is developing a logistics system for its own use and has no plan to market it. On April 1, Year 1, management with the relevant authority committed to funding the project and judged its completion probable. Bear's Year 1 costs were:

| Cost | Amount |
|---|---:|
| Evaluating alternative technologies and selecting a vendor, January and February | \$60,000 |
| Designing the chosen system in March, before management approved funding | 50,000 |
| Coding, April through August | 400,000 |
| Testing in September, including parallel processing of the old and new systems | 90,000 |
| Fixing minor bugs after the system became ready for its intended use on October 1 | 15,000 |

What amount should Bear capitalize as internal-use software?

- [o] \$490,000
  > The coding and testing between the funding commitment on April 1 and October 1, when the system was ready for its intended use: \$400,000 + \$90,000.
- \$505,000
  > This adds the bug fixes made after October 1. Capitalization stops when the software is substantially complete and ready for its intended use; later maintenance is expensed.
- \$540,000
  > This adds the March design work. Designing the chosen system is application development work, but capitalization begins only once management has committed to funding the project, on April 1.
- \$550,000
  > This adds the cost of evaluating technologies and selecting a vendor. Those are preliminary project stage activities, which are expensed.

Capitalization begins when the preliminary project stage is complete and management with the relevant authority commits to funding a project it considers probable of completion, here April 1. It stops when the software is substantially complete and ready for its intended use, which means all substantial testing is done, here October 1. Testing, including parallel processing, is part of application development. Bear capitalizes \$400,000 + \$90,000 = \$490,000 and expenses the \$60,000 of preliminary costs, the \$50,000 of March design, and the \$15,000 of bug fixes.

</MultipleChoice>

### Which Costs Are Capitalized {/* #which-costs-are-capitalized */}

Only three kinds of cost incurred during the application development stage are capitalized:

1. External direct costs of materials and services, such as fees paid to consultants and the cost of purchased software.
2. Payroll and payroll-related costs of employees who work directly on the project, to the extent of the time they spend on it.
3. Interest cost incurred during development, under the capitalized interest rules of ASC 835-20.

Several costs are expensed even when they are incurred during the application development stage. General and administrative overhead and the cost of reengineering business processes are expensed. **Data conversion** costs are expensed as well; the one exception is the cost to develop or obtain software that lets the new system access or convert old data, which is capitalized. Upgrades and enhancements are capitalized only if they add functionality the software did not have before; routine maintenance is expensed.

:::warning[Common Trap]

**Training costs are always expensed**, even when the training happens during the application development stage. The stage rule tells you when capitalization is possible, but only qualifying cost types are capitalized.

:::

<MultipleChoice>

Grizzly Inc. is building a payroll system for its own use and has no plan to market it. The preliminary project stage, which cost \$25,000, is complete, and management has committed to funding the project, which it considers probable of completion. During the application development stage, Grizzly incurs these costs:

| Cost | Amount |
|---|--:|
| License for a software package bought from a vendor and built into the system | \$150,000 |
| Fees paid to consultants for coding interfaces | 220,000 |
| Software bought to convert data from the old system | 30,000 |
| Employee time spent cleansing and converting the old data | 45,000 |
| Interest capitalized under ASC 835-20 | 12,000 |
| Reengineering the payroll department's business processes | 60,000 |
| Training payroll staff | 20,000 |

What amount should Grizzly capitalize as internal-use software?

- \$382,000
  > This expenses the data conversion software along with the other conversion costs. Software developed or bought to let the new system access or convert old data is the one conversion cost that is capitalized.
- [o] \$412,000
  > The vendor license, consultant fees, conversion software, and capitalized interest: \$150,000 + \$220,000 + \$30,000 + \$12,000.
- \$432,000
  > This adds the training. Training is expensed even when it happens during the application development stage.
- \$457,000
  > This adds the employee time spent cleansing and converting data. Data conversion is expensed, except for software that lets the new system access or convert old data.

During the application development stage, only external direct costs of materials and services, payroll costs of employees who work directly on the software, and capitalized interest are capitalized: \$150,000 + \$220,000 + \$30,000 + \$12,000 = \$412,000. The preliminary stage, the manual data conversion, the reengineering, and the training (\$150,000 in all) are expensed. The coming change described at the end of Part 1 removes the project stages but keeps this list of qualifying costs, so the answer would not change.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s internal-use inventory system has been in service for two years. In Year 3, management approved and committed to funding a new module that lets the system forecast demand, a function it did not have before. During Year 3, Polar incurred these costs on the system:

| Cost | Amount |
|---|---:|
| Outside programmers' fees for coding and testing the forecasting module | \$180,000 |
| Payroll of employees who coded the module, for time spent on it | 70,000 |
| Routine maintenance and minor bug fixes on the existing system | 40,000 |
| General and administrative overhead allocated to the module project | 15,000 |

What amount should Polar capitalize in Year 3?

- \$0
  > This expenses every cost incurred after the system went into service. An upgrade or enhancement that adds functionality the software did not have before is capitalized under the same rules as the original development.
- \$180,000
  > This capitalizes only the outside programmers' fees. Payroll of employees who work directly on the module is also capitalized, to the extent of the time they spend on it.
- [o] \$250,000
  > The outside programmers' fees and the direct payroll for the forecasting module, which adds new functionality: \$180,000 + \$70,000.
- \$290,000
  > This adds the routine maintenance and bug fixes. Only upgrades and enhancements that add functionality are capitalized; maintenance of the existing system is expensed.

Costs of an upgrade or enhancement are capitalized only if it adds functionality the software did not have before, and then only the qualifying kinds of cost: external direct costs, direct payroll, and interest. The forecasting module qualifies, so Polar capitalizes \$180,000 + \$70,000 = \$250,000. Routine maintenance (\$40,000) and overhead (\$15,000) are expensed.

</MultipleChoice>

### Example: Bear Co. Builds an ERP System {/* #example-bear-co-builds-an-erp-system */}

Bear Co. incurs the following costs to develop a custom ERP system for its own use.

| Cost | Amount | Stage |
| --- | --: | --- |
| Feasibility study and vendor evaluation | \$50,000 | Preliminary project |
| External consultant (coding and configuration) | \$400,000 | Application development |
| Salaries of programmers working directly on the project | \$200,000 | Application development |
| Testing before go-live | \$80,000 | Application development |
| Training end users | \$60,000 | Post-implementation |
| Bug fixes and maintenance after launch | \$30,000 | Post-implementation |

The three application development costs are capitalized:

$$
\$400{,}000 + \$200{,}000 + \$80{,}000 = \$680{,}000
$$

Everything else (\$50,000 + \$60,000 + \$30,000 = \$140,000) is expensed.

```journal
Dr. Software (Internal Use)[a] 680,000
Dr. Software Development Expense[x] 140,000
Cr. Cash[a] 820,000
```

<MultipleChoice>

Kodiak Corp. hired an outside consulting firm to help it build a custom inventory system for its own use. After the firm recommended a software package, management committed to funding the project and judged its completion probable. In Year 1, Kodiak paid the firm for these services:

| Service | Amount |
|---|---:|
| Evaluating alternative software packages and recommending one | \$60,000 |
| Configuring and coding the chosen package | 300,000 |
| Testing the configured system before it went live | 40,000 |
| Training Kodiak's warehouse staff | 45,000 |
| Supporting the system after it went live | 25,000 |

What amount of the fees should Kodiak capitalize as internal-use software?

- \$300,000
  > This expenses the testing. Testing before the software is ready for its intended use is part of the application development stage, so it is capitalized.
- [o] \$340,000
  > The configuration, coding, and testing done during the application development stage: \$300,000 + \$40,000.
- \$400,000
  > This adds the evaluation of alternative packages. Evaluating alternatives and selecting a vendor belong to the preliminary project stage, which is expensed even when an outside firm does the work.
- \$470,000
  > This capitalizes everything paid to the firm. A fee paid to an outsider is capitalized only if it is incurred during the application development stage and is not for training or maintenance.

The stage in which a cost is incurred decides its treatment, not who is paid. The firm's evaluation of packages is preliminary project work and is expensed. Configuring, coding, and testing the chosen package are application development work, capitalized as external direct costs: \$300,000 + \$40,000 = \$340,000. Training is always expensed, and support after go-live is post-implementation work, also expensed.

</MultipleChoice>

### Amortization {/* #amortization */}

Amortization begins when the software is ready for its intended use, whether or not it has actually been placed in service. Internal-use software is amortized on a **straight-line basis** over its estimated useful life, unless another systematic and rational basis better reflects how the software is used.

Bear Co.'s ERP system (\$680,000) is ready for use on January 1, Year 1. Its estimated useful life is 5 years with no residual value, so annual amortization is \$680,000 / 5 = \$136,000.

```journal
Dec 31, Year 1
Dr. Amortization Expense[x] 136,000
Cr. Accumulated Amortization (Software)[ca] 136,000
```

<MultipleChoice>

Polar Inc. is building a warehouse management system for its own use and has no plan to market it. Before choosing a design, Polar spent \$30,000 evaluating vendors and technologies. After the preliminary project stage ended, and management authorized and committed to funding the project, which it considered probable of completion, Polar incurred these costs:

| Cost | Amount |
|---|---:|
| Fees paid to outside programmers for coding and testing | \$300,000 |
| Payroll of employees working directly on coding and testing | 180,000 |
| General and administrative overhead allocated to the project | 40,000 |
| Training warehouse staff to use the system | 25,000 |
| Converting and cleaning data from the old system | 35,000 |

The system was ready for its intended use and placed in service on July 1, Year 1. Polar amortizes it on a straight-line basis over 4 years with no residual value. What amount should Polar report as the carrying amount of the software in its December 31, Year 1, balance sheet?

- \$360,000
  > This takes a full year of amortization (\$120,000). Amortization begins when the software is ready for its intended use, July 1, so Year 1 has six months, \$60,000.
- [o] \$420,000
  > Polar capitalizes the outside programmers' fees and the direct payroll, \$480,000, and amortizes six months of it, \$480,000 ÷ 4 × 6/12 = \$60,000, leaving \$420,000.
- \$480,000
  > This records no amortization for Year 1. Amortization begins on July 1, when the software is ready for its intended use, not at the start of the next year.
- \$507,500
  > This capitalizes the overhead, training, and data conversion because they were incurred during development (\$580,000, less \$72,500 of amortization). Those costs are expensed whenever they occur.

Only three kinds of cost are capitalized for internal-use software: external direct costs of materials and services, payroll of employees who work directly on the project, and interest. Here that is \$300,000 + \$180,000 = \$480,000. The \$30,000 spent evaluating vendors and technologies comes before capitalization begins, and the \$100,000 of overhead, training, and data conversion is expensed even though it was incurred during development. Half a year of amortization (\$60,000) leaves a carrying amount of \$420,000. The coming change noted at the end of Part 1 removes the project stages, but it keeps this list of costs that qualify, so the answer would be the same.

</MultipleChoice>

<MultipleChoice>

Panda Industries capitalized \$720,000 of costs to develop a reporting system for its own use. On April 1, Year 1, all substantial testing was complete and the system was ready for its intended use. Because a move to new offices was delayed, Panda did not place the system in service until October 1, Year 1. Panda amortizes the system on a straight-line basis over 6 years with no residual value. What amount of amortization should Panda report for Year 1?

- \$0
  > This waits for the first full year of use. Amortization begins when the software is ready for its intended use, April 1, Year 1, so Year 1 has nine months of it.
- \$30,000
  > This starts amortization when the system was placed in service on October 1. Amortization begins when the software is ready for its intended use, whether or not it has been placed in service.
- [o] \$90,000
  > Annual amortization of \$720,000 ÷ 6 = \$120,000, for the nine months from April 1 to December 31: \$120,000 × 9/12.
- \$120,000
  > This takes a full year of amortization. The system became ready for use on April 1, so Year 1 has only nine months.

Internal-use software is amortized from the date it is ready for its intended use, meaning all substantial testing is done, even if it is placed in service later. Annual straight-line amortization is \$720,000 ÷ 6 = \$120,000, and Year 1 includes nine months: \$120,000 × 9/12 = \$90,000.

</MultipleChoice>

### Impairment and Abandonment {/* #impairment-and-abandonment */}

Internal-use software is a finite-lived asset, so it is tested for impairment under the **ASC 360** model for long-lived assets held and used. The test runs only when events suggest the carrying amount may not be recoverable, for example when the software is no longer expected to provide substantive service or when its use changes significantly. It has two steps:

1. **Recoverability.** Compare the carrying amount with the **undiscounted** future cash flows expected from the asset. If the carrying amount is higher, the asset is impaired.
2. **Measurement.** The impairment loss is the carrying amount minus **fair value**.

Suppose Bear Co. later changes strategy. The ERP system has a carrying amount of \$420,000, expected undiscounted cash flows of \$350,000, and a fair value of \$300,000. Because \$420,000 exceeds \$350,000, the asset fails the recoverability test, and the loss is \$420,000 - \$300,000 = \$120,000.

```journal
Dr. Impairment Loss[lo] 120,000
Cr. Accumulated Amortization (Software)[ca] 120,000
```

The \$300,000 becomes the new cost basis and is amortized over the remaining useful life. The loss is never reversed. Keep this two-step model separate from the goodwill test in ASC 350-20, which is a single comparison of a reporting unit's fair value with its carrying amount.

If a project is **abandoned** before the software is ready for use, the capitalized costs are written off, because uncompleted software is presumed to have no fair value. Polar Inc., for example, had capitalized \$250,000 on a project it abandons:

```journal
Dr. Loss on Abandoned Software[lo] 250,000
Cr. Software (Internal Use)[a] 250,000
```

:::note[Coming change: ASU 2025-06]

ASU 2025-06 (issued September 2025) removes the project stages from ASC 350-40. Under the new model, capitalization starts when management has authorized and committed to funding the project and it is probable the project will be completed and the software will perform its intended function. That threshold is not met while significant development uncertainty remains: novel or unproven features that coding and testing have not yet resolved, or performance requirements that have not been identified or are still being substantially revised. The ASU also moves the website development guidance of ASC 350-50 into ASC 350-40. It is effective for annual periods beginning after December 15, 2027, and is eligible for testing starting January 1, 2028. Through December 31, 2027, the three-stage model in this chapter is the tested rule.

:::

<MultipleChoice>

At December 31, Year 3, Bear Co. reviews three internal-use software projects. Changes in how Bear uses the two systems in service indicate that their carrying amounts may not be recoverable.

| Software | Facts |
|---|---|
| Customer relationship system, in service | Carrying amount \$600,000; expected undiscounted cash flows \$650,000; fair value \$480,000 |
| Warehouse system, in service | Carrying amount \$200,000; expected undiscounted cash flows \$150,000; fair value \$130,000 |
| Human resources system, under development | Capitalized costs \$250,000; in December, Bear stopped the project, and completion is no longer probable |

What total impairment and abandonment loss should Bear recognize for Year 3?

- \$70,000
  > This keeps the abandoned project's costs on the books. When completion is no longer probable, uncompleted software is presumed to have no fair value, so its capitalized costs are written off.
- \$300,000
  > This measures the warehouse system's loss against its undiscounted cash flows (\$50,000). Undiscounted cash flows decide only whether an asset is impaired; the loss is carrying amount less fair value.
- [o] \$320,000
  > The warehouse system fails the recoverability test and is written down to fair value (\$70,000), and the abandoned project is written off (\$250,000).
- \$440,000
  > This also writes the customer relationship system down to fair value. Its undiscounted cash flows exceed its carrying amount, so it passes the recoverability test and no loss is recognized.

Internal-use software in service is tested under ASC 360: first recoverability, comparing the carrying amount with undiscounted cash flows, then a loss measured as carrying amount less fair value. The customer relationship system's \$650,000 of cash flows recovers its \$600,000 carrying amount, so it is not impaired. The warehouse system's \$150,000 does not recover \$200,000, so the loss is \$200,000 - \$130,000 = \$70,000. The abandoned project is written off in full. The total is \$70,000 + \$250,000 = \$320,000.

</MultipleChoice>

---

## Part 2: Software to Be Sold, Leased, or Marketed (ASC 985-20) {/* #part-2-software-to-be-sold-leased-or-marketed-asc-985-20 */}

### Scope and Technological Feasibility {/* #scope-and-technological-feasibility */}

ASC 985-20 applies to software a company develops (or buys and modifies) with the intent to **sell, lease, or otherwise market** it. The central milestone is **technological feasibility**: the point at which the company has shown that the product can be built to meet its design specifications. All costs incurred to establish technological feasibility are research and development under ASC 730 and are expensed.

Technological feasibility is established when the company has completed either:

- a **detailed program design**, or
- if it does not use a detailed program design, a **working model** that has been tested and confirmed to be consistent with the product design.

Capitalization then continues until the product is **available for general release** to customers. Costs after general release are expensed, and amortization of the capitalized amount begins.

```mermaid
graph LR
    A["Before technological<br/>feasibility<br/>Expense as R&D"] --> B["Feasibility to<br/>general release<br/>Capitalize"]
    B --> C["After general<br/>release<br/>Amortize"]
    style A fill:#ffd2cc,stroke:#333
    style B fill:#b4efbf,stroke:#333
    style C fill:#c2e2ff,stroke:#333
```

In practice, many companies reach technological feasibility only at the working-model stage, very close to release, so little is capitalized. On the exam, your job is to place each cost on the correct side of the two milestones.

<MultipleChoice>

Grizzly Inc. is developing an accounting application to sell to small businesses. It uses a detailed program design, which it completed on May 31, Year 1, with all high-risk development issues resolved. It completed a working model on September 30, Year 1, and the product was available for general release on December 1, Year 1. Grizzly's Year 1 costs were:

| Cost | Amount |
|---|---:|
| Planning and product design, January through March | \$90,000 |
| Preparing the detailed program design, April and May | 60,000 |
| Coding and testing, June through September | 300,000 |
| Coding and testing, October and November | 120,000 |
| Customer support, December | 20,000 |

What amount should Grizzly capitalize as software development costs?

- \$120,000
  > This treats the working model as the point of technological feasibility. A company that uses a detailed program design reaches technological feasibility when that design is complete, May 31.
- \$300,000
  > This stops capitalizing when the working model is complete. Capitalization continues until the product is available for general release, December 1.
- [o] \$420,000
  > The coding and testing from June through November, between the completed detailed program design and general release: \$300,000 + \$120,000.
- \$480,000
  > This adds the cost of preparing the detailed program design. Costs incurred to establish technological feasibility are research and development expense.

Under ASC 985-20, technological feasibility is established by a completed detailed program design or, if the company does not use one, a working model. Grizzly uses a detailed program design, so feasibility came on May 31. Costs from then until general release on December 1 are capitalized: \$300,000 + \$120,000 = \$420,000. The \$150,000 of planning and design work before May 31 is research and development expense, and customer support after release is expensed.

</MultipleChoice>

### Which Costs Are Capitalized {/* #which-costs-are-capitalized-1 */}

Between technological feasibility and general release, the costs of producing the **product masters** are capitalized. A product master is the completed version of the software, documentation, and training materials, ready for copying. Coding and testing done after technological feasibility are part of this cost.

Three kinds of cost are not capitalized as software:

- Costs before technological feasibility are research and development expense.
- Costs of **duplicating** the software, documentation, and training materials from the product masters, and of **physically packaging** the product, are inventory costs. They become cost of sales when the units are sold.
- **Maintenance and customer support** after release are expensed.

<MultipleChoice>

Kodiak Corp. develops a scheduling application to sell to customers. It does not prepare a detailed program design. It completed a working model, tested and confirmed to be consistent with the product design, on March 31, Year 1, and the product was available for general release on September 30, Year 1. Kodiak's Year 1 costs were:

| Cost | Amount |
|---|--:|
| Planning and concept design, before March 31 | \$120,000 |
| Coding and testing the working model, before March 31 | 80,000 |
| Coding after March 31 | 250,000 |
| Testing after March 31, before release | 90,000 |
| Documentation and training materials for the product masters, before release | 30,000 |
| Duplicating and packaging copies for customers, after release | 40,000 |
| Customer support, after release | 35,000 |

What amount should Kodiak capitalize as software development costs?

- [o] \$370,000
  > The coding (\$250,000), testing (\$90,000), and product master documentation (\$30,000) incurred between technological feasibility and general release.
- \$405,000
  > This adds customer support. Maintenance and customer support after release are expensed as incurred.
- \$410,000
  > This adds duplicating and packaging. Those costs come after the product masters are finished; they are inventory costs, charged to cost of sales as units are sold.
- \$450,000
  > This adds the cost of coding and testing the working model. Costs incurred to establish technological feasibility are research and development expense, even when they are coding and testing.

Under ASC 985-20, technological feasibility comes from a detailed program design or, without one, a working model; Kodiak's came on March 31. Costs of producing the product masters between that date and general release are capitalized: \$250,000 + \$90,000 + \$30,000 = \$370,000. The \$200,000 incurred before March 31 is research and development expense, duplication and packaging are inventory, and customer support is expensed.

</MultipleChoice>

### Example: Bear Co. Develops Tax Software for Sale {/* #example-bear-co-develops-tax-software-for-sale */}

Bear Co. develops a tax preparation product and incurs these costs:

| Cost | Amount | Timing |
| --- | --: | --- |
| Product planning and concept design | \$100,000 | Before technological feasibility |
| Coding and testing of an early prototype | \$300,000 | Before technological feasibility |
| *Working model completed (technological feasibility)* | | *Milestone* |
| Coding and testing after the working model | \$200,000 | Before general release |
| Final documentation and training materials | \$40,000 | Before general release |
| *Product available for general release* | | *Milestone* |
| Duplicating and packaging copies for customers | \$25,000 | After general release |
| Customer support | \$50,000 | After general release |

The two costs before the working model (\$400,000) are R&D expense. The two costs between the milestones (\$240,000) are capitalized. Duplication and packaging (\$25,000) go to inventory, and customer support (\$50,000) is expensed.

```journal
Dr. Research and Development Expense[x] 400,000
Dr. Capitalized Software Costs[a] 240,000
Dr. Inventory[a] 25,000
Dr. Customer Support Expense[x] 50,000
Cr. Cash[a] 715,000
```

### Amortization {/* #amortization-1 */}

Amortization begins when the product is available for general release. Each year, amortization is the **greater of** two amounts:

1. **Revenue-based:** the unamortized cost at the start of the year times the ratio of current-year gross revenue to the total of current and expected future gross revenue.
2. **Straight-line:** the unamortized cost at the start of the year divided by the remaining estimated economic life (including the current year).

$$
\text{Amortization} = \max\left(\text{Unamortized cost} \times \frac{\text{Current revenue}}{\text{Current + future revenue}},\; \frac{\text{Unamortized cost}}{\text{Remaining life}}\right)
$$

The straight-line amount acts as a floor, so the asset is never amortized more slowly than evenly over its life. When a product earns most of its revenue early, the revenue-based amount wins.

Continuing the example, Bear Co.'s \$240,000 of capitalized cost has a 4-year economic life. At release, it expects total revenue of \$1,200,000. Actual revenue is \$480,000 in Year 1 and \$360,000 in Year 2, and the estimate of total revenue does not change.

| | Year 1 | Year 2 |
| --- | --- | --- |
| Unamortized cost, beginning of year | \$240,000 | \$144,000 |
| Revenue ratio | \$480,000 / \$1,200,000 = 40% | \$360,000 / \$720,000 = 50% |
| Revenue-based amount | \$96,000 | \$72,000 |
| Straight-line amount | \$240,000 / 4 = \$60,000 | \$144,000 / 3 = \$48,000 |
| **Amortization (greater)** | **\$96,000** | **\$72,000** |
| Unamortized cost, end of year | \$144,000 | \$72,000 |

In Year 2 the denominator is the \$720,000 of revenue still expected at the start of the year (\$1,200,000 - \$480,000), and the straight-line amount spreads the remaining cost over the remaining 3 years. Working from the unamortized balance this way keeps total amortization equal to the capitalized cost. The Year 1 entry:

```journal
Dec 31, Year 1
Dr. Amortization Expense[x] 96,000
Cr. Accumulated Amortization (Software)[ca] 96,000
```

<MultipleChoice>

Polar Inc. develops software to sell. It capitalized \$900,000 of costs incurred between technological feasibility and the product's general release on January 1, Year 1. At release, Polar estimated an economic life of 4 years and total gross revenue of \$3,000,000. Revenue was \$1,200,000 in Year 1 and \$360,000 in Year 2, and the estimate of total revenue did not change. What amount of amortization should Polar recognize for Year 2?

- \$64,800
  > This applies Year 2's revenue to the original \$3,000,000 estimate (12% of \$540,000). Each year's ratio uses the revenue still expected at the start of that year, \$1,800,000 for Year 2.
- \$108,000
  > This is the revenue-based amount, \$540,000 × (\$360,000 ÷ \$1,800,000). Amortization is the greater of that amount and the straight-line amount.
- \$135,000
  > This spreads the unamortized cost over the original 4-year life. At the start of Year 2, only 3 years of the economic life remain.
- [o] \$180,000
  > The unamortized cost at the start of Year 2 is \$540,000 (\$900,000 less Year 1's \$360,000). Straight-line over the 3 remaining years gives \$180,000, more than the \$108,000 revenue-based amount.

In Year 1, the revenue-based amount, \$900,000 × (\$1,200,000 ÷ \$3,000,000) = \$360,000, exceeds the straight-line \$225,000, so amortization is \$360,000 and \$540,000 remains. In Year 2, the revenue-based amount is \$540,000 × 20% = \$108,000, because \$360,000 is 20% of the \$1,800,000 still expected. The straight-line amount is \$540,000 ÷ 3 = \$180,000. The straight-line amount is a floor, so Year 2 amortization is \$180,000, leaving \$360,000 to amortize over Years 3 and 4.

</MultipleChoice>

### Impairment: The Net Realizable Value Test {/* #impairment-the-net-realizable-value-test */}

At **each balance sheet date**, the company compares the unamortized capitalized cost with the product's **net realizable value (NRV)**: the estimated future gross revenue from the product, minus the estimated future costs of completing and disposing of it (including maintenance and customer support). Any excess of cost over NRV is written off. The reduced amount becomes the new cost basis and is not written back up later.

Polar Inc. has a software product with unamortized capitalized cost of \$180,000. After a competitor releases a better product, Polar Inc. expects \$200,000 of remaining revenue and \$90,000 of remaining costs. NRV is \$200,000 - \$90,000 = \$110,000, so the write-down is \$180,000 - \$110,000 = \$70,000.

```journal
Dr. Loss on Software Write-Down[lo] 70,000
Cr. Capitalized Software Costs[a] 70,000
```

<MultipleChoice>

Polar Inc. capitalized \$600,000 of costs for a software product it sells, which became available for general release on January 1, Year 1. At release, Polar estimated an economic life of 5 years and total gross revenue of \$2,000,000. Year 1 revenue was \$500,000. At December 31, Year 1, after a competitor releases a better product, Polar expects only \$400,000 of further revenue, with future costs of \$30,000 to sell and distribute the product and \$70,000 for maintenance and customer support. What amount should Polar report as the carrying amount of the capitalized software costs in its December 31, Year 1, balance sheet?

- [o] \$300,000
  > After Year 1 amortization of \$150,000, the unamortized cost of \$450,000 exceeds net realizable value of \$400,000 - \$30,000 - \$70,000 = \$300,000, so it is written down to \$300,000.
- \$370,000
  > This leaves maintenance and customer support out of net realizable value. The test subtracts all estimated future costs of completing and disposing of the product, including maintenance and support.
- \$400,000
  > This compares the unamortized cost with gross future revenue. Net realizable value is future revenue less the future costs of completing and disposing of the product.
- \$450,000
  > This records Year 1 amortization but skips the net realizable value test, which is required at each balance sheet date.

Year 1 amortization is the greater of the revenue-based amount, \$600,000 × (\$500,000 ÷ \$2,000,000) = \$150,000, and the straight-line amount, \$600,000 ÷ 5 = \$120,000, so it is \$150,000, leaving \$450,000. Net realizable value is \$400,000 - \$30,000 - \$70,000 = \$300,000, so Polar writes off \$150,000. The \$300,000 becomes the new cost basis and is not written back up later.

</MultipleChoice>

---

## Presentation {/* #presentation */}

Capitalized internal-use software is reported with intangible assets or with property and equipment, and its amortization follows the function the software supports (for example, selling and administrative expense). Capitalized software to be sold is usually a separate noncurrent asset, and its amortization is charged to cost of sales or a similar expense. Impairment losses are reported in operating income, and costs incurred before technological feasibility are included in R&D expense.

<MultipleChoice>

Bear Co. has capitalized costs for two software products: an expense-reporting system that its administrative staff uses, and a tax preparation product that it sells to customers. In which income statement line should Bear report the amortization of the expense-reporting system and of the tax product, respectively?

- Cost of sales; selling and administrative expense
  > This reverses the two. Amortization of internal-use software follows the function the software supports, and amortization of software sold to customers is charged to cost of sales.
- Research and development expense; cost of sales
  > Amortization of internal-use software is not research and development. It follows the function the software supports, here administration.
- Selling and administrative expense; research and development expense
  > Research and development expense includes the costs a seller incurs before technological feasibility. Once costs are capitalized, their amortization is charged to cost of sales or a similar expense.
- [o] Selling and administrative expense; cost of sales
  > The expense-reporting system supports administration, so its amortization is an administrative expense; the tax product's amortization is a cost of the product sold.

Amortization of capitalized internal-use software is reported with the function the software supports, so an administrative system's amortization is part of selling and administrative expense. Capitalized software to be sold is usually a separate noncurrent asset, and its amortization is charged to cost of sales or a similar expense. Research and development expense holds only the costs incurred before technological feasibility.

</MultipleChoice>

## Summary {/* #summary */}

| Question | Internal use (ASC 350-40) | For sale (ASC 985-20) |
| --- | --- | --- |
| When does capitalization start? | Preliminary stage complete, management commits to funding, completion is probable | Technological feasibility (detailed program design or working model) |
| When does it stop? | Software is substantially complete and ready for intended use | Product is available for general release |
| What is capitalized? | External direct costs, direct payroll, and interest during application development | Costs of the product masters, including coding and testing after feasibility |
| What is always expensed? | Preliminary stage costs, training, overhead, data conversion | Costs before feasibility (R&D), maintenance and support |
| How is it amortized? | Straight-line over useful life | Greater of revenue-based or straight-line, applied to the unamortized cost |
| How is impairment tested? | ASC 360: recoverability, then fair value, when indicators exist | NRV test at each balance sheet date |
| Can impairment be reversed? | No | No |

The deciding question is always **purpose**. Software built for the company's own use follows ASC 350-40 and is capitalized during application development. Software built to sell follows ASC 985-20 and is capitalized only after technological feasibility.
