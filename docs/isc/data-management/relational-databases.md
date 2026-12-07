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

<MultipleChoice id="q-b3jczu">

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

<MultipleChoice id="q-4cxchw">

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

<MultipleChoice id="q-krtj23">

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

#### Codes That Look Like Numbers {/* #codes-that-look-like-numbers */}

Some fields are made of digits without being numbers: ZIP codes, telephone numbers, bank routing and account numbers, taxpayer identification numbers, and account codes such as 0450. The test is whether anyone will ever add, average, or compare the values as quantities. Nobody adds two ZIP codes, so a ZIP code is a code, and codes belong in a text type such as `CHAR(5)` or `VARCHAR(20)`.

Stored in a numeric type, a code loses what makes it a code. Leading zeros disappear, because 02134 and 2134 are the same number, so the ZIP code comes back with four digits, and an account code of 0450 comes back as 450, which no longer matches the chart of accounts. Formatting characters cannot be stored at all, so a TIN of 36-1234567 has to lose its hyphen. And a numeric code invites arithmetic that means nothing, such as a total of the account codes on a report.

System-assigned keys such as CustomerID are the exception: the database generates them as whole numbers with no leading zeros, so an `INTEGER` loses nothing. Every other identifier made of digits needs a text type, with a `CHECK` on its length or format where the dictionary defines one, such as exactly nine digits for a bank routing number.

<MultipleChoice id="q-yyrvu2">

Grizzly Inc.'s Vendors table stores each vendor's nine-digit bank routing number in a field declared `INTEGER`. A clerk sets up a new vendor whose routing number is 021507380, and the record saves without an error. Grizzly's payment program later builds each vendor's payment instructions from the field. What does the field hold for the new vendor?

- [o] 21507380, a number with eight digits
  > An integer stores the number's value, and a leading zero is not part of the value. The routing number has lost a digit, so payment instructions built from it no longer identify the vendor's bank.
- 021507380, the nine digits as the clerk keyed them
  > This treats the field as text. A numeric type keeps the value, not the characters typed, and 021507380 and 21507380 are the same number.
- NULL, because a value with a leading zero is not an integer
  > A leading zero does not make a value invalid as an integer; it is simply dropped. Had the value been refused, the record would not have saved.
- 21507000, rounded because whole-number types are approximate
  > Integer types store whole numbers exactly. Approximation is a property of floating-point types such as `FLOAT`, and a nine-digit number is well within an integer's range.

A numeric type stores a number's value, and a leading zero adds nothing to the value, so 021507380 is saved as 21507380. Nothing warns the clerk, because 21507380 is a perfectly good integer. The damage shows up later, when every payment instruction built from the field carries an eight-digit routing number. A routing number is a code, not a quantity (nobody adds two of them), so it belongs in a text field such as `CHAR(9)`, with a `CHECK` that it holds exactly nine digits.

</MultipleChoice>

### Views {/* #views */}

A **view** is a saved query that users and programs can read as though it were a table. It stores no data of its own. Each time someone reads it, the database runs the query against the tables underneath, the **base tables**, so a view always shows their current contents. Bear Co. could define a view of its open receivables:

```sql
CREATE VIEW OpenInvoices AS
SELECT InvoiceID, CustomerID, InvoiceDate, Amount
FROM Invoices
WHERE Status = 'Open';
```

Views do two jobs that matter to an auditor. They **restrict access**: a user can be given the right to read a view without any right to read its base tables, so a clerk who needs employees' names and departments can read them through a view that leaves out pay rates and Social Security numbers. And they **package logic**: reports and data extractions often read views rather than base tables, so the view's definition decides which rows they see. OpenInvoices leaves out invoice 5004, because its status is Disputed, though Bear has not been paid for it. A receivables report or a confirmation sample drawn from the view would never include it.

So when a report or an extraction reads a view, ask for the view's definition and read it as you would any query, starting with what its `WHERE` clause and joins leave out. A view is part of the database's structure, so changes to it belong in change management, like changes to a table.

<MultipleChoice id="q-pea7tb">

Panda Industries' Employees table holds each employee's name, department, hire date, pay rate, and Social Security number (SSN). Its HR clerks need the names, departments, and hire dates, and must not be able to see pay rates or SSNs. Which access best applies this in the database?

- Read access to Employees, with reports that leave out pay and SSNs
  > Reports control what is printed, not what can be read. With read access to the table, a clerk can query every field directly.
- Read access to Employees, with pay and SSNs marked confidential in the dictionary
  > The data dictionary records a field's sensitivity, but it enforces nothing. The clerks could still read every field.
- Read access to every field, with the right to change Employees removed
  > Removing the right to change data protects the table's integrity, not its confidentiality. The clerks could still read pay rates and SSNs.
- [o] Read access only to a view that selects the fields the clerks need
  > The clerks can read the view without any right to the base table, and the view returns only names, departments, and hire dates, so the other fields are out of reach.

A view is a saved query that stores no data of its own, and a user can be granted the right to read it without any right to the table underneath. A view of Employees that selects only the name, department, and hire date gives the clerks what they need and nothing more, and because it reads the base table each time, it is always current. A copy of those fields would do the same job but would go stale and add a second set of data to control. Report layouts, dictionary labels, and write restrictions all leave the sensitive fields readable.

</MultipleChoice>

<MultipleChoice id="q-a67pbc">

Kodiak Corp.'s analysts total receivables from a view defined as follows. Kodiak created the view months ago, when invoice 701 was its only open invoice.

```sql
CREATE VIEW OpenInvoices AS
SELECT InvoiceID, Amount
FROM Invoices
WHERE Status = 'Open';
```

The Invoices table now holds these rows:

| InvoiceID | Amount | Status |
|---:|---:|---|
| 701 | 5000 | Open |
| 702 | 3000 | Paid |
| 703 | 4000 | Disputed |
| 704 | 2500 | Open |

What total does a report built on the view show today?

- \$5,000
  > This treats the view as a copy of the data saved when it was created. A view stores no rows; it runs its query each time it is read, so it picks up invoice 704.
- [o] \$7,500
  > The view returns the two invoices whose status is Open, 701 and 704: \$5,000 + \$2,500.
- \$11,500
  > This is every unpaid invoice. Invoice 703 is still owed, but its status is Disputed, and the view's `WHERE` clause selects only the exact value Open.
- \$14,500
  > This totals every row, as if the view had no `WHERE` clause. The paid and disputed invoices are filtered out.

A view holds no data of its own: each time it is read, the database runs its query against the current base table. So the view's age does not matter, and its definition does. `WHERE Status = 'Open'` keeps invoices 701 and 704, for \$7,500. The \$4,000 disputed invoice is still owed, so a report that relies on this view understates what customers owe Kodiak. The auditor would read the view's definition and reconcile the report to the Invoices table itself.

</MultipleChoice>

---

## Keys {/* #keys */}

### Primary and Candidate Keys {/* #primary-and-candidate-keys */}

A **primary key** is the field, or set of fields, whose value identifies exactly one record: CustomerID in Customers, InvoiceID in Invoices, ProductID in Products. It must be unique, and it must never be NULL, because a record with no identifier cannot be referred to.

When more than one field could do that job, each is a **candidate key**. In Products, ProductID and ProductName are both unique; for vendors, the vendor number and the taxpayer identification number (TIN) are another pair. The designer picks one candidate as the primary key. The others are **alternate keys**, and they should be declared `UNIQUE` so the database keeps them unique too.

<MultipleChoice id="q-5c69cw">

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

<MultipleChoice id="q-cz7c8b">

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

<MultipleChoice id="q-ftrva6">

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

<MultipleChoice id="q-j6vwe5">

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

<MultipleChoice id="q-eyryg6">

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

<MultipleChoice id="q-4cax5b">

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

<MultipleChoice id="q-brpc5p">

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

<MultipleChoice id="q-dzp84s">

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

### Gaps in System-Assigned Numbers {/* #gaps-in-system-assigned-numbers */}

Auditors test a sequence of document numbers for completeness: list the gaps, then account for each missing number. When the numbers are surrogate keys that the database assigns, the test needs care. Databases usually hand out such keys from an identity column or a sequence, which gives each new row the next number, and in most of them a number once handed out is never used again, even if the insert then fails or is rolled back. An invoice refused by a `CHECK` constraint leaves a gap with nothing deleted behind it. Some databases also set aside a block of numbers in memory for speed and skip the unused ones after the server restarts.

So a system-assigned key is unique, not gapless. A gap is a lead, not proof that a record was deleted, and each one is explained with evidence, such as the database's error log, rather than with the general remark that identity columns skip. If Bear Co.'s invoice numbers for the year run from 5001 to 5100, that is 100 numbers. With 96 invoices in the table and 3 inserts in the error log that failed a constraint, 1 number is unexplained, and the auditor follows it up.

Where policy requires every number to be accounted for, the application assigns document numbers under its own control, and a voided invoice stays in the table marked Void rather than being deleted, so the record itself accounts for its number.

<MultipleChoice id="q-bsz45r">

Panda Industries' Invoices table takes InvoiceID from an identity column. For the year under audit, the IDs run from 7001 to 7400, and the table holds 391 invoices in that range, 2 of them marked Void. The database's error log shows 6 inserts in that range that failed a `CHECK` constraint, each of which used up an ID. How many IDs remain unexplained?

- 0
  > This treats every gap in an identity column as an expected skip. Skips have causes, and a gap with no recorded cause could be a deleted invoice.
- 1
  > This subtracts the 2 voided invoices as well, but they are already among the 391 invoices in the table. The records themselves account for their numbers.
- [o] 3
  > The range holds 400 IDs. The table accounts for 391 and the error log for 6, leaving 3.
