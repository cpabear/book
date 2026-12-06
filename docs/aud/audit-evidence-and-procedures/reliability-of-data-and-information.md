---
uid: aud-reliability-of-data-and-information
---

# Reliability of Data and Information

Most audit evidence today begins life as data in a client's system: an aging report, a payroll register, a query result, a reconciliation produced by automation software. An elegant regression model or a full-population match still leads to the wrong conclusion if the data underneath it is incomplete, inaccurate, or manipulated. So before relying on data or information, the auditor performs procedures to validate it. This chapter covers the four attributes of reliable data, how the source affects reliability, the specific validation procedures the blueprint names (agreeing information to original sources and validating query criteria), the role of IT general controls, and information generated using technologies such as artificial intelligence.

The 2027 blueprint task reads: perform procedures to validate the reliability (completeness, accuracy, authenticity, and susceptibility to management bias) of data and information from internal and external sources, with examples that include "analyses, schedules or reconciliations generated using various technologies including artificial intelligence." The 2026 task already included artificial intelligence, so only the wording of the example changed.

---

## Attributes of Reliable Data {/* #attributes-of-reliable-data */}

| Attribute | Meaning | What the Auditor Asks |
|---|---|---|
| **Completeness** | The data includes all transactions or items for the relevant period or population | Are records missing? Does the date range cover the whole period? Are there sequence gaps? |
| **Accuracy** | Amounts, dates, descriptions, and classifications match the underlying events | Do totals agree to the source system? Do sample items agree to original documents? |
| **Authenticity** | The data is what it claims to be and has not been fabricated or altered | Can the data be traced to its origin? Are there audit trails and access controls? |
| **Susceptibility to management bias** | The degree to which management could influence the data, intentionally or not | Who selected or filtered the data? Could records have been adjusted or excluded? |

Management bias is often the hardest attribute to evaluate because it can be subtle. Suppose management gives the auditor an extract of "active" customer accounts. The auditor cannot assume the filter did not also drop accounts with disputed balances. The question to ask is whether management had both the **opportunity and the incentive** to shape the data.

<MultipleChoice>

To test the warranty liability of Kodiak Corp., the auditor asks for a list of open warranty claims. Kodiak's controller provides a list of "significant" claims, choosing which claims to include based on her own judgment. The controller's bonus depends on Kodiak meeting an earnings target. Which procedure best addresses the reliability concern this list raises?

- [o] Extract all open claims from the system and apply the auditor's own criteria
  > The concern is management bias: the controller had the opportunity (she chose the claims) and an incentive (the bonus). Taking the full population from the system and selecting with the auditor's own criteria removes her influence.
- Agree each claim on the controller's list to the customer's claim form
  > This tests the accuracy and authenticity of the claims on the list, but it cannot reveal claims she left off.
- Recompute the total of the list and agree it to the warranty liability
  > Recomputing the list tests its arithmetic. The list is a subset the controller chose, so its total says nothing about the claims she excluded.
- Obtain the controller's written representation that no significant claims were omitted
  > A representation from the person whose judgment is in question is weak evidence and cannot replace testing the full population.

The four attributes of reliable data are completeness, accuracy, authenticity, and susceptibility to management bias. A list whose contents a person with an incentive selected by judgment raises bias, and the omissions it could hide raise completeness. Testing the items on the list cannot address either problem. The auditor obtains the full population of open claims directly from the claims system (validating that extract in turn) and applies its own selection criteria.

</MultipleChoice>

---

## Internal vs. External Sources {/* #internal-vs-external-sources */}

The source of data strongly affects how much testing it needs.

| Factor | Internal Source | External Source |
|---|---|---|
| **Examples** | General ledger extracts, subledger reports, ERP transaction files, management-prepared schedules | Bank statements, confirmations, government databases, market price feeds, credit agency reports |
| **Independence from management** | Low: management controls the systems that produce it | High: produced by parties independent of the entity |
| **General reliability** | Lower, unless supported by effective controls | Higher, because of that independence |
| **Typical auditor procedures** | Test IT general controls, reconcile to control totals, agree samples to source documents | Consider the source's reputation, check for interception or alteration, obtain it directly where possible |

