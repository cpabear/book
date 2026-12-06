---
uid: far-not-for-profit-accounting
---

# Not-for-Profit Accounting

Private colleges, museums, charities, and nongovernmental hospitals have no owners and no profit motive, but they still need financial statements. Their readers, mainly donors, grantors, creditors, and members, want to know what resources the organization has, what restrictions donors have placed on them, and how much of its spending goes to its mission. Nongovernmental not-for-profit entities (NFPs) follow generally accepted accounting principles (GAAP) set by the Financial Accounting Standards Board (FASB), mainly Topic 958 of the Accounting Standards Codification (ASC), and they use the **full accrual basis**. FAR tests the NFP financial statements, how contributions are recognized and classified, contributed services, and transfers through intermediaries. This chapter starts with the three statements, then covers contributions and the other revenue streams, and ends with a worked statement of activities.

---

## Financial Statements Overview {/* #financial-statements-overview */}

NFPs prepare three financial statements, where a business prepares four:

| NFP Statement | Commercial Equivalent |
|---|---|
| Statement of Financial Position | Balance Sheet |
| Statement of Activities | Income Statement (and statement of changes in equity) |
| Statement of Cash Flows | Statement of Cash Flows |

There is no statement of stockholders' equity, because an NFP has no owners. **Net assets** take the place of equity, and the statement of activities reports their changes.

Every NFP must also present an **analysis of expenses by both function and nature** in one location: on the face of the statement of activities, in a separate statement (often called a statement of functional expenses), or in the notes.

| Classification Type | Examples |
|---|---|
| **Functional** (what the money was spent for) | Program services, management and general, fundraising |
| **Natural** (what kind of cost it was) | Salaries, rent, depreciation, supplies |

<MultipleChoice>

Bruin Community Foundation, a nongovernmental, not-for-profit entity, is not a voluntary health and welfare entity. It reports its expenses by function (program services, management and general, and fundraising) on the face of its statement of activities. What must Bruin also report about the natural classification of its expenses, such as salaries, rent, and depreciation?

- Nothing, because only voluntary health and welfare entities report it
  > This was the former rule, which the FASB replaced. Every NFP now presents an analysis of expenses by both function and nature.
- A separate statement of functional expenses, which every NFP must present
  > A separate statement is one place to present the analysis, but not the only one. The analysis may also be on the face of the statement of activities or in the notes.
- Natural classes in place of the functional classes on its statement
  > Reporting by nature does not replace reporting by function. Every NFP reports expenses by function and also analyzes them by nature.
- [o] An analysis by function and nature, in a statement or the notes
  > The analysis must show expenses by function and by nature in one location, which may be the face of the statement of activities, a separate statement, or the notes.

Every NFP reports expenses by function and presents an analysis of expenses by both function and nature in one location: on the face of the statement of activities, in a separate statement of functional expenses, or in the notes. Bruin can meet the requirement with a table in its notes that splits each natural expense category among its functions.

</MultipleChoice>

---

## Statement of Financial Position {/* #statement-of-financial-position */}

The statement of financial position reports assets, liabilities, and net assets. Its purpose is to give donors, creditors, and others information about the NFP's **liquidity**, its **financial flexibility**, and the relationship between its assets and liabilities. Assets are presented in order of liquidity or classified as current and noncurrent. Net assets are divided into two classes:

```mermaid
graph LR
    A[Total net assets] --> B["Without donor<br/>restrictions"]
    A --> C["With donor<br/>restrictions"]
    B --> D[Undesignated]
    B --> E[Board-designated]
    C --> F["Purpose or time<br/>restricted"]
    C --> G["Perpetual<br/>(endowment)"]
```

### Net Assets Without Donor Restrictions {/* #net-assets-without-donor-restrictions */}

These are resources with **no donor-imposed restrictions**. The governing board may set some of them aside for a purpose, creating **board-designated** funds (a board-designated endowment is sometimes called a **quasi-endowment**). Board-designated funds stay in the **without donor restrictions** class, because the board can reverse its own designation at any time. They may be shown separately within that class or disclosed in the notes.

### Net Assets With Donor Restrictions {/* #net-assets-with-donor-restrictions */}

These are resources subject to **donor-imposed** stipulations of two kinds:

- **Purpose or time restrictions**: the donor specifies how or when the funds may be used (for example, "use for scholarships next year").
- **Perpetual restrictions**: the donor requires that the principal be maintained permanently, as in an endowment. Only the investment return may be spent, subject to any further restrictions.

Notes to the statement of financial position describe the amounts and purposes of donor restrictions and board designations. NFPs also disclose information about **liquidity**: qualitative information on how they manage liquid resources to meet cash needs for general expenditures within one year, and quantitative information on the financial assets available for those expenditures within one year of the balance sheet date. [Worked Example: NFP Statement of Financial Position](./nfp-statement-of-financial-position.md) builds a complete statement and its liquidity note from a trial balance and supporting documents.

---

## Statement of Activities {/* #statement-of-activities */}

The statement of activities reports revenues, expenses, gains, and losses, and the change in each class of net assets and in total net assets.

| Line Item | Description |
|---|---|
| Change in net assets without donor restrictions | Unrestricted revenues and gains, plus net assets released from restrictions, minus expenses |
| Change in net assets with donor restrictions | Restricted contributions and investment returns, minus net assets released from restrictions |
| Change in total net assets | Sum of both classes |

**Expenses are always reported in the without donor restrictions column.** When the NFP spends restricted resources for their intended purpose, the restriction is satisfied, and the amount is **reclassified** from with donor restrictions to without donor restrictions:

```journal
Dr. Net assets with donor restrictions[e] 50,000
    Cr. Net assets without donor restrictions[e] 50,000
```

This reclassification appears in the statement of activities as **net assets released from restrictions**: a decrease in the with-restrictions column and an increase in the without-restrictions column, where the related expense is reported. A time restriction is released the same way when the time passes.

If a contribution is received and its restriction is satisfied in the **same reporting period**, the NFP may elect to report it directly as without donor restrictions. The election is an accounting policy that must be applied consistently and disclosed.

<MultipleChoice>

Bruin Community Foundation, a nongovernmental, not-for-profit entity, has adopted and disclosed a policy of reporting donor-restricted contributions whose restrictions are met in the year they are received as contributions without donor restrictions. In Year 2:

