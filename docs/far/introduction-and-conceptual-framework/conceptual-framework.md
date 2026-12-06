---
uid: far-conceptual-framework
---

# Conceptual Framework for Financial Reporting

The **FASB Conceptual Framework** is the set of objectives and fundamental concepts that the Financial Accounting Standards Board (FASB) uses to develop accounting standards. Think of it as the constitution of financial reporting: it does not prescribe specific rules, but every topic in the Accounting Standards Codification (ASC) is built on it, and preparers can use it to reason through transactions that no standard addresses. On the exam, the framework shows up in direct definition questions and, more quietly, as the logic behind classification answers. This chapter follows the framework's own order: the objective of reporting, the qualities that make information useful, the elements, recognition and measurement, and finally the assumptions and principles that sit underneath them.

## The Concepts Statements {/* #the-concepts-statements */}

The framework is set out in **Statements of Financial Accounting Concepts (SFACs)**, also called Concepts Statements. Since 2010 the FASB has been replacing the older statements with chapters of a single statement, SFAC No. 8, *Conceptual Framework for Financial Reporting*. With the measurement chapter issued in 2024, all of the older statements covered in this chapter have now been replaced:

| SFAC No. 8 chapter | Topic | Replaced |
|---|---|---|
| Chapter 1 (2010) | Objective of general purpose financial reporting | SFAC No. 1 |
| Chapter 3 (2010) | Qualitative characteristics of useful financial information | SFAC No. 2 |
| Chapter 4 (December 2021) | Elements of financial statements | SFAC No. 6 |
| Chapter 5 (August 2023) | Recognition and derecognition | The recognition guidance in SFAC No. 5 |
| Chapter 6 (July 2024) | Measurement | SFAC No. 5 and SFAC No. 7 |

Two further chapters address presentation (Chapter 7) and notes to financial statements (Chapter 8).

Concepts Statements are **not** authoritative GAAP (generally accepted accounting principles). The FASB has also removed references to them from the Codification itself (ASU 2024-02), which underlines that they guide standard setting rather than govern individual transactions. When no Codification topic addresses a transaction, an entity first looks for guidance on similar transactions within authoritative GAAP, and only then considers nonauthoritative sources such as the Concepts Statements, widely followed industry practice, and textbooks (ASC 105-10-05-2). Even then, a Concepts Statement helps the entity reason; it does not become GAAP. The Concepts Statements are still testable: the FAR blueprint lists the FASB Concepts Statements among its references.

<MultipleChoice>

Grizzly Inc. enters into a transaction that no topic in the FASB Accounting Standards Codification addresses, and the Codification has no guidance on similar transactions. Grizzly's controller turns to the FASB's Concepts Statements for help. Which of the following statements about the Concepts Statements is correct?

- [o] They guide the FASB in setting standards but are not authoritative GAAP.
  > The Concepts Statements set out the objectives and concepts the FASB uses to develop standards. Grizzly may consider them as nonauthoritative guidance, but they do not become GAAP.
- They are authoritative GAAP and override any conflicting Codification topic.
  > Apart from SEC rules for registrants, the Codification is the source of authoritative nongovernmental GAAP. A Concepts Statement never overrides it.
- They become authoritative GAAP for transactions that no topic addresses.
  > When the Codification is silent, an entity looks first to authoritative guidance on similar transactions and then to nonauthoritative sources, which include the Concepts Statements. They stay nonauthoritative.
- They apply only to public business entities that file with the SEC.
  > The framework underlies all of the FASB's standards, for public and private entities alike. Nothing in it limits it to SEC filers.

The Concepts Statements are the FASB's tools for setting standards, and they are not authoritative GAAP in any situation. When no topic addresses a transaction, Grizzly first considers authoritative guidance for similar transactions, then nonauthoritative sources such as the Concepts Statements, which help it reason toward an answer without becoming GAAP themselves.

</MultipleChoice>

---

## Objective of General Purpose Financial Reporting {/* #objective-of-general-purpose-financial-reporting */}

The objective of general purpose financial reporting (Chapter 1) is to provide **financial information about the reporting entity that is useful to existing and potential investors, lenders, and other creditors** in making decisions about providing resources to the entity.

To make those decisions, users need to assess the entity's prospects for future net cash inflows and how well management has discharged its stewardship of the entity's resources. That in turn requires information about the entity's economic resources and the claims against them (financial position) and about changes in those resources and claims (financial performance).

The key word is **decision-usefulness**, and the key audience is **capital providers**: investors and creditors, not managers, regulators, or the general public. Exam questions often offer one of those other groups as a distractor.

Consider Polar Co., which is deciding whether to extend a \$500,000 line of credit to Panda Industries. Polar will look at whether Panda has enough assets to cover its existing obligations, whether its revenue trends suggest it can repay, and whether its operating cash flow is positive and stable. That is exactly the kind of decision the framework is designed to support.

<MultipleChoice>

Under the FASB's conceptual framework, which of the following is a primary user of Panda Industries' general purpose financial statements?

