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

<MultipleChoice>

An internal auditor's data request to Grizzly Inc. asks for "every tuple in the Vendors relation whose TaxID attribute is NULL." What has the auditor asked for?

- Each field of the Vendors table that holds no values
  > A field is an attribute, not a tuple. The request names one attribute, TaxID, and asks for the tuples in which it is empty.
- [o] Each record in the Vendors table that has no TaxID
  > A relation is a table, a tuple is a record (a row), and an attribute is a field (a column). The request is for the vendor records whose TaxID is missing.
- Each table linked to Vendors that lacks a TaxID field
  > The relation named is Vendors itself. Tables linked to it are other relations, and the request says nothing about them.
- Each TaxID value that appears on more than one vendor
  > That would be a test for duplicate TINs, which groups the rows by TaxID. NULL means missing, not repeated.

The formal terms and the everyday ones name the same things: a relation is a table, a tuple is a record or row, and an attribute is a field or column. The auditor wants every Vendors record with no taxpayer identification number on file, a useful list, because a vendor without a TIN has skipped a step in vendor approval and cannot be matched to tax records. The query behind the request is `SELECT * FROM Vendors WHERE TaxID IS NULL`.

</MultipleChoice>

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

<MultipleChoice>

Panda Industries is designing a Payments table. Each payment's Amount is in dollars and cents, no payment will reach \$50 million, and the field will be totaled, sorted, and compared with invoice amounts in reconciliations. Which data type should Amount use?

- `INTEGER`, a whole number that is stored exactly
  > A whole-number type has no place for cents, so \$1,250.75 cannot be stored as it is. It would suit only amounts recorded in cents, which this design does not do.
- `FLOAT`, an approximate number with a very wide range
  > A floating-point type stores many fractions, such as 0.10, only approximately. Totals can drift by fractions of a cent, so a reconciliation that tests whether two amounts are equal can report a difference that is not there.
- [o] `DECIMAL(12, 2)`, an exact number with two decimals
  > An exact decimal type stores every amount to the cent with no rounding. Twelve digits, two of them after the point, allow amounts up to \$9,999,999,999.99, far more than the largest payment.
- `VARCHAR(15)`, text of up to fifteen characters
  > Text sorts and compares character by character, so "900" would sort above "4500", and every total would depend on converting the text back to numbers.

Money needs an exact decimal type. `DECIMAL(p, s)` stores up to p digits, s of them after the decimal point, with no rounding, so totals and comparisons come out to the cent. A floating-point type (`FLOAT` or `REAL`) trades exactness for range, which suits scientific measurements but not ledgers. A whole-number type drops the cents, and a text type sorts and compares wrongly. The type is also evidence for an examiner: an amount field declared as text or as a floating-point number is a design finding before any wrong value appears.

</MultipleChoice>

---

## Keys {/* #keys */}

### Primary and Candidate Keys {/* #primary-and-candidate-keys */}

A **primary key** is the field, or set of fields, whose value identifies exactly one record: CustomerID in Customers, InvoiceID in Invoices, ProductID in Products. It must be unique, and it must never be NULL, because a record with no identifier cannot be referred to.

When more than one field could do that job, each is a **candidate key**. In Products, ProductID and ProductName are both unique; for vendors, the vendor number and the taxpayer identification number (TIN) are another pair. The designer picks one candidate as the primary key. The others are **alternate keys**, and they should be declared `UNIQUE` so the database keeps them unique too.

<MultipleChoice>

Bear Co.'s Products table uses ProductID, a number the system assigns, as its primary key. Each product also has a stock-keeping unit (SKU) code that the purchasing department assigns. Every product must have one, and no two products may share one. How should the SKU field be declared?

- [o] As an alternate key, with `UNIQUE` and `NOT NULL`
  > SKU could identify each product on its own, so it is a candidate key, and because ProductID was chosen as the primary key, SKU is an alternate key. `UNIQUE` keeps two products from sharing a SKU, and `NOT NULL` makes every product have one.
- As a foreign key that refers to Products.ProductID
  > A foreign key holds the primary key of a record in another table to link the two. SKU identifies the product itself; it does not point to another record.
- As part of a composite primary key with ProductID
  > ProductID is unique by itself, so the pair (ProductID, SKU) is unique even when two products share a SKU. Adding a field to a key that already works makes the database enforce nothing new.
- As an ordinary field with no key constraint at all
  > Without a constraint, the database would accept two products with the same SKU, or a product with none. Only the primary key is kept unique automatically.

A candidate key is any field, or minimal set of fields, that could identify each record, and Products has two: ProductID and SKU. The designer chose ProductID as the primary key, which makes SKU an alternate key, and an alternate key should be declared `UNIQUE` so that the database keeps it unique as well. The business rule that every product has a SKU adds `NOT NULL`. Without these constraints, a clerk could set up one item twice under the same SKU and split its sales and inventory history between two records.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp. is choosing a primary key for its FixedAssets table. These sample rows are typical:

| AssetTag | SerialNumber | Description | Location |
|---|---|---|---|
| FA-1001 | SN-88412 | Forklift | Warehouse |
| FA-1002 | NULL | Office furniture set | Head office |
| FA-1003 | SN-90117 | Forklift | Warehouse |
| FA-1004 | SN-77230 | Delivery van | Garage |

Kodiak gives every asset its own tag when the asset is received, but some assets, such as furniture, have no manufacturer's serial number. Which field should be the primary key?

- [o] AssetTag
  > Every asset gets a tag on receipt, and no two assets share one, so AssetTag is unique and never NULL, the two requirements of a primary key.
- SerialNumber
  > Serial numbers are unique where they exist, but the furniture has none. A primary key can never be NULL, because a record with no identifier cannot be referred to.
- Description
  > Two assets are both described as Forklift. A primary key must be unique.
- Location
  > Several assets share a location, and assets move. A primary key must identify exactly one record.

A primary key is the field, or set of fields, whose value identifies exactly one record, so it must be unique and it must never be NULL. AssetTag passes both tests. SerialNumber fails the second: it is missing for assets that have no manufacturer's number, so it cannot identify every record, though it remains useful evidence that a recorded asset exists. Description and Location repeat across assets and fail the first test.

</MultipleChoice>

### Foreign Keys {/* #foreign-keys */}