| Item | Amount |
|---|---:|
| Gift received in Year 2 for the Year 2 summer reading camp, all spent on the camp in Year 2 | \$60,000 |
| Time-restricted pledge made in Year 1, collected when due in Year 2 | 25,000 |
| Spent in Year 2 from a \$40,000 gift received in Year 1 for the tutoring program | 30,000 |
| Gift received in Year 2 for a new building; construction has not begun | 50,000 |

What amount should Bruin report as net assets released from restrictions in Year 2?

- [o] \$55,000
  > The pledge's time restriction expired in Year 2 (\$25,000), and \$30,000 of the tutoring gift was spent for its purpose. Under its policy, Bruin reports the camp gift as without donor restrictions from the start.
- \$65,000
  > This releases the whole \$40,000 tutoring gift. A purpose restriction is released only as the money is spent for the purpose, so \$10,000 stays restricted.
- \$105,000
  > This also releases the building gift. Construction has not begun, so the donor's purpose has not been met and the gift stays restricted.
- \$115,000
  > This also runs the camp gift through net assets with donor restrictions. Bruin's policy reports a gift whose restriction is met in the year it is received as without donor restrictions, so there is nothing to release.

Net assets are released from restrictions when the donor's purpose is met or a time restriction expires: \$25,000 for the pledge that came due and \$30,000 spent on tutoring, \$55,000 in all. The building gift stays restricted until Bruin uses it for the building. The camp gift was received and spent in the same year, and Bruin's disclosed policy reports such gifts directly as without donor restrictions, so it never enters the restricted column.

</MultipleChoice>

### Program Services vs. Supporting Services {/* #program-services-vs-supporting-services */}

Expenses are reported by **function**:

| Category | Examples |
|---|---|
| **Program services** | Direct mission activities, such as education, patient care, and research |
| **Supporting services: management and general** | Accounting, human resources, the executive office |
| **Supporting services: fundraising** | Donor solicitation, special events, grant writing |

<MultipleChoice>

Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, rescues and cares for injured bears and teaches the public about them. Its Year 1 expenses included:

| Expense | Amount |
|---|---:|
| Salaries of animal care staff | \$420,000 |
| Depreciation of the animal hospital | 60,000 |
| Bear safety brochures mailed to hikers, with no request for donations | 20,000 |
| Salaries of the executive office | 110,000 |
| Annual audit | 30,000 |
| Salary of a grant writer | 45,000 |

What amount should Grizzly report as program services expense for Year 1?

- \$440,000
  > This leaves out the depreciation of the animal hospital, as if depreciation were an administrative cost. Depreciation is a natural classification; by function, it belongs to the activity that uses the asset, here animal care.
- \$480,000
  > This leaves out the bear safety brochures. Teaching the public is part of Grizzly's mission, and the brochures ask for nothing, so they are a program cost, not fundraising.
- [o] \$500,000
  > Animal care salaries (\$420,000), depreciation of the animal hospital (\$60,000), and the educational brochures (\$20,000) all carry out the mission directly.
- \$545,000
  > This adds the grant writer's salary. Grant writing raises money for the programs but is not itself a mission activity: it is fundraising, a supporting service.

Expenses are classified by function: program services carry out the mission, and supporting services are management and general and fundraising. Grizzly's program services are \$420,000 + \$60,000 + \$20,000 = \$500,000. The executive office and the audit (\$140,000) are management and general, and the grant writer (\$45,000) is fundraising. Salaries and depreciation are natural classes, assigned to whichever function they serve.

</MultipleChoice>

### Joint Cost Allocation {/* #joint-cost-allocation */}

Some activities serve both program and fundraising functions, such as a mailing that educates the public and also asks for donations. The **joint costs** of such an activity may be allocated between functions only if all three criteria are met: **purpose**, **audience**, and **content**. If any criterion is not met, all costs of the activity are reported as fundraising. The purpose and content criteria require the activity to call for a specific action that helps accomplish the mission, such as "read to your child every day," rather than only asking for money. The audience criterion fails if the audience was chosen mainly for its ability or likelihood to give, such as a list of past donors, unless it was also chosen because it needs or can act on the program message.

Bruin Community Foundation mails 100,000 brochures about childhood literacy (a program purpose) that also include a donation envelope. Total cost is \$200,000. The foundation meets all three criteria and determines that 60% of the cost relates to the educational content, so it reports \$120,000 as program expense and \$80,000 as fundraising expense.

<MultipleChoice>

Bruin Community Foundation, a nongovernmental, not-for-profit entity, mailed 50,000 brochures that explain the benefits of reading aloud to young children, urge parents to read to their children for 20 minutes a day, and include a reply card asking for donations. The mailing cost \$90,000, and Bruin estimates that 40% of the content is educational. Bruin chose the recipients only because they had given to similar charities in the past, not because they have young children. What amount, if any, of the mailing's cost should Bruin report as program services expense?

- [o] \$0
  > The audience was chosen for its likelihood to give, not for its need for the reading message, so the audience criterion fails. All \$90,000 is fundraising expense.
- \$36,000
  > This allocates 40% of the cost to programs. Joint costs may be allocated only when the purpose, audience, and content criteria are all met, and the audience criterion fails here.
- \$54,000
  > This allocates 60% to programs, the share of the content that is not educational. Even the right percentage could not be used, because the audience criterion fails.
- \$90,000
  > This treats the whole mailing as a program activity. It asks for donations, and its audience was picked for its giving history, so it is a fundraising activity.

Joint costs of an activity with both program and fundraising elements may be allocated between functions only if the activity meets all three criteria: purpose, audience, and content. The brochure's call to action (read to your children every day) can satisfy the purpose and content criteria, but the audience was selected only for its likelihood to contribute, so the audience criterion is not met. When any criterion fails, all costs of the activity, including those of the educational content, are reported as fundraising expense: \$90,000.

</MultipleChoice>

---

## Statement of Cash Flows {/* #statement-of-cash-flows */}

NFPs follow the same **ASC 230** rules as businesses and classify cash flows as operating, investing, or financing. Either the direct or the indirect method may be used.

| Activity | Examples |
|---|---|
| **Operating** | Cash from service recipients, contributions without donor restrictions, contributions restricted for current operations, interest and dividends received |
| **Investing** | Purchases and sales of investments, purchases of equipment |
| **Financing** | Proceeds from borrowing, contributions (and investment income) **restricted by donors for long-term purposes** (acquiring long-lived assets or adding to endowments) |

:::tip[Exam rule]

Contributions that donors restrict for the **acquisition of long-lived assets** or for **endowment** are **financing** inflows, not operating. A contribution the **board** designates for construction, with no donor restriction, remains an **operating** inflow.

:::