- Panda's chief financial officer, who prepares the annual budget
  > Management can get the information it needs internally, so it does not need to rely on general purpose reports. It is not the audience they are directed to.
- A state agency that regulates Panda's factory emissions
  > Regulators may find the reports useful, but the reports are not primarily directed to them. The framework aims at those who provide resources to the entity.
- [o] A bank deciding whether to renew Panda's line of credit
  > Lenders are capital providers. General purpose reports are meant to help existing and potential investors, lenders, and other creditors decide whether to provide resources to the entity.
- A local newspaper writing about Panda's hiring plans
  > Members of the public may read the reports, but the framework does not direct them to the general public. Its audience is capital providers.

The objective of general purpose financial reporting is to provide financial information that is useful to existing and potential investors, lenders, and other creditors in making decisions about providing resources to the entity. A bank deciding whether to renew a line of credit is making exactly that decision. Management, regulators, and the public may use the reports too, but they are not the primary users.

</MultipleChoice>

---

## Qualitative Characteristics of Useful Information {/* #qualitative-characteristics-of-useful-information */}

Chapter 3 describes the qualities that make financial information useful. They come in two tiers. The **fundamental** characteristics, relevance and faithful representation, are required: information without both is not useful. The **enhancing** characteristics make information that is already relevant and faithfully represented more useful.

```mermaid
graph LR
    A["Useful<br/>information"] --> B["Fundamental"]
    A --> C["Enhancing"]
    B --> D["Relevance"]
    B --> E["Faithful<br/>representation"]
    D --> D1["Predictive<br/>value"]
    D --> D2["Confirmatory<br/>value"]
    D --> D3["Materiality"]
    E --> E1["Complete"]
    E --> E2["Neutral"]
    E --> E3["Free from<br/>error"]
    C --> F["Comparability"]
    C --> G["Verifiability"]
    C --> H["Timeliness"]
    C --> I["Understandability"]
```

### Relevance {/* #relevance */}

Information is **relevant** if it can make a difference in a user's decision. It does so by having **predictive value** (it helps users form expectations about future outcomes), **confirmatory value** (it gives feedback on earlier evaluations), or both.

**Materiality** is discussed alongside relevance, because both turn on what makes a difference to a decision maker, but the two can be distinguished: relevance is about what type of information is useful, while materiality is entity specific. Under Chapter 3 as amended in 2018, an omission or misstatement is material if, in light of the surrounding circumstances, its size makes it probable that the judgment of a reasonable person relying on the report would have been changed or influenced by including or correcting it. Because materiality depends on the entity's own circumstances, there is no universal dollar threshold: an amount that is material for a small company like Kodiak Partners may be immaterial for a large public company.

<MultipleChoice>

Under the FASB's current conceptual framework (Concepts Statement No. 8, Chapter 3), which of the following statements about materiality is correct?

- It is an enhancing qualitative characteristic, like comparability.
  > The enhancing characteristics are comparability, verifiability, timeliness, and understandability. Materiality is discussed with relevance, a fundamental characteristic.
- It applies to recognition decisions but not to disclosure decisions.
  > Materiality applies to an omission or misstatement anywhere in the financial report, including the notes. Both recognition and disclosure are subject to it.
- It is any amount equal to at least 5% of pretax income.
  > Percentages like this are rules of thumb used in practice. The framework sets no percentage, because what is material depends on the entity's circumstances.
- [o] It is entity specific, with no uniform quantitative threshold.
  > Materiality depends on the nature and size of the item in light of the entity's own circumstances, so the framework cannot set a single threshold for everyone.

An omission or misstatement is material if, in light of the surrounding circumstances, its size makes it probable that the judgment of a reasonable person relying on the report would have been changed or influenced. Relevance concerns what type of information is useful; materiality is specific to the entity, so the FASB does not prescribe a quantitative threshold.

</MultipleChoice>

### Faithful Representation {/* #faithful-representation */}

Information **faithfully represents** an economic phenomenon when it is **complete** (it includes everything a user needs to understand the phenomenon), **neutral** (it is free from bias in selection or presentation), and **free from error** (the description has no errors or omissions). Free from error does not mean perfectly precise. An estimate can be free from error if it is clearly described as an estimate and the process used to make it was applied without error.

"Faithful representation" replaced the older term "reliability" when Chapter 3 was issued in 2010. Expect the newer term on the exam.

<MultipleChoice>

Kodiak Corp.'s management can choose among several acceptable estimates of its warranty liability. Each year it picks whichever estimate lets the company meet the earnings target in its executive bonus plan, and it describes the amount accurately in the notes as an estimate. Under the FASB's conceptual framework, which quality of useful financial information does this practice most directly impair?

- [o] Neutrality, a component of faithful representation
  > A neutral depiction is free from bias in the selection or presentation of information. Choosing among acceptable estimates to hit a bonus target is bias in selection, even when each estimate is honestly labeled.
