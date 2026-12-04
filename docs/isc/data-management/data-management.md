# Data Management

Almost every audit procedure and management decision now starts with a data set: a trial balance exported from the ledger, a list of journal entries pulled with a query, or sales figures combined from three regional systems. If the extraction misses records, or the query filters out the wrong ones, every conclusion built on that data inherits the error. That is why the ISC exam asks CPAs to understand how data is extracted, stored, structured, queried, and combined.

This chapter follows data through its life: how it is extracted, where it is stored, how databases are structured, how the data life cycle is controlled, how SQL queries retrieve it (the subject of its own chapter, [SQL Queries](./sql-queries.md)), and how data from different sources is integrated. It finishes with business process models. The application tasks here are practical: you may be shown a database design or a SQL query and asked whether the result is reliable.

---

## Data Extraction Methods and Techniques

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

## Data Storage Types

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

## Database Schemas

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

---

## The Data Life Cycle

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

---

## Relational Database Structure

A **relational database** stores data in **tables** (also called relations). Each table has **rows** (records) and **columns** (fields), and tables are linked through shared key values. The blueprint asks you to examine a database to see whether it applies integrity rules, uses a data dictionary, and normalizes its data.

### Data Integrity Rules

| Integrity Type | Rule | Example |
|---|---|---|
| **Entity integrity** | Every table has a **primary key** (the column that uniquely identifies each row), and no primary key value may be null (empty) or duplicated | Every row in the Customers table has a unique, non-null CustomerID |
| **Referential integrity** | Every **foreign key** value must match a primary key value in the related table (or be null, if allowed) | Every CustomerID in the Orders table must exist in the Customers table |
| **Domain integrity** | Values in a column must fit the column's data type, format, and allowed values | An InvoiceDate column holds only valid dates; a State column holds only valid two-letter codes |

Referential integrity is the one that most often matters in an audit. Without it, an order can point to a customer who does not exist, and a query that joins the two tables may silently drop that order.

### Data Dictionary

A **data dictionary** is a central record of the metadata about a database: the tables and what they hold, each column's name, data type, and constraints, the primary and foreign key relationships, valid values and business rules, and who owns each data element. For an auditor it is the map of the database: it shows what each field means, which is essential before writing or reviewing a query.

### Normalization

**Normalization** organizes a database to reduce redundancy and protect integrity, by splitting tables so each fact is stored in one place:

| Normal Form | Rule | What It Eliminates |
|---|---|---|
| **First normal form (1NF)** | Each column holds a single (atomic) value; no repeating groups | Repeating groups |
| **Second normal form (2NF)** | 1NF, and every non-key column depends on the **whole** primary key | Partial dependencies |
| **Third normal form (3NF)** | 2NF, and every non-key column depends **only** on the primary key, not on another non-key column | Transitive dependencies |

**Example:** **Bear Co.**'s Employees table has the columns EmployeeID, EmployeeName, DepartmentID, and DepartmentName. DepartmentName depends on DepartmentID, not on EmployeeID, so the table is not in 3NF. If the Marketing department is renamed, every Marketing employee's row must be updated, and missing one leaves the data inconsistent. Moving DepartmentName to a separate Departments table, linked by DepartmentID, fixes the problem.

---

## Structured Query Language (SQL)

**Structured Query Language (SQL)** is the standard language for working with relational databases, and the usual way data is extracted from them. A query names the columns to return (`SELECT`), the tables to read (`FROM`, with `JOIN` to combine tables), the rows to keep (`WHERE`), how to group and total them (`GROUP BY` and `HAVING`, with aggregate functions such as `SUM` and `COUNT`), and how to sort the result (`ORDER BY`). String functions such as `UPPER` and `TRIM` clean text so values can be compared.

The blueprint asks you to examine a standard query and decide whether the data it retrieves is **relevant and complete**. That task has enough traps (inner joins that silently drop unmatched rows, `WHERE` conditions that skip missing values, date ranges that lose the last day of the period) that it has its own chapter, [SQL Queries](./sql-queries.md), which works through a sample database with the results of every query.

---

## Data Integration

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

---

## Business Process Models

A **business process model** is a diagram of the steps, decisions, data flows, and people in a process. The blueprint asks you to investigate one and identify improvements.

| Model Type | What It Shows | Typical Use |
|---|---|---|
| **Flowchart** | The sequence of steps, decision points, and document flows | Documenting transaction processing and control points |
| **Data flow diagram (DFD)** | How data moves among sources, processes, data stores, and destinations | Understanding inputs, outputs, and transformations |
| **BPMN diagram** | A process in Business Process Model and Notation, a standard notation of events, activities, gateways, and flows | Detailed modeling in a widely shared standard |

When reading a model, look for **redundant steps** that add no value, **manual steps** that could be automated, **missing controls** where an approval, validation, or reconciliation should occur, **bottlenecks** where work queues up, and **unnecessary handoffs** between people or systems, each of which adds delay and a chance for error.

**Example:** **Illini Entertainment**'s accounts payable model shows a clerk typing each vendor invoice into a spreadsheet, and a second clerk re-entering it from the spreadsheet into the ERP system. The double entry adds cost and error without adding control. Entering invoices directly in the ERP system, or capturing them with automated invoice processing, removes the redundant step.

---

## Summary

| Topic | Key Takeaway |
|---|---|
| Data extraction | Manual export, queries, APIs, and ETL, run as full or incremental extractions; ETL transforms and validates data before loading it |
| Storage types | Warehouses hold structured, integrated data; lakes hold raw data; marts are departmental subsets |
| Schemas | Star schemas are denormalized and fast; snowflake schemas are normalized and use less storage |
| Data life cycle | Creation, storage, use, archival, and disposition, each with its own controls, set through data governance and assigned to data owners |
| Relational databases | Entity, referential, and domain integrity; a data dictionary; normalization to 3NF |
| SQL | Read queries for relevance and completeness; see [SQL Queries](./sql-queries.md) |
| Data integration | Resolve format, duplicate, quality, timing, and meaning differences, then reconcile to sources |
| Business process models | Flowcharts, DFDs, and BPMN diagrams; look for redundancy, missing controls, and bottlenecks |

---

## Practice Questions

1. **Bear Co.** loads its data warehouse nightly from its ERP system through an ETL process. The finance team finds the same customer listed twice under slightly different names ("Bear Co." and "Bear Company"). At which ETL step should this be fixed?

2. **Polar Inc.**'s Orders table has the columns OrderID (the primary key), CustomerID, CustomerName, CustomerCity, and OrderTotal. Which normal form does the table violate, what problem can that cause, and how would you fix it?

3. **Bear Co.** is considering a data lake alongside its data warehouse. What is the main difference between the two, and when is each more appropriate?

:::tip[Answers]

1. The **Transform** step. Transformation is where data is cleaned, standardized, and deduplicated, including matching records that refer to the same customer under different spellings.

2. It violates **third normal form (3NF)**. CustomerName and CustomerCity depend on CustomerID, a non-key column, rather than on OrderID (a transitive dependency). Every order repeats the customer's details, so when a customer moves, every one of its order rows must be updated, and missing one leaves the data inconsistent. Move CustomerName and CustomerCity to a Customers table keyed by CustomerID, and keep CustomerID in Orders as a foreign key, with **referential integrity** enforced so that no order can point to a customer who does not exist.

3. A **data warehouse** holds structured data that has been cleaned and integrated before loading, which suits consistent, reliable financial reporting. A **data lake** holds raw data of any type in its native format and imposes structure only when the data is read, which suits storing large, varied data for exploratory analysis or machine learning.

:::