**Example:** To evaluate Bear Co.'s allowance for doubtful accounts, the auditor needs the receivables aging report. Management exports it from the ERP system. The auditor reconciles its total to the general ledger, agrees a sample of invoices to sales orders and shipping documents (including the aging buckets), and relies on tested IT general controls over the billing module. A credit report on Bear Co.'s largest customer, obtained by the auditor directly from a credit agency, needs much less testing because management did not produce it.

External information that **reaches the auditor through the company** is a middle case. A price file or bank data that the company downloads and hands over could have been altered along the way. PCAOB amendments to AS 1105, effective for fiscal years beginning on or after December 15, 2025, specify the auditor's responsibilities here: the auditor understands where the information came from and how the company received, maintained, and processed it, and then either tests the company's controls over that information or tests the information to determine whether the company modified it, for example by comparing it with the same information obtained directly from the source.

<MultipleChoice>

Polar Inc., an issuer, values its investments in traded debt securities using year-end prices that its treasury staff download from a pricing service and store in Polar's investment system. Polar gives the auditor a file of those prices. The auditor has decided not to test Polar's controls over the price data. Under PCAOB AS 1105, as amended, which procedure would best determine whether Polar modified the prices?

- Agree the prices in the file to those recorded in Polar's investment subledger
  > Agreeing the file to Polar's own records shows that the two are consistent, but both could carry the same altered price.
- Recompute each investment's fair value by multiplying the prices by quantities held
  > Recomputation tests the arithmetic of the valuation and takes the prices as given. It cannot show whether they were changed.
- Obtain management's written representation that the price file was not altered
  > A representation from the party whose information is being tested does not determine whether the information was modified.
- [o] Compare a selection of prices with prices obtained directly from the service
  > Comparing the company's prices with the same information the auditor obtains directly from the source tests whether the company modified them.

External information that reaches the auditor through the company sits between internal and external evidence: it started with an independent source but passed through the company's hands. Under the amended AS 1105, the auditor understands where the information came from and how the company received, maintained, and processed it, and then either tests the company's controls over it or tests the information itself for modification. Because the auditor chose not to test controls, it compares a selection of Polar's prices with the same prices obtained directly from the pricing service.

</MultipleChoice>

<MultipleChoice>

The auditor of Grizzly Inc. is gathering evidence for the year-end audit. Which of the following would ordinarily need the most testing before the auditor relies on it?

- [o] A schedule of accrued liabilities that Grizzly's staff prepared from its ERP system
  > Management controls the system and prepares the schedule, so the auditor tests it, for example by reconciling it to the ledger, agreeing items to source documents, and relying on tested IT general controls.
- A bank confirmation that the auditor sent and received directly
  > The bank is independent of Grizzly, and the response came straight to the auditor, so it needs much less testing.
- A credit report on a major customer that the auditor obtained from a credit agency
  > A credit agency is independent of Grizzly, and the auditor obtained the report directly, so it needs much less testing than information Grizzly produces.
- Closing prices for Grizzly's equity securities that the auditor obtained from the exchange
  > The prices come from an independent source and reached the auditor directly, without passing through Grizzly.

The source of data strongly affects how much testing it needs. Information from management's own systems, such as general ledger extracts and management-prepared schedules, has low independence from management and is reliable only to the extent it is supported by effective controls and testing: reconciling to control totals, agreeing items to source documents, and testing IT general controls. Information produced by parties independent of the entity and obtained directly by the auditor is generally more reliable and needs much less testing.

</MultipleChoice>

---

## Procedures to Validate Reliability {/* #procedures-to-validate-reliability */}

### Agreeing Information to Original Sources {/* #agreeing-information-to-original-sources */}

The most direct procedure is to select items from the data and agree them to the **original source documents**: invoices, contracts, purchase orders, or receipts. Comparing the key fields (date, amount, customer or vendor, description) tests **accuracy**, and finding legitimate support tests **authenticity**. Selections should cover different periods, transaction types, and dollar ranges, plus any large or unusual items, so that the test reaches the parts of the data that matter most.

### Validating Search or Query Criteria {/* #validating-search-or-query-criteria */}

When data comes from a query, report, or filter, the auditor must make sure the **criteria used to produce it** captured the right population.