- Predictive value, a component of relevance
  > Predictive value concerns whether information helps users form expectations about future outcomes. The problem here is not the kind of information reported but the slant in choosing it.
- Freedom from error, a component of faithful representation
  > Free from error means the description has no errors and the estimation process was applied without error. Kodiak describes each estimate accurately as an estimate, so the defect is bias, not error.
- Verifiability, an enhancing qualitative characteristic
  > Verifiability is an enhancing characteristic: independent observers could agree that a depiction is faithful. The practice most directly fails a fundamental characteristic, through bias in what is selected.

Faithful representation has three components: complete, neutral, and free from error. Neutrality means no bias in the selection or presentation of information, so picking among acceptable estimates to produce a desired result fails it even if every estimate is described accurately. Because faithful representation is a fundamental characteristic, information that lacks it is not useful, however relevant it is.

</MultipleChoice>

### Enhancing Characteristics {/* #enhancing-characteristics */}

| Characteristic | Description |
|---|---|
| **Comparability** | Users can identify similarities and differences between entities or periods |
| **Verifiability** | Different knowledgeable and independent observers could reach consensus that the information is faithfully represented |
| **Timeliness** | Information is available to decision makers before it loses its capacity to influence decisions |
| **Understandability** | Information is classified, characterized, and presented clearly and concisely |

<MultipleChoice>

Grizzly Inc. estimates its liability for cleaning up a contaminated site at \$2,000,000, using an engineering model. Its auditor's specialist and an outside engineering firm, working independently from the same site data, each arrive at an estimate within 2% of Grizzly's. Under the FASB's conceptual framework, which qualitative characteristic do these results most directly demonstrate?

- Comparability, an enhancing characteristic
  > Comparability lets users identify similarities and differences between entities or periods. Nothing here compares Grizzly with another entity or another year.
- Confirmatory value, a component of relevance
  > Confirmatory value is feedback on earlier evaluations, such as actual results compared with a forecast. Here independent parties reproduce a current estimate.
- [o] Verifiability, an enhancing characteristic
  > Different knowledgeable and independent observers reached consensus, though not complete agreement, that the estimate faithfully represents the liability.
- Neutrality, a component of faithful representation
  > Neutrality is the absence of bias in selecting or presenting information. Independent observers agreeing on an amount shows that it can be verified, a separate quality.

Verifiability means that different knowledgeable and independent observers could reach consensus that a depiction is faithful. It may be direct (observing or counting) or indirect (checking the inputs of a model and recalculating the outputs with the same method), as the specialist and the engineering firm did here. It is an enhancing characteristic: it makes information that is already relevant and faithfully represented more useful.

</MultipleChoice>

### The Cost Constraint {/* #the-cost-constraint */}

The benefits of reporting financial information should justify the costs of providing and using it. This **cost constraint** applies to all financial reporting. It is a constraint on useful reporting, not a qualitative characteristic.

---

## Elements of Financial Statements {/* #elements-of-financial-statements */}

The framework defines **ten elements**, the building blocks of every financial statement. Since December 2021 the definitions have appeared in Chapter 4, which replaced SFAC No. 6.

### Balance Sheet Elements {/* #balance-sheet-elements */}

| Element | Definition |
| --- | --- |
| **Assets** | A present right of an entity to an economic benefit |
| **Liabilities** | A present obligation of an entity to transfer an economic benefit |
| **Equity (Net Assets)** | The residual interest in the assets of an entity after deducting its liabilities: $\text{Equity} = \text{Assets} - \text{Liabilities}$ |

These definitions replaced the SFAC No. 6 versions, which described assets and liabilities as "probable" future economic benefits and sacrifices. You may still see the older wording in some study materials.

<MultipleChoice>

Under the FASB's current conceptual framework (Concepts Statement No. 8, Chapter 4), which of the following is the definition of an asset?

- Probable future economic benefits obtained or controlled as a result of past events
  > This is the older SFAC No. 6 wording, which Chapter 4 replaced. The current definition drops the word "probable."
- [o] A present right of an entity to an economic benefit
  > This is the Chapter 4 definition. It looks at a right that exists now; how likely the benefit is affects recognition and measurement, not the definition.
- The residual interest in an entity's assets after deducting its liabilities
  > This defines equity (net assets), the element that remains after liabilities are subtracted from assets.
- A resource to which the entity holds legal title
  > Legal title is neither required nor enough. A lessee has an asset in its right to use leased property without owning it, and title to something with no economic benefit is not an asset.

Chapter 4 defines an asset as a present right of an entity to an economic benefit, and a liability as a present obligation of an entity to transfer an economic benefit. The older SFAC No. 6 definitions spoke of "probable" future benefits and sacrifices, and that wording still appears in some study materials. Whether an asset is recognized, and at what amount, are separate questions for the recognition and measurement chapters.

</MultipleChoice>

### Income Statement Elements {/* #income-statement-elements */}