- 9
  > This is every missing ID, before the failed inserts are taken into account. The error log explains 6 of them.

IDs 7001 to 7400 are 400 numbers. The table holds 391 of them, so 9 are missing. Most databases never reuse an identity value, so the 6 inserts that failed a constraint explain 6 gaps. The other 3 have no recorded cause, and the auditor follows them up, for example in the database's audit log, because a deleted invoice leaves exactly this kind of gap. The 2 voided invoices are still in the table, which is how a voided document should be handled.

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

<MultipleChoice id="q-x4vrde">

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

<MultipleChoice id="q-ttwp7d">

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

### Self-Referencing Relationships {/* #self-referencing-relationships */}

A foreign key can refer to its own table. Bear Co.'s payroll database records each employee's manager in a ManagerID field of its Employees table, and a manager is an employee too, so ManagerID refers to Employees.EmployeeID. This is a **self-referencing** (or **recursive**) relationship. It is one-to-many inside a single table, one manager with many direct reports, and it is how databases store hierarchies: the reporting lines along which approvals are routed, or a chart of accounts in which each account rolls up to a parent account.

```sql
CREATE TABLE Employees (
  EmployeeID   INTEGER PRIMARY KEY,
  EmployeeName VARCHAR(60) NOT NULL,
  ManagerID    INTEGER REFERENCES Employees (EmployeeID),
  CHECK (ManagerID <> EmployeeID)
);
```

The usual rules apply. Every ManagerID must match an existing employee, so an approval cannot be routed to someone who is not in the table. The field must allow NULL, because the person at the top of the hierarchy, the chief executive, has no manager to point to. And because the field and the key it refers to sit in the same row, a `CHECK` can compare them: `CHECK (ManagerID <> EmployeeID)` stops anyone from being recorded as his or her own manager, and so from approving his or her own expense reports wherever the system routes approvals to the manager. For the chief executive the condition is unknown, because ManagerID is NULL, and the row passes, as it should.

<MultipleChoice id="q-4zj2pa">

Grizzly Inc.'s ChartOfAccounts table has AccountCode as its primary key and a ParentAccount field that holds the code of the account each account rolls up to in the financial statements. Top-level accounts, such as Total Assets, roll up to no other account, and every other account must roll up to an account in the table. How should ParentAccount be declared?

- [o] As a foreign key to ChartOfAccounts that allows NULL
  > Each parent must be an account in the same table, so the field refers to ChartOfAccounts itself, and top-level accounts need NULL because they have no parent.
- As a foreign key to ChartOfAccounts declared `NOT NULL`
  > `NOT NULL` would demand a parent for Total Assets and the other top-level accounts, which have none.
- As a field declared `UNIQUE`, so each parent is named once
  > A parent account has many child accounts, so its code repeats in ParentAccount by design. `UNIQUE` would allow each parent only one child.
- As part of a composite primary key with AccountCode
  > AccountCode already identifies each account. Adding ParentAccount to the key enforces nothing new and does not check that the parent exists.

ParentAccount is a self-referencing foreign key: it holds the primary key of another row in the same table, which makes the relationship one-to-many within ChartOfAccounts (one parent, many children). Referential integrity makes every parent a real account, so no account can roll up to a code that does not exist and fall out of the statements. The field must allow NULL for the top-level accounts, which have no parent, and it must not be unique, because a parent's code repeats on each of its children.

</MultipleChoice>

<MultipleChoice id="q-z89wff">

Panda Industries' Employees table declares ManagerID as a foreign key to Employees.EmployeeID, with `CHECK (ManagerID <> EmployeeID)`, and foreign key enforcement is on. The expense system routes each expense report to the employee's manager for approval. Which change to the table would the database refuse?

- Setting the chief executive's ManagerID to NULL
  > A foreign key may be NULL, and for a NULL the `CHECK` condition is unknown, so the row passes. The chief executive has no manager.
- Setting two buyers' ManagerID to the same manager
  > A foreign key need not be unique. One manager with many direct reports is the one-to-many relationship working as designed.
- Setting a manager's ManagerID to one of her own direct reports
  > The `CHECK` compares fields of one row at a time, so a loop of two people, each the other's manager, passes. Finding one takes a query.
- [o] Setting a buyer's ManagerID to her own EmployeeID
  > ManagerID would equal EmployeeID in the same row, so the `CHECK` condition is false and the change is refused.

A `CHECK` tests each row on its own, and it can compare two fields of that row. `CHECK (ManagerID <> EmployeeID)` refuses only a row in which an employee is recorded as her own manager, which would let her approve her own expense reports. The other changes pass: NULL is allowed at the top of the hierarchy, many employees may share a manager, and a two-person loop passes because each row, taken alone, names someone else. A loop like that shows up only in a query that joins the table to itself, so an auditor reviewing how approvals are routed would run one.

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

<MultipleChoice id="q-262ayf">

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

<MultipleChoice id="q-64649b">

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

#### Links Between Databases {/* #links-between-databases */}

A foreign key works only inside one database: it can refer to a table that the same database holds, not to a table in another system. Many companies keep master data in one system and transactions in another. Panda Industries, say, keeps its customers in a customer relationship management (CRM) system and its invoices in a separate billing system. Invoices.CustomerID cannot be declared a foreign key to the CRM's customer table, so nothing in either database refuses an invoice for a customer the CRM has never heard of.

Referential integrity still matters across the gap; it has to be applied another way. The usual design copies the master data into the transaction system through an interface, often nightly, and declares the foreign key to the copy. The copy then becomes the weak point, so the control has two parts: the foreign key keeps every invoice pointing to a customer in the copy, and a regular reconciliation of the copy to the CRM, comparing record counts and the customer numbers themselves, shows that the copy is complete and current. Where no copy is kept, the orphan check is run across the two systems instead, on extracts of both tables.

When an examiner finds a relationship that crosses systems, the question is the usual one, how is it enforced, but the answer cannot be a foreign key between the two databases.

<MultipleChoice id="q-hyt5rq">

Kodiak Corp. records sales orders in its order system and maintains its customers in a separate CRM system, where the credit department approves each new customer. Each night an interface copies the CRM's customer list into a Customers table in the order system. Which control best ensures that every order refers to a customer the credit department approved?

- A foreign key from Orders to the CRM's own customer table
  > A foreign key can refer only to a table in the same database, and the CRM's table is in another system.
- An annual review of the copied customer list by the CRM's owner
  > A yearly review is detective and late, and it looks at the copy, not at whether each order points to a customer in it.
- [o] A foreign key to the nightly copy, reconciled to the CRM
  > The foreign key keeps every order pointing to a customer in the copy, and reconciling the copy to the CRM shows that it holds the approved customers and only those.
- A step requiring sales staff to confirm each customer by phone
  > A call confirms that the customer exists, not that the credit department approved it, and it covers only the orders sales staff enter.

Referential integrity across two systems cannot come from a foreign key between them, because a foreign key refers only to a table in its own database. The copy of the customer list in the order system can carry a real foreign key, so the database refuses an order for any customer not in the copy, whatever program or person enters it. The copy is then the weak point, because an interface can fail or pick up the wrong records, so reconciling it to the CRM's approved customers, by record count and customer number, completes the control.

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

<MultipleChoice id="q-gd8gfd">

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

<MultipleChoice id="q-vxz44v">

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

#### Deactivating Instead of Deleting {/* #deactivating-instead-of-deleting */}

`RESTRICT` keeps a customer or vendor with history from being deleted, so the master file needs another way to retire a record. The usual design adds a field that marks the record inactive, such as an InactiveDate that is NULL while the record is in use. The record stays, its history still joins to it, and screens and reports simply select the active records.

A foreign key does not look at that field. It tests only whether the parent row exists, and an inactive vendor's row still exists, so the database accepts a new purchase order or payment for it. Something else has to refuse new transactions: the application, or a **trigger**, a routine the database runs automatically when a row is inserted or changed, which can look up the vendor's InactiveDate and reject the row. Either can be bypassed or switched off, so the examiner also tests the data. This query lists payments made to vendors after they were deactivated:

```sql
SELECT p.PaymentID, p.VendorID, p.PaymentDate, p.Amount
FROM Payments AS p
JOIN Vendors AS v ON p.VendorID = v.VendorID
WHERE p.PaymentDate > v.InactiveDate;
```

For a vendor still in use, InactiveDate is NULL, the comparison is unknown, and its payments drop out, as they should. Payments to inactive vendors matter because a dormant vendor record that nobody watches is a convenient place to send a fraudulent payment.

<MultipleChoice id="q-r8tae7">

Polar Inc. retires vendors it no longer uses by filling in each vendor's InactiveDate. PurchaseOrders.VendorID is declared `NOT NULL REFERENCES Vendors (VendorID) ON DELETE RESTRICT`, and foreign key enforcement is on. No trigger or application check looks at InactiveDate. A buyer enters a purchase order to a vendor that was deactivated last month. What does the database do?

- It accepts the order but sets the order's VendorID to NULL
  > That resembles `SET NULL`, a referential action that applies when a parent row is deleted, and VendorID is `NOT NULL` in any case. Nothing here deletes the vendor.
- [o] It accepts the order, since the vendor's row exists
  > A foreign key checks only that the value matches a parent row. The inactive vendor's row is still in Vendors, so the order passes.
- It refuses the order, because the vendor is marked inactive
  > The foreign key never reads InactiveDate. Refusing orders to inactive vendors takes an application check or a trigger, and neither exists here.
- It refuses the order under the foreign key's `RESTRICT` rule
  > `RESTRICT` governs deleting a vendor that orders still point to. It has no effect on adding an order.

