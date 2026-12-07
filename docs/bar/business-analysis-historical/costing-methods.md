---
uid: bar-costing-methods
---

# Costing Methods

A company that makes things has to answer a deceptively simple question: what did each unit cost? The answer sets the value of inventory on the balance sheet and cost of goods sold on the income statement, and it is the starting point for pricing, bidding, and deciding which products to keep. No single method answers it for every business. A furniture shop that builds each order to a customer's design tracks costs job by job. An ice cream plant that runs the same product through the same tanks all month averages its costs over everything it made. Either one can refine how it spreads overhead, and either can choose whether fixed factory costs belong in inventory at all.

The BAR blueprint tests this in Area I, Group A, Topic 3, at the **Application** skill level: "Describe and use the different costing methods including absorption, variable, activity-based, process and job order costing." Expect to compute a predetermined overhead rate and the over- or underapplied balance, work equivalent units and a cost per unit, allocate overhead with activity rates, and reconcile absorption and variable costing income.

The chapter starts with the product costs that every method assigns and the accounts they flow through. It then works a full year of job order costing at Bear Co., a month of process costing at Polar Inc. under both the weighted average and FIFO methods, an activity-based allocation at Grizzly Industries, and two years of absorption and variable costing at Kodiak Partners. It closes with a comparison of the methods, a summary of formulas, and practice questions. How costs behave (fixed, variable, and mixed) is covered in [Managerial and Cost Accounting](./managerial-and-cost-accounting.md#cost-classifications), and how standard costs are used to measure performance is covered in [Variance Analysis](./variance-analysis.md).

---

## Product Costs and the Flow of Costs {/* #product-costs-and-the-flow-of-costs */}

A manufacturer's costs fall into two groups. **Product costs** are the costs of making the goods: direct materials, direct labor, and **manufacturing overhead**, which is every other factory cost (indirect materials such as glue and screws, supervisors' wages, factory rent, utilities, and depreciation of equipment). Product costs are inventoried, so they become an expense only when the goods are sold, as cost of goods sold. **Period costs**, such as selling and administrative expenses, are expensed in the period they are incurred. Two groupings recur in questions: **prime cost** is direct materials plus direct labor, and **conversion cost** is direct labor plus manufacturing overhead, the cost of converting materials into a product.

Product costs move through three inventory accounts on their way to cost of goods sold:

```mermaid
flowchart TB
  RM[Raw Materials] -->|direct<br/>materials| WIP[Work in Process]
  LAB[Factory labor] -->|direct<br/>labor| WIP
  RM -->|indirect<br/>materials| MOH[Manufacturing<br/>Overhead]
  LAB -->|indirect<br/>labor| MOH
  MOH -->|applied<br/>overhead| WIP
  WIP -->|goods finished| FG[Finished Goods]
  FG -->|goods sold| COGS[Cost of Goods Sold]
```

The cost of the goods finished during a period is the **cost of goods manufactured**: beginning work in process, plus the direct materials, direct labor, and overhead added during the period, minus ending work in process. The methods in this chapter differ in how they get costs into Work in Process (by job or by department), how they spread overhead, and whether fixed overhead enters the inventory accounts at all.

<MultipleChoice id="q-2skxqw">

Panda Industries reported the following for Year 2. All of the materials it used in production were direct materials.

| Item | Amount |
|---|---:|
| Raw materials, January 1 | \$30,000 |
| Purchases of raw materials | 250,000 |
| Raw materials, December 31 | 40,000 |
| Direct labor | 180,000 |
| Manufacturing overhead applied | 150,000 |
| Work in process, January 1 | 45,000 |
| Work in process, December 31 | 60,000 |
| Finished goods, January 1 | 70,000 |
| Finished goods, December 31 | 50,000 |
| Selling and administrative expenses | 95,000 |

What was Panda's cost of goods manufactured for Year 2?

- [o] \$555,000
  > Direct materials used are \$30,000 + \$250,000 - \$40,000 = \$240,000. With direct labor and overhead, \$570,000 of cost was added, and the \$15,000 increase in work in process leaves \$555,000 for the goods finished.
- \$565,000
  > This uses the \$250,000 of materials purchased instead of the \$240,000 used. The \$10,000 increase in raw materials was bought but not yet put into production.
- \$570,000
  > This is the manufacturing cost added during the year. Cost of goods manufactured also adjusts for work in process, which grew by \$15,000 because some of that cost is in unfinished goods.
- \$575,000
  > This is cost of goods sold: cost of goods manufactured plus the \$20,000 decrease in finished goods. Cost of goods manufactured stops before the finished goods adjustment.

Direct materials used are beginning raw materials plus purchases minus ending raw materials: \$30,000 + \$250,000 - \$40,000 = \$240,000. Manufacturing cost added is \$240,000 + \$180,000 + \$150,000 = \$570,000. Cost of goods manufactured is beginning work in process plus cost added minus ending work in process: \$45,000 + \$570,000 - \$60,000 = \$555,000. Cost of goods sold would be \$555,000 + \$70,000 - \$50,000 = \$575,000. Selling and administrative expenses are period costs and never enter the inventory accounts.

</MultipleChoice>

<MultipleChoice id="q-gudswq">

Kodiak Corp. builds custom trailers. Its manufacturing costs for March, Year 2, were:

| Cost | Amount |
|---|---:|
| Direct materials used | \$84,000 |
| Direct labor | 56,000 |
| Indirect materials | 9,000 |
| Indirect labor | 21,000 |
| Factory rent and utilities | 30,000 |
| Sales commissions | 14,000 |

What was Kodiak's conversion cost for March?

- \$60,000
  > This is manufacturing overhead alone (\$9,000 + \$21,000 + \$30,000). Conversion cost also includes direct labor, the other cost of turning materials into a product.
- [o] \$116,000
  > Conversion cost is direct labor of \$56,000 plus manufacturing overhead of \$60,000, which is the indirect materials, the indirect labor, and the factory rent and utilities.
- \$130,000
  > This counts the \$14,000 of sales commissions as overhead. Commissions are a selling cost, a period cost that never enters the inventory accounts.
- \$140,000
  > This is prime cost, direct materials plus direct labor. Conversion cost pairs direct labor with manufacturing overhead instead of with materials.

Manufacturing overhead is every factory cost other than direct materials and direct labor: \$9,000 + \$21,000 + \$30,000 = \$60,000. Conversion cost is direct labor plus overhead, \$56,000 + \$60,000 = \$116,000, and prime cost is direct materials plus direct labor, \$84,000 + \$56,000 = \$140,000. Direct labor belongs to both groupings. Sales commissions are a period cost and belong to neither.

</MultipleChoice>

### Overtime Premium and Idle Time {/* #overtime-premium-and-idle-time */}

Not every dollar paid to the people who build the products is direct labor. When a furniture maker works overtime at time and a half, the extra half, the **overtime premium**, is usually charged to manufacturing overhead rather than to the job that happened to be on the bench after hours. Jobs are scheduled more or less at random, and the overtime was caused by the total volume of work, so every job should share its cost through the overhead rate. The exception is a rush order: when one customer's demand for early delivery causes the overtime, the premium is charged to that customer's job. **Idle time**, paid hours in which workers wait for materials, a repair, or the next order, is also overhead, because no job caused it. Pay at the regular rate for the hours actually spent on jobs stays direct labor.

Suppose a Bear Co. furniture maker paid \$20 an hour works 50 hours in a week, 10 of them overtime at time and a half, and spends 2 of the 50 hours waiting for a late delivery of walnut. Her pay is (50 × \$20) + (10 × \$10) = \$1,100. Direct labor is the 48 hours spent on jobs at the regular rate, \$960. Manufacturing overhead gets the other \$140: the \$100 premium and \$40 for the 2 idle hours. Had the overtime been worked to finish one customer's rush order, the \$100 premium would have gone to that order's job instead.

<MultipleChoice id="q-c6bjtv">

Grizzly Inc. builds custom cabinets and pays its cabinetmakers \$24 an hour, with time and a half for overtime. In one week its crew was paid for 500 hours, 60 of them overtime. Twenty of the 500 hours were idle time while the crew waited for a saw to be repaired. The overtime was needed to work through Grizzly's general backlog, not to rush any particular order. Grizzly applies overhead to jobs at \$15 per direct labor hour. What amount of the crew's pay for the week should Grizzly charge to manufacturing overhead?

- \$480
  > This counts only the idle time and charges the overtime premium to the jobs worked during the overtime hours. The overtime came from the general backlog, so every job should share the premium through overhead.
- \$720
  > This counts only the overtime premium and treats the 20 idle hours as direct labor. No job caused the idle time, so its cost is overhead.
- [o] \$1,200
  > Overhead gets the overtime premium, 60 hours × \$12 = \$720, and the idle time, 20 hours × \$24 = \$480.
- \$2,640
  > This charges all of the overtime pay, 60 hours × \$36 = \$2,160, to overhead, plus the idle time. Only the premium, the extra \$12 an hour, is overhead; the regular pay for overtime hours spent on jobs is direct labor.

The crew earned 500 × \$24 = \$12,000 at the regular rate plus an overtime premium of 60 × \$12 = \$720, or \$12,720 in all. Manufacturing overhead receives the \$720 premium, because the overtime came from the overall volume of work rather than from one job, and the cost of the 20 idle hours, 20 × \$24 = \$480, because no job caused them: \$1,200 in all. The other 480 hours at \$24, or \$11,520, are direct labor charged to the jobs. The \$15 rate is how overhead is applied to jobs; it does not change how the payroll itself is classified.

</MultipleChoice>

---

## Job Order Costing {/* #job-order-costing */}

Job order costing tracks costs to **individual jobs, batches, or contracts**. It fits work where each job is distinct and the customer pays for that job, such as custom furniture, construction projects, and print runs. Service firms use it too: for an audit or consulting engagement, the job is the engagement and its main cost is professional time.