| Step | What the Auditor Does |
|---|---|
| **Review the query logic** | Examine the SQL statement, report parameters, or filter settings |
| **Test boundary conditions** | Check that date ranges, account codes, and other filters capture the full population |
| **Reperform the extraction** | Run the same query independently and compare the result to management's extract |
| **Look for exclusions** | Determine whether any filter could leave out relevant transactions |

**Example:** For journal entry testing, the Bear Co. audit team requests all journal entries over \$50,000 posted during the year. Reviewing the query, the auditor finds it pulled entries only from the "Operating" ledger and skipped the "Adjusting" and "Closing" ledgers. The revised extract adds 23 entries totaling \$1.8 million. Those entries, made at period end and outside routine processing, are exactly the kind most at risk of management override.

<MultipleChoice>

For journal entry testing at Grizzly Inc., the auditor receives a report, produced by Grizzly's IT staff, of all manual journal entries over \$25,000 posted during the year. The auditor learns that Grizzly's accountants also post some manual entries through a spreadsheet upload tool, which the system tags as "Interface" rather than "Manual." Which procedure would most likely reveal whether the report left out relevant entries?

- Agree a sample of the listed entries to their supporting documentation
  > Vouching listed entries tests whether they are supported. An entry the report left out never appears on it, so it cannot be selected.
- [o] Review the report's filters to see which entry sources it captured
  > Examining the query logic shows whether the report selected only entries tagged "Manual" and so excluded manual entries uploaded through the spreadsheet tool.
- Recompute the report's column totals and its footings for each month
  > Footing the report tests its arithmetic. It says nothing about entries that were never included.
- Ask the IT staff member who ran the report whether it is complete
  > Inquiry of the person who ran the report is weak evidence and would not reveal a filter problem that person did not notice.

When data come from a query or report, the auditor validates the criteria that produced them: reviewing the query logic, testing boundary conditions such as date ranges and account codes, reperforming the extraction, and looking for filters that could exclude relevant items. Here the risk is a filter on entry source that treats uploaded manual entries as automated. Manual entries posted outside routine processing carry a high risk of management override, so a report that misses them would undermine the journal entry testing.

</MultipleChoice>

### Reconciling to Control Totals {/* #reconciling-to-control-totals */}

Reconciling an extract to **control totals** in the source system shows that the extraction did not drop or add records. The auditor compares the extract's **dollar total** to the general ledger or trial balance and its **record count** to the source system's count, and investigates any difference, however small.

**Example:** The auditor extracts Polar Inc.'s 14,800 payroll transactions for the year. Gross pay in the extract totals \$28.4 million, which agrees to payroll expense in the general ledger, and the record count agrees to the payroll system's report. That is evidence the extract is complete and accurate in total, though not yet at the level of individual records.

<MultipleChoice>

To search for duplicate payments, the auditor extracts Kodiak Corp.'s cash disbursements for the year from its accounting system. The extract's dollar total of \$41,250,000 agrees with total disbursements in the general ledger. The extract contains 18,996 records, but the accounting system reports 19,000 disbursement records for the year. Performance materiality is \$300,000. What should the auditor do?

- Rely on the extract, because its dollar total agrees with the general ledger
  > Agreement in total does not show that every record was extracted. Missing records can net to zero or be offset by others, which is why the record count is compared too.
- Rely on the extract, because four records are too few to matter
  > A record count difference is investigated however small it is. Four missing disbursements could be the very duplicates or unusual payments the test is meant to find.
- Rely on the extract after obtaining management's representation that it is complete
  > A representation does not explain the difference. The auditor needs to find out why the counts do not agree.
- [o] Investigate the difference in record counts before relying on the extract
  > A record count that does not agree with the source system means the extraction dropped or added records, and the auditor investigates any difference, however small.

Reconciling an extract to control totals in the source system shows whether the extraction dropped or added records. The auditor compares the extract's dollar total with the general ledger and its record count with the source system's count, and investigates any difference, however small. Here the totals agree but four records are missing, which could happen if the missing records net to zero, such as a payment and its reversal. Until the auditor knows why, it cannot conclude that the extract is complete, and the size of performance materiality does not change that.

</MultipleChoice>

### Testing Completeness in More Detail {/* #testing-completeness-in-more-detail */}