Deactivating a master record keeps its history intact, but it does not stop new transactions. A foreign key asks only whether the vendor exists, and a deactivated vendor still exists, so the order is saved. Polar needs a rule that reads InactiveDate, in the purchasing application or in a trigger, and because either can be bypassed or switched off, the auditor would also query for orders and payments dated after each vendor's InactiveDate.

</MultipleChoice>

<MultipleChoice id="q-hrgbuz">

Kodiak Corp. deactivated vendor 410 on March 31, Year 2, and vendor 420 on June 30, Year 2. Vendor 430 is active, so its InactiveDate is NULL. Kodiak's Year 2 payments to the three vendors were:

| PaymentID | VendorID | PaymentDate | Amount |
|---:|---:|---|---:|
| 1 | 410 | March 15 | \$3,000 |
| 2 | 410 | April 20 | 8,000 |
| 3 | 420 | June 30 | 2,000 |
| 4 | 420 | August 5 | 5,000 |
| 5 | 430 | September 1 | 7,000 |

The auditor runs this section's query, which keeps the payments whose PaymentDate is later than their vendor's InactiveDate. What total do the payments it returns add up to?

- [o] \$13,000
  > Payments 2 and 4 are dated after their vendors were deactivated: \$8,000 + \$5,000.
- \$15,000
  > This also counts payment 3, made on the day vendor 420 was deactivated. The query keeps only payments dated later than InactiveDate.
- \$18,000
  > This counts every payment to the two deactivated vendors, including payment 1, made before vendor 410 was deactivated.
- \$20,000
  > This also counts the payment to vendor 430. Its InactiveDate is NULL, so the comparison is unknown and the row is left out.

The query joins each payment to its vendor and keeps the rows in which PaymentDate is later than InactiveDate. Payment 1 came before vendor 410 was deactivated, and payment 3 on the day vendor 420 was, so neither is later. Payments 2 (\$8,000) and 4 (\$5,000) are, for \$13,000. Vendor 430's InactiveDate is NULL, so the comparison is unknown and its payment drops out, which is right for an active vendor. The \$13,000 calls for follow-up: who approved paying vendors that Kodiak had retired, and to which bank accounts did the money go?

</MultipleChoice>

### Domain Integrity {/* #domain-integrity */}

Every value must belong to its field's **domain**: the values that make sense for it, defined by data type, size, format, allowed values or range, and whether it may be empty. Beyond the data type, two constraints apply the rule. `NOT NULL` requires a value; an invoice with no date cannot be assigned to a period and escapes every cutoff test. `CHECK` tests each value against a condition, such as `CHECK (Amount > 0)` or `CHECK (Status IN ('Open', 'Paid', 'Disputed'))`. Without the status check, a clerk can type "Pd," and the invoice drops out of every report that filters on the recognized statuses.

A `CHECK` rejects a value only when its condition is false. For a NULL the condition is unknown, so the value passes: `CHECK (CreditLimit >= 0)` stops a negative credit limit but lets Sun Bear Sporting's NULL through. Only `NOT NULL` stops a missing value.

<MultipleChoice id="q-cgdpnr">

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

<MultipleChoice id="q-wk7m3q">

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

#### Default Values {/* #default-values */}

A **default** is the value the database stores when an insert leaves a field out. `Status VARCHAR(10) NOT NULL DEFAULT 'Open'` makes every new invoice open unless the insert says otherwise. The default fills only a field the insert omits: in most databases, an insert that supplies NULL on purpose gets NULL, or is refused if the field is `NOT NULL`. Used with `NOT NULL`, a default keeps a required field from ever being empty.

That is also the risk. A default supplies a value nobody entered, and it looks exactly like one somebody did. Suppose Bear Co. declared `InvoiceDate DATE NOT NULL DEFAULT CURRENT_DATE`. The dictionary defines InvoiceDate as the date the goods shipped, but an invoice keyed without a date would get the date it was keyed. Goods shipped on December 30 and billed on January 3 would be dated January 3, moving the sale into the next year, and a query for missing dates would not find it, because nothing is missing. Without the default, `NOT NULL` would have refused the invoice and made the clerk supply the shipping date.

So an examiner reads each default against the dictionary and asks whether it states a true business rule, such as "new invoices are open," or fills in a fact that someone should have supplied, such as the shipping date. The second kind turns missing data into wrong data.

<MultipleChoice id="q-hanrjv">

Grizzly Inc.'s data dictionary defines Invoices.InvoiceDate as the date the goods shipped and marks it required. The schema declares `InvoiceDate DATE NOT NULL DEFAULT CURRENT_DATE`, and Grizzly reports sales by InvoiceDate. Its year ends December 31. On January 4, Year 2, a clerk keys an invoice for goods shipped on December 29, Year 1, and leaves the date out. What does the database do?

- It refuses the invoice, because InvoiceDate is required
  > `NOT NULL` refuses a missing value, but here nothing is missing: the default fills the omitted field before the constraint is checked.
- It saves the invoice dated December 29, Year 1, the shipping date
  > The database cannot know when the goods shipped. The default supplies the date the invoice was keyed, whatever the dictionary says the field means.
- It saves the invoice dated January 4, Year 2, but flags the date as missing
  > A default leaves no trace. The stored date looks like one the clerk entered, so no search for missing dates will find it.
- [o] It saves the invoice dated January 4, Year 2, in Year 2 sales
  > The default fills in the date the invoice was keyed, so a Year 1 shipment is reported as a Year 2 sale.

A default supplies a value when an insert leaves a field out, and `NOT NULL` is then satisfied. Here the default is the current date, while the dictionary defines the field as the shipping date, so the two conflict whenever an invoice is keyed after the day the goods ship. Across a year-end, that moves a sale into the wrong period, and because the field holds a real-looking date, the error escapes any test for missing dates. Without the default, the database would have refused the invoice until the clerk supplied the shipping date, so the examiner reports the default as a design finding and tests cutoff against shipping records.

</MultipleChoice>

#### Blank Is Not NULL {/* #blank-is-not-null */}

`NOT NULL` requires a value, and in most databases an empty piece of text, written `''`, is a value. So is a string of spaces. A vendor saved with a TaxID of `''` passes `NOT NULL` and looks complete to any test that searches only for NULLs, though no taxpayer identification number was entered. (Oracle is the main exception: it stores an empty string as NULL.)

A required text field therefore needs a `CHECK` that refuses empty and all-space values, such as `CHECK (TRIM(TaxID) <> '')`, or better, a check of the field's format. The examiner's test for missing values covers blanks as well as NULLs:

```sql
SELECT VendorID, VendorName
FROM Vendors
WHERE TaxID IS NULL OR TRIM(TaxID) = '';
```

Placeholders are the same problem in another form. Clerks who must fill in a required field before the real value is known type something that fits, such as 00-0000000 for a TIN or N/A for an address. Every constraint that does not test the format accepts it, and a vendor file in which a dozen vendors share the TIN 00-0000000 looks perfectly complete to a test for NULLs. Counting how often each value occurs, with `GROUP BY` and `COUNT(*)`, brings placeholders to the top of the list.

<MultipleChoice id="q-8tvbgv">

Kodiak Corp.'s Vendors table declares `TaxID CHAR(10) NOT NULL`, and the data dictionary requires each vendor's actual TIN. A query for vendors whose TaxID is NULL returns no rows. The auditor then counts the vendors for each TaxID value, and the values held by more than one vendor are:

| TaxID | Vendors |
|---|---:|
| (ten spaces) | 14 |
| 00-0000000 | 6 |
| 36-1234567 | 2 |

Every other TaxID belongs to one vendor. How many vendors have no usable TIN on file?

- 0
  > This trusts the query for NULLs. A blank and a placeholder both pass `NOT NULL` without supplying a TIN.
- 14
  > This counts the blank TINs but not the placeholder. 00-0000000 has the right format, but it is not anyone's TIN.
- [o] 20
  > The 14 blank TINs and the 6 placeholders all pass `NOT NULL` without supplying a real number.
- 22
  > This also counts the two vendors that share 36-1234567. They have a TIN; sharing one is a different finding, a possible duplicate vendor.

`NOT NULL` refuses only NULL. A `CHAR(10)` value of ten spaces and the placeholder 00-0000000 are both values, so both pass, and the query for NULLs finds nothing. Counting how often each value occurs exposes them: 14 blank and 6 placeholder TINs, 20 vendors with no usable number. The two vendors sharing 36-1234567 do have a TIN, and they belong to the duplicate-vendor test instead. The fix is to obtain the missing TINs, then add a `CHECK` that refuses blanks and tests the format. A format check alone would still accept 00-0000000, so vendor setup should also require evidence of the TIN, such as the vendor's Form W-9.

</MultipleChoice>

### Lookup Tables {/* #lookup-tables */}

A `CHECK` that lists the allowed values suits a short list that rarely changes, such as Bear Co.'s three invoice statuses. When the list is long or changes often, a **lookup table** (also called a reference or code table) applies domain integrity better. It holds one row for each allowed value, and the field that uses the values is declared a foreign key to it, so the database refuses any value that is not on the list. The chart of accounts is the classic case: if JournalLines.AccountCode refers to ChartOfAccounts.AccountCode, no journal line can be posted to an account that does not exist.

The design has three advantages. Adding a value becomes a change to data rather than to the schema: the controller adds a new account to ChartOfAccounts, where a `CHECK` would need a database administrator to change the table definition. Each code's description and other attributes, such as an account's type, are stored once, in the lookup table. And the foreign key's `RESTRICT` rule keeps anyone from deleting a code that is still in use. Because a new row in a lookup table widens what the database accepts, only the data's owner should be able to add one, and the additions should be logged and reviewed like any other change to master data.

<MultipleChoice id="q-z4xvk3">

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