Polar University receives a \$500,000 unrestricted donation, and the board votes to set it aside for a new library wing. The \$500,000 is an operating cash inflow, because the restriction is internal, not donor-imposed. Likewise, under ASU 2023-08, crypto assets received as a contribution and converted into cash nearly immediately produce an operating cash inflow, unless the donor restricted them for a long-term purpose (then the cash is a financing inflow).

<MultipleChoice>

Polar University, a nongovernmental, not-for-profit entity, received the following cash in Year 1. Which receipt should Polar report as a financing inflow in its statement of cash flows?

- Dividends earned on investments that no donor has restricted
  > Investment income without donor restrictions is an operating cash inflow, like the interest and dividends a business receives.
- Proceeds from selling investments held in the endowment
  > Sales of investments are investing activities, whether or not the investments are held in an endowment.
- A cash gift restricted to next year's tutoring program
  > A gift restricted to current operations, such as a program, is an operating inflow. Only a donor restriction to a long-term purpose moves a gift to financing.
- [o] Dividends a donor requires Polar to add to an endowment
  > Investment income that a donor restricts to increasing an endowment is restricted to a long-term purpose, so it is a financing inflow, like the endowment gift itself.

NFPs classify cash flows as businesses do, with one addition: contributions, and investment income, that donors restrict to long-term purposes (acquiring long-lived assets or establishing or adding to an endowment) are financing inflows. Dividends that must be added to an endowment are restricted to a long-term purpose. Unrestricted investment income and gifts for current programs are operating inflows, and proceeds from selling investments are investing inflows.

</MultipleChoice>

### Indirect Method {/* #indirect-method */}

Under the indirect method, an NFP reconciles the **change in total net assets** (its counterpart to net income) to net cash from operating activities. The reconciliation adds back noncash expenses, adjusts for changes in operating assets and liabilities, and **subtracts contributions restricted for long-term purposes**, because those cash receipts belong in financing activities.

Polar University reports a \$900,000 increase in total net assets. That change includes a \$400,000 cash contribution restricted by the donor for a new laboratory building and \$150,000 of depreciation. Accounts receivable increased by \$50,000, and accounts payable increased by \$20,000.

| | Amount |
|---|---:|
| Change in net assets | \$900,000 |
| Add: depreciation | 150,000 |
| Less: increase in accounts receivable | (50,000) |
| Add: increase in accounts payable | 20,000 |
| Less: contributions restricted for long-term purposes | (400,000) |
| **Net cash provided by operating activities** | **\$620,000** |

The \$400,000 appears instead in financing activities as "proceeds from contributions restricted for the acquisition of long-lived assets."

<MultipleChoice>

Bruin Community Foundation, a nongovernmental, not-for-profit entity, prepares its statement of cash flows using the indirect method. For Year 1 it reports:

| Item | Amount |
|---|---:|
| Increase in total net assets | \$600,000 |
| Depreciation expense | 80,000 |
| Increase in accounts payable | 15,000 |
| Cash gift the donor restricted to a permanent endowment | 250,000 |
| Unrestricted cash gifts the board designated for a new building | 100,000 |

Both gifts were received in cash during Year 1 and are included in the increase in net assets. What amount should Bruin report as net cash provided by operating activities for Year 1?

- \$345,000
  > This also subtracts the board-designated gifts. A board designation is an internal decision, not a donor restriction, so those gifts remain operating cash inflows.
- \$415,000
  > This subtracts the increase in accounts payable. A larger payables balance means some expenses were not yet paid in cash, so the increase is added back.
- [o] \$445,000
  > Start with the \$600,000 change in net assets, add back depreciation (\$80,000) and the increase in payables (\$15,000), and subtract the endowment gift (\$250,000), which belongs in financing activities.
- \$695,000
  > This leaves the endowment gift in operating activities. Contributions that donors restrict to endowment or to buying long-lived assets are financing inflows, so the indirect method subtracts them.

\$600,000 + \$80,000 + \$15,000 - \$250,000 = \$445,000. The \$250,000 appears in financing activities as proceeds from contributions restricted for endowment. The \$100,000 the board set aside for a building stays in operating activities, because only a donor's restriction to a long-term purpose moves a contribution to financing.

</MultipleChoice>

---

## Revenue Recognition for NFPs {/* #revenue-recognition-for-nfps */}

NFP revenue falls into two broad groups: **exchange transactions** and **contributions**.

```mermaid
graph TD
    A[NFP Revenue] --> B[Exchange Transactions]
    A --> C[Contributions]
    B --> D[Apply ASC 606, Revenue from Contracts]
    C --> E[Apply ASC 958, Contribution Accounting]
    E --> F{Conditional?}
    F -->|No, unconditional| G[Recognize when received/pledged]
    F -->|Yes, conditional| H[Recognize when condition is met]
```

### Exchange Transactions {/* #exchange-transactions */}

In an exchange transaction, each party receives and gives up approximately **equal value**. Tuition, patient fees, and membership dues that provide substantial benefits to members are examples. Exchange transactions follow ASC 606, the same revenue rules businesses use: revenue is recognized when (or as) the NFP satisfies a performance obligation. Exchange revenue is classified as **without donor restrictions**.

Receivables from exchange transactions are measured like any business's receivables, using the current expected credit loss (CECL) model. ASU 2025-12, eligible for testing January 1, 2027, makes that explicit for NFPs. Under ASU 2025-05, any entity may elect a practical expedient for current receivables that assumes conditions at the balance sheet date do not change. An entity that elects it and is not a public business entity, which includes every NFP, may also consider collections after the balance sheet date. Pledges (promises to give) are outside CECL's scope; Topic 958 measures them, as shown below.

### Contributions: General Rules {/* #contributions-general-rules */}

A **contribution** is an unconditional, voluntary, nonreciprocal transfer of assets (or settlement of liabilities) in which the resource provider does not receive equal value in return.

| Concept | Rule |
|---|---|
| Unconditional promise (pledge) | Recognize a receivable and **revenue** when the promise is made, net of estimated uncollectible amounts |
| Conditional promise | Do **not** recognize until the condition is met |
| Cash contributions | Recognize at the amount received |
| Noncash contributions | Recognize at **fair value** on the date of the gift |

A promise is **conditional** only if it contains both a **barrier** (something the NFP must achieve, or that must happen, before it is entitled to the assets) and a **right of return** of assets transferred or a **right of release** from the promise if the barrier is not overcome. A restriction on how the money may be used is **not** a condition. A gift "for scholarships" is unconditional and restricted; a gift "if you raise a matching \$500,000" is conditional.

