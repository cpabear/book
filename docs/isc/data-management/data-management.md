---
uid: isc-data-management
---

# Data Management

Almost every audit procedure and management decision now starts with a data set: a trial balance exported from the ledger, a list of journal entries pulled with a query, or sales figures combined from three regional systems. If the extraction misses records, or the query filters out the wrong ones, every conclusion built on that data inherits the error. That is why the ISC exam asks CPAs to understand how data is extracted, stored, structured, queried, and combined.

This chapter follows data through its life: how it is extracted, where it is stored, how the data life cycle is controlled, how relational databases are structured, how SQL queries retrieve it, and how data from different sources is integrated. Relational databases and SQL queries each have their own chapter, [Relational Databases](./relational-databases.md) and [SQL Queries](./sql-queries.md), so this chapter gives an overview of each. It finishes with a short note on business process models, which also have their own chapter, [Business Process Models](./business-process-models.md). The application tasks here are practical: you may be shown a database design or a SQL query and asked whether the result is reliable.

---

## Data Extraction Methods and Techniques {/* #data-extraction-methods-and-techniques */}

**Data extraction** is retrieving data from one or more sources for analysis, reporting, or loading into another system. CPAs meet it in audit data analytics, financial reporting, and system migrations.

| Method | Description | Example |
|---|---|---|
| **Manual export** | A user exports data through the application's reporting or export features | Exporting a trial balance to a spreadsheet |
| **Query-based extraction** | A query, usually in SQL, retrieves specific records from a database | Pulling all journal entries over \$100,000 from the general ledger |
| **API-based extraction** | A program requests data through an application programming interface (API) | Pulling transactions from a SaaS application through its API |
| **ETL (extract, transform, load)** | An automated process extracts data from source systems, transforms it into a consistent format, and loads it into a target such as a data warehouse | A nightly job that loads sales from three regional systems into a central warehouse |

ETL is worth knowing step by step. **Extract** pulls the data from the sources. **Transform** cleans, validates, standardizes, and deduplicates it. **Load** writes it to the target. A weakness at any step, such as a transform step that never checks record counts against the source, makes the loaded data unreliable.

Extractions also differ in how much they pull each time. A **full extraction** copies every record, which is simple and complete but slow for large tables. An **incremental extraction** pulls only the records added or changed since the last run, identified by a timestamp or by **change data capture**, which reads the database's own log of changes. Incremental runs are faster, but a record changed without updating its timestamp can be missed, so a periodic full extraction, or a comparison of record counts and totals with the source, is a useful check.

---

## Data Storage Types {/* #data-storage-types */}

Organizations store data differently depending on what they need to do with it:

| Storage Type | Description | Typical Use |
|---|---|---|
| **Data warehouse** | A central repository of structured, integrated data from many sources, organized for querying and reporting | Enterprise-wide reporting and analytics on historical data |
| **Data lake** | A large repository that holds raw data in its native format (structured tables, semi-structured files such as web logs, or unstructured documents and images) until it is needed | Storing large, varied data for exploration and machine learning |
| **Data mart** | A subset of a warehouse focused on one function or department | Faster, simpler reporting for finance, sales, or HR |

```mermaid
graph TD
    A["Source Systems<br/>(ERP, CRM, external data)"] -->|"ETL"| B["Data Warehouse<br/>(Structured, integrated)"]
    B --> C["Data Mart: Finance"]
    B --> D["Data Mart: Sales"]
    B --> E["Data Mart: HR"]
    A -->|"Raw ingestion"| F["Data Lake<br/>(Raw, unstructured)"]
```

**Example:** **Polar Inc.** consolidates data from its ERP system, its customer relationship management (CRM) system, and external market feeds in a data warehouse. The finance team works from a finance **data mart** that holds only the data it needs, so its queries run faster than they would against the whole warehouse.

The key contrast is when structure is imposed. A warehouse applies structure before data is loaded (cleaned, consistent, ready for reliable reporting). A lake stores data first and applies structure only when someone reads it (flexible, but less controlled).

---

## Database Schemas {/* #database-schemas */}

A **database schema** is the logical design of a database: which tables exist and how they relate. Data warehouses commonly use one of two designs, both built around a **fact table** that holds the measurements (sales amounts, quantities) and **dimension tables** that describe them (date, product, customer, store).