A **foreign key** is a field that holds the primary key of a record in another table, and it is how tables are linked. Invoices.CustomerID is a foreign key to Customers; InvoiceLines has two, InvoiceID and ProductID. The table that holds the primary key is the **parent**, and the table that holds the foreign key is the **child**. A foreign key need not be unique: Polar Inc.'s ID, 101, appears on two invoices.

<MultipleChoice>

Bear Co.'s Invoices table has InvoiceID as its primary key and CustomerID as a foreign key to Customers. Hoping to stop duplicate billing, a developer proposes also declaring Invoices.CustomerID `UNIQUE`. What would the new constraint do?

- Refuse an invoice for a customer that does not exist
  > The foreign key already does that. `UNIQUE` tests whether a value repeats within Invoices, not whether it exists in Customers.
- Refuse an invoice number that is already in use
  > The primary key on InvoiceID already does that. The proposed constraint is on CustomerID.
- Refuse to delete a customer that has invoices
  > That is the foreign key's `RESTRICT` delete rule, a referential action. `UNIQUE` has no effect on deletes from Customers.
- [o] Refuse a second invoice for the same customer
  > A `UNIQUE` field may hold each customer's ID only once, so every customer could have only one invoice. The one-to-many relationship would become one-to-one.

A foreign key need not be unique, and in Invoices it must not be: one customer has many invoices, so CustomerID repeats by design. Declaring it `UNIQUE` would limit each customer to a single invoice, and the database would refuse to add the constraint to the sample data at all, because Polar Inc., Grizzly Inc., and Panda Industries already have two invoices each. Duplicate billing means one shipment billed twice, so a uniqueness rule against it belongs on the shipment: a `UNIQUE` shipment number in Invoices would let each shipment be billed only once.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s InvoiceLines table has the composite primary key (InvoiceID, ProductID). Which statement about the InvoiceID field in InvoiceLines is correct?

- It cannot be a foreign key, because it is part of the primary key
  > A field can be part of a key and a foreign key at once. CustomerTax's CustomerID is even a whole primary key and a foreign key.
- [o] It is part of the primary key and a foreign key to Invoices
  > The pair (InvoiceID, ProductID) identifies each line, and InvoiceID on its own links each line to its invoice, so it does both jobs.
- It is the whole primary key, so it is unique in InvoiceLines
  > Invoice 5001 has two lines, so InvoiceID repeats in InvoiceLines. Only the pair with ProductID is unique.
- It is a foreign key, so InvoiceLines is the parent of Invoices
  > The parent is the table that holds the primary key being referred to. Invoices holds InvoiceID as its key, so Invoices is the parent and InvoiceLines the child.

A foreign key holds the primary key of a record in another table. The table that holds the referenced primary key is the parent, and the table that holds the foreign key is the child, so Invoices is the parent of InvoiceLines, and Products is another parent. Fields can do two jobs: InvoiceID and ProductID together identify each line, and each one separately links the line to its invoice or its product. Because a foreign key need not be unique, InvoiceID repeats on every line of the same invoice.

</MultipleChoice>

### Composite Keys {/* #composite-keys */}

A **composite key** is a primary key made of two or more fields that identify a record only together. No single field in InvoiceLines is unique (invoice 5001 has two lines, and product 201 appears on three invoices), but the pair (InvoiceID, ProductID) is, so it is the table's primary key.

<MultipleChoice>

Bear Co.'s InvoiceLines table has the composite primary key (InvoiceID, ProductID). Invoice 5006 already has a line for 20 sleeping bags (product 202) at \$150. A salesperson tries to add a second line to invoice 5006 for 10 more sleeping bags at a promotional price of \$120. What happens?

- The database accepts it, because ProductID alone need not be unique.
  > ProductID alone need not be unique, but the key is the pair. A second line with InvoiceID 5006 and ProductID 202 repeats the pair.
- The database accepts it, because its UnitPrice differs from the first line's.
  > UnitPrice is not part of the key, so a different price does not make the line a different record as far as the key is concerned.
- [o] The database refuses it, because the pair 5006 and 202 already exists.
  > A composite key must be unique as a whole. The existing line already holds (5006, 202), so a second line with the same pair would break entity integrity.
- The database refuses it, because product 202 is already on other invoices.
  > Product 202 also appears on invoices 5002 and 5003, and that is allowed: the key permits each product once per invoice, not once in the table.

A composite key identifies a record only by all of its fields together. (InvoiceID, ProductID) allows a product on many invoices and many products on one invoice, but each product only once on each invoice. That is a business rule built into the key, and here it blocks a legitimate sale of one product at two prices. If Bear needs to record such sales, the key must change: number the lines and key the table on (InvoiceID, LineNumber), as Polar Inc.'s POLines table does in the example later in this chapter.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s ExchangeRates table holds the fields CurrencyCode, RateDate, and Rate. Polar's rule is that each currency has exactly one rate on each business day, and every currency has a rate every business day. Which primary key enforces the rule?

- CurrencyCode alone
  > Each currency has a rate every business day, so CurrencyCode repeats. As the key, it would allow only one rate per currency, ever.
- RateDate alone
  > Every currency has a rate on the same day, so RateDate repeats. As the key, it would allow only one currency's rate per day.
- CurrencyCode, RateDate, and Rate together
  > With Rate in the key, two rows for the same currency and day with different rates would have different keys, so the database would accept conflicting rates.
- [o] CurrencyCode and RateDate together
  > Neither field is unique alone, but each currency appears only once on each day, so the pair identifies each row and refuses a second rate for the same currency and day.

A composite key is a primary key made of two or more fields that identify a record only together, and it should hold no field it does not need. (CurrencyCode, RateDate) allows many rates for each currency and many currencies on each day, but only one rate for each currency on each day, which is the business rule. Adding Rate to the key would keep the key unique even when the rule is broken. With the right key, a second euro rate for the same day is refused, so a currency conversion cannot pick up the wrong one.

</MultipleChoice>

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

<MultipleChoice>

Grizzly Inc.'s Employees table uses each employee's Social Security number (SSN) as its primary key, and its Payroll, Benefits, and TimeCards tables store the SSN as a foreign key. HR finds that one employee's SSN was keyed with two digits reversed when she was hired, so correcting it means changing her key in Employees and in thousands of rows in the other three tables. Which design would have confined the correction to one field in one row?

- A composite primary key of SSN and the employee's name
  > SSN would still be part of the key, and the whole key would still be copied into every table that refers to an employee, so the correction would still touch every row.