Grants to NFPs from governments are judged by these same rules. A benefit to the general public is not value received by the government, so most such grants are contributions, often conditional ones. A common example is a cost-reimbursement grant, which pays the NFP only for the allowable costs it incurs, so the government owes nothing for amounts the NFP does not spend. Incurring the allowable costs is the barrier, so the NFP recognizes revenue as it incurs them, with a receivable for any reimbursement not yet received. ASU 2025-10, which creates a separate model for government grants, applies only to business entities and excludes NFPs.

<MultipleChoice>

On July 1, Year 1, a state agency awarded Bruin Community Foundation, a nongovernmental, not-for-profit entity, a \$300,000 grant to run a job-training program for local residents. The state reimburses allowable costs as Bruin incurs them, and it owes Bruin nothing for any part of the grant that Bruin does not spend on allowable costs. In Year 1, Bruin incurred \$120,000 of allowable costs. The state paid \$90,000 of them by December 31, Year 1, and the rest in January, Year 2. What amount should Bruin report as grant revenue for Year 1?

- \$0
  > This waits until the whole program is finished. Each allowable cost Bruin incurs overcomes part of the barrier, so revenue is recognized as the costs are incurred.
- \$90,000
  > This is the cash received. Bruin earned its right to reimbursement for all \$120,000 of costs incurred in Year 1; the \$30,000 not yet paid is a receivable.
- [o] \$120,000
  > The grant is a conditional contribution whose barrier is incurring allowable costs. Bruin overcame \$120,000 of it in Year 1.
- \$300,000
  > This recognizes the whole award when it is made. Bruin is entitled to the money only as it incurs allowable costs, so the other \$180,000 is not yet revenue.

The state receives nothing of commensurate value in return, because the training benefits the public, so the grant is a contribution. It is conditional, because it has a barrier (incurring allowable costs) and releases the state from paying amounts Bruin does not spend. Revenue is recognized as the barrier is overcome: \$120,000 in Year 1, with a \$30,000 receivable at year-end. Bruin discloses the remaining \$180,000 as a conditional promise.

</MultipleChoice>

### Unconditional Promises to Give (Pledges) {/* #unconditional-promises-to-give-pledges */}

When a donor makes an unconditional pledge, the NFP records a receivable and revenue immediately, even though the cash comes later.

On November 15, a donor pledges \$100,000 to Bruin Community Foundation, payable in full on March 1 of the following year. The foundation estimates that 3% will be uncollectible. Because the cash is due in a later period, the pledge carries an **implied time restriction**, so the revenue is reported as with donor restrictions:

```journal
Nov 15
Dr. Pledges receivable[a] 100,000
    Cr. Allowance for uncollectible pledges[ca] 3,000
    Cr. Contribution revenue (with donor restrictions)[r] 97,000
```

Pledges due in more than one year are recorded at the **present value** of the estimated future cash flows. The discount is later accreted as additional **contribution revenue**, not interest income.

<MultipleChoice>

In Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, received the following:

| Item | Amount |
|---|---:|
| Unconditional pledge made November 15, Year 1, with no stipulation about its use, payable March 1, Year 2; Bruin expects 5% to be uncollectible | \$80,000 |
| Promise to give if Bruin raises \$100,000 of matching gifts by June 30, Year 2 (the donor is released if it does not) | 50,000 |
| Cash gift with no donor restrictions | 30,000 |

What amount should Bruin report as contribution revenue with donor restrictions for Year 1?

- \$0
  > This treats the pledge as without donor restrictions because the donor named no purpose. A pledge payable in a later period carries an implied time restriction, so it is revenue with donor restrictions.
- [o] \$76,000
  > The pledge is recognized when made, net of the 5% Bruin expects not to collect (\$80,000 × 95%), and its cash is due in Year 2, so it is with donor restrictions.
- \$80,000
  > This records the pledge at its face amount. An unconditional pledge is recognized net of the amount Bruin does not expect to collect, here \$4,000.
- \$126,000
  > This also counts the matching promise. A promise with a barrier and a right of release is conditional and is not recognized until Bruin raises the matching gifts.

An unconditional promise to give is recognized as a receivable and revenue when it is made, net of estimated uncollectible amounts: \$80,000 - \$4,000 = \$76,000. Because its cash is due in a later period, the pledge carries an implied time restriction and is reported with donor restrictions, even though the donor named no purpose. The matching promise is conditional and is not recognized, and the \$30,000 cash gift is revenue without donor restrictions.

</MultipleChoice>

### Conditional Promises {/* #conditional-promises */}

A conditional promise is **not** recognized as revenue or a receivable until the condition is met. Kodiak Partners pledges \$200,000 to Bear Valley Hospital on the condition that the hospital raises \$500,000 in matching funds by December 31. Until the hospital reaches the \$500,000 threshold, it records nothing. Once the condition is met:

```journal
Dr. Pledges receivable[a] 200,000
    Cr. Contribution revenue[r] 200,000
```

### Contributed Services {/* #contributed-services */}

Volunteers give NFPs enormous amounts of time, but most of it is not recorded. Contributed services are recognized as contribution revenue only if **either** of these criteria is met:

1. The services **create or enhance a nonfinancial asset** (for example, a contractor builds a wall for a charity), **or**
2. **All three** of the following are true: the services require **specialized skills**, the person providing them **possesses those skills**, and the services would typically need to be **purchased** if not donated (for example, an attorney donates legal work).

When a service qualifies, the NFP records contribution revenue and an equal expense (or an asset, if the service created or enhanced a nonfinancial asset), measured at fair value.

A licensed CPA donates 40 hours of accounting services to Polar University. The CPA's normal billing rate is \$250 per hour, so the services are worth \$10,000 (40 × \$250). The services require specialized skills that the university would otherwise purchase:

```journal
Dr. Accounting expense[x] 10,000
    Cr. Contribution revenue (donated services)[r] 10,000
```

By contrast, fifteen volunteers who spend 200 hours sorting donations at Bruin Community Foundation's warehouse provide valuable help, but the work requires no specialized skills and does not enhance a nonfinancial asset. **No entry** is recorded. The same is true of general volunteers at a soup kitchen or gift shop.

<MultipleChoice>

Bear Haven, a nongovernmental, not-for-profit animal shelter, relies on volunteers. Which of the following donated services should Bear Haven recognize as contribution revenue?

- Local high school students who walk and feed the animals on weekends
  > This work needs no specialized skills and creates no nonfinancial asset, so it is not recognized, however valuable it is to the shelter.