Totals can agree even when individual records are missing and offset by others, so the auditor also tests completeness more finely:

| Test | Procedure | What It Detects |
|---|---|---|
| **Record counts** | Compare the number of records to the source system's log | Missing or duplicated records |
| **Date range coverage** | Check the earliest and latest dates against the audit period | Truncated periods (for example, data that starts February 1) |
| **Sequence gap analysis** | Check document numbers for gaps and duplicates | Missing or renumbered documents |
| **Cross-referencing** | Compare the population to an independent source, such as bank statements | Items recorded in one system but missing from another |

**Example:** Grizzly Inc. issues prenumbered invoices numbered 10001 through 10847. The extract should contain all 847. If invoices 10512 through 10519 are missing, the gap could mean unrecorded sales, voided invoices that were not documented, or an extraction error, and the auditor investigates.

<MultipleChoice>

Sloth Security's billing system issues prenumbered invoices. For a revenue analytic, the auditor obtains an extract of the year's 9,600 invoices, and the extract's dollar total agrees to sales revenue in the general ledger. The auditor is concerned that some invoices issued during the year are missing from both the extract and the ledger. Which procedure would best address this concern?

- Agreeing a sample of invoices in the extract to shipping documents and contracts
  > This tests the accuracy and occurrence of invoices that are in the extract. An invoice missing from the extract can never be selected.
- [o] Scanning the invoice numbers in the extract for gaps and duplicates
  > Prenumbered documents make omissions visible. A gap in the sequence points to an invoice that is missing, voided, or deleted, and the auditor investigates each one.
- Reperforming the footing of the extract and agreeing it to the ledger again
  > The totals already agree. When the same invoices are missing from both the extract and the ledger, the totals still agree, so repeating the comparison adds nothing.
- Sorting the extract for invoices with unusual amounts, dates, or customers
  > Looking for outliers can find suspicious recorded items, but it cannot reveal invoices that are not in the extract at all.

Agreeing an extract's total to the general ledger shows that the extraction did not drop or add records relative to the ledger. It cannot show that the ledger itself is complete. Finer completeness tests look for items missing from both: sequence gap analysis of prenumbered documents, record counts compared with the source system's log, and cross-referencing to an independent population such as shipping records.

</MultipleChoice>

---

## IT General Controls Over Data-Generating Systems {/* #it-general-controls-over-data-generating-systems */}

The reliability of electronic data depends on the **IT general controls (ITGCs)** over the systems that produce it.

| ITGC Area | Why It Matters for Data Reliability |
|---|---|
| **Access controls** | Limit who can create, change, or delete data |
| **Program change management** | Keep system changes from corrupting data or altering processing logic |
| **IT operations** | Make sure batch jobs, interfaces, and backups run completely and correctly |
| **Program development** | Make sure new applications are tested before they go live |

**Example:** Sloth Security generates monthly invoices from a custom billing system. The auditor finds that billing access is limited to authorized clerks, every system change is tested and approved, and the IT manager reviews nightly batch logs each morning. Effective ITGCs give the auditor more confidence in billing data drawn from the system.

If ITGCs are **deficient**, the auditor cannot rely on the affected data to the same degree. The options are to test the data more extensively, obtain it from another source, or rely less on data-dependent procedures and do more of other substantive work.

<MultipleChoice>

The auditor of Sloth Security planned to use invoice data from Sloth's billing system in a substantive analytical procedure for revenue. Testing of IT general controls shows that programmers can change the billing program in production without testing or approval, and that several did so during the year. Which response is most appropriate?

- Use the data as planned, since the extract's total agrees to the ledger
  > The ledger is fed by the same billing system, so agreement between the two cannot show that the program changes left the data intact.
- Use the data as planned, and report the deficiency to those charged with governance
  > The deficiency may need to be communicated, but reporting it does not fix the reliability problem. The auditor cannot rely on the data to the same degree.
- [o] Test the billing data more directly, such as agreeing more invoices to contracts
  > With deficient change controls, the auditor tests the data more extensively, obtains it from another source, or relies less on procedures that depend on the data.
- Express a qualified opinion, since the billing data cannot be relied on
  > A deficiency in IT general controls is not a scope limitation. The auditor can still obtain sufficient evidence through other procedures.