Direct materials and direct labor are traced to each job from materials requisitions and time records. Manufacturing overhead cannot be traced, so it is **applied** to jobs at a rate. This combination of actual direct costs and applied overhead is called **normal costing**. A standard costing system goes one step further and charges standard amounts for all three, as [Variance Analysis](./variance-analysis.md#standard-costs) explains.

<MultipleChoice id="q-h6vwxg">

Grizzly Inc. builds custom cabinets and uses a normal costing system. Which of the following does Grizzly charge to each job?

- [o] Actual direct materials, actual direct labor, and applied overhead
  > Direct materials and direct labor are traced to each job at their actual cost, from requisitions and time records, and overhead, which cannot be traced, is applied at a predetermined rate.
- Actual direct materials, actual direct labor, and actual overhead
  > This is actual costing. Actual overhead is not known until the year ends, so normal costing charges jobs with overhead at a predetermined rate instead.
- Standard direct materials, standard direct labor, and applied overhead
  > This describes a standard costing system, which charges standard amounts for all three costs. Normal costing charges each job its actual direct costs.
- Actual direct materials and actual direct labor, with no overhead
  > Overhead is a product cost even though it cannot be traced to a job. Every job carries its share through the predetermined rate.

Normal costing combines actual direct costs with applied overhead: each job is charged the materials and labor it actually used, plus the predetermined overhead rate times its actual use of the allocation base. The difference between applied and actual overhead is dealt with at year-end as over- or underapplied overhead. A standard costing system goes further and charges standard amounts for materials and labor as well.

</MultipleChoice>

### The Predetermined Overhead Rate {/* #the-predetermined-overhead-rate */}

Overhead is applied with a **predetermined overhead rate (POHR)**, set at the start of the year from estimates:

$$
\text{POHR} = \frac{\text{Estimated Total Manufacturing Overhead}}{\text{Estimated Total Allocation Base}}
$$

Why not use actual overhead? Because it is not known until the year ends, and jobs need costs, and prices, now. A rate computed each month from actual costs would also make identical jobs cost more in a month with a large heating bill, or in a slow month that spreads the same rent over fewer hours. One annual rate smooths those swings. The allocation base should be the activity that best drives overhead: direct labor hours in a labor-intensive shop, machine hours in an automated one.

**Bear Co.** builds custom furniture. For 2026 it estimates manufacturing overhead of \$600,000 and 40,000 direct labor hours (DLH):

$$
\text{POHR} = \frac{\$600{,}000}{40{,}000 \text{ DLH}} = \$15 \text{ per DLH}
$$

Every job is charged \$15 of overhead for each direct labor hour it actually uses.

Some companies use direct labor **cost** as the base, which makes the rate a percentage. Had Bear Co. estimated its direct labor cost at \$800,000 (40,000 hours at \$20), the rate would be \$600,000 ÷ \$800,000 = 75% of direct labor cost, and a job with \$2,400 of direct labor would be charged \$1,800 of overhead. Whatever the base, the rate is applied to the job's actual use of that same base: hours for an hourly rate, labor dollars for a percentage of labor cost.

<MultipleChoice id="q-hawdjr">

Panda Industries builds custom store fixtures. Its factory heating bills peak in the winter, and its production volume rises and falls with orders from month to month. Panda applies overhead to jobs with a predetermined annual rate based on direct labor hours, rather than a rate computed each month from that month's actual overhead and hours. Which of the following is the main advantage of Panda's approach?

- It assigns each job the overhead the job actually caused
  > A predetermined rate charges an estimate, the rate times the job's hours, not the overhead the job caused. Overhead cannot be traced to jobs.
- It makes applied overhead equal actual overhead for the year
  > The rate is an estimate, so applied overhead rarely equals actual overhead. The difference is the over- or underapplied balance closed at year-end.
- It leaves fixed factory costs out of the cost of each job
  > The rate includes fixed factory costs such as rent and depreciation. Leaving them out of product cost is variable costing, a separate choice.
- [o] It costs jobs promptly and evens out monthly swings
  > Actual overhead is not known until the year ends, and jobs need costs, and prices, before then. One annual rate also keeps identical jobs from costing more in a cold month or a slow one.

The predetermined rate is estimated annual overhead divided by the estimated annual allocation base, so Panda can cost and price a job as soon as it is done. A rate computed monthly from actual costs would charge an identical job more in a month with a large heating bill, or in a slow month that spreads the same rent over fewer hours. Because the rate is an estimate, applied overhead will differ from actual overhead, and the difference is closed at year-end.

</MultipleChoice>

### The Job Cost Sheet {/* #the-job-cost-sheet */}

Each job has a **job cost sheet**, the subsidiary record that collects its costs. The cost sheets of unfinished jobs support the Work in Process balance, and those of finished but unsold jobs support Finished Goods.

In March, Bear Co. built 20 conference tables for a hotel chain as Job 301. Bear Co. pays its furniture makers \$20 an hour. The job's cost sheet shows:

| Cost | Source | Detail | Amount |
|---|---|---|---:|
| Direct materials | Requisition 1101 | Walnut and hardware | \$4,200 |
| Direct materials | Requisition 1124 | Glass tops | \$2,600 |
| Direct labor | Time tickets | 120 hours × \$20 | \$2,400 |
| Overhead applied | POHR | 120 hours × \$15 | \$1,800 |
| **Total job cost** | | | **\$11,000** |
| **Cost per table** | | 20 tables | **\$550** |

The \$550 per table is the basis for the job's gross margin and for bidding on similar work. Notice that the \$1,800 of overhead is an estimate, \$15 for every hour worked, and not the overhead the job actually caused.

<MultipleChoice id="q-twgwcf">

Sun Bear Co. builds custom display cases and applies manufacturing overhead on machine hours. At the start of Year 2, it estimated overhead of \$720,000, 48,000 machine hours, and 30,000 direct labor hours. Job 52, an order for 30 display cases, used \$3,000 of direct materials and 150 direct labor hours at \$18 an hour, and it ran 90 machine hours. Actual overhead for Year 2 turned out to be \$750,000. What is the cost of one display case in Job 52?

- \$190
  > This leaves out overhead. A job's cost includes the overhead applied to it as well as its direct materials and direct labor.
- [o] \$235
  > The rate is \$720,000 ÷ 48,000 = \$15 per machine hour, so the job's 90 machine hours carry \$1,350 of overhead. With \$3,000 of materials and \$2,700 of labor, the job costs \$7,050, or \$235 a case.
- \$265
  > This multiplies the machine hour rate by the job's 150 direct labor hours. A rate is applied to the base it was built on, and Job 52 ran 90 machine hours.
- \$310
  > This builds the rate on direct labor hours (\$720,000 ÷ 30,000 = \$24) and applies \$3,600 of overhead. Sun Bear's allocation base is machine hours.

The predetermined rate is estimated overhead divided by the estimated base: \$720,000 ÷ 48,000 machine hours = \$15. Job 52 is charged 90 × \$15 = \$1,350 of overhead, so its cost is \$3,000 + \$2,700 (150 hours × \$18) + \$1,350 = \$7,050, or \$7,050 ÷ 30 = \$235 a case. The \$750,000 of actual overhead does not change the job cost sheet. Under normal costing, jobs carry applied overhead, and the difference from actual overhead is handled at year-end as over- or underapplied overhead.

</MultipleChoice>

### Journal Entries for the Flow of Costs {/* #journal-entries-for-the-flow-of-costs */}

Bear Co.'s 2026 transactions, summarized for the year, show how costs flow through the accounts. Raw Materials began the year at \$25,000. To keep the example simple, there were no jobs in process and no finished jobs on hand at the start of the year.

Bear Co. bought \$420,000 of materials on account. Requisitions sent \$380,000 of direct materials to jobs and \$30,000 of indirect materials (glue, sandpaper, and finishes) to the factory floor, leaving \$35,000 in Raw Materials at year-end.

```journal
Materials purchased
Dr. Raw Materials[a] 420,000
Cr. Accounts Payable[l] 420,000
```

```journal
Materials requisitioned
Dr. Work in Process[a] 380,000
Dr. Manufacturing Overhead[clr] 30,000
Cr. Raw Materials[a] 410,000
```

Furniture makers worked 41,000 direct labor hours at \$20, or \$820,000. Supervisors, maintenance staff, and material handlers earned \$150,000 of indirect labor.

```journal
Factory labor
Dr. Work in Process[a] 820,000
Dr. Manufacturing Overhead[clr] 150,000
Cr. Wages Payable[l] 970,000
```

Other actual overhead included \$240,000 of depreciation on factory equipment and \$215,000 of factory rent, utilities, and insurance. Actual overhead is debited to Manufacturing Overhead as it is incurred. Overhead is applied to jobs at \$15 for each of the 41,000 hours actually worked, or \$615,000, and credited to the same account.

```journal
Other overhead incurred
Dr. Manufacturing Overhead[clr] 455,000
Cr. Accumulated Depreciation[ca] 240,000
Cr. Accounts Payable[l] 215,000
```

```journal
Overhead applied
Dr. Work in Process[a] 615,000
Cr. Manufacturing Overhead[clr] 615,000
```

Jobs costing \$1,615,000 were finished during the year, and jobs costing \$1,315,000 were delivered to customers. Bear Co. also records each sale at the price billed (debit Accounts Receivable, credit Sales).

```journal
Jobs completed
Dr. Finished Goods[a] 1,615,000
Cr. Work in Process[a] 1,615,000
```

```journal
Jobs sold
Dr. Cost of Goods Sold[x] 1,315,000
Cr. Finished Goods[a] 1,315,000
```

The job cost sheets show where the year's \$1,815,000 of manufacturing costs ended up:

| Account | Materials | Labor | Overhead | Total |
|---|---:|---:|---:|---:|
| Work in Process | \$56,500 | \$82,000 | \$61,500 | \$200,000 |
| Finished Goods | \$84,750 | \$123,000 | \$92,250 | \$300,000 |
| Cost of Goods Sold | \$238,750 | \$615,000 | \$461,250 | \$1,315,000 |
| **Total** | **\$380,000** | **\$820,000** | **\$615,000** | **\$1,815,000** |

The cost of goods manufactured is the \$1,815,000 of costs added, minus the \$200,000 still in process at year-end, or \$1,615,000. Cost of goods sold is that amount minus the \$300,000 of finished jobs not yet delivered, or \$1,315,000.

<MultipleChoice id="q-t3rtu2">

Cub Co. builds custom boats and applies manufacturing overhead at 150% of direct labor cost. At December 31, Year 2, its job cost sheets show the following:

| Job | Status | Direct materials | Direct labor |
|---|---|---:|---:|
| 16 | Finished, awaiting delivery | \$9,000 | \$4,800 |
| 17 | In process | 8,000 | 4,000 |
| 18 | In process | 5,000 | 2,000 |

What amount should Cub report as work in process in its December 31, Year 2, balance sheet?

- [o] \$28,000
  > Jobs 17 and 18 hold \$13,000 of direct materials and \$6,000 of direct labor, and overhead at 150% of the \$6,000 of labor adds \$9,000.
- \$38,500
  > This applies the 150% rate to the \$13,000 of direct materials. The rate was set as a percentage of direct labor cost, so it is applied to direct labor cost.
- \$47,500
  > This applies the 150% rate to prime cost, the \$19,000 of materials and labor together. The base is direct labor cost alone, \$6,000.
- \$49,000
  > This also counts Job 16, which carries \$21,000 of cost. A finished job that has not been delivered is reported in finished goods, not work in process.

Work in process is supported by the cost sheets of the jobs still unfinished, Jobs 17 and 18. Each carries its direct materials, its direct labor, and overhead at 150% of its direct labor cost: Job 17 is \$8,000 + \$4,000 + \$6,000 = \$18,000, and Job 18 is \$5,000 + \$2,000 + \$3,000 = \$10,000, a total of \$28,000. Job 16's cost of \$21,000 (\$9,000 + \$4,800 + \$7,200) sits in finished goods until the boat is delivered, when it moves to cost of goods sold.

</MultipleChoice>

<MultipleChoice id="q-chzbeg">

Sun Bear Co. uses job order costing and applies overhead at \$20 per direct labor hour. During Year 2, it requisitioned \$310,000 of materials, of which \$25,000 were indirect materials. Factory employees earned \$520,000: \$440,000 for 22,000 direct labor hours and \$80,000 of indirect labor. Other actual overhead, including factory depreciation and utilities, was \$360,000. What total amount should Sun Bear debit to Work in Process for Year 2?

- \$725,000
  > This includes only the direct materials and direct labor. Work in Process is also debited for the overhead applied to jobs, 22,000 hours × \$20 = \$440,000.
- [o] \$1,165,000
  > Work in Process receives direct materials of \$285,000 (\$310,000 - \$25,000), direct labor of \$440,000, and applied overhead of \$440,000.
- \$1,190,000
  > This charges jobs with the \$465,000 of actual overhead. Actual overhead is debited to Manufacturing Overhead; Work in Process receives overhead at the predetermined rate.
- \$1,270,000
  > This debits all the materials and all the factory wages to Work in Process and adds applied overhead. Indirect materials and indirect labor go to Manufacturing Overhead and reach jobs only through the applied rate, so this counts them twice.

Work in Process collects the costs traced to jobs and the overhead applied to them. Direct materials are \$310,000 - \$25,000 = \$285,000, direct labor is \$440,000, and applied overhead is 22,000 × \$20 = \$440,000, a total of \$1,165,000. Actual overhead of \$25,000 + \$80,000 + \$360,000 = \$465,000 is debited to Manufacturing Overhead, which ends the year \$25,000 underapplied.

</MultipleChoice>

### Overapplied and Underapplied Overhead {/* #overapplied-and-underapplied-overhead */}

Because the rate was an estimate, the overhead applied rarely equals the overhead incurred. Bear Co.'s Manufacturing Overhead account ends the year with these entries:

| Manufacturing Overhead | Amount |
|---|---:|
| Indirect materials | \$30,000 |
| Indirect labor | \$150,000 |
| Depreciation | \$240,000 |
| Rent, utilities, and insurance | \$215,000 |
| **Actual overhead (debits)** | **\$635,000** |
| Applied overhead, 41,000 DLH × \$15 (credits) | \$615,000 |
| **Underapplied overhead (debit balance)** | **\$20,000** |

A **debit** balance means overhead was **underapplied**: jobs were charged \$20,000 less than was spent, so they are undercosted. A **credit** balance means overhead was **overapplied**. Bear Co.'s 1,000 extra labor hours raised applied overhead \$15,000 above the \$600,000 estimate, but actual overhead ran \$35,000 above it, which leaves \$20,000 unabsorbed.

The balance is closed at year-end in one of two ways. If it is **immaterial**, the usual case, it is closed to Cost of Goods Sold, because most of the undercosted jobs have been sold anyway:

```journal
Dec 31, 2026
Dr. Cost of Goods Sold[x] 20,000
Cr. Manufacturing Overhead[clr] 20,000
```

If it is **material**, it is **prorated** among Work in Process, Finished Goods, and Cost of Goods Sold, because all three hold undercosted jobs. The most accurate basis is the applied overhead in each account's ending balance; some questions use the total ending balances instead. Bear Co.'s \$615,000 of applied overhead sits 10% in Work in Process (\$61,500), 15% in Finished Goods (\$92,250), and 75% in Cost of Goods Sold (\$461,250):

```journal
Dec 31, 2026
Dr. Work in Process[a] 2,000
Dr. Finished Goods[a] 3,000
Dr. Cost of Goods Sold[x] 15,000
Cr. Manufacturing Overhead[clr] 20,000
```

Closing the whole balance to cost of goods sold raises it to \$1,335,000. Prorating raises it to \$1,330,000 and leaves \$5,000 in inventory, to be expensed when those jobs are sold. The \$20,000 is about 3% of applied overhead, which most companies would treat as immaterial and close to cost of goods sold.

:::tip[Exam Tip]

Closing **underapplied** overhead to cost of goods sold **increases** cost of goods sold and **decreases** income. Closing **overapplied** overhead does the opposite. If a question asks how the year's income changes, the whole balance hits income only when it is closed entirely to cost of goods sold.

:::

<MultipleChoice id="q-wv6shs">

Kodiak Corp. builds custom trailers and applies manufacturing overhead to jobs using machine hours. At the start of Year 2, it estimated overhead of \$504,000 and 36,000 machine hours. During Year 2, its jobs used 34,000 machine hours, and actual overhead was \$487,000. Before any adjustment for overhead, cost of goods sold was \$1,250,000. Kodiak closes over- or underapplied overhead to cost of goods sold. What amount should Kodiak report as cost of goods sold for Year 2?

- \$1,233,000
  > This compares actual overhead with the \$504,000 estimate and treats the \$17,000 difference as overapplied. Over- or underapplied overhead compares actual overhead with the overhead applied to jobs, \$476,000.
- \$1,239,000
  > This finds the \$11,000 difference but treats it as overapplied. Actual overhead exceeded applied overhead, so the balance is underapplied and adds to cost of goods sold.
- \$1,250,000
  > This leaves the overhead balance open. Jobs were charged \$11,000 less overhead than Kodiak incurred, and closing that debit balance adds it to cost of goods sold.
- [o] \$1,261,000
  > Applied overhead is 34,000 hours × \$14 = \$476,000, so \$11,000 is underapplied, and closing it raises cost of goods sold from \$1,250,000.

The predetermined rate is \$504,000 ÷ 36,000 = \$14 per machine hour, so jobs absorbed 34,000 × \$14 = \$476,000 of overhead. Actual overhead of \$487,000 exceeds that by \$11,000, a debit (underapplied) balance in Manufacturing Overhead, which is closed to cost of goods sold:

```journal
Dec 31, Year 2
Dr. Cost of Goods Sold[x] 11,000
Cr. Manufacturing Overhead[clr] 11,000
```

Cost of goods sold becomes \$1,261,000. Closing underapplied overhead increases cost of goods sold and lowers income; closing overapplied overhead does the opposite.

</MultipleChoice>

<MultipleChoice id="q-y2p94b">

Panda Industries applies overhead to jobs at a predetermined rate. For Year 2, it applied \$600,000 of overhead and incurred \$570,000. Before any adjustment for the overhead balance, its year-end accounts showed:

| Account | Ending balance | Applied overhead in the balance |
|---|---:|---:|
| Work in process | \$240,000 | \$120,000 |
| Finished goods | 160,000 | 60,000 |
| Cost of goods sold | 1,600,000 | 420,000 |

Panda considers the overhead balance material and prorates it on the basis of the applied overhead in each account. What amount should Panda report as cost of goods sold for Year 2?

- \$1,570,000
  > This closes the whole \$30,000 to cost of goods sold, the treatment for an immaterial balance. A material balance is shared with the two inventory accounts, which hold 30% of the applied overhead.
- \$1,576,000
  > This prorates on total ending balances, which puts 80% (\$1,600,000 ÷ \$2,000,000) of the adjustment in cost of goods sold. Panda prorates on applied overhead, of which cost of goods sold holds 70%.
- [o] \$1,579,000
  > Overhead was overapplied by \$30,000, and cost of goods sold holds 70% of the applied overhead (\$420,000 ÷ \$600,000), so it falls by \$21,000.
- \$1,621,000
  > This finds the right share but adds it. Applied overhead exceeded actual overhead, so jobs were overcosted, and the adjustment reduces cost of goods sold.

Applied overhead of \$600,000 exceeds actual overhead of \$570,000, so overhead is overapplied by \$30,000, a credit balance in Manufacturing Overhead. Prorated on applied overhead, the balance goes 20% to work in process (\$6,000), 10% to finished goods (\$3,000), and 70% to cost of goods sold (\$21,000), and closing it reduces all three:

```journal
Dec 31, Year 2
Dr. Manufacturing Overhead[clr] 30,000
Cr. Work in Process[a] 6,000
Cr. Finished Goods[a] 3,000
Cr. Cost of Goods Sold[x] 21,000
```

Cost of goods sold becomes \$1,600,000 - \$21,000 = \$1,579,000.

</MultipleChoice>

### Plantwide and Departmental Rates {/* #plantwide-and-departmental-rates */}

Bear Co. applies all of its overhead with one **plantwide rate**. That works when overhead throughout the plant is driven by the same base. Many plants are not like that: a machining department's overhead (equipment depreciation, power, maintenance) follows machine hours, while an assembly department's overhead (supervision, small tools) follows labor hours. Such a plant can compute a **departmental rate** for each production department, from that department's own estimated overhead and allocation base, and charge each job at each department's rate for the base the job used there.

Kodiak Corp. builds custom trailers in two departments. For the year it estimates:

| Department | Estimated overhead | Allocation base | Estimated base | Rate |
|---|---:|---|---:|---:|
| Machining | \$480,000 | Machine hours | 16,000 | \$30 per machine hour |
| Assembly | \$240,000 | Direct labor hours | 30,000 | \$8 per direct labor hour |

Machining also expects 10,000 direct labor hours, so a plantwide rate on direct labor hours would be \$720,000 ÷ 40,000 = \$18. Job 640 uses 50 machine hours and 10 direct labor hours in Machining and 40 direct labor hours in Assembly. Departmental rates charge it (50 × \$30) + (40 × \$8) = \$1,820 of overhead. The plantwide rate would charge only 50 × \$18 = \$900, because it spreads Machining's costly overhead over every labor hour in the plant, and Job 640 uses far more machine time for its labor hours than the average job does. A job that spent all its hours in Assembly would be overcharged instead.

The two approaches give about the same job costs when every job uses the departments in about the same proportions. When jobs differ in how they use the departments, and the departments' rates differ, departmental rates cost the jobs more accurately. Activity-based costing, later in this chapter, takes the same idea further.

<MultipleChoice id="q-x8fqyh">

Panda Industries builds custom store fixtures in two departments and applies overhead with departmental rates. For Year 2 it estimated:

| Department | Estimated overhead | Allocation base | Estimated base |
|---|---:|---|---:|
| Cutting | \$600,000 | Machine hours | 20,000 |
| Finishing | 360,000 | Direct labor hours | 24,000 |

Cutting also expected 6,000 direct labor hours. Job 88 used \$2,500 of direct materials, 40 machine hours and 8 direct labor hours in Cutting, and 30 direct labor hours in Finishing. How much overhead should Panda apply to Job 88?

- \$690
  > This applies Cutting's \$30 rate to the job's 8 labor hours in Cutting. Cutting's rate is per machine hour, so it is applied to the job's 40 machine hours there.
- \$1,216
  > This uses a plantwide rate, \$960,000 ÷ 30,000 total direct labor hours = \$32, on all 38 of the job's labor hours. Panda applies overhead with departmental rates.
- [o] \$1,650
  > Cutting charges 40 machine hours × \$30 = \$1,200, and Finishing charges 30 direct labor hours × \$15 = \$450.
- \$1,770
  > This charges Finishing's \$15 rate on the 8 labor hours in Cutting as well. Each department's rate applies only to the base the job used in that department, and Cutting's overhead reaches the job through machine hours.

The departmental rates are \$600,000 ÷ 20,000 = \$30 per machine hour in Cutting and \$360,000 ÷ 24,000 = \$15 per direct labor hour in Finishing. Job 88 is charged (40 × \$30) + (30 × \$15) = \$1,200 + \$450 = \$1,650. Direct materials are traced to the job separately and play no part in applying overhead. A plantwide rate would charge Job 88 only \$1,216, because the job uses much more machine time for its labor hours than Panda's average job.

</MultipleChoice>

### Allocating Service Department Costs {/* #allocating-service-department-costs */}

Departmental rates are computed for **production departments**, the ones that work on jobs. **Service departments**, such as maintenance and personnel, support production but never touch a job. Their costs are still product costs, so before computing departmental rates, a plant allocates each service department's costs to the production departments on a base that reflects the service used: maintenance hours for maintenance, number of employees for personnel.

Service departments also serve one another. The **direct method** ignores that and allocates each service department's costs only to the production departments, in proportion to their use. The **step-down (sequential) method** allocates the service departments one at a time, usually starting with the one that serves the other service departments most. Its costs go to the remaining service departments as well as to production, and once a department's costs are allocated, nothing comes back to it. A third method, the reciprocal method, recognizes all the services among service departments by solving simultaneous equations.

Kodiak Corp.'s plant has two service departments. Maintenance costs \$100,000 and is allocated on maintenance hours: 1,000 for Personnel, 3,000 for Machining, and 1,000 for Assembly. Personnel costs \$60,000 and is allocated on employees: 10 in Maintenance, 20 in Machining, and 30 in Assembly.

| Method | Machining | Assembly |
|---|---:|---:|
| Direct: Maintenance 3/4 and 1/4, Personnel 20/50 and 30/50 | \$99,000 | \$61,000 |
| Step-down, Maintenance first | \$92,000 | \$68,000 |

Under the step-down method, Maintenance sends \$20,000 (1,000 of its 5,000 hours) to Personnel, \$60,000 to Machining, and \$20,000 to Assembly. Personnel then allocates \$80,000, its own \$60,000 plus the \$20,000 it received, to Machining and Assembly alone, 20/50 and 30/50, or \$32,000 and \$48,000. Either way, all \$160,000 reaches the two production departments; the methods differ only in how it is split.

<MultipleChoice id="q-te89v6">

Sun Bear Co. builds custom display cases in two production departments, Fabrication and Finishing, supported by two service departments, Maintenance and Information Technology (IT). It allocates service department costs with the direct method. For Year 2, Maintenance's costs of \$120,000 are allocated on maintenance hours: 500 for IT, 2,700 for Fabrication, and 1,800 for Finishing. IT's costs of \$80,000 are allocated on help desk tickets: 40 from Maintenance, 60 from Fabrication, and 100 from Finishing. What total service department cost should Sun Bear allocate to Fabrication?

- \$88,800
  > This divides by each service department's total usage, including the other service department's (54% of Maintenance and 30% of IT). The direct method ignores service between service departments and divides by the production departments' usage alone, so all of the cost reaches production.
- [o] \$102,000
  > Fabrication used 2,700 of the 4,500 maintenance hours worked for production, 60% of \$120,000 or \$72,000, and sent 60 of the 160 production tickets, 37.5% of \$80,000 or \$30,000.
- \$105,600
  > This is the step-down method, starting with IT: IT sends \$16,000 to Maintenance, and Fabrication then gets 60% of Maintenance's \$136,000 plus 30% of IT's \$80,000. Sun Bear uses the direct method.
- \$120,000
  > This applies Fabrication's 60% share of maintenance hours to both service departments' costs. Each service department is allocated on its own base, and Fabrication sent only 37.5% of the production departments' help desk tickets.

The direct method allocates each service department's costs to the production departments only, in proportion to their use. Maintenance: 2,700 ÷ (2,700 + 1,800) = 60%, so Fabrication gets \$72,000 and Finishing \$48,000. IT: 60 ÷ (60 + 100) = 37.5%, so Fabrication gets \$30,000 and Finishing \$50,000. Fabrication receives \$102,000 and Finishing \$98,000, which accounts for all \$200,000. The 500 hours Maintenance worked for IT and the 40 tickets Maintenance sent to IT are ignored.

</MultipleChoice>

<MultipleChoice id="q-5hemmf">

Cub Co. builds custom boats in two production departments, Hull and Rigging, supported by two service departments, Personnel and Maintenance. It uses the step-down method and allocates Personnel first. Personnel's costs of \$40,000 are allocated on employees: 20 in Maintenance, 30 in Hull, and 50 in Rigging. Maintenance's own costs of \$152,000 are allocated on maintenance hours: 1,000 for Personnel, 3,000 for Hull, and 2,000 for Rigging. What total service department cost should Cub allocate to the Hull Department?

- \$92,000
  > This spreads Maintenance's \$160,000 over all 6,000 maintenance hours, including Personnel's 1,000, which gives Hull only half. Personnel's costs are already allocated, and under the step-down method nothing comes back to it, so Maintenance's costs go to Hull and Rigging alone.
- \$103,200
  > This allocates only Maintenance's own \$152,000 and leaves out the \$8,000 it received from Personnel in the first step. Maintenance passes on everything it holds, \$160,000.
- \$106,200
  > This is the direct method, which ignores the service Personnel gives Maintenance: Hull gets 30/80 of Personnel's \$40,000 (\$15,000) and 60% of Maintenance's \$152,000 (\$91,200).
- [o] \$108,000
  > Hull gets 30% of Personnel's \$40,000, or \$12,000, and 60% of Maintenance's \$160,000 after the first step, or \$96,000.

In the first step, Personnel's \$40,000 is allocated on the 100 employees outside Personnel: \$8,000 to Maintenance (20%), \$12,000 to Hull (30%), and \$20,000 to Rigging (50%). In the second step, Maintenance has \$152,000 + \$8,000 = \$160,000 to allocate, and it goes to Hull and Rigging on their 5,000 hours: \$96,000 and \$64,000. Hull receives \$12,000 + \$96,000 = \$108,000 and Rigging \$84,000, which accounts for all \$192,000.

</MultipleChoice>

---

## Process Costing {/* #process-costing */}

Process costing accumulates costs by **department or process** instead of by job. It fits continuous mass production of identical units, such as chemicals, beverages, paint, and food, where no one could say which gallon belongs to which customer. Each department has its own Work in Process account. Its costs for the period are spread over the units it worked on to get a cost per unit, and the cost of the units it finishes moves with them to the next department as **transferred-in cost**, or to Finished Goods from the last department.

The difficulty is that at the end of a period some units are only partly finished. Process costing handles them with **equivalent units of production (EUP)**: the number of whole units that the work done would have completed. Four hundred units that are 25% converted represent 100 equivalent units of conversion. Because materials and conversion are often added at different points, equivalent units are counted separately for each. A common pattern, used below, is that materials are added at the start of the process, so every unit in process has all of its materials, while conversion costs are added evenly, so a unit that is 25% complete has a quarter of its conversion cost.

<MultipleChoice id="q-myrave">

Cub Co. opened a new Tinting Department on March 1, Year 2, so the department had no beginning work in process. It adds all materials at the start of the process and conversion costs evenly. During March, it started 12,000 units and completed and transferred out 10,000. The 2,000 units still in process on March 31 were 30% complete as to conversion. How many equivalent units of conversion did the department produce in March?

- 10,000
  > This counts only the units completed. The 2,000 units in process have received 30% of their conversion, which is 600 equivalent units of work.
- [o] 10,600
  > The 10,000 completed units each received all their conversion, and the 2,000 units in process received 30% of theirs: 10,000 + 600.
- 11,400
  > This treats 30% as the work remaining. The units in process are 30% complete, so they hold 2,000 × 30% = 600 equivalent units, not 1,400.
- 12,000
  > This counts every unit started as fully converted. That is the department's equivalent units of materials, which go in at the start, not of conversion.

An equivalent unit is the work that would finish one whole unit, so 2,000 units that are 30% converted represent 600 equivalent units of conversion. With no beginning work in process, March's equivalent units of conversion are the 10,000 units completed plus 600 in ending work in process, or 10,600, under either the weighted average or the FIFO method. Because materials go in at the start, equivalent units of materials are 12,000: every unit started has all of its materials.

</MultipleChoice>

### The Production Cost Report {/* #the-production-cost-report */}

A department summarizes each period in a **production cost report**, built in five steps:

1. Account for the physical flow of units.
2. Compute equivalent units for materials and for conversion.
3. Total the costs to account for.
4. Compute the cost per equivalent unit.
5. Assign costs to the units transferred out and to ending work in process, and check that the two add up to the costs to account for.

The two methods differ only in how they treat **beginning work in process**:

| Method | Beginning WIP | Cost per equivalent unit reflects |
|---|---|---|
| **Weighted average** | Its costs and the work already done on it are blended with the current period's | A blend of last period's and this period's costs |
| **FIFO** | Its costs are kept separate; only the work to finish it counts this period | This period's costs only |

<MultipleChoice id="q-ekyytu">

Polar Inc.'s Freezing Department had gallons in process at both the start and the end of July, and it prepares a production cost report each month. Which of the following is true of the weighted average method but not of the FIFO method?

- Equivalent units count only the work done in July
  > This describes FIFO, which leaves the work done on beginning inventory in June. Weighted average counts all the work in the units completed and in ending inventory, whenever it was done.
- The cost per equivalent unit excludes June's costs
  > This also describes FIFO, which divides July's costs by July's work. Weighted average adds the costs carried in beginning inventory to July's.
- [o] The cost per equivalent unit includes June's costs
  > Weighted average adds the costs carried in beginning inventory to July's costs and spreads the total over all the work in the units, so its cost per equivalent unit blends the two months.
- Units completed exclude the units that were started in June
  > Both methods count the beginning units among the units completed in July. They differ in how they treat the cost of beginning inventory and the work already done on it.

Both methods follow the same five steps and differ only in beginning work in process. Weighted average treats the costs and work already in beginning inventory as if they belonged to the current month: equivalent units are the units completed plus the work in ending inventory, and the cost per equivalent unit is (beginning cost + current cost) ÷ those equivalent units. FIFO keeps beginning inventory separate, counts only the current month's work, and divides only the current month's costs, so its cost per equivalent unit reflects that month alone.

</MultipleChoice>

### Worked Example: Polar Inc. Mixing Department {/* #worked-example-polar-inc-mixing-department */}

**Polar Inc.** makes ice cream in two departments, Mixing and Freezing. The Mixing Department adds all materials (cream, sugar, and flavorings) at the start of the process, and conversion costs evenly. Its units are gallons. For June it reports:

| Units | Gallons | Conversion complete |
|---|---:|---:|
| Beginning WIP, June 1 | 3,000 | 40% |
| Started in June | 18,000 | |
| Completed and transferred out | 17,000 | 100% |
| Ending WIP, June 30 | 4,000 | 25% |

| Costs | Materials | Conversion | Total |
|---|---:|---:|---:|
| Beginning WIP, from May | \$12,900 | \$10,200 | \$23,100 |
| Added in June | \$90,000 | \$168,000 | \$258,000 |
| **Costs to account for** | **\$102,900** | **\$178,200** | **\$281,100** |

**Step 1, physical flow.** The department had 21,000 gallons to account for (3,000 on hand plus 18,000 started). It transferred out 17,000, made up of the 3,000 beginning gallons it finished and 14,000 gallons it both started and completed in June, and it holds 4,000 in ending WIP. That is 21,000 gallons accounted for.

<MultipleChoice id="q-7t7qt9">

Grizzly Industries' Assembly Department had 2,500 units in process on September 1, Year 2, that were 60% complete as to conversion. It started 22,000 units in September, and on September 30 it had 3,500 units in process that were 20% complete. How many units did the department both start and complete in September?

- [o] 18,500
  > Of the 22,000 units started, 3,500 are still in process, so 18,500 were started and finished in September. The other 2,500 units completed came from beginning inventory.
- 19,500
  > This subtracts the beginning units from the units started. The units started in September but not finished are the 3,500 in ending work in process.
- 21,000
  > This is all the units completed and transferred out. It includes the 2,500 beginning units, which were started in August.
- 24,500
  > This is the total units to account for: 2,500 on hand plus 22,000 started. Some of them are still in process.

The physical flow comes before any equivalent units. The department had 2,500 + 22,000 = 24,500 units to account for. With 3,500 in ending work in process, it completed 21,000: the 2,500 beginning units it finished plus 18,500 that it both started and completed. The percentages of completion matter for equivalent units, not for counting physical units.

</MultipleChoice>

#### Weighted Average {/* #weighted-average */}

Weighted average counts all the work embodied in the units completed and in ending WIP, whenever that work was done:

| Equivalent units | Materials | Conversion |
|---|---:|---:|
| Completed and transferred out | 17,000 | 17,000 |
| Ending WIP: 4,000 × 100% materials, 25% conversion | 4,000 | 1,000 |
| **Equivalent units** | **21,000** | **18,000** |

It then divides all the costs, beginning WIP plus June's, by those equivalent units:

$$
\text{Materials} = \frac{\$12{,}900 + \$90{,}000}{21{,}000} = \$4.90
\qquad
\text{Conversion} = \frac{\$10{,}200 + \$168{,}000}{18{,}000} = \$9.90
$$

The total cost per equivalent unit is \$14.80, and costs are assigned at that rate:

| Assignment of costs | Amount |
|---|---:|
| Transferred out: 17,000 × \$14.80 | \$251,600 |
| Ending WIP, materials: 4,000 × \$4.90 | \$19,600 |
| Ending WIP, conversion: 1,000 × \$9.90 | \$9,900 |
| **Ending WIP** | **\$29,500** |
| **Costs accounted for** | **\$281,100** |

<MultipleChoice id="q-4xg954">

Grizzly Industries' Molding Department adds materials when units are 60% converted and adds conversion costs evenly. It uses the weighted average method. On May 1, Year 2, it had 2,000 units in process that were 70% converted, carrying \$9,000 of materials cost and \$8,400 of conversion cost. It started 18,000 units in May and added \$66,000 of materials cost and \$127,600 of conversion cost. On May 31, it had 5,000 units in process that were 40% converted. What cost should the department assign to its May 31 work in process?

- [o] \$16,000
  > The ending units are 40% converted, short of the 60% point where materials go in, so they hold no materials. They hold 5,000 × 40% = 2,000 equivalent units of conversion at \$8.00 (\$136,000 ÷ 17,000).
- \$34,750
  > This treats materials as added at the start and counts 5,000 equivalent units of materials in ending work in process at \$3.75 (\$75,000 ÷ 20,000). Units that have not reached the 60% point have received no materials.
- \$52,750
  > This spreads all \$211,000 of cost over 20,000 physical units (\$10.55 each) and ignores equivalent units. Partly finished units carry only the work done on them.
- \$65,000
  > This costs the 5,000 ending units at the full \$13.00 a unit, as if they were finished. They have no materials yet and only 40% of their conversion.

The department completed 2,000 + 18,000 - 5,000 = 15,000 units. Under the weighted average method, equivalent units of materials are the 15,000 completed plus none in ending work in process, and equivalent units of conversion are 15,000 + (5,000 × 40%) = 17,000. Costs per equivalent unit are (\$9,000 + \$66,000) ÷ 15,000 = \$5.00 for materials and (\$8,400 + \$127,600) ÷ 17,000 = \$8.00 for conversion. Ending work in process is 2,000 × \$8.00 = \$16,000, and the 15,000 units transferred out carry 15,000 × \$13.00 = \$195,000, which accounts for all \$211,000. Before counting equivalent units, check where each input is added: units short of that point have none of it.

</MultipleChoice>

<MultipleChoice id="q-pmfpzv">

Grizzly Industries' Coating Department uses the weighted average method. It adds materials at the start of the process and conversion costs evenly. On August 1, Year 2, it had 4,000 gallons in process that were 50% converted, carrying \$12,000 of conversion cost. In August it started 20,000 gallons and added \$144,000 of conversion cost, and on August 31 it had 8,000 gallons in process that were 50% converted. What was the department's conversion cost per equivalent unit for August?

- \$6.50
  > This divides all \$156,000 of conversion cost by the 24,000 physical gallons completed or in process. The 8,000 gallons in ending work in process are only half converted, so they count as 4,000 equivalent units.
- \$7.20
  > This divides only August's \$144,000 by the weighted average equivalent units. Those units include the work already in beginning inventory, so the numerator must include the \$12,000 of cost that came with it.
- [o] \$7.80
  > Equivalent units are 16,000 gallons completed plus 8,000 × 50% = 20,000, and the conversion cost to account for is \$12,000 + \$144,000 = \$156,000.
- \$8.00
  > This is the FIFO cost: August's \$144,000 divided by August's 18,000 equivalent units of work. Weighted average blends in the cost and the work of beginning inventory.

The department completed 4,000 + 20,000 - 8,000 = 16,000 gallons. Weighted average equivalent units of conversion are the units completed plus the work in ending inventory: 16,000 + (8,000 × 50%) = 20,000. The numerator is all the conversion cost to account for, \$12,000 from July plus \$144,000 added in August, so the cost per equivalent unit is \$156,000 ÷ 20,000 = \$7.80. That blends July's \$6.00 per equivalent unit (\$12,000 ÷ 2,000) with August's \$8.00.

</MultipleChoice>

#### FIFO {/* #fifo */}

FIFO counts only the work done in June. The beginning gallons already had their materials and needed the remaining 60% of their conversion. The 14,000 gallons started and completed got all of both, and ending WIP got all of its materials and a quarter of its conversion:

| Equivalent units | Materials | Conversion |
|---|---:|---:|
| Finish beginning WIP: 3,000 × 0% materials, 60% conversion | 0 | 1,800 |
| Started and completed | 14,000 | 14,000 |
| Ending WIP: 4,000 × 100% materials, 25% conversion | 4,000 | 1,000 |
| **Equivalent units (work done in June)** | **18,000** | **16,800** |

It divides only June's costs by June's work:

$$
\text{Materials} = \frac{\$90{,}000}{18{,}000} = \$5.00
\qquad
\text{Conversion} = \frac{\$168{,}000}{16{,}800} = \$10.00
$$

The total cost per equivalent unit is \$15.00. The beginning gallons carry their May costs plus the June cost of finishing them, and everything else is costed at June's rates:

| Assignment of costs | Amount |
|---|---:|
| Beginning WIP, costs from May | \$23,100 |
| Beginning WIP, conversion to finish: 1,800 × \$10.00 | \$18,000 |
| **Beginning WIP gallons completed (3,000 at \$13.70)** | **\$41,100** |
| Started and completed: 14,000 × \$15.00 | \$210,000 |
| **Transferred out** | **\$251,100** |
| Ending WIP, materials: 4,000 × \$5.00 | \$20,000 |
| Ending WIP, conversion: 1,000 × \$10.00 | \$10,000 |
| **Ending WIP** | **\$30,000** |
| **Costs accounted for** | **\$281,100** |

The transferred-out cost moves to the next department:

```journal
June 30
Dr. Work in Process (Freezing)[a] 251,100
Cr. Work in Process (Mixing)[a] 251,100
```

In the Freezing Department, the \$251,100 is **transferred-in cost**, treated like a material added at the start of that department's process.

<MultipleChoice id="q-c9wgzx">

Moon Bear Outdoors' Molding Department adds all materials at the start of the process and conversion costs evenly, and it uses the FIFO method. On June 1, Year 2, it had 4,000 units in process that were 30% converted, carrying \$27,200 of costs from May. It started 16,000 units in June, and on June 30 it had 2,000 units in process that were 50% converted. June's costs per equivalent unit were \$5.00 for materials and \$7.50 for conversion. What cost should the department transfer out for the units it completed in June?

- \$202,200
  > This leaves out the June cost of finishing the beginning units: 4,000 × 70% = 2,800 equivalent units of conversion at \$7.50, or \$21,000.
- \$211,200
  > This charges the beginning units for 30% of their conversion, the part done in May. The work done on them in June is the remaining 70%.
- [o] \$223,200
  > The beginning units carry their \$27,200 from May plus \$21,000 to finish them (2,800 × \$7.50), and the 14,000 units started and completed cost 14,000 × \$12.50 = \$175,000.
- \$225,000
  > This costs all 18,000 completed units at June's \$12.50. Under FIFO, the beginning units keep their May costs and are charged only for the work done on them in June.

The department completed 4,000 + 16,000 - 2,000 = 18,000 units: the 4,000 beginning units and 14,000 started and completed. Under FIFO, the beginning units are costed separately: \$27,200 from May plus 4,000 × 70% × \$7.50 = \$21,000 to finish them, or \$48,200. They need no June materials, because materials go in at the start. The units started and completed cost 14,000 × (\$5.00 + \$7.50) = \$175,000, so the cost transferred out is \$48,200 + \$175,000 = \$223,200. Ending work in process holds (2,000 × \$5.00) + (1,000 × \$7.50) = \$17,500.

</MultipleChoice>

<MultipleChoice id="q-uwh4dx">

Polar Inc.'s Freezing Department receives ice cream mix from the Mixing Department and adds its own conversion costs evenly. Freezing uses the FIFO method, and its July costs per equivalent unit were \$15.00 for transferred-in cost and \$6.00 for conversion. On July 31, it had 5,000 gallons in process that were 60% complete as to conversion. How many equivalent units of transferred-in cost and of conversion, respectively, are in Freezing's July 31 work in process?

- 0; 3,000
  > This leaves out the transferred-in cost, as if it belonged only to the Mixing Department. The mix brings its Mixing cost into Freezing, where it counts like a material.
- 3,000; 3,000
  > This applies the 60% to transferred-in cost as well. The mix arrives complete, at the start of Freezing's process, so every gallon in process has all of it.
- [o] 5,000; 3,000
  > Transferred-in cost is treated like a material added at the start of Freezing's process, so each gallon has all of it. Conversion is 5,000 × 60% = 3,000.
- 5,000; 5,000
  > This counts the gallons as fully converted. They are 60% of the way through Freezing's process, so they hold 3,000 equivalent units of conversion.

In the Freezing Department, the cost transferred in from Mixing is treated like a material added at the start of the process: a gallon cannot enter Freezing without it. Every gallon in ending work in process therefore holds a full equivalent unit of transferred-in cost, 5,000 in all, and 60% of its conversion, 3,000. At July's costs, ending work in process is (5,000 × \$15.00) + (3,000 × \$6.00) = \$93,000.

</MultipleChoice>

### Why the Two Methods Differ {/* #why-the-two-methods-differ */}

The difference starts with equivalent units. Weighted average counts 3,000 more equivalent units of materials and 1,200 more of conversion than FIFO. That is exactly the work done on beginning WIP in May: 3,000 gallons with all their materials, and 40% of their conversion (3,000 × 40% = 1,200). Weighted average treats that work as if it had been done in June; FIFO leaves it in May.

The cost per equivalent unit follows. Weighted average's \$14.80 blends May's lower costs (\$4.30 a gallon for materials and \$8.50 per equivalent unit of conversion in beginning WIP) with June's \$5.00 and \$10.00. FIFO's \$15.00 is June's cost alone, which makes FIFO the better measure of the current month's performance: a manager can compare it with June's budget without May's costs mixed in.

Finally, the assignment. FIFO values ending WIP entirely at June's costs, \$30,000, and sends the cheaper May costs out with the beginning gallons, so transferred-out cost is \$251,100. Weighted average uses the blended rate for both, so ending WIP is \$500 lower (\$29,500) and transferred-out cost \$500 higher (\$251,600). Total cost is \$281,100 either way. When input prices are stable or beginning WIP is small, the two methods give nearly the same answer. They diverge when costs change from period to period and beginning inventory is large.

:::tip[Exam Tip]

FIFO equivalent units equal weighted average equivalent units minus the work already in beginning WIP (beginning units × percent complete at the start of the period). If a question gives you one, you can get the other in a single step. Read carefully whether the percentage given for beginning WIP is the work **already done** or the work **remaining**.

:::

<MultipleChoice id="q-g3hr85">

Cub Co.'s Mixing Department makes paint. It adds all materials at the start of the process and conversion costs evenly. On July 1, Year 2, it had 5,000 gallons in process that were 60% complete as to conversion. It started 30,000 gallons in July, and on July 31 it had 8,000 gallons in process that were 25% complete as to conversion. Conversion costs added in July were \$520,000. Under the FIFO method, what are the department's equivalent units of conversion for July?

- 24,000
  > This counts the 22,000 gallons started and completed and the 2,000 equivalent units in ending work in process, but leaves out the work done in July to finish the beginning gallons.
- [o] 26,000
  > July's work is 2,000 equivalent units to finish the beginning gallons (5,000 × 40%), 22,000 gallons started and completed, and 2,000 in ending work in process (8,000 × 25%).
- 27,000
  > This counts the 60% of conversion done in June on the beginning gallons. FIFO counts the work done this period, which is the remaining 40%.
- 29,000
  > This is the weighted average count: 27,000 gallons completed plus 2,000 in ending work in process. It treats June's work on the beginning gallons as if it were done in July.

The department completed 5,000 + 30,000 - 8,000 = 27,000 gallons: the 5,000 beginning gallons and 22,000 started and completed. FIFO equivalent units measure only July's work: (5,000 × 40%) + 22,000 + (8,000 × 25%) = 2,000 + 22,000 + 2,000 = 26,000. As a check, the weighted average count of 29,000 less the 3,000 equivalent units already in beginning work in process (5,000 × 60%) also gives 26,000. July's conversion cost per equivalent unit is \$520,000 ÷ 26,000 = \$20.

</MultipleChoice>

<MultipleChoice id="q-hc6hjr">

Under which of the following conditions are the weighted average and FIFO methods most likely to assign materially different costs to the units a process costing department transfers out?

- Input costs change little and beginning work in process is large
  > When costs change little from month to month, last month's costs are close to this month's, so blending them in barely moves the cost per equivalent unit, however large beginning inventory is.
- Input costs are stable and beginning work in process is small
  > Stable costs and a small beginning inventory are the case in which the two methods give nearly the same answer.
- Input costs are rising and beginning work in process is small
  > A small beginning inventory carries little of last month's cost, so blending it in changes the weighted average cost per unit only slightly.
- [o] Input costs are rising and beginning work in process is large
  > The methods differ only in how they treat beginning inventory. When it is large and its costs differ from the current month's, weighted average blends in much of last month's cost, while FIFO keeps it separate.

The two methods account for the same physical units and the same total cost; they differ only in whether beginning work in process is blended with the current period. That difference matters when beginning inventory is large and its cost per unit differs from the current period's. If either condition is missing, because beginning inventory is small or costs are stable, the two methods give nearly the same cost for the units transferred out.

</MultipleChoice>

### Spoiled Units in Process Costing {/* #spoiled-units-in-process-costing */}

Some units fail inspection and are scrapped. Process costing splits this **spoilage** into two kinds. **Normal spoilage** is what an efficient process produces anyway, such as the few gallons lost each time a line starts up. It is part of the cost of making good units, so its cost is added to the cost of the good units that pass inspection. **Abnormal spoilage** is spoilage beyond that level, from a machine breakdown or careless work. It is not part of what a good unit should cost, so U.S. GAAP charges it to expense in the period as a loss rather than carrying it in inventory.

Spoilage is identified at the inspection point. Spoiled units count in equivalent units for the work done on them up to that point, and normal spoilage is usually stated as a percentage of the good units that pass inspection. When inspection is at the end of the process, spoiled units are complete, and units still in process have not been inspected, so all of the normal spoilage cost goes to the units completed.

Polar Inc.'s Freezing Department inspects gallons at the end of its process and expects spoilage of 2% of the good gallons. In August, 20,000 gallons reached inspection: 19,000 passed and 1,000 were spoiled. Normal spoilage is 2% × 19,000 = 380 gallons, and the other 620 are abnormal. August's cost per equivalent unit, transferred-in cost and conversion together, was \$20.00, and every spoiled gallon is complete:

| Assignment of costs | Amount |
|---|---:|
| Good gallons: 19,000 × \$20.00 | \$380,000 |
| Normal spoilage: 380 × \$20.00 | \$7,600 |
| **Transferred to Finished Goods (\$20.40 per good gallon)** | **\$387,600** |
| Abnormal spoilage, a loss: 620 × \$20.00 | \$12,400 |

```journal
August 31
Dr. Finished Goods[a] 387,600
Dr. Loss from Abnormal Spoilage[lo] 12,400
Cr. Work in Process (Freezing)[a] 400,000
```

<MultipleChoice id="q-ajg4xv">

Grizzly Industries' Finishing Department inspects units at the end of its process and uses the weighted average method. Normal spoilage is 2.5% of the good units that pass inspection. In March, Year 2, 26,000 units reached inspection: 25,000 passed and 1,000 were spoiled. On March 31, another 3,000 units were in process, 40% complete. The department's cost per equivalent unit for March was \$12.00. What amount should Grizzly report as a loss from abnormal spoilage for March?

- \$4,200
  > This computes normal spoilage on all 26,000 units that reached inspection (650 units), which leaves only 350 abnormal. Normal spoilage is stated as a percentage of the good units, 25,000.
- [o] \$4,500
  > Normal spoilage is 2.5% × 25,000 = 625 units, so the other 375 spoiled units are abnormal, at \$12.00 each.
- \$7,500
  > This is the cost of the normal spoilage, 625 × \$12.00. Normal spoilage is added to the cost of the good units; only the spoilage beyond it is a loss.
- \$12,000
  > This charges all 1,000 spoiled units to the loss. The 625 units of normal spoilage are part of the cost of making good units and go with them to finished goods.

Normal spoilage is 2.5% × 25,000 good units = 625 units, so abnormal spoilage is 1,000 - 625 = 375 units. Inspection is at the end, so every spoiled unit is complete and carries the full \$12.00: the loss is 375 × \$12.00 = \$4,500. The normal spoilage, 625 × \$12.00 = \$7,500, is added to the cost of the 25,000 good units. The 3,000 units in ending work in process have not reached inspection, so none of the spoilage cost goes to them.

</MultipleChoice>

<MultipleChoice id="q-gyfkkb">

Panda Industries' Assembly Department, the last step in its process, inspects units at the end of the process. Normal spoilage is 5% of the good units that pass inspection. In October, Year 2, 12,000 units passed inspection and 800 were spoiled. The department's cost per equivalent unit for October was \$15.00, and its October 31 work in process held \$21,000 of cost. What cost should the department transfer to Finished Goods for October?

- \$180,000
  > This transfers only the good units' own cost. Normal spoilage of 600 units, or \$9,000, is part of the cost of making them and goes with them to Finished Goods.
- \$183,000
  > This adds the 200 units of abnormal spoilage instead of the 600 units of normal spoilage. Abnormal spoilage is a loss of the period, not a cost of the good units.
- [o] \$189,000
  > The good units carry their own cost, 12,000 × \$15.00 = \$180,000, plus normal spoilage of 5% × 12,000 = 600 units at \$15.00, or \$9,000.
- \$192,000
  > This adds all 800 spoiled units to the good units. Only the 600 units of normal spoilage are a product cost; the other 200 are abnormal and go to a loss.

Normal spoilage is 5% × 12,000 = 600 units, and the other 200 spoiled units are abnormal. The cost transferred to Finished Goods is (12,000 + 600) × \$15.00 = \$189,000, or \$15.75 per good unit. Abnormal spoilage, 200 × \$15.00 = \$3,000, is charged to a loss. Ending work in process has not reached inspection, so its \$21,000 is not affected.

</MultipleChoice>

### Joint Products and By-Products {/* #joint-products-and-by-products */}

Some processes make several products from one input at once. A dairy separates raw milk into cream and skim milk; a refinery gets gasoline and diesel from the same crude. Products that come out of one process together, each with significant value, are **joint products**. They become separately identifiable at the **split-off point**. The costs incurred up to that point, the **joint costs**, benefit all the products and cannot be traced to any one of them, so for inventory costing they are allocated. Costs incurred after split-off to process one product further are **separable costs** and belong to that product alone.

Joint costs are allocated in one of three ways: by **physical units** (pounds or gallons), by **relative sales value at split-off**, or, when a product has no market at split-off, by **net realizable value (NRV)**, its final sales value less its separable costs. Suppose Polar Inc. spends \$60,000 to separate milk into 2,000 gallons of cream and 8,000 gallons of skim milk. It spends \$10,000 to process the cream into a mix that sells for \$100,000, an NRV of \$90,000, and sells the skim milk at split-off for \$30,000. By NRV, cream receives \$60,000 × 90/120 = \$45,000 of joint cost and skim milk \$15,000. By physical units, cream would receive \$12,000 and skim milk \$48,000, more than it sells for, which is why value-based methods are preferred when the products' values differ.

A **by-product** has a small sales value compared with the main products. Under the **production method**, its NRV is recorded as inventory when it is produced and deducted from the joint cost, and only the rest is allocated to the main products. Under the **sales method**, nothing is recorded until it is sold, and its net proceeds are reported as other income or a reduction of cost of goods sold.

Joint costs are sunk by the time the products split off, so they play no part in deciding whether to sell a product at split-off or process it further. Process it further only if the added revenue exceeds the separable costs.

<MultipleChoice id="q-9mgpvh">

Panda Industries makes two joint products, Alpha and Beta, in one process. In Year 2 the joint process cost \$250,000 and yielded 4,000 pounds of Alpha and 6,000 pounds of Beta, neither of which can be sold at the split-off point. Panda processed Alpha further at a cost of \$80,000 and sold it for \$320,000, and processed Beta further at a cost of \$20,000 and sold it for \$180,000. Its selling and administrative expenses were \$45,000. Panda allocates joint costs by the net realizable value method and had no inventories at the start or end of the year. What gross profit should Panda report on Alpha for Year 2?

- \$80,000
  > This allocates the joint cost by final sales value, so Alpha receives 64% (\$320,000 ÷ \$500,000), or \$160,000. The NRV method first deducts each product's separable costs.
- [o] \$90,000
  > Alpha's NRV is \$240,000 of the \$400,000 total, so it receives 60% of the joint cost, \$150,000. Its gross profit is \$320,000 - \$150,000 - \$80,000.
- \$140,000
  > This allocates the joint cost by pounds, so Alpha receives 40%, or \$100,000. Panda uses the NRV method, which weighs the products by value.
- \$170,000
  > This leaves out Alpha's \$80,000 of separable costs. Costs incurred after split-off to process Alpha further are part of Alpha's cost of goods sold.

The NRVs are \$320,000 - \$80,000 = \$240,000 for Alpha and \$180,000 - \$20,000 = \$160,000 for Beta, \$400,000 in all. Alpha receives \$250,000 × 240/400 = \$150,000 of joint cost and Beta \$100,000. Alpha's cost of goods sold is \$150,000 + \$80,000 = \$230,000, so its gross profit is \$320,000 - \$230,000 = \$90,000; Beta's is \$180,000 - \$120,000 = \$60,000. Selling and administrative expenses are deducted after gross profit. The allocation method changes how the total gross profit of \$150,000 is split, not the total.

</MultipleChoice>

<MultipleChoice id="q-qx6eb7">

Sun Bear Co.'s joint process cost \$120,000 in June, Year 2, and yielded two main products and a by-product. Product M, 7,000 pounds, had a sales value at split-off of \$100,000, and Product N, 3,000 pounds, had a sales value at split-off of \$60,000. The by-product, a residue, will sell for \$8,000 after \$2,000 of selling and delivery costs. Sun Bear records its by-product in inventory when it is produced and allocates the rest of the joint cost by relative sales value at split-off. How much joint cost should Sun Bear allocate to Product M for June?

- \$70,000
  > This deducts the by-product's full \$8,000 sales value from the joint cost. The production method deducts its net realizable value, \$8,000 less \$2,000 of costs to sell.
- [o] \$71,250
  > The joint cost less the by-product's \$6,000 NRV leaves \$114,000, and Product M has \$100,000 of the \$160,000 sales value at split-off, or 62.5%.
- \$75,000
  > This allocates the full \$120,000 with no deduction for the by-product, as the sales method would. Sun Bear records the by-product when it is produced, which reduces the joint cost.
- \$79,800
  > This allocates by pounds: 7,000 of the 10,000 pounds, or 70%. Sun Bear allocates by relative sales value at split-off.

Under the production method, the by-product goes into inventory at its NRV, \$8,000 - \$2,000 = \$6,000, which reduces the joint cost to be allocated to \$120,000 - \$6,000 = \$114,000. By relative sales value at split-off, Product M receives \$114,000 × 100/160 = \$71,250 and Product N \$114,000 × 60/160 = \$42,750.

</MultipleChoice>

---

## Activity-Based Costing (ABC) {/* #activity-based-costing-abc */}

Traditional costing often spreads overhead using one broad base, such as labor hours. ABC refines this. It assigns overhead to **activities** (cost pools) and then to products using **cost drivers** that reflect how much of each activity a product actually consumes.

| Step | Action |
|---:|---|
| 1 | Identify the major activities (for example, machine setups, quality inspections, material handling) |
| 2 | Assign overhead costs to each activity cost pool |
| 3 | Select a cost driver for each pool (for example, number of setups, inspection hours) |
| 4 | Compute an activity rate for each pool |
| 5 | Allocate costs to products based on their use of each driver |

ABC also sorts activities by the level at which they consume resources. **Unit-level** activities happen for every unit (machine power, a final inspection of each unit). **Batch-level** activities happen once per batch, whatever its size (setups, purchase orders, moving materials). **Product-sustaining** activities support a product line whatever its volume (engineering design, keeping a parts list up to date), and **facility-level** activities support the plant as a whole (plant management, building depreciation). A rate based on volume treats every cost as if it were unit-level, which is why it misallocates batch-level and product-level costs. Facility-level costs have no good driver, and many ABC systems leave them unallocated rather than spread them arbitrarily.

<MultipleChoice id="q-576fyk">

Grizzly Industries makes several products in batches of different sizes. It is designing an activity-based costing system and wants one cost pool for activities whose cost depends on the number of batches run, whatever the number of units in each batch. Which of the following activities belongs in that pool?

- Running the machines that shape each unit
  > This is a unit-level activity. Every unit needs machine time, so its cost rises with the number of units made, not the number of runs.
- [o] Setting up the machines before each run
  > A setup happens once per run, whether the run makes 50 units or 5,000, so its cost follows the number of batches. That makes it a batch-level activity.
- Maintaining the design of each product line
  > This is a product-sustaining activity. It supports a product line whatever its volume or the number of runs made.
- Insuring and heating the factory building
  > This is a facility-level activity. It supports the plant as a whole and has no driver that ties it to batches or products.

ABC sorts activities by the level at which they consume resources: unit-level (each unit), batch-level (each batch), product-sustaining (each product line), and facility-level (the plant). Setups are the standard batch-level example, and they are where a volume-based rate goes most wrong: a small batch needs as many setups as a large one, so a rate per labor or machine hour undercharges products made in small batches.

</MultipleChoice>

<MultipleChoice id="q-kpj4en">

Grizzly Industries makes three product lines and uses activity-based costing. Like many ABC systems, it leaves facility-level costs unallocated rather than spread them arbitrarily. Its overhead for Year 2 was:

| Activity pool | Cost | Cost driver | Total driver volume |
|---|---:|---|---:|
| Machine setups | \$120,000 | Setups | 400 |
| Product engineering | 60,000 | Engineering change orders | 150 |
| Plant management | 90,000 | None | None |

Product Z, one of the three lines, required 50 setups and 30 engineering change orders. How much overhead should Grizzly's ABC system assign to Product Z?

- [o] \$27,000
  > Setups cost \$300 each (\$120,000 ÷ 400) and change orders \$400 each (\$60,000 ÷ 150), so Product Z is assigned \$15,000 + \$12,000. Plant management stays unallocated.
- \$35,000
  > This splits product engineering equally among the three lines (\$20,000 each). Engineering has its own driver, change orders, and Product Z caused 20% of them.
- \$38,250
  > This also spreads plant management on setups (50 ÷ 400 × \$90,000 = \$11,250). Plant management is a facility-level cost with no driver tied to products, which Grizzly leaves unallocated.
- \$57,000
  > This also gives Product Z a third of plant management (\$30,000). Facility-level costs support the plant as a whole, and Grizzly does not allocate them.

Each activity pool gets its own rate: \$120,000 ÷ 400 = \$300 per setup, a batch-level activity, and \$60,000 ÷ 150 = \$400 per engineering change order, a product-sustaining activity. Product Z is assigned (50 × \$300) + (30 × \$400) = \$27,000. Plant management is a facility-level cost: it supports the plant as a whole, has no driver that ties it to a product, and stays unallocated under Grizzly's policy.

</MultipleChoice>

### Worked Example: Grizzly Industries {/* #worked-example-grizzly-industries */}

**Grizzly Industries** makes two products and has two activity pools:

| Activity Pool | Total Cost | Cost Driver | Total Driver Volume |
|---|---:|---|---:|
| Machine setups | \$180,000 | Number of setups | 600 |
| Quality inspections | \$90,000 | Inspection hours | 1,500 |

$$
\text{Setup Rate} = \frac{\$180{,}000}{600} = \$300 \text{ per setup}
$$

$$
\text{Inspection Rate} = \frac{\$90{,}000}{1{,}500} = \$60 \text{ per inspection hour}
$$

Product A requires 200 setups and 900 inspection hours, so its allocated overhead is (200 × \$300) + (900 × \$60) = \$60,000 + \$54,000 = **\$114,000**. Product B, a low-volume specialty product, uses the other 400 setups and 600 inspection hours, so it is allocated (400 × \$300) + (600 × \$60) = **\$156,000**.

Compare a traditional system that spreads the same \$270,000 on direct labor hours. If high-volume Product A uses 80% of the labor hours, it receives \$216,000 and Product B only \$54,000:

| Allocation | Product A (high volume) | Product B (low volume) | Total |
|---|---:|---:|---:|
| Traditional (labor hours, 80% and 20%) | \$216,000 | \$54,000 | \$270,000 |
| Activity-based | \$114,000 | \$156,000 | \$270,000 |

Under the traditional rate, Product A was carrying \$102,000 of Product B's setup and inspection costs. ABC usually shifts overhead from high-volume products to low-volume products. A small specialty batch needs as many setups as a large standard batch, so under a volume-based rate the high-volume product carries part of the specialty product's cost.

Per unit, the difference is larger still. Suppose Grizzly sells 30,000 units of Product A and 2,000 units of Product B a year:

| Overhead per unit | Product A (30,000 units) | Product B (2,000 units) |
|---|---:|---:|
| Traditional | \$7.20 | \$27.00 |
| Activity-based | \$3.80 | \$78.00 |

A company that prices at cost plus a markup would, under the traditional system, overprice Product A and lose volume to competitors, while underpricing Product B and perhaps selling it at a loss without knowing. Expect questions that compare ABC with a traditional allocation and ask you to explain the difference.

<MultipleChoice id="q-pxrfgv">

Polar Inc. makes vanilla ice cream in long runs and a dozen seasonal flavors in small batches. Vanilla uses 85% of the plant's direct labor hours. The seasonal flavors use the other 15% but cause 60% of its machine setups and quality inspections. Polar now applies all overhead at a single plantwide rate per direct labor hour. If it adopts activity-based costing with separate pools for setups and inspections, what will most likely happen to the reported overhead cost per gallon of vanilla and of the seasonal flavors, respectively?

- Increase; decrease
  > This reverses the shift. The labor hour rate charges vanilla with 85% of the setup and inspection costs although it causes only 40% of them, so ABC moves cost away from vanilla.
- No change; increase
  > ABC does not change total overhead, only how it is assigned. The cost it adds to the seasonal flavors has to come off another product, and here that is vanilla.
- Decrease; no change
  > Cost that ABC takes off vanilla has to land on another product. The seasonal flavors cause most of the setups and inspections, so they receive it.
- [o] Decrease; increase
  > ABC charges setups and inspections to the flavors that cause them. The seasonal flavors' cost per gallon rises, and vanilla stops carrying part of their batch costs.

A rate per labor hour charges each product with overhead in proportion to its labor hours, so vanilla bears 85% of the setup and inspection costs even though the seasonal flavors cause 60% of them. Activity-based costing assigns those costs by the number of setups and inspections, which moves them to the small-batch seasonal flavors. Total overhead is unchanged, so vanilla's reported cost per gallon falls by the same total that the seasonal flavors' rises. This is the usual pattern: ABC shifts overhead from high-volume, simple products to low-volume, complex ones.

</MultipleChoice>

### When ABC Is Worth It {/* #when-abc-is-worth-it */}

ABC costs more to design and run than a single plantwide rate: someone has to define the activities, track the drivers, and update the rates. It earns that cost when overhead is a large share of total cost, when products differ in batch sizes, complexity, or the support they need (so they consume activities in proportions that differ from their volumes), and when the company makes pricing, product mix, or outsourcing decisions based on product cost. A telling symptom is a company that keeps losing its high-volume products to competitors while winning the specialty work no one else wants: its traditional costs overstate the first and understate the second. When a company makes one product, or several products that use every activity in proportion to volume, ABC and traditional allocation give about the same answer and ABC is not worth the effort.

ABC is not limited to factories. Service firms use it to cost engagements and customers, and the same logic applies to selling and administrative costs: a customer who places many small rush orders consumes more order processing than one who places a few large ones. Use the results with care, though. An activity rate is still an average, and allocated facility-level and product-sustaining costs may not disappear if a product is dropped. For a keep-or-drop decision, the relevant costs are the ones that would actually change, as [Relevant Costs: Make, Buy, or Replace](../business-analysis-prospective/investment-alternatives.md#relevant-costs-make-buy-or-replace) explains.

<MultipleChoice id="q-n76j6r">

Moon Bear Outdoors makes a Standard and a Deluxe camp stove. It applies overhead at a single plantwide rate per machine hour and is testing activity-based costing with these cost pools:

| Activity pool | Cost | Cost driver | Total driver volume | Used by Deluxe |
|---|---:|---|---:|---:|
| Machine setups | \$240,000 | Setups | 400 | 60 |
| Material handling | 90,000 | Material moves | 1,500 | 150 |
| Machining | 360,000 | Machine hours | 18,000 | 1,200 |

This year Moon Bear made 19,000 Standard stoves and 1,000 Deluxe stoves. Each Deluxe stove uses \$40 of direct materials and \$25 of direct labor. What is the cost of one Deluxe stove under activity-based costing?

- \$69.00
  > This is the overhead per stove under ABC (\$69,000 ÷ 1,000). The product cost also includes the \$65 of direct materials and direct labor.
- \$99.50
  > This spreads the \$690,000 of overhead evenly over all 20,000 stoves (\$34.50 each). Allocating by units ignores how many setups and moves each product needs.
- \$111.00
  > This uses the plantwide rate: \$690,000 ÷ 18,000 machine hours is about \$38.33 per hour, or \$46,000 for Deluxe's 1,200 hours and \$46 per stove. That is the current system, not ABC.
- [o] \$134.00
  > Deluxe uses 60 setups × \$600, 150 moves × \$60, and 1,200 machine hours × \$20, a total of \$69,000, or \$69 per stove, plus \$65 of direct materials and labor.

The activity rates are \$240,000 ÷ 400 = \$600 per setup, \$90,000 ÷ 1,500 = \$60 per move, and \$360,000 ÷ 18,000 = \$20 per machine hour. Deluxe uses \$36,000 + \$9,000 + \$24,000 = \$69,000 of overhead, or \$69 per stove, so its cost is \$40 + \$25 + \$69 = \$134. The plantwide rate assigns it only \$46 of overhead per stove. Deluxe is a low-volume product that needs 15% of the setups and 10% of the moves but only about 7% of the machine hours, so a rate based on machine hours undercosts it.

</MultipleChoice>

<MultipleChoice id="q-3rpcwn">

Which of the following companies would most likely benefit from replacing a single plantwide overhead rate with activity-based costing?

- A bottler that makes one soft drink in a continuous process
  > With one product, all overhead belongs to that product however it is spread, so ABC would add cost without changing the answer.
- A plant whose overhead is a small share of manufacturing cost
  > When overhead is a small part of cost, assigning it more precisely changes product costs very little, so ABC may not earn back its own cost.
- A plant whose products use every activity in proportion to volume
  > If every product consumes every activity in proportion to its volume, a volume-based rate already assigns overhead the way ABC would.
- [o] A maker of many products in batches of 20 to 20,000 units
  > Products made in very different batch sizes consume setups and other batch-level activities in proportions far from their volumes, so a single volume-based rate distorts their costs.

ABC earns its cost when overhead is a large share of total cost, when products consume activities in proportions that differ from their volumes (because of batch sizes, complexity, or the support they need), and when decisions such as pricing and product mix rely on product cost. A one-product company, a plant where overhead is small, or a plant whose products use every activity in proportion to volume would get about the same answer from a single rate.

</MultipleChoice>

### Activity-Based Costing for Customers {/* #activity-based-costing-for-customers */}

The activity rates that cost products can also cost customers. **Customer profitability analysis** starts with the gross margin on each customer's purchases and subtracts the cost of the activities that customer causes: processing its orders, making its deliveries, answering its service calls. Two customers that buy the same amount can earn very different profits, because one orders in large, planned lots and the other in small rush orders. These are selling and administrative costs, so they never enter inventory. The analysis serves internal decisions about prices, minimum order sizes, and service levels.

Polar Inc. sells ice cream to two grocery chains, Northway and Southway. Each buys \$500,000 a year, at a gross margin of \$150,000. Polar's customer activity rates are \$60 per order, \$150 per delivery, and \$50 per service call.

| Customer profitability | Northway | Southway |
|---|---:|---:|
| Gross margin | \$150,000 | \$150,000 |
| Orders: 50 and 400 at \$60 | (3,000) | (24,000) |
| Deliveries: 50 and 300 at \$150 | (7,500) | (45,000) |
| Service calls: 10 and 120 at \$50 | (500) | (6,000) |
| **Customer profit** | **\$139,000** | **\$75,000** |

Spreading the \$86,000 of customer costs in proportion to sales would charge each chain \$43,000 and make them look equally profitable. Activity-based costing shows that Southway's frequent small orders cost Polar \$64,000 more a year than Northway's. Polar might respond with a minimum order size, a delivery fee, or a discount for larger orders. Dropping Southway is another matter: it still earns \$75,000 after its activity costs, and some of those costs would not go away without it.

<MultipleChoice id="q-3hu53h">

Moon Bear Outdoors sells camping gear to two retailers, Trailhead and Summit. In Year 2, each bought \$300,000 of goods at a gross margin of \$90,000. Moon Bear assigns its customer-related costs with activity-based costing:

| Activity pool | Cost | Cost driver | Total driver volume |
|---|---:|---|---:|
| Order processing | \$30,000 | Orders | 600 |
| Deliveries | 42,000 | Deliveries | 350 |

Trailhead placed 100 orders and received 100 deliveries. Summit placed 500 orders and received 250 deliveries. Moon Bear's office rent of \$60,000 is not related to either customer. What was Summit's customer profit for Year 2?

- [o] \$35,000
  > Summit's 500 orders at \$50 cost \$25,000 and its 250 deliveries at \$120 cost \$30,000, so its profit is \$90,000 - \$55,000.
- \$54,000
  > This splits the \$72,000 of customer costs in proportion to sales, \$36,000 to each retailer. Activity-based costing assigns them by orders and deliveries, and Summit caused most of both.
- \$65,000
  > This charges Summit only for order processing (\$25,000) and leaves out its deliveries. Each activity the customer causes is charged at its own rate.
- \$90,000
  > This is Summit's gross margin, before the costs of serving it. Customer profitability analysis subtracts the activity costs the customer causes.

The activity rates are \$30,000 ÷ 600 = \$50 per order and \$42,000 ÷ 350 = \$120 per delivery. Summit causes (500 × \$50) + (250 × \$120) = \$55,000 of activity cost, so its customer profit is \$90,000 - \$55,000 = \$35,000. Trailhead causes (100 × \$50) + (100 × \$120) = \$17,000, so it earns \$73,000 on the same sales. The office rent is not caused by either customer and is left unassigned.

</MultipleChoice>

---

## Absorption Costing and Variable Costing {/* #absorption-costing-and-variable-costing */}

Absorption and variable costing differ in one respect: the treatment of **fixed manufacturing overhead (FMOH)**.

| Feature | Absorption Costing | Variable Costing |
|---|---|---|
| Required by GAAP? | **Yes** | No (internal use only) |
| FMOH treatment | **Product cost** (inventoried) | **Period cost** (expensed immediately) |
| Income statement format | Traditional (COGS-based) | Contribution margin format |

Both methods treat direct materials, direct labor, and variable overhead as product costs, and both expense all selling and administrative costs, fixed and variable, as period costs. Under absorption costing, part of each period's fixed overhead sits in ending inventory until the goods are sold. That timing difference explains every gap between the two incomes (assuming the fixed overhead cost per unit is the same in the beginning and ending inventory):

$$
\text{Absorption Income} - \text{Variable Income} = \text{Change in Inventory (units)} \times \text{Fixed MOH per unit}
$$

When production exceeds sales, inventory grows, fixed costs are deferred, and absorption income is **higher**. When sales exceed production, previously deferred fixed costs flow into cost of goods sold and absorption income is **lower**. When production equals sales, the two incomes are **the same**.

<MultipleChoice id="q-x45dq2">

Panda Industries makes one product and produced 50,000 units in Year 2. Its costs were:

| Cost | Amount |
|---|---:|
| Direct materials per unit | \$14 |
| Direct labor per unit | 9 |
| Variable manufacturing overhead per unit | 5 |
| Fixed manufacturing overhead for the year | 300,000 |
| Variable selling cost per unit sold | 3 |
| Fixed selling and administrative cost for the year | 200,000 |

What is the cost of one unit of Panda's inventory under variable costing?

- \$23
  > This leaves out variable manufacturing overhead. Variable costing treats only fixed manufacturing overhead as a period cost; variable overhead is a product cost under both methods.
- [o] \$28
  > Variable costing inventories every variable manufacturing cost: direct materials of \$14, direct labor of \$9, and variable overhead of \$5.
- \$31
  > This adds the \$3 variable selling cost. Selling costs are period costs under both methods, even those that vary with volume.
- \$34
  > This is the absorption cost, which adds fixed manufacturing overhead of \$6 a unit (\$300,000 ÷ 50,000). Variable costing expenses fixed overhead in the period it is incurred.

Under variable costing, product cost is direct materials, direct labor, and variable manufacturing overhead: \$14 + \$9 + \$5 = \$28 a unit. Absorption costing adds fixed manufacturing overhead of \$300,000 ÷ 50,000 = \$6 a unit, for \$34. Under both methods, selling and administrative costs, fixed or variable, are period costs and never enter inventory.

</MultipleChoice>

### Worked Example: Kodiak Partners, Two Years {/* #worked-example-kodiak-partners-two-years */}

**Kodiak Partners** makes one product, which sells for \$100. Variable manufacturing cost is \$40 per unit, and fixed manufacturing overhead is \$200,000 a year. Variable selling and administrative cost is \$5 per unit sold, and fixed selling and administrative cost is \$150,000 a year. Kodiak produces 10,000 units each year, so fixed overhead is \$20 per unit and the absorption cost of a unit is \$60. It has no inventory at the start of Year 1, and it sells 8,000 units in Year 1 and 12,000 in Year 2, so inventory builds by 2,000 units in Year 1 and runs back down to zero in Year 2.

**Absorption costing**

| Income statement | Year 1 | Year 2 |
|---|---:|---:|
| Sales | \$800,000 | \$1,200,000 |
| Cost of goods sold at \$60 per unit | \$480,000 | \$720,000 |
| **Gross profit** | **\$320,000** | **\$480,000** |
| Selling and administrative (variable and fixed) | \$190,000 | \$210,000 |
| **Operating income** | **\$130,000** | **\$270,000** |

**Variable costing**

| Income statement | Year 1 | Year 2 |
|---|---:|---:|
| Sales | \$800,000 | \$1,200,000 |
| Variable cost of goods sold at \$40 per unit | \$320,000 | \$480,000 |
| Variable selling and administrative at \$5 per unit | \$40,000 | \$60,000 |
| **Contribution margin** | **\$440,000** | **\$660,000** |
| Fixed manufacturing overhead | \$200,000 | \$200,000 |
| Fixed selling and administrative | \$150,000 | \$150,000 |
| **Operating income** | **\$90,000** | **\$310,000** |

**Reconciliation**

| Reconciliation | Year 1 | Year 2 |
|---|---:|---:|
| Variable costing income | \$90,000 | \$310,000 |
| Add fixed overhead deferred in ending inventory (2,000 × \$20 in Year 1) | \$40,000 | \$0 |
| Less fixed overhead released from beginning inventory (2,000 × \$20 in Year 2) | \$0 | (\$40,000) |
| **Absorption costing income** | **\$130,000** | **\$270,000** |

In Year 1, absorption costing put \$40,000 of the year's fixed overhead into the 2,000 units of ending inventory, which it carries at \$120,000 against \$80,000 under variable costing, so its income is \$40,000 higher. In Year 2 those units were sold, and the \$40,000 deferred from Year 1 came out of inventory into cost of goods sold, so absorption income is \$40,000 lower. Over the two years production equals sales (20,000 units), and both methods report the same total income, \$400,000. The methods never change total profit over the life of the inventory. They change when fixed overhead is expensed.

If the fixed overhead per unit differs between years, because production volume or the fixed overhead budget changed, compute the amount deferred in ending inventory at the current year's rate and the amount released from beginning inventory at the prior year's rate. The shortcut formula above assumes the two rates are equal.

<MultipleChoice id="q-t92up6">

Kodiak Partners uses actual costing, so its fixed manufacturing overhead per unit is the year's fixed overhead divided by the units produced that year. Fixed manufacturing overhead was \$200,000 in each year, and variable costs per unit did not change. Kodiak had no inventory at the start of Year 1 and uses the FIFO method.

| Units | Year 1 | Year 2 |
|---|---:|---:|
| Produced | 10,000 | 12,500 |
| Sold | 8,000 | 13,000 |

Kodiak's Year 2 operating income under variable costing was \$300,000. What was its Year 2 operating income under absorption costing?

- [o] \$284,000
  > The 1,500 units in ending inventory defer 1,500 × \$16 = \$24,000 of Year 2 fixed overhead, and the 2,000 units from Year 1 release 2,000 × \$20 = \$40,000, so absorption income is \$16,000 lower.
- \$290,000
  > This applies the shortcut at Year 1's rate (500 fewer units × \$20). The units left at the end of Year 2 were made in Year 2 and carry \$16 of fixed overhead each, not \$20.
- \$292,000
  > This applies the shortcut at Year 2's rate (500 fewer units × \$16). The 2,000 units sold from beginning inventory carry Year 1's \$20 each, so the shortcut understates the overhead released.
- \$316,000
  > This adds the \$16,000 difference instead of subtracting it. Inventory fell, and the fixed overhead released from beginning inventory exceeds the amount deferred in ending inventory, so absorption income is lower.

Fixed overhead per unit is \$200,000 ÷ 10,000 = \$20 in Year 1 and \$200,000 ÷ 12,500 = \$16 in Year 2. Inventory was 2,000 units at the end of Year 1 and 2,000 + 12,500 - 13,000 = 1,500 units at the end of Year 2. Under FIFO, the 2,000 Year 1 units were sold in Year 2, bringing \$40,000 of Year 1 fixed overhead into cost of goods sold, while the 1,500 Year 2 units left at year-end defer \$24,000. Absorption income is \$300,000 + \$24,000 - \$40,000 = \$284,000. When the rate per unit changes, price the two layers separately rather than using the shortcut.

</MultipleChoice>

<MultipleChoice id="q-uzv8fu">

Moon Bear Outdoors had no inventory at the start of Year 1 or at the end of Year 2, and its fixed manufacturing overhead per unit was the same in both years. Its operating income was:

| Method | Year 1 | Year 2 |
|---|---:|---:|
| Absorption costing | \$260,000 | \$310,000 |
| Variable costing | 235,000 | ? |

What was Moon Bear's operating income under variable costing for Year 2?

- \$285,000
  > This subtracts the \$25,000 again, as if inventory had grown in Year 2 as it did in Year 1. Inventory fell to zero in Year 2, so absorption income is the lower one.
- \$310,000
  > This assumes production equaled sales in Year 2. Inventory fell from its Year 1 level to zero, so Year 2 released the fixed overhead deferred in Year 1.
- [o] \$335,000
  > Over the two years the methods report the same total income, \$570,000, because all the inventory built in Year 1 was sold by the end of Year 2. Year 2 variable income is \$570,000 - \$235,000.
- \$360,000
  > This adds back \$25,000 for the deferral in Year 1 and another \$25,000 for its release in Year 2. Only the release affects Year 2.

In Year 1, absorption income exceeded variable income by \$25,000, the fixed overhead deferred in the inventory built that year. Moon Bear ended Year 2 with no inventory, so that inventory was sold in Year 2, and the \$25,000 came out of inventory into absorption cost of goods sold. Absorption income is therefore \$25,000 lower than variable income in Year 2: \$310,000 + \$25,000 = \$335,000. Put another way, both methods earn the same total over the life of the inventory: \$260,000 + \$310,000 = \$235,000 + \$335,000 = \$570,000.

</MultipleChoice>

### Why the Choice Matters to Managers {/* #why-the-choice-matters-to-managers */}

Absorption income rises when production rises, even if sales do not. A manager rewarded on absorption income can raise reported profit by producing more than customers buy, leaving the fixed costs in a warehouse full of inventory. Variable costing income moves only with sales, which is why managers use it, with its contribution margin format, for internal reporting, [cost-volume-profit analysis](./managerial-and-cost-accounting.md#cost-volume-profit-cvp-analysis), and performance evaluation, while the external financial statements use absorption costing.

| Production compared with sales | Inventory | Higher income |
|---|---|---|
| Production greater than sales | Increases | Absorption costing |
| Production less than sales | Decreases | Variable costing |
| Production equals sales | No change | Same under both |

<MultipleChoice id="q-pken4z">

Sun Bear Co. began operations in Year 1. It produced 25,000 units and sold 20,000 units at \$60 each. Its costs for the year were:

| Cost | Amount |
|---|---:|
| Variable manufacturing cost per unit | \$24 |
| Fixed manufacturing overhead | 300,000 |
| Variable selling and administrative cost per unit sold | 3 |
| Fixed selling and administrative cost | 150,000 |

What amount should Sun Bear report as operating income for Year 1 under absorption costing?

- \$150,000
  > This subtracts the \$60,000 of fixed overhead in ending inventory from variable costing income instead of adding it. When production exceeds sales, absorption costing defers fixed overhead in inventory, so its income is higher.
- \$210,000
  > This is operating income under variable costing, which expenses all \$300,000 of fixed overhead. Absorption costing carries \$60,000 of it in the 5,000 unsold units.
- [o] \$270,000
  > Fixed overhead is \$12 per unit (\$300,000 ÷ 25,000), so each unit costs \$36. Sales of \$1,200,000 less cost of goods sold of \$720,000 and selling and administrative costs of \$210,000 leave \$270,000.
- \$300,000
  > This also treats the \$150,000 of fixed selling and administrative cost as a product cost (\$6 per unit) and defers \$30,000 of it in ending inventory. Selling and administrative costs are period costs under both methods.

Under absorption costing, fixed manufacturing overhead is a product cost: \$300,000 ÷ 25,000 units = \$12 per unit, for a unit cost of \$24 + \$12 = \$36. Cost of goods sold is 20,000 × \$36 = \$720,000, so gross profit is \$480,000. Selling and administrative costs are period costs under both methods: (20,000 × \$3) + \$150,000 = \$210,000, which leaves operating income of \$270,000. Variable costing income is \$210,000, and the \$60,000 difference is the fixed overhead in the 5,000 units of ending inventory (5,000 × \$12).

</MultipleChoice>

<MultipleChoice id="q-kbnweu">

Grizzly Industries evaluates each plant manager on the plant's operating income measured under absorption costing. Which of the following actions by a plant manager would raise the plant's absorption costing income for the year while leaving its variable costing income unchanged?

- [o] Producing more units than it sells
  > Extra production spreads the year's fixed overhead over more units and leaves part of it in ending inventory, so absorption cost of goods sold falls. Variable costing expenses all of the year's fixed overhead, so its income does not move.
- Cutting fixed factory maintenance
  > Spending less on fixed overhead raises income under both methods. Variable costing expenses fixed overhead too, so it reports the saving in full.
- Lowering sales commissions per unit
  > Commissions are a selling cost, a period cost under both methods, so the saving raises both incomes by the same amount.
- Drawing down inventory instead of producing
  > Selling units carried over from earlier years releases the fixed overhead deferred in them into cost of goods sold, which lowers absorption income. Variable costing income does not change.

Absorption income rises with production even when sales do not, because each unit produced but not sold carries part of the year's fixed overhead onto the balance sheet. Variable costing income moves only with sales. That gap is why a manager rewarded on absorption income can raise reported profit by building inventory, and why many companies evaluate managers on variable costing income instead.

</MultipleChoice>

### Normal Capacity and Abnormal Costs {/* #normal-capacity-and-abnormal-costs */}

If fixed overhead were simply divided by the units made, a bad year would load each unit with more fixed overhead, and inventory would carry the cost of an idle plant. U.S. GAAP (ASC 330) prevents that. Fixed production overhead is allocated to units on the basis of the plant's **normal capacity**, the production expected on average over a number of periods under normal circumstances, allowing for planned maintenance. Actual production may be used if it approximates normal capacity. The fixed overhead per unit is not increased because production is abnormally low or the plant is idle; the **unallocated overhead** is expensed in the period it is incurred. When production is abnormally high, the fixed overhead per unit is decreased, so inventory is not carried above cost. For the same reason, abnormal amounts of idle facility expense, freight, handling costs, and spoilage are charged to expense in the current period rather than included in inventory.

Kodiak Partners' normal capacity is 10,000 units a year, and its fixed overhead is \$200,000, so it inventories \$20 of fixed overhead per unit. Suppose a strike cuts Year 3 production to 6,000 units. The 6,000 units still carry \$20 each, \$120,000 in all, and the other \$80,000 is expensed in Year 3 as unallocated overhead, however many of the units are sold. Spreading the \$200,000 over 6,000 units, about \$33.33 each, would carry the cost of the strike forward in inventory. In an abnormally strong year of 12,500 units, the rate would instead fall to \$16 a unit, so that the units absorb no more than the \$200,000 actually incurred.

<MultipleChoice id="q-mnxvtd">

Panda Industries' plant has a normal capacity of 50,000 units a year, and its fixed manufacturing overhead is \$400,000 a year. In Year 2, an unusual equipment failure cut production to 40,000 units, an abnormally low level. Panda sold 36,000 units, and its variable manufacturing cost was \$12 a unit. It had no inventory at the start of Year 2. Under U.S. GAAP, how much fixed manufacturing overhead should Panda expense in Year 2?

- \$288,000
  > This expenses only the fixed overhead in the 36,000 units sold, at \$8 each. The \$80,000 that the 10,000 units not produced would have absorbed is unallocated overhead, expensed in Year 2.
- \$360,000
  > This spreads the \$400,000 over the 40,000 units actually produced, \$10 each. When production is abnormally low, the rate per unit stays at the normal-capacity rate of \$8.
- [o] \$368,000
  > The 36,000 units sold carry \$8 each, \$288,000, and the \$80,000 of overhead not allocated to production is expensed as incurred.
- \$400,000
  > This expenses all of the year's fixed overhead, as variable costing would. Under absorption costing, the 4,000 units in ending inventory carry \$32,000 of it.

The rate per unit is based on normal capacity: \$400,000 ÷ 50,000 = \$8. The 40,000 units produced absorb \$320,000, and the remaining \$80,000 is unallocated overhead, expensed in Year 2. Of the absorbed amount, the 36,000 units sold carry \$288,000 into cost of goods sold, and the 4,000 units in ending inventory carry \$32,000. The year's expense is \$288,000 + \$80,000 = \$368,000. The variable cost of \$12 a unit does not affect fixed overhead.

</MultipleChoice>

<MultipleChoice id="q-mqbje2">

Grizzly Industries reports under U.S. GAAP. Which of the following costs should Grizzly include in the cost of its inventory?

- Air freight to rush materials after a purchasing error
  > Freight caused by an error is an abnormal amount of freight, which is charged to expense in the current period rather than included in inventory.
- Materials ruined in an unusual machine breakdown
  > Materials wasted in an unusual breakdown are abnormal spoilage, which is a current-period loss, not part of the cost of good units.
- Depreciation on a plant idled for months by a strike
  > Depreciation of a plant that a strike has idled is idle facility expense. Fixed overhead per unit is not increased for abnormally low production, so the cost is expensed as unallocated overhead.
- [o] Freight on materials bought from its usual supplier
  > Normal freight on materials is a cost of bringing them to the plant, so it is part of the cost of the materials and of the products made from them.

Inventory includes the costs normally incurred to bring goods to their present condition and location, such as the materials themselves and the usual freight to receive them. Under ASC 330, abnormal amounts of freight, handling costs, spoilage, and idle facility expense are charged to expense in the current period, and fixed overhead per unit is not increased because production is abnormally low. Rush freight after an error, materials ruined in an unusual breakdown, and depreciation on a plant idled by a strike are all abnormal costs.

</MultipleChoice>

---

## Comparing the Methods {/* #comparing-the-methods */}

The methods answer different questions, so a company does not pick just one of them. It makes three separate choices. The first is **how to accumulate costs**: by job (job order costing) or by department (process costing), or a hybrid such as operation costing for batches of similar products. The second is **how to assign overhead**: one plantwide rate, departmental rates, or activity-based rates. The third is **what to inventory**: all manufacturing costs (absorption costing, required for external reporting) or only the variable ones (variable costing, for internal use). An ice cream maker such as Polar Inc. might use process costing with activity-based overhead rates, report under absorption costing, and evaluate its plant managers on variable costing.

| Method | Question it answers | Best fit | Key calculation |
|---|---|---|---|
| Job order | What did each job cost? | Distinct jobs, contracts, engagements | Predetermined overhead rate; job cost sheet |
| Process | What did each unit in a department cost? | Continuous production of identical units | Equivalent units; cost per equivalent unit |
| Activity-based | How should overhead be assigned? | Diverse products; large overhead | Activity rate for each cost pool |
| Absorption | Which costs are inventoried? All manufacturing costs | External reports under GAAP | Fixed overhead per unit in inventory |
| Variable | Which costs are inventoried? Variable manufacturing costs only | Internal decisions, CVP | Contribution margin |

<MultipleChoice id="q-tadc5n">

Panda Industries issues financial statements under U.S. GAAP to its lenders. Internally, it wants plant performance reports in which income rises and falls with sales, not with how much the plants produce. Which inventory costing method should Panda use in its external financial statements and in its internal plant reports, respectively?

- Absorption costing; absorption costing
  > Absorption costing is right for the external statements, but its income rises when a plant builds inventory, which is what Panda wants its internal reports to avoid.
- Variable costing; absorption costing
  > This reverses the two. GAAP requires absorption costing for external reporting, and variable costing is the internal method whose income moves with sales.
- Variable costing; variable costing
  > Variable costing suits the internal reports, but it is not acceptable under GAAP, which requires fixed manufacturing overhead to be included in inventory.
- [o] Absorption costing; variable costing
  > GAAP requires absorption costing in external statements, and variable costing, which expenses fixed overhead as incurred, gives an income that moves only with sales.

What to inventory is a separate choice from how costs are accumulated and how overhead is assigned, and a company can make it differently for different purposes. External statements under GAAP must use absorption costing, which inventories fixed manufacturing overhead. Internal reports often use variable costing, whose income depends on sales rather than production, so a plant manager cannot raise reported income by overproducing.

</MultipleChoice>

### Operation Costing {/* #operation-costing */}

Some products are made in batches that differ in their materials but go through the same standard operations. A clothing maker cuts and sews every jacket the same way, but a wool jacket and a nylon one use very different cloth, and only some jackets are waterproofed. **Operation costing** is the hybrid built for this. Like job order costing, it traces direct materials to each batch, or work order, because materials differ from batch to batch. Like process costing, it accumulates conversion costs (direct labor and overhead) by operation, computes one conversion cost per unit for each operation, and charges that amount to every unit that passes through the operation. A batch's cost is its own materials plus the conversion cost of each operation it goes through.

Panda Industries makes jackets in batches. Its conversion cost per jacket is \$6 in Cutting, \$14 in Sewing, and \$5 in Waterproofing. A batch of 500 rain jackets uses \$15,000 of materials and goes through all three operations, so it costs \$15,000 + 500 × (\$6 + \$14 + \$5) = \$27,500, or \$55 a jacket. A batch of 500 fleece jackets uses \$10,000 of materials and skips Waterproofing, so it costs \$10,000 + 500 × (\$6 + \$14) = \$20,000, or \$40 a jacket.

Process costing would average the two batches at \$47.50 a jacket, hiding the differences in materials and operations. Job order costing would track the labor and overhead on each batch separately, more record keeping than identical operations need.

<MultipleChoice id="q-mkkgxr">

Moon Bear Outdoors makes tents in batches and uses operation costing. Its conversion costs per tent are \$8 in Cutting, \$20 in Sewing, and \$6 in Seam Sealing. In March, Year 2, Batch 41, 200 backpacking tents, used \$9,000 of materials and went through all three operations. Batch 42, 300 family tents, used \$12,000 of materials and went through Cutting and Sewing only. Moon Bear's selling costs are \$5 per tent sold. What is the cost of one tent in Batch 42?

- [o] \$68.00
  > Batch 42's own materials are \$12,000 ÷ 300 = \$40 a tent, and its two operations add \$8 + \$20 = \$28 of conversion cost.
- \$70.00
  > This averages the materials of both batches, \$21,000 ÷ 500 = \$42 a tent. Operation costing traces materials to each batch because they differ from batch to batch.
- \$72.40
  > This averages all the costs of both batches over all 500 tents, as process costing would. Operation costing keeps each batch's materials and operations separate.
- \$74.00
  > This also charges Seam Sealing's \$6 to Batch 42. A batch is charged only for the operations it goes through.

Under operation costing, Batch 42 carries its own materials, \$12,000, plus the conversion cost of the two operations it went through, 300 × (\$8 + \$20) = \$8,400. That is \$20,400, or \$68.00 a tent. Batch 41 costs \$9,000 + 200 × (\$8 + \$20 + \$6) = \$15,800, or \$79.00 a tent. Selling costs are period costs and are not part of the tents' cost.

</MultipleChoice>

---

## Summary of Key Formulas {/* #summary-of-key-formulas */}

| Formula | Equation |
|---|---|
| Predetermined overhead rate | Estimated total MOH ÷ Estimated total allocation base |
| Applied overhead | POHR × Actual quantity of the allocation base |
| Over- or underapplied overhead | Actual MOH - Applied MOH (positive is underapplied) |
| Cost of goods manufactured | Beginning WIP + DM + DL + Applied MOH - Ending WIP |
| Equivalent units, weighted average | Units completed + (Ending WIP units × % complete) |
| Equivalent units, FIFO | (Beginning WIP units × % to complete) + Units started and completed + (Ending WIP units × % complete) |
| Cost per equivalent unit, weighted average | (Beginning WIP cost + Current period cost) ÷ Weighted average equivalent units |
| Cost per equivalent unit, FIFO | Current period cost ÷ FIFO equivalent units |
| Activity rate | Activity cost pool ÷ Total driver volume |
| Absorption income - Variable income | Change in inventory units × Fixed MOH per unit |

---

## Practice Questions {/* #practice-questions */}

1. {/* #q-u7hmwy */} **Sun Bear Co.** applies overhead on machine hours. For the year it estimated \$900,000 of overhead and 60,000 machine hours. It actually used 58,000 machine hours and incurred \$880,000 of overhead. What is the predetermined overhead rate, how much overhead was applied, and was overhead over- or underapplied?

2. {/* #q-txac8a */} Continuing question 1, Sun Bear Co. considers the balance material. Of the year's applied overhead, 20% is in ending Work in Process, 30% in ending Finished Goods, and 50% in Cost of Goods Sold. Give the entry to dispose of the balance.

3. {/* #q-vzpku7 */} **Panda Industries'** Blending Department adds materials at the start of the process and conversion costs evenly. It began the month with 2,000 units that were 30% complete, started 10,000 units, and ended with 1,500 units that were 60% complete. Compute equivalent units for materials and conversion under the weighted average and FIFO methods.

4. {/* #q-zfp6ht */} Continuing question 3, the Blending Department added \$54,000 of conversion costs during the month. Under FIFO, what is the conversion cost per equivalent unit, and how much conversion cost is assigned to ending work in process?

5. {/* #q-wpuzeq */} Panda Industries' purchasing department costs \$48,000 a year and processes 400 purchase orders. Product X, a specialty product, accounts for 10% of direct labor hours but uses 50 purchase orders. How much purchasing cost does Product X receive under a direct labor hour allocation and under ABC, and what does the difference mean?

6. {/* #q-k9bgp9 */} **Cub Co.** produced 50,000 units and sold 46,000, with no beginning inventory. Fixed manufacturing overhead was \$300,000, and operating income under variable costing was \$180,000. What is operating income under absorption costing?

7. {/* #q-k9eyjz */} Next year Cub Co. sells more units than it produces, and fixed overhead per unit is unchanged. Which method reports higher income, and why?

8. {/* #q-aj2e7g */} Would each of these businesses use job order or process costing? (a) A regional CPA firm's audit engagements. (b) A soft drink bottler. (c) A shipyard building three ferries. (d) A paint manufacturer.

:::tip[Answers]

1. The rate is \$900,000 ÷ 60,000 = **\$15 per machine hour**. Applied overhead is 58,000 × \$15 = **\$870,000**. Actual overhead of \$880,000 exceeds it, so overhead was **underapplied by \$10,000**.

2. Debit Work in Process \$2,000 (20%), Finished Goods \$3,000 (30%), and Cost of Goods Sold \$5,000 (50%), and credit Manufacturing Overhead \$10,000. Underapplied overhead is a debit balance, so the entry adds cost to the three accounts that hold the undercosted units.

3. Units completed are 2,000 + 10,000 - 1,500 = 10,500. **Weighted average:** materials 10,500 + 1,500 = **12,000**; conversion 10,500 + (1,500 × 60%) = **11,400**. **FIFO:** materials **10,000** (only the units started this month received materials this month); conversion (2,000 × 70%) + 8,500 started and completed + 900 = **10,800**. The differences, 2,000 and 600, are the work already in beginning WIP.

4. \$54,000 ÷ 10,800 = **\$5.00 per equivalent unit**. Ending WIP holds 1,500 × 60% = 900 equivalent units of conversion, so it is assigned 900 × \$5.00 = **\$4,500** of conversion cost.

5. Under the labor hour allocation, Product X receives 10% × \$48,000 = **\$4,800**. Under ABC the rate is \$48,000 ÷ 400 = \$120 per purchase order, so it receives 50 × \$120 = **\$6,000**. The traditional allocation undercosts Product X by \$1,200, because a specialty product needs many small purchase orders relative to the labor it uses.

6. Fixed overhead is \$300,000 ÷ 50,000 = \$6 per unit, and inventory grew by 4,000 units, so absorption costing defers 4,000 × \$6 = \$24,000 in ending inventory. Absorption income is \$180,000 + \$24,000 = **\$204,000**.

7. **Variable costing.** When sales exceed production, inventory falls, and absorption costing releases fixed overhead deferred in the prior year's inventory into cost of goods sold. Variable costing expensed that overhead in the year it was incurred, so its income is higher in the year inventory declines.

8. (a) **Job order**: each engagement is distinct and its costs, mainly staff hours, are tracked by client. (b) **Process**: identical units in continuous production. (c) **Job order**: each ferry is a separate contract. (d) **Process**: paint is mixed in continuous batches of identical product.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-a8p56x">

Kodiak Corp. builds custom trailers and applies manufacturing overhead to jobs at \$25 per direct labor hour. Its records for Year 2 show:

| Item | Amount |
|---|---:|
| Direct materials used | \$300,000 |
| Direct labor (10,000 hours) | 200,000 |
| Actual manufacturing overhead | 262,000 |
| Work in process, January 1 | 40,000 |
| Work in process, December 31 | 55,000 |
| Finished goods, January 1 | 80,000 |
| Finished goods, December 31 | 65,000 |
| Selling and administrative expenses | 90,000 |

Kodiak closes over- or underapplied overhead to cost of goods sold. What amount should Kodiak report as cost of goods sold for Year 2?

- \$732,000
  > This subtracts the \$15,000 decrease in finished goods from cost of goods manufactured. Finished goods fell because more was sold than was finished, so the decrease adds to cost of goods sold.
- \$738,000
  > This treats the \$12,000 balance as overapplied and subtracts it. Actual overhead of \$262,000 exceeded the \$250,000 applied, so overhead was underapplied.
- \$750,000
  > This is cost of goods sold before the overhead adjustment. Jobs were charged \$12,000 less overhead than Kodiak incurred, and closing that balance adds it to cost of goods sold.
- [o] \$762,000
  > Cost of goods manufactured is \$735,000 with applied overhead of \$250,000, cost of goods sold before adjustment is \$750,000, and the \$12,000 of underapplied overhead raises it to \$762,000.

Applied overhead is 10,000 hours × \$25 = \$250,000. Cost of goods manufactured is \$40,000 + \$300,000 + \$200,000 + \$250,000 - \$55,000 = \$735,000, and cost of goods sold before adjustment is \$735,000 + \$80,000 - \$65,000 = \$750,000. Actual overhead of \$262,000 exceeds applied overhead by \$12,000, an underapplied balance that is closed to cost of goods sold: \$750,000 + \$12,000 = \$762,000. Selling and administrative expenses are period costs and never enter the inventory accounts.

</MultipleChoice>

<MultipleChoice id="q-2f6cbw">

Panda Industries applies manufacturing overhead with a predetermined rate per direct labor hour, set at the start of the year from its estimates of overhead and direct labor hours. Which of the following, by itself, would cause Panda's overhead to be overapplied at year-end?

- [o] Actual hours above the estimate, with overhead as estimated
  > Each extra hour applies another hour's worth of the rate, so applied overhead exceeds the estimate, while actual overhead equals it. Applied overhead above actual overhead is overapplied.
- Actual overhead above the estimate, with hours as estimated
  > With hours as estimated, applied overhead equals the estimate, so overhead spent above the estimate exceeds the amount applied. The balance is underapplied.
- Actual hours below the estimate, with overhead as estimated
  > Fewer hours apply less than the estimated overhead, while actual overhead equals the estimate, so the balance is underapplied.
- Actual overhead and actual hours both equal to the estimates
  > When both match the estimates, applied overhead equals actual overhead, and there is no balance to close.

Applied overhead is the predetermined rate times actual hours, so it rises and falls with hours, while actual overhead is whatever was spent. Overhead is overapplied when applied overhead exceeds actual overhead. If overhead comes in as estimated and hours exceed the estimate, applied overhead exceeds the estimate, which is also actual overhead, so the balance is overapplied. Overhead above the estimate, or hours below it, each make the balance underapplied.

</MultipleChoice>

<MultipleChoice id="q-qbrktj">

Grizzly Inc. builds custom cabinets in two production departments, Machining and Assembly, supported by two service departments, Maintenance and Personnel. It allocates service department costs with the direct method and then computes a rate for each production department. For Year 2, Maintenance's \$120,000 of cost is allocated on maintenance hours: 2,000 for Personnel, 4,000 for Machining, and 2,000 for Assembly. Personnel's \$50,000 is allocated on employees: 10 in Maintenance, 20 in Machining, and 30 in Assembly. Assembly's own estimated overhead is \$300,000, and it applies overhead on 20,000 estimated direct labor hours. Job 75 used 80 machine hours in Machining and 120 direct labor hours in Assembly. How much Assembly Department overhead should Grizzly apply to Job 75?

- \$1,800
  > This uses Assembly's own overhead alone, \$300,000 ÷ 20,000 = \$15 an hour. Service department costs are product costs too, and they reach jobs through the production departments' rates.
- \$2,040
  > This adds only Maintenance's \$40,000 to Assembly's overhead and leaves out Personnel. Assembly also receives 30 of the 50 production employees' share of Personnel's cost, \$30,000.
- \$2,130
  > This divides by each service department's total usage, including the other service department's, so Assembly gets 25% of Maintenance's cost and 50% of Personnel's. The direct method uses the production departments' usage alone.
- [o] \$2,220
  > Assembly receives \$40,000 from Maintenance (2,000 of 6,000 hours) and \$30,000 from Personnel (30 of 50 employees), so its rate is \$370,000 ÷ 20,000 = \$18.50, and 120 hours × \$18.50 = \$2,220.

Under the direct method, Maintenance's cost is allocated on the 6,000 hours worked for the production departments, so Assembly gets 2,000/6,000 × \$120,000 = \$40,000. Personnel's cost is allocated on the 50 production employees, so Assembly gets 30/50 × \$50,000 = \$30,000. Assembly's overhead is \$300,000 + \$40,000 + \$30,000 = \$370,000, or \$18.50 per direct labor hour, and Job 75 is charged 120 × \$18.50 = \$2,220 there. Its 80 machine hours are charged at Machining's own rate.

</MultipleChoice>

<MultipleChoice id="q-6guwdy">

Sun Bear Co.'s Pressing Department adds all materials at the start of the process and conversion costs evenly, and it uses the weighted average method. On April 1, Year 2, it had 2,000 units in process, 50% converted, carrying \$8,800 of materials cost and \$4,400 of conversion cost. In April it started 20,000 units and added \$101,200 of materials cost and \$166,600 of conversion cost. On April 30, 4,000 units were in process, 25% converted. What cost should the department transfer out for April?

- [o] \$252,000
  > The 18,000 units completed cost \$14.00 each: \$5.00 of materials (\$110,000 ÷ 22,000) and \$9.00 of conversion (\$171,000 ÷ 19,000).
- \$265,200
  > This adds the \$13,200 of beginning inventory cost to the units transferred out a second time. Weighted average already includes it in the cost per equivalent unit.
- \$280,000
  > This costs the 20,000 units started instead of the 18,000 completed. Of the units started, 4,000 are still in process.
- \$281,000
  > This transfers out all the costs to account for and leaves nothing in ending work in process, which holds \$29,000.

The department completed 2,000 + 20,000 - 4,000 = 18,000 units. Weighted average equivalent units are 18,000 + 4,000 = 22,000 for materials and 18,000 + (4,000 × 25%) = 19,000 for conversion. The costs per equivalent unit are (\$8,800 + \$101,200) ÷ 22,000 = \$5.00 and (\$4,400 + \$166,600) ÷ 19,000 = \$9.00. Units transferred out cost 18,000 × \$14.00 = \$252,000, and ending work in process holds (4,000 × \$5.00) + (1,000 × \$9.00) = \$29,000, which accounts for all \$281,000.

</MultipleChoice>

<MultipleChoice id="q-peba2q">

Grizzly Industries' Plating Department adds conversion costs evenly. On June 1, Year 2, it had 10,000 units in process that were 30% complete as to conversion, and on June 30 it had 8,000 units in process that were 60% complete. Its equivalent units of conversion for June under the weighted average method were 52,000. How many equivalent units of conversion did the department produce in June under the FIFO method?

- [o] 49,000
  > FIFO equivalent units are the weighted average count less the work already in beginning inventory when June began, 10,000 × 30% = 3,000.
- 52,000
  > This is the weighted average count, which includes the 3,000 equivalent units of work done on beginning inventory in May. FIFO counts only June's work.
- 55,000
  > This adds the 3,000 equivalent units done in May instead of subtracting them. They are in the weighted average count, but they are not June's work.
- 59,000
  > This adds the 7,000 equivalent units needed to finish the beginning units. The weighted average count already includes that work, as part of the units completed.

Weighted average counts all the work in the units completed and in ending work in process, including the 10,000 × 30% = 3,000 equivalent units done on beginning inventory in May. FIFO counts only June's work, so it is 52,000 - 3,000 = 49,000. As a check, the department completed 52,000 - (8,000 × 60%) = 47,200 units, and FIFO's count is 7,000 to finish the beginning units, plus 37,200 started and completed, plus 4,800 in ending work in process, or 49,000. Ending work in process enters both counts the same way.

</MultipleChoice>

<MultipleChoice id="q-dwx8tu">

Cub Co.'s Tinting Department uses the weighted average method, adds conversion costs evenly, and inspects units at the end of the process. In May, Year 2, 9,000 units passed inspection and 500 were spoiled. Normal spoilage is 4% of the good units. On May 31, 1,000 units were in process, 40% complete as to conversion. How many equivalent units of conversion did the department have for May?

- 9,400
  > This leaves out the 500 spoiled units. They received all of their conversion before they failed inspection, so they count in equivalent units.
- 9,500
  > This leaves out ending work in process. The 1,000 units in process are 40% converted, which is 400 equivalent units.
- 9,600
  > This counts the spoiled units at 40%, the completion of ending work in process. Inspection is at the end of the process, so the spoiled units were complete.
- [o] 9,900
  > The 9,000 good units and the 500 spoiled units are complete, and ending work in process holds 1,000 × 40% = 400 equivalent units.

Spoiled units count in equivalent units for the work done on them up to the inspection point. With inspection at the end, they are complete: 9,000 + 500 + 400 = 9,900. The split between normal spoilage (4% × 9,000 = 360 units) and abnormal spoilage (140 units) decides where the spoiled units' cost goes, to the good units or to a loss, not how many equivalent units there are.

</MultipleChoice>

<MultipleChoice id="q-cmarfn">

Grizzly Industries uses activity-based costing. Its rates are \$600 per setup and \$150 per inspection, both batch-level activities, and \$20 per machine hour. Each unit of Product Q needs 0.25 machine hours. Grizzly makes 12,000 units of Product Q a year in batches of 300, with one setup and one inspection per batch, and it plans to make the same 12,000 units in batches of 1,200. Assuming batch-level costs change with the number of batches, by what amount, if any, would the overhead assigned to Product Q decrease?

- \$0
  > This treats all the overhead as driven by volume. The units and machine hours stay the same, but batch-level costs fall with the number of batches.
- \$18,000
  > This counts only the setups saved (30 × \$600). Each batch also needs an inspection, another \$150 of batch-level cost.
- [o] \$22,500
  > The number of batches falls from 40 to 10, and each batch saved removes \$600 of setup cost and \$150 of inspection cost: 30 × \$750.
- \$30,000
  > This removes the batch-level cost of all 40 batches. The 10 larger batches still need a setup and an inspection each.

Batch-level costs depend on the number of batches, not the number of units. Product Q now takes 12,000 ÷ 300 = 40 batches, and in batches of 1,200 it would take 10. The 30 batches saved each remove \$600 + \$150 = \$750, a decrease of \$22,500. Machining cost is unit-level: 12,000 × 0.25 × \$20 = \$60,000 either way.

</MultipleChoice>

<MultipleChoice id="q-kgsjwr">

Bear Co. builds custom furniture. It has replaced its plantwide rate of \$15 per direct labor hour with activity-based rates: \$250 per setup, \$80 per design engineering hour, and \$30 per machine hour. Job 512, an order for 20 dining tables, used \$6,000 of direct materials and 200 direct labor hours at \$20 an hour. It needed 3 setups, 10 design engineering hours, and 40 machine hours. What is the cost of one table in Job 512?

- [o] \$637.50
  > Overhead is (3 × \$250) + (10 × \$80) + (40 × \$30) = \$2,750, and with \$6,000 of materials and \$4,000 of labor the job costs \$12,750, or \$637.50 a table.
- \$650.00
  > This applies the old plantwide rate, 200 hours × \$15 = \$3,000. Bear Co. now applies overhead with activity rates.
- \$850.00
  > This charges a setup for each of the 20 tables, as if setups were a unit-level activity. A setup is done once per batch, and Job 512 needed 3.
- \$877.50
  > This applies the \$30 machine hour rate to the job's 200 direct labor hours. Each activity rate is applied to its own driver, and the job ran 40 machine hours.

The job cost sheet collects the actual direct costs and the overhead applied at each activity rate. Direct materials are \$6,000 and direct labor is 200 × \$20 = \$4,000. Overhead is \$750 for setups, \$800 for design engineering, and \$1,200 for machining, or \$2,750. The job costs \$12,750, or \$12,750 ÷ 20 = \$637.50 a table. The old plantwide rate would have charged \$3,000 of overhead, because Job 512 uses a lot of labor but few setups and little machine time.

</MultipleChoice>

<MultipleChoice id="q-g8dcj9">

Panda Industries began Year 2 with no inventory. It produced 40,000 units and sold 32,000 at \$45 each. Variable manufacturing cost was \$18 a unit, fixed manufacturing overhead was \$240,000, variable selling and administrative cost was \$3 per unit sold, and fixed selling and administrative cost was \$90,000. What amounts should Panda report as contribution margin under variable costing and as gross margin under absorption costing, respectively?

- \$768,000; \$576,000
  > This gross margin also deducts the \$3 variable selling cost in cost of goods sold. Selling costs are period costs, deducted after gross margin.
- [o] \$768,000; \$672,000
  > Contribution margin deducts all variable costs, \$21 a unit, from the \$45 price. Gross margin deducts the absorption cost of \$24 a unit, \$18 plus \$6 of fixed overhead.
- \$768,000; \$864,000
  > This gross margin deducts only variable manufacturing cost, as the variable costing format does. Absorption cost of goods sold also carries \$6 a unit of fixed overhead.
- \$864,000; \$672,000
  > This contribution margin leaves out the \$3 variable selling cost. Contribution margin deducts every variable cost, whether manufacturing or selling.

Sales are 32,000 × \$45 = \$1,440,000. Contribution margin deducts all variable costs: 32,000 × (\$18 + \$3) = \$672,000, leaving \$768,000. Under absorption costing, fixed overhead is \$240,000 ÷ 40,000 = \$6 a unit, so a unit costs \$24, cost of goods sold is 32,000 × \$24 = \$768,000, and gross margin is \$672,000. Fixed selling and administrative cost is deducted after both margins.

</MultipleChoice>

<MultipleChoice id="q-chpy86">

Grizzly Industries' plant has a normal capacity of 20,000 units a year, and its fixed manufacturing overhead is \$400,000 a year. It had no inventory at the start of Year 2. A strike cut Year 2 production to 16,000 units, an abnormally low level, and Grizzly sold 13,000 units. Its Year 2 operating income under variable costing was \$300,000. What was Grizzly's Year 2 operating income under absorption costing, as U.S. GAAP applies it?

- \$240,000
  > This subtracts the \$60,000 deferred in ending inventory. Inventory grew, so absorption costing expenses less fixed overhead than variable costing, and its income is higher.
- \$280,000
  > This also deducts the \$80,000 of unallocated overhead. Variable costing income already reflects all \$400,000 of fixed overhead, so only the amount deferred in inventory separates the two incomes.
- [o] \$360,000
  > The 3,000 units in ending inventory carry \$20 each of fixed overhead at the normal-capacity rate, so absorption costing defers \$60,000 that variable costing expenses.
- \$375,000
  > This spreads the fixed overhead over the 16,000 units actually produced, \$25 each, and defers \$75,000. When production is abnormally low, the rate stays at the normal-capacity rate of \$20.

The rate per unit is based on normal capacity: \$400,000 ÷ 20,000 = \$20. Production absorbs 16,000 × \$20 = \$320,000, and the other \$80,000 is unallocated overhead, expensed in Year 2. The 13,000 units sold carry \$260,000 into cost of goods sold, and the 3,000 units in ending inventory carry \$60,000. Absorption costing expenses \$260,000 + \$80,000 = \$340,000 of fixed overhead against variable costing's \$400,000, so its income is \$60,000 higher: \$360,000.

</MultipleChoice>

<MultipleChoice id="q-e4khsv">

Polar Inc. prepares its internal reports under variable costing. In September, Year 2, its Freezing Department added direct labor of \$70,000, variable overhead of \$30,000, and fixed overhead of \$50,000, and its equivalent units of conversion under the FIFO method were 20,000. Transferred-in cost, measured under variable costing, was \$15.00 per equivalent unit. On September 30, Freezing had 4,000 gallons in process, 50% complete as to conversion. What amount should Polar's internal reports show for Freezing's September 30 work in process?

- \$67,000
  > This costs conversion at direct labor alone, \$3.50 per equivalent unit. Variable overhead is a product cost under variable costing too.
- [o] \$70,000
  > Each of the 4,000 gallons holds \$15.00 of transferred-in cost, \$60,000, and the 2,000 equivalent units of conversion cost \$5.00 each, \$10,000.
- \$75,000
  > This includes fixed overhead in conversion cost, \$7.50 per equivalent unit, as absorption costing does. Variable costing expenses fixed overhead as it is incurred.
- \$80,000
  > This counts the 4,000 gallons as fully converted. They are 50% complete, so they hold 2,000 equivalent units of conversion.

Under variable costing, conversion cost includes only the variable costs: (\$70,000 + \$30,000) ÷ 20,000 = \$5.00 per equivalent unit. Transferred-in cost is treated like a material added at the start, so each gallon in process has all of it: 4,000 × \$15.00 = \$60,000. Conversion is 4,000 × 50% = 2,000 equivalent units at \$5.00, or \$10,000. Ending work in process is \$70,000. Under absorption costing, conversion would cost \$7.50 per equivalent unit, and ending work in process would be \$75,000.

</MultipleChoice>