- A practicing attorney who spends Saturdays answering the shelter's phones
  > The attorney has specialized skills, but answering phones does not require them. The test looks at the service provided, not at who provides it.
- Board members who attend monthly meetings and approve the annual budget
  > Governance by volunteer board members is not a specialized service the shelter would otherwise purchase, and it creates no nonfinancial asset.
- [o] A licensed electrician who rewires the kennel building at no charge
  > The rewiring enhances a nonfinancial asset, the building. It would also qualify under the second test: it requires specialized skills, the electrician has them, and the shelter would otherwise pay for the work.

An NFP recognizes contributed services, at fair value, only if they create or enhance a nonfinancial asset, or if they require specialized skills, are provided by people who have those skills, and would typically be purchased if not donated. The electrician's work meets both tests. The other three, though useful, meet neither, so Bear Haven records no entry for them and may describe them in the notes.

</MultipleChoice>

### Contributed Collection Items {/* #contributed-collection-items */}

Works of art, historical treasures, and similar items **need not be capitalized** if all three conditions are met:

1. The items are **held for public exhibition, education, or research** in furtherance of public service, not for financial gain.
2. The items are **protected, kept unencumbered, cared for, and preserved**.
3. The NFP's policy requires proceeds from sales of collection items to be used to acquire **other collection items** or for the **direct care** of existing collections.

If the NFP elects not to capitalize, it records neither an asset nor revenue. The policy must be applied consistently and disclosed.

### Contributed Materials and Supplies {/* #contributed-materials-and-supplies */}

Significant contributed materials are recognized at **fair value** as both an asset (or an expense, if used immediately) and contribution revenue:

```journal
Dr. Inventory (donated supplies)[a] 15,000
    Cr. Contribution revenue (donated materials)[r] 15,000
```

Contributed nonfinancial assets (gifts in kind) are presented as a **separate line item** in the statement of activities, apart from contributions of cash and other financial assets, and the notes disaggregate them by category.

<MultipleChoice>

In Year 1, Polar University, a nongovernmental, not-for-profit entity, received the following gifts:

| Gift | Fair value |
|---|---:|
| A painting added to the collection of its art museum | \$250,000 |
| Laboratory supplies, used in Year 1 | 15,000 |
| Time of volunteer museum guides, who need no special skills | 40,000 |

The museum holds its collection for public exhibition, protects and preserves it, and must use any proceeds from selling collection items to buy other collection items. Polar's policy is not to capitalize collections. What amount should Polar report as contribution revenue from these gifts for Year 1?

- [o] \$15,000
  > Only the laboratory supplies are recognized, at fair value, as contribution revenue, with an equal expense because they were used in Year 1.
- \$55,000
  > This also recognizes the volunteer guides. Contributed services that need no specialized skills and do not create or enhance a nonfinancial asset are not recognized.
- \$265,000
  > This also recognizes the painting. The collection meets all three conditions, and Polar's policy is not to capitalize, so it records neither an asset nor revenue for collection items.
- \$305,000
  > This recognizes all three gifts. The painting falls under Polar's policy of not capitalizing collections, and the volunteers' services meet neither recognition test.

Contributed materials are recognized at fair value: the supplies are \$15,000 of contribution revenue and, because they were used, \$15,000 of expense. A collection item need not be capitalized when it is held for public exhibition, education, or research, is protected and preserved, and its sale proceeds must go to other collection items or the direct care of the collection; with a policy of not capitalizing, Polar records no asset and no revenue for the painting. The guides' time is not recognized, because the work needs no specialized skills and creates no nonfinancial asset.

</MultipleChoice>

### Timing of Restricted Contributions {/* #timing-of-restricted-contributions */}

A restriction affects **classification**, not **timing**. Contributions with donor restrictions are recognized as revenue with donor restrictions in the period they are received or unconditionally pledged. They are not deferred until the restriction is met. When the restriction is later satisfied, the release moves the amount to without donor restrictions.

<MultipleChoice>

In December, Year 1, a donor gave Polar University, a nongovernmental, not-for-profit entity, \$300,000 in cash to fund scholarships for students who enroll in Year 2. The gift has no conditions. How should Polar report the gift in its Year 1 financial statements?

- As a liability, deferred until the scholarships are awarded
  > A restriction on how or when money may be used does not delay recognition. Only a conditional gift received in advance, with a barrier and a right of return, is a liability.
- As a contribution without donor restrictions
  > The donor limited the gift to scholarships for Year 2 students, so it belongs in net assets with donor restrictions until Polar awards them.
- [o] As a contribution with donor restrictions
  > The gift is unconditional, so it is revenue in Year 1, when it is received. The donor's restriction puts it in net assets with donor restrictions.
- In the notes only, until the scholarships are awarded
  > Disclosure without recognition is for conditional promises not yet met. This gift has no conditions and has been received in cash, so Polar recognizes it.

A restriction affects classification, not timing. Polar recognizes the \$300,000 as contribution revenue with donor restrictions when it receives the gift in Year 1. When it awards the scholarships in Year 2, it reports the expense in the without donor restrictions column and releases \$300,000 from restriction to cover it.

</MultipleChoice>

---

## Fundraising Events {/* #fundraising-events */}

When an NFP holds a fundraising event that gives donors something of value in return, such as a dinner or concert, the donor's payment is part exchange and part contribution:

| Component | Treatment |
|---|---|
| Fair value of the benefit the donor receives | **Exchange (special event) revenue** |
| Payment in excess of that fair value | **Contribution revenue** |
| Cost of the benefit provided | **Expense**, reported as **costs of direct benefits to donors**, not as fundraising |

Grizzly Wildlife Fund, an NFP, holds a gala dinner. Tickets cost \$500 each, and the fair value of the dinner is \$120. For each ticket sold, contribution revenue is \$380 (\$500 - \$120) and special event revenue is \$120:

```journal
Dr. Cash[a] 500
    Cr. Contribution revenue[r] 380
    Cr. Special event revenue[r] 120
```

The cost of the dinner, \$80 per plate, is recorded as an expense. It is the cost of what the donor bought, not a cost of raising contributions; the costs of promoting the gala, such as printed invitations, are fundraising expenses.

```journal
Dr. Costs of direct benefits to donors[x] 80
    Cr. Cash[a] 80
```

<MultipleChoice>

Bruin Community Foundation, a nongovernmental, not-for-profit entity, held a benefit concert in Year 1 and sold 400 tickets at \$250 each. The fair value of the concert and reception each ticket holder received was \$90, and Bruin's cost to provide them was \$60 per ticket. What amount should Bruin report as contribution revenue from the ticket sales?