- SSN declared `NOT NULL` and `UNIQUE` in every table that holds it
  > Payroll and TimeCards hold many rows for each employee, so `UNIQUE` there would refuse every paycheck and time card after the first. And SSN would still be copied into every table.
- A `CHECK` constraint requiring SSN to have nine digits
  > Two reversed digits still make nine digits, so the check passes. A format check also does nothing about where the key is copied.
- [o] A system-assigned key, with SSN stored once as a `UNIQUE` field
  > With a surrogate EmployeeID as the key, the other tables refer to EmployeeID, and the SSN appears only in the employee's own row. Correcting it changes one value.

Natural keys make poor primary keys because they can change, and changing a primary key means changing every foreign key that points to it. A surrogate key means nothing outside the system, so it never needs correcting: Grizzly's other tables would carry EmployeeID, and the SSN would sit once in Employees, declared `UNIQUE` so that the same person cannot be set up twice. The design also keeps a confidential number out of every payroll, benefits, and time record.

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

<MultipleChoice>

Panda Industries is adding a Departments table to its payroll database. Every employee must belong to exactly one department, and a department can have many employees, or none while it is being set up. Where should the foreign key go, and should it be required, respectively?

- [o] A DepartmentID field in Employees; required
  > The relationship is one-to-many, so the foreign key goes on the many side, Employees. Every employee must have a department, so the field is `NOT NULL`.
- A DepartmentID field in Employees; optional
  > The foreign key is in the right table, but an optional field would let an employee be saved with no department, which the business rule forbids.
- An EmployeeID field in Departments; required
  > A field holds one value, so an EmployeeID in Departments would give each department exactly one employee. The foreign key belongs on the many side.
- An EmployeeID field in Departments; optional
  > Making the field optional allows a department with no employees, but a field still holds one value, so a department could have at most one.

In a one-to-many relationship, the foreign key goes in the table on the many side: each employee row carries the ID of its one department. Whether the link is required is a separate business rule, drawn in crow's foot notation as a bar (required) or a circle (optional) at each end. Every employee needs a department, so Employees.DepartmentID is `NOT NULL`. The department side is optional, and that needs no constraint at all: a department with no employees simply has no employee rows pointing to it.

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

<MultipleChoice>

Polar Inc.'s Receipts table should hold one row per receiving report, identified by ReceiptNo, but the schema declares no primary key. To test entity integrity in the data, an auditor wants a list of every receipt number that appears on more than one row. Which query produces it?

- `SELECT DISTINCT ReceiptNo FROM Receipts ORDER BY ReceiptNo`
  > `DISTINCT` lists each receipt number once, so a duplicated number looks exactly like any other. It hides the problem it was meant to find.
- [o] `SELECT ReceiptNo FROM Receipts GROUP BY ReceiptNo HAVING COUNT(*) > 1`
  > Grouping by the intended key puts the rows that share a number together, and `HAVING` keeps only the groups with more than one row: the duplicated numbers.
- `SELECT ReceiptNo, COUNT(*) FROM Receipts WHERE COUNT(*) > 1 GROUP BY ReceiptNo`
  > `WHERE` runs before the rows are grouped, when no counts exist, so the database returns an error. A test on a count belongs in `HAVING`.
- `SELECT COUNT(DISTINCT ReceiptNo), COUNT(*) FROM Receipts`
  > A gap between the two counts shows that something is wrong but lists no receipt numbers. The gap can also come from NULL numbers, which `COUNT(DISTINCT)` ignores.

Entity integrity means every row has a key value that is unique and not NULL. When the schema does not enforce it, the auditor tests the data: `GROUP BY` the intended key with `HAVING COUNT(*) > 1` lists the duplicated values, and a second query, `WHERE ReceiptNo IS NULL`, finds rows with no number at all. Duplicate receipt numbers matter because receipts are matched to purchase orders and vendor invoices by number, so a shared number can attach a receipt to the wrong order, and a receipt entered twice can support two payments for goods received once. Once the data is corrected, declaring ReceiptNo the primary key stops new duplicates.

</MultipleChoice>

### Referential Integrity {/* #referential-integrity */}

