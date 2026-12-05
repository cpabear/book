---
uid: isc-enterprise-and-accounting-information-systems
---

# Enterprise and Accounting Information Systems

A sale at a modern company does not get typed into a journal. Someone enters an order, and the system takes it from there: it checks credit, reserves inventory, triggers shipping, creates an invoice, and posts revenue, receivables, and cost of goods sold to the general ledger. The systems that do this work are **enterprise resource planning (ERP) systems** and **accounting information systems (AIS)**. Because so much of the accounting happens inside them, a CPA has to understand how they are built, what other systems feed them, and which controls keep their processing complete and accurate.

This chapter describes ERP systems and the business processes an AIS supports, then the other systems that exchange data with them, including electronic data interchange and blockchain. It then covers controls over processing integrity, summarizes how an actual process is reconciled to its documentation (taught in full in [Business Process Models](../data-management/business-process-models.md)), and describes ways to improve an AIS. The exam tests this topic at all three skill levels ISC uses, from summarizing what these systems do up to detecting processing integrity deficiencies in a SOC 2® engagement.

---

## Enterprise Resource Planning (ERP) Systems {/* #enterprise-resource-planning-erp-systems */}

An **ERP system** is an integrated software platform that runs an organization's core business processes from one shared database. Instead of separate programs for finance, purchasing, sales, and human resources, each with its own copy of the data, the ERP system's modules all read from and write to the same records.

| Module | Business Functions |
|---|---|
| **Financial accounting** | General ledger, accounts payable, accounts receivable, fixed assets, financial reporting |
| **Management accounting** | Cost centers, profit centers, product costing |
| **Human resources** | Payroll, benefits, time tracking |
| **Procurement** | Requisitions, purchase orders, vendor management, receiving |
| **Sales and distribution** | Sales orders, pricing, shipping, billing, customer records |
| **Production planning** | Bills of materials, production scheduling, capacity planning |
| **Treasury** | Cash management, bank reconciliation, investments |

The value of an ERP system is **integration**: one entry updates every module it touches.

```mermaid
graph LR
    A["Sales Order<br/>(Sales Module)"] --> B["Invoice<br/>(AR Module)"]
    B --> C["Revenue Entry<br/>(GL Module)"]
    A --> D["Inventory Reduction<br/>(Inventory Module)"]
    D --> E["COGS Entry<br/>(GL Module)"]
```

**Example:** When **Polar Inc.** enters a sales order, its ERP system creates the receivable, reduces inventory, records cost of goods sold, and posts the related journal entries, all from that one entry. Nobody re-keys the data, so transcription errors disappear and the ledger is current.

Integration cuts both ways, though. If the sales module lets a clerk override prices without approval, the wrong price flows automatically into revenue, receivables, and margin reports. When you evaluate an ERP system, follow a control weakness downstream to every module it feeds.

---

## Accounting Information Systems (AIS) {/* #accounting-information-systems-ais */}

An **accounting information system (AIS)** is the part of an organization's information system that collects, records, stores, and processes financial data to produce information for decision makers. An AIS may be a set of modules within an ERP system or a standalone application. The blueprint lists the key business processes an AIS supports:

| Business Process | Key Activities | Key Documents and Records |
|---|---|---|
| **Sales** | Order entry, credit approval, shipping, billing | Sales orders, shipping documents, invoices |
| **Cash collections** | Receiving and depositing payments, applying cash to receivables | Remittance advices, deposit records, bank statements |
| **Purchasing** | Requisitioning, selecting vendors, issuing purchase orders, receiving | Requisitions, purchase orders, receiving reports |
| **Disbursements** | Matching invoices, authorizing and making payments | Vendor invoices, payment vouchers, checks and electronic payments |
| **Human resources and payroll** | Hiring, time tracking, payroll processing, withholding | Personnel files, timesheets, payroll registers |
| **Production** | Work orders, material issues, labor tracking, cost allocation | Work orders, material requisitions, production reports |
| **Treasury** | Cash forecasting, investments, borrowing | Cash projections, bank and broker statements |
| **Fixed assets** | Acquisition, depreciation, impairment, disposal | Asset register, depreciation schedules |
| **General ledger and reporting** | Journal entries, trial balance, financial statements | Journal entries, trial balance, financial statements |

---

