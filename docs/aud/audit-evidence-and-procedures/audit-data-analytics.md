---
uid: aud-audit-data-analytics
---

# Audit Data Analytics

For most of auditing's history, the auditor looked at a sample because looking at everything was impossible. **Audit data analytics (ADAs)** change that: with the right data and software, the auditor can analyze every transaction in a population, find the handful that look wrong, and focus the work there. This chapter covers what ADAs are and the process for performing them, the data skills the blueprint tests (how relational databases are structured, measurement scales, requesting and transforming data), the four categories of analytics, how ADAs are used at each stage of the audit, and how to read and act on the results. The reliability of the underlying data is covered in [Reliability of Data and Information](./reliability-of-data-and-information.md).

---

## What Audit Data Analytics Are {/* #what-audit-data-analytics-are */}

Audit data analytics are techniques for discovering and analyzing **patterns, anomalies, and other useful information** in the data underlying an audit, often across **entire populations**, through analysis, modeling, and visualization. They can be used in risk assessment, tests of controls, substantive procedures, and the overall conclusion.

**Example:** The audit team at Bear Co. compares every sales transaction recorded during the year with the shipping records. The analysis flags 47 sales totaling \$218,000 that were recorded with no shipment within 15 days. Instead of hoping a random sample of invoices would hit a cutoff problem, the team now knows exactly which transactions to examine.

The main benefits are broader coverage (100% of transactions instead of a sample), better targeting of audit effort toward the riskiest items, and patterns that manual review would miss. ADAs do not replace judgment: the auditor still decides what to analyze, whether the data can be trusted, and what the results mean.

---

## The ADA Process {/* #the-ada-process */}

The AICPA's guidance describes five steps:

| Step | Activity | Key Questions |
|---|---|---|
| **1. Plan the ADA** | Define the objective, the population, the technique, and what will count as a notable item | What risk or assertion does the analysis address? What data are needed? |
| **2. Access and prepare the data** | Request or extract the data and transform it into a usable form | Where do the data come from? What format are they in? |
| **3. Consider relevance and reliability** | Validate the data before relying on them | Are the data complete and accurate? Could they have been altered? |
| **4. Perform the ADA** | Run the analysis | Is the technique appropriate for the objective? |
| **5. Evaluate the results and conclude** | Investigate notable items and decide whether the objective was met | Is the evidence sufficient and appropriate? Are more procedures needed? |

The planning step is where many analytics go wrong. An analysis without a clear objective produces a list of oddities, not audit evidence.

---

## Working With Data {/* #working-with-data */}

### Relational Databases {/* #relational-databases */}

Most accounting data lives in **relational databases**, which organize data into related tables.

- A **table** holds data about one kind of thing, such as customers, invoices, or products.
- Each row is a **record** (one customer, one invoice).
- Each column is a **field**, also called an **attribute** (customer name, invoice date, amount).
- A **primary key** is a field that uniquely identifies each record in a table, such as the invoice number.
- A **foreign key** is a field in one table that refers to the primary key of another, which is how tables are linked. The customer number on each invoice is a foreign key pointing to the customer table.

**Normalization** is the process of organizing tables so that each fact is stored only once. In a normalized design, a customer's address is kept in the customer table, not repeated on every invoice. That reduces redundancy and prevents inconsistencies, such as one invoice showing an old address and another the new one. For the auditor, the practical consequence is that answering most questions requires **joining** tables through their keys.

**Example:** Grizzly Inc.'s sales orders, shipments, and invoices sit in three tables linked by the order number. The auditor writes a query that joins the shipping table to the invoice table and lists shipments with no matching invoice. Each one is a possible unbilled, unrecorded sale, so the query tests the **completeness** of revenue.

The ISC chapter [Relational Databases](../../isc/data-management/relational-databases.md) covers keys, integrity rules, and normalization in more depth, with an example of examining a database's structure.

<MultipleChoice>