| Element      | Definition |
| ------------ | ---------- |
| **Revenues** | Inflows or other enhancements of assets (or settlements of liabilities) from delivering or producing goods, rendering services, or carrying out other activities |
| **Expenses** | Outflows or other using up of assets (or incurrences of liabilities) from delivering or producing goods, rendering services, or carrying out other activities |
| **Gains**    | Increases in equity from transactions and other events and circumstances, except those that result from revenues or investments by owners |
| **Losses**   | Decreases in equity from transactions and other events and circumstances, except those that result from expenses or distributions to owners |

Chapter 4 dropped two phrases from the SFAC No. 6 definitions: "ongoing major or central operations" for revenues and expenses, and "peripheral or incidental" for gains and losses. Gains and losses are now defined by what they are not. The older phrases still appear in many study materials, and the Codification's definition of revenue in ASC 606 still refers to an entity's ongoing major or central operations, so the familiar distinction holds. The difference between revenue and a gain is the nature of the activity, not the effect on net assets. For Bear Co., a retailer, selling merchandise produces **revenue**, while selling a delivery truck at a profit produces a **gain**.

<MultipleChoice>

Panda Industries manufactures and sells kitchen appliances, and it also installs and repairs the appliances it sells. Which of the following should Panda report as a gain rather than as revenue?

- Amounts billed for installing appliances in customers' homes
  > Installation is one of the services Panda provides as part of its central operations, so the amounts billed are revenue.
- Fees for repairing appliances under service contracts
  > Repair services are one of Panda's regular activities, so the fees are revenue.
- [o] Profit on selling a forklift used in its warehouse
  > Selling equipment is not one of Panda's central operations. The excess of the price over the forklift's carrying amount is a gain, reported net.
- Proceeds from selling toasters to retail stores
  > Selling appliances is Panda's main business, so these proceeds are revenue.

The difference between revenue and a gain is the nature of the activity, not its effect on net assets. Revenues come from delivering goods, rendering services, or other activities that make up the entity's ongoing major or central operations; gains are increases in equity from other transactions and events. For Panda, selling, installing, and repairing appliances produce revenue, while selling a warehouse forklift at a profit produces a gain, reported as the net amount.

</MultipleChoice>

### Other Elements {/* #other-elements */}

| Element | Definition |
| --- | --- |
| **Comprehensive Income** | The change in equity during a period from nonowner sources. It includes net income plus other comprehensive income (OCI) items, such as unrealized gains and losses on available-for-sale (AFS) debt securities, foreign currency translation adjustments, and pension adjustments |
| **Investments by Owners** | Increases in equity from transfers of assets to the entity by owners |
| **Distributions to Owners** | Decreases in equity from transfers of assets from the entity to owners (dividends) |

Together these elements account for every change in equity. Equity changes either through transactions with owners (investments by owners and distributions to owners, such as dividends and purchases of treasury stock) or through comprehensive income, so comprehensive income can be found as the change in equity with the owner transactions taken out.

<MultipleChoice>

Kodiak Corp.'s total stockholders' equity was \$800,000 at January 1, Year 2, and \$950,000 at December 31, Year 2. During Year 2, Kodiak issued common stock for \$120,000 in cash, purchased treasury stock for \$30,000, and declared cash dividends of \$40,000, of which \$10,000 was unpaid at year-end. Kodiak's net income for Year 2 was \$85,000. What was Kodiak's comprehensive income for Year 2?

- \$70,000
  > This does not add back the treasury stock purchase. Paying cash to owners to buy back their shares is a distribution to owners, which reduced equity without being a loss.
- \$85,000
  > This is net income alone. Comprehensive income also includes other comprehensive income, which here is the \$15,000 of nonowner changes in equity beyond net income.
- \$90,000
  > This adds back only the \$30,000 of dividends paid. Equity falls when a dividend is declared, so all \$40,000 declared is a distribution to owners.
- [o] \$100,000
  > The \$150,000 increase in equity, less the \$120,000 invested by owners, plus the \$70,000 distributed to owners through treasury stock (\$30,000) and dividends (\$40,000).

Comprehensive income is the change in equity from nonowner sources: \$950,000 - \$800,000 - \$120,000 + \$30,000 + \$40,000 = \$100,000. Of that, \$85,000 is net income, so other comprehensive income was \$15,000. Whether the dividends have been paid does not matter, because the declaration is what reduces equity.

</MultipleChoice>

---

## Recognition and Derecognition {/* #recognition-and-derecognition */}

**Recognition** means depicting an item in the financial statements in both words and numbers, with the amount included in the statement totals. Disclosing an amount in the notes is not a substitute for recognizing it.

Chapter 5, issued in August 2023, sets out **three recognition criteria**. An item is recognized when:

1. **Definitions**: it meets the definition of an element of financial statements.
2. **Measurability**: it is measurable and has a relevant measurement attribute.
3. **Faithful representation**: it can be depicted and measured with faithful representation.

All three criteria are subject to the cost constraint and to materiality.

The older SFAC No. 5 list had four criteria, with relevance as a separate one. Chapter 5 drops relevance as a separate test, because an item that meets the three criteria is already relevant. If your study materials list four recognition criteria, they are out of date.