<MultipleChoice id="q-pvxh8z">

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

<MultipleChoice id="q-c6pp5e">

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

#### Unique Keys, NULLs, and Indexes {/* #unique-keys-nulls-and-indexes */}

A primary key and a `UNIQUE` constraint both refuse duplicates, but they differ in two ways. A table has one primary key and can have any number of `UNIQUE` constraints. And a primary key can never be NULL, while a `UNIQUE` field can. In most databases, including SQLite, a `UNIQUE` field can even hold many NULLs, because NULL means unknown and two unknowns are not treated as equal. (A few products, such as SQL Server, allow only one.) So `TaxID CHAR(10) UNIQUE` stops two vendors from sharing a TIN but accepts any number of vendors with no TIN at all, which is why the corrected design in the example later in this chapter declares `TaxID CHAR(10) NOT NULL UNIQUE`.

Schema listings also show **indexes**, which can look like constraints. An index is a sorted lookup structure that lets the database find rows by a field's value without reading the whole table, the way a book's index finds a page. A plain index enforces nothing:

```sql
CREATE INDEX ix_vendor_tin ON Vendors (TaxID);         -- faster searches only
CREATE UNIQUE INDEX ux_vendor_tin ON Vendors (TaxID);  -- also refuses duplicates
```

The first makes every search by TIN faster and still accepts two vendors with the same one. The second refuses the duplicate, as a `UNIQUE` constraint would; databases usually enforce primary keys and `UNIQUE` constraints by building just such an index. When the dictionary calls a field unique and the schema shows only an index on it, look for the word `UNIQUE`.

<MultipleChoice id="q-matg8v">

Polar Inc.'s Vendors table declares VendorID as its primary key and `TaxID CHAR(10) UNIQUE`, and its data dictionary says every vendor must have a TIN. A query finds 25 vendors whose TaxID is NULL, and no TIN shared by two vendors. Polar's database treats NULLs in a `UNIQUE` field as most databases do. What does the finding show?

- The `UNIQUE` constraint was disabled when the 25 vendors were saved
  > Nothing had to be disabled. In most databases a `UNIQUE` field accepts any number of NULLs, because NULLs are not treated as equal.
- The 25 vendors break entity integrity, because a key field is NULL
  > Entity integrity concerns the primary key, VendorID, which every vendor has. TaxID is an alternate key, and nothing in the schema requires it.
- [o] The schema lacks the `NOT NULL` that the dictionary's rule requires
  > `UNIQUE` refuses a second vendor with the same TIN but does not require a TIN. Only `NOT NULL` would have refused the 25 vendors.
- The 25 vendors share one TaxID value, so `UNIQUE` should refuse them
  > NULL is not a value that can be shared; it marks a missing one. Two NULLs are not equal, so they are not duplicates.

A `UNIQUE` constraint keeps a field's values from repeating, but unlike a primary key it does not require a value, and in most databases it accepts many NULLs, since one unknown is not equal to another. The 25 vendors therefore passed every constraint in the schema. The finding is the gap between dictionary and schema: the dictionary says the TIN is required, and the schema never says so. Polar should obtain the 25 TINs, checking each against the existing vendors because any of them could be a duplicate in disguise, and then declare `TaxID CHAR(10) NOT NULL UNIQUE`.

</MultipleChoice>

<MultipleChoice id="q-k936jr">

Kodiak Corp.'s data dictionary says every vendor must have a TIN and no two vendors may share one. The schema for its Vendors table reads:

```sql
CREATE TABLE Vendors (
  VendorID   INTEGER PRIMARY KEY,
  VendorName VARCHAR(60) NOT NULL,
  TaxID      CHAR(10) NOT NULL
);

CREATE INDEX ix_vendor_tin ON Vendors (TaxID);
```

Which conclusion about the dictionary's rule is correct?

- The index applies it, so a second vendor with the same TIN is refused
  > A plain index only speeds up searches by TIN. Only an index declared `UNIQUE`, or a `UNIQUE` constraint, refuses a duplicate.
- [o] It is not applied, because the index is not declared `UNIQUE`
  > Nothing in the schema keeps two vendors from sharing a TIN. The index makes searches faster but enforces no rule.
- The primary key applies it, because VendorID identifies each vendor
  > A system-assigned key identifies records, not the supplier behind them. The same supplier entered twice gets two valid VendorIDs.
- `NOT NULL` applies it, because every vendor must have a TIN
  > `NOT NULL` requires a TIN; it does not stop two vendors from having the same one.

An index is a lookup structure that lets the database find rows quickly, and on its own it enforces nothing. `CREATE UNIQUE INDEX`, or a `UNIQUE` constraint on TaxID, would refuse a second vendor with the same TIN, and the database would build the same kind of index to do it. As declared, Kodiak's design applies the dictionary's requirement that every vendor have a TIN, through `NOT NULL`, but not its rule that no two share one, so the examiner reports the gap between dictionary and schema and runs the duplicate-TIN query to see whether the gap has already been used.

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

<MultipleChoice id="q-a76xjm">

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

<MultipleChoice id="q-4h94e5">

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

<MultipleChoice id="q-pc9hx6">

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

<MultipleChoice id="q-j6kp34">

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

<MultipleChoice id="q-tmnhgk">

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

<MultipleChoice id="q-5wnhzv">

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

<MultipleChoice id="q-eurdew">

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

#### Querying the System Catalog {/* #querying-the-system-catalog */}

Comparing a dictionary with the schema by eye works for one table. For a whole database, the examiner queries the system catalog, which lists every field the database actually holds. In databases that offer the standard `INFORMATION_SCHEMA` views, this query lists each field of Bear Co.'s Invoices table with its type and whether it may be NULL:

```sql
SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'Invoices';
```

IS_NULLABLE reads YES or NO. Matched field by field against the dictionary, the result becomes a list of exceptions, and each kind is a different finding:

| Catalog shows | Dictionary says | Finding |
|---|---|---|
| IS_NULLABLE is YES | Required | A required field the database does not enforce |
| A field | Nothing | A field whose meaning nobody has written down |
| Nothing | A field | A documented field the database does not have |
| One data type | Another | A field stored differently from its definition |

Other catalog views list the declared keys and constraints (`INFORMATION_SCHEMA.TABLE_CONSTRAINTS`, for example), so the same approach finds primary and foreign keys that the dictionary names and the schema never declared. SQLite has no `INFORMATION_SCHEMA` and offers the same facts through commands such as `PRAGMA table_info`. Either way, the catalog shows what is declared, not what the existing rows obey, so the data tests still follow.

<MultipleChoice id="q-4dsjss">

Grizzly Inc.'s data dictionary describes six fields in its Payments table: PaymentID, VendorID, PaymentDate, and Amount are required, and CheckNumber and Memo are optional. An auditor runs a catalog query on the table and gets:

| COLUMN_NAME | DATA_TYPE | IS_NULLABLE |
|---|---|---|
| PaymentID | int | NO |
| VendorID | int | NO |
| PaymentDate | date | YES |
| Amount | decimal | YES |
| CheckNumber | varchar | YES |
| ApprovedBy | int | YES |

How many exceptions does a comparison of the dictionary with the catalog produce?

- 2
  > This counts only the two required fields that allow NULL. Comparing the two lists of fields finds two more exceptions, ApprovedBy and Memo.
- 3
  > This compares only the fields the catalog lists, so it misses Memo, which the dictionary describes and the table does not have.
- [o] 4
  > PaymentDate and Amount are required but allow NULL, ApprovedBy is undocumented, and Memo is documented but missing.
- 5
  > This also counts CheckNumber, but the dictionary makes it optional, so allowing NULL agrees with its definition.

Compare in both directions. Of the fields in both lists, PaymentDate and Amount are required by the dictionary but nullable in the database, two exceptions, while CheckNumber is optional and nullable, which agrees. ApprovedBy is in the catalog only, so nobody has documented it, a serious gap for a field that sounds like evidence of approval. Memo is in the dictionary only, so the table does not have it. That is 4 exceptions, each a different finding, and the two nullable required fields also call for a data test for payments already saved with no date or amount.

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

<MultipleChoice id="q-23mm7g">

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

<MultipleChoice id="q-vyymg7">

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

<MultipleChoice id="q-xn6xs6">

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

<MultipleChoice id="q-jrt8y9">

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

<MultipleChoice id="q-cmzjcb">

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

<MultipleChoice id="q-swfn65">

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

<MultipleChoice id="q-m92fwj">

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

<MultipleChoice id="q-bvak5x">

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

#### Calculated Fields {/* #calculated-fields */}

A **calculated** (or derived) field holds a value that can be worked out from other stored data. Two kinds turn up in accounting tables, and normalization treats both as a fact stored a second time.

The first is calculated from other fields in the same row. If InvoiceLines stored a LineTotal beside Quantity and UnitPrice, LineTotal would depend on two non-key fields rather than on the key, the same kind of dependency third normal form removes. Change the quantity on a line without changing its total, and the row disagrees with itself.

The second is calculated from the calendar, such as an employee's age or an invoice's days outstanding. Stored, such a value is right only on the day it is computed. A DaysOutstanding field updated whenever an invoice is edited would show 10 for an invoice dated November 1 and last edited November 11, and it would still show 10 on December 31, when the invoice is 60 days old.

The cure for both is to calculate when reading: a query can work out `Quantity * UnitPrice`, or the days between InvoiceDate and the aging date, every time it runs. For values calculated from the row, many databases also offer a computed (generated) column, which the database maintains itself, so it cannot drift. A calculated value stored any other way is deliberate redundancy, acceptable only when it is documented and reconciled, like Bear Co.'s stored invoice totals in the next section.

<MultipleChoice id="q-qphccj">