Bear Co.'s invoices table and shipments table are linked by order number, a foreign key in the invoices table. The shipments table holds every shipment from the start of Year 2 through February, Year 3. The auditor writes a query that lists each invoice recorded as Year 2 revenue whose order number has no matching record in the shipments table. Which assertion about Year 2 revenue does this query most directly test?

- Completeness
  > Completeness is tested in the other direction: listing shipments with no matching invoice, which points to sales that were never billed or recorded.
- Cutoff
  > Cutoff concerns sales recorded in the wrong period. It would be tested by comparing the invoice dates of matched records with their shipment dates, such as December invoices shipped in January.
- [o] Occurrence
  > An invoice with no shipment at all, even two months after year-end, may record a sale that never happened. Starting from recorded invoices and looking for support tests occurrence.
- Classification
  > Classification asks whether transactions were recorded in the proper accounts. Matching invoices to shipments says nothing about the accounts used.

A query that joins two tables and lists the records in one table with no match in the other works like a test of direction. Starting from recorded invoices and looking for the shipments that support them is the database version of vouching, so it tests occurrence. Starting from shipments and looking for invoices is tracing, which tests completeness, as in the Grizzly Inc. example above. Because the shipments table runs two months past year-end, an unmatched Year 2 invoice is not merely a late shipment; it has no shipment at all.

</MultipleChoice>

### Measurement Scales {/* #measurement-scales */}

The type of data determines which analyses make sense:

| Scale | Characteristics | Audit Examples | Meaningful Operations |
|---|---|---|---|
| **Nominal** | Labels or categories with no order | Vendor ID, state, general ledger account type | Counting, grouping |
| **Ordinal** | Categories with a meaningful order but unequal gaps | Credit ratings, risk ratings (high, medium, low) | Ranking, medians |
| **Interval** | Ordered, equal gaps, no true zero | Calendar dates, temperature in degrees Fahrenheit | Differences (days between dates) |
| **Ratio** | Ordered, equal gaps, and a true zero | Dollar amounts, quantities, days outstanding | All arithmetic, including ratios |

Data are also **discrete** or **continuous**. Discrete data take countable values, such as the number of invoices or employees. Continuous data can take any value in a range, such as weight or elapsed time. Averaging a nominal field such as vendor ID produces a number with no meaning, so matching the analysis to the scale matters.

<MultipleChoice>

The auditor of Polar Inc. imports Polar's customer master file into an analytics tool. Which of the following fields is measured on an ordinal scale?

- Customer account number assigned by the ERP system
  > An account number is a label. Its digits identify the customer but have no order or size that means anything, so it is nominal.
- [o] Credit risk tier (low, medium, high)
  > The tiers have a meaningful order, but the gaps between them are not equal or measurable, which is what defines an ordinal scale.
- Date the customer's account was opened
  > Dates are ordered with equal gaps, so the days between two dates are meaningful, but there is no true zero. That makes them interval data.
- Balance owed in dollars at year-end
  > Dollar amounts have equal gaps and a true zero, so ratios such as one balance being twice another are meaningful. That is a ratio scale.

Nominal data are labels (account numbers), ordinal data are ordered categories (risk tiers, credit ratings), interval data have equal gaps but no true zero (calendar dates), and ratio data have a true zero (dollar amounts, quantities). The scale limits the analysis: the auditor can rank customers by risk tier or find the median tier, but averaging the tiers or the account numbers produces a meaningless number.

</MultipleChoice>

### Requesting Data {/* #requesting-data */}

A good **data extraction request** is specific. It identifies the source system and tables, the fields (attributes) needed and their data types, the period covered, the file format, and the control totals (record counts and dollar totals) that should accompany the file so the auditor can check that the extraction is complete. A data dictionary describing each field helps the auditor interpret the data correctly.

<MultipleChoice>

The auditor of Polar Inc. sends Polar's IT department a request for the year's sales transactions from its ERP system. The request names the source tables and fields, covers January 1 through December 31, Year 2, asks for a delimited text file, and includes a data dictionary template for Polar to fill in. Which additional item in the request would best let the auditor confirm that the file received contains every transaction?