The reliability of system-generated data depends on the IT general controls over the system that produces it. Uncontrolled program changes mean the billing logic could have been altered in ways that corrupt the data, so the auditor cannot rely on it as planned. The auditor responds by testing the data more extensively (for example, agreeing more invoices to contracts and shipping evidence), obtaining it from another source, or shifting to substantive procedures that do not depend on the data. The deficiency is also evaluated for communication, but that does not replace the extra testing.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s point-of-sale system sends each day's sales to the general ledger in a nightly batch interface. The auditor learns that the interface sometimes stops partway through a batch, and that no one reviews the batch logs or compares the records sent with the records received. Access to both systems is limited to authorized staff. In which area of IT general controls is this a deficiency?

- Access controls
  > Access controls limit who can create, change, or delete data. Access here is limited to authorized staff, and the problem is not who can reach the data.
- [o] IT operations
  > IT operations controls make sure batch jobs, interfaces, and backups run completely and correctly. An interface that can fail partway through with no one checking leaves the ledger incomplete.
- Program change management
  > Change management keeps program changes from corrupting data or altering processing logic. Nothing suggests the interface program was changed.
- Program development
  > Program development controls make sure new applications are tested before they go live. The interface is in routine use, and the failure is in how its runs are monitored.

The reliability of electronic data depends on the IT general controls over the systems that produce it. Access controls limit who can change data, program change management protects processing logic, program development covers new applications, and IT operations make sure scheduled jobs and interfaces run completely and correctly. An interface that can fail without anyone noticing is an IT operations deficiency that threatens the completeness of sales in the ledger, so the auditor tests the sales data more extensively or obtains it from another source.

</MultipleChoice>

---

## Information Generated Using Technology and AI {/* #information-generated-using-technology-and-ai */}

Entities increasingly use artificial intelligence, robotic process automation, and machine learning to produce analyses, schedules, and reconciliations, and even estimates. The output looks authoritative, but its reliability depends on the same things as any other data, plus a few new risks.

| Factor | Auditor's Consideration |
|---|---|
| **Inputs** | Are the data fed into the tool complete and accurate? |
| **Model or logic** | How was the model designed, trained, and validated? Can its logic be explained? |
| **Automated workflows** | Are there controls over the workflow, its exceptions, and manual overrides? |
| **Bias and error** | Could the tool systematically over- or understate values, or produce plausible but fabricated results? Has the entity checked it against known outcomes? |
| **Opacity** | If the auditor cannot understand or test the logic (a "black box"), the output is less reliable |

**Example:** Cub Entertainment uses an AI-based tool to estimate its allowance for expected credit losses. The auditor cannot accept the tool's output at face value. The auditor tests the input data (historical losses and current receivables), obtains an understanding of the model and how it was validated, compares the output to an independent expectation, and considers whether management could have adjusted the model's parameters to reach a desired answer.

Typical procedures for technology-generated information are:

1. **Understand the technology**: obtain a description of the system, model, or tool
2. **Validate the inputs**: apply the same reliability procedures as for any other data
3. **Test the processing**: where possible, recalculate or reperform what the tool does
4. **Assess controls**: evaluate ITGCs and application controls over the tool, including access, change management, and monitoring
5. **Compare outputs**: agree the output to independent expectations or other sources
6. **Involve specialists**: for complex models, consider an IT audit specialist or data scientist

<MultipleChoice>

Panda Industries estimates its reserve for obsolete inventory with a machine learning tool licensed from a software vendor. The vendor will not disclose how the model works, and the auditor cannot recalculate or reperform the tool's output. The auditor has tested the item-level sales and inventory data fed into the tool and found them complete and accurate. How should the auditor regard the tool's estimate?

- As reliable, because the data fed into the tool were tested and found reliable
  > Reliable inputs are necessary but not enough. If the auditor cannot understand or test what the tool does with them, the output is still less reliable.
- As reliable, because the tool was developed by an outside software vendor
  > The vendor wrote the software, but the estimate is Panda's, produced by Panda's use of the tool. It is management-produced information, not evidence from an independent source.