**Derecognition** is the reverse: removing an asset, liability, or equity item from the statements. It occurs when an item no longer meets any one of the three recognition criteria. For example, a receivable that has been collected no longer meets the definition of an asset.

<MultipleChoice>

Under the FASB's current conceptual framework (Concepts Statement No. 8, Chapter 5), which of the following is one of the criteria an item must meet to be recognized in the financial statements?

- It is relevant to the decisions of investors and creditors
  > Relevance was a separate criterion in the older SFAC No. 5 list of four. Chapter 5 drops it as a separate test, because an item that meets the three current criteria is already relevant.
- It is probable that economic benefits will flow to or from the entity
  > Probability is not one of the Chapter 5 criteria. The word "probable" came from the old SFAC No. 6 definitions of assets and liabilities, which Chapter 4 replaced.
- It is verifiable by independent observers
  > Verifiability is an enhancing qualitative characteristic, not a recognition criterion. Enhancing characteristics make useful information more useful; an item need not have them to be recognized.
- [o] It is measurable and has a relevant measurement attribute
  > This is the measurability criterion. The other two are that the item meets the definition of an element and that it can be depicted and measured with faithful representation.

Chapter 5 lists three recognition criteria: the item meets the definition of an element, it is measurable with a relevant measurement attribute, and it can be depicted and measured with faithful representation. All three are subject to the cost constraint and materiality. Study materials that list four criteria, including relevance, describe the superseded SFAC No. 5.

</MultipleChoice>

---

## Measurement {/* #measurement */}

Chapter 6, issued in July 2024, says that measurement is anchored in **prices**. When an exchange takes place, the price is an entry price to one party and an exit price to the other:

- An **entry price** is the price paid to acquire an asset or received to assume a liability.
- An **exit price** is the price received to sell an asset or paid to transfer or settle a liability.

From these prices come two measurement systems. Both record entry prices when an item is acquired and exit prices when it is sold or settled. They differ in what happens at each reporting date in between.

| | Entry price system | Exit price system |
|---|---|---|
| **Initial amount** | Cost (entry price) | Cost (entry price) |
| **At later reporting dates** | Cost is allocated over the benefit or obligation period, for example through depreciation, amortization, or interest accretion | The item is remeasured to its current exit price |
| **Most relevant when** | The entity's exit price is unique to it (for example, inventory or equipment used with other assets) | Entities would realize the same price for the item (for example, a commodity or a traded security) |
| **GAAP examples** | PP&E at depreciated cost; inventory at cost; bonds payable at amortized cost | Trading debt securities and equity securities at fair value |

Both systems rest on a common premise: an asset should not be reported above what is recoverable through use or sale, and a liability should not be reported below what it would take to settle it. That premise explains the write-downs you will see in later chapters, such as inventory written down to net realizable value and impaired long-lived assets.

In the Codification, these systems appear as specific **measurement attributes**:

| Attribute | Description | Example |
|---|---|---|
| **Historical cost** | Original transaction price | Property, plant, and equipment (PP&E) at acquisition cost |
| **Fair value** | Exit price in an orderly transaction between market participants | Trading debt securities, equity securities |
| **Net realizable value (NRV)** | Expected selling price less costs to complete and sell (for receivables, the amount expected to be collected) | Inventory under the lower of cost and NRV rule; accounts receivable (net of allowance) |
| **Current cost (replacement cost)** | Cost to acquire an equivalent asset today | "Market" in the lower of cost or market rule (used with last-in, first-out or the retail inventory method) |
| **Present value of future cash flows** | Discounted value of expected cash flows, used to estimate a price when none is observable | Long-term notes receivable and bonds payable at issuance |

Fair value measurement (ASC 820) is covered in its own chapter. In brief, it ranks inputs in a three-level hierarchy: Level 1 (quoted prices in active markets for identical items), Level 2 (other observable inputs), and Level 3 (unobservable inputs). Level 3 requires the most judgment.

<MultipleChoice>

At December 31, Year 2, Bear Co. holds the following assets:

| Asset | Cost | Other information |
|---|---:|---|
| Merchandise inventory, first-in, first-out (FIFO) | \$50,000 | Net realizable value \$46,000; replacement cost \$44,000 |
| Equity securities with readily determinable fair values | 30,000 | Fair value \$34,000 |
| Equipment bought two years ago | 100,000 | Accumulated depreciation \$40,000; appraised value \$70,000 |

What total amount should Bear report for these three assets in its December 31, Year 2, balance sheet?

- \$138,000
  > This carries inventory at replacement cost. Replacement cost was "market" under the lower of cost or market rule, which now applies only to last-in, first-out (LIFO) and the retail inventory method; FIFO inventory uses net realizable value.
- [o] \$140,000
  > Inventory at net realizable value (\$46,000), the equity securities at fair value (\$34,000), and the equipment at cost less accumulated depreciation (\$60,000).