## Systems That Interact with ERP and AIS {/* #systems-that-interact-with-erp-and-ais */}

An ERP system rarely works alone. It receives orders from e-commerce sites, sends payment files to banks, exchanges documents with customers and suppliers, sends data to payroll providers and data warehouses, and in some industries reads from or writes to a blockchain. The blueprint asks you to **recognize** these other systems, and it names two: electronic data interchange and blockchain.

Every one of these connections is an **interface**, and interfaces are control points. Data must arrive complete, accurate, and authorized, and it must not be duplicated or lost on the way. Typical interface controls include record counts and control totals compared on both sides, edit checks on incoming data, error queues that someone reviews, and reconciliations between the two systems.

### Electronic Data Interchange (EDI) {/* #electronic-data-interchange-edi */}

**Electronic data interchange (EDI)** is the computer-to-computer exchange of business documents, such as purchase orders, invoices, shipping notices, and payment remittances, between trading partners in a standard format. Because the format is standard, the receiving system can process the document without anyone re-entering it. Partners connect directly over the internet or through a third-party network provider called a **value-added network (VAN)**, which receives, stores, and forwards each partner's documents.

EDI speeds up the order-to-cash (selling and collecting) and purchase-to-pay (buying and paying) cycles and removes keying errors. It also removes the paper trail and lets transactions flow with little human review, so the risks are unauthorized or fictitious transactions, transmission errors, and duplicate processing. Common controls are a **trading partner agreement** that sets out each party's responsibilities, authentication of each partner, encryption in transit, acknowledgments confirming each transmission was received, edit checks on incoming documents, and logs of all transactions sent and received.

**Example:** **Polar Inc.** sends purchase orders to **Bear Co.** by EDI, and each order automatically becomes a sales order in Bear Co.'s ERP system. Bear Co.'s system checks every incoming order against its customer master file and approved price list, sends Polar Inc. an acknowledgment, and compares the day's count of orders received with the count Polar Inc. reports sending.

<MultipleChoice>

Bear Co. receives customer purchase orders by EDI through a value-added network, and each order becomes a sales order in its ERP system without being rekeyed. Bear's controller is concerned that an order could be lost between a customer's system and the ERP system without anyone noticing. Which control would best detect a lost order?

- Encrypting each transmission between Bear and its trading partners
  > Encryption protects an order's confidentiality in transit. It does nothing to reveal an order that never arrives.
- [o] Comparing the daily count of orders received with the count customers sent
  > A lost order makes the count Bear received fall short of the count the customer sent, so comparing the two detects it. Acknowledgments of each transmission serve the same purpose.
- Checking each incoming order against the customer master file and approved price list
  > This validity check catches orders from unknown customers or at unapproved prices. It works only on orders that arrive, so it cannot detect one that was lost.
- Signing a trading partner agreement that sets out each party's duties
  > The agreement assigns responsibilities, which supports the other controls, but it does not detect any particular lost transmission.

EDI removes the rekeying and the paper trail, so the controls must be built into the exchange itself. Completeness of transmission is shown by comparing what was sent with what was received: record counts or control totals agreed between the partners, and acknowledgments confirming that each transmission arrived. Encryption addresses confidentiality and tampering in transit, validity and edit checks address the orders that do arrive, and the trading partner agreement assigns responsibilities. Only the count comparison would reveal an order that never arrived.

</MultipleChoice>

### Blockchain {/* #blockchain */}

A **blockchain** is a ledger that is shared across a network of participants (called nodes) instead of being held by one party. New transactions are grouped into blocks. Each block carries a cryptographic hash (a digital fingerprint) of the block before it, so changing an old record would break the chain and be obvious to everyone. The participants follow a **consensus mechanism**, a set of rules for agreeing which new blocks are valid. Public blockchains let anyone participate; private or permissioned blockchains limit participation to approved members. Many blockchains also run **smart contracts**, programs that execute automatically when specified conditions are met, such as releasing a payment when a shipment is recorded.

For the exam, see blockchain as one more system that exchanges data with the ERP and accounting systems. A company might track inventory across its supply chain on a shared blockchain, settle payments on one, or hold digital assets recorded on one. The ERP system receives data from the blockchain, or sends data to it, through an interface. The blockchain does not replace the company's own books. The entity still records its transactions in its general ledger, and the same interface questions apply: is the data coming from the blockchain complete and accurate, does it reconcile to the ledger, and who controls the private keys that authorize transactions?