- \$36,000
  > This is the exchange part of the payments, 400 × \$90, which Bruin reports as special event revenue. The contribution is what donors paid above the value they received.
- [o] \$64,000
  > Each ticket holder paid \$160 more than the \$90 fair value of the benefits, so contribution revenue is 400 × \$160.
- \$76,000
  > This subtracts Bruin's \$60 cost instead of the \$90 fair value. The split depends on the value of what the donor receives; Bruin's cost is reported separately as costs of direct benefits to donors.
- \$100,000
  > This treats the whole ticket price as a contribution. Part of each payment buys the concert and reception, an exchange transaction.

A payment for a special event is part exchange and part contribution. The exchange part is the fair value of the benefits the donor receives; the rest is a contribution: 400 × (\$250 - \$90) = \$64,000. Bruin's \$24,000 cost of the concert (400 × \$60) is an expense, reported as costs of direct benefits to donors, not as a reduction of revenue.

```journal
Dr. Cash[a] 100,000
    Cr. Contribution revenue[r] 64,000
    Cr. Special event revenue[r] 36,000
```

</MultipleChoice>

---

## Transfers Through Intermediaries {/* #transfers-through-intermediaries */}

Sometimes a donor gives assets to one organization (the **recipient**, such as a community foundation) for the benefit of another (the **specified beneficiary**). Whether the recipient has received a contribution or is simply acting as an agent depends on two factors:

```mermaid
graph TD
    A[Donor transfers assets to Recipient Entity] --> B{Does the recipient have variance power?}
    B -->|Yes| C[Recipient records contribution revenue]
    B -->|No| D{Is the recipient financially interrelated with the beneficiary?}
    D -->|Yes| E[Recipient records contribution revenue]
    D -->|No| F[Recipient records a liability to the specified beneficiary]
```

| Term | Meaning |
|---|---|
| **Variance power** | The donor has explicitly given the recipient the unilateral power to redirect the assets to a beneficiary other than the one specified |
| **Financially interrelated** | (1) One entity has the ability to **influence the operating and financial decisions** of the other, **and** (2) one entity has an **ongoing economic interest** in the other's net assets |
| **Specified beneficiary** | The entity the donor intends to receive the assets ultimately |

Panda Industries donates \$300,000 to Bruin Community Foundation, specifying Bear Valley Hospital as the beneficiary. The foundation's entry depends on the facts:

| Facts | Foundation Records |
|---|---|
| The foundation has **variance power** | Dr. Cash \$300,000; Cr. Contribution revenue \$300,000 |
| No variance power, but the foundation and hospital are **financially interrelated** | Dr. Cash \$300,000; Cr. Contribution revenue \$300,000 |
| **Neither** | Dr. Cash \$300,000; Cr. Liability to Bear Valley Hospital \$300,000 |

In the last case the foundation is only an agent or intermediary, so the transfer is **not** its contribution.

The specified beneficiary, Bear Valley Hospital, recognizes its **right to the assets** held by the recipient **unless** the donor explicitly granted the recipient variance power. If the two entities are financially interrelated, the hospital reports an **interest in the net assets** of the foundation. Otherwise, it reports a receivable (or a beneficial interest) and contribution revenue.

<MultipleChoice>

Kodiak Corp. gives \$150,000 in cash to Bruin Community Foundation, a nongovernmental, not-for-profit entity, and instructs the foundation to pass it to Polar University for scholarships. Kodiak did not give the foundation the power to redirect the gift, and the foundation and the university are not financially interrelated. How should the foundation report the \$150,000 it receives?

- [o] As a liability to Polar University
  > With no variance power and no financial interrelationship, the foundation is only an agent. It records the cash it holds and an equal liability to the university.
- As contribution revenue with donor restrictions
  > A recipient reports contribution revenue only if it has variance power or is financially interrelated with the beneficiary. The foundation has neither, so the gift is not its contribution, restricted or not.
- As contribution revenue without donor restrictions
  > This treats the cash as the foundation's to spend as it chooses. The foundation must pass the money to the university and has no power to keep or redirect it.
- In the notes only, with no amounts recognized
  > The foundation holds the cash, so it must record it, along with its obligation to pass it on. Recording nothing would leave an asset and a liability off its statement of financial position.

A recipient that receives assets for a specified beneficiary reports a contribution only if the donor granted it variance power or the two entities are financially interrelated. Otherwise it is an agent: Bruin debits cash and credits a liability to Polar University for \$150,000, and the liability is settled when the foundation pays the university. Polar University, as the specified beneficiary, recognizes its right to the assets and contribution revenue.

</MultipleChoice>

<MultipleChoice>

Bruin Community Foundation, a nongovernmental, not-for-profit entity, exists to raise money for Polar University, also a nongovernmental, not-for-profit entity. The university appoints the foundation's board and has an ongoing economic interest in the foundation's net assets. Kodiak Corp. gives the foundation \$150,000 in cash for the university's scholarships, without giving the foundation the power to redirect it. How should Polar University report the gift before the foundation transfers the cash?

- As a receivable from the foundation and contribution revenue
  > A beneficiary reports a receivable and contribution revenue when it is not financially interrelated with the recipient. Polar and the foundation are interrelated, so Polar reports its interest in the foundation's net assets instead.
- Not at all until the foundation transfers the cash to it
  > A beneficiary recognizes nothing only when the donor explicitly gave the recipient variance power. Kodiak did not, so Polar recognizes its right to the gift now.
- As a conditional promise to give, disclosed in the notes
  > The gift has no barrier and no right of return or release. It is an unconditional gift that the foundation holds for Polar, so Polar recognizes its right to it.
- [o] As a change in its interest in the foundation's net assets
  > Polar can influence the foundation's decisions and has an ongoing economic interest in its net assets, so the two are financially interrelated. Polar reports its interest in the foundation's net assets, which the gift increases.

Because the university appoints the foundation's board and has an ongoing economic interest in its net assets, the two are financially interrelated. The foundation therefore records the \$150,000 as its own contribution revenue, and the university, as the specified beneficiary, reports an interest in the foundation's net assets and adjusts it for its share of the change in them, here an increase of \$150,000. Without the interrelationship, the foundation would record a liability, and the university a receivable and contribution revenue.

</MultipleChoice>

---

## Investments {/* #investments */}