Every foreign key value must match an existing record in the parent table, or be NULL where the design allows a missing link. Invoice 5007 shows what happens without it: a \$4,000 receivable from customer 199, whom the system does not know, with no credit limit to check and no address to send a statement to. It also vanishes from any report that joins invoices to customers, as the [SQL Queries](./sql-queries.md#inner-joins) chapter shows. A child record with no parent is called an **orphan**. An enforced foreign key refuses it:

```sql
INSERT INTO Invoices VALUES (5007, 199, '2026-12-20', 4000, 'Open');
-- Error: FOREIGN KEY constraint failed
```

<MultipleChoice>

Polar Inc.'s Orders table has a CustomerID field that is a foreign key to Customers. The field is optional, because walk-in cash sales are recorded with no customer account. Which finding in the data is a referential integrity violation?

- A customer account with no orders in the past two years
  > Referential integrity runs from child to parent: every order must point to a real customer. A customer with no orders breaks nothing, as Sun Bear Sporting shows in the sample database.
- An order for a walk-in cash sale with a NULL CustomerID
  > A foreign key may be NULL where the design allows a missing link, and this design does, for cash sales. An enforced foreign key accepts the NULL.
- [o] An order whose CustomerID matches no customer record
  > A foreign key value must match an existing parent record. An order that points to a customer who does not exist is an orphan, the error the rule prevents.
- Forty orders that all carry the same CustomerID
  > A foreign key need not be unique. One customer placing forty orders is the one-to-many relationship working as designed.

Referential integrity requires every foreign key value either to match a record in the parent table or, where the design allows a missing link, to be NULL. The orphan order is the only violation: its customer cannot be checked for credit, billed, or found in any report that joins orders to customers. An inactive customer, a customer number that repeats, and a NULL for a cash sale are all allowed. Whether a NULL is allowed is itself a design decision, recorded in the data dictionary and enforced with `NOT NULL` when the answer is no.

</MultipleChoice>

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

<MultipleChoice>

Grizzly Inc.'s Invoices table declares `CustomerID INTEGER NOT NULL REFERENCES Customers (CustomerID) ON DELETE SET NULL`, and foreign key enforcement is on. A user tries to delete a customer that has three invoices. What happens?

- [o] The delete fails, because CustomerID cannot be set to NULL.
  > `SET NULL` tries to blank the three invoices' CustomerID, `NOT NULL` forbids it, and the whole delete fails. The customer and its invoices stay as they were.
- The customer is deleted, and its three invoices are deleted too.
  > That is what `CASCADE` does. The declared action is `SET NULL`, which keeps the invoices and tries to blank their customer.
- The customer is deleted, and its invoices keep no CustomerID.
  > That is what `SET NULL` does when the field allows NULL. Here `NOT NULL` forbids it, so the delete cannot finish.
- The customer is deleted, and its invoices move to a default customer.
  > That is what `SET DEFAULT` does, and the key does not declare it.

The referential action and the field's own constraint work together. `SET NULL` keeps the child records and blanks their foreign key, so it can work only when the field allows NULL. With `NOT NULL`, every attempt to delete a customer that has invoices fails, so the design behaves like `RESTRICT` by accident. That outcome is safe for financial records, but the two declarations contradict each other, which is worth reporting: someone reading the schema would expect deletes to leave invoices with no customer. (Some databases refuse to create such a key at all.) For a master file with transactions, `RESTRICT` states the intent directly.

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

<MultipleChoice>

Grizzly Inc.'s Invoices table declares Status as `VARCHAR(10) NOT NULL` with no other constraint, although its data dictionary allows only Open, Paid, and Disputed. When a customer pays invoice 3318 in full, a clerk changes its status from Open to Pd. The paid-invoices report selects rows whose Status is 'Paid', and the receivables aging selects rows whose Status is 'Open' or 'Disputed'. In which report does invoice 3318 now appear?

- In the paid-invoices report only
  > The report selects the exact value 'Paid'. 'Pd' is a different value, so the condition is false.
- In the receivables aging only
  > The aging selects Open and Disputed invoices, and 'Pd' is neither. Before the change the invoice was in the aging; now it is not.
- In both reports
  > A row can meet at most one of the two conditions, and 'Pd' meets neither.
- [o] In neither report
  > 'Pd' matches no recognized status, so both conditions are false and the invoice drops out of each report.

Domain integrity requires every value to belong to its field's allowed values. With only a data type and `NOT NULL`, the database accepts any text of up to 10 characters, so 'Pd' is saved. Reports that filter on the recognized statuses then skip the invoice altogether: as far as either report is concerned, it is neither paid nor outstanding, and the two reports together no longer account for every invoice. `CHECK (Status IN ('Open', 'Paid', 'Disputed'))`, or a lookup table of statuses, would have refused the entry.

</MultipleChoice>

### Lookup Tables {/* #lookup-tables */}

A `CHECK` that lists the allowed values suits a short list that rarely changes, such as Bear Co.'s three invoice statuses. When the list is long or changes often, a **lookup table** (also called a reference or code table) applies domain integrity better. It holds one row for each allowed value, and the field that uses the values is declared a foreign key to it, so the database refuses any value that is not on the list. The chart of accounts is the classic case: if JournalLines.AccountCode refers to ChartOfAccounts.AccountCode, no journal line can be posted to an account that does not exist.

The design has three advantages. Adding a value becomes a change to data rather than to the schema: the controller adds a new account to ChartOfAccounts, where a `CHECK` would need a database administrator to change the table definition. Each code's description and other attributes, such as an account's type, are stored once, in the lookup table. And the foreign key's `RESTRICT` rule keeps anyone from deleting a code that is still in use. Because a new row in a lookup table widens what the database accepts, only the data's owner should be able to add one, and the additions should be logged and reviewed like any other change to master data.

<MultipleChoice>

Kodiak Corp.'s general ledger database should accept a journal line only for an account code that the controller has approved, and the controller adds new accounts several times a year. Which design best applies this rule in the database?

- A `NOT NULL` constraint on AccountCode
  > `NOT NULL` requires a code but accepts any code, approved or not.
- A `UNIQUE` constraint on AccountCode
  > `UNIQUE` in the journal lines table would let each account appear on only one line. Account codes are unique in the chart of accounts, not in the lines posted to them.
- A `CHECK` listing every approved account code
  > A `CHECK` would enforce the list, but every new account would mean a database administrator changing the table definition, several times a year, and the list would sit in the schema rather than with the controller who owns it.
- [o] A foreign key to a ChartOfAccounts table
  > A lookup table of approved accounts, referred to by a foreign key from the journal lines, refuses any code not on the list. The controller approves a new account by adding a row, with no change to the schema.

Domain integrity can be applied with a `CHECK` or with a lookup table. A chart of accounts is long and grows, so it belongs in a lookup table: ChartOfAccounts holds one row per approved account, keyed by AccountCode, and JournalLines.AccountCode is a foreign key to it, also declared `NOT NULL` so that every line has an account. The control then rests on who may add rows to ChartOfAccounts, so that right should be limited to the controller's staff, and each new account should be reviewed.

</MultipleChoice>

<MultipleChoice>

Panda Industries' JournalLines.AccountCode is a foreign key to a ChartOfAccounts lookup table, so the database refuses a journal line for any account that is not in that table. An auditor finds that every accounts payable clerk can add rows to ChartOfAccounts. Why does this access matter?

- [o] Each row a clerk adds widens the codes the database will accept
  > The foreign key accepts any code in ChartOfAccounts, so a clerk could add an account and then post entries to it, defeating the control the lookup table provides.
- Each row a clerk adds changes the table definition without approval
  > Adding a row changes data, not the schema; that is the advantage of a lookup table over a `CHECK`. The risk lies in who may change that data.
- Each row a clerk adds breaks referential integrity for existing lines
  > Existing journal lines still point to accounts that exist, so referential integrity holds. A new account adds a valid target and removes nothing.
- Each row a clerk adds deletes the lines posted to existing accounts
  > Adding a row deletes nothing, and the foreign key's `RESTRICT` rule keeps anyone from deleting an account that lines still use.

A lookup table applies domain integrity by listing the allowed values, and the foreign key makes the database refuse anything else. That moves the control from the schema into the data. Adding an account needs no change to the table definition, which is the design's advantage, but it also means that whoever can add rows decides what the database accepts. Only the data's owner, here the controller, should be able to add an account, and new rows should be logged and reviewed like any other change to master data. Panda should remove the clerks' right to add accounts and review the accounts added so far.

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

<MultipleChoice>

Panda Industries defines its Payments table as follows, and foreign key enforcement is on.

```sql
CREATE TABLE Payments (
  PaymentID   INTEGER PRIMARY KEY,
  VendorID    INTEGER NOT NULL REFERENCES Vendors (VendorID),
  PaymentDate DATE,
  Amount      DECIMAL(12, 2) NOT NULL CHECK (Amount > 0)
);
```

Which error can the design still let through?

- A payment recorded for a vendor that does not exist
  > The `REFERENCES` clause, with enforcement on, refuses a VendorID that is not in Vendors.
- [o] A payment saved with no payment date
  > PaymentDate has a data type but no `NOT NULL`, so a payment can be saved with the date missing. Every other field is protected.
- A payment that reuses an existing payment number
  > PaymentID is the primary key, so a second payment with the same number is refused.
- A payment entered as a negative amount
  > `CHECK (Amount > 0)` refuses zero and negative amounts, and `NOT NULL` refuses a missing one.

Read a schema field by field and ask which rule each constraint applies. Here the primary key applies entity integrity, the foreign key referential integrity, and `NOT NULL` with the `CHECK` domain integrity for Amount. PaymentDate has only its data type, so it may be NULL. A payment with no date cannot be assigned to a period, so it escapes a cutoff test of disbursements and the search for unrecorded liabilities, which selects payments made after year-end. The fix is `PaymentDate DATE NOT NULL`, once any payments already missing a date are corrected.

</MultipleChoice>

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

<MultipleChoice>

Polar Inc.'s order entry screen refuses an order for a customer number that is not in the Customers table, but the database itself declares no foreign key from Orders to Customers. Orders also arrive through a nightly import from Polar's web store, and the database administrator occasionally inserts orders directly to correct errors. Which control would best ensure that every order, whatever its source, refers to an existing customer?

- Add the same customer check to the web store's import program
  > This closes one path but not the administrator's direct inserts, or the next interface someone builds. Every program would have to repeat the check.
- Review a sample of orders each month for unknown customers
  > A monthly sample is detective and partial: it finds some orphans after they are saved, and the rest stay in the data.
- [o] Declare and enforce a foreign key from Orders to Customers
  > A constraint in the database applies to every insert and update, whatever program or person makes it, so no path can save an orphan.
- Require clerks to confirm each customer number before saving
  > The screen already checks the number. The orphans come from paths that never pass through the screen.

A rule enforced only in an application protects only the data that passes through that application. Imports, interfaces, and direct `INSERT` statements bypass the order entry screen, so the rule belongs in the database as a declared foreign key, with enforcement turned on. The auditor would also run the orphan check on the existing orders, because a constraint stops new orphans but, depending on the database, may not check the rows already there.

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

<MultipleChoice>

An auditor asks Bear Co. for the data dictionary entry for Customers.CreditLimit. Which of the following would the entry contain?

- Polar Inc.'s current credit limit of \$50,000
  > That is a value stored in the field, which is data. The dictionary describes the field, not what any one customer's row holds.
- The total credit extended to all customers
  > A total of the field's values is a query result, which is data. It changes whenever a limit changes; the dictionary entry does not.
- [o] The rule that a credit limit may not be negative
  > Allowed values are metadata, data about the data, and a dictionary entry records them along with the field's meaning, type, source, and owner.
- Each change to a customer's limit, with who made it
  > A history of changes is a log of activity against the data. The dictionary names who owns the field and approves changes, not each change made.

A data dictionary holds metadata: what each field means, how it is stored, what values it may hold, its key status, where it comes from, and who owns it. The entry for CreditLimit would say, for example, that it is the most the customer may owe Bear, stored as a decimal, zero or more, set by the credit department, and owned by the credit manager. Values, totals, and change histories are data. The auditor uses the entry as the standard for the schema, which here shows the rule as `CHECK (CreditLimit >= 0)`.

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

<MultipleChoice>

Kodiak Corp. sells on FOB shipping point terms, so control of the goods passes to the customer when they ship. Its data dictionary describes four date fields for each sale:

| Field | Description |
|---|---|
| OrderDate | Date the customer's order was accepted |
| ShipDate | Date the goods left Kodiak's warehouse |
| InvoiceDate | Date the invoice was printed, usually the business day after shipment |
| PostDate | Date the sale was posted to the general ledger |

An auditor testing revenue cutoff selects sales recorded shortly before and after year-end. Which field should the auditor compare with the year-end date to decide the period each sale belongs in?

- OrderDate
  > Accepting an order does not transfer control of the goods, so the order date says nothing about when the revenue is earned.
- [o] ShipDate
  > Under FOB shipping point terms, control passes at shipment, so the date the goods left the warehouse decides the period.
- InvoiceDate
  > Kodiak prints invoices the business day after shipment, so goods shipped on the last day of the year carry an invoice date in the next year. At Bear Co. the invoice date is the shipping date; at Kodiak it is not.
- PostDate
  > The posting date shows the period in which the sale was recorded, which is what the test checks. It cannot also be the standard it is checked against.

A cutoff test compares the period in which each sale was recorded with the period in which it should have been recorded. Revenue is recognized when control passes, which under FOB shipping point is at shipment, so ShipDate is the standard and PostDate is what is being tested. Only the dictionary tells the auditor which field holds which date, and field names alone can mislead: Bear Co.'s InvoiceDate is the shipping date, while Kodiak's comes a day later, so a test built on Kodiak's InvoiceDate would push every last-day shipment into the wrong year.

</MultipleChoice>

### How an Examiner Uses the Dictionary {/* #how-an-examiner-uses-the-dictionary */}

The examiner reads the dictionary against the schema and against the data, and each comparison finds a different kind of problem.

**Dictionary against schema.** Each rule in the dictionary should appear as a constraint. CustomerID is required and must exist in Customers, so the schema should show `NOT NULL` and `REFERENCES Customers`; Status allows three values, so there should be a `CHECK` or a lookup table of valid statuses. A dictionary rule with no constraint behind it is a rule nobody enforces, and a field in the schema that the dictionary does not describe is one whose meaning nobody has written down.

**Dictionary against data.** Query for values the dictionary forbids. `SELECT DISTINCT Status` should return only the three statuses, `WHERE Amount <= 0 OR Amount IS NULL` should return nothing, the orphan check should return nothing (here it returns invoice 5007), and each Amount should equal the sum of its lines, which the denormalization section below tests.

**Schema against data.** A constraint that the data still breaks was disabled, was added without checking the old rows, or was never enforced.

The dictionary is also the auditor's guide before any query: which date drives cutoff, whether amounts are signed, what each code means, and whom to ask. Reading it is the second step of the checklist in [SQL Queries](./sql-queries.md#examining-a-query-for-relevance-and-completeness).

<MultipleChoice>

Panda Industries' data dictionary says Invoices.Status may be Open, Paid, or Disputed, and the schema declares `CHECK (Status IN ('Open', 'Paid', 'Disputed'))` on the field. Yet `SELECT DISTINCT Status FROM Invoices` returns Open, Paid, Disputed, and Void. Which conclusion is best supported?

- The dictionary is passive and has drifted from the schema.
  > The dictionary and the schema agree: both allow the same three values. The disagreement is between the schema and the data.
- The Void rows have a NULL status, which the `CHECK` lets pass.
  > A NULL would appear in the result as NULL, not as the text Void. These rows hold a value that the condition rejects.
- Void is a valid status that the schema should be changed to allow.
  > Neither the dictionary nor the schema lists Void, so nothing yet shows that it is valid. That is a question for the dictionary's owner, not a conclusion the evidence supports.
- [o] The `CHECK` was not applied when the Void rows were saved.
  > A value that the constraint forbids can be in the table only if the rule was not enforced when the row was saved: the constraint was disabled, or added without checking the rows already there.

The examiner compares three things. Dictionary against schema: here they agree. Schema against data: here they do not, and a constraint that the data breaks was disabled, was added without checking the old rows, or was never enforced. The next steps are to find out how and when the Void rows were saved, to ask the controller whether Void is a legitimate status (if it is, add it to the dictionary and the `CHECK` through change management; if not, correct the rows), and to confirm that the constraint is now enforced.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s data dictionary entry for Invoices.CustomerID reads: integer; foreign key to Customers; required; must exist in Customers. Which declaration in the Invoices table implements the whole entry, and nothing more?

- `CustomerID INTEGER REFERENCES Customers (CustomerID)`
  > This links each invoice to an existing customer but allows a NULL CustomerID, so an invoice could be saved with no customer. The entry says the field is required.
- `CustomerID INTEGER NOT NULL CHECK (CustomerID > 0)`
  > `NOT NULL` covers "required," but a `CHECK` on the number's range cannot tell whether the customer exists.
- [o] `CustomerID INTEGER NOT NULL REFERENCES Customers (CustomerID)`
  > `NOT NULL` makes the field required, and `REFERENCES` requires each value to match an existing customer, which together implement every part of the entry.
- `CustomerID INTEGER NOT NULL UNIQUE REFERENCES Customers (CustomerID)`
  > This implements the entry but adds `UNIQUE`, which would let each customer have only one invoice. A foreign key on the many side repeats by design.

An examiner reads the dictionary against the schema, and each rule in the dictionary should appear as a constraint. "Required" becomes `NOT NULL`, and "foreign key to Customers" and "must exist in Customers" become `REFERENCES Customers`. Nothing in the entry calls for `UNIQUE` or a range check. A dictionary rule with no constraint behind it is a rule nobody enforces, so a declaration missing either clause would be a finding, and because a declared foreign key can be switched off, the examiner would still run the orphan check on the data.

</MultipleChoice>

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

<MultipleChoice>

Polar Inc. tracks its consulting work in a single table with one row per engagement, and each row repeats the client's name, contact person, and billing address. Polar signs a new client whose first engagement will not start for two months, and the office manager finds there is nowhere to record the client's billing address until then. Which kind of problem does this illustrate?

- An update anomaly
  > An update anomaly arises when a fact stored on several rows is changed on some of them but not all. Nothing has been changed here.
- [o] An insert anomaly
  > The client's details can be recorded only on an engagement row, so a fact about the client cannot be stored until an unrelated fact, an engagement, exists.
- A delete anomaly
  > A delete anomaly arises when removing one fact destroys another. Nothing has been deleted; the address cannot be entered in the first place.
- A referential integrity violation
  > Referential integrity concerns foreign keys that point to missing parents. The table has no client table to point to at all, which is the design flaw behind the anomaly.

Storing facts about two kinds of things in one table invites update, insert, and delete anomalies. Polar's table stores client facts only on engagement rows, so a client with no engagement has nowhere to go, the same problem Sun Bear Sporting, an approved customer with no invoices, has in Bear Co.'s old spreadsheet. Normalizing fixes it: a Clients table keyed by a client ID holds each client's name, contact, and address once, and the engagements table carries the client ID as a foreign key, so a client can be recorded the day it signs.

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

<MultipleChoice>

Kodiak Corp.'s Vendors table has the fields VendorID (the primary key), VendorName, Phone1, Phone2, and Phone3. Some vendors have four or more phone numbers, and clerks have started typing two numbers, separated by a comma, into Phone3. Which change brings the design into first normal form?

- Adding Phone4 and Phone5 fields to Vendors
  > More numbered columns enlarge the repeating group rather than remove it. The sixth number still has nowhere to go, and every search must read five columns.
- Widening Phone3 so it can hold a list of numbers
  > A list in one field is a value that is not atomic, the very thing first normal form forbids. Finding one number in the list becomes a text search.
- Moving the three phone fields to a one-to-one table
  > A one-to-one table with the same three columns moves the repeating group without removing it.
- [o] A VendorPhones table with one row per phone number
  > One row for each number, keyed by VendorID and the number, holds any count of numbers in a single column, with every field atomic.

First normal form requires each field to hold one atomic value and the table to have no repeating groups. Phone1, Phone2, and Phone3 are a repeating group, and the comma-separated entries in Phone3 have already broken the one-value rule. The fix moves the phones to a child table, VendorPhones (VendorID, PhoneNumber), with VendorID a foreign key to Vendors. Any number of phones then fits, and a fraud test that compares vendor phone numbers with employee phone numbers reads one column.

</MultipleChoice>

<MultipleChoice>

An analyst reviews four tables in Panda Industries' HR database. Which table violates first normal form?

- A Departments table keyed by DepartmentID, with DepartmentName and ManagerID
  > Every field describes the department and holds one value, so the table breaks none of the first three normal forms.
- A Staff table keyed by EmployeeID, with DepartmentID and DepartmentName
  > DepartmentName depends on DepartmentID, another non-key field, which breaks third normal form. Every field still holds one value, so the table is in 1NF.
- A Timesheets table keyed by EmployeeID and ProjectID, with EmployeeName
  > EmployeeName depends on EmployeeID alone, part of the composite key, which breaks second normal form. Every field still holds one value, so the table is in 1NF.
- [o] A Training table keyed by EmployeeID, with Courses such as "Excel, SQL"
  > A field that holds a list is not atomic, which breaks first normal form. Finding everyone who has taken SQL becomes a text search.

Work up the forms. First normal form requires every field to hold one atomic value and the table to have no repeating groups, and only the Training table breaks it, because its Courses field holds a list. The Timesheets table is in 1NF but fails 2NF, with a partial dependency on part of its key. The Staff table is in 2NF but fails 3NF, with a transitive dependency. The Departments table passes all three. The fix for Training is a table with one row for each course each employee has taken, keyed by EmployeeID and the course.

</MultipleChoice>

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

<MultipleChoice>

Polar Inc.'s Budget table has the composite primary key (DepartmentID, AccountCode) and two other fields, BudgetAmount and AccountDescription. Polar has 40 departments, and each account's description is repeated on the row of every department that budgets for that account. Which change brings the table into second normal form?

- [o] Move AccountDescription to an Accounts table
  > AccountDescription depends on AccountCode alone, part of the key. Moving it to a table keyed by AccountCode stores each description once.
- Move BudgetAmount to a Departments table
  > Each budget amount belongs to one department and one account, so it depends on the whole key. In a table keyed by department, the account detail would be lost.
- Replace the key with a system-assigned number
  > A surrogate key hides the problem without fixing it. AccountDescription would still repeat on every department's row and still depend on AccountCode alone.
- Give each department a budget table of its own
  > Forty tables would each still repeat the account descriptions, and every report across departments would have to combine them.

A table is in second normal form when every non-key field depends on the whole primary key. BudgetAmount does: it takes both a department and an account to know it. AccountDescription does not: it depends on AccountCode alone, a partial dependency that repeats each description on up to 40 rows, so renaming an account means changing all of them. The fix keeps (DepartmentID, AccountCode, BudgetAmount) in Budget and moves the description to an Accounts table keyed by AccountCode, with Budget.AccountCode as a foreign key to it.

</MultipleChoice>

<MultipleChoice>

While normalizing Bear Co.'s sales data, a developer proposes removing UnitPrice from InvoiceLines, which is keyed by (InvoiceID, ProductID), because Products already stores each product's ListPrice. Bear plans to raise the Trail Tent's list price from \$400 to \$420 next year. Why should UnitPrice stay in InvoiceLines?

- [o] It is the price charged on that invoice, a fact about the line
  > UnitPrice is the price billed for this product on this invoice, so it depends on both InvoiceID and ProductID. It can differ from the list price and must not change when the list price does.
- It is part of the table's primary key, so it cannot be moved
  > The key is (InvoiceID, ProductID). UnitPrice is a non-key field.
- It depends on ProductID alone, a dependency second normal form allows
  > A field that depends on part of a composite key is a partial dependency, which second normal form forbids. And the price charged does not depend on the product alone.
- It keeps the table from having no fields outside its key
  > The normal forms do not require any non-key fields. UnitPrice stays because of what it means, not to fill the table.

Repeated values are not always redundancy. ListPrice in Products is what Bear currently asks for a product; UnitPrice in InvoiceLines is what Bear charged on a particular invoice, so it depends on the whole key and belongs on the line. If UnitPrice were removed and invoices were priced from Products, raising the tent's list price to \$420 would change invoices 5001 to 5003, which billed \$400. Ask whether a field describes the record it sits in: the price charged describes the line.

</MultipleChoice>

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

<MultipleChoice>

Grizzly Inc. splits a table with one row per invoice line into four tables in third normal form: Customers, Invoices, Products, and InvoiceLines. An analyst then joins the four tables on their keys and gets back every row of the original table, with the same values. What does this show about the split?

- It is denormalized, because the data is stored redundantly on purpose
  > Denormalization stores data redundantly to make reading faster. The four tables store each fact once.
- [o] It is lossless, because no information was lost in the split
  > A split is lossless when joining the new tables on their keys rebuilds the original rows exactly. The facts are stored once each, and nothing is lost.
- It is in first normal form only, not yet in third normal form
  > Rebuilding the rows says nothing about the normal form, and the four tables are already in third normal form.
- It has broken referential integrity among the four tables
  > An orphan would drop out of the inner joins and leave the rebuild short. Getting back every row is consistent with links that hold.

Normalization moves fields into tables of their own, but it must not lose anything. When joining the tables on their keys rebuilds every row of the original table, the split is lossless: each fact is stored once, and every combination the original table held can still be produced by a query. A split that could not rebuild the rows, because a link between the tables was missing, would have lost information along with the redundancy.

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

<MultipleChoice>

Kodiak Corp. stores each invoice's total in Invoices.Amount. An auditor runs this section's reconciliation query against these rows:

**Invoices**

| InvoiceID | Amount |
|---:|---:|
| 801 | 1500 |
| 802 | 900 |
| 803 | 600 |

**InvoiceLines**

| InvoiceID | ProductID | Quantity | UnitPrice |
|---:|---:|---:|---:|
| 801 | 201 | 10 | 100 |
| 801 | 203 | 5 | 100 |
| 802 | 202 | 4 | 200 |

```sql
SELECT i.InvoiceID, i.Amount, SUM(l.Quantity * l.UnitPrice) AS LineTotal
FROM Invoices AS i
JOIN InvoiceLines AS l ON l.InvoiceID = i.InvoiceID
GROUP BY i.InvoiceID, i.Amount
HAVING i.Amount <> SUM(l.Quantity * l.UnitPrice);
```

What does the query return?

- No rows
  > Invoice 802's lines total 4 × \$200 = \$800, not the \$900 stored, so at least one invoice fails to reconcile.
- [o] Invoice 802 only
  > Invoice 801's lines total \$1,500, matching its Amount, and invoice 802's total \$800 against \$900 stored. Invoice 803 has no lines, so the inner join drops it before any comparison.
- Invoices 801 and 802
  > This lists every invoice that has lines, as if `HAVING` were not there. `HAVING` keeps only the invoices whose stored amount differs from their lines.
- Invoices 802 and 803
  > Invoice 803 does not reconcile either, but it has no lines, so the inner join drops it. Finding it takes a separate query for invoices with no lines.

The query joins each invoice to its lines, totals the lines, and keeps the invoices whose stored Amount differs. Invoice 801 agrees (10 × \$100 + 5 × \$100 = \$1,500), and invoice 802 does not (\$800 against \$900). Invoice 803, a \$600 invoice with no lines at all, is the bigger problem, and the inner join hides it. That is why a complete test also looks for invoices with no lines, with a left join from Invoices and `WHERE l.InvoiceID IS NULL`. A stored total is safe only when a reconciliation like this is run and its exceptions are followed up.

</MultipleChoice>

<MultipleChoice>

Panda Industries stores each invoice's total in Invoices.Amount, although the lines in InvoiceLines already determine it, so that statements and agings do not have to add up lines. Clerks can edit both tables. Which control best makes this deliberate redundancy acceptable?

- `CHECK (Amount > 0)` on Invoices.Amount
  > The check keeps each total positive, but a positive total can still differ from the sum of its lines.
- A `UNIQUE` constraint on Invoices.Amount
  > Two invoices can have the same total. `UNIQUE` would refuse the second and does nothing to keep totals equal to their lines.
- [o] Reconciling each Amount to its lines regularly
  > A stored total is safe only if it stays equal to its parts, and a regular reconciliation, with its exceptions followed up, shows whether it does.
- Dropping InvoiceLines and keeping only the totals
  > This removes the redundancy by throwing away the detail of what was sold, which billing, inventory, and sales analysis need.

Denormalization stores data redundantly on purpose, usually to make reading faster. The question is not whether the design is normalized but whether the redundancy is deliberate, documented in the dictionary, and reconciled. Because Panda's clerks can edit both tables, a total and its lines can drift apart. A reconciliation query that lists each invoice whose Amount differs from the sum of its lines, together with a test for invoices that have no lines at all, shows whether they have.

</MultipleChoice>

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

<MultipleChoice>

Grizzly Inc.'s data dictionary says every invoice must have an InvoiceDate, the date the goods shipped. The schema declares the field without `NOT NULL`, and a query finds 14 invoices with no date. Which response best closes the finding?

- Declare InvoiceDate `NOT NULL` and leave the 14 existing rows as they are
  > Most databases refuse to add `NOT NULL` while rows break it, and where a rule can be added without checking old rows, the 14 invoices would still escape every cutoff test.
- Change the dictionary to say that InvoiceDate is optional
  > This makes the documentation match the error. An invoice with no date cannot be assigned to a period, so the dictionary's rule is the right one.
- [o] Supply the 14 dates from shipping records, then declare `NOT NULL`
  > Correcting the data first deals with the errors that have already happened, and the constraint then keeps them from recurring.
- Have the billing screen require a date on each new invoice
  > An application check protects only the data entered through that screen. Imports and direct inserts would still save invoices with no date.

The last step of an examination is to conclude on each finding: the rule it breaks (domain integrity, as the dictionary defines it), the error it allows (an invoice that escapes period cutoff), whether the error has already happened (14 times), and the fix. The fix has two parts, in this order. First correct the data, here from the shipping records, since the dictionary defines the date as the shipping date. Then add the constraint, so that the database itself refuses a missing date from any source.

</MultipleChoice>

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

<MultipleChoice>

Return to Polar Inc.'s purchasing database. Suppose the auditor had received the schema and the data dictionary excerpt but no sample rows. Which of the following problems could the auditor still have identified?

- [o] Vendor bank accounts are kept in two numbered fields.
  > The schema itself declares BankAccount1 and BankAccount2, a repeating group, so the design flaw is visible without looking at a single row.
- PO 7004 is issued to vendor 260, which does not exist.
  > The schema declares the foreign key to Vendors. Only the data shows that enforcement was off and an orphan was saved.
- Buyer 31 appears on purchase orders under two names.
  > The schema shows that BuyerName is stored on each order, a design that allows inconsistent names, but only the rows show that it has happened.
- Vendors 230 and 240 share one taxpayer number.
  > Comparing the schema with the dictionary shows that TaxID is not declared `UNIQUE`, but only the rows show that two vendors actually share a TIN.

The schema and the dictionary show what the database allows; only the data shows what has happened. From the documents alone the auditor could have found five of the six problems as design flaws: no primary key on PurchaseOrders, no `CHECK` on Quantity, the repeating bank account fields, BuyerName stored on each order, and the TaxID rule missing from the schema. Only the unenforced foreign key needs the data (or a question to the administrator about enforcement), and so does every consequence: the duplicate PO 7003, the orphan PO 7004, the line of -300 boxes, the two names for buyer 31, and the shared TIN. That is why the checklist's first step gathers both the documents and read access to the data.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp.'s purchasing database declares no primary key on PurchaseOrders, and foreign key enforcement is off. Its POLines table totals \$50,000. PO 9002, whose lines total \$2,500, appears twice in PurchaseOrders, once for each of two vendors that both exist in Vendors. PO 9004, whose lines total \$6,000, points to a vendor that does not exist. Every other PO appears once in PurchaseOrders, for a vendor that exists. A report of orders by vendor joins POLines to PurchaseOrders, and PurchaseOrders to Vendors, with inner joins. What total does the report show?

- \$41,500
  > This drops PO 9002's lines along with PO 9004's. A duplicated PO number does not remove lines from an inner join; it matches each line twice.
- \$44,000
  > This drops the orphan PO 9004 but counts PO 9002's lines only once. Each of those lines matches both rows numbered 9002, so it is counted twice.
- [o] \$46,500
  > The inner join to Vendors drops PO 9004's \$6,000, and the duplicate PO number counts PO 9002's \$2,500 a second time: \$50,000 - \$6,000 + \$2,500.
- \$52,500
  > This counts PO 9002 twice but keeps PO 9004. An inner join drops a row with no match, so the orphan's \$6,000 falls out.

Inner joins keep only rows with a match on both sides, and they repeat a row once for every match. PO 9004's lines match its purchase order, but that order matches no vendor, so its \$6,000 drops out. Each of PO 9002's lines matches two purchase order rows, so its \$2,500 appears twice. The report totals \$50,000 - \$6,000 + \$2,500 = \$46,500. The \$3,500 gap from POLines is the net of two errors, a \$6,000 omission and a \$2,500 double count, so a reconciliation finds both only if each part of the difference is explained.

</MultipleChoice>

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
| Domain integrity | Data types, `NOT NULL`, `CHECK`, and lookup tables keep values valid; a `CHECK` lets NULL pass |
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