In a **star schema**, each dimension is a single table joined directly to the fact table, so the diagram looks like a star:

```mermaid
graph LR
    D["Date<br/>date_id, year,<br/>quarter, month"] --- F["Sales fact table<br/>date_id, product_id,<br/>customer_id, store_id,<br/>amount, quantity"]
    P["Product<br/>product_id,<br/>name, category"] --- F
    F --- C["Customer<br/>customer_id,<br/>name, region"]
    F --- S["Store<br/>store_id,<br/>name, city"]
```

In a **snowflake schema**, the dimension tables are themselves normalized into sub-tables. The product dimension, for example, might link to a separate category table instead of repeating the category name on every product row.

| Feature | Star Schema | Snowflake Schema |
|---|---|---|
| Dimension tables | Denormalized (some data repeated) | Normalized into sub-tables |
| Structure | Simpler, fewer tables | More tables and joins |
| Query speed | Faster (fewer joins) | Slower (more joins) |
| Storage and redundancy | More redundancy | Less redundancy, more efficient storage |

<MultipleChoice>

Polar Inc.'s data warehouse has a sales fact table joined directly to four dimension tables: date, customer, store, and product. The product dimension is a single table that repeats the category name and category manager on every product row. Which schema does the warehouse use, and what is its main advantage over the other common warehouse design, respectively?

- Snowflake schema; less redundant storage
  > Less redundancy is the snowflake schema's advantage, but Polar's product dimension is one denormalized table, so the design is a star schema. A snowflake schema would move the category into a table of its own.
- [o] Star schema; faster queries with fewer joins
  > Each dimension is a single table joined directly to the fact table, and repeating the category on each product row is denormalization. Fewer tables mean fewer joins, so queries run faster.
- Snowflake schema; faster queries with fewer joins
  > A snowflake schema normalizes dimensions into sub-tables, which adds joins and slows queries. Polar's dimensions are not normalized.
- Star schema; less redundant storage
  > The design is a star schema, but repeating the category on every product row adds redundancy rather than reducing it.

Both designs are built around a fact table of measurements and dimension tables that describe them. A star schema keeps each dimension in one denormalized table joined directly to the fact table, so queries need fewer joins and run faster, at the cost of some repeated data. A snowflake schema normalizes the dimensions into sub-tables, such as a separate category table, which reduces redundancy and storage but adds joins. Polar's product dimension repeats the category on every row, so the warehouse uses a star schema. The repetition is acceptable because a controlled ETL process loads the table and users do not edit it.

</MultipleChoice>

---

## The Data Life Cycle {/* #the-data-life-cycle */}

The blueprint defines the **data life cycle** as the span of the use of information, from creation, through active use and storage, to final disposition. Each stage needs its own controls:

| Stage | What Happens | Key Controls |
|---|---|---|
| **Creation or collection** | Data is generated internally or collected from outside sources | Input validation, authorization, data quality checks |
| **Storage** | Data is kept in databases, warehouses, or other repositories | Access controls, encryption, backup and recovery |
| **Active use** | Data is accessed, processed, analyzed, and shared | Access controls, processing integrity controls, audit trails, encryption in transit |
| **Archival** | Data no longer in active use but still required is moved to long-term storage | Retention policies, access controls, retrieval procedures |
| **Disposition** | Data no longer needed is destroyed | Secure deletion or destruction, documentation of destruction, adherence to retention schedules |

Someone has to decide what these controls are and see that they run. That is the job of **data governance**: the policies, roles, and standards that set how data is defined, classified, kept accurate, retained, and destroyed. Each important data set has a **data owner**, usually a business manager accountable for it (the controller for general ledger data, for example), who approves who may access it and how long it is kept. A **data steward** often looks after its definitions and quality day to day. When nobody owns a data set, its life-cycle controls tend to slip.

Disposition is the stage most often neglected. Deleting a file usually removes only the pointer to it, so the data can often be recovered until it is overwritten or the media is destroyed. The [Confidentiality and Privacy](../confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md) chapter covers secure destruction methods.

<MultipleChoice>

Grizzly Inc. is setting up data governance for its general ledger data. Under the new policy, one person will be accountable for that data set, including approving who may access it and how long it is kept. Who should fill this role?

- The data steward who maintains the field definitions and quality rules
  > A data steward looks after definitions and data quality day to day, but is not the person accountable for access and retention decisions.