- [o] As less reliable, and seek other evidence, such as an independent expectation
  > When the auditor cannot understand or test the logic of a "black box," its output is less reliable. The auditor compares the estimate with an independent expectation or obtains evidence another way.
- As unusable, and disclaim an opinion, because the inventory cannot be audited
  > Opacity limits reliance on the tool, not the audit. The auditor can still develop its own expectation or test the reserve directly, so a scope limitation does not follow.

Information produced with technology is only as reliable as its inputs, its logic, and the controls over it. If the auditor cannot understand or test the model's logic, the output is less reliable, however good the inputs. The typical procedures are to understand the technology, validate the inputs, test the processing, assess the controls, and compare the output with independent expectations, involving specialists for complex models. Because the processing cannot be tested here, the auditor relies on other evidence, such as its own expectation of obsolete inventory built from the tested sales and inventory data.

</MultipleChoice>

### Applying the Four Attributes to an AI-Generated Schedule {/* #applying-the-four-attributes-to-an-ai-generated-schedule */}

**Example:** Polar Inc. uses a generative AI tool to read its 240 lease contracts and produce a lease schedule (commencement date, term, monthly payment, renewal options) that feeds its lease liability calculation. The auditor wants to use the schedule as evidence and asks the same four questions as for any other schedule, plus one about the tool itself.

| Attribute | What Could Go Wrong With the AI Tool | What the Auditor Does |
|---|---|---|
| **Completeness** | The tool skips contracts it cannot read, such as poor scans or handwritten amendments, or was never given some contracts | Agrees the number of contracts processed to the contract repository and the tool's error log; traces recurring payments to lessors in the cash disbursements records to the schedule to find leases that are missing |
| **Accuracy** | The tool misreads a term or invents one that is not in the contract (often called a "hallucination") | Agrees a sample of extracted terms to the signed contracts, focusing on the fields that drive the accounting (payments, term, options), and recalculates the liability from the verified terms |
| **Authenticity** | Someone edits the schedule after the tool produces it, or the tool was fed drafts instead of signed contracts | Obtains the output directly from the tool or its run log and compares it with the schedule management provided; checks that the source documents are executed contracts |
| **Susceptibility to management bias** | Management writes the prompts, chooses the settings, and decides which outputs to override | Reads the prompts and settings; reviews manual overrides, who approved them, and whether they consistently push the liability in one direction (for example, shorter lease terms) |
| **Controls over the tool** | The model, prompts, or settings change during the year without testing, or no one checks the output | Evaluates access to the tool, change management over model versions and prompts, and how precisely management reviews the output against the contracts before it is recorded |

If the auditor tests the controls over the tool and finds them effective, the auditor can test fewer contracts directly. If the auditor cannot get comfortable, for example because the tool's output cannot be explained or agreed to the contracts, the auditor does not rely on the schedule and instead obtains the evidence another way, such as testing the leases directly from the contracts.

The same thinking applies to the audit team's own tools: evidence produced by the firm's software, including AI tools the firm has approved, is only as reliable as the data it used and the team's understanding of how it works. The team checks a tool's output against source documents before relying on it, just as it would review a staff member's work.

<MultipleChoice>

Cub Entertainment uses a generative AI tool to read its customer contracts and produce a schedule of contract terms that management uses to measure revenue. The auditor obtains the schedule directly from the tool's run log and compares it with the schedule management gave the audit team. Which attribute of reliability does this procedure mainly address?

- Accuracy
  > Accuracy asks whether the terms match the contracts. The auditor tests it by agreeing a sample of extracted terms to the signed contracts, which this comparison does not do.
- Completeness
  > Completeness asks whether every contract was processed. The auditor tests it by agreeing the number of contracts processed to the contract repository and the tool's error log.
- [o] Authenticity
  > Comparing management's copy with the output taken straight from the tool shows whether anyone changed the schedule after the tool produced it, that is, whether the data are what they claim to be.
- Susceptibility to management bias
  > Bias concerns how management shaped the output through prompts, settings, and overrides. The auditor addresses it by reading the prompts and settings and reviewing the overrides.

Each attribute calls for its own procedure. For an AI-generated schedule, the auditor agrees a sample of terms to the contracts (accuracy), reconciles the contracts processed to the repository (completeness), compares the schedule received with the tool's own output and checks that the tool read executed contracts (authenticity), and reviews the prompts, settings, and overrides (susceptibility to management bias).