:::note[Removed for 2027]

The 2026 Blueprint also asked candidates to explain how the COSO internal control framework can be used to evaluate blockchain risks in financial reporting, based on COSO's *Blockchain and Internal Control: The COSO Perspective*. The 2027 Blueprint removed both that task and the publication, and the last ISC window under the 2026 Blueprint closed on October 31, 2026. If older review materials walk you through applying the five COSO components to blockchain, you can skip that material. What remains is recognizing blockchain as a system that exchanges data with the ERP system, and the interface questions above.

:::

---

## Controls Over Processing Integrity {/* #controls-over-processing-integrity */}

**Processing integrity** means that system processing is complete, valid, accurate, timely, and authorized to meet the entity's objectives. It is one of the five Trust Services categories, so it can be the subject of a SOC 2® engagement as well as an everyday control concern.

Processing controls are usually grouped by where they act:

| Control Type | Purpose | Examples |
|---|---|---|
| **Input controls** | Make sure data entered is complete, accurate, and authorized | Validation checks, required fields, approvals, batch totals |
| **Processing controls** | Make sure data is processed correctly and completely | Run-to-run totals, sequence checks, limit and reasonableness checks |
| **Output controls** | Make sure output is complete, accurate, and reaches only authorized recipients | Reconciling output to input, distribution lists, output logs |

Input validation deserves special attention because errors are cheapest to stop at the point of entry:

| Control | What It Does | Example |
|---|---|---|
| **Validity check** | Compares the entry with a list of valid values | The customer ID must exist in the customer master file |
| **Range (limit) check** | Confirms a value falls within set bounds | An hourly wage must be between \$7.25 and \$500.00 |
| **Completeness check** | Confirms required fields are filled in | An invoice cannot be saved without a purchase order number |
| **Check digit** | Uses a formula to catch mistyped identification numbers | Validates the last digit of a bank routing number |
| **Batch totals** | Compares control totals (record counts, dollar totals, hash totals) before and after processing | The total of invoices entered must equal the batch control total |
| **Duplicate check** | Rejects a transaction already entered | The system refuses a second payment of the same invoice number |

A **hash total** is the sum of a field that has no meaning as a total, such as vendor or employee numbers. Nobody uses the figure itself; it exists only so that a record added, dropped, or altered between two points changes the total and shows up.

<MultipleChoice>

Panda Industries' production department sends a batch of 60 job time tickets to the payroll office with a control slip showing the sum of the 60 employee numbers on the tickets. After the tickets are keyed, the payroll system adds up the employee numbers entered and compares the result with the control slip. Which control is this?

- Check digit
  > A check digit is computed by formula from the other digits of a single identification number, and it catches that number being mistyped at entry. It is not a total of a batch.
- Record count
  > A record count compares the number of documents, 60 here. The slip shows the sum of the employee numbers, and a count alone would miss a ticket keyed under the wrong employee number.
- Dollar total
  > A dollar (financial) total adds a field that has meaning as a total, such as hours or gross pay. Employee numbers mean nothing when added together.
- [o] Hash total
  > A hash total sums a field that has no meaning as a total, such as employee numbers, so that a ticket added, dropped, or keyed under a different employee number changes the total.

Batch totals compare a control figure prepared before entry with the same figure computed after entry. A record count compares the number of items, a dollar total compares a meaningful amount such as hours or pay, and a hash total compares the sum of a field, such as employee numbers, that no one uses as a total. The control slip here holds the sum of the employee numbers, so the control is a hash total. It would catch a ticket charged to the wrong employee, which neither a record count nor a total of hours would reveal.

</MultipleChoice>

### Processing Integrity in a SOC 2® Engagement {/* #processing-integrity-in-a-soc-2-engagement */}

In a SOC 2® engagement that includes processing integrity, the service auditor evaluates the service organization's controls against five additional criteria, on top of the common criteria that apply to every SOC 2® engagement:

| Criterion | In Plain English |
|---|---|
| **PI1.1** | The entity defines and communicates what it processes: data definitions and product and service specifications |
| **PI1.2** | Controls over inputs make them complete and accurate |
| **PI1.3** | Controls over processing produce the intended results |
| **PI1.4** | Output is delivered completely, accurately, and on time, in line with specifications |
| **PI1.5** | Inputs, items in processing, and outputs are stored completely and accurately |

