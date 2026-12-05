---
uid: isc-relational-databases
---

# Relational Databases

Every ledger, subledger, and master file an auditor relies on sits in a database, and the database's design decides how far its data can be trusted. A well-designed relational database refuses an invoice for a customer who does not exist, will not let two invoices share a number, and keeps each customer's credit limit in one place. A poorly designed one accepts those errors quietly, and every report built on it inherits them.

The ISC blueprint tests this at the **Application** skill level: "Examine a relational database's structure to determine whether it applies data integrity rules, uses a data dictionary, and normalizes the data." The AUD blueprint asks for the vocabulary at the **Remembering and Understanding** level: "Explain the components of a relational database (e.g., tables, records, fields/ attributes, primary and foreign keys, normalization)." On the exam you may be shown a table layout, a list of constraints, an excerpt from a data dictionary, or a few sample rows, and asked what is wrong and what could go wrong because of it.

This chapter builds the vocabulary on a small Bear Co. sales database, the same one the [SQL Queries](./sql-queries.md) chapter queries. It then takes the blueprint's three tests in turn (integrity rules, the data dictionary, and normalization) and closes with a checklist, a worked examination of Polar Inc.'s purchasing database with six planted problems, and practice questions. Storage types, warehouse schemas, and the data life cycle are in [Data Management](./data-management.md).

---

## The Sample Database {/* #the-sample-database */}