- The data type and maximum length of each field in the file
  > Data types help the auditor load and interpret the data correctly, but they say nothing about whether records are missing.
- The name of the Polar employee who runs the extraction
  > Knowing who ran the extraction may matter for authenticity, but it does not show whether the file includes every transaction.
- A list of the Polar users who can post sales transactions
  > A list of users with posting access relates to controls over the ERP system, not to whether this extraction captured the full population.
- [o] Record counts and dollar totals from the ERP system
  > Control totals let the auditor compare the number of records and the dollar total in the file with what the system holds, revealing records dropped or added in the extraction.

A specific data request identifies the source system and tables, the fields and their data types, the period, the file format, and the control totals that should accompany the file. The control totals (record counts and dollar totals) are what let the auditor check that the extraction is complete. After transforming the data, the auditor confirms that the prepared file still reconciles to those totals, because cleaning can silently drop records. Agreement with the source system shows that the file is complete relative to the system, though not that the system itself captured every sale.

</MultipleChoice>

### Transforming Data {/* #transforming-data */}

Raw data rarely arrive ready to analyze. Auditors often describe preparation as **ETL: extract, transform, load**.

| Stage | Key Activities | Risk If Done Poorly |
|---|---|---|
| **Extract** | Pull data from the source system by query, download, or interface | Missing records or periods |
| **Transform** | Clean and scrub the data: remove duplicates, standardize dates, currencies, and names, handle blank fields, convert data types, join tables | Analysis distorted by data quality problems or by errors introduced during cleaning |
| **Load** | Import the prepared data into the analysis tool | Truncated or corrupted records during import |

Every transformation should be documented, and the auditor should confirm that the prepared data still reconcile to the source totals. Cleaning that silently drops records is a common way for an analysis to go wrong.

### Structured and Unstructured Data {/* #structured-and-unstructured-data */}