The input, processing, and output controls above are the controls a service auditor maps to these criteria. Each finding is either a **design deficiency** (a needed control is missing, or would not meet the criterion even if performed perfectly, such as a data feed with no reconciliation at all) or an **operating deviation** (a suitably designed control that was not performed as designed, such as an unreconciled batch released without review). [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains how to tell the two apart and how a finding reaches the report, and its [processing integrity case](../soc-engagements/evaluating-soc-2-controls.md#case-1-processing-integrity) follows a bank feed import check that could not detect files that never arrived.

<MultipleChoice>

Honeycomb & Hollow LLP is performing a SOC 2® Type 2 engagement on Kingfisher Industries' claims processing system, with processing integrity in scope. Which of the following findings is a design deficiency rather than an operating deviation?

- [o] Claims received through the client portal are posted with no comparison of counts received and posted
  > No control addresses the risk that a claim received is never posted, so processing could be incomplete even if every existing control were performed perfectly. A missing control is a design deficiency.
- A supervisor released 3 of 40 sampled batches without reviewing their batch totals against the control report
  > The batch total review is a suitably designed control that was not performed for 3 batches. A designed control that is skipped is an operating deviation.
- An input edit check on claim amounts was switched off for two days during an upgrade, against company policy
  > The edit check is suitably designed, and policy required it to stay on. Switching it off for two days is a failure to operate as designed, an operating deviation.
- A reviewer signed off on a weekly exception report without investigating 4 of the items listed on the report
  > The exception review is a suitably designed control. Signing off without following up the listed items means it was not performed as designed, an operating deviation.

Each SOC 2® finding is either a design deficiency, where a needed control is missing or would not meet the criterion even if performed perfectly, or an operating deviation, where a suitably designed control was not performed as designed. Three of the findings describe controls that exist and are suitable but were skipped, switched off, or done carelessly. Only the portal finding describes a risk that no control addresses: nothing would show that every claim received was posted, which the processing integrity criteria over complete inputs and processing (PI1.2 and PI1.3) require. The service auditor treats it as a design deficiency whether or not any claim was actually lost.

</MultipleChoice>

---

## Reconciling Actual Processes to Documented Procedures {/* #reconciling-actual-processes-to-documented-procedures */}

Organizations document their processes as **flowcharts**, **business process diagrams** (often in the standard Business Process Model and Notation, BPMN), and **narratives** that describe the steps, controls, and people in words, and the blueprint asks you to reconcile what actually happens in a key process to what that documentation says. The tool is a **walkthrough**: trace a transaction from initiation through processing, recording, and reporting, and compare each observed step, document, person, and tool with the documentation. Each difference is then sorted as out-of-date documentation, an inefficient step, a control missing from the design, or a documented control that was not performed (a deviation), and a walkthrough shows only that a control is implemented, not that it operated throughout a period. The [Business Process Models](../data-management/business-process-models.md#reconciling-the-observed-process-to-the-documented-process) chapter explains the method and works a full purchase-to-pay case.

---

## Improving the Performance of an AIS {/* #improving-the-performance-of-an-ais */}

The blueprint also asks you to determine changes that would improve how an AIS performs. Three are named.

**Robotic process automation (RPA)** uses software "bots" to perform repetitive, rule-based tasks that people used to do by hand: matching invoices to purchase orders and receiving reports, comparing bank transactions to the ledger, posting recurring journal entries, or compiling standard reports. Bots work quickly, around the clock, and consistently, and they log what they do. The catch is that a bot automates whatever process it is given, flaws included. Bots also break when the systems they read from change, and each bot needs its own credentials, which should carry only the access the task requires. So RPA needs controls of its own: change management over the bot's logic, monitoring of its output, and least-privilege access.

**Example:** **Grizzly Inc.**'s accounts payable clerks match 2,000 vendor invoices a month to purchase orders and receiving reports by hand, at about 6 minutes each, or 200 hours a month. The work follows fixed rules and draws on stable systems, so it suits RPA. A bot matches the invoices that agree and routes the rest to a clerk. If 90% match automatically, the clerks review only 200 exceptions a month, about 20 hours of work. Grizzly Inc. should also add the bot's own controls: approval and testing of its matching rules, a clerk who works the exception queue every day, and a bot account that can match invoices but cannot approve payments.

**Outsourcing** moves a process, such as payroll or IT hosting, to a service organization. It can lower costs and bring in specialized skills, but the entity keeps responsibility for the process. It will need the provider's SOC report to understand the provider's controls, and it must perform the complementary user entity controls the report assumes.

**System changes** such as upgrading or replacing an AIS can improve integration and automate controls. They also bring conversion risk, which the [Change Management](./change-management.md) chapter covers.

Often the cheapest improvement is none of these: removing a step that adds nothing, or turning on features the ERP system already has, such as automatic matching and workflow approval. The [Polar Inc. case](../data-management/business-process-models.md#case-polar-inc-purchase-to-pay) in Business Process Models compares RPA, ERP configuration, and outsourcing for an accounts payable process, with their costs and the controls each needs.

<MultipleChoice>

Bear Co. is considering robotic process automation (RPA) for several accounting tasks. Which task is the best candidate for a software bot?

- Estimating the allowance for credit losses on overdue customer accounts
  > The estimate requires judgment about each customer's ability to pay. A bot follows fixed rules and cannot make that judgment.
- Negotiating payment terms with new suppliers by email
  > Negotiation is judgmental and differs from supplier to supplier, so there are no fixed rules for a bot to follow.
- [o] Matching 3,000 monthly vendor invoices to purchase orders and receipts
  > This is high-volume, repetitive work that follows fixed rules and draws on stable data, which suits RPA. The bot can route the invoices that do not match to a clerk.
- Pulling data from a legacy billing system scheduled for replacement next month
  > A bot reads screens and files the way a person does, so it breaks when the system it reads from changes. Building one for a system about to be replaced wastes the effort.

RPA suits tasks that are repetitive, high in volume, rule-based, and drawn from stable systems, such as matching invoices to purchase orders and receiving reports. It does not suit judgment (estimates and negotiations) or systems that are about to change. Even for a good candidate, Bear would need the bot's own controls: approval and testing of its matching rules under change management, a bot account with only the access the task requires, and someone who monitors its output and works its exceptions every day.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| ERP systems | One integrated database across business functions; a weakness in one module flows into others |
| AIS business processes | Sales, collections, purchasing, disbursements, payroll, production, treasury, fixed assets, and reporting |
| Interacting systems | EDI, blockchain, banks, e-commerce, and other systems connect through interfaces that need completeness and accuracy controls |
| Processing integrity | Input, processing, and output controls; in SOC 2®, criteria PI1.1-PI1.5 |
| Design vs. operation | A design deficiency fails even if performed perfectly; an operating deviation is a good control not performed as designed; see [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) |
| Walkthroughs | Trace a transaction, compare each step with the documentation, and classify the differences; see [Business Process Models](../data-management/business-process-models.md) |
| Improving an AIS | RPA, outsourcing, and system changes, each with its own control needs |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.**'s ERP system accepted a sales order for a product that had been discontinued and removed from the product master file. What input control is missing?

2. **Polar Inc.**'s flowchart for cash disbursements requires two approvals for payments over \$10,000. In a walkthrough, the auditor sees that the second approval is routinely skipped for payments to long-standing vendors. Is this a design deficiency or an operating deviation?

3. **Bear Co.** uses an RPA bot to prepare bank reconciliations. Six months after the bot goes live, the bank changes its statement format and the bot begins misclassifying transactions. Nobody notices until quarter-end. Which controls over the bot failed?

4. **Kingfisher Industries** receives customer purchase orders electronically, in a standard format, directly into its ERP system. Last month several orders were processed twice. What kind of system is sending the orders, and which controls would catch the problem?

:::tip[Answers]

1. A **validity check**. The system should confirm that the product code on the order exists in the current product master file and reject the order if it does not.

2. An **operating deviation**. The documented control (two approvals over \$10,000) is suitably designed, but it is not being performed consistently.

3. **Change management and monitoring.** Changes to the systems a bot depends on should trigger review and testing of the bot, and someone should monitor the bot's output so errors are caught quickly.

4. The orders arrive through **electronic data interchange (EDI)**. A duplicate check on incoming documents (for example, rejecting a second order with the same customer purchase order number), together with comparing daily counts of orders received with the counts the customer reports sending, would catch the duplicates.

:::