- \$144,000
  > This carries inventory at its \$50,000 cost. Net realizable value is below cost, so the inventory is written down to \$46,000.
- \$150,000
  > This carries the equipment at its appraised value. Equipment stays at historical cost less accumulated depreciation, an entry price system, and is not written up when its value rises.

Each asset uses its own measurement attribute: FIFO inventory at the lower of cost and net realizable value, \$46,000; equity securities with readily determinable fair values at fair value, \$34,000 (an exit price system); and equipment at depreciated historical cost, \$100,000 - \$40,000 = \$60,000. The total is \$140,000.

</MultipleChoice>

---

## Underlying Assumptions {/* #underlying-assumptions */}

Four assumptions underlie financial reporting under GAAP.

**Economic entity.** The activities of the business are separate from those of its owners and other entities. Bear Co.'s financial statements do not include its CEO's personal expenses.

**Going concern.** The entity is assumed to continue operating long enough to carry out its existing commitments. This assumption justifies reporting assets at cost rather than at liquidation value. Under ASC 205-40, management must evaluate whether there is **substantial doubt** about the entity's ability to continue as a going concern within one year after the date the financial statements are issued (or available to be issued). If substantial doubt exists, management considers whether its plans alleviate it. Disclosure is required either way. If the plans alleviate the doubt, the entity discloses the conditions and the plans. If they do not, the entity must also state that there is substantial doubt.

**Monetary unit.** Financial statements are expressed in a stable monetary unit, such as U.S. dollars, and ignore changes in purchasing power. A \$100,000 building purchased in 2000 is still reported at its \$100,000 cost less accumulated depreciation.

**Periodicity.** The life of a business can be divided into artificial time periods (months, quarters, years). This assumption makes interim and annual reporting possible.

<MultipleChoice>

At December 31, Year 1, Panda Industries' management identifies conditions that raise substantial doubt about Panda's ability to continue as a going concern. Management plans to sell a division and refinance its debt. The plans are probable of being effectively implemented and, once implemented, will alleviate the substantial doubt. What should Panda disclose in its Year 1 financial statements?

- [o] The conditions, management's evaluation, and its plans
  > When management's plans alleviate the doubt, the notes still describe the principal conditions, management's evaluation of their significance, and the plans that alleviate the doubt.
- Nothing, because management's plans alleviate the substantial doubt
  > Disclosure is required whenever conditions raise substantial doubt, whether or not the plans alleviate it. Only the content of the disclosure changes.
- A statement that there is substantial doubt about Panda's ability to continue
  > That explicit statement is required only when the plans do not alleviate the substantial doubt. Here they do.
- The conditions alone, because plans are disclosed only if doubt remains
  > Management's plans are part of the disclosure in both cases. When they alleviate the doubt, they are the reason no explicit statement of substantial doubt is needed.

Under ASC 205-40, management evaluates whether conditions raise substantial doubt about the entity's ability to continue as a going concern within one year after the date the statements are issued (or available to be issued). If they do, disclosure is required either way. When management's plans alleviate the doubt, Panda discloses the principal conditions, management's evaluation of them, and the plans. Only if the plans do not alleviate the doubt must the notes also state that there is substantial doubt.

</MultipleChoice>

<MultipleChoice>

Bear Co. reports a warehouse it bought many years ago at its original cost of \$400,000 less accumulated depreciation, although general price levels have more than doubled since the purchase. Which assumption underlying financial reporting explains why Bear makes no adjustment for the change in the dollar's purchasing power?

- Economic entity
  > The economic entity assumption separates the business from its owners and other entities. It says nothing about changes in purchasing power.
- Going concern
  > Going concern explains why assets are reported at cost rather than at liquidation value. It does not address changes in the value of the dollar.
- Periodicity
  > Periodicity lets the entity divide its life into reporting periods. It does not explain why inflation is ignored.
- [o] Monetary unit
  > Financial statements are expressed in a stable monetary unit and ignore changes in its purchasing power, so the warehouse stays at its original cost less depreciation.

The monetary unit assumption treats the dollar as a stable unit of measure. That is why Bear still reports the warehouse at its \$400,000 cost less accumulated depreciation, with no adjustment for inflation. Going concern explains why Bear uses cost rather than liquidation value, but only the monetary unit assumption explains why it ignores the change in purchasing power.

</MultipleChoice>

## Principles of Financial Reporting {/* #principles-of-financial-reporting */}

### Historical Cost {/* #historical-cost */}

Assets and liabilities are initially recorded at their **original transaction price**, the entry price described above. GAAP then permits or requires fair value for certain items, such as trading securities and derivatives.

Grizzly Inc. buys equipment for \$80,000. It records the equipment at \$80,000, regardless of its appraised value:

```journal
Dr. Equipment[a]               80,000
    Cr. Cash[a]                    80,000
```

### Revenue Recognition (ASC 606) {/* #revenue-recognition-asc-606 */}

Revenue is recognized when (or as) the entity satisfies a **performance obligation** by transferring a promised good or service to a customer. ASC 606 applies a five-step model:

1. Identify the contract with a customer.
2. Identify the performance obligations in the contract.
3. Determine the transaction price.
4. Allocate the transaction price to the performance obligations.
5. Recognize revenue when (or as) each performance obligation is satisfied.

Cub Entertainment sells a \$120 annual streaming subscription on July 1 and collects the cash up front:

```journal
July 1
Dr. Cash[a]                    120
    Cr. Unearned Revenue[l]        120
```

It recognizes \$10 of revenue each month as it delivers the service:

```journal
July 31
Dr. Unearned Revenue[l]        10
    Cr. Service Revenue[r]         10
```

<MultipleChoice>

On October 1, Year 1, Cub Entertainment sold 600 annual streaming subscriptions at \$120 each and collected the cash. Each subscription runs for 12 months from October 1, and Cub provides the service evenly over that period. Cub spent \$9,000 on the marketing campaign that sold the subscriptions. What amounts should Cub report as subscription revenue for Year 1 and as unearned revenue at December 31, Year 1, respectively?

- \$0; \$72,000
  > This recognizes no revenue until the subscriptions end. Cub satisfies its performance obligation as it provides the service each month, so revenue is recognized over time.
- [o] \$18,000; \$54,000
  > Three of the twelve months, October through December, have passed: \$72,000 × 3/12 = \$18,000 earned, and \$54,000 is still owed in service.
- \$54,000; \$18,000
  > This reverses the two amounts, recognizing the nine months still to come as revenue. Only the months of service already provided are earned.
- \$72,000; \$0
  > This recognizes revenue when the cash is collected. Under ASC 606, revenue is recognized as the performance obligation is satisfied, not when the customer pays.

Cub collects \$72,000 (600 × \$120) and records it as unearned revenue, then recognizes \$6,000 a month as it provides the service. By December 31, Year 1, three months have passed, so Year 1 revenue is \$18,000 and the remaining \$54,000 is unearned revenue, a liability. The \$9,000 of marketing costs is an expense; it does not change the revenue.

</MultipleChoice>

### Expense Recognition (Matching) {/* #expense-recognition-matching */}

Expenses are recognized in the **same period** as the revenues they help generate, so the income statement shows the cost of earning each period's revenue. There are three ways to do this:

| Approach | When Used | Example |
|---|---|---|
| **Direct association (cause and effect)** | A direct link exists between the cost and revenue | Cost of goods sold matched to sales revenue |
| **Systematic and rational allocation** | The cost benefits multiple periods | Depreciation of equipment over its useful life |
| **Immediate recognition** | The cost has no future benefit or cannot be reasonably allocated | Advertising expense, CEO salary |

<MultipleChoice>

Under the expense recognition (matching) principle, which of the following costs should Bear Co. recognize as expense through systematic and rational allocation?

- Sales commissions on merchandise sold during the year
  > Commissions vary directly with the sales that earn them, so they are matched to that revenue by direct association (cause and effect).
- Salaries of the corporate accounting staff
  > Administrative salaries have no direct link to particular revenue and no future benefit that can be allocated, so they are recognized immediately.
- The cost of a television advertising campaign aired this year
  > Advertising is expensed as incurred or when the advertising first takes place, because its future benefit cannot be reasonably measured or allocated.
- [o] A premium paid in advance for a two-year insurance policy
  > The policy provides coverage over two years, so the premium is recorded as prepaid insurance and allocated to expense over the coverage period.

Costs that benefit several periods without a direct link to particular revenue, such as insurance, rent, and depreciation, are spread over those periods by systematic and rational allocation. Costs tied to specific revenue, such as cost of goods sold and sales commissions, are matched to that revenue. Costs with no measurable future benefit, such as advertising and administrative salaries, are expensed immediately.

</MultipleChoice>

### Full Disclosure {/* #full-disclosure */}

Financial statements should include all information needed to keep them from being misleading, whether on the face of the statements, in the notes, or in supplementary schedules. The notes are an integral part of the financial statements, not optional appendices. The first note typically describes significant accounting policies (ASC 235).

---

## Accrual Basis vs. Cash Basis {/* #accrual-basis-vs-cash-basis */}

Under the **accrual basis**, which GAAP requires, transactions are recognized when the economic event occurs, regardless of when cash changes hands. Revenue is recognized when a performance obligation is satisfied, and expenses are recognized when incurred. Under the **cash basis**, revenue is recognized when cash is received and expenses when cash is paid.

The cash basis is not GAAP, and the exam assumes the accrual basis unless a question says otherwise. Converting from one basis to the other, though, is a very common exam task.

Sloth Security collected \$300,000 in cash from customers during the year. Additional information:

| Item | Beginning of Year | End of Year |
|---|--:|--:|
| Accounts receivable (AR) | \$40,000 | \$55,000 |
| Unearned revenue | \$10,000 | \$6,000 |

Accrual-basis revenue is:

$$\text{Revenue} = \text{Cash collected} + \text{Increase in AR} + \text{Decrease in unearned revenue}$$