- The database administrator who manages the ledger database
  > The database administrator runs the technology and carries out approved access changes, but the decision about who may see financial data belongs to the business.
- [o] The controller, as the data owner of the general ledger data
  > A data owner is the business manager accountable for a data set, who approves access to it and how long it is kept. For general ledger data, that is usually the controller.
- The internal auditor who tests the access and retention controls
  > Internal audit evaluates the controls independently. Owning the data would put the auditor in the position of auditing its own decisions.

Data governance sets the policies, roles, and standards for how data is defined, classified, kept accurate, retained, and destroyed. Each important data set has a data owner, usually a business manager, who is accountable for it and approves who may access it and how long it is kept; for general ledger data that is usually the controller. A data steward handles definitions and quality day to day, IT staff such as the database administrator carry out the owner's decisions, and internal audit evaluates the controls. When nobody owns a data set, its life-cycle controls tend to slip.

</MultipleChoice>

---

## Relational Database Structure {/* #relational-database-structure */}

A **relational database** stores data in **tables** of records (rows) and fields (columns), linked through **primary and foreign keys**. The blueprint asks you to examine a database's structure to see whether it applies data integrity rules (entity, referential, and domain integrity, enforced by constraints), uses a data dictionary that agrees with the schema and the data, and normalizes its data so that each fact is stored in one place. The [Relational Databases](./relational-databases.md) chapter teaches all three on a sample Bear Co. database, then works through the examination of a purchasing database with six planted problems.

---

## Structured Query Language (SQL) {/* #structured-query-language-sql */}

**Structured Query Language (SQL)** is the standard language for working with relational databases, and the usual way data is extracted from them. A query names the columns to return (`SELECT`), the tables to read (`FROM`, with `JOIN` to combine tables), the rows to keep (`WHERE`), how to group and total them (`GROUP BY` and `HAVING`, with aggregate functions such as `SUM` and `COUNT`), and how to sort the result (`ORDER BY`). String functions such as `UPPER` and `TRIM` clean text so values can be compared.

The blueprint asks you to examine a standard query and decide whether the data it retrieves is **relevant and complete**. That task has enough traps (inner joins that silently drop unmatched rows, `WHERE` conditions that skip missing values, date ranges that lose the last day of the period) that it has its own chapter, [SQL Queries](./sql-queries.md), which works through a sample database with the results of every query.

---

## Data Integration {/* #data-integration */}

**Data integration** combines data from different sources into one consistent view for analysis and decisions. The blueprint asks you to integrate data from different sources to support financial and operational analysis. The work is mostly about resolving differences:

| Challenge | Description |
|---|---|
| **Format differences** | The same data stored differently, such as dates as MM/DD/YYYY in one system and YYYY-MM-DD in another, or amounts in different currencies |
| **Duplicate records** | The same customer or vendor in several systems under different IDs or name spellings |
| **Data quality** | Missing values, errors, and out-of-date records |
| **Timing** | Sources updated on different schedules, so their figures do not agree at a given moment |
| **Meaning** | The same term defined differently, such as "revenue" in the sales system versus the general ledger |

Integration can be done by **ETL** into a central repository (the most common approach), by **data virtualization** (leaving the data in place and presenting a combined view), by **API integration** (systems exchanging data in real time), or by **manual consolidation** in spreadsheets, which carries the highest risk of error. Whatever the method, reconcile the integrated result back to the sources, for example by comparing record counts and control totals.

**Example:** **Panda Industries** wants 2025 gross margin by customer. Its online store system holds \$3,000,000 of 2025 sales and its ERP system holds \$7,000,000 of wholesale sales, for \$10,000,000 in total, which agrees with revenue in the general ledger. The two systems use different customer IDs and date formats, and 40 customers buy through both. The analyst converts the store's dates to the ERP format, builds a mapping table that links each store customer ID to its ERP customer number so that each of the 40 shared customers appears once, and then combines the data with product costs from the ERP system. Before anyone uses the margins, the analyst checks that the combined data set still totals \$10,000,000. If it showed \$9,800,000, the missing \$200,000 (perhaps sales to customers left out of the mapping table and dropped by an inner join) would have to be found first.

<MultipleChoice>