Panda Industries' InvoiceLines table is keyed by (InvoiceID, LineNumber) and holds ProductID, Quantity, UnitPrice, and LineTotal. The billing program sets LineTotal to Quantity times UnitPrice when a line is saved, and clerks can later edit any field. Which field is stored redundantly?

- [o] LineTotal, because Quantity and UnitPrice determine it
  > LineTotal depends on two non-key fields, so it is a second copy of a fact the row already holds, and an edit to the quantity or price can leave it wrong.
- InvoiceID, because it repeats on every line of an invoice
  > InvoiceID is part of the key and a foreign key to Invoices. It repeats by design, linking each line to its invoice.
- ProductID, because Products already lists every product
  > ProductID is a foreign key: it points to the product rather than copying its details, which is how tables are linked.
- UnitPrice, because Products already holds each list price
  > UnitPrice is the price charged on this line, which can differ from the list price and must not change when the list price does.

A calculated field repeats a fact the table already holds. LineTotal is determined by Quantity and UnitPrice, two non-key fields, the kind of dependency third normal form removes, and because clerks can edit the line, the stored total can drift from the values it came from. Panda can drop the field and calculate `Quantity * UnitPrice` in queries, make LineTotal a computed column, or keep it and reconcile it. The other fields only look redundant: a foreign key repeats by design, and the price charged is a fact about the line.

</MultipleChoice>

<MultipleChoice id="q-59r8et">

Kodiak Corp.'s Invoices table stores DaysOutstanding, which the billing program recalculates only when an invoice is edited. The receivables aging, prepared at December 31, Year 1, reads the field and lists invoices more than 45 days old as past due. Invoice 812, for \$9,000, is dated November 6, Year 1, and was last edited on November 21, Year 1, to correct the customer's address. What age does the aging show for invoice 812, and what is its actual age at December 31, Year 1, respectively?

- 15 days; 40 days
  > 15 days is what the aging shows, but 40 days measures the actual age from the last edit. The age runs from the invoice date, November 6.
- [o] 15 days; 55 days
  > The field was last calculated on November 21, 15 days after the invoice date, and on December 31 the invoice is 55 days old.
- 40 days; 55 days
  > 40 days is how far the stored value has fallen behind, the time since it was last calculated, not the value the aging reads.
- 55 days; 55 days
  > This assumes the stored field is current. It was last calculated on November 21 and has not changed since.

Days outstanding is calculated from the calendar, so a stored value is right only on the day it was computed. On November 21 the invoice was 15 days old (November 6 to November 21), and the field still says 15. At December 31 it is 55 days old (24 days left in November plus 31 in December). The aging therefore lists a \$9,000 past-due invoice as current. The fix is for the aging to calculate each invoice's age from InvoiceDate every time it runs.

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

<MultipleChoice id="q-5ctr6j">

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

<MultipleChoice id="q-p34atm">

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

### Finding Dependencies in Sample Rows {/* #finding-dependencies-in-sample-rows */}

The normal forms are tests of **dependencies**. One field determines another when each value of the first goes with exactly one value of the second: CustomerID determines CustomerName, and InvoiceID determines CustomerID. On the exam, as in practice, dependencies often have to be judged from a table layout and a few sample rows, and sample rows can do only half the job.

Rows can **disprove** a dependency. If two rows have the same value in one field and different values in another, the first does not determine the second. Bear Co.'s 1NF table shows the Trail Tent at \$400 on every line, but a single line billing it at \$380 would prove that ProductID does not determine UnitPrice.

Rows cannot **prove** one. In the sample Products table, every product has a different list price, so ListPrice appears to determine ProductName, but nothing stops two products from sharing a price tomorrow. Whether a dependency holds is a business rule, and the place to confirm it is the data dictionary or the data's owner: does each item code have exactly one description, or can the description vary by warehouse? So the examiner uses the rows to rule dependencies out and the dictionary to rule them in, and only then decides which normal form a table breaks.

<MultipleChoice id="q-5au6kb">

An auditor reviews these sample rows from Grizzly Inc.'s Shipments table, whose primary key is ShipmentID:

| ShipmentID | CarrierID | CarrierName | DriverID | DriverName | Weight (pounds) |
|---:|---|---|---|---|---:|
| 901 | C1 | Glacier Freight | D7 | Lee | 1,200 |
| 902 | C2 | Arctic Haul | D9 | Ruiz | 800 |
| 903 | C1 | Glacier Freight | D8 | Patel | 1,200 |
| 904 | C1 | Glacier Freight | D7 | Lee | 450 |

Which dependency do the rows disprove?

- CarrierID determines CarrierName
  > C1 appears three times, always as Glacier Freight, so the rows are consistent with this dependency. They cannot prove it, but they do not disprove it.
- DriverID determines DriverName
  > D7 appears twice, both times as Lee, so the rows are consistent with this dependency.
- [o] CarrierID determines DriverID
  > C1 appears with driver D7 on shipments 901 and 904 and with D8 on shipment 903. One carrier, two drivers: CarrierID does not determine DriverID.
- Weight determines CarrierID
  > Both 1,200-pound shipments went by C1, so the rows happen to fit this pattern. They do not disprove it, though no business rule would make it true.

Sample rows can disprove a dependency but never prove one: two rows with the same value in one field and different values in another show that the first does not determine the second. Only CarrierID and DriverID fail that test, since carrier C1 appears with drivers D7 and D8. The other three pairings fit the rows. Two of them, the carrier's name and the driver's name, are dependencies the business would confirm, and they put the table out of third normal form, because each name depends on a non-key ID. The weight pattern is a coincidence of four rows, which is why the rows rule dependencies out and the dictionary rules them in.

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

<MultipleChoice id="q-95sc2c">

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

### Rules That Span Rows or Tables {/* #rules-that-span-rows-or-tables */}

Each kind of constraint tests one thing. A `CHECK` tests a condition on the fields of the row being saved, so it can do arithmetic with them and compare them, as in `CHECK (Quantity * UnitCost <= 100000)`, but in most databases it cannot look at other rows or other tables. `UNIQUE` and the primary key compare one value across rows, and a foreign key looks up one row in another table, but neither adds anything up. Many business rules need more than that:

| Rule | Why no constraint applies it |
|---|---|
| An invoice's Amount equals the total of its lines | It adds up rows in another table |
| A customer's open invoices stay within its credit limit | It adds up rows and compares the total with another table |
| A PO of \$15,000 or more is approved by the purchasing manager | The PO's total comes from its lines |
| A payment is not dated before the invoice it pays | It compares the row with a row in another table |