$$\text{Revenue} = \$300{,}000 + (\$55{,}000 - \$40{,}000) + (\$10{,}000 - \$6{,}000) = \$319{,}000$$

The \$15,000 increase in AR is revenue earned this year but not yet collected. The \$4,000 decrease in unearned revenue is cash collected in an earlier year and earned this year. Both are added to cash collections.

Expenses convert the same way, from the other side of the balance sheet. Start with cash paid, add the increase in accrued liabilities (costs incurred this year but not yet paid), and subtract the increase in prepaid expenses (cash paid this year for costs of later years):

$$\text{Expense} = \text{Cash paid} + \text{Increase in accrued liabilities} - \text{Increase in prepaid expenses}$$

A decrease in either balance works in the opposite direction: a decrease in accrued liabilities means some of this year's payments settled last year's expenses, and a decrease in prepaid expenses means last year's prepayments were used up this year.

:::tip[Reason from first principles]

When an exam question describes an unfamiliar item, walk through the framework in order. Does the item meet the definition of an element? Can it be measured with a relevant attribute? Can it be depicted faithfully? If the answer to any of these is no, the item is not recognized, though it may still need disclosure.

:::

<MultipleChoice>

Polar Co. keeps its books on the cash basis. During Year 2, it paid \$250,000 in cash for operating expenses and collected \$410,000 from customers. Its records show the following balances:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Prepaid expenses | \$12,000 | \$18,000 |
| Accrued expenses payable | 5,000 | 9,000 |

What amount should Polar report as operating expenses for Year 2 under the accrual basis?

- \$240,000
  > This subtracts the \$4,000 increase in accrued expenses. Costs incurred in Year 2 but not yet paid are Year 2 expenses, so an increase in accrued expenses is added to cash paid.
- [o] \$248,000
  > Cash paid of \$250,000, less the \$6,000 increase in prepaid expenses (cash paid for later periods), plus the \$4,000 increase in accrued expenses (Year 2 costs not yet paid).
- \$252,000
  > This reverses both adjustments: it adds the increase in prepaid expenses and subtracts the increase in accrued expenses.
- \$260,000
  > This adds the \$6,000 increase in prepaid expenses. Cash spent on prepayments that are still unused at year-end is an asset, not a Year 2 expense, so the increase is subtracted.

Accrual-basis expense is cash paid, adjusted for the changes in the related prepaid and accrued balances: \$250,000 - (\$18,000 - \$12,000) + (\$9,000 - \$5,000) = \$248,000. The \$410,000 collected from customers relates to revenue, not expenses, and is not used.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners keeps its books on the cash basis. During Year 2, it collected \$500,000 from customers and paid \$300,000 for operating expenses. Its records show the following balances:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Accounts receivable | \$60,000 | \$45,000 |
| Unearned revenue | 8,000 | 20,000 |

What amount should Kodiak report as revenue for Year 2 under the accrual basis?

- [o] \$473,000
  > Cash collected of \$500,000, less the \$15,000 decrease in receivables (cash for revenue earned in Year 1) and the \$12,000 increase in unearned revenue (cash for services not yet performed).
- \$497,000
  > This adds the \$12,000 increase in unearned revenue. Cash collected for services Kodiak has not yet performed is a liability, not revenue, so the increase is subtracted.
- \$503,000
  > This adds the \$15,000 decrease in receivables. Part of the cash collected in Year 2 paid for revenue earned in Year 1, so a decrease in receivables is subtracted.
- \$527,000
  > This reverses both adjustments, adding the decrease in receivables and the increase in unearned revenue.

Accrual-basis revenue is cash collected plus the increase in accounts receivable plus the decrease in unearned revenue. Here receivables fell by \$15,000 and unearned revenue rose by \$12,000, so both adjustments are subtracted: \$500,000 - \$15,000 - \$12,000 = \$473,000. The \$300,000 paid for operating expenses relates to expenses, not revenue.

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept                   | Key Points |
| ------------------------- | ---------- |
| **Objective**             | Provide decision-useful information to investors, lenders, and other creditors |
| **Fundamental qualities** | Relevance (predictive value, confirmatory value, materiality) and faithful representation (complete, neutral, free from error) |
| **Enhancing qualities**   | Comparability, verifiability, timeliness, understandability |
| **Elements**              | Assets, liabilities, equity, revenues, expenses, gains, losses, comprehensive income, investments by owners, distributions to owners |
| **Recognition**           | Meets an element definition, is measurable with a relevant attribute, and can be faithfully represented (Chapter 5) |
| **Measurement**           | Entry price system (cost, then allocation) or exit price system (remeasurement each period) (Chapter 6) |
| **Assumptions**           | Economic entity, going concern, monetary unit, periodicity |
| **Principles**            | Historical cost, revenue recognition, matching (expense recognition), full disclosure |
| **Constraint**            | Cost-benefit |
| **Basis**                 | Accrual basis is GAAP; cash basis is not |