NFPs report investments in **debt securities** and in **equity securities with readily determinable fair values** at **fair value**, with limited exceptions such as equity method investments. NFPs have no other comprehensive income, so both **realized and unrealized gains and losses** are reported in the **statement of activities**. Investment return is reported **net of external and direct internal investment expenses**, and it is classified as without donor restrictions unless a donor or the law restricts it.

<MultipleChoice>

Bruin Community Foundation, a nongovernmental, not-for-profit entity, holds investments that no donor has restricted. For Year 1, they produced the following:

| Item | Amount |
|---|---:|
| Interest and dividends | \$40,000 |
| Realized gains on securities sold | 15,000 |
| Unrealized gains on securities held | 25,000 |
| Fees paid to an outside investment adviser | 6,000 |
| Salary of the staff member whose only job is managing the investments | 4,000 |

What amount should Bruin report as investment return in its Year 1 statement of activities?

- \$45,000
  > This leaves out the \$25,000 of unrealized gains, as if they went to other comprehensive income. An NFP has no other comprehensive income, so unrealized gains are part of investment return.
- [o] \$70,000
  > Interest, dividends, and realized and unrealized gains total \$80,000. Subtracting the outside fees (\$6,000) and the direct internal cost of managing the investments (\$4,000) leaves \$70,000.
- \$74,000
  > This nets only the outside adviser's fees. Investment return is also net of direct internal investment expenses, such as the salary of staff who manage the investments.
- \$80,000
  > This reports investment return gross. An NFP reports investment return net of external and direct internal investment expenses.

NFPs measure these investments at fair value and report realized and unrealized gains and losses in the statement of activities. Investment return is reported net of external and direct internal investment expenses: \$40,000 + \$15,000 + \$25,000 - \$6,000 - \$4,000 = \$70,000. It is without donor restrictions because no donor or law restricted it.

</MultipleChoice>

### Underwater Endowments {/* #underwater-endowments */}

An endowment is **underwater** when its fair value falls below the original gift amount or the amount the donor or law requires to be maintained.

A donor gave \$1,000,000 to Bruin Community Foundation as a permanent endowment. After market declines, the endowment's fair value drops to \$920,000:

```journal
Dr. Unrealized loss on endowment investments[lo] 80,000
    Cr. Investment in endowment[a] 80,000
```

The \$80,000 loss is reported in **net assets with donor restrictions**, and the endowment stays in that class even though it is underwater. NFPs disclose the fair value of underwater endowment funds, the original gift amounts (or the amounts required to be maintained), the aggregate amount by which the funds are underwater, and the governing board's policy on spending from underwater endowments.

<MultipleChoice>

On January 2, Year 1, a donor gave Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$1,000,000 to hold as a permanent endowment. The endowment's fair value was \$1,060,000 at December 31, Year 1, and none of the \$60,000 gain had been appropriated for spending. During Year 2, the fair value fell to \$950,000, and Bruin appropriated nothing. What amount, if any, of the Year 2 decline should Bruin report as a decrease in net assets without donor restrictions?

- [o] \$0
  > The whole \$110,000 decline is reported in net assets with donor restrictions, including the \$50,000 by which the endowment is now underwater.
- \$50,000
  > This charges the underwater amount to net assets without donor restrictions, as the FASB's former rule required. Losses on an underwater endowment now reduce net assets with donor restrictions.
- \$60,000
  > This treats the unappropriated Year 1 gain as without donor restrictions and reverses it there. Return on a donor-restricted endowment stays with donor restrictions until it is appropriated for spending.
- \$110,000
  > This charges the whole decline to net assets without donor restrictions. The endowment and its return are donor-restricted, so the loss stays in that class.

The \$60,000 Year 1 gain was never appropriated, so it remained in net assets with donor restrictions. The Year 2 decline of \$1,060,000 - \$950,000 = \$110,000 first eliminates that gain and then puts the fund \$50,000 underwater, and all of it is reported in net assets with donor restrictions. Bruin discloses the fund's fair value of \$950,000, the original gift of \$1,000,000, the \$50,000 deficiency, and its policy on spending from underwater endowments.

</MultipleChoice>

---

## Industry Notes: Colleges and Health Care {/* #industry-notes-colleges-and-health-care */}

**Colleges and universities.** Tuition revenue is reported net of scholarships that require no service from the student, which are shown as a **scholarship allowance** (a reduction of gross tuition). Payments to students who perform services, such as teaching assistantships, are **expenses**. If Polar University bills \$10,000,000 of tuition, awards \$1,500,000 of merit scholarships, and pays \$400,000 of assistantship stipends, it reports net tuition revenue of \$8,500,000 and \$400,000 of compensation expense.

**Health care.** NFP hospitals follow ASC 606 for patient revenue, reported at the amount the provider expects to be entitled to: gross charges less contractual adjustments with insurers, discounts, and **implicit price concessions** (amounts the provider does not expect to collect at the time of service). **Charity care**, service provided to patients who are not expected to pay, is **never recognized as revenue**; the notes disclose the charity care policy and its cost. **Bad debt expense** arises only when a patient's ability to pay declines after the service.

Bear Valley Hospital has gross charges of \$5,000,000, contractual adjustments of \$1,200,000, and \$150,000 it expects not to collect from self-pay patients at the time of service. Charity care at standard rates would have been \$300,000.

| Line | Amount |
|---|--:|
| Gross patient charges | \$5,000,000 |
| Less: contractual adjustments | (\$1,200,000) |
| Less: implicit price concessions | (\$150,000) |
| Net patient service revenue | \$3,650,000 |

The charity care is excluded from revenue entirely. The notes disclose it at the hospital's cost of providing the care, not at the \$300,000 of standard charges.

<MultipleChoice>

Bear Valley Hospital, a nongovernmental, not-for-profit entity, reports the following for Year 1:

| Item | Amount |
|---|---:|
| Gross charges at standard rates, including charity care | \$8,000,000 |
| Charges for charity care patients, included above | 400,000 |
| Contractual adjustments with insurers | 1,500,000 |
| Implicit price concessions to self-pay patients, estimated at the time of service | 200,000 |
| Account written off after a patient lost a job following treatment | 50,000 |

What amount should Bear Valley report as net patient service revenue for Year 1?

- \$5,850,000
  > This also subtracts the \$50,000 write-off. The patient was expected to pay when treated and later could not, so the loss is bad debt expense, not a reduction of revenue.
- [o] \$5,900,000
  > Gross charges of \$8,000,000, less \$400,000 of charity care, \$1,500,000 of contractual adjustments, and \$200,000 of implicit price concessions.