Rules like these are applied by the application or by a trigger, which can query other tables and refuse the change. An examiner treats both with the caution that disabled constraints call for: an application can be bypassed by imports and direct changes, and a trigger can be switched off, often for the same bulk loads and migrations. So for each such rule, the examiner finds out where it is applied and tests the data with a query, such as the reconciliation of stored totals under denormalization above, or the credit limit test in [SQL Queries](./sql-queries.md#example-customers-over-their-credit-limit).

<MultipleChoice id="q-46r584">

Panda Industries' POLines table holds PONumber, LineNumber, ItemCode, Quantity, and UnitCost. Its other tables hold customers, invoices, invoice lines, and payments. Which of the following rules could Panda apply with a `CHECK` constraint?

- Each customer's open invoices total no more than its credit limit
  > This adds up a customer's invoices and compares the total with a field in Customers. A `CHECK` sees only the row being saved.
- Each invoice's Amount equals the total of the invoice's lines
  > The lines are rows in another table. Keeping the total equal to them takes a trigger or a reconciliation.
- Each payment is dated on or after the invoice it pays
  > The invoice's date sits in another table, out of reach of a `CHECK` on Payments.
- [o] Each PO line's quantity times unit cost is under \$100,000
  > Quantity and UnitCost are fields of the same row, and a `CHECK` can do arithmetic with them: `CHECK (Quantity * UnitCost < 100000)`.

A `CHECK` tests a condition on the row being saved. It can compare that row's fields and do arithmetic with them, but in most databases it cannot read other rows or other tables. A limit on a line's extended cost uses only Quantity and UnitCost from the same row, so a `CHECK` on POLines can apply it. The other three rules each need data from other rows or tables, so they fall to a trigger or the application, and the examiner tests them with queries.

</MultipleChoice>

<MultipleChoice id="q-avp4v3">

Kodiak Corp. applies its credit rule, that a customer's open invoices may not exceed its credit limit, with a trigger on the Invoices table. During a data migration, the database administrator disabled the trigger for two days and then enabled it again. Which response by the auditor best addresses the risk?

- [o] Query the data for customers whose open invoices exceed their limits
  > A disabled trigger refuses nothing, so invoices saved during the migration may break the rule. Only a test of the data shows whether any do.
- Confirm that the trigger is enabled now, which shows the rule held all year
  > The trigger's state today says nothing about the two days it was off. Invoices saved then were never checked.
- Recommend replacing the trigger with a `CHECK` constraint on Invoices
  > A `CHECK` sees only the row being saved, so it cannot add up a customer's invoices or read its credit limit.
- Recommend replacing the trigger with a foreign key from Invoices to Customers
  > A foreign key checks only that the customer exists. It cannot compare a total with the credit limit.

Rules that span rows or tables are applied by triggers or by the application, and both can be switched off or bypassed, just as constraints can. Enabling the trigger again protects new invoices but does nothing about those saved while it was off, so the auditor tests the data: total each customer's open invoices, compare the total with its credit limit, and follow up every exception, looking first at invoices saved during the migration. Neither a `CHECK` nor a foreign key could apply this rule.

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

<MultipleChoice id="q-kcskfa">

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

<MultipleChoice id="q-kzcdma">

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

1. {/* #q-5snxen */} **Grizzly Inc.**'s Employees table has the fields EmployeeID (a number the payroll system assigns), SSN, EmployeeName, and DepartmentID. Which fields are candidate keys, which makes the better primary key, and what constraint should the other have?

2. {/* #q-kpju9h */} A developer at **Bear Co.** proposes `ON DELETE CASCADE` on the foreign key from Invoices to Customers "so that deleting a customer cleans up its data." Using the sample database, what would happen if Grizzly Inc. were deleted, and what rule should be used instead?

3. {/* #q-rggz2g */} **Polar Inc.**'s Orders table has the fields OrderID (the primary key), CustomerID, CustomerName, CustomerCity, and OrderTotal. Which normal form does the table violate, what problem can that cause, and how would you fix it?

4. {/* #q-w45j5s */} A timesheet table has the composite primary key (EmployeeID, ProjectID) and the fields HoursWorked, EmployeeName, and ProjectBudget. Which normal form does it violate, and how would you fix it?

5. {/* #q-wr6vpd */} **Panda Industries**' data dictionary says Invoices.Status may be Open, Paid, or Disputed. `SELECT DISTINCT Status FROM Invoices` returns Open, Paid, Disputed, Void, and paid. What does this show, and what should be done?

6. {/* #q-3bcb7e */} An Invoices table has 1,200 rows, but `SELECT COUNT(DISTINCT InvoiceID) FROM Invoices` returns 1,198. What does this tell you about entity integrity, and what two queries would you run next?

7. {/* #q-btrdqz */} **Bear Co.**'s data warehouse has a customer dimension table that repeats each customer's region name and regional manager on every customer row. An IT reviewer reports this as a normalization deficiency. Do you agree?

:::tip[Answers]

1. **EmployeeID and SSN** are candidate keys, since each identifies one employee. EmployeeID, a surrogate key, makes the better primary key: an SSN is confidential and would be copied into every table that refers to an employee, it may be missing when a new hire is first set up, and it may need correcting. SSN should be declared **`UNIQUE`**, so the same person cannot be set up twice, which is one way a ghost employee gets onto the payroll.

2. The delete would also erase **invoices 5002 and 5005, \$75,000 of receivables, all of it open**, along with their lines and their audit trail. The foreign key should use **`RESTRICT`** (or `NO ACTION`), so a customer with invoices cannot be deleted; customers no longer active should be marked inactive instead.

3. It violates **third normal form (3NF)**. CustomerName and CustomerCity depend on CustomerID, a non-key field, rather than on OrderID (a transitive dependency). Every order repeats the customer's details, so when a customer moves, every one of its order rows must be updated, and missing one leaves the data inconsistent. Move CustomerName and CustomerCity to a Customers table keyed by CustomerID, and keep CustomerID in Orders as a foreign key, with **referential integrity** enforced so that no order can point to a customer who does not exist.

4. It violates **second normal form (2NF)**. EmployeeName depends only on EmployeeID and ProjectBudget only on ProjectID, so each depends on part of the key. Move them to an Employees table and a Projects table, and keep the timesheet table as (EmployeeID, ProjectID, HoursWorked) with both IDs as foreign keys. It is then a junction table for the many-to-many relationship between employees and projects.

5. **Domain integrity is not enforced**: with no `CHECK` or lookup table on Status, any text can be saved. In a database that compares text exactly, queries for `Status = 'Paid'` miss the "paid" rows, so those invoices may be reported as unpaid. "Void" is either a real status the dictionary does not list or an invalid entry. Find out which, correct the "paid" rows, update the dictionary if Void is legitimate, and add a `CHECK` or lookup table that matches it.

6. InvoiceID is **not enforced as a primary key**. `COUNT(DISTINCT)` counts each value once and ignores NULLs, so the gap of 2 means duplicate numbers, NULL numbers, or both. Run `SELECT InvoiceID, COUNT(*) FROM Invoices GROUP BY InvoiceID HAVING COUNT(*) > 1` and `SELECT * FROM Invoices WHERE InvoiceID IS NULL`, find out how the rows were saved, then declare the primary key.

7. **Not necessarily.** Star schema dimensions are denormalized on purpose, so reports need fewer joins. The design is acceptable if the table is loaded by a controlled ETL process from normalized sources, users cannot edit it, each load is reconciled to the source, and the design is documented in the data dictionary. It would be a deficiency if users updated the table directly, because then the anomalies normalization prevents could occur.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-v7kube">

Kodiak Corp. stores each shipment's ShipDate in a `VARCHAR(10)` field, as text in month/day/year form. An auditor plans a revenue cutoff test that selects shipments by comparing ShipDate with the year-end date. Which problem does the data type create?

- [o] Dates compare character by character, so they sort by month first
  > Compared as text, a date in January of the next year sorts before one in December, because "0" comes before "1", so January shipments land on the wrong side of year-end.
- Dates are stored only approximately, so some shift by a day or two
  > Approximation is a property of floating-point numbers. Text stores exactly the characters entered.
- Dates cannot be compared at all, so the cutoff query returns an error
  > The database compares text without complaint, one character at a time from the left. That is the problem: the query runs and returns the wrong rows.
- Dates sort correctly but cannot be shown in any other format
  > Text dates do not sort correctly. In month/day/year form they sort by month, then day, then year, so December of one year comes after January of the next.

The data type is the first integrity rule. A `DATE` field compares dates in time order, but text is compared one character at a time from the left, so month/day/year text puts every January before every December, whatever the years. A cutoff test on such a field puts January shipments of the new year on the wrong side of year-end and raises no error. ShipDate should be declared `DATE`, which also refuses impossible values such as 02/30.

</MultipleChoice>

<MultipleChoice id="q-4r29xh">

Polar Inc.'s Vendors table has four fields: VendorID, a number the system assigns, declared as the primary key; TaxID, which every vendor has and no two vendors share; DUNSNumber, a credit agency's identifier, which every vendor also has and no two vendors share; and VendorName, which two unrelated vendors could share. How many candidate keys and how many alternate keys does the table have, respectively?

- 1; 2
  > This treats "candidate key" as another name for the primary key. Every field that could identify each record is a candidate key, the primary key included.
- [o] 3; 2
  > VendorID, TaxID, and DUNSNumber could each identify a vendor. VendorID was chosen as the primary key, so the other two are alternate keys.
- 3; 3
  > This counts the primary key as an alternate key too. An alternate key is a candidate key that was not chosen.
- 4; 3
  > This counts VendorName, but two vendors could share a name, so it cannot identify each record.

A candidate key is any field, or minimal set of fields, that could identify each record: it must be unique and never NULL. VendorID, TaxID, and DUNSNumber all qualify, the system-assigned key included. The designer chose VendorID as the primary key, which makes TaxID and DUNSNumber alternate keys, and each should be declared `NOT NULL UNIQUE` so that the database keeps it required and unique. VendorName fails the test because names can repeat.

</MultipleChoice>

<MultipleChoice id="q-4ajt2b">

Kodiak Corp. plans to make each vendor's taxpayer identification number (TIN) the primary key of its Vendors table. Purchasing often sets up a new vendor and issues its first purchase order before the vendor's Form W-9, which supplies the TIN, arrives. What will the database do with a new vendor whose TIN is not yet known?

- [o] Refuse it, because a primary key can never be NULL
  > Entity integrity requires a value in every primary key. Until the TIN arrives, the vendor cannot be saved, which pushes clerks toward placeholder TINs.
- Assign it a temporary TIN until the Form W-9 arrives
  > A database supplies values only for fields designed to receive them, such as a system-assigned key or a field with a default. A natural key has to be entered.
- Accept it with a NULL TIN and flag it for follow-up
  > A primary key can never be NULL, and the database flags nothing; it refuses the row.
- Accept it, but treat its purchase orders as orphans
  > An orphan is a child row whose foreign key matches no parent. Here the parent row itself cannot be saved, so its orders cannot be saved either.

A natural key such as a TIN makes a poor primary key partly because it can be missing when the record is created. A primary key must be unique and never NULL, so a vendor with no TIN cannot be saved at all. In practice clerks then enter placeholders such as 00-0000000 to get past the rule, which turns missing data into wrong data. A surrogate VendorID as the primary key, with the TIN declared `UNIQUE` and required before the vendor is approved for payment, avoids both problems.

</MultipleChoice>

<MultipleChoice id="q-3qgb5s">

Panda Industries keeps each employee's direct deposit bank details in an EmployeeBank table, apart from Employees, so that only payroll staff can read them. Each employee may have at most one EmployeeBank row, and every row must belong to an existing employee. Which declaration of EmployeeBank.EmployeeID applies both rules?

- `EmployeeID INTEGER PRIMARY KEY`
  > The key allows each employee only one row, but with no `REFERENCES` clause a row could name an employee who does not exist.
- `EmployeeID INTEGER NOT NULL REFERENCES Employees (EmployeeID)`
  > The foreign key ties each row to a real employee, but a foreign key may repeat, so an employee could have several rows: one-to-many.
- [o] `EmployeeID INTEGER PRIMARY KEY REFERENCES Employees (EmployeeID)`
  > As the primary key, EmployeeID can appear only once in EmployeeBank, and as a foreign key it must match an employee: a one-to-one relationship.
- `EmployeeID INTEGER NOT NULL REFERENCES Employees (EmployeeID) ON DELETE CASCADE`
  > The referential action decides what happens when an employee is deleted. It does not stop an employee from having several rows.

A one-to-one relationship is built by making the foreign key also the primary key, as Bear Co.'s CustomerTax table does with CustomerID. The primary key keeps each employee to one row, and the `REFERENCES` clause keeps every row tied to a real employee. Tables like this usually exist, as here, to give sensitive data its own access rights: payroll staff can be granted EmployeeBank while other users read only Employees.

</MultipleChoice>

<MultipleChoice id="q-3v2nhz">

Bear Co. wants a list of each customer's name beside the name of every product the customer has bought. Customers and Products hold the names. Using the sample database, which other tables must the query join?

- Invoices only, because it holds each sale's CustomerID
  > Invoices links a sale to its customer, but it holds no ProductID. Without InvoiceLines, the query cannot reach the products.
- InvoiceLines only, because it holds each sale's ProductID
  > InvoiceLines links a line to its product, but it holds no CustomerID. Without Invoices, the query cannot reach the customers.
- None, since Customers and Products can be joined directly
  > The two tables share no field, so there is nothing to join them on. Customers and products are linked only through the sales.
- [o] Invoices and InvoiceLines, the chain between the two
  > Customers links to Invoices by CustomerID, Invoices to InvoiceLines by InvoiceID, and InvoiceLines to Products by ProductID.

Customers and products have a many-to-many relationship: a customer buys many products, and a product is sold to many customers. The database resolves it through the sales. Invoices sits on the many side of Customers, and InvoiceLines is the junction table between Invoices and Products. A query that pairs customers with products must follow the foreign keys along that whole chain, joining all four tables. Leaving out a link either breaks the query or, if the analyst joins on some other field, produces pairings that never happened.

</MultipleChoice>

<MultipleChoice id="q-rabwcz">

Bear Co. defines this view for its receivables report:

```sql
CREATE VIEW OpenByCustomer AS
SELECT c.CustomerName, i.InvoiceID, i.Amount
FROM Invoices AS i
JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE i.Status = 'Open';
```

Using the sample database's Customers and Invoices tables, what total of Amount does the view return?

- \$4,000
  > This is the open invoice the view leaves out, invoice 5007, not the total it returns.
- [o] \$106,000
  > The inner join drops invoice 5007, whose customer 199 does not exist, leaving five open invoices: \$45,000 + \$18,000 + \$30,000 + \$7,000 + \$6,000.
- \$110,000
  > This counts every open invoice, including 5007. An inner join keeps only invoices with a matching customer, and customer 199 has none.
- \$115,500
  > This adds disputed invoice 5004 (\$9,500) to the five open invoices the view returns. The view selects only the status Open.

A view runs its query each time it is read, so its definition decides what the report sees. Six invoices are Open, totaling \$110,000, but invoice 5007 points to customer 199, an orphan that the inner join drops, so the view returns \$106,000. The orphan's \$4,000 is invisible in every report built on the view, which is why a referential integrity failure is also a completeness problem, and why the report should be reconciled to the Invoices table itself. The view also leaves out disputed invoice 5004, for which Bear has not been paid either.

</MultipleChoice>

<MultipleChoice id="q-94hdgu">

Bear Co.'s Invoices table declares `CustomerID INTEGER NOT NULL REFERENCES Customers (CustomerID) ON DELETE RESTRICT ON UPDATE CASCADE`, and foreign key enforcement is on. Bear renumbers Kodiak Partners, customer 104, as customer 404. Kodiak has one invoice, 5006, with two lines in InvoiceLines, and no row in CustomerTax. What happens?

- [o] Invoice 5006 now shows customer 404, and its lines are unchanged
  > `ON UPDATE CASCADE` carries the new key into every invoice that points to it. The lines refer to the invoice by InvoiceID, which has not changed.
- Invoice 5006 and both of its lines now show customer 404
  > InvoiceLines holds InvoiceID and ProductID, not CustomerID, so the lines have nothing to update.
- The renumbering is refused, because invoice 5006 still refers to customer 104
  > That is what `RESTRICT` or `NO ACTION` would do on update. This key declares `ON UPDATE CASCADE` and applies `RESTRICT` only to deletes.
- Invoice 5006 and both of its lines are deleted, with Kodiak's old record
  > Renumbering is an update, not a delete, so no row is deleted, and the delete rule here is `RESTRICT` in any case.

A foreign key's referential actions cover updates as well as deletes. With `ON UPDATE CASCADE`, changing a customer's key changes it in every child row that points to it, so invoice 5006 follows Kodiak from 104 to 404. Its two lines are children of the invoice, not of the customer: they refer to InvoiceID, which did not change. That is why `ON UPDATE CASCADE` is the usual choice even where deletes are restricted, though a surrogate key that never changes makes the question rare.

</MultipleChoice>

<MultipleChoice id="q-x5drub">

Grizzly Inc. is deciding how to apply domain integrity to four coded fields. For which field is a `CHECK` that lists the allowed values a better fit than a lookup table?

- Invoices.SalesRegion, whose regions are reorganized every year
  > A list that changes yearly would need a database administrator to change the table definition each time. A lookup table lets the data's owner add regions as data.
- JournalLines.AccountCode, with new accounts added several times a year
  > A chart of accounts is long and grows, the classic case for a lookup table that also stores each account's description and type.
- Orders.ProductCategory, with categories added each selling season
  > A list that grows each season belongs in a lookup table, so that adding a category is a change to data, not to the schema.
- [o] Payments.Method, which has been Check, ACH, or Wire for years
  > Three values that rarely change suit a `CHECK`, which applies the list in the table definition with nothing more to maintain.

Both designs apply domain integrity. A `CHECK` listing the values suits a short list that rarely changes, such as Bear Co.'s three invoice statuses or Grizzly's three payment methods. When the list is long or changes often, a lookup table referred to by a foreign key fits better: the data's owner adds new values as rows, each value's description is stored once, and the schema stays unchanged. Whoever can add rows to a lookup table then decides what the database accepts, so that right must be limited.

</MultipleChoice>

<MultipleChoice id="q-hap5ug">

Kodiak Corp.'s JournalLines.AccountCode is declared `NOT NULL REFERENCES ChartOfAccounts (AccountCode) ON DELETE RESTRICT`, and foreign key enforcement is on. The controller wants to retire account 6150, a travel expense account with 40 journal lines posted to it, and asks a database administrator to delete its row from ChartOfAccounts. What happens, and what should Kodiak do?

- The account and its 40 lines are deleted, which clears the account
  > That is what `CASCADE` would do, erasing posted entries and their audit trail. The key declares `RESTRICT`.
- The account is deleted, and the 40 lines keep 6150 as orphans
  > With enforcement on, the database does not leave orphans; it refuses the delete while lines still refer to 6150.
- [o] The delete is refused, so the account should be marked inactive
  > `RESTRICT` refuses to delete a parent that children still point to. Marking the account inactive keeps its history, and the system can then refuse new postings to it.
- The delete is refused, so the 40 lines should be deleted first
  > Deleting posted lines to make way for a delete destroys the general ledger's history. Accounts with postings are deactivated, never deleted.

A lookup table is a parent table, and the foreign key's delete rule protects it like any other: with `RESTRICT`, an account that journal lines still use cannot be deleted. The way to retire it is to mark it inactive, which keeps every past posting tied to a real account. As with any deactivated master record, the foreign key will still accept new lines posted to 6150, so the general ledger system, or a trigger, must refuse postings to inactive accounts, and the auditor can query for lines dated after the account was retired.

</MultipleChoice>

<MultipleChoice id="q-p76bpq">

Bear Co.'s sample database is defined by the schema shown earlier in this chapter, with every rule written in, and foreign key enforcement is on. Which of the following new rows would the database accept?

- A second product named Sleeping Bag, at a list price of \$120
  > ProductName is declared `UNIQUE`, so a second Sleeping Bag is refused.
- A line on invoice 5002 for 0 camp stoves at \$80 each
  > `CHECK (Quantity > 0)` refuses a quantity of zero.
- A new invoice for Grizzly Inc. with a status of Void
  > `CHECK (Status IN ('Open', 'Paid', 'Disputed'))` refuses Void.
- [o] A line on invoice 5006 for 5 tents at \$380 each, below list
  > No constraint ties UnitPrice to ListPrice, and none should, because the price charged is a fact about the line. The quantity and price are positive, and the pair (5006, 201) is new.

Read each proposed row against the constraints. ProductName is `UNIQUE`, Quantity must exceed zero, and Status is limited to three values, so the first three rows are refused. The tent line passes every constraint: invoice 5006 and product 201 both exist, the pair (5006, 201) is not yet in InvoiceLines, and the quantity and price are positive. Nothing ties UnitPrice to the product's ListPrice, because normalization keeps the price charged on the line as a fact separate from the price on the list. Whether the discount was approved is a business rule outside the schema, tested with a query that compares the two prices.

</MultipleChoice>

<MultipleChoice id="q-tz893k">

An auditor comparing Bear Co.'s invoice totals with its sales tax returns needs to know whether Invoices.Amount includes sales tax. Which element of the field's data dictionary entry answers the question?

- Type and size
  > The type and size (decimal, 12 digits, 2 after the point) say how the amount is stored, not what it includes.
- [o] Description
  > The description gives the field's business meaning in plain words. Bear's entry reads "Invoice total before sales tax, in U.S. dollars."
- Allowed values
  > The allowed values (greater than 0; required) say which amounts are valid, not what an amount is made of.
- Source
  > The source (the sum of the invoice's lines) says where the amount comes from, which leaves open whether the lines include tax.

A data dictionary records each field's meaning as well as its technical details. The description is where the meaning lives, and Bear's entry for Amount says it is the invoice total before sales tax. Without it, an auditor could compare amounts that exclude tax with amounts that include it and report a difference that is not there. The type, allowed values, and source each answer a different question, and the owner, the controller, is the person to ask when a description is missing or unclear.

</MultipleChoice>

<MultipleChoice id="q-zsw7ue">

Kodiak Corp.'s Orders table has the primary key OrderID and the fields OrderDate, CustomerID, CustomerName, and CustomerPhone. Every field holds a single value. When a customer changes its telephone number, a clerk updates its three most recent orders but not its 40 older ones, so the table now shows two numbers for the customer. Which problem has occurred, and which normal form does the table break, respectively?

- [o] An update anomaly; third normal form
  > The number is stored on many rows and was changed on only some, and it depends on CustomerID, a non-key field: a transitive dependency.
- An update anomaly; second normal form
  > Second normal form concerns fields that depend on part of a composite key. OrderID is a single field, so the table is in 2NF.
- An update anomaly; first normal form
  > Every field holds one value and there is no repeating group, so the table is in 1NF. Repetition across rows is a question for the higher forms.
- An insert anomaly; third normal form
  > An insert anomaly is a fact that cannot be recorded until an unrelated one exists. Here a fact was recorded and then changed in only some places.

Storing a fact on many rows invites an update anomaly: change it in some places and the table gives two answers, as Polar Inc.'s two credit limits did in Bear Co.'s old spreadsheet. The cause is the design. CustomerName and CustomerPhone describe the customer, so they depend on CustomerID, a non-key field, rather than on OrderID: a transitive dependency, which third normal form forbids. Moving them to a Customers table keyed by CustomerID stores each number once, so one change updates it everywhere.

</MultipleChoice>

<MultipleChoice id="q-gmjh9t">

Grizzly Inc. tracks sales in one table with a row for each product on each order. Its primary key is (OrderID, ProductID), and its other fields are Quantity, ProductName, OrderDate, CustomerID, and CustomerName. Each order is for one customer. How many tables result when the table is normalized to third normal form?

- 1
  > This treats the table as already in third normal form because every field holds one value. That makes it 1NF only: several fields depend on part of the key.
- 2
  > This moves every field that depends on part of the key into one table, but the product fields depend on ProductID and the order fields on OrderID, so they need separate tables.
- 3
  > This stops at second normal form. Orders would still hold CustomerName, which depends on CustomerID, a non-key field.
- [o] 4
  > Order lines, products, orders, and customers each get a table keyed by what their fields depend on.

Test each field against the key. Quantity depends on the whole key, so it stays in the lines table, keyed by (OrderID, ProductID). ProductName depends on ProductID alone, and OrderDate and CustomerID on OrderID alone, so second normal form moves them to Products and Orders. CustomerName depends on CustomerID, a non-key field in Orders, so third normal form moves it to Customers. The result is four tables, the same shape as Bear Co.'s sales database, and joining them on their keys rebuilds the original rows.

</MultipleChoice>

<MultipleChoice id="q-2m9f9f">

The data dictionary entry for Panda Industries' PurchaseOrders.BuyerName reads: "Buyer's name. Source: copied from the Employees table when the purchase order is created." PurchaseOrders also holds BuyerID, the buyer's employee number. What does the entry suggest to an examiner?

- BuyerName is a foreign key, so it should be declared `REFERENCES Employees`
  > A foreign key holds the parent's primary key, here the employee number, which BuyerID already holds. A name is not a key.
- [o] BuyerName repeats data held elsewhere and depends on BuyerID, not the PO
  > The source shows that the name is copied from Employees, and BuyerID determines it, a transitive dependency that third normal form removes.
- BuyerName is calculated, so the dictionary should record its formula
  > Copying a value is not calculating one. The issue is that the same fact is stored in two tables.
- BuyerName is an alternate key, so it should be declared `UNIQUE`
  > A buyer issues many purchase orders, so the name repeats in the table by design, and `UNIQUE` would allow each buyer only one PO.

The dictionary's source element shows where each field's values come from, and a source that says "copied from another table" is a signal to look for redundancy. BuyerName depends on BuyerID, a non-key field, rather than on the PO number: a transitive dependency. Unlike a price charged, which can differ from the list price, the name records nothing about the order that BuyerID does not already record, and copies of one fact can disagree, as buyer 31's two names in Polar Inc.'s purchasing database show. The fix is to drop BuyerName and read the name from Employees through BuyerID.

</MultipleChoice>

<MultipleChoice id="q-aeumnb">

While normalizing, a developer splits Bear Co.'s second normal form Invoices table, with the fields InvoiceID, CustomerID, CustomerName, and CreditLimit. CustomerName and CreditLimit move to a new Customers table keyed by CustomerID, and, to avoid storing anything twice, the developer also removes CustomerID from Invoices. What is the result?

- Nothing is lost, because each fact is now stored exactly once
  > A foreign key is not a repeated fact; it is the link between the tables. Without it, the fact of which customer each invoice belongs to is gone.
- Nothing is lost, because a join on CustomerName rebuilds the link
  > CustomerName is no longer in Invoices, so the two tables share no field to join on.
- [o] The tables no longer show which customer each invoice is for
  > Removing CustomerID from Invoices removed the only link between an invoice and its customer, so joining the tables cannot rebuild the original rows.
- Invoices now breaks entity integrity, because it lost a key field
  > InvoiceID is still the primary key, unique and never NULL. CustomerID was a foreign key, and losing it breaks the link, not entity integrity.

Third normal form moves the customer's details to a Customers table but leaves CustomerID in Invoices as a foreign key, because which customer an invoice belongs to is a fact about the invoice. A foreign key repeats by design and is not redundancy. Without it, no join can rebuild the original rows, so the split is not lossless: Bear would still know its invoices and its customers, but not who owes what. The correct result keeps CustomerID in Invoices as a foreign key to Customers (CustomerID, CustomerName, CreditLimit).

</MultipleChoice>

<MultipleChoice id="q-6vwdks">

An examiner finds that Grizzly Inc.'s InvoiceLines table declares Quantity as `INTEGER NOT NULL` with no `CHECK`, although the data dictionary requires a quantity greater than 0. A query for lines with a quantity of 0 or less returns no rows. What should the examiner conclude?

- No finding, because the data hold no invalid quantities
  > Clean data show that the error has not happened yet, not that anything prevents it. The rule is still not applied.
- A finding that foreign key enforcement has been switched off
  > Quantity is not a foreign key, and nothing in the evidence concerns enforcement. The problem is a missing `CHECK`.
- A finding that the data must be corrected before a `CHECK` is added
  > The query found no invalid rows, so there is nothing to correct. The `CHECK` can be added now.
- [o] A design finding: the rule is unenforced but not yet broken
  > The dictionary's rule has no constraint behind it, so any program or person could save a negative quantity. The clean data lower the immediate concern but leave the gap.

An examination concludes on each problem by stating the rule it breaks, the error it allows, whether that error has already happened, and the fix. Here the rule is domain integrity as the dictionary defines it, the error is a zero or negative quantity, like the -300 boxes in Polar Inc.'s purchasing database, and the data show it has not happened yet. That changes the urgency, not the finding. The fix is still `CHECK (Quantity > 0)`, which can be added at once because no existing row breaks it.

</MultipleChoice>

<MultipleChoice id="q-dzqchj">

Return to Polar Inc.'s purchasing database. Suppose the database administrator had turned foreign key enforcement back on as soon as the migration ended and had changed nothing else in the schema. Which of the following would the database then have refused?

- A second purchase order numbered 7003, for another vendor
  > PurchaseOrders declares no primary key, so nothing refuses a duplicate PO number, with or without foreign key enforcement.
- [o] A purchase order to vendor 260, which does not exist
  > The schema already declares `REFERENCES Vendors` on PurchaseOrders.VendorID. With enforcement on, an order to a vendor that does not exist is refused.
- A line ordering -300 boxes at \$4.00 each on PO 7005
  > Quantity has no `CHECK`, so a negative quantity passes whether or not foreign keys are enforced.
- A second vendor record that reuses TIN 36-5550001
  > TaxID is declared neither `UNIQUE` nor `NOT NULL`, so the duplicate passes.

A declared constraint protects the data only while it is enforced, and enforcement can protect only what is declared. Polar's schema declares one relevant rule, the foreign key from PurchaseOrders to Vendors, so turning enforcement on would have refused the order to vendor 260. The other problems come from rules the schema never declared (no primary key on PurchaseOrders, no `CHECK` on Quantity, no `UNIQUE` on TaxID), so enforcement alone changes nothing for them. That is why the fixes include both turning enforcement on and adding the missing constraints.

</MultipleChoice>

<MultipleChoice id="q-83wmxn">

In Polar Inc.'s purchasing database, POLines is keyed by (PONumber, LineNumber), and PO 7005 has two lines for the same item code, BOXES: line 1 for 4,000 boxes and line 2 for -300. Which primary key would have refused line 2 while still letting a PO list several different items?

- [o] PONumber and ItemCode
  > The pair (7005, BOXES) already exists from line 1, so line 2 is refused, while different items on one PO still form different pairs.
- PONumber alone
  > This refuses line 2, but it also refuses the second line of every PO, so no PO could list more than one item.
- PONumber and LineNumber
  > This is the key Polar has. Line 2 has a new line number, so the pair is new and the line is accepted.
- LineNumber and ItemCode
  > The pair (2, BOXES) does not exist yet, so line 2 is accepted. This key would instead refuse BOXES as line 1 on two different POs.

A composite key builds a business rule into the table: (PONumber, ItemCode) allows each item only once per PO, as Bear Co.'s (InvoiceID, ProductID) allows each product once per invoice. It would have refused the negative line, but it would also block a legitimate order for one item at two prices. That is why the chapter keeps the line-numbered key and closes the gap differently, with `CHECK (Quantity > 0)` and returns recorded through debit memos. Choosing a key is choosing which rule the database enforces.

</MultipleChoice>