**Bear Co.**, a wholesaler of camping gear, records its sales in four related tables. Customers and Invoices are the tables used throughout [SQL Queries](./sql-queries.md#the-sample-database), with the same rows.

**Customers**

| CustomerID | CustomerName | State | CreditLimit |
|---:|---|---|---:|
| 101 | Polar Inc. | IL | 50000 |
| 102 | Grizzly Inc. | NY | 60000 |
| 103 | Panda Industries | CA | 30000 |
| 104 | Kodiak Partners | IL | 20000 |
| 105 | Sun Bear Sporting | TX | NULL |

**Invoices**

| InvoiceID | CustomerID | InvoiceDate | Amount | Status |
|---:|---:|---|---:|---|
| 5001 | 101 | 2026-11-03 | 12000 | Paid |
| 5002 | 102 | 2026-11-15 | 45000 | Open |
| 5003 | 101 | 2026-12-02 | 18000 | Open |
| 5004 | 103 | 2026-12-10 | 9500 | Disputed |
| 5005 | 102 | 2026-12-18 | 30000 | Open |
| 5006 | 104 | 2026-12-31 | 7000 | Open |
| 5007 | 199 | 2026-12-20 | 4000 | Open |
| 5008 | 103 | 2027-01-04 | 6000 | Open |

Products lists what Bear Co. sells, and InvoiceLines records each product on each invoice. To keep the example short, only the lines of four invoices are shown.

**Products**

| ProductID | ProductName | ListPrice |
|---:|---|---:|
| 201 | Trail Tent | 400 |
| 202 | Sleeping Bag | 150 |
| 203 | Camp Stove | 80 |

**InvoiceLines**

| InvoiceID | ProductID | Quantity | UnitPrice |
|---:|---:|---:|---:|
| 5001 | 201 | 20 | 400 |
| 5001 | 203 | 50 | 80 |
| 5002 | 201 | 60 | 400 |
| 5002 | 202 | 140 | 150 |
| 5003 | 201 | 30 | 400 |
| 5003 | 202 | 40 | 150 |
| 5006 | 202 | 20 | 150 |
| 5006 | 203 | 50 | 80 |

The lines agree with the invoices: invoice 5001, for example, is 20 tents at \$400 plus 50 stoves at \$80, or \$12,000. The SQL chapter's two planted problems are still here, and this chapter explains where they come from: invoice 5007 points to customer 199, who does not exist, and Sun Bear Sporting's credit limit is NULL, meaning missing.

---

## Tables, Records, and Fields {/* #tables-records-and-fields */}

A relational database stores data in **tables**, each about one kind of thing. Each row is a **record** (one customer, one invoice), and each column is a **field**, also called an **attribute** (the customer's name, the invoice date). The exam may use any of these terms:

| Term | Also called | In the sample database |
|---|---|---|
| Table | Relation, file, entity (in diagrams) | Customers |
| Record | Row, tuple | Polar Inc.'s row |
| Field | Column, attribute | CreditLimit |

A relational table differs from a spreadsheet in two ways: every record has the same fields, and every field holds one value of one kind. A cell holding "20 tents and 50 stoves" is fine in a spreadsheet and wrong in a table, for reasons the section on normalization explains.

### Data Types {/* #data-types */}

Each field has a **data type**: `INTEGER` for whole numbers such as InvoiceID; `DECIMAL(12, 2)` for exact amounts of up to 12 digits, 2 of them after the decimal point; `VARCHAR(60)` for text of up to 60 characters; and `DATE` for dates. The type is the first integrity rule, because a value of the wrong type behaves wrongly. Stored as text, Bear Co.'s amounts would be compared character by character, so the largest invoice would appear to be \$9,500 ("9" comes after "4"), and a list sorted from largest to smallest would run 9500, 7000, 6000, 45000. Dates stored as text in the form 12/31/2025 sort by month, which puts December 2025 after January 2026. Money also belongs in an exact decimal type rather than a floating-point type (`FLOAT` or `REAL`), which stores many fractions only approximately.

<MultipleChoice>

Kodiak Corp.'s Payments table stores each payment's Amount in a `VARCHAR` field. An analyst sorts the payments on Amount in descending order to list the largest first, and the first row is a payment of \$900, though the table also holds payments of \$4,500 and \$12,000. What most likely explains the result?

- [o] Amount is stored as text, so values are compared character by character
  > As text, "900" sorts above "4500" and "12000" because its first character, 9, comes after 4 and 1. Amounts need a numeric type to sort by value.
- Amount has no `CHECK` constraint, so values outside the allowed range were saved
  > A `CHECK` constraint limits which values may be saved. It does not change how saved values are compared or sorted.
- The table has no primary key, so the rows came back in no particular order
  > `ORDER BY` decides the order of the result whatever the keys. A missing primary key allows duplicate or missing identifiers, not a missorted list.
- `DESC` is ignored on text fields, so the rows were sorted in ascending order
  > `DESC` works on text as it does on numbers. An ascending sort of these text values would put "12000" first, not "900".

The data type is the first integrity rule. Text is compared one character at a time from the left, so in descending order "900" comes first, then "4500", then "12000". Stored as a number, \$12,000 would come first. Every report built on the field inherits the problem, such as a list of the largest payments or a filter for payments over a threshold. Amounts belong in an exact decimal type such as `DECIMAL(12, 2)`, not text and not a floating-point type.

</MultipleChoice>

---

## Keys {/* #keys */}

### Primary and Candidate Keys {/* #primary-and-candidate-keys */}

A **primary key** is the field, or set of fields, whose value identifies exactly one record: CustomerID in Customers, InvoiceID in Invoices, ProductID in Products. It must be unique, and it must never be NULL, because a record with no identifier cannot be referred to.

When more than one field could do that job, each is a **candidate key**. In Products, ProductID and ProductName are both unique; for vendors, the vendor number and the taxpayer identification number (TIN) are another pair. The designer picks one candidate as the primary key. The others are **alternate keys**, and they should be declared `UNIQUE` so the database keeps them unique too.

### Foreign Keys {/* #foreign-keys */}

A **foreign key** is a field that holds the primary key of a record in another table, and it is how tables are linked. Invoices.CustomerID is a foreign key to Customers; InvoiceLines has two, InvoiceID and ProductID. The table that holds the primary key is the **parent**, and the table that holds the foreign key is the **child**. A foreign key need not be unique: Polar Inc.'s ID, 101, appears on two invoices.

### Composite Keys {/* #composite-keys */}

A **composite key** is a primary key made of two or more fields that identify a record only together. No single field in InvoiceLines is unique (invoice 5001 has two lines, and product 201 appears on three invoices), but the pair (InvoiceID, ProductID) is, so it is the table's primary key.

### Natural and Surrogate Keys {/* #natural-and-surrogate-keys */}

A **natural key** means something outside the system: a TIN, a Social Security number, a catalog code. A **surrogate key** is a number the system assigns that means nothing except "this record," such as CustomerID 101. Natural keys make poor primary keys. They can change (a vendor reorganizes and gets a new TIN), and changing a primary key means changing every foreign key that points to it. They can be missing when the record is created, such as a new vendor whose Form W-9 has not arrived. And some are confidential: an SSN used as the employee key is copied into every payroll and benefits table that refers to an employee. That is why most accounting systems use surrogate keys.

Surrogate keys have one weakness an auditor should know: they do not stop duplicates. Set up Polar Inc. twice and it gets two perfectly valid CustomerIDs, which is how duplicate vendor records lead to duplicate payments. The control is a `UNIQUE` constraint on the natural key, such as the vendor's TIN, alongside the surrogate primary key.

| Key | What it is | Example |
|---|---|---|
| Primary key | The chosen unique, non-null identifier | Customers.CustomerID |
| Candidate key | Any field or minimal set of fields that could be the primary key | ProductID or ProductName |
| Alternate key | A candidate key not chosen, declared `UNIQUE` | ProductName |
| Composite key | A key made of two or more fields | InvoiceLines (InvoiceID, ProductID) |
| Foreign key | A field holding another table's primary key | Invoices.CustomerID |
| Natural key | A key with meaning outside the system | A vendor's TIN |
| Surrogate key | A system-assigned number with no other meaning | CustomerID 101 |

<MultipleChoice>

Grizzly Inc.'s Vendors table uses VendorID, a number the system assigns, as its primary key, and also stores each vendor's name, address, and taxpayer identification number (TIN). An internal auditor finds that one supplier was set up twice, as VendorIDs 4410 and 4527, and that one of its invoices was paid once under each record. Which constraint would have prevented the duplicate record?

- A `NOT NULL` constraint on the vendor name field
  > `NOT NULL` requires a name, and both records had one. It does nothing to stop the same supplier from being entered twice.
- [o] A `UNIQUE` constraint on the TIN field
  > The TIN is a natural key that identifies the supplier itself. Declared `UNIQUE`, it would make the database refuse a second record with the same TIN.
- A `CHECK` constraint requiring VendorID to exceed 0
  > Both VendorIDs are valid positive numbers. A system-assigned key is unique by design, so no test on it can reveal that two records describe one supplier.
- A foreign key from the Payments table to Vendors
  > A foreign key ensures that each payment points to a vendor that exists. Both duplicate records exist, so both payments pass.

A surrogate key identifies a record, not the supplier behind it: enter the supplier twice and the system assigns two valid IDs, so entity integrity holds while the duplicate slips through. The control is a `UNIQUE` constraint on a natural key, here the TIN, alongside the surrogate primary key (with `NOT NULL` too, if every vendor must have a TIN). Duplicate vendor records are a classic route to duplicate payments, so the auditor would also have the records merged and look for other invoices paid under both.

</MultipleChoice>

---

## Relationships and Cardinality {/* #relationships-and-cardinality */}

A **relationship** links two tables through a foreign key, and its **cardinality** says how many records on each side can be linked to one record on the other. The sample database has all three kinds.

**One-to-many.** One customer has many invoices, and each invoice has one customer. This is the most common relationship, and the foreign key always goes in the table on the "many" side: Invoices carries CustomerID.

**Many-to-many.** An invoice includes many products, and a product appears on many invoices. A field in Invoices listing several products would break the one-value rule, so the database uses a **junction table** (also called a bridge or associative table) with one row for each pairing. InvoiceLines is Bear Co.'s junction table. It turns one many-to-many relationship into two one-to-many relationships, and it holds the facts about each pairing: the quantity and the price charged.

**One-to-one.** Each record on one side matches at most one record on the other. Bear Co. keeps each customer's sales tax resale certificate in a CustomerTax table whose primary key, CustomerID, is also a foreign key to Customers, so a customer can have only one row there. One-to-one tables usually exist to give some data its own access rights; here, only the tax department can change the certificates.

```mermaid
flowchart TB
    T["CustomerTax<br/>PK and FK: CustomerID"] ---|"1 to 1"| C["Customers<br/>PK: CustomerID"]
    C ---|"1 to many"| I["Invoices<br/>PK: InvoiceID<br/>FK: CustomerID"]
    I ---|"1 to many"| L["InvoiceLines<br/>PK: InvoiceID + ProductID<br/>FK: InvoiceID, ProductID"]
    P["Products<br/>PK: ProductID"] ---|"1 to many"| L
```

Entity-relationship (ER) diagrams draw the same links with symbols at the ends of each line. In the common crow's foot notation, the "many" end splits into three prongs, and a bar or a circle beside each end shows whether the link is required or optional. That minimum is a business rule too: every invoice must have a customer, so Invoices.CustomerID is `NOT NULL`, but a customer need not have invoices, as Sun Bear Sporting shows.

<MultipleChoice>

Panda Industries is designing a database to track time charged to projects. Each employee works on many projects, and each project has many employees. For each pairing, Panda wants to record the hours worked. How should the relationship between the Employees and Projects tables be implemented?

- Add a ProjectID foreign key to the Employees table
  > A single foreign key in Employees lets each employee belong to only one project. That is a one-to-many relationship, not many-to-many.
- Add Project1, Project2, and Project3 fields to the Employees table
  > Numbered columns are a repeating group, which breaks first normal form. An employee on a fourth project has nowhere to go, and there is no place for the hours.
- [o] Add a table whose key is the pair EmployeeID and ProjectID
  > This junction table turns the many-to-many relationship into two one-to-many relationships. Its composite key identifies each pairing, and it holds the facts about the pairing, such as the hours.
- Add an EmployeeID foreign key to the Projects table
  > A single foreign key in Projects lets each project have only one employee, a one-to-many relationship in the other direction.

A foreign key field holds one value, so a foreign key in either table could link each of its records to only one record in the other. A junction table solves it: EmployeeProjects, with the composite primary key (EmployeeID, ProjectID), each field a foreign key to its parent table, and a HoursWorked field. Each row is one employee on one project, so the hours, which depend on both, have a home. The design turns one many-to-many relationship into two one-to-many relationships, just as InvoiceLines does for invoices and products.

</MultipleChoice>

---

## Data Integrity Rules {/* #data-integrity-rules */}

**Data integrity rules** keep the data a database accepts complete, valid, and consistent. The blueprint asks whether the database *applies* them: whether each rule is written into the schema as a **constraint** that the database enforces on every insert and update, or is merely intended and left to users and programs.

### Entity Integrity {/* #entity-integrity */}

Every table has a primary key, and no primary key value is NULL or duplicated, so every record can be identified without ambiguity. Without it, two invoices could both be numbered 5003: a payment applied to "invoice 5003" could clear the wrong one, a sales total could count one of them twice, and an auditor selecting 5003 for testing would not know which document to ask for. With the key declared, the database rejects the second one. (This is SQLite's message; other products word it differently.)

```sql
INSERT INTO Invoices VALUES (5003, 102, '2026-12-05', 5000, 'Open');
-- Error: UNIQUE constraint failed: Invoices.InvoiceID
```

### Referential Integrity {/* #referential-integrity */}

Every foreign key value must match an existing record in the parent table, or be NULL where the design allows a missing link. Invoice 5007 shows what happens without it: a \$4,000 receivable from customer 199, whom the system does not know, with no credit limit to check and no address to send a statement to. It also vanishes from any report that joins invoices to customers, as the [SQL Queries](./sql-queries.md#inner-joins) chapter shows. A child record with no parent is called an **orphan**. An enforced foreign key refuses it:

```sql
INSERT INTO Invoices VALUES (5007, 199, '2026-12-20', 4000, 'Open');
-- Error: FOREIGN KEY constraint failed
```

### What Happens When a Parent Record Changes {/* #what-happens-when-a-parent-record-changes */}

Referential integrity can also be broken from the parent's side. The foreign key's **referential action** decides what happens when someone deletes a parent record that children still point to. Suppose the record being deleted is Polar Inc., which has two invoices totaling \$30,000:

| Action | What happens when Polar Inc. is deleted |
|---|---|
| `RESTRICT` or `NO ACTION` | The delete is refused while invoices point to customer 101 |
| `CASCADE` | Invoices 5001 and 5003 are deleted too, with their lines if those also cascade |
| `SET NULL` | Invoices 5001 and 5003 stay, with no CustomerID |
| `SET DEFAULT` | Invoices 5001 and 5003 are moved to a default customer |

For financial records, `RESTRICT` is the safe rule: customers, vendors, and accounts that have transactions should be deactivated, never deleted. `CASCADE` from Customers to Invoices would let one delete erase \$30,000 of sales, including the \$18,000 still owed on invoice 5003, and the audit trail with them. `SET NULL` leaves receivables with no customer, and it fails anyway when CustomerID is `NOT NULL`. Cascading has its proper place between a document and its own parts: deleting a draft invoice should delete its lines. Updates offer the same choices, and `ON UPDATE CASCADE` is the usual one: if customer 104 were renumbered 404, invoice 5006 would follow it automatically.

<MultipleChoice>

Bear Co.'s developers propose `ON DELETE CASCADE` for several foreign keys in its sales and purchasing database. For which foreign key are cascading deletes appropriate?

- Invoices.CustomerID, which refers to Customers
  > Cascading from Customers would let one delete erase a customer's invoices, including unpaid receivables, and their audit trail. Customers with history should be deactivated, with `RESTRICT` on the key.
- Payments.VendorID, which refers to Vendors
  > Deleting a vendor would erase its payment history, the evidence behind the company's disbursements. A key from a transaction to a master file calls for `RESTRICT`.
- InvoiceLines.ProductID, which refers to Products
  > Deleting a product would erase every invoice line on which it was sold, changing past invoices. Products that have sold should be deactivated, not deleted.
- [o] InvoiceLines.InvoiceID, which refers to Invoices
  > Invoice lines are parts of their invoice and mean nothing without it, so deleting a draft invoice should delete its lines. Cascading belongs between a document and its own parts.

The referential action decides what happens to child records when a parent is deleted. Between a master file and the transactions that refer to it (customers and invoices, vendors and payments, products and invoice lines), `RESTRICT` is the safe rule: the delete is refused, the master record is deactivated instead, and the audit trail survives. `CASCADE` fits only where the child is part of the parent, such as an invoice's lines: deleting a draft invoice should take its lines with it.

</MultipleChoice>

### Domain Integrity {/* #domain-integrity */}

Every value must belong to its field's **domain**: the values that make sense for it, defined by data type, size, format, allowed values or range, and whether it may be empty. Beyond the data type, two constraints apply the rule. `NOT NULL` requires a value; an invoice with no date cannot be assigned to a period and escapes every cutoff test. `CHECK` tests each value against a condition, such as `CHECK (Amount > 0)` or `CHECK (Status IN ('Open', 'Paid', 'Disputed'))`. Without the status check, a clerk can type "Pd," and the invoice drops out of every report that filters on the recognized statuses.

A `CHECK` rejects a value only when its condition is false. For a NULL the condition is unknown, so the value passes: `CHECK (CreditLimit >= 0)` stops a negative credit limit but lets Sun Bear Sporting's NULL through. Only `NOT NULL` stops a missing value.

<MultipleChoice>

Polar Inc.'s data dictionary says every vendor must have a payment term, stated as a number of days from 0 to 90. The Vendors table declares the field as `PaymentDays INTEGER CHECK (PaymentDays BETWEEN 0 AND 90)`, with no other constraint on it. Which new vendor record would the database accept even though it breaks the dictionary's rule?

- A vendor with payment terms of 120 days
  > 120 is outside the range, so the `CHECK` condition is false and the database rejects the record.
- [o] A vendor with no payment terms entered
  > A missing value is NULL, and a `CHECK` condition on NULL is unknown rather than false, so the record passes. Only a `NOT NULL` constraint would stop it.
- A vendor with payment terms of 0 days
  > Zero is within the range and meets the dictionary's rule, so the record is accepted and breaks nothing.
- A vendor with payment terms of 90 days
  > `BETWEEN` includes both endpoints, so 90 meets the condition and the dictionary's rule.

A `CHECK` constraint applies domain integrity by rejecting a value only when its condition is false. A NULL makes the condition unknown, so it passes. The dictionary says the payment term is required, so the schema should also declare it `NOT NULL`: `PaymentDays INTEGER NOT NULL CHECK (PaymentDays BETWEEN 0 AND 90)`. Until it does, vendors can be saved with no payment term, and anything that schedules payments from the term has nothing to work with.

</MultipleChoice>

### Constraints in the Schema {/* #constraints-in-the-schema */}

Each rule becomes one or more constraints in the table definitions, with `UNIQUE` doing for alternate keys what the primary key does for the main one:

| Constraint | Rule it applies | Accounting error it prevents |
|---|---|---|
| `PRIMARY KEY` | Entity integrity | Two invoices with one number, one counted twice or paid against the other |
| `FOREIGN KEY` (`REFERENCES`) | Referential integrity | An invoice billed to a customer that does not exist |
| `NOT NULL` | Domain integrity | An invoice with no date, which escapes period cutoff |
| `CHECK` | Domain integrity | A negative invoice amount, or a status typed as "Pd" |
| `UNIQUE` | Uniqueness of an alternate key | The same vendor set up twice, so one invoice can be paid to each record |
| Data type | Domain integrity | Amounts stored as text that sort wrongly; dates that cannot be compared |

Here is the sample database with every rule written in. It is a fuller version of the Invoices definition in [SQL Queries](./sql-queries.md#commands-that-change-data-or-structure), and it runs as shown in SQLite:

```sql
CREATE TABLE Customers (
  CustomerID   INTEGER PRIMARY KEY,
  CustomerName VARCHAR(60) NOT NULL,
  State        CHAR(2) NOT NULL,
  CreditLimit  DECIMAL(12, 2) CHECK (CreditLimit >= 0)
);

CREATE TABLE Invoices (
  InvoiceID   INTEGER PRIMARY KEY,
  CustomerID  INTEGER NOT NULL REFERENCES Customers (CustomerID)
                ON DELETE RESTRICT ON UPDATE CASCADE,
  InvoiceDate DATE NOT NULL,
  Amount      DECIMAL(12, 2) NOT NULL CHECK (Amount > 0),
  Status      VARCHAR(10) NOT NULL CHECK (Status IN ('Open', 'Paid', 'Disputed'))
);

CREATE TABLE Products (
  ProductID   INTEGER PRIMARY KEY,
  ProductName VARCHAR(40) NOT NULL UNIQUE,
  ListPrice   DECIMAL(12, 2) NOT NULL CHECK (ListPrice > 0)
);

CREATE TABLE InvoiceLines (
  InvoiceID INTEGER NOT NULL REFERENCES Invoices (InvoiceID) ON DELETE CASCADE,
  ProductID INTEGER NOT NULL REFERENCES Products (ProductID) ON DELETE RESTRICT,
  Quantity  INTEGER NOT NULL CHECK (Quantity > 0),
  UnitPrice DECIMAL(12, 2) NOT NULL CHECK (UnitPrice > 0),
  PRIMARY KEY (InvoiceID, ProductID)
);

CREATE TABLE CustomerTax (
  CustomerID        INTEGER PRIMARY KEY REFERENCES Customers (CustomerID),
  ResaleCertificate VARCHAR(20) NOT NULL UNIQUE,
  ExpiresOn         DATE NOT NULL
);
```

With foreign key enforcement on, this design refuses invoice 5007, a duplicate invoice number, a missing date, a negative amount, a status of "Pd," a second product named Trail Tent, and a line with a quantity of zero. It accepts Sun Bear Sporting's NULL credit limit, for the reason just given.

### Declared Is Not the Same as Enforced {/* #declared-is-not-the-same-as-enforced */}

Reading the table definitions is not enough, because a declared rule may not be applied. Administrators can disable foreign key and check constraints, usually to speed up a bulk load or a migration, and some databases let a constraint be added or re-enabled without checking the rows already in the table. SQLite, the database built into many applications, does not enforce foreign keys at all unless each connection turns enforcement on (`PRAGMA foreign_keys = ON`); with it off, Bear Co.'s Invoices table accepts invoice 5007 despite its `REFERENCES` clause. Other systems enforce rules only in the application: the order entry screen checks that the customer exists, but an import, an interface, or a direct `INSERT` by an administrator never passes through that screen.

So test the data as well as the design. This orphan check, the left join the SQL chapter uses to [find unmatched records](./sql-queries.md#left-joins-and-finding-unmatched-records), should return nothing in a database that applies referential integrity:

```sql
SELECT i.InvoiceID, i.CustomerID, i.Amount
FROM Invoices AS i
LEFT JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE c.CustomerID IS NULL;
```

Against Bear Co.'s data it returns invoice 5007 (customer 199, \$4,000), which proves that, whatever the schema says, the rule was not applied when that invoice was saved. Similar short queries test the other rules: `GROUP BY` the key with `HAVING COUNT(*) > 1` for duplicate keys, `IS NULL` for missing required values, and `SELECT DISTINCT` on a coded field to compare its values with the allowed list.

<MultipleChoice>

Panda Industries' schema declares `CustomerID INTEGER NOT NULL REFERENCES Customers (CustomerID) ON DELETE RESTRICT` in its Invoices table. An auditor runs this query against the live data:

```sql
SELECT i.InvoiceID, i.CustomerID, i.Amount
FROM Invoices AS i
LEFT JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE c.CustomerID IS NULL;
```

It returns three invoices. What is the most likely explanation?

- The query lists customers with no invoices, which the design allows
  > The query starts from Invoices and keeps the invoices with no matching customer. Finding customers with no invoices would need the tables the other way around.
- [o] Foreign key enforcement was off when those invoices were saved
  > Orphans behind a declared foreign key mean the rule was not applied when the rows were saved, for example because enforcement was switched off for a bulk load or never turned on.
- The three invoices have no CustomerID, which the left join reports as unmatched
  > CustomerID is declared `NOT NULL`, so an invoice with no CustomerID would have been refused. These invoices carry a CustomerID that has no match in Customers.
- Deleting the customers cascaded, leaving their invoices without a parent
  > The key uses `RESTRICT`, which refuses to delete a customer that has invoices. Even a cascade would have deleted the invoices with the customers, leaving no orphans.

A left join from Invoices to Customers, keeping the rows where the customer side is NULL, lists orphans: invoices whose CustomerID matches no customer. A declared foreign key shows what the designer intended; orphans in the data show that the rule was not applied when those rows were saved. Typical causes are enforcement switched off for a migration or bulk load, a constraint added without checking the rows already in the table, or, in SQLite, foreign key enforcement never turned on. The auditor would investigate the three invoices (are the customers real?), have enforcement turned on, and run the orphan check on every relationship.

</MultipleChoice>

---

## The Data Dictionary {/* #the-data-dictionary */}

A **data dictionary** is a catalog of **metadata**, or data about the data: for every table and field, what it means, how it is stored, what values it may hold, and who is responsible for it. It lets someone who did not design the database read it correctly. For an examiner it is also the standard: it states what the database is *supposed* to enforce, so both the schema and the data are tested against it.

### What a Data Dictionary Records {/* #what-a-data-dictionary-records */}

| Element | What it records | Example: Invoices.Amount |
|---|---|---|
| Name | The field and its table | Invoices.Amount |
| Description | The business meaning, in plain words | Invoice total before sales tax, in U.S. dollars |
| Type and size | Data type, length, and precision | Decimal, 12 digits, 2 after the point |
| Allowed values | Range, list, or format, and whether it may be empty | Greater than 0; required |
| Key status | Primary, foreign (and to which table), or alternate key | None |
| Source | The system, screen, or calculation that supplies it | Sum of the invoice's lines |
| Owner | Who is accountable for the data and approves changes | Controller |

Many dictionaries also record a default value, a sensitivity classification, a retention period, and the data steward.

The technical half of this (names, types, keys, and constraints) is kept by the database itself in its **system catalog**, which updates automatically whenever the structure changes and in many databases can be queried through views such as `INFORMATION_SCHEMA.COLUMNS`. A dictionary built on the catalog is called **active**. The business half (meaning, source, and owner) usually sits in a separately maintained document or tool, a **passive** dictionary, which drifts from the schema whenever someone changes a field without updating it. Updating the dictionary should be a required step in [change management](../information-systems/change-management.md).

<MultipleChoice>

Kodiak Corp. documents the meaning, source, and owner of each database field in a spreadsheet that the IT department updates by hand. A developer adds a DiscountCode field to the Invoices table, and six months later the spreadsheet still does not mention it. Which statement best describes the situation?

- [o] The spreadsheet is a passive dictionary, so updating it should be part of change management
  > A dictionary kept apart from the database does not change when the schema does, so it drifts unless every structural change includes updating it.
- The spreadsheet is an active dictionary, so the database should have updated it automatically
  > An active dictionary is built on the database's own system catalog, which updates itself. A spreadsheet kept by hand is a passive dictionary.
- The system catalog records each field's business meaning, so the spreadsheet is not needed
  > The system catalog records technical metadata such as names, types, keys, and constraints. The business meaning, source, and owner still have to be written down elsewhere.
- The new field breaks referential integrity, so the database should have refused to add it
  > Referential integrity governs foreign key values, not new fields. The database accepts the field; the problem is that nobody documented it.

A data dictionary holds the metadata for every field. The technical half (names, types, keys, and constraints) is in the database's system catalog, which updates itself, so a dictionary built on it is active. The business half (meaning, source, and owner) usually sits in a separately maintained document or tool, a passive dictionary, which drifts whenever the structure changes without it. The control is to make updating the dictionary a required step of change management and to compare the dictionary with the schema from time to time. Until then, no one has written down what DiscountCode means or who owns it.

</MultipleChoice>

### A Sample Dictionary {/* #a-sample-dictionary */}

These are Bear Co.'s entries for the Invoices table, which the controller owns:

| Field | Type | Key | Required | Allowed values | Source |
|---|---|---|---|---|---|
| InvoiceID | Integer | Primary | Yes | Assigned in sequence | Billing |
| CustomerID | Integer | Foreign, to Customers | Yes | Must exist in Customers | Order entry |
| InvoiceDate | Date | None | Yes | Date the goods shipped | Shipping |
| Amount | Decimal(12, 2) | None | Yes | Greater than 0; equals the sum of the lines | Calculated |
| Status | Text, 10 | None | Yes | Open, Paid, Disputed | Cash application |

The InvoiceDate entry does real work. It says the date is the shipping date, which tells an auditor that this is the field to use in a revenue cutoff test.

### How an Examiner Uses the Dictionary {/* #how-an-examiner-uses-the-dictionary */}

The examiner reads the dictionary against the schema and against the data, and each comparison finds a different kind of problem.

**Dictionary against schema.** Each rule in the dictionary should appear as a constraint. CustomerID is required and must exist in Customers, so the schema should show `NOT NULL` and `REFERENCES Customers`; Status allows three values, so there should be a `CHECK` or a lookup table of valid statuses. A dictionary rule with no constraint behind it is a rule nobody enforces, and a field in the schema that the dictionary does not describe is one whose meaning nobody has written down.

**Dictionary against data.** Query for values the dictionary forbids. `SELECT DISTINCT Status` should return only the three statuses, `WHERE Amount <= 0 OR Amount IS NULL` should return nothing, the orphan check should return nothing (here it returns invoice 5007), and each Amount should equal the sum of its lines, which the denormalization section below tests.

**Schema against data.** A constraint that the data still breaks was disabled, was added without checking the old rows, or was never enforced.

The dictionary is also the auditor's guide before any query: which date drives cutoff, whether amounts are signed, what each code means, and whom to ask. Reading it is the second step of the checklist in [SQL Queries](./sql-queries.md#examining-a-query-for-relevance-and-completeness).

---

## Normalization {/* #normalization */}

**Normalization** organizes fields into tables so that each fact is stored in exactly one place. It works by finding fields that describe something other than the record they sit in and moving them to a table of their own. Each **normal form** removes one kind of misplaced field, and the test to remember is the old one: every non-key field must depend on *the key, the whole key, and nothing but the key*.

### Anomalies: Why Normalize {/* #anomalies-why-normalize */}

Before its current system, Bear Co. tracked sales in a spreadsheet with one row per invoice. These are the rows for four invoices (the dates and statuses are left out to save space):

| InvoiceID | CustomerID | CustomerName | CreditLimit | Items |
|---:|---:|---|---:|---|
| 5001 | 101 | Polar Inc. | 40000 | 201 Trail Tent, 20 at \$400; 203 Camp Stove, 50 at \$80 |
| 5002 | 102 | Grizzly Inc. | 60000 | 201 Trail Tent, 60 at \$400; 202 Sleeping Bag, 140 at \$150 |
| 5003 | 101 | Polar Inc. | 50000 | 201 Trail Tent, 30 at \$400; 202 Sleeping Bag, 40 at \$150 |
| 5006 | 104 | Kodiak Partners | 20000 | 202 Sleeping Bag, 20 at \$150; 203 Camp Stove, 50 at \$80 |

Storing everything in one table invites three kinds of **anomaly**:

- **Update anomaly.** A fact stored on several rows must be changed on all of them. Polar Inc.'s credit limit was raised from \$40,000 to \$50,000, and only the newer row shows it, so the file now gives two answers.
- **Insert anomaly.** A fact cannot be recorded until an unrelated fact exists. Sun Bear Sporting, an approved customer with no invoices yet, has no row to hold its credit limit.
- **Delete anomaly.** Deleting one fact destroys another. Delete invoice 5006, Kodiak Partners' only invoice, because it was voided, and the file no longer knows that Kodiak exists.

<MultipleChoice>

Before moving to a relational database, Grizzly Inc. kept its consulting billings in a single table with one row per billing, and each row repeated the client's name, address, and payment terms. A new client's only billing was canceled, and when a clerk deleted the row, Grizzly also lost the client's address and payment terms. Which problem does this illustrate?

- An update anomaly
  > An update anomaly arises when a fact stored on several rows is changed on some of them but not all. Here a fact was lost through a deletion.
- An insert anomaly
  > An insert anomaly arises when a fact cannot be recorded until an unrelated fact exists, such as a client with no billings yet. Here the client's details were recorded and then lost.
- [o] A delete anomaly
  > Deleting one fact, the billing, also destroyed other facts, the client's details, because the client had no record of its own apart from its billings.
- An orphan record
  > An orphan is a child record whose foreign key points to a parent that does not exist. Nothing here is left pointing to a missing parent; the client's details are simply gone.

Storing facts about different things in one table invites three anomalies: update (a fact repeated on several rows changed in only some), insert (a fact that cannot be recorded until an unrelated one exists), and delete (removing one fact destroys another). Grizzly's table holds facts about clients and facts about billings, so deleting the client's only billing deleted the client too. Normalizing fixes it: the client's details move to a Clients table keyed by a client ID, which stays in the billings table as a foreign key, and canceling a billing leaves the client in Clients.

</MultipleChoice>

### First Normal Form {/* #first-normal-form */}

A table is in **first normal form (1NF)** when every field holds a single, atomic value, there are no repeating groups, and each row is identified by a key. The Items column holds several products in one cell. Numbered columns such as Product1, Qty1, Product2, Qty2 are the same problem in another shape: the third product has nowhere to go. The fix is one row per invoice line, identified by the composite key (InvoiceID, ProductID):

| InvoiceID | ProductID | ProductName | Quantity | UnitPrice | CustomerID | CustomerName | CreditLimit |
|---:|---:|---|---:|---:|---:|---|---:|
| 5001 | 201 | Trail Tent | 20 | 400 | 101 | Polar Inc. | 40000 |
| 5001 | 203 | Camp Stove | 50 | 80 | 101 | Polar Inc. | 40000 |
| 5002 | 201 | Trail Tent | 60 | 400 | 102 | Grizzly Inc. | 60000 |
| 5002 | 202 | Sleeping Bag | 140 | 150 | 102 | Grizzly Inc. | 60000 |
| 5003 | 201 | Trail Tent | 30 | 400 | 101 | Polar Inc. | 50000 |
| 5003 | 202 | Sleeping Bag | 40 | 150 | 101 | Polar Inc. | 50000 |
| 5006 | 202 | Sleeping Bag | 20 | 150 | 104 | Kodiak Partners | 20000 |
| 5006 | 203 | Camp Stove | 50 | 80 | 104 | Kodiak Partners | 20000 |

The table can now be queried, but the redundancy is worse: Polar Inc.'s name and credit limit appear on four rows, and Trail Tent on three.

### Second Normal Form {/* #second-normal-form */}

A table is in **second normal form (2NF)** when it is in 1NF and every non-key field depends on the *whole* primary key. A field that depends on only part of a composite key is a **partial dependency**. A table with a single-field key cannot have one, so it is in 2NF as soon as it is in 1NF. To test each field, ask what you need to know to determine it:

| Field | Determined by | Dependency |
|---|---|---|
| Quantity, UnitPrice | InvoiceID and ProductID | On the whole key |
| ProductName | ProductID alone | Partial |
| CustomerID | InvoiceID alone | Partial |
| CustomerName, CreditLimit | InvoiceID alone, through CustomerID | Partial |

Each partial dependency moves to a table keyed by the part it depends on, so the 1NF table splits into three:

| Table | Primary key | Other fields | Rows |
|---|---|---|---:|
| InvoiceLines | InvoiceID, ProductID | Quantity, UnitPrice | 8 |
| Products | ProductID | ProductName | 3 |
| Invoices | InvoiceID | CustomerID, CustomerName, CreditLimit | 4 |

Products now stores each name once, and it can hold a product before the product sells. UnitPrice stays in InvoiceLines, even though it looks like a copy of the product's price, because it is a different fact: the price charged on this invoice. If the tent's list price rises to \$420 next year, invoices 5001 to 5003 must still show the \$400 that was billed.

### Third Normal Form {/* #third-normal-form */}

A table is in **third normal form (3NF)** when it is in 2NF and no non-key field depends on another non-key field. A chain such as InvoiceID determining CustomerID, and CustomerID determining CustomerName and CreditLimit, is a **transitive dependency**, and the 2NF Invoices table still has one:

| InvoiceID | CustomerID | CustomerName | CreditLimit |
|---:|---:|---|---:|
| 5001 | 101 | Polar Inc. | 40000 |
| 5002 | 102 | Grizzly Inc. | 60000 |
| 5003 | 101 | Polar Inc. | 50000 |
| 5006 | 104 | Kodiak Partners | 20000 |

The fix moves the customer fields to a Customers table keyed by CustomerID and leaves CustomerID in Invoices as a foreign key. Doing so forces the question the spreadsheet hid: Polar Inc. has two credit limits, and a table keyed by CustomerID can hold only one. The credit file says \$50,000, so that is the value that goes into Customers. The result is four tables in 3NF:

| Table | Primary key | Other fields | Rows |
|---|---|---|---:|
| Customers | CustomerID | CustomerName, CreditLimit | 3 |
| Invoices | InvoiceID | CustomerID (foreign key) | 4 |
| Products | ProductID | ProductName | 3 |
| InvoiceLines | InvoiceID, ProductID | Quantity, UnitPrice | 8 |

These are the sample database's tables; the live versions also carry the fields left out above (state, date, status, and list price). Polar Inc.'s credit limit is now stored once instead of four times, customers and products can exist before they have sales, and voiding Kodiak's invoice leaves Kodiak in Customers. Nothing was lost: joining the four tables on their keys rebuilds all eight rows of the 1NF table, which makes the split **lossless**. Higher normal forms exist (Boyce-Codd, fourth, and fifth normal form deal with rarer dependencies), but 3NF is the usual target for a transaction system and for exam questions.

<MultipleChoice>

Kodiak Corp.'s Employees table has the primary key EmployeeID and the fields EmployeeName, HireDate, DepartmentID, and DepartmentName. Every field holds a single value. Which normal form, if any, does the table violate?

- None, because DepartmentName is a foreign key and may repeat
  > Only DepartmentID is a foreign key. DepartmentName describes the department, not the employee, so storing it on every employee row is redundancy.
- First normal form, because DepartmentName repeats on many rows
  > First normal form requires single values and no repeating groups within a row. Every field here holds one value, so the table is in 1NF; repetition across rows is a question for the higher forms.
- Second normal form, because DepartmentName depends on part of the key
  > A partial dependency needs a composite key. With the single-field key EmployeeID, the table is in 2NF as soon as it is in 1NF.
- [o] Third normal form, because DepartmentName depends on DepartmentID
  > EmployeeID determines DepartmentID, and DepartmentID determines DepartmentName, so DepartmentName depends on a non-key field. That transitive dependency breaks 3NF.

Work up the forms. The table is in 1NF, since every field holds one value and the key identifies each row. It is in 2NF, because a partial dependency needs a composite key and EmployeeID is a single field. It fails 3NF, because DepartmentName depends on DepartmentID, another non-key field: a transitive dependency. Renaming a department would mean changing every one of its employees' rows. The fix moves DepartmentName to a Departments table keyed by DepartmentID and keeps DepartmentID in Employees as a foreign key.

</MultipleChoice>

### When Denormalization Is Deliberate {/* #when-denormalization-is-deliberate */}

**Denormalization** stores some data redundantly on purpose, usually to make reading faster. A data warehouse's star schema keeps each dimension in one wide table so that reports need fewer joins (the [Database Schemas](./data-management.md#database-schemas) section of Data Management compares star and snowflake designs). Because those tables are loaded by a controlled ETL process and are not edited by users, the anomalies that come from changing one fact in several places do not arise.

Transaction systems use deliberate redundancy too. Bear Co.'s Invoices table stores Amount, the invoice total, even though the lines already determine it, so that statements and agings do not have to add up lines every time. A stored total is safe only if it stays equal to its parts, and the examiner tests that with a reconciliation:

```sql
SELECT i.InvoiceID, i.Amount, SUM(l.Quantity * l.UnitPrice) AS LineTotal
FROM Invoices AS i
JOIN InvoiceLines AS l ON l.InvoiceID = i.InvoiceID
GROUP BY i.InvoiceID, i.Amount
HAVING i.Amount <> SUM(l.Quantity * l.UnitPrice);
```

For the four invoices with lines, it returns no rows. (It uses an inner join, so a complete test also looks for invoices with no lines at all.) When you find redundancy, the question is not "is this normalized?" but "is it deliberate, documented in the dictionary, and reconciled?" The same repetition that is sound in a read-only warehouse table is an anomaly waiting to happen in a table that clerks edit.

---

## Examining a Database's Structure {/* #examining-a-databases-structure */}

The blueprint task combines the three tests. Work through them in this order:

1. **Gather the evidence:** the schema (table definitions or a catalog listing), the data dictionary, an ER diagram if one exists, and read access to the data.
2. **Entity integrity.** Does every table declare a primary key? Query for duplicate and NULL keys.
3. **Referential integrity.** Is every relationship a declared foreign key, and is enforcement on? Query for orphans with a left join, and check the delete rules: `CASCADE` from a master file to financial transactions is a red flag.
4. **Domain integrity.** Do the types fit? Are required fields `NOT NULL`, alternate keys `UNIQUE`, and allowed values enforced by `CHECK` or a lookup table? Query for values outside the rules.
5. **Data dictionary.** Does it exist, cover every field, agree with the schema, and name an owner for each table? Are its updates part of change management?
6. **Normalization.** Look for fields holding lists, numbered repeating columns, fields that depend on part of a composite key, and fields that describe another non-key field. Ask whether each redundancy is deliberate, documented, and reconciled.
7. **Conclude.** For each problem, state the rule it breaks, the error it allows, whether that error has already happened, and the fix: correct the data, then add the constraint or change the design so it cannot recur.

---

## Example: Examining Polar Inc.'s Purchasing Database {/* #example-examining-polar-incs-purchasing-database */}

**Polar Inc.** moved its purchasing system to a new database during the year, and its internal auditor examines the structure before relying on the system's reports. Polar's policy requires the purchasing manager's approval for any purchase order (PO) of \$15,000 or more; below that, the buyer's own approval is enough. The auditor receives the schema, an excerpt from the data dictionary, and sample rows. Six problems are planted in them. Try to find them before reading the solution.

### The Schema {/* #the-schema */}

```sql
CREATE TABLE Vendors (
  VendorID     INTEGER PRIMARY KEY,
  VendorName   VARCHAR(60) NOT NULL,
  TaxID        CHAR(10),
  BankAccount1 VARCHAR(20),
  BankAccount2 VARCHAR(20)
);

CREATE TABLE PurchaseOrders (
  PONumber  INTEGER,
  VendorID  INTEGER NOT NULL REFERENCES Vendors (VendorID),
  PODate    DATE NOT NULL,
  BuyerID   INTEGER NOT NULL,
  BuyerName VARCHAR(40)
);

CREATE TABLE POLines (
  PONumber   INTEGER NOT NULL,
  LineNumber INTEGER NOT NULL,
  ItemCode   VARCHAR(12) NOT NULL,
  Quantity   INTEGER NOT NULL,
  UnitCost   DECIMAL(12, 2) NOT NULL,
  PRIMARY KEY (PONumber, LineNumber)
);
```

### The Data Dictionary (Excerpt) {/* #the-data-dictionary-excerpt */}

| Field | Type | Key | Required | Rule |
|---|---|---|---|---|
| Vendors.VendorID | Integer | Primary | Yes | Assigned by the system |
| Vendors.TaxID | Text, 10 | Alternate | Yes | Format NN-NNNNNNN; one vendor record per TIN |
| Vendors.BankAccount1, BankAccount2 | Text, 20 | None | No | Accounts for payments; changes approved by the treasurer |
| PurchaseOrders.PONumber | Integer | Primary | Yes | Assigned by the system in sequence |
| PurchaseOrders.VendorID | Integer | Foreign, to Vendors | Yes | Must be an approved vendor |
| PurchaseOrders.BuyerID | Integer | None | Yes | Employee number of the buyer |
| PurchaseOrders.BuyerName | Text, 40 | None | No | Buyer's name |
| POLines.Quantity | Integer | None | Yes | Whole number greater than 0 |
| POLines.UnitCost | Decimal(12, 2) | None | Yes | Agreed price per unit |

### Sample Rows {/* #sample-rows */}

**Vendors**

| VendorID | VendorName | TaxID | BankAccount1 | BankAccount2 |
|---:|---|---|---|---|
| 210 | Arctic Paper Co. | 36-1234567 | 1001-22 | NULL |
| 220 | Glacier Freight | 36-7654321 | 2002-35 | NULL |
| 230 | Tundra Supply | 36-5550001 | 3003-41 | 4004-58 |
| 240 | Tundra Supply Inc. | 36-5550001 | 5005-63 | NULL |

**PurchaseOrders**

| PONumber | VendorID | PODate | BuyerID | BuyerName |
|---:|---:|---|---:|---|
| 7001 | 210 | 2026-10-02 | 31 | Dana Cole |
| 7002 | 220 | 2026-10-09 | 32 | Sam Ortiz |
| 7003 | 230 | 2026-10-15 | 31 | Dana Cole |
| 7003 | 220 | 2026-10-16 | 32 | Sam Ortiz |
| 7004 | 260 | 2026-10-20 | 31 | D. Cole |
| 7005 | 240 | 2026-10-28 | 32 | Sam Ortiz |

**POLines**

| PONumber | LineNumber | ItemCode | Quantity | UnitCost |
|---:|---:|---|---:|---:|
| 7001 | 1 | PAPER-A4 | 200 | 25.00 |
| 7002 | 1 | FREIGHT | 1 | 1800.00 |
| 7003 | 1 | LABELS | 1000 | 0.40 |
| 7004 | 1 | CONSULT | 40 | 300.00 |
| 7005 | 1 | BOXES | 4000 | 4.00 |
| 7005 | 2 | BOXES | -300 | 4.00 |

### Solution {/* #solution */}

Each query below was run against these rows in SQLite, with foreign key enforcement off, as the auditor found the database.

**1. PurchaseOrders has no primary key (entity integrity).** The dictionary calls PONumber the primary key, but the schema declares none. This query returns PO 7003, which appears twice, once for Tundra Supply and once for Glacier Freight:

```sql
SELECT PONumber, COUNT(*) AS Times
FROM PurchaseOrders
GROUP BY PONumber
HAVING COUNT(*) > 1;
```

Receipts, vendor invoices, and lines are all matched to POs by number, so anything for PO 7003 can attach to the wrong order, and the three-way match can approve one vendor's invoice against the other vendor's PO. A report that joins lines to POs gives PO 7003's \$400 of labels to both vendors. And POLines cannot declare a foreign key to PurchaseOrders at all, because a foreign key must point to a primary or unique key. **Fix:** confirm which order the labels belong to, renumber the other, declare PONumber the primary key with system-assigned numbers, and add the foreign key from POLines.

**2. The foreign key to Vendors is not enforced (referential integrity).** The schema declares `REFERENCES Vendors`, yet PO 7004 points to vendor 260, which does not exist:

```sql
SELECT po.PONumber, po.VendorID
FROM PurchaseOrders AS po
LEFT JOIN Vendors AS v ON po.VendorID = v.VendorID
WHERE v.VendorID IS NULL;
```

An orphan behind a declared foreign key means enforcement was off when the row was saved; the database administrator confirms that it was switched off for the migration and never switched back on. PO 7004 is a \$12,000 consulting order (40 hours at \$300) to a vendor that never went through vendor approval or a TIN check, which is the profile of a fictitious vendor, and any report that joins orders to vendors leaves it out. A reconciliation catches the first two findings together: a report of orders by vendor built with inner joins totals \$22,400, while POLines totals \$34,000. The \$11,600 gap is PO 7004's \$12,000, which the report omits, less the \$400 of labels it counts twice. **Fix:** investigate PO 7004 before paying anything on it, turn enforcement on, and run the orphan check on every relationship.

**3. A quantity violates its dictionary definition (domain integrity).** The dictionary requires a whole number greater than 0, the schema has no `CHECK`, and `SELECT * FROM POLines WHERE Quantity <= 0` returns line 2 of PO 7005: -300 boxes at \$4.00. PO 7005 orders 4,000 boxes for \$16,000, and the negative line nets \$1,200 off, leaving a total of \$14,800, just under the \$15,000 threshold. Whether it was a return keyed in the wrong place or a deliberate way around the threshold, the line let a \$16,000 order go out on the buyer's approval alone. **Fix:** add `CHECK (Quantity > 0)`, record returns through debit memos, and have the purchasing manager review PO 7005.

**4. BankAccount1 and BankAccount2 are a repeating group (1NF).** A vendor with a third account does not fit, so someone will overwrite an account and lose the record of where past payments went. Every test on bank accounts must read both columns: a match of vendor accounts to employee accounts that reads only BankAccount1 misses Tundra Supply's 4004-58. And there is nowhere to record when each account was added and who approved it, which is the evidence needed to catch a fraudulent change of bank details. **Fix:** a VendorBankAccounts table with one row per account, recording the date added and the approver.

**5. BuyerName depends on BuyerID (3NF, transitive dependency).** The name describes the buyer, not the order, and storing it on every PO has already produced an update anomaly:

```sql
SELECT BuyerID, COUNT(DISTINCT BuyerName) AS Names
FROM PurchaseOrders
GROUP BY BuyerID
HAVING COUNT(DISTINCT BuyerName) > 1;
```

The query returns buyer 31, who is "Dana Cole" on POs 7001 and 7003 but "D. Cole" on PO 7004, the \$12,000 order to the unknown vendor. A review of purchasing by buyer name splits Dana Cole's activity in two. **Fix:** a Buyers table keyed by BuyerID, holding the name and approval limit, with BuyerID in PurchaseOrders declared a foreign key to it and BuyerName removed.

**6. The dictionary's TaxID rule is missing from the schema.** The dictionary says TaxID is a required alternate key, one vendor record per TIN, but the schema declares it with neither `NOT NULL` nor `UNIQUE`. Grouping Vendors by TaxID with `HAVING COUNT(*) > 1` returns 36-5550001, shared by Tundra Supply (230) and Tundra Supply Inc. (240). Duplicate vendor records let the same invoice be paid once under each record, and they split the vendor's purchase history. These two also pay into different bank accounts, and vendor 240 is the one that received PO 7005. **Fix:** confirm the genuine bank account through a known contact, merge the records, declare `TaxID CHAR(10) NOT NULL UNIQUE` (the database refuses the constraint until the duplicate is gone), and compare dictionary and schema as part of change management.

Two features look odd but are sound. The composite key (PONumber, LineNumber) is right for a table of lines, and UnitCost is the price agreed for that order, a fact about the line rather than a copy of a catalog price.

| Finding | Rule broken | Evidence in the data |
|---|---|---|
| 1. No primary key on PurchaseOrders | Entity integrity | PO 7003 appears twice |
| 2. Foreign key to Vendors not enforced | Referential integrity | PO 7004 to vendor 260, \$12,000 |
| 3. Quantity below zero | Domain integrity, as the dictionary defines it | PO 7005 line 2, -300 |
| 4. BankAccount1 and BankAccount2 | 1NF: repeating group | Vendor 230 has two accounts |
| 5. BuyerName stored on each PO | 3NF: transitive dependency | Buyer 31 under two names |
| 6. TaxID neither unique nor required | Dictionary disagrees with schema | Vendors 230 and 240 share a TIN |

After the data is cleaned, the corrected design closes each finding with a constraint:

```sql
CREATE TABLE Buyers (
  BuyerID       INTEGER PRIMARY KEY,
  BuyerName     VARCHAR(40) NOT NULL,
  ApprovalLimit DECIMAL(12, 2) NOT NULL
);

CREATE TABLE Vendors (
  VendorID   INTEGER PRIMARY KEY,
  VendorName VARCHAR(60) NOT NULL,
  TaxID      CHAR(10) NOT NULL UNIQUE
);

CREATE TABLE VendorBankAccounts (
  VendorID      INTEGER NOT NULL REFERENCES Vendors (VendorID),
  AccountNumber VARCHAR(20) NOT NULL,
  AddedOn       DATE NOT NULL,
  ApprovedBy    INTEGER NOT NULL,
  PRIMARY KEY (VendorID, AccountNumber)
);

CREATE TABLE PurchaseOrders (
  PONumber INTEGER PRIMARY KEY,
  VendorID INTEGER NOT NULL REFERENCES Vendors (VendorID),
  PODate   DATE NOT NULL,
  BuyerID  INTEGER NOT NULL REFERENCES Buyers (BuyerID)
);

CREATE TABLE POLines (
  PONumber   INTEGER NOT NULL REFERENCES PurchaseOrders (PONumber),
  LineNumber INTEGER NOT NULL,
  ItemCode   VARCHAR(12) NOT NULL,
  Quantity   INTEGER NOT NULL CHECK (Quantity > 0),
  UnitCost   DECIMAL(12, 2) NOT NULL CHECK (UnitCost > 0),
  PRIMARY KEY (PONumber, LineNumber)
);
```

With enforcement on, this design refuses a second vendor with TIN 36-5550001, a second PO 7005, a PO to vendor 260, and a line with a quantity of -300.

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Components | Tables (relations) of records (rows) and fields (attributes); each field has a data type |
| Keys | Primary keys identify records; foreign keys link tables; composite keys use several fields; candidate keys could serve as the primary key |
| Natural and surrogate keys | Surrogate keys are stable but do not stop duplicates; pair them with a `UNIQUE` natural key |
| Relationships | One-to-many puts the foreign key on the many side; many-to-many needs a junction table; one-to-one shares the key |
| Entity integrity | Every table has a primary key that is never NULL or duplicated |
| Referential integrity | Every foreign key matches a parent record; use `RESTRICT` deletes for financial data |
| Domain integrity | Data types, `NOT NULL`, and `CHECK` keep values valid; a `CHECK` lets NULL pass |
| Enforcement | Test the data: constraints can be disabled, and application checks can be bypassed |
| Data dictionary | Metadata for every field (meaning, type, size, allowed values, key status, source, owner); compare it with the schema and the data |
| Anomalies | Update, insert, and delete anomalies come from storing one fact in several places |
| 1NF, 2NF, 3NF | Atomic values and no repeating groups; no partial dependencies; no transitive dependencies |
| Denormalization | Deliberate redundancy for faster reading, acceptable when documented and reconciled |

---

## Common Traps {/* #common-traps */}

- **Repeated values are not always redundancy.** A foreign key repeats by design, and a price copied onto an invoice line records what was charged. Ask whether the field describes the record it sits in.
- **2NF is only about composite keys.** A 1NF table with a single-field key is already in 2NF; a field that depends on another non-key field is a 3NF problem.
- **A declared constraint proves nothing until the data agrees.** An orphan, a duplicate key, or a forbidden value in the data means the rule was not applied, whatever the schema says.
- **`CHECK` does not stop NULL.** Only `NOT NULL` does.
- **Surrogate keys do not prevent duplicate records.** The same vendor entered twice gets two valid IDs unless a natural key such as the TIN is `UNIQUE`.
- **`CASCADE` does not belong between a master file and its transactions.** Deleting a customer should never delete its invoices.
- **A denormalized warehouse is not a deficiency in itself.** The question is whether the redundancy is deliberate and controlled.

---

## Practice Questions {/* #practice-questions */}

1. **Grizzly Inc.**'s Employees table has the fields EmployeeID (a number the payroll system assigns), SSN, EmployeeName, and DepartmentID. Which fields are candidate keys, which makes the better primary key, and what constraint should the other have?

2. A developer at **Bear Co.** proposes `ON DELETE CASCADE` on the foreign key from Invoices to Customers "so that deleting a customer cleans up its data." Using the sample database, what would happen if Grizzly Inc. were deleted, and what rule should be used instead?

3. **Polar Inc.**'s Orders table has the fields OrderID (the primary key), CustomerID, CustomerName, CustomerCity, and OrderTotal. Which normal form does the table violate, what problem can that cause, and how would you fix it?

4. A timesheet table has the composite primary key (EmployeeID, ProjectID) and the fields HoursWorked, EmployeeName, and ProjectBudget. Which normal form does it violate, and how would you fix it?

5. **Panda Industries**' data dictionary says Invoices.Status may be Open, Paid, or Disputed. `SELECT DISTINCT Status FROM Invoices` returns Open, Paid, Disputed, Void, and paid. What does this show, and what should be done?

6. An Invoices table has 1,200 rows, but `SELECT COUNT(DISTINCT InvoiceID) FROM Invoices` returns 1,198. What does this tell you about entity integrity, and what two queries would you run next?

7. **Bear Co.**'s data warehouse has a customer dimension table that repeats each customer's region name and regional manager on every customer row. An IT reviewer reports this as a normalization deficiency. Do you agree?

:::tip[Answers]

1. **EmployeeID and SSN** are candidate keys, since each identifies one employee. EmployeeID, a surrogate key, makes the better primary key: an SSN is confidential and would be copied into every table that refers to an employee, it may be missing when a new hire is first set up, and it may need correcting. SSN should be declared **`UNIQUE`**, so the same person cannot be set up twice, which is one way a ghost employee gets onto the payroll.

2. The delete would also erase **invoices 5002 and 5005, \$75,000 of receivables, all of it open**, along with their lines and their audit trail. The foreign key should use **`RESTRICT`** (or `NO ACTION`), so a customer with invoices cannot be deleted; customers no longer active should be marked inactive instead.

3. It violates **third normal form (3NF)**. CustomerName and CustomerCity depend on CustomerID, a non-key field, rather than on OrderID (a transitive dependency). Every order repeats the customer's details, so when a customer moves, every one of its order rows must be updated, and missing one leaves the data inconsistent. Move CustomerName and CustomerCity to a Customers table keyed by CustomerID, and keep CustomerID in Orders as a foreign key, with **referential integrity** enforced so that no order can point to a customer who does not exist.

4. It violates **second normal form (2NF)**. EmployeeName depends only on EmployeeID and ProjectBudget only on ProjectID, so each depends on part of the key. Move them to an Employees table and a Projects table, and keep the timesheet table as (EmployeeID, ProjectID, HoursWorked) with both IDs as foreign keys. It is then a junction table for the many-to-many relationship between employees and projects.

5. **Domain integrity is not enforced**: with no `CHECK` or lookup table on Status, any text can be saved. In a database that compares text exactly, queries for `Status = 'Paid'` miss the "paid" rows, so those invoices may be reported as unpaid. "Void" is either a real status the dictionary does not list or an invalid entry. Find out which, correct the "paid" rows, update the dictionary if Void is legitimate, and add a `CHECK` or lookup table that matches it.

6. InvoiceID is **not enforced as a primary key**. `COUNT(DISTINCT)` counts each value once and ignores NULLs, so the gap of 2 means duplicate numbers, NULL numbers, or both. Run `SELECT InvoiceID, COUNT(*) FROM Invoices GROUP BY InvoiceID HAVING COUNT(*) > 1` and `SELECT * FROM Invoices WHERE InvoiceID IS NULL`, find out how the rows were saved, then declare the primary key.

7. **Not necessarily.** Star schema dimensions are denormalized on purpose, so reports need fewer joins. The design is acceptable if the table is loaded by a controlled ETL process from normalized sources, users cannot edit it, each load is reconciled to the source, and the design is documented in the data dictionary. It would be a deficiency if users updated the table directly, because then the anomalies normalization prevents could occur.

:::