</MultipleChoice>

<MultipleChoice>

The audit team for Polar Inc. uses an AI tool that its own firm has approved to read Polar's 240 lease contracts and list each lease's term and monthly payment. The team will use the list to recalculate Polar's lease liability. Which statement about the tool's output is correct?

- It needs no testing, because the firm approved the tool before the audit began
  > Approval at the firm level shows the tool is acceptable to use, not that its output on Polar's contracts is right. The team still checks the output before relying on it.
- It is evidence independent of Polar, because the tool belongs to the audit firm
  > The tool is the firm's, but the data come from Polar's contracts, and the output is only as reliable as those data and the tool's processing of them.
- It removes the need to understand how the tool works, because it reads every contract
  > Reading every contract does not make every reading correct. The team must understand how the tool works and check what it produced.
- [o] It is checked against the signed contracts before the team relies on it
  > Evidence produced by the firm's own software is only as reliable as the data it used and the team's understanding of how it works, so the team checks the output against source documents.

The same reliability thinking applies to the audit team's own tools. Evidence produced by the firm's software, including AI tools the firm has approved, is only as reliable as the data it used and the team's understanding of how it works. So the team checks the extracted terms against the signed contracts before using them, just as it would review a staff member's work.

</MultipleChoice>

---

## Relationship to Audit Data Analytics {/* #relationship-to-audit-data-analytics */}

Validating data is a **prerequisite** to any audit data analytic. If the auditor skips it, even a sophisticated analysis is undermined: unreliable data can create false exceptions or hide real misstatements. When an analysis produces odd results, the auditor should also consider whether a data problem, rather than a misstatement, is the cause. The [Audit Data Analytics](./audit-data-analytics.md) chapter shows where these procedures fit in the analytics process.

:::tip

On the exam, when an answer choice validates the data **before** the analysis is run (reconciling the extract to the ledger, checking the query criteria), it is usually the better choice.

:::

<MultipleChoice>

The auditor runs an analytic on Cub Entertainment's merchandise sales by store and month. It shows that 14 of Cub's 60 stores had no sales in March, although all 60 were open, while the other 46 stores show unusually high March sales. The extract's total for the year agrees with merchandise revenue in the general ledger. What should the auditor consider first?

- [o] Whether a data problem, such as miscoded store numbers, explains the result
  > Odd results from an analytic can come from the data rather than the business. Sales missing at some stores and too high at others, with the total intact, point to how sales were coded to stores.
- Whether managers at the 14 stores are concealing cash sales from Cub
  > Concealment would not make other stores' sales unusually high. The auditor rules out a data problem before treating the pattern as a sign of fraud.
- Whether March merchandise revenue is understated by the missing stores' sales
  > Total revenue agrees with the ledger, and the other stores show extra March sales, so the pattern does not by itself suggest that revenue is understated.
- Whether to propose an adjustment for the 14 stores' estimated March sales
  > Proposing an adjustment before understanding the cause would treat a possible data problem as a misstatement.

Validating data is a prerequisite to any audit data analytic, and when an analysis produces odd results, the auditor considers whether a data problem, rather than a misstatement, is the cause. Open stores with no March sales, alongside unusually high March sales elsewhere and a total that agrees with the ledger, suggest sales coded to the wrong stores or a flaw in the extraction. The auditor resolves that first and evaluates only results that survive the data check as possible misstatements.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| **Four attributes** | Completeness, accuracy, authenticity, and susceptibility to management bias |
| **Internal vs. external** | External data is generally more reliable; internal data needs more testing; external data received through the company needs its own evaluation |
| **Agreeing to sources** | Agree extracted items to original documents to test accuracy and authenticity |
| **Query validation** | Review and reperform the criteria used to produce the data |
| **Control totals and completeness** | Reconcile totals and record counts; test date ranges, sequences, and cross-references |
| **IT general controls** | Effective ITGCs support reliance on system data; deficient ITGCs call for more testing |
| **Technology and AI** | Understand inputs, logic, and controls over the tool; test the output's completeness, accuracy, authenticity, and susceptibility to bias like any other management-produced data |