Most ADAs use **structured data**, which fits predefined rows and fields: general ledger detail, payroll registers, inventory files. **Unstructured data**, such as emails, contracts, and scanned documents, has no predefined format and must be processed before it can be analyzed, which raises extra questions about completeness and extraction accuracy. AI tools that read contracts or summarize documents are one way auditors now work with unstructured data; their output still has to be checked against the source documents (see the AI-generated lease schedule example in [Reliability of Data and Information](./reliability-of-data-and-information.md#applying-the-four-attributes-to-an-ai-generated-schedule)).

---

## Four Categories of Analytics {/* #four-categories-of-analytics */}

| Category | Question It Answers | Audit Example |
|---|---|---|
| **Descriptive** | What happened? | Summarizing all of Polar Inc.'s journal entries by user, date, and amount |
| **Diagnostic** | Why did it happen? | Drilling into Bear Co.'s 40% third-quarter jump in warranty expense by product line and return data |
| **Predictive** | What is likely to happen? | Modeling expected bad debts for Cub Entertainment from historical collections and the current aging |
| **Prescriptive** | What should we do about it? | Using risk scores by customer segment to decide where Kodiak Partners' revenue testing should concentrate |

Most audit analytics in use today are descriptive or diagnostic. Be ready to classify a described procedure into the right category.

<MultipleChoice>

Grizzly Inc.'s gross margin fell from 38% to 32% this year. To find out why, the audit team breaks the decline down by product line, region, and month, and finds that it came almost entirely from one region, where a large customer began receiving volume rebates. Which category of data analytics did the team use?

- [o] Diagnostic
  > Drilling into the decline by product line, region, and month to find its cause answers "Why did it happen?", the question diagnostic analytics address.
- Descriptive
  > Descriptive analytics summarize what happened, such as reporting the drop from 38% to 32%. The team went further and found the cause.
- Predictive
  > Predictive analytics estimate what is likely to happen, such as forecasting next year's margin. The team analyzed a change that had already occurred.
- Prescriptive
  > Prescriptive analytics recommend what to do, such as where to concentrate testing. The team's work identified a cause, not a course of action.

Descriptive analytics answer what happened, diagnostic analytics why it happened, predictive analytics what is likely to happen, and prescriptive analytics what to do about it. Here the team started from a known change and drilled into the data to explain it. The finding then shapes the audit: the team would test how the rebates were recorded and whether the liability for rebates owed at year-end is complete.

</MultipleChoice>

---

## Using ADAs Throughout the Audit {/* #using-adas-throughout-the-audit */}

### Risk Assessment {/* #risk-assessment */}

ADAs help identify where misstatements are most likely: unusual growth by product line or customer, journal entries posted at odd hours, by unusual users, or in round amounts, and digit patterns that depart from what **Benford's Law** predicts.

**Example:** Planning the audit of Grizzly Inc., the team runs a Benford's Law analysis on all vendor payments over \$1,000. Payments beginning with the digit 8 occur far more often than expected. Investigation finds a procurement clerk who set up a fictitious vendor and billed between \$8,000 and \$8,999 each time, staying just under the \$10,000 level that requires a manager's approval.

### Tests of Controls {/* #tests-of-controls */}

ADAs can test a control across the whole population instead of a sample: checking every purchase for a three-way match, confirming that every disbursement over the approval limit at Sloth Security carries the required authorization, or analyzing user access logs for conflicts in segregation of duties.

### Tests of Details {/* #tests-of-details */}

ADAs can provide direct evidence about assertions: matching the full revenue population to shipping records (occurrence and cutoff), comparing the inventory master file to the general ledger, or recalculating depreciation for every asset Bear Co. owns. When an analysis covers the whole population and the data are reliable, the auditor may not need a separate sample for that assertion. Under PCAOB amendments effective for fiscal years beginning on or after December 15, 2025, the auditor must investigate the items such an analysis flags, consider whether the items not flagged could still be materially misstated, and, if one analysis serves several purposes, achieve the objective of each (see [Substantive Procedures](./substantive-procedures.md)).

### Analytical Procedures and the Overall Conclusion {/* #analytical-procedures-and-the-overall-conclusion */}

ADAs sharpen analytical procedures: a regression of Polar Inc.'s monthly revenue on headcount, contract volume, and season gives a much more precise expectation than a simple trend. At the end of the audit, visualizing key ratios by quarter helps the auditor judge whether the statements as a whole fit what was learned during the audit.

---

## Reading and Acting on the Results {/* #reading-and-acting-on-the-results */}

### Visualizations {/* #visualizations */}

| Visualization | Best Used For | Audit Example |
|---|---|---|
| **Bar or column chart** | Comparing categories | Revenue by product line at Bear Co. across periods |
| **Line chart** | Trends over time | Monthly sales at Grizzly Inc., to spot departures from seasonality |
| **Scatter plot** | Relationships and outliers | Invoice amount against days to payment at Polar Inc. |
| **Heat map** | Concentrations of activity | Journal entry volume by user and hour at Sloth Security |
| **Histogram** | Frequency distributions | Vendor payment amounts at Bear Co., including leading-digit patterns |

A scatter plot is the natural choice for spotting outliers, and a line chart for trends over time.

<MultipleChoice>

The auditor of Grizzly Inc. wants to find customer invoices that took unusually long to collect for their size, because slow payment of an otherwise ordinary invoice may point to a dispute or a fictitious sale. The data include each invoice's amount, customer, invoice date, and number of days until payment. Which visualization best suits this objective?

- [o] A scatter plot of amount against days to pay
  > Plotting each invoice by its amount and its days to payment shows the relationship between the two, so invoices that fall far from the pattern stand out.
- A line chart of total collections by month
  > A line chart shows trends over time, such as seasonal collections, but it hides individual invoices and their size.
- A bar chart of total receivables by customer
  > A bar chart compares categories, such as customers, but totals hide the relationship between an invoice's size and how long it took to collect.
- A histogram of days to payment for every invoice
  > A histogram shows how one variable is distributed. It can show that some invoices were slow, but not whether an invoice was slow for its size.

Match the chart to the question. Bar charts compare categories, line charts show trends over time, histograms show the distribution of one variable, heat maps show concentrations of activity, and scatter plots show the relationship between two variables and the outliers from it. Here the objective is an outlier from a relationship (collection time for a given invoice size), so a scatter plot of amount against days to pay is the right tool. The auditor then investigates the outliers, for example by reading correspondence with those customers.

</MultipleChoice>

### Interpretation Techniques {/* #interpretation-techniques */}

**Regression analysis** models the relationship between the amount being audited and one or more drivers, then compares the model's prediction with the recorded amount.

**Example:** The auditor models Cub Entertainment's monthly revenue using active subscribers, average ticket price, and a seasonal index. The model predicts December revenue of \$4.2 million; recorded revenue is \$5.1 million. The \$900,000 difference exceeds the auditor's threshold. Investigation shows that management recorded \$850,000 of gift card sales as revenue instead of deferring them as a contract liability.

**Variance analysis** compares recorded amounts with budgets, prior periods, or benchmarks, such as identifying Kodiak Partners' departments that overspent budget by more than 10% and corroborating management's explanations. **Trend analysis** looks for unusual changes over time, such as a buildup of Bear Co.'s inventory over three years or a falling allowance-to-receivables ratio.

### Evaluating Exceptions {/* #evaluating-exceptions */}

When an ADA flags items, the auditor:

1. **Investigates the cause**: a misstatement, an unusual but legitimate transaction, or a data problem
2. **Measures the amount** and compares it with tolerable misstatement
3. **Identifies the assertions** affected
4. **Considers the population**: whether a systematic error implies a larger misstatement
5. **Decides whether more procedures are needed** or the ADA provides sufficient evidence

:::warning

An ADA that finds **no exceptions** does not prove the assertion is free of misstatement. The auditor must consider whether the analysis was designed well, whether the data were reliable, and whether the technique could have detected the misstatements that might exist.

:::

---

## Putting It Together: Auditing Revenue at Grizzly Inc. {/* #putting-it-together-auditing-revenue-at-grizzly-inc */}

Grizzly Inc., a midsize manufacturer, reports revenue of \$48 million.

- **Planning (descriptive):** The auditor imports all 32,000 sales transactions and summarizes them by month, customer, and product line. December revenue is 35% above the monthly average, and one customer accounts for 22% of annual revenue.
- **Risk assessment (diagnostic):** Drilling into December shows that 60% of the increase comes from five large orders in the last week of the year, a **cutoff** risk. The customer concentration raises a **valuation** (collectibility) risk.
- **Testing (full-population matching):** The auditor matches all 32,000 sales to shipping records. It finds 112 sales totaling \$1.3 million that were recorded in December but not shipped until January. The five large orders did ship before year-end.
- **Evaluation:** The \$1.3 million cutoff error exceeds tolerable misstatement of \$500,000. The auditor proposes moving the revenue to January, and management records the correction. Because the errors cluster at year-end, the auditor also considers whether they were intentional and evaluates the weakness in cutoff controls as a possible deficiency.
- **Documentation:** The workpapers record the objective, the data source and the reliability testing, the technique, the results, and the conclusion, linked to the **occurrence** and **cutoff** assertions for revenue.

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| **ADA process** | Plan; access and prepare data; consider relevance and reliability; perform; evaluate and conclude |
| **Relational databases** | Tables of records and fields linked by primary and foreign keys; normalization stores each fact once |
| **Measurement scales** | Nominal, ordinal, interval, ratio; discrete or continuous |
| **Data preparation** | Specific extraction requests with control totals; documented cleaning that still reconciles to the source |
| **Four categories** | Descriptive, diagnostic, predictive, prescriptive |
| **Uses** | Risk assessment, tests of controls, tests of details, analytical procedures, overall conclusion |
| **Zero exceptions** | Not proof of no misstatement; consider design, data reliability, and sensitivity |