- \$6,100,000
  > This does not subtract the implicit price concessions. Amounts the hospital did not expect to collect when it provided the service reduce the transaction price, so they never become revenue.
- \$6,300,000
  > This leaves the charity care charges in revenue. Charity care is never recognized as revenue, because the hospital never expected to collect for it.

Under ASC 606, patient service revenue is the amount the hospital expects to be entitled to: gross charges less contractual adjustments and implicit price concessions. Charity care is excluded from revenue entirely and disclosed at cost. A decline in a patient's ability to pay after the service is a credit loss, reported as bad debt expense. \$8,000,000 - \$400,000 - \$1,500,000 - \$200,000 = \$5,900,000.

</MultipleChoice>

<MultipleChoice>

Polar University, a nongovernmental, not-for-profit entity, reports the following for Year 1:

| Item | Amount |
|---|---:|
| Tuition billed at standard rates | \$12,000,000 |
| Merit and need-based scholarships, requiring no service from students | 1,800,000 |
| Stipends paid to graduate students for working as teaching assistants | 500,000 |
| Contributions received and restricted by donors to scholarships | 700,000 |

What amount should Polar report as net tuition revenue for Year 1?

- \$9,700,000
  > This also subtracts the teaching assistants' stipends. Students who perform services are paid for those services, so the stipends are compensation expense, not a reduction of tuition.
- [o] \$10,200,000
  > Gross tuition of \$12,000,000, less the \$1,800,000 scholarship allowance for scholarships that require no service.
- \$11,500,000
  > This subtracts the stipends instead of the scholarships. Scholarships that require no service reduce tuition revenue, and the stipends are an expense.
- \$12,000,000
  > This reports tuition gross, as if the scholarships were an expense. Scholarships that require no service are a scholarship allowance, a reduction of gross tuition.

Tuition revenue is reported net of scholarships that require no service from the student, shown as a scholarship allowance: \$12,000,000 - \$1,800,000 = \$10,200,000. The teaching assistants' \$500,000 of stipends is compensation expense, because the students perform services for it. The donors' gifts for scholarships are contribution revenue with donor restrictions, released as Polar awards the scholarships; they do not change net tuition.

</MultipleChoice>

---

## Putting It Together: Statement of Activities {/* #putting-it-together-statement-of-activities */}

Bruin Community Foundation reports the following activity for the year ended December 31:

| Transaction | Amount | Classification |
|---|--:|---|
| Unrestricted contributions received | \$800,000 | Without donor restrictions |
| Donor-restricted contribution for scholarships | \$200,000 | With donor restrictions |
| Scholarships awarded (satisfying the restriction; expense included in program services) | \$120,000 | Release from restrictions |
| Unrestricted investment return, net of fees | \$45,000 | Without donor restrictions |
| Unrealized loss on endowment (underwater) | \$30,000 | With donor restrictions |
| Program services expense | \$600,000 | Without donor restrictions |
| Management and general expense | \$110,000 | Without donor restrictions |
| Fundraising expense | \$55,000 | Without donor restrictions |

**Bruin Community Foundation: Statement of Activities (simplified)**

| | Without Donor Restrictions | With Donor Restrictions | Total |
|---|--:|--:|--:|
| Contributions | \$800,000 | \$200,000 | \$1,000,000 |
| Investment return | 45,000 | (30,000) | 15,000 |
| Net assets released from restrictions | 120,000 | (120,000) | 0 |
| **Total revenues, gains, and other support** | **965,000** | **50,000** | **1,015,000** |
| Program services | (600,000) | 0 | (600,000) |
| Management and general | (110,000) | 0 | (110,000) |
| Fundraising | (55,000) | 0 | (55,000) |
| **Change in net assets** | **\$200,000** | **\$50,000** | **\$250,000** |

Notice the pattern that makes NFP statements balance: all expenses sit in the without donor restrictions column, the release of restrictions moves resources into that column to cover the scholarships, and the two columns together explain the \$250,000 change in total net assets.

The statement of activities shows expenses by function only, so Bruin must also analyze the same \$765,000 by nature. It presents the analysis in its notes (it could instead use a separate statement of functional expenses or the face of the statement of activities):

| Natural classification | Program services | Management and general | Fundraising | Total |
|---|--:|--:|--:|--:|
| Salaries and benefits | \$380,000 | \$70,000 | \$35,000 | \$485,000 |
| Scholarships | 120,000 | 0 | 0 | 120,000 |
| Occupancy | 60,000 | 25,000 | 10,000 | 95,000 |
| Depreciation | 40,000 | 15,000 | 10,000 | 65,000 |
| **Total expenses** | **\$600,000** | **\$110,000** | **\$55,000** | **\$765,000** |

The column totals must agree with the functional expenses on the statement of activities, which makes this table a quick check on both.

<MultipleChoice>

Polar University, a nongovernmental, not-for-profit entity, reports the following for Year 1:

| Item | Amount |
|---|---:|
| Contributions without donor restrictions | \$500,000 |
| Contributions restricted by donors for scholarships | 150,000 |
| Scholarships awarded from the restricted gifts, included in program services | 90,000 |
| Investment return on investments without donor restrictions | 30,000 |
| Unrealized gain on a permanent endowment, not appropriated | 20,000 |
| Board designation of unrestricted cash for a future building | 100,000 |
| Program services expense | 420,000 |
| Management and general expense | 80,000 |
| Fundraising expense | 40,000 |

What amount should Polar report as the change in net assets without donor restrictions for Year 1?

- (\$20,000)
  > This also subtracts the \$100,000 board designation. A designation earmarks net assets within the without donor restrictions class; it is not an expense and does not move them to the other class.
- (\$10,000)
  > This leaves out the \$90,000 released from restriction when the scholarships were awarded. The scholarship expense sits in the without donor restrictions column, so the release must be added there to cover it.
- [o] \$80,000
  > Contributions of \$500,000, investment return of \$30,000, and \$90,000 released from restrictions, less total expenses of \$540,000.
- \$100,000
  > This adds the \$20,000 endowment gain. Unappropriated return on a donor-restricted endowment stays in net assets with donor restrictions.

All expenses are reported in the without donor restrictions column, so the release of restrictions for the scholarships is added there: \$500,000 + \$30,000 + \$90,000 - \$420,000 - \$80,000 - \$40,000 = \$80,000. Net assets with donor restrictions change by \$150,000 + \$20,000 - \$90,000 = \$80,000, so total net assets increase by \$160,000. The board designation changes neither figure.

</MultipleChoice>