Bear Co. combines sales from its online store system and its ERP system to analyze margin by customer. Both extracts were taken after the books for Year 2 were closed, and the general ledger shows Year 2 sales of \$8,000,000. The analyst converts the store's dates to the ERP format, links each store customer ID to an ERP customer number through a mapping table, and combines the data with inner joins. The combined data set totals \$7,850,000. Which is the most likely cause of the difference?

- Customer names are spelled differently in the two systems
  > The data is linked through customer IDs and the mapping table, not through names. Spelling differences can create duplicate customer records, but they do not remove sales from the total.
- Sales to customers who buy through both channels were included twice in the data
  > Counting sales twice would make the combined total larger than the ledger's \$8,000,000, not smaller.
- The two systems update their data on different schedules
  > Timing differences matter when data is pulled during a period, but both extracts were taken after Year 2 was closed.
- [o] The inner join dropped store customers missing from the mapping table
  > An inner join keeps only rows with a match in both tables, so sales to any store customer missing from the mapping table fall out without warning, reducing the total.

Integrating data means resolving differences in format, duplicates, quality, timing, and meaning, and then reconciling the result to the sources. A combined total \$150,000 below the ledger means sales were lost, and the usual cause is an inner join through an incomplete mapping table. The analyst should list the store customers with no match (a left join from the store data to the mapping table, keeping the rows with no ERP customer number), add them to the mapping table, and rerun the integration until the total agrees with the ledger's \$8,000,000.

</MultipleChoice>

---

## Business Process Models {/* #business-process-models */}

A **business process model** is a diagram of the steps, decisions, documents, data, and people in a process. The blueprint names three notations: flowcharts, which show the sequence of steps and decisions; data flow diagrams (DFDs), which show how data moves among sources, processes, and data stores; and diagrams in Business Process Model and Notation (BPMN), which show the work of each role in its own lane. It asks you to investigate a model for improvements, such as redundant or re-keyed steps, missing controls, bottlenecks, and duties that should be separated. The [Business Process Models](./business-process-models.md) chapter explains each notation, gives a checklist for reading a model, and works a purchase-to-pay case from the documented process through a walkthrough to an improved design.

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Data extraction | Manual export, queries, APIs, and ETL, run as full or incremental extractions; ETL transforms and validates data before loading it |
| Storage types | Warehouses hold structured, integrated data; lakes hold raw data; marts are departmental subsets |
| Schemas | Star schemas are denormalized and fast; snowflake schemas are normalized and use less storage |
| Data life cycle | Creation, storage, use, archival, and disposition, each with its own controls, set through data governance and assigned to data owners |
| Relational databases | Entity, referential, and domain integrity; a data dictionary; normalization to 3NF; see [Relational Databases](./relational-databases.md) |
| SQL | Read queries for relevance and completeness; see [SQL Queries](./sql-queries.md) |
| Data integration | Resolve format, duplicate, quality, timing, and meaning differences, then reconcile to sources |
| Business process models | Flowcharts, DFDs, and BPMN diagrams; look for redundancy, missing controls, and bottlenecks; see [Business Process Models](./business-process-models.md) |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.** loads its data warehouse nightly from its ERP system through an ETL process. The finance team finds the same customer listed twice under slightly different names ("Bear Co." and "Bear Company"). At which ETL step should this be fixed?

2. **Polar Inc.** extracts journal entries from its ERP system each night, pulling only the entries whose LastModified timestamp is later than the previous run. A batch of corrections was made by a script that did not update LastModified. What happens to those corrections, and what check would catch the problem?

3. **Bear Co.** is considering a data lake alongside its data warehouse. What is the main difference between the two, and when is each more appropriate?

:::tip[Answers]

1. The **Transform** step. Transformation is where data is cleaned, standardized, and deduplicated, including matching records that refer to the same customer under different spellings.

2. The incremental extraction **misses the corrections**, because it recognizes changed records only by their timestamp, so the warehouse keeps the uncorrected entries. A periodic **full extraction**, or a comparison of record counts and control totals (such as total debits and credits by period) between the source and the extracted data, would reveal the difference. Change data capture, which reads the database's own log of changes, would have picked the corrections up.

3. A **data warehouse** holds structured data that has been cleaned and integrated before loading, which suits consistent, reliable financial reporting. A **data lake** holds raw data of any type in its native format and imposes structure only when the data is read, which suits storing large, varied data for exploratory analysis or machine learning.

:::
