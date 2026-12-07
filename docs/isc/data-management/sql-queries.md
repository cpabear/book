---
uid: isc-sql-queries
---

# SQL Queries

Most audit data sets start life as a query. A list of journal entries to test, an aged receivables report, a file of vendor payments to scan for duplicates: someone wrote a few lines of **Structured Query Language (SQL)** to pull each one from a database. If the query asks for the wrong rows, the data set is wrong, and every procedure performed on it inherits the error without anyone noticing. A query that silently drops 3% of the population looks exactly like one that does not.

That is why the ISC blueprint includes this task at the **Application** skill level: "Examine a standard SQL query (common commands, clauses, operators, aggregate functions and string functions) to determine whether the retrieved data set is relevant and complete." You will not be asked to write a program. You will be shown a query, often with a small table of data, and asked what it returns, whether that is the population the procedure needs, and what it leaves out.

This chapter teaches you to read a query the way a reviewer does. It starts with a small sample database that every example uses, so you can check each result yourself. It then works through the parts of a query in the order they matter: selecting and sorting, filtering with `WHERE`, summarizing with aggregate functions, combining tables with joins, and cleaning text with string functions. It covers the commands that change data or structure, which matter for controls, and closes with a checklist for relevance and completeness, three audit-style worked examples, and practice questions. The database concepts behind it (tables, keys, integrity rules, and normalization) are taught in [Relational Databases](./relational-databases.md), which builds this same sample database and explains its structure; read that chapter first if primary and foreign keys are new to you.

---

## The Sample Database {/* #the-sample-database */}

**Bear Co.** keeps its customers and sales invoices in two related tables. Every example in this chapter runs against these rows, and every result shown is what the query returns.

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

CustomerID is the **primary key** of Customers: it identifies each customer. In Invoices, CustomerID is a **foreign key**: it points to the customer who was billed. Two rows are planted to show how queries go wrong, as real data often does:

- **Invoice 5007** points to customer 199, who does not exist. The database is not enforcing referential integrity.
- **Sun Bear Sporting** has no credit limit on file. Its CreditLimit is **NULL**, which means unknown or missing, not zero.

<MultipleChoice id="q-7zwcdk">

In Bear Co.'s sample tables, invoice 5007 carries CustomerID 199, but the Customers table has no customer 199. Which data integrity rule does this show the database is not enforcing?

- [o] Referential integrity, which requires foreign keys to match
  > CustomerID in Invoices is a foreign key to Customers. Referential integrity requires every foreign key value to match a primary key in the parent table, and 199 matches none.
- Entity integrity, which requires unique, non-null primary keys
  > Entity integrity concerns each table's own primary key. Invoice 5007 has a unique, non-null InvoiceID; what is wrong is the customer it points to.
- Domain integrity, which limits each column to allowed values
  > Domain integrity keeps each value within the column's allowed type and values, such as a status from a fixed list. An invoice that points to a customer who does not exist breaks the link between two related tables.
- Normalization, which stores each fact in exactly one place
  > The sample tables are normalized: customer details sit in Customers, not on every invoice. An invoice with no matching customer is an integrity problem, not redundancy.

CustomerID is the primary key of Customers and a foreign key in Invoices, linking each invoice to the customer billed. Referential integrity requires every foreign key value to match a primary key in the parent table. A database that enforced it, through a `REFERENCES` constraint, would have refused to save invoice 5007. Because Bear's does not, the queries in this chapter have to reckon with an invoice whose customer cannot be checked for credit or found by an inner join.

</MultipleChoice>

---

## Reading a SELECT Query {/* #reading-a-select-query */}

### The Basic Shape {/* #the-basic-shape */}

`SELECT` retrieves data. Almost every query you will see on the exam is a `SELECT`, built from the same clauses in the same order:

```sql
SELECT CustomerName, CreditLimit   -- which columns to return
FROM Customers                     -- which table to read
WHERE State = 'IL'                 -- which rows to keep
ORDER BY CreditLimit DESC          -- how to sort the result
```

| CustomerName | CreditLimit |
|---|---:|
| Polar Inc. | 50000 |
| Kodiak Partners | 20000 |

A few conventions help you read any query:

- `SELECT *` returns every column. Listing columns returns only those.
- Text values go in single quotes (`'IL'`); numbers do not. Text after two hyphens (`--`) is a comment that the database ignores.
- `AS` gives a column or table a short **alias**: `SUM(Amount) AS Total` names a computed column, and `FROM Invoices AS i` lets the query write `i.Amount` instead of `Invoices.Amount`.
- `ORDER BY` sorts ascending (`ASC`) unless `DESC` is stated. Sorting never adds or removes rows, so on its own it never affects completeness. (Keeping only the first rows of a result is the exception, covered under [Dialect Differences](#dialect-differences).)
- `SELECT DISTINCT Status FROM Invoices` returns each value once: Paid, Open, and Disputed. `DISTINCT` is useful for seeing what values a column actually holds before you filter on it.
- SQL keywords are not case-sensitive, and line breaks do not matter. Writing keywords in capitals is only a convention.

<MultipleChoice id="q-ykczwq">

Using Bear Co.'s sample Invoices table, how many rows does this query return?

```sql
SELECT DISTINCT CustomerID, Status
FROM Invoices
```

- 3
  > This counts the different statuses (Paid, Open, and Disputed), as if `DISTINCT` applied only to Status. It applies to the whole output row.
- 5
  > This counts the different customer IDs (101, 102, 103, 104, and 199), as if `DISTINCT` applied only to CustomerID.
- [o] 7
  > `DISTINCT` removes output rows that repeat in every selected column. Of the eight invoices, only 5002 and 5005 share a pair, customer 102 and Open, so seven rows remain.
- 8
  > This is the number of invoices, the result without `DISTINCT`. Invoices 5002 and 5005 produce the same output row, and `DISTINCT` keeps one of them.

`DISTINCT` compares whole output rows, every selected column together. The eight invoices give these pairs: 101 Paid, 102 Open, 101 Open, 103 Disputed, 102 Open again, 104 Open, 199 Open, and 103 Open. Only the second 102 Open is a repeat, so seven rows remain. Listing the combinations of two fields this way is a quick profile of the data, but its row count is a count of combinations, not of customers or of statuses.

</MultipleChoice>

<MultipleChoice id="q-3hjk7t">

Using Bear Co.'s sample Customers table, which customer is listed first in the result of this query?

```sql
SELECT CustomerName, CreditLimit
FROM Customers
WHERE CreditLimit >= 30000
ORDER BY CreditLimit
```

- Grizzly Inc.
  > Grizzly has the highest limit, \$60,000, so it would come first only with `DESC`. `ORDER BY` sorts ascending unless `DESC` is stated.
- Kodiak Partners
  > Kodiak has the lowest limit in the table, \$20,000, but `WHERE` keeps only limits of \$30,000 or more, so Kodiak is not in the result at all.
- [o] Panda Industries
  > `WHERE` keeps Polar, Grizzly, and Panda, and with no direction stated `ORDER BY` sorts ascending, so Panda's \$30,000, the smallest limit kept, comes first.
- Sun Bear Sporting
  > Some databases sort NULLs first, but Sun Bear Sporting never reaches the sort: its NULL limit makes the `WHERE` condition unknown, so the row is dropped.

The query filters first and sorts last. `>=` keeps a limit of exactly \$30,000, so Panda Industries stays in; Kodiak Partners (\$20,000) fails the test, and Sun Bear Sporting's NULL limit makes the comparison unknown, so it is dropped too. `ORDER BY CreditLimit` with no direction sorts ascending: Panda Industries (\$30,000), Polar Inc. (\$50,000), and Grizzly Inc. (\$60,000). The sort changes only the order of the three rows, never which rows are returned.

</MultipleChoice>

### The Order a Query Runs In {/* #the-order-a-query-runs-in */}

A query is written in one order but processed in another. Knowing the processing order explains most of the rules in this chapter, such as why `WHERE` cannot filter on a total and `HAVING` can.

| Step | Clause | What happens |
|---:|---|---|
| 1 | `FROM` and `JOIN` | The tables are read and combined |
| 2 | `WHERE` | Individual rows are kept or discarded |
| 3 | `GROUP BY` | The remaining rows are collected into groups |
| 4 | `HAVING` | Whole groups are kept or discarded |
| 5 | `SELECT` | The output columns, including totals, are computed |
| 6 | `DISTINCT` | Duplicate output rows are removed |
| 7 | `ORDER BY` | The result is sorted |

When you examine a query for completeness, the rows are lost in steps 1 to 4. Read those clauses most carefully.

<MultipleChoice id="q-ww4uks">

An analyst wants the customers in Bear Co.'s sample Invoices table whose invoices total more than \$20,000, and writes:

```sql
SELECT CustomerID, SUM(Amount) AS Total
FROM Invoices
WHERE SUM(Amount) > 20000
GROUP BY CustomerID
```

What happens when the query runs?

- It returns customers 101 and 102, whose totals exceed \$20,000.
  > That is what the analyst wanted, and what `HAVING SUM(Amount) > 20000` after the `GROUP BY` would return. A total cannot be tested in `WHERE`.
- It returns customer 102, whose two invoices each exceed \$20,000.
  > That is the result of `WHERE Amount > 20000`, which tests each invoice's own amount. `SUM(Amount)` is not a row's amount.
- It returns all five customers, since the table's total exceeds \$20,000.
  > This treats `SUM(Amount)` in `WHERE` as the total of the whole table, \$131,500, which would make the condition true for every row. The database does not evaluate it that way.
- [o] It returns an error, because no totals exist when `WHERE` runs.
  > `WHERE` is step 2, before `GROUP BY` forms the groups in step 3, so there is no total to test. The database rejects an aggregate function in `WHERE`.

Processing order explains the rule. `WHERE` keeps or discards individual rows before any grouping, so it can test only values in a row, and aggregate functions such as `SUM` are not allowed in it. `HAVING` runs after `GROUP BY` and filters the groups on their totals. Moving the condition to `HAVING SUM(Amount) > 20000` returns customers 101 (\$30,000) and 102 (\$75,000).

</MultipleChoice>

---

## Filtering Rows with WHERE {/* #filtering-rows-with-where */}

The `WHERE` clause defines the population. It is where relevance and completeness are usually won or lost.

### Comparison and Logical Operators {/* #comparison-and-logical-operators */}

| Operator | Meaning | Example |
|---|---|---|
| `=` and `<>` | Equal, not equal (some databases also accept `!=`) | `Status <> 'Paid'` |
| `>`, `<`, `>=`, `<=` | Greater or less than | `Amount >= 10000` |
| `AND` | Both conditions must be true | `State = 'IL' AND Amount > 0` |
| `OR` | Either condition may be true | `Status = 'Open' OR Status = 'Disputed'` |
| `NOT` | Reverses a condition | `NOT State = 'IL'` |

The trap is the order in which SQL evaluates them: **`AND` is applied before `OR`**, just as multiplication comes before addition. Suppose an analyst wants open or disputed invoices over \$10,000 and writes:

```sql
SELECT InvoiceID, Status, Amount
FROM Invoices
WHERE Status = 'Open' OR Status = 'Disputed' AND Amount > 10000
```

SQL reads the condition as `Status = 'Open' OR (Status = 'Disputed' AND Amount > 10000)`, so every open invoice comes back, whatever its amount:

| InvoiceID | Status | Amount |
|---:|---|---:|
| 5002 | Open | 45000 |
| 5003 | Open | 18000 |
| 5005 | Open | 30000 |
| 5006 | Open | 7000 |
| 5007 | Open | 4000 |
| 5008 | Open | 6000 |

Parentheses fix it. `WHERE (Status = 'Open' OR Status = 'Disputed') AND Amount > 10000` returns only invoices 5002, 5003, and 5005. Whenever a `WHERE` clause mixes `AND` and `OR` without parentheses, work out what it really says before you trust the result.

<MultipleChoice id="q-a7rbgq">

An analyst wants the total of the open invoices billed to Polar Inc. (customer 101) and Panda Industries (customer 103) in Bear Co.'s sample Invoices table, and writes:

```sql
SELECT SUM(Amount) AS Total
FROM Invoices
WHERE CustomerID = 101 OR CustomerID = 103 AND Status = 'Open'
```

What total does the query return?

- \$24,000
  > This is the total the analyst wanted, invoices 5003 and 5008. It applies the status test to both customers, as if the two customer conditions were in parentheses.
- \$33,500
  > This applies the status test only to customer 101 and keeps every invoice of customer 103, reading the condition from left to right. SQL evaluates `AND` first, so the status test binds to customer 103.
- [o] \$36,000
  > `AND` is evaluated before `OR`, so the condition means customer 101 with any status, or customer 103 with a status of Open: \$12,000 + \$18,000 + \$6,000.
- \$45,500
  > This totals every invoice of both customers, ignoring the status test altogether.

SQL reads the condition as `CustomerID = 101 OR (CustomerID = 103 AND Status = 'Open')`. Every invoice of customer 101 qualifies, paid invoice 5001 (\$12,000) and open invoice 5003 (\$18,000), and of customer 103's two invoices only open invoice 5008 (\$6,000) does, for \$36,000. Paid invoice 5001 has slipped into a total of open invoices. The fix is `WHERE CustomerID IN (101, 103) AND Status = 'Open'`, or parentheses around the two customer conditions, which returns the \$24,000 the analyst wanted.

</MultipleChoice>

#### Excluding Several Values {/* #excluding-several-values */}

`NOT` and `<>` set a trap of their own when a query must leave out more than one value. Suppose an analyst wants the invoices that are neither paid nor disputed and writes `WHERE Status <> 'Paid' OR Status <> 'Disputed'`. In plain English that sounds right, but SQL tests each row against each condition. A paid invoice is not Disputed, so the second condition is true for it; a disputed invoice is not Paid, so the first is true for it. Every invoice with a status passes one test or the other, and the query returns all eight rows.

To exclude several values, every test must hold at once, so the conditions are joined with `AND`:

```sql
WHERE Status <> 'Paid' AND Status <> 'Disputed'
```

This returns the six open invoices. The rule behind it, from logic (De Morgan's law), is that `NOT (A OR B)` means `NOT A AND NOT B`, so `WHERE NOT (Status = 'Paid' OR Status = 'Disputed')` returns the same six rows, and so does the shorter `WHERE Status NOT IN ('Paid', 'Disputed')`. Watch the parentheses: `NOT` binds even more tightly than `AND` and applies only to the condition right after it, so `WHERE NOT Status = 'Paid' OR Status = 'Disputed'` means `(NOT Status = 'Paid') OR Status = 'Disputed'` and returns seven rows, every invoice except 5001. A list of `<>` conditions joined by `OR` is almost always a mistake: it is true for every row that has a value.

<MultipleChoice id="q-qwaar9">

Kodiak Corp.'s JournalEntries table records the Source of every entry as AP, AR, Payroll, or Manual, and no Source is NULL. An auditor wants only the entries that came from neither the AP nor the AR interface. Which `WHERE` clause returns them?

- `WHERE Source <> 'AP' OR Source <> 'AR'`
  > Every entry differs from at least one of the two values, an AP entry from AR and an AR entry from AP, so this returns every entry in the table. Exclusions must be joined with `AND`.
- `WHERE NOT (Source = 'AP' AND Source = 'AR')`
  > No entry comes from both interfaces, so the condition inside the parentheses is false for every row, and `NOT` makes it true for every row. Negating two conditions joined by `AND` keeps any row that fails either one.
- `WHERE NOT Source = 'AP' OR Source = 'AR'`
  > `NOT` applies only to the condition right after it, so this keeps every entry that is not from AP, including the AR entries the auditor wants to leave out.
- [o] `WHERE NOT (Source = 'AP' OR Source = 'AR')`
  > The parentheses make `NOT` apply to the whole condition, so an entry is kept only if it is neither AP nor AR: the Payroll and Manual entries.

The auditor wants entries that are not AP and not AR. By De Morgan's law, `NOT (Source = 'AP' OR Source = 'AR')` means `Source <> 'AP' AND Source <> 'AR'`, which keeps only the Payroll and Manual entries; `Source NOT IN ('AP', 'AR')` says the same thing more briefly. The two `<>` conditions joined by `OR` are true for every entry, so that clause returns the whole table, and a test of manual entries drawn from it would be diluted with every routine interface posting.

</MultipleChoice>

### IN, BETWEEN, and LIKE {/* #in-between-and-like */}

| Operator | Meaning | Example |
|---|---|---|
| `IN (...)` | Matches any value in a list; a shorter way to write several `OR` conditions | `Status IN ('Open', 'Disputed')` |
| `BETWEEN x AND y` | Matches a range, **including both endpoints** | `Amount BETWEEN 1000 AND 5000` |
| `LIKE` | Matches a text pattern: `%` stands for any number of characters (including none) and `_` for exactly one | `CustomerName LIKE 'P%'` |

`CustomerName LIKE 'P%'` returns Polar Inc. and Panda Industries, the names that begin with P. `CustomerName LIKE '%Inc.'` returns Polar Inc. and Grizzly Inc., the names that end in "Inc.". `AccountCode LIKE '4_0'` would match 400, 410, and 4X0, but not 4000. Whether `LIKE` treats capital and small letters as the same depends on the database's settings, so a pattern test on names should not assume it.

Date ranges deserve special care. This query asks for December 2026 invoices:

```sql
SELECT InvoiceID, InvoiceDate, Amount
FROM Invoices
WHERE InvoiceDate BETWEEN '2026-12-01' AND '2026-12-31'
```

| InvoiceID | InvoiceDate | Amount |
|---:|---|---:|
| 5003 | 2026-12-02 | 18000 |
| 5004 | 2026-12-10 | 9500 |
| 5005 | 2026-12-18 | 30000 |
| 5006 | 2026-12-31 | 7000 |
| 5007 | 2026-12-20 | 4000 |

That is right here, because InvoiceDate holds dates only. But many systems store a time with the date. If invoice 5006 were stamped 2026-12-31 14:30, the same query would drop it: `'2026-12-31'` means the first instant of December 31, and 2:30 p.m. is later than that. Invoices recorded on the last day of the period are exactly the ones a cutoff test cares about. The safe form works whether or not a time is stored:

```sql
WHERE InvoiceDate >= '2026-12-01' AND InvoiceDate < '2027-01-01'
```

<MultipleChoice id="q-hwp4b2">

An auditor at Bear Co. wants the invoices in the sample Invoices table with amounts from \$7,000 to \$18,000, and runs:

```sql
SELECT COUNT(*) AS Invoices, SUM(Amount) AS Total
FROM Invoices
WHERE Amount BETWEEN 7000 AND 18000
```

What total does the query return?

- \$21,500
  > This leaves out both endpoints, as if `BETWEEN` meant greater than 7000 and less than 18000. `BETWEEN` includes both, so invoices 5006 (\$7,000) and 5003 (\$18,000) belong.
- \$28,500
  > This includes \$7,000 but excludes \$18,000, treating `BETWEEN` like the half-open form `>= 7000 AND < 18000` that suits date ranges. `BETWEEN` includes the upper endpoint too.
- \$39,500
  > This includes \$18,000 but excludes \$7,000. `BETWEEN` includes the lower endpoint as well.
- [o] \$46,500
  > `BETWEEN` includes both endpoints, so four invoices qualify: 5001 (\$12,000), 5003 (\$18,000), 5004 (\$9,500), and 5006 (\$7,000).

`BETWEEN x AND y` means greater than or equal to x and less than or equal to y. Four invoices fall in the range: \$12,000 + \$18,000 + \$9,500 + \$7,000 = \$46,500. The query has no status condition, so paid invoice 5001 is included. On amounts, the inclusive endpoints are what the auditor wants. On dates that may carry a time, the same inclusiveness is the trap: the upper endpoint is the first instant of the last day, which is why the half-open form is safer for date ranges.

</MultipleChoice>

<MultipleChoice id="q-caqy42">

In Bear Co.'s sample Invoices table, which `WHERE` clause returns the same rows as `WHERE CustomerID IN (102, 104)`?

- `WHERE CustomerID = 102 AND CustomerID = 104`
  > No row can hold two customer IDs at once, so this returns nothing. `IN` stands for equality tests joined by `OR`, not `AND`.
- `WHERE CustomerID BETWEEN 102 AND 104`
  > `BETWEEN` matches the whole range, both endpoints included, so it also returns customer 103's invoices, 5004 and 5008.
- `WHERE CustomerID NOT IN (101, 103)`
  > This keeps every invoice whose customer is neither 101 nor 103, which includes invoice 5007 for customer 199. Listing what to leave out is not the same as listing what to keep.
- [o] `WHERE CustomerID = 102 OR CustomerID = 104`
  > `IN` matches any value in its list, so it is shorthand for one equality test per value, joined by `OR`.

`IN (102, 104)` returns invoices 5002 and 5005 for Grizzly Inc. and 5006 for Kodiak Partners, \$82,000 in all. Written out, it is `CustomerID = 102 OR CustomerID = 104`. A range test sweeps in every value between its endpoints, and a `NOT IN` list sweeps in every value not listed, including values nobody expected, such as the orphan customer 199. When the population is a known list of values, `IN` states it exactly.

</MultipleChoice>

### Missing Values: NULL {/* #missing-values-null */}

**NULL** marks a value that is missing or unknown. It is not zero and not blank text, and it does not behave like an ordinary value. Any comparison with NULL, even `= NULL`, is neither true nor false but unknown, and `WHERE` keeps only rows whose condition is true. Three consequences follow:

- `WHERE CreditLimit < 25000` returns only Kodiak Partners. Sun Bear Sporting, whose limit is unknown, is not returned, even though a missing credit limit is a bigger control concern than a low one.
- `WHERE CreditLimit = NULL` returns **nothing**. A control test written this way to find customers without a credit limit would report no exceptions and look clean.
- `WHERE CreditLimit IS NULL` is the correct test; it returns Sun Bear Sporting. Its opposite is `IS NOT NULL`.

The same logic catches `<>`. If some invoices had no Status recorded, `WHERE Status <> 'Paid'` would skip them, because NULL is not known to be different from 'Paid'. When a column can be empty, ask what the query does with the empty rows.

<MultipleChoice id="q-qzbfuq">

To list the customers whose credit limit is not more than \$40,000, an analyst runs this query against Bear Co.'s sample Customers table:

```sql
SELECT CustomerName
FROM Customers
WHERE NOT (CreditLimit > 40000)
```

Which customers does the query return?

- [o] Panda Industries and Kodiak Partners
  > Their limits, \$30,000 and \$20,000, make the inner condition false, and `NOT` makes it true. Sun Bear Sporting's NULL makes the inner condition unknown, and `NOT` leaves it unknown.
- Panda Industries, Kodiak Partners, and Sun Bear Sporting
  > This assumes `NOT` turns an unknown result into true. The opposite of unknown is still unknown, and `WHERE` keeps only rows whose condition is true.
- Polar Inc. and Grizzly Inc.
  > These are the customers with limits over \$40,000, the result without `NOT`.
- No customers, because one credit limit is NULL
  > A NULL in a `NOT IN` list can empty a whole result, but here the NULL affects only its own row. The other four customers are tested normally.

A comparison with NULL is unknown, and `NOT` does not change that: not unknown is still unknown. So the query returns Panda Industries and Kodiak Partners and silently leaves out Sun Bear Sporting, the customer with no limit at all, which a credit review most needs to see. Adding `OR CreditLimit IS NULL` brings it in. Whenever a filtered field can be empty, write the test for the empty rows explicitly.

</MultipleChoice>

<MultipleChoice id="q-72cyvh">

Kodiak Corp.'s Orders table holds these rows. Two orders were saved with no status.

| OrderID | Status | Amount |
|---:|---|---:|
| 801 | Paid | 2200 |
| 802 | Open | 3500 |
| 803 | NULL | 1200 |
| 804 | Disputed | 800 |
| 805 | Open | 1500 |
| 806 | NULL | 2600 |

To total the orders that have not been paid, an analyst runs:

```sql
SELECT SUM(Amount) AS Unpaid
FROM Orders
WHERE Status <> 'Paid'
```

What total does the query return?

- \$0
  > This assumes a NULL anywhere in the column empties the result, as a NULL in a `NOT IN` list does. Here each row is compared with 'Paid' on its own, so the NULLs affect only their own rows.
- \$5,000
  > This keeps only the open orders, as if `<> 'Paid'` meant `= 'Open'`. Disputed order 804 has not been paid either, so it is included.
- [o] \$5,800
  > Orders 802, 804, and 805 have a status known to differ from Paid: \$3,500 + \$800 + \$1,500. For the two NULL rows the comparison is unknown, so `WHERE` drops them.
- \$9,600
  > This counts the two orders with no status as unpaid. A comparison with NULL is unknown, not true, so `WHERE` drops orders 803 and 806.

`<>` keeps the rows whose status is known to differ from Paid. Orders 803 and 806 have a NULL status, so the comparison is unknown and `WHERE` discards them, leaving \$3,500 + \$800 + \$1,500 = \$5,800. The \$3,800 of orders with no status may well be unpaid, and a total of unpaid orders should include them or report them separately: `WHERE Status <> 'Paid' OR Status IS NULL` returns \$9,600.

</MultipleChoice>

#### NULL in Calculations and COALESCE {/* #null-in-calculations-and-coalesce */}

NULL also spreads through arithmetic. Any calculation that includes a NULL returns NULL: if Sun Bear Sporting's credit limit is unknown, then so is `CreditLimit - 18000`, and so is `CreditLimit * 1.10`. A query that lists each customer's limit after a planned 10% increase shows NULL for Sun Bear Sporting, with no error, and any later test on the new limit drops the row. Aggregate functions behave differently: `SUM(CreditLimit)` skips the NULL and adds the other four limits, but `CreditLimit + 5000` on Sun Bear's row has no value to add to.

The function **`COALESCE`** replaces a NULL with a value you choose. It returns the first of its arguments that is not NULL, so `COALESCE(CreditLimit, 0)` returns the limit where there is one and 0 where there is not. (SQL Server also offers `ISNULL`, and Oracle `NVL`, for the same job.) That makes a NULL row behave like a known value, which helps or hurts depending on the objective. In a credit review, `WHERE COALESCE(CreditLimit, 0) < 25000` returns Kodiak Partners and Sun Bear Sporting, treating a customer with no limit on file as a customer approved for no credit, which is what the review needs. In a summary, though, `AVG(COALESCE(CreditLimit, 0))` returns \$32,000, the \$160,000 of limits divided by all 5 customers, which mixes a limit nobody set into the average. Replace a NULL only when the replacement means what the procedure needs, and say in the workpapers what was replaced.

<MultipleChoice id="q-dm4dfj">

Panda Industries' SalesLines table holds these rows. A NULL discount means none was keyed for the line.

| LineID | Quantity | UnitPrice | Discount |
|---:|---:|---:|---:|
| 1 | 10 | 100 | 50 |
| 2 | 5 | 200 | NULL |
| 3 | 20 | 50 | 0 |
| 4 | 8 | 125 | 100 |

What does this query return?

```sql
SELECT SUM(Quantity * UnitPrice - Discount) AS NetSales
FROM SalesLines
```

- NULL
  > `SUM` ignores NULLs, so a NULL on one line does not make the total NULL. Only the calculation on line 2 is NULL, and that line drops out of the sum.
- \$1,700
  > This subtracts each discount from the unit price before multiplying, as if the expression read `Quantity * (UnitPrice - Discount)`. Multiplication comes first, so each discount comes off the line total once.
- [o] \$2,850
  > Lines 1, 3, and 4 net to \$950, \$1,000, and \$900. Line 2's calculation includes a NULL discount, so its result is NULL, and `SUM` skips it.
- \$3,850
  > This treats the missing discount as zero, so line 2 adds \$1,000. Arithmetic with NULL returns NULL; it does not ignore the NULL and use the other values.

Each row's expression is computed first, and the results are then summed. Line 1 is 10 × \$100 - \$50 = \$950, line 3 is 20 × \$50 - \$0 = \$1,000, and line 4 is 8 × \$125 - \$100 = \$900. Line 2 is 5 × \$200 minus an unknown discount, which is unknown, so its result is NULL, and `SUM` ignores it: \$950 + \$1,000 + \$900 = \$2,850. The \$1,000 of sales on line 2 has vanished from the total without an error. `COALESCE(Discount, 0)` inside the expression would bring it back, giving \$3,850, if a missing discount really means no discount.

</MultipleChoice>

<MultipleChoice id="q-nazk6v">

Using Bear Co.'s sample Customers table, what does this query return?

```sql
SELECT AVG(COALESCE(CreditLimit, 0)) AS AverageLimit
FROM Customers
WHERE State <> 'NY'
```

- \$20,000
  > This divides the right total, \$100,000, by all five customers in the table. `WHERE` has already removed Grizzly Inc., so four rows are averaged.
- [o] \$25,000
  > `WHERE` keeps the four customers outside New York, and `COALESCE` turns Sun Bear Sporting's NULL into 0, so the average is \$100,000 ÷ 4.
- \$32,000
  > This averages all five customers with the NULL replaced by 0, \$160,000 ÷ 5, ignoring the `WHERE` clause that leaves out Grizzly Inc.
- \$33,333
  > This is the average without `COALESCE`: `AVG` would skip the NULL and divide \$100,000 by 3. `COALESCE` turns the NULL into a 0, which `AVG` counts.

`WHERE State <> 'NY'` keeps Polar Inc. (\$50,000), Panda Industries (\$30,000), Kodiak Partners (\$20,000), and Sun Bear Sporting (NULL). `COALESCE(CreditLimit, 0)` replaces the NULL with 0 before `AVG` sees it, so all four rows count: \$100,000 ÷ 4 = \$25,000. Without `COALESCE`, `AVG` would ignore Sun Bear Sporting and return \$33,333 (rounded). Which figure is useful depends on the question: \$25,000 is the average credit approved per customer, counting a customer with no limit as approved for nothing, and \$33,333 is the average of the limits on file.

</MultipleChoice>

---

## Summarizing with Aggregate Functions {/* #summarizing-with-aggregate-functions */}

### COUNT, SUM, AVG, MIN, and MAX {/* #count-sum-avg-min-and-max */}

An **aggregate function** turns many rows into one value. Every function except `COUNT(*)` **ignores NULLs**, which is usually what you want and occasionally a trap.

```sql
SELECT COUNT(*)           AS AllRows,
       COUNT(CreditLimit) AS WithLimit,
       SUM(CreditLimit)   AS Total,
       AVG(CreditLimit)   AS Average,
       MIN(CreditLimit)   AS Smallest,
       MAX(CreditLimit)   AS Largest
FROM Customers
```

| AllRows | WithLimit | Total | Average | Smallest | Largest |
|---:|---:|---:|---:|---:|---:|
| 5 | 4 | 160000 | 40000 | 20000 | 60000 |

`COUNT(*)` counts rows, so it finds all 5 customers. `COUNT(CreditLimit)` counts only rows where that column has a value, so it finds 4. The gap between the two is a quick way to measure missing data. `AVG` divides the \$160,000 total by the 4 customers that have a limit, giving \$40,000, not by all 5 (which would give \$32,000). `COUNT(DISTINCT CustomerID)` counts different values: run against Invoices it returns 5, because customer 199 counts too.

<MultipleChoice id="q-rzefhj">

Kodiak Corp.'s Bonuses table holds these rows. A NULL bonus means the employee's bonus has not been set yet.

| EmployeeID | Department | Bonus |
|---:|---|---:|
| 21 | Sales | 4500 |
| 22 | Sales | NULL |
| 23 | Sales | 1500 |
| 24 | Sales | 0 |
| 25 | Finance | 3000 |

What does this query return?

```sql
SELECT AVG(Bonus) AS AverageBonus
FROM Bonuses
WHERE Department = 'Sales'
```

- \$1,500
  > This treats the NULL as zero and divides \$6,000 by all four Sales rows. `AVG` ignores NULLs, so the missing bonus is left out of the count.
- [o] \$2,000
  > `AVG` ignores the NULL but counts the zero, which is a real value: (\$4,500 + \$1,500 + \$0) ÷ 3 = \$2,000.
- \$2,250
  > This averages the four bonuses in the whole table, \$9,000 ÷ 4, ignoring the `WHERE` clause that limits the query to the Sales department.
- \$3,000
  > This leaves out the zero as well as the NULL, dividing \$6,000 by 2. A zero is a known value, not a missing one, so `AVG` counts it.

`WHERE` keeps the four Sales rows. Aggregate functions other than `COUNT(*)` ignore NULLs, so `AVG` skips employee 22 and averages the other three, including employee 24's zero: \$6,000 ÷ 3 = \$2,000. A NULL means unknown; a zero is a known amount. For the same rows, `COUNT(*)` would return 4 and `COUNT(Bonus)` 3, and that gap is a quick measure of missing data.

</MultipleChoice>

<MultipleChoice id="q-s5xsrg">

Using Bear Co.'s sample Invoices table, what number does this query return?

```sql
SELECT COUNT(DISTINCT CustomerID) AS Customers
FROM Invoices
WHERE Amount < 10000
```

- 2
  > This leaves out customer 199, as if the count checked the Customers table. The query reads only Invoices, where 199 is a value like any other.
- [o] 3
  > Four invoices are under \$10,000 (5004, 5006, 5007, and 5008), billed to customers 103, 104, 199, and 103 again, which are three different values.
- 4
  > This counts the four invoices. `DISTINCT` counts each different customer ID once, and customer 103 has two of the invoices.
- 5
  > This is the number of different customers in the whole table. `WHERE` keeps only invoices under \$10,000, and customers 101 and 102 have none.

`WHERE` runs first and keeps invoices 5004 (\$9,500), 5006 (\$7,000), 5007 (\$4,000), and 5008 (\$6,000). `COUNT(DISTINCT CustomerID)` then counts the different customer IDs among them: 103, 104, and 199, or 3. For the same rows, `COUNT(*)` would return 4. Because the count comes from Invoices alone, the orphan customer 199 is counted even though it has no master record.

</MultipleChoice>

#### Aggregates Over No Rows {/* #aggregates-over-no-rows */}

When `WHERE` keeps no rows at all, a query with aggregate functions and no `GROUP BY` still returns one row, and the functions disagree about what to put in it. `COUNT` returns 0, because it counted and found nothing. `SUM`, `AVG`, `MIN`, and `MAX` return NULL, because there is nothing to add up, average, or compare. Bear Co. has no void invoices:

```sql
SELECT COUNT(*) AS VoidCount, SUM(Amount) AS VoidTotal
FROM Invoices
WHERE Status = 'Void'
```

| VoidCount | VoidTotal |
|---:|---:|
| 0 | NULL |

The difference matters when the result is used. A report may show the NULL total as a blank, and a spreadsheet may read it as zero, so an empty result can look like a clean one. Yet a filter that matches nothing is as likely to be wrong, through a misspelled status or a code the system does not use, as right. Before concluding that no such items exist, check the values the column actually holds, with `SELECT DISTINCT Status FROM Invoices`, and confirm that the filter matches them. Arithmetic on the NULL total, such as subtracting it from a general ledger balance, also returns NULL rather than a difference; `COALESCE(SUM(Amount), 0)` returns 0 instead, which is right once the filter is known to be correct.

With `GROUP BY`, an empty input gives a different result again: no rows means no groups, so the query returns no rows at all rather than one row of zeros.

<MultipleChoice id="q-s833ws">

Using Bear Co.'s sample Invoices table, what does this query return?

```sql
SELECT COUNT(*) AS Invoices, SUM(Amount) AS Total, MAX(Amount) AS Largest
FROM Invoices
WHERE Amount > 50000
```

- [o] One row: 0, NULL, and NULL
  > No invoice exceeds \$50,000, so `COUNT` finds nothing to count and returns 0, while `SUM` and `MAX` have no values to work on and return NULL.
- One row: 0, 0, and 0
  > This treats an empty total as zero. `SUM` and `MAX` return NULL when no rows qualify; only `COUNT` returns 0.
- One row: NULL, NULL, and NULL
  > `COUNT` never returns NULL. Counting no rows gives 0, so it is the one aggregate that reports an empty result as a number.
- No rows, because no invoice qualifies
  > That is what happens when the query has a `GROUP BY`, since no rows form no groups. Without one, aggregate functions always return a single row.

The largest invoice in the sample is \$45,000, so `WHERE Amount > 50000` keeps nothing. A query with aggregate functions and no `GROUP BY` still returns one row: `COUNT(*)` reports 0, and `SUM` and `MAX`, which have no values to add or compare, report NULL. A reviewer who sees a blank total should check the count and the filter before concluding that no large invoices exist. Here the result is right, but the same blank would appear if the filter had been mistyped.

</MultipleChoice>

### GROUP BY and HAVING {/* #group-by-and-having */}

`GROUP BY` produces one result row per group instead of one for the whole table. Every column in the `SELECT` list must either be in the `GROUP BY` or sit inside an aggregate function.

```sql
SELECT CustomerID, COUNT(*) AS InvoiceCount, SUM(Amount) AS Total
FROM Invoices
GROUP BY CustomerID
```

| CustomerID | InvoiceCount | Total |
|---:|---:|---:|
| 101 | 2 | 30000 |
| 102 | 2 | 75000 |
| 103 | 2 | 15500 |
| 104 | 1 | 7000 |
| 199 | 1 | 4000 |

`HAVING` filters the groups after they are totaled. Adding `HAVING SUM(Amount) > 20000` keeps only customers 101 (\$30,000) and 102 (\$75,000). `WHERE` could not do this, because when `WHERE` runs (step 2) no totals exist yet.

The two filters are often used together, and the difference between them changes the answer:

```sql
SELECT CustomerID, COUNT(*) AS InvoiceCount, SUM(Amount) AS Total
FROM Invoices
WHERE Status = 'Open'
GROUP BY CustomerID
HAVING SUM(Amount) > 20000
```

| CustomerID | InvoiceCount | Total |
|---:|---:|---:|
| 102 | 2 | 75000 |

`WHERE` first removes the paid and disputed invoices, so customer 101's total drops to the \$18,000 still open, and `HAVING` then drops customer 101. The rule of thumb: **`WHERE` filters rows, `HAVING` filters totals.**

<MultipleChoice id="q-nhgun4">

Using Bear Co.'s sample Invoices table, what does this query return?

```sql
SELECT CustomerID, COUNT(*) AS OpenInvoices, SUM(Amount) AS Total
FROM Invoices
WHERE Status = 'Open'
GROUP BY CustomerID
HAVING COUNT(*) > 1
```

- [o] One row: customer 102
  > `WHERE` keeps the six open invoices, grouping gives customer 102 two of them and every other customer one, and `HAVING` keeps only customer 102, with \$75,000.
- Two rows: customers 102 and 103
  > This counts Panda's disputed invoice 5004 as open. `WHERE` keeps only invoices whose status is Open, so customer 103 has one open invoice, 5008.
- Three rows: customers 101, 102, and 103
  > These three customers each have two invoices in the whole table. `WHERE` removes the paid and disputed invoices before the groups are counted, so 101 and 103 have one open invoice each.
- Five rows: customers 101, 102, 103, 104, and 199
  > This lists every customer with an open invoice, ignoring `HAVING`, which drops the groups that have only one row.

The clauses run in order: `WHERE` filters rows, `GROUP BY` forms groups from the rows that remain, and `HAVING` filters the groups. The six open invoices are 5002 and 5005 (customer 102), 5003 (101), 5006 (104), 5007 (199), and 5008 (103). Only customer 102 has more than one, so the result is one row: customer 102, 2 invoices, \$75,000.

</MultipleChoice>

#### NULLs in Groups {/* #nulls-in-groups */}

`GROUP BY` treats NULL differently from `WHERE`. A comparison with NULL is unknown, but when rows are grouped, all the rows with NULL in the grouping column go into **one** group, labeled NULL. (`DISTINCT` works the same way and lists NULL once.) So a summary by status keeps the rows that have no status, which is what an auditor wants, as long as the reader notices the NULL group rather than taking it for a blank line.

Suppose Kodiak Corp.'s Orders table holds six orders, two of them saved with no status, and an analyst summarizes it:

```sql
SELECT Status, COUNT(*) AS Orders, COUNT(Status) AS WithStatus, SUM(Amount) AS Total
FROM Orders
GROUP BY Status
```

| Status | Orders | WithStatus | Total |
|---|---:|---:|---:|
| Disputed | 1 | 1 | 800 |
| Open | 2 | 2 | 5000 |
| Paid | 1 | 1 | 2200 |
| NULL | 2 | 0 | 3800 |

The NULL group holds the two orders with no status, \$1,200 and \$2,600. Inside it the usual rules apply: `COUNT(*)` counts its 2 rows, but `COUNT(Status)` counts 0, because it counts only values that are present. The four groups add up to all 6 orders and \$11,800, so the summary reconciles to the table, which the result of a `WHERE Status <> 'Paid'` filter would not. Where the NULL group appears in a sorted result, first or last, depends on the database.

<MultipleChoice id="q-5dpk4m">

Panda Industries' Expenses table holds these claims. A NULL ApproverID means the claim was paid without a recorded approval.

| ClaimID | ApproverID | Amount |
|---:|---|---:|
| 61 | M12 | 400 |
| 62 | NULL | 950 |
| 63 | M15 | 300 |
| 64 | M12 | 700 |
| 65 | NULL | 1200 |
| 66 | NULL | 250 |

```sql
SELECT ApproverID, COUNT(*) AS Claims, COUNT(ApproverID) AS Approved, SUM(Amount) AS Total
FROM Expenses
GROUP BY ApproverID
```

What does the result show for the claims with no approver?

- No row, because grouping drops NULL values
  > That is how `WHERE` treats a comparison with NULL. `GROUP BY` keeps the NULL rows and collects them into a group of their own.
- Three rows, one for each of claims 62, 65, and 66
  > This assumes each NULL forms its own group because NULL never equals NULL in a comparison. For grouping, all NULLs are collected together.
- [o] One row: NULL, 3, 0, and \$2,400
  > The three claims with no approver form one group. `COUNT(*)` counts its 3 rows, `COUNT(ApproverID)` finds no values to count, and the amounts total \$2,400.
- One row: NULL, 3, 3, and \$2,400
  > The group is right, but `COUNT(ApproverID)` counts only rows where ApproverID has a value, and no row in this group has one.

`GROUP BY` puts all rows with a NULL ApproverID into one group, so the result has three rows: M12 (2 claims, \$1,100), M15 (1 claim, \$300), and NULL (3 claims, \$2,400). Within the NULL group, `COUNT(*)` counts rows and returns 3, while `COUNT(ApproverID)` counts values and returns 0. The NULL group is the finding: \$2,400 of claims were paid with no approval recorded, and a reviewer reading the summary should treat that row as an exception, not as a blank line.

</MultipleChoice>

### Grouping into Categories with CASE {/* #grouping-into-categories-with-case */}

Many audit summaries sort rows into categories that no column holds: invoices by size, receivables by age. The **`CASE`** expression builds the category row by row. It tests its `WHEN` conditions in the order written, returns the result of the **first** one that is true, and ignores the rest. If none is true, it returns the `ELSE` value, or NULL when there is no `ELSE`.

```sql
SELECT CASE WHEN Amount >= 20000 THEN 'Large'
            WHEN Amount >= 10000 THEN 'Medium'
            ELSE 'Small'
       END AS SizeBand,
       COUNT(*) AS Invoices, SUM(Amount) AS Total
FROM Invoices
GROUP BY CASE WHEN Amount >= 20000 THEN 'Large'
              WHEN Amount >= 10000 THEN 'Medium'
              ELSE 'Small'
         END
```

| SizeBand | Invoices | Total |
|---|---:|---:|
| Large | 2 | 75000 |
| Medium | 2 | 30000 |
| Small | 4 | 26500 |

Invoice 5002 (\$45,000) also meets the Medium test, but `CASE` stops at the first true condition, so it is counted once, as Large. The order of the tests matters: with the Medium test written first, every invoice of \$10,000 or more would land in Medium, and the Large band would not appear at all. A comparison with NULL is unknown, not true, so a row with a NULL amount would skip every `WHEN` and fall to the `ELSE`.

Two checks catch most `CASE` errors. Read the bands for overlaps and gaps the objective does not intend, and reconcile the band totals to the source table, here 8 invoices and \$131,500. A row that fits no band, in a `CASE` with no `ELSE`, lands in a NULL group, which the reconciliation shows. `CASE` can also total by condition in one pass: `SUM(CASE WHEN Status = 'Open' THEN Amount ELSE 0 END)` adds only the open amounts, so one query can show open and paid totals side by side.

<MultipleChoice id="q-qt4b3m">

Kodiak Corp.'s analyst ages its open receivables:

| InvoiceID | DaysPastDue | Balance |
|---:|---:|---:|
| 7101 | 0 | 5000 |
| 7102 | 45 | 3000 |
| 7103 | 120 | 8000 |
| 7104 | 30 | 2500 |
| 7105 | 95 | 2200 |
| 7106 | 60 | 1500 |
| 7107 | 20 | 4000 |

```sql
SELECT CASE WHEN DaysPastDue > 30 THEN 'Over 30'
            WHEN DaysPastDue > 90 THEN 'Over 90'
            ELSE 'Current'
       END AS AgeBand,
       SUM(Balance) AS Total
FROM Receivables
GROUP BY CASE WHEN DaysPastDue > 30 THEN 'Over 30'
              WHEN DaysPastDue > 90 THEN 'Over 90'
              ELSE 'Current'
         END
```

How many rows does the result have, and what total does it show for the Over 30 band, respectively?

- [o] 2; \$14,700
  > Every invoice more than 90 days past due is also more than 30, and `CASE` stops at the first true test, so invoices 7102, 7103, 7105, and 7106 all land in Over 30. No row reaches the Over 90 test, so only two bands appear.
- 2; \$17,200
  > This includes invoice 7104, as if `> 30` meant 30 days or more. An invoice exactly 30 days past due fails the test and falls to Current.
- 3; \$4,500
  > This assumes each invoice goes to the band that fits it best, as if the Over 90 test came first. `CASE` takes the first true condition in the order written.
- 3; \$14,700
  > The total is right, but a band that no row reaches does not appear with a zero. `GROUP BY` forms groups only from rows that exist, so the result has no Over 90 row.

`CASE` tests its conditions in order and stops at the first true one. Every invoice more than 30 days past due goes to Over 30, including the two more than 90 days past due: \$3,000 + \$8,000 + \$2,200 + \$1,500 = \$14,700. The other three invoices, including 7104 at exactly 30 days, fall to Current (\$11,500). The Over 90 test is never reached, so the result has two rows, and the report hides \$10,200 of the oldest balances inside a younger band. Testing `> 90` first fixes it: Over 90 \$10,200, Over 30 \$4,500, and Current \$11,500.

</MultipleChoice>

<MultipleChoice id="q-bjdpsb">

An analyst summarizes Bear Co.'s sample Invoices table:

```sql
SELECT CASE WHEN Status = 'Open' THEN 'Unpaid'
            WHEN Status = 'Paid' THEN 'Collected'
       END AS Category,
       SUM(Amount) AS Total
FROM Invoices
GROUP BY CASE WHEN Status = 'Open' THEN 'Unpaid'
              WHEN Status = 'Paid' THEN 'Collected'
         END
```

Where does disputed invoice 5004 appear in the result?

- In the Unpaid row, which totals \$119,500
  > A disputed invoice has not been paid, but `CASE` tests for the exact value Open, and Disputed does not match it. The Unpaid row holds only the six open invoices, \$110,000.
- In the Collected row, which totals \$21,500
  > This assumes a row that fits no condition takes the last result listed. With no `ELSE`, such a row gets NULL.
- Nowhere, because `CASE` drops rows that fit no `WHEN`
  > `CASE` only computes a value; it never removes rows, as `WHERE` does. A row that fits no condition stays in the result with a NULL category.
- [o] In a NULL row, which totals \$9,500
  > Invoice 5004 matches neither `WHEN`, and the expression has no `ELSE`, so its category is NULL, and `GROUP BY` puts it in a NULL group of its own.

With no `ELSE`, `CASE` returns NULL for any row that meets none of its conditions. The result has three rows: Unpaid (\$110,000), Collected (\$12,000), and NULL (\$9,500, invoice 5004). The totals still reconcile to the table's \$131,500, which is how a reviewer would notice the third row, but a report that labels only the Unpaid and Collected lines leaves the disputed receivable out of both. Testing `Status IN ('Open', 'Disputed')` for Unpaid, or adding an `ELSE` that names the leftover rows, fixes the summary.

</MultipleChoice>

---

## Combining Tables with Joins {/* #combining-tables-with-joins */}

Accounting data is spread across tables on purpose (that is what normalization does), so most useful queries join them. A **join** matches rows in two tables on a related column, usually a foreign key to a primary key. The join type decides what happens to rows that have no match, and that is a completeness question every time.

### Inner Joins {/* #inner-joins */}

An **inner join** (written `INNER JOIN` or just `JOIN`) returns only rows that have a match in **both** tables. This query lists open invoices with customer names:

```sql
SELECT i.InvoiceID, c.CustomerName, i.Amount
FROM Invoices AS i
INNER JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE i.Status = 'Open'
```

| InvoiceID | CustomerName | Amount |
|---:|---|---:|
| 5002 | Grizzly Inc. | 45000 |
| 5003 | Polar Inc. | 18000 |
| 5005 | Grizzly Inc. | 30000 |
| 5006 | Kodiak Partners | 7000 |
| 5008 | Panda Industries | 6000 |

There are six open invoices, but only five come back. Invoice 5007 points to customer 199, who has no row in Customers, so the inner join drops it without any warning. The result totals \$106,000. The Invoices table alone shows \$110,000 open. A reviewer who **reconciles the record count and control total** of the result to the source table finds the \$4,000 gap at once; a reviewer who only reads the result never will. And the missing invoice is exactly the one most worth investigating: a receivable from a customer the system does not know.

A join can also **add** rows. An inner join pairs each row with every matching row in the other table, so when the column joined to is not unique on the other side, rows repeat. If Grizzly Inc. had two contacts in a CustomerContacts table, a join from Invoices to that table would return each Grizzly invoice twice, and a total of the result would count \$75,000 of invoices as \$150,000. Before trusting a total built on a join, check that the column joined to is unique in the second table, as a primary key is. When it is not, the result's record count and control total will not agree with the source table, which is one more reason to reconcile them.

<MultipleChoice id="q-hur9wy">

Bear Co.'s CustomerContacts table lists the people to call about each customer's account:

| CustomerID | ContactName |
|---:|---|
| 101 | Ana Reyes |
| 102 | Jin Park |
| 102 | Lee Chen |
| 103 | Mia Ortiz |
| 105 | Sam Tan |

An analyst joins it to the sample Invoices table to total the open invoices of customers that have a contact:

```sql
SELECT SUM(i.Amount) AS OpenTotal
FROM Invoices AS i
INNER JOIN CustomerContacts AS k ON i.CustomerID = k.CustomerID
WHERE i.Status = 'Open'
```

What total does the query return?

- \$99,000
  > This drops the invoices of customers 104 and 199, which have no contact, but counts Grizzly's invoices once. Grizzly has two contacts, so each of its invoices is returned twice.
- \$110,000
  > This is the total of all six open invoices in Invoices. The inner join drops the invoices with no matching contact and repeats those with two.
- [o] \$174,000
  > Polar's \$18,000 and Panda's \$6,000 match one contact each, and Grizzly's \$75,000 matches two contacts, so it is counted twice: \$18,000 + \$150,000 + \$6,000.
- \$185,000
  > This counts Grizzly's invoices twice but keeps the \$11,000 of invoices for customers 104 and 199. An inner join drops rows that have no match.

The join changes the population in two directions at once. Invoices 5006 (customer 104) and 5007 (customer 199) have no contact, so they are dropped, and the total misses \$11,000. Grizzly's invoices 5002 and 5005 each match two contacts, so each appears twice, and the total gains \$75,000. The result, \$174,000, is both incomplete and overstated, and reconciling it to the \$110,000 of open invoices in Invoices exposes both errors. Joining to a table whose join column is unique, such as Customers, avoids the duplication.

</MultipleChoice>

<MultipleChoice id="q-y7s8an">

An analyst at Bear Co. joins the sample Invoices and Customers tables with an inner join to list every invoice with its customer's name. The query runs without an error. Which procedure would best show whether the result is missing any invoices?

- [o] Reconcile its record count and amount total to Invoices
  > An inner join drops unmatched rows without a warning. Comparing the result's count and total with the source table shows a gap: seven rows and \$127,500 against eight rows and \$131,500.
- Scan the result for invoices with a NULL customer name
  > An inner join returns only matched rows, so an invoice with no customer is dropped, not shown with a NULL. A left join would show the NULL.
- Run the query a second time and compare the two results
  > The second run drops the same row as the first. Getting the same answer twice shows consistency, not completeness.
- Confirm that each customer name in the result is in Customers
  > Every name in the result came from Customers through the join, so this check always passes. It looks only at rows that are there.

An inner join drops rows that have no match in the other table, silently. Here invoice 5007, billed to customer 199, disappears: the result has seven rows totaling \$127,500, against eight rows and \$131,500 in Invoices. Reading the result cannot reveal a row that is not there, and rerunning the query only repeats the omission. Reconciling the record count and control total to the source table finds the \$4,000 gap at once, and a left join with an `IS NULL` test then identifies the missing invoice.

</MultipleChoice>

#### Missing Join Conditions {/* #missing-join-conditions */}

Older queries often join tables by listing them in `FROM`, separated by a comma, and putting the matching condition in `WHERE`:

```sql
SELECT i.InvoiceID, c.CustomerName, i.Amount
FROM Invoices AS i, Customers AS c
WHERE i.CustomerID = c.CustomerID
```

This is an inner join written another way, and it returns the same seven rows; invoice 5007 drops out here too. The danger in this style is what happens when the matching condition is left out. With nothing relating the two tables, the database pairs **every** row of the first with **every** row of the second, a result called a **Cartesian product** (the same result `CROSS JOIN` asks for on purpose). Bear's 8 invoices and 5 customers give 8 × 5 = 40 rows, each invoice repeated once for every customer, and `SUM(i.Amount)` over them returns \$657,500, five times the \$131,500 in Invoices. Other conditions in `WHERE` still filter the rows, but they filter the combinations, so they do not undo the multiplication.

A Cartesian product is easy to spot once you look for it: the row count is the product of the two tables' counts, and every total is a multiple of the true one. Reconciling the record count and control total to the source table catches it at once. The same thing happens when a query joins three tables and connects only two of them: every row of the result is repeated once for each row of the unconnected table.

<MultipleChoice id="q-z7tmrc">

An analyst wants the total of the open invoices billed to Illinois customers in Bear Co.'s sample tables, and writes:

```sql
SELECT SUM(i.Amount) AS Total
FROM Invoices AS i, Customers AS c
WHERE i.Status = 'Open' AND c.State = 'IL'
```

What total does the query return?

- \$25,000
  > This is the total the analyst wanted, invoices 5003 and 5006. It assumes the tables are matched on CustomerID, but the query never says so.
- \$110,000
  > This is the total of all six open invoices, as if the Customers table had no effect. With no join condition, each invoice is paired with every customer that passes the state test.
- [o] \$220,000
  > With no condition matching the tables, each of the six open invoices is paired with both Illinois customers, so every open invoice is counted twice: 2 × \$110,000.
- \$550,000
  > This pairs the open invoices with all five customers, ignoring the state test. `WHERE` still keeps only the combinations whose customer is in Illinois, which leaves two customers.

The `FROM` clause lists both tables, but no condition links an invoice to its customer, so the query forms every combination of invoice and customer, and `WHERE` then keeps the combinations of an open invoice with an Illinois customer: 6 × 2 = 12 rows. Each open invoice appears twice, and the total is 2 × \$110,000 = \$220,000, nearly nine times the \$25,000 the analyst wanted. Adding `AND i.CustomerID = c.CustomerID` fixes it, and reconciling the result to Invoices would have shown a total larger than all the open invoices combined.

</MultipleChoice>

### Left Joins and Finding Unmatched Records {/* #left-joins-and-finding-unmatched-records */}

A **left join** (`LEFT JOIN`, also called a left outer join) returns **every** row from the first (left) table, matched where possible, with NULLs where the second table has no match. Changing the join type in the query above returns all six open invoices, with invoice 5007 showing a NULL customer name.

A left join followed by a test for NULL is the standard way to find unmatched records, one of the most useful queries in auditing:

```sql
-- Invoices whose customer does not exist
SELECT i.InvoiceID, i.CustomerID, i.Amount
FROM Invoices AS i
LEFT JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE c.CustomerID IS NULL
```

This returns invoice 5007 (customer 199, \$4,000). Reversing the tables finds customers with no invoices: `FROM Customers AS c LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID WHERE i.InvoiceID IS NULL` returns Sun Bear Sporting. The same pattern finds payments to vendors not on the approved vendor list, payroll checks for people not in the employee master file, and shipments with no invoice.

Left joins also matter for summaries. This query totals sales for every customer, including those with none:

```sql
SELECT c.CustomerName, COUNT(i.InvoiceID) AS InvoiceCount, SUM(i.Amount) AS Total
FROM Customers AS c
LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID
GROUP BY c.CustomerName
ORDER BY Total DESC
```

| CustomerName | InvoiceCount | Total |
|---|---:|---:|
| Grizzly Inc. | 2 | 75000 |
| Polar Inc. | 2 | 30000 |
| Panda Industries | 2 | 15500 |
| Kodiak Partners | 1 | 7000 |
| Sun Bear Sporting | 0 | NULL |

Sun Bear Sporting appears with a count of 0 because the query counts `i.InvoiceID`, which is NULL for it. `COUNT(*)` would have counted the row itself and shown 1. Notice also what this query does **not** show: invoice 5007, because it starts from Customers. The left table decides which rows are guaranteed to appear.

A condition on the right table needs care. Put it in `WHERE` and it undoes the left join: the rows kept for customers with no match have NULL in every invoice column, so a test such as `i.Status = 'Open'` is unknown for them, and `WHERE` discards them. The query then returns what an inner join would. To keep every customer and match only its open invoices, put the condition in the join itself: `LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID AND i.Status = 'Open'`. A condition in `ON` decides which rows match; a condition in `WHERE` decides which rows survive.

<MultipleChoice id="q-m45bzs">

Using Bear Co.'s sample Customers and Invoices tables, what number does this query return?

```sql
SELECT COUNT(*) AS RowsReturned
FROM Customers AS c
LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID
```

- 5
  > This assumes a left join returns one row per customer. A customer with several invoices appears once for each, so Polar, Grizzly, and Panda each produce two rows.
- 7
  > This is the inner join's count: the seven invoices that match a customer. A left join also keeps Sun Bear Sporting, which has no invoices, as one row with NULLs on the invoice side.
- [o] 8
  > The seven invoices that match a customer give seven rows, and Sun Bear Sporting, with no invoices, adds one row with NULLs: 2 + 2 + 2 + 1 + 1 = 8.
- 9
  > This also counts invoice 5007, which points to customer 199. A left join from Customers keeps every customer, not every invoice, so the orphan is dropped. Only a full outer join would keep both.

The left table decides which rows are guaranteed to appear. Polar Inc. has two invoices, Grizzly Inc. two, Panda Industries two, and Kodiak Partners one, which gives seven matched rows; Sun Bear Sporting has none and appears once with NULLs, for 8. Orphan invoice 5007 is not in the result, because no customer matches it. Notice that 8 is also the number of rows in Invoices, so a reviewer who reconciled record counts alone would wrongly conclude that every invoice is present. The control total exposes the gap: the result's amounts total \$127,500, against \$131,500 in Invoices.

</MultipleChoice>

<MultipleChoice id="q-ybadax">

An analyst wants every Bear Co. customer in the sample tables with its number of open invoices, showing 0 for a customer that has none, and writes:

```sql
SELECT c.CustomerName, COUNT(i.InvoiceID) AS OpenInvoices
FROM Customers AS c
LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID
WHERE i.Status = 'Open'
GROUP BY c.CustomerName
```

The result has four rows and leaves out Sun Bear Sporting. Which change produces the list the analyst wanted?

- Change `COUNT(i.InvoiceID)` to `COUNT(*)`
  > The count is computed after `WHERE` has already discarded Sun Bear Sporting's row, so changing it cannot bring the row back. (With the row restored, `COUNT(*)` would show Sun Bear with 1 instead of 0.)
- [o] Move the status test from `WHERE` to `ON`
  > With `AND i.Status = 'Open'` in the join condition, the status test decides which invoices match, and the left join still keeps every customer. Sun Bear Sporting appears with 0.
- Change the `LEFT JOIN` to a `FULL OUTER JOIN`
  > `WHERE` still discards every row whose status is NULL, so Sun Bear Sporting is still dropped, and orphan invoice 5007 adds a row with no customer name.
- Group by `c.CustomerID` instead of the name
  > Grouping decides how the remaining rows are collected, not which rows remain. The result is still the same four customers.

The left join keeps Sun Bear Sporting as a row with NULL in every invoice column. `WHERE i.Status = 'Open'` is unknown for that row, so it is discarded, and the query returns what an inner join would: Polar Inc. 1, Grizzly Inc. 2, Panda Industries 1, and Kodiak Partners 1. Moving the test into the `ON` clause makes it part of the matching, so Sun Bear Sporting survives the join with no matched invoice, and `COUNT(i.InvoiceID)` counts 0 for it.

</MultipleChoice>

### Right and Full Outer Joins {/* #right-and-full-outer-joins */}

A **right join** keeps every row of the second table instead of the first; any right join can be rewritten as a left join by swapping the tables. A **full outer join** keeps every row from both tables, matched where possible, which suits a two-way comparison such as reconciling a subledger to a bank file: unmatched items on either side appear with NULLs on the other.

| Join | Rows returned | Typical use |
|---|---|---|
| `INNER JOIN` | Only rows that match in both tables | Combining records that must exist on both sides |
| `LEFT JOIN` | All rows from the left table, plus matches | Keeping the whole population; finding unmatched records |
| `RIGHT JOIN` | All rows from the right table, plus matches | Same as a left join with the tables swapped |
| `FULL OUTER JOIN` | All rows from both tables | Two-way reconciliations |

<MultipleChoice id="q-tjrcff">

Bear Co.'s treasury reconciles the deposits recorded in its cash receipts journal to the deposits in its bank's file, matching on the deposit reference:

**Receipts**

| ReceiptID | DepositRef | Amount |
|---:|---|---:|
| 601 | D-11 | 5000 |
| 602 | D-12 | 3000 |
| 603 | D-13 | 2500 |

**BankDeposits**

| DepositRef | Amount |
|---|---:|
| D-11 | 5000 |
| D-12 | 3000 |
| D-14 | 1500 |

```sql
SELECT r.DepositRef AS ReceiptRef, d.DepositRef AS BankRef
FROM Receipts AS r
FULL OUTER JOIN BankDeposits AS d ON r.DepositRef = d.DepositRef
WHERE r.DepositRef IS NULL OR d.DepositRef IS NULL
```

What does the query return?

- No rows
  > This is what an inner join would return. It keeps only matched pairs, so neither reference can be NULL.
- One row: receipt D-13, which has no deposit
  > This is a left join's result. It keeps every receipt but drops the bank deposits that have no receipt.
- One row: deposit D-14, which has no receipt
  > This is a right join's result. It keeps every bank deposit but drops the receipts that have no deposit.
- [o] Two rows: receipt D-13 and deposit D-14
  > A full outer join keeps the unmatched rows from both tables, with NULLs on the missing side, and the `WHERE` clause keeps only those.

The full outer join returns four rows: the two matched deposits (D-11 and D-12), receipt D-13 with no bank deposit, and bank deposit D-14 with no receipt. The `WHERE` clause keeps the last two, the reconciling items, and each needs follow-up. D-13 is \$2,500 recorded but not in the bank's file (a deposit in transit, or cash recorded and never deposited), and D-14 is \$1,500 in the bank that the books do not show. Only a full outer join finds both kinds of exception in one query.

</MultipleChoice>

<MultipleChoice id="q-xpgpzz">

An analyst wrote this query against Bear Co.'s sample tables:

```sql
SELECT c.CustomerName, i.InvoiceID
FROM Invoices AS i
RIGHT JOIN Customers AS c ON i.CustomerID = c.CustomerID
```

Keeping the same `SELECT` list and `ON` condition, which `FROM` clause returns the same rows?

- [o] `FROM Customers AS c LEFT JOIN Invoices AS i`
  > A right join keeps every row of the second table. Swapping the tables and making it a left join keeps every customer, matched to its invoices, with Sun Bear Sporting on a row of its own.
- `FROM Customers AS c INNER JOIN Invoices AS i`
  > An inner join keeps only matched rows, so Sun Bear Sporting, which has no invoices, drops out.
- `FROM Customers AS c FULL OUTER JOIN Invoices AS i`
  > A full outer join keeps every row from both tables, so it adds orphan invoice 5007 with no customer name.
- `FROM Invoices AS i LEFT JOIN Customers AS c`
  > This changes the join type without swapping the tables, so it keeps every invoice instead of every customer: orphan invoice 5007 comes in, and Sun Bear Sporting drops out.

The right join keeps every row of Customers, the table on its right, and matches invoices where it can: seven matched rows plus Sun Bear Sporting with a NULL invoice, 8 rows in all. Any right join can be rewritten as a left join by swapping the tables, which is why many analysts write only left joins and put the table that must be complete first. Changing the word without moving the tables reverses which table is kept whole.

</MultipleChoice>

### Subqueries {/* #subqueries */}

A **subquery** is a query inside another query, usually in the `WHERE` clause. This one returns invoices billed to Illinois customers (5001, 5003, and 5006):

```sql
SELECT InvoiceID, Amount
FROM Invoices
WHERE CustomerID IN (SELECT CustomerID FROM Customers WHERE State = 'IL')
```

`NOT IN` with a subquery carries the NULL trap in its strongest form. A query to find journal entries posted by users who are not on the authorized list, `WHERE PostedBy NOT IN (SELECT UserID FROM AuthorizedUsers)`, returns **no rows at all** if even one UserID in the list is NULL, because every comparison with that NULL is unknown. Adding `WHERE UserID IS NOT NULL` inside the subquery, or rewriting the test as a left join, fixes it.

<MultipleChoice id="q-vzekyb">

Kodiak Corp.'s auditor wants the journal entries posted by users who are not on the authorized list. One AuthorizedUsers row was saved with no UserID, and one entry has no PostedBy recorded:

**JournalEntries**

| EntryID | PostedBy |
|---:|---|
| 701 | jlee |
| 702 | mkim |
| 703 | xpark |
| 704 | mkim |
| 705 | tnoor |
| 706 | NULL |

**AuthorizedUsers**

| UserID |
|---|
| jlee |
| mkim |
| NULL |
| tnoor |

```sql
SELECT EntryID
FROM JournalEntries
WHERE PostedBy NOT IN (SELECT UserID FROM AuthorizedUsers)
```

How many rows does the query return?

- [o] 0
  > No entry passes. For jlee, mkim, and tnoor the user is on the list, so `NOT IN` is false. For xpark and the entry with no user, the comparison with the NULL in the list is unknown, so `NOT IN` is unknown rather than true.
- 1
  > This is the result the auditor intended, entry 703 by xpark. It ignores the NULL in the list, which makes the test unknown, never true, for any user not on the list.
- 2
  > This adds entry 706, as if a missing PostedBy were not in the list. A NULL PostedBy makes `NOT IN` unknown even against a list with no NULLs, so entry 706 is never returned.
- 6
  > This assumes the NULL makes every comparison true. Comparisons with NULL are unknown, never true, so they remove rows rather than add them.

`PostedBy NOT IN (list)` means PostedBy differs from every value in the list. For entry 703, xpark differs from jlee, mkim, and tnoor, but its comparison with the NULL is unknown, so the whole test is unknown and the row is dropped. Entries by listed users fail the test anyway, so the query returns nothing, and a test for unauthorized posting reports no exceptions and looks clean. Adding `WHERE UserID IS NOT NULL` inside the subquery returns entry 703. A left join from JournalEntries to AuthorizedUsers, keeping the rows with no match, returns 703 and 706, and entry 706, posted with no user recorded, deserves follow-up as well.

</MultipleChoice>

<MultipleChoice id="q-d2vpuc">

To find invoices billed to customers that do not exist, an auditor runs this query against Bear Co.'s sample tables:

```sql
SELECT InvoiceID
FROM Invoices
WHERE CustomerID NOT IN (SELECT CustomerID FROM Customers)
```

What does the query return?

- No rows
  > The trap that empties a `NOT IN` result needs a NULL in the subquery's list. The subquery returns CustomerID, and no customer row has a NULL ID; Sun Bear Sporting's NULL is in another column.
- [o] One row: invoice 5007
  > The subquery lists customers 101 through 105. Only invoice 5007's customer, 199, is not on the list, and with no NULL in the list the test is true for it.
- One row: customer 105, which has no invoices
  > The query tests each invoice against the list of customers, so it can return only invoices. Finding customers with no invoices takes a query that starts from Customers.
- Seven rows: every invoice except 5007
  > This is the result of `IN`, which keeps invoices whose customer is on the list. `NOT IN` keeps those whose customer is not.

`NOT IN` keeps an invoice when its CustomerID differs from every value the subquery returns. The subquery lists the five customer IDs, and none of them is NULL, as a primary key never is, so the trap that empties a `NOT IN` result does not arise. Only invoice 5007 (customer 199, \$4,000) is returned, the same orphan the left join test finds. The trap arises only when the column the subquery returns can hold a NULL, as AuthorizedUsers.UserID did.

</MultipleChoice>

#### Subqueries That Return One Value {/* #subqueries-that-return-one-value */}

A subquery can also return a single value, which the outer query uses as if it had been typed into the condition. This is how a query compares each row with a total or an average, which `WHERE` cannot do on its own:

```sql
SELECT InvoiceID, Amount
FROM Invoices
WHERE Amount > (SELECT AVG(Amount) FROM Invoices)
```

The subquery returns \$16,437.50 (\$131,500 ÷ 8), and the outer query keeps the invoices above it: 5002 (\$45,000), 5003 (\$18,000), and 5005 (\$30,000). The aggregate is allowed here because it sits inside its own `SELECT`, which reads the whole table and finishes before the outer `WHERE` uses the result.

Two rules keep such a query honest. First, the subquery must return exactly one value. One that can return several rows, such as `(SELECT CreditLimit FROM Customers WHERE State = 'IL')`, makes a comparison like `>` fail with an error; `IN` is the operator for a list. Second, the subquery has its own `WHERE` clause, and the outer query's filters do not reach inside it. The benchmark is whatever the subquery says: the average of the open invoices only, `(SELECT AVG(Amount) FROM Invoices WHERE Status = 'Open')`, is \$18,333.33 (\$110,000 ÷ 6), and against that benchmark invoice 5003 no longer qualifies. Read the inner query as carefully as the outer one, because it decides what every row is measured against.

<MultipleChoice id="q-knm796">

Polar Inc.'s Expenses table holds six claims: Sales claims of \$300, \$850, \$650, and \$1,400, and Finance claims of \$1,500 and \$700. An auditor runs:

```sql
SELECT SUM(Amount) AS Total
FROM Expenses
WHERE Department = 'Sales'
  AND Amount > (SELECT AVG(Amount) FROM Expenses)
```

What does the query return?

- [o] \$1,400
  > The subquery averages all six claims, \$5,400 ÷ 6 = \$900, and only one Sales claim, \$1,400, is above it.
- \$2,250
  > This compares the Sales claims with the Sales average, \$800, as if the outer `WHERE` also filtered the subquery. The subquery has no department condition, so it averages every claim.
- \$2,900
  > This totals every claim above the \$900 average, including Finance's \$1,500. The outer `WHERE` keeps only Sales claims.
- An error, because `WHERE` cannot use an aggregate function
  > An aggregate cannot sit directly in `WHERE`, but this one is inside its own `SELECT`, which computes the average before the outer `WHERE` uses it.

The subquery runs on its own and returns the average of every claim in the table: (\$300 + \$850 + \$650 + \$1,400 + \$1,500 + \$700) ÷ 6 = \$5,400 ÷ 6 = \$900. The outer query then keeps the Sales claims above \$900, which is only the \$1,400 claim. Had the auditor wanted claims that are high for their own department, the subquery would need its own `WHERE Department = 'Sales'`, which gives an \$800 benchmark and a total of \$850 + \$1,400 = \$2,250.

</MultipleChoice>

#### EXISTS and NOT EXISTS {/* #exists-and-not-exists */}

`EXISTS` asks a yes-or-no question about each row of the outer query: does the subquery find at least one row? The subquery usually refers to the outer row, so in effect it runs once for each:

```sql
-- Customers with no invoices
SELECT c.CustomerName
FROM Customers AS c
WHERE NOT EXISTS (SELECT 1 FROM Invoices AS i WHERE i.CustomerID = c.CustomerID)
```

For Sun Bear Sporting the subquery finds no invoice, so `NOT EXISTS` is true and the customer is returned; for every other customer it finds at least one. What the subquery selects does not matter (`SELECT 1` and `SELECT *` behave the same); only whether it finds a row.

Two properties make `EXISTS` useful in audit queries. It never repeats an outer row: Grizzly Inc. passes the test once whether it has one matching invoice or ten, where a join would return it once per match. And `NOT EXISTS` is the safe replacement for `NOT IN`. Its answer is always true or false, never unknown, so a NULL in the subquery's table can only fail to match and cannot empty the result. Rewritten as `FROM JournalEntries AS j WHERE NOT EXISTS (SELECT 1 FROM AuthorizedUsers AS a WHERE a.UserID = j.PostedBy)`, the test for unauthorized posting described above returns every entry whose user is not on the list, even when the list holds a NULL, and it also returns any entry with no user recorded, since no row of the list can match a NULL.

<MultipleChoice id="q-7rkf39">

Using Bear Co.'s sample tables, what number does this query return?

```sql
SELECT COUNT(*) AS Customers
FROM Customers AS c
WHERE EXISTS (SELECT 1 FROM Invoices AS i
              WHERE i.CustomerID = c.CustomerID AND i.Status = 'Open')
```

- 1
  > This counts the customers with no open invoice, which is what `NOT EXISTS` would return: Sun Bear Sporting. `EXISTS` keeps the customers for which the subquery finds a row.
- [o] 4
  > Polar Inc., Grizzly Inc., Panda Industries, and Kodiak Partners each have at least one open invoice, and `EXISTS` counts each customer once.
- 5
  > This is the count an inner join on the same condition would give, five matched open invoices, with Grizzly counted once for each of its two. `EXISTS` returns each customer at most once.
- 6
  > This counts the six open invoices, including orphan 5007. The query counts customers, and customer 199 has no row in Customers.

The outer query reads Customers, and `EXISTS` keeps a customer if the subquery finds at least one open invoice for it. Polar Inc. (5003), Grizzly Inc. (5002 and 5005), Panda Industries (5008), and Kodiak Partners (5006) qualify; Sun Bear Sporting has no invoices at all. So the count is 4. A join on the same condition would return Grizzly twice, and orphan invoice 5007 cannot be counted because the query starts from Customers.

</MultipleChoice>

### Stacking Results with UNION {/* #stacking-results-with-union */}

A join sets tables side by side; **`UNION`** stacks the results of two queries one above the other. It is how an analyst combines current and archived records, or the payments of two divisions that use separate systems, into one population:

```sql
SELECT InvoiceID, CustomerID, Amount FROM Invoices
UNION ALL
SELECT InvoiceID, CustomerID, Amount FROM ArchivedInvoices
```

The two queries must return the same number of columns, with compatible data types, and the columns are matched by **position**, not by name: the first column of the second query goes under the first column of the first, whatever either is called. A second query that listed `CustomerID, InvoiceID, Amount` would put customer numbers in the InvoiceID column without any error, because both are whole numbers.

The completeness trap is the difference between the two forms. **`UNION ALL`** keeps every row from both queries. Plain **`UNION`** removes duplicate rows from the combined result, as `DISTINCT` does, comparing every selected column. That is harmless when each row carries a unique identifier, but it drops real transactions when the selected columns do not identify them. Suppose Bear Co.'s two divisions each paid Den Builders \$15,000 in the same month, and an analyst stacks the two payment files selecting only VendorID and Amount: `UNION` returns one row for the two payments, and a total built on it is \$15,000 short. For a population, use `UNION ALL`, and reconcile the combined record count to the sum of the two sources' counts.

<MultipleChoice id="q-hxz6tn">

Kodiak Corp.'s two divisions record vendor payments in separate tables:

**NorthPayments**

| VendorID | Amount |
|---:|---:|
| 302 | 15000 |
| 301 | 8200 |
| 303 | 2400 |
| 301 | 8200 |

**SouthPayments**

| VendorID | Amount |
|---:|---:|
| 302 | 15000 |
| 301 | 3100 |

How many rows does this query return?

```sql
SELECT VendorID, Amount FROM NorthPayments
UNION
SELECT VendorID, Amount FROM SouthPayments
```

- 3
  > This counts the three different vendors, as if `UNION` compared only the first column. It compares every selected column, so vendor 301's two amounts stay separate.
- [o] 4
  > `UNION` removes every repeated row in the combined result: the second 301 for \$8,200 in North and the 302 for \$15,000 in South. Four different rows remain.
- 5
  > This removes the repeat between the two tables but keeps the one within NorthPayments. `UNION` removes duplicates from the whole combined result, including those from the same table.
- 6
  > This is the result of `UNION ALL`, which keeps every row. Plain `UNION` removes the repeated rows.

The six payments form four different rows: 302 for \$15,000, 301 for \$8,200, 303 for \$2,400, and 301 for \$3,100. `UNION` keeps each once, so two real payments, \$8,200 and \$15,000, disappear from the population, and a total built on the result is \$23,200 short. Whether they are duplicate payments or legitimate ones, the auditor needs to see them; `UNION ALL` returns all six rows, and selecting a payment ID with each row would keep them apart.

</MultipleChoice>

<MultipleChoice id="q-s6wjyf">

Bear Co.'s analyst combines current and archived invoices. InvoiceID and Amount are both numeric columns.

```sql
SELECT InvoiceID, Amount FROM Invoices
UNION ALL
SELECT Amount, InvoiceID FROM ArchivedInvoices
```

What does the query return?

- [o] Archived amounts under InvoiceID and archived IDs under Amount
  > Columns are matched by position, and both are numeric, so the database stacks the rows without complaint and the archived values land in the wrong columns.
- The rows of both tables, with each column matched by its name
  > `UNION ALL` does not read column names. It lines up columns by position, so the archive's first column, Amount, goes under InvoiceID.
- An error, because the second query lists its columns in another order
  > The database checks only that both queries return the same number of columns with compatible types. Both conditions are met, so the query runs.
- Only the current invoices, because the archived columns do not match
  > `UNION ALL` never drops one query's rows for a mismatch. It either runs and stacks everything or fails with an error.

`UNION` and `UNION ALL` match columns by position: the first column of each query forms the first column of the result, which takes its name from the first query. Here the archive's amounts appear as invoice IDs and its invoice IDs as amounts, with no error, because both columns are numbers. A total of the Amount column would add archived invoice numbers to current amounts. A reviewer should read the column lists of every query in a union side by side, and reconciling the Amount total to the two sources would expose the mix-up.

</MultipleChoice>

---

## String Functions {/* #string-functions */}

Text fields are where data from different people and systems disagrees: extra spaces, inconsistent capitals, dashes in some ID numbers and not others. **String functions** clean or take apart text so that values that mean the same thing compare as equal.

| Function | Purpose | Example | Result |
|---|---|---|---|
| `UPPER()`, `LOWER()` | Change text to capitals or small letters | `UPPER('Panda Industries')` | PANDA INDUSTRIES |
| `TRIM()` | Remove spaces at the start and end (`LTRIM` and `RTRIM` remove one side) | `TRIM(' 12 Oak St ')` | 12 Oak St |
| `LENGTH()` | Count characters (`LEN()` in some databases) | `LENGTH('Panda Industries')` | 16 |
| `SUBSTRING()` | Take part of a string: start position, then number of characters | `SUBSTRING('Panda Industries', 1, 5)` | Panda |
| `LEFT()`, `RIGHT()` | Take characters from one end | `LEFT('40100', 1)` | 4 |
| `CONCAT()` | Join strings together | `CONCAT('CA', '-', 103)` | CA-103 |
| `REPLACE()` | Replace every occurrence of some text | `REPLACE('12-3456789', '-', '')` | 123456789 |

String functions most often appear in a join condition or a `WHERE` clause, where they decide whether a match is found. Consider a common fraud test: matching Bear Co.'s vendor addresses to its employee addresses, which can reveal an employee billing the company through a fictitious vendor.

**Vendors**

| VendorID | VendorName | Address | TaxID |
|---:|---|---|---|
| 301 | Honey Supply LLC | 400 Main St | 12-3456789 |
| 302 | Den Builders | `12 Oak St ` | 98-7654321 |
| 303 | Salmon Logistics | 77 River Rd | 4455 |
| 304 | Cub Consulting | 9 Pine Ave | NULL |

**Employees**

| EmployeeID | EmployeeName | Address |
|---:|---|---|
| 11 | Morgan Lee | 12 OAK ST |
| 12 | Avery Kim | 85 Elm St |
| 13 | Riley Diaz | 9 pine ave |

Joining on `v.Address = e.Address` finds **no matches**, and the test appears to pass. The addresses differ only in capitals and a trailing space (Den Builders' address was keyed with a space at the end), so cleaning both sides first changes the answer:

```sql
SELECT v.VendorName, e.EmployeeName
FROM Vendors AS v
INNER JOIN Employees AS e
  ON UPPER(TRIM(v.Address)) = UPPER(TRIM(e.Address))
```

| VendorName | EmployeeName |
|---|---|
| Den Builders | Morgan Lee |
| Cub Consulting | Riley Diaz |

Both matches need follow-up. Even the cleaned query would miss "12 Oak Street" written out in full, which is why real tests also standardize abbreviations or use fuzzy matching. The lesson for the exam: an exact text comparison on data entered by people is a completeness risk.

String functions also test data quality directly. A U.S. taxpayer identification number has nine digits, so this query finds vendors whose number is malformed or missing:

```sql
SELECT VendorName, TaxID
FROM Vendors
WHERE LENGTH(REPLACE(TaxID, '-', '')) <> 9
   OR TaxID IS NULL
```

It returns Salmon Logistics (4455) and Cub Consulting (NULL). Without the `OR TaxID IS NULL` line, Cub Consulting would slip through: the length of a NULL is NULL, and NULL is not known to differ from 9.

<MultipleChoice id="q-2jsecy">

Bear Co.'s Payments table holds these payments to vendor 305. The invoice number on payment 9203 was keyed with a space at the end.

| PaymentID | VendorID | InvoiceNumber | Amount |
|---:|---:|---|---:|
| 9201 | 305 | K-200 | 2500 |
| 9202 | 305 | k-200 | 2500 |
| 9203 | 305 | `K-200 ` | 2500 |
| 9204 | 305 | K200 | 2500 |
| 9205 | 305 | K-201 | 1800 |

To count the different invoices paid, an auditor runs:

```sql
SELECT COUNT(DISTINCT UPPER(TRIM(InvoiceNumber))) AS InvoicesPaid
FROM Payments
WHERE VendorID = 305
```

What number does the query return?

- 2
  > This assumes the functions also remove the dash, so that K200 matches K-200. `UPPER` and `TRIM` change only capitals and outer spaces; removing the dash would take `REPLACE`.
- [o] 3
  > After cleaning, the five numbers read K-200, K-200, K-200, K200, and K-201, which are three different values.
- 4
  > This leaves the trailing space on payment 9203, as if `TRIM` removed only leading spaces. `TRIM` removes spaces at both ends, so that number matches K-200.
- 5
  > This is the count with no cleaning at all, where the small letter and the trailing space make each K-200 variant look different. `UPPER` and `TRIM` remove those differences.

`UPPER` turns k-200 into K-200, and `TRIM` removes the trailing space from payment 9203's number, so three payments now read K-200. K200, keyed without the dash, still differs, and K-201 is a different invoice: three distinct values. The result should prompt follow-up rather than comfort. Four payments of \$2,500 under variants of one invoice number look like one invoice paid four times, and grouping on `REPLACE(UPPER(TRIM(InvoiceNumber)), '-', '')` would show all four together.

</MultipleChoice>

<MultipleChoice id="q-v99y8p">

Kodiak Corp.'s auditor tests its vendor master file for malformed taxpayer identification numbers, which should have nine digits, with or without a dash after the second digit. Fjord Tools' number was keyed with a space in place of the dash.

| VendorID | VendorName | TaxID |
|---:|---|---|
| 401 | Arctic Paper | 36-1234567 |
| 402 | Glacier Freight | 361234568 |
| 403 | Tundra Supply | 36-555001 |
| 404 | Fjord Tools | 36 7654321 |
| 405 | Cub Consulting | NULL |

```sql
SELECT VendorName
FROM Vendors
WHERE LENGTH(REPLACE(TaxID, '-', '')) <> 9
```

Which vendors does the query return?

- Tundra Supply only
  > This assumes `REPLACE` also removed the space in Fjord Tools' number. It replaces only the text named, the dash, so that number is still 10 characters long.
- [o] Tundra Supply and Fjord Tools
  > With the dashes removed, Tundra Supply's number has 8 characters and Fjord Tools' has 10, counting the space. Cub Consulting's NULL gives a NULL length, which is not known to differ from 9.
- Arctic Paper and Fjord Tools
  > This measures the numbers without removing the dash: Arctic Paper's 10 characters fail, and Tundra Supply's 9, a dash and 8 digits, pass. `REPLACE` removes the dash first.
- Tundra Supply, Fjord Tools, and Cub Consulting
  > This counts the missing TIN as malformed. The length of NULL is NULL, and a comparison with NULL is never true, so Cub Consulting is not returned.

`REPLACE(TaxID, '-', '')` removes the dashes, and `LENGTH` counts what is left: 9 for Arctic Paper and Glacier Freight, 8 for Tundra Supply (a digit is missing), and 10 for Fjord Tools (the space counts as a character). Cub Consulting's NULL makes the whole condition unknown, so the vendor with no TIN at all is not reported. A complete test adds `OR TaxID IS NULL`, and a stricter one would also remove spaces or check that every remaining character is a digit.

</MultipleChoice>

### Searching Descriptions for Keywords {/* #searching-descriptions-for-keywords */}

Journal entry testing often includes a keyword search: entries whose descriptions contain words such as "reverse", "adjust", "correct", or "plug", which can point to top-side adjustments or management override. In SQL that is a `LIKE` pattern with `%` on both sides, so the word can appear anywhere in the text, applied to the description after `UPPER` (or `LOWER`), so that capitals do not matter:

```sql
SELECT EntryID, Description, Amount
FROM JournalEntries
WHERE UPPER(Description) LIKE '%REVERS%'
```

Searching for the stem REVERS rather than a whole word catches "Reversal", "reversing", and "REVERSED" alike. Each part of the pattern trades completeness against noise. Leaving off the leading `%` (`'REVERS%'`) finds only descriptions that **begin** with the word, so "Accrual reversal" is missed. Leaving out `UPPER` makes the search depend on how each person typed the word, wherever the database compares text with case sensitivity, and changing the text to one case while writing the pattern in the other matches nothing at all. A stem that is too short, such as `'%ADJ%'`, also sweeps in unrelated words. And no keyword search finds an entry whose description is blank, NULL, or uninformative, so keyword tests supplement, rather than replace, tests based on amounts, accounts, users, and timing.

<MultipleChoice id="q-w7s4ef">

Kodiak Corp.'s database compares text with case sensitivity. Its JournalEntries table includes these descriptions:

| EntryID | Description |
|---:|---|
| 901 | Reversal of accrued bonus |
| 902 | Accrual reversal, rent |
| 903 | REVERSING ENTRY |
| 904 | Reverse sale to Polar Inc. |
| 905 | Revenue adjustment |
| 906 | NULL |

Which `WHERE` clause returns entries 901 through 904 and no others?

- `WHERE Description LIKE '%revers%'`
  > Without a change of case, the pattern matches only the small letters in entry 902. The capital R in 901 and 904 and the capitals in 903 do not match.
- `WHERE UPPER(Description) LIKE 'REVERS%'`
  > With no `%` in front, the pattern matches only descriptions that begin with the stem, so it misses entry 902, "Accrual reversal, rent".
- `WHERE LOWER(Description) LIKE '%REVERS%'`
  > `LOWER` turns every description into small letters, and a pattern in capitals then matches nothing. The case of the text and of the pattern must agree.
- [o] `WHERE UPPER(Description) LIKE '%REVERS%'`
  > `UPPER` removes the differences in capitals, and `%` on both sides finds the stem anywhere in the text, so entries 901 through 904 match.

`UPPER(Description)` turns each description into capitals, and `'%REVERS%'` matches any text that contains REVERS anywhere, with any characters, or none, before and after it. Entries 901 through 904 all contain the stem. Entry 905's REVENUE shares only its first three letters, and entry 906's NULL description makes the test unknown, so neither is returned. An entry like 906 deserves its own test, because a journal entry with no description is itself worth a look.

</MultipleChoice>

---

## Commands That Change Data or Structure {/* #commands-that-change-data-or-structure */}

`SELECT` only reads. The other SQL commands change data, change the database's structure, or change who may do either, which makes them a controls topic as much as a syntax topic.

| Category | Commands | What they do | Control concern |
|---|---|---|---|
| **Data query** | `SELECT` | Reads data | Confidentiality: who can read what |
| **Data manipulation (DML)** | `INSERT`, `UPDATE`, `DELETE` | Add, change, or remove rows | Direct changes to production data bypass the application's edit checks and approvals, so they should be restricted, approved, and logged |
| **Data definition (DDL)** | `CREATE`, `ALTER`, `DROP` | Create, change, or remove tables, columns, and constraints | Structural changes belong in [change management](../information-systems/change-management.md) |
| **Data control (DCL)** | `GRANT`, `REVOKE` | Give or remove access rights | Logical access and segregation of duties |

`UPDATE` and `DELETE` act on every row their `WHERE` clause selects, so the `WHERE` clause is the whole control:

```sql
UPDATE Customers SET CreditLimit = 75000 WHERE CustomerID = 102;  -- changes Grizzly Inc. only
UPDATE Customers SET CreditLimit = 75000;                         -- changes every customer
```

The second statement differs only by a missing clause, and it raises every customer's credit limit. That is one reason only database administrators, working under change control, should be able to run data changes directly in production, and why the database log should record who did.

`CREATE TABLE` is where the integrity rules described in [Relational Databases](./relational-databases.md#data-integrity-rules) are switched on. Had Bear Co. defined its Invoices table like this, invoice 5007 could never have been saved:

```sql
CREATE TABLE Invoices (
  InvoiceID   INTEGER PRIMARY KEY,                                   -- entity integrity
  CustomerID  INTEGER NOT NULL REFERENCES Customers (CustomerID),   -- referential integrity
  InvoiceDate DATE NOT NULL,
  Amount      DECIMAL(12, 2) CHECK (Amount > 0),                     -- domain integrity
  Status      VARCHAR(10) CHECK (Status IN ('Open', 'Paid', 'Disputed'))
);
```

`PRIMARY KEY` enforces entity integrity (unique, non-null IDs), `REFERENCES` enforces referential integrity (every CustomerID must exist in Customers), and `NOT NULL` and `CHECK` enforce domain integrity. When you examine a database's structure, these constraints are the evidence that the rules are applied rather than merely intended.

Access is granted and removed the same way: `GRANT SELECT ON Invoices TO audit_team` lets the audit team read invoices without changing them, and `REVOKE UPDATE ON Customers FROM sales_clerk` removes a clerk's ability to change customer records. Finally, an application that builds SQL statements by pasting in whatever a user types is open to **SQL injection**, an attack covered in [Threats and Attacks](../security/threats-and-attacks.md#cyber-attack-techniques).

<MultipleChoice id="q-esbrgu">

Bear Co.'s database administrator runs this statement:

```sql
REVOKE UPDATE ON Customers FROM sales_clerk;
```

Which category of SQL command is this, and which control does it support, respectively?

- Data definition; change management over the database structure
  > Data definition commands (`CREATE`, `ALTER`, and `DROP`) change tables, columns, and constraints. `REVOKE` changes who may act on a table, not the table itself.
- Data manipulation; approval of direct changes to production data
  > Data manipulation commands (`INSERT`, `UPDATE`, and `DELETE`) change rows. This statement names `UPDATE` only as the right being removed, and it changes no data.
- Data query; confidentiality of the data users can read
  > `SELECT` is the data query command. This statement removes a right to change data, not a right to read it.
- [o] Data control; logical access and segregation of duties
  > `GRANT` and `REVOKE` are data control commands. Removing the sales clerk's right to change customer records limits the clerk's access to what the job needs.

SQL commands fall into four groups: data query (`SELECT`), data manipulation (`INSERT`, `UPDATE`, `DELETE`), data definition (`CREATE`, `ALTER`, `DROP`), and data control (`GRANT`, `REVOKE`). This statement takes away the sales clerk's right to update the Customers table, so it is data control, a logical access control. It also supports segregation of duties: a clerk who records sales should not be able to change customer records such as credit limits, which another function approves.

</MultipleChoice>

<MultipleChoice id="q-qeqj83">

Bear Co.'s database administrator meant to raise Grizzly Inc.'s credit limit and ran this statement against the sample Customers table, leaving out the `WHERE` clause:

```sql
UPDATE Customers SET CreditLimit = 75000;
```

What does `SELECT SUM(CreditLimit) FROM Customers` return afterward?

- \$160,000
  > This assumes the database refuses an `UPDATE` with no `WHERE` clause and leaves the limits as they were. The statement runs, on every row.
- \$175,000
  > This is the result of the intended statement, which changes only Grizzly Inc.: \$160,000 - \$60,000 + \$75,000.
- \$300,000
  > This changes only the four customers that had a limit, as if the NULL row were skipped. `SET` replaces whatever is there, so Sun Bear Sporting's NULL becomes \$75,000 too.
- [o] \$375,000
  > With no `WHERE` clause, the statement changes all five customers, including Sun Bear Sporting, whose limit was NULL: 5 × \$75,000.

`UPDATE` changes every row its `WHERE` clause selects, and with no `WHERE` clause that is every row in the table. All five customers now have a \$75,000 limit, including Sun Bear Sporting, which now looks approved for credit though no one approved it. No constraint stops the statement, because \$75,000 is a valid limit. The controls lie outside the statement: limiting who can run data changes directly in production, requiring an approved request for each, and logging and reviewing what was run.

</MultipleChoice>

### Transactions: COMMIT and ROLLBACK {/* #transactions-commit-and-rollback */}

Many business events change more than one row. Moving \$5,000 from one account to another takes two `UPDATE` statements, and if the system fails after the first, the books no longer balance. A **transaction** groups statements so that they succeed or fail as a unit: either every change is made or none is, a property called **atomicity**.

```sql
BEGIN TRANSACTION;
UPDATE Accounts SET Balance = Balance - 5000 WHERE AccountID = 'A';
UPDATE Accounts SET Balance = Balance + 5000 WHERE AccountID = 'B';
COMMIT;
```

Until `COMMIT`, the changes are provisional, and other users normally do not see them. **`COMMIT`** makes them permanent. **`ROLLBACK`** undoes every change since the transaction began, and the database rolls back on its own any transaction left uncommitted when a session or the system fails. (Some databases write `START TRANSACTION` or `BEGIN` instead of `BEGIN TRANSACTION`.)

Two control points follow. A rollback is the easiest recovery from a mistaken statement, such as an `UPDATE` with no `WHERE` clause, but only before `COMMIT`. Once a change is committed, it can be undone only by another change, or by restoring from a backup and replaying the database log. And many query tools run in **autocommit** mode by default, committing each statement the moment it runs, so an administrator who expects to roll back may find nothing left to roll back. Running direct data changes inside an explicit transaction, and checking how many rows each statement changed before committing, is a simple safeguard.

<MultipleChoice id="q-4tpjv3">

Bear Co.'s database administrator runs these statements against the sample Customers table:

```sql
BEGIN TRANSACTION;
UPDATE Customers SET CreditLimit = 75000 WHERE CustomerID = 102;
COMMIT;
BEGIN TRANSACTION;
UPDATE Customers SET CreditLimit = 40000 WHERE CustomerID = 104;
UPDATE Customers SET CreditLimit = 25000 WHERE CustomerID = 105;
ROLLBACK;
```

What does `SELECT SUM(CreditLimit) FROM Customers` return afterward?

- \$160,000
  > This assumes `ROLLBACK` also undoes Grizzly's change. That change was committed in an earlier transaction, and a rollback reaches back only to the start of its own transaction.
- [o] \$175,000
  > Grizzly's committed increase, from \$60,000 to \$75,000, stands. The rollback undoes both changes in the second transaction, so Kodiak Partners stays at \$20,000 and Sun Bear Sporting at NULL.
- \$195,000
  > This keeps Kodiak Partners' increase, as if `ROLLBACK` undid only the last statement. It undoes every change since the transaction began.
- \$220,000
  > This keeps all three changes, as if each `UPDATE` were saved when it ran. Inside an explicit transaction, nothing is permanent until `COMMIT`.

The first transaction commits Grizzly Inc.'s new \$75,000 limit, raising the total from \$160,000 to \$175,000. The second transaction changes Kodiak Partners to \$40,000 and Sun Bear Sporting to \$25,000, but `ROLLBACK` undoes both, so `SUM` adds \$50,000 + \$75,000 + \$30,000 + \$20,000 and skips Sun Bear's NULL: \$175,000. Had both transactions been committed, the total would be \$220,000.

</MultipleChoice>

---

## Examining a Query for Relevance and Completeness {/* #examining-a-query-for-relevance-and-completeness */}

A data set is **relevant** if it is the population the procedure needs: the right table, the right columns, the right period, and the right kind of transaction. It is **complete** if nothing that belongs in that population was left out. Work through a query in processing order:

1. **Start from the objective.** Write down the population in words before reading the SQL, for example "every 2026 sales invoice, of any status."
2. **Check the source.** Is the `FROM` table the authoritative source for that population, as the data dictionary describes it, or a copy, an extract, or an archive?
3. **Check each join.** Could an inner join drop rows that have no match? Is the table that must be complete on the left side of a left join?
4. **Check each `WHERE` condition.** Does it match the objective exactly? Look for `AND` and `OR` without parentheses, `BETWEEN` on a date that may carry a time, `LIKE` patterns that rely on a coding convention, comparisons that skip NULLs, and sign conventions for debits and credits.
5. **Check the summaries.** Is each aggregate the right one, at the right `GROUP BY` level, with `HAVING` used for totals and `WHERE` for rows?
6. **Reconcile the output.** Compare the record count and control total (such as the sum of Amount) to an independent source: the general ledger, a system report, or a count from the source table. This is the step that catches what the reading missed.

The three examples below apply the checklist.

<MultipleChoice id="q-55p5y2">

An auditor needs every invoice in Bear Co.'s sample Invoices table that is dated in December and has not been paid. The auditor runs:

```sql
SELECT InvoiceID, InvoiceDate, Amount
FROM Invoices
WHERE Status <> 'Paid'
```

Is the resulting data set relevant and complete, respectively?

- Relevant; complete
  > Every unpaid December invoice is there, but the result also holds invoices from November and January, so it is not the population the procedure needs.
- Relevant; incomplete
  > Nothing that belongs is missing: the five unpaid December invoices, including disputed invoice 5004, are all returned. The problem is what was added, not what was left out.
- [o] Not relevant; complete
  > With no date condition, the result includes invoices 5002 (November) and 5008 (January), which fall outside the period. All five unpaid December invoices are there.
- Not relevant; incomplete
  > `Status <> 'Paid'` keeps disputed invoices as well as open ones, and no status in the table is NULL, so no unpaid December invoice is lost.

Start from the objective: unpaid invoices dated in December, which in the sample are 5003, 5004, 5005, 5006, and 5007. The query returns all five, so the data set is complete, but it also returns 5002 and 5008, which fall outside the period, so it is not relevant to the procedure as it stands. Extra rows are not harmless: totals and samples drawn from the result would include invoices that do not belong. Adding a December date range, written in the half-open form that captures the whole last day, makes the data set both relevant and complete.

</MultipleChoice>

### Example: Revenue Journal Entries {/* #example-revenue-journal-entries */}

An auditor at **Bear Co.** needs every 2026 journal entry line posted to revenue accounts. The proposed query is:

```sql
SELECT JournalID, PostDate, AccountCode, Amount
FROM JournalEntries
WHERE AccountCode LIKE '4%'
  AND PostDate BETWEEN '2026-01-01' AND '2026-12-31'
  AND Amount > 0
```

Bear Co.'s system stores debits as positive amounts and credits as negative amounts. Revenue is recorded with credits, so `Amount > 0` keeps only the **debits** to revenue (returns, reversals, and corrections) and drops the entries that record revenue itself. The data set is badly incomplete, and that condition should be removed. Two more checks are worth making. `LIKE '4%'` is relevant only if every revenue account, and nothing but revenue accounts, begins with 4, which the chart of accounts will confirm. And if PostDate stores a time, `BETWEEN ... '2026-12-31'` misses the postings made on December 31 after midnight, which are the ones a cutoff test most needs; `PostDate < '2027-01-01'` avoids the problem. Finally, the total of the corrected result should agree with the activity in the revenue accounts in the general ledger.

<MultipleChoice id="q-rc98sk">

Bear Co.'s system stores debits as positive amounts and credits as negative amounts. Account codes have four digits, and every revenue account code, and no other code, begins with 4. An auditor wants only the journal entry lines that record revenue, that is, the credits to revenue accounts. Which `WHERE` clause returns them?

- `WHERE AccountCode LIKE '%4' AND Amount < 0`
  > `'%4'` matches codes that end in 4, such as 1104, and misses revenue codes such as 4000 and 4100. The 4 must be anchored at the start.
- [o] `WHERE AccountCode LIKE '4%' AND Amount < 0`
  > `'4%'` matches every code that begins with 4, and `Amount < 0` keeps the credits, the lines that record revenue.
- `WHERE AccountCode LIKE '4%' AND Amount > 0`
  > Positive amounts are debits. Debits to revenue are returns, reversals, and corrections, the opposite of the lines the auditor wants.
- `WHERE AccountCode LIKE '4_' AND Amount < 0`
  > `_` stands for exactly one character, so `'4_'` matches only two-character codes such as 41. Four-digit codes such as 4100 do not match.

`%` stands for any number of characters and `_` for exactly one, so `LIKE '4%'` is the pattern for codes that begin with 4. The sign condition must follow the system's convention: with credits stored as negative amounts, `Amount < 0` keeps the credits. For a complete test of the revenue accounts, the auditor would usually drop the sign condition altogether, so that returns and reversals are tested too, and reconcile the total to the activity in those accounts in the general ledger.

</MultipleChoice>

### Example: Duplicate Payments {/* #example-duplicate-payments */}

Bear Co.'s internal auditor wants to find vendor invoices paid twice. Its payments table holds six payments to the vendors listed in the string functions section:

| PaymentID | VendorID | InvoiceNumber | PaymentDate | Amount |
|---:|---:|---|---|---:|
| 9001 | 301 | H-1001 | 2026-10-05 | 8200 |
| 9002 | 302 | 552 | 2026-10-12 | 15000 |
| 9003 | 301 | H-1002 | 2026-10-19 | 3100 |
| 9004 | 302 | 552 | 2026-11-02 | 15000 |
| 9005 | 303 | SL-77 | 2026-11-09 | 2400 |
| 9006 | 301 | `h-1001 ` | 2026-11-23 | 8200 |

The proposed query groups payments by vendor, invoice number, and amount and keeps the groups paid more than once:

```sql
SELECT VendorID, InvoiceNumber, Amount, COUNT(*) AS TimesPaid
FROM Payments
GROUP BY VendorID, InvoiceNumber, Amount
HAVING COUNT(*) > 1
```

| VendorID | InvoiceNumber | Amount | TimesPaid |
|---:|---|---:|---:|
| 302 | 552 | 15000 | 2 |

The logic is sound, but the comparison is exact, so payment 9006 does not group with payment 9001. The clerk keyed the same invoice number in small letters with a trailing space, which is how duplicates usually get past the payables system's own duplicate check. Grouping on the cleaned value finds both:

```sql
SELECT VendorID, UPPER(TRIM(InvoiceNumber)) AS InvoiceKey, Amount, COUNT(*) AS TimesPaid
FROM Payments
GROUP BY VendorID, UPPER(TRIM(InvoiceNumber)), Amount
HAVING COUNT(*) > 1
```

| VendorID | InvoiceKey | Amount | TimesPaid |
|---:|---|---:|---:|
| 301 | H-1001 | 8200 | 2 |
| 302 | 552 | 15000 | 2 |

Even the improved query has limits worth stating in the workpapers: it misses a duplicate keyed as "H1001" without the dash, or paid to a second vendor record for the same supplier. A fuller test would also look for the same vendor and amount paid within a few days under any invoice number.

<MultipleChoice id="q-3b97gk">

In the duplicate payments example, an analyst adds PaymentDate to the improved query so that the result shows when each duplicate was paid:

```sql
SELECT VendorID, UPPER(TRIM(InvoiceNumber)) AS InvoiceKey, Amount, PaymentDate,
       COUNT(*) AS TimesPaid
FROM Payments
GROUP BY VendorID, UPPER(TRIM(InvoiceNumber)), Amount, PaymentDate
HAVING COUNT(*) > 1
```

What does the query return?

- [o] No rows
  > Each duplicate was paid on a different date (October 5 and November 23 for H-1001, October 12 and November 2 for 552), so grouping by date puts every payment in a group of its own, and `HAVING` drops them all.
- One row, for vendor 302's invoice 552
  > This is the result of the original query, which compared invoice numbers exactly. The cleaned key would match H-1001 too, but the date splits both pairs.
- Two rows, for invoices H-1001 and 552
  > This is the result of the improved query without PaymentDate. Adding the date to `GROUP BY` changes what counts as a duplicate.
- Four rows, one for each payment of a duplicated invoice
  > `GROUP BY` still collapses rows into groups; adding a column does not list the payments behind each group. And with the date added, no group has two rows.

Every column in `GROUP BY` becomes part of the definition of a duplicate. Adding PaymentDate redefines a duplicate as the same invoice paid twice on the same day, which almost never happens, so the test now reports nothing and looks clean. To show the dates, keep the grouping as it was and add `MIN(PaymentDate)` and `MAX(PaymentDate)` as aggregates, or join the duplicate keys back to Payments to list each payment.

</MultipleChoice>

#### Near Duplicates with a Self-Join {/* #near-duplicates-with-a-self-join */}

Grouping finds payments that agree exactly on every grouping column. To find payments that are merely alike, such as the same vendor and amount under any invoice number, a query joins the Payments table to **itself**. Each copy gets its own alias, so the query can compare one payment, p1, with another, p2:

```sql
SELECT p1.PaymentID AS FirstPayment, p2.PaymentID AS SecondPayment,
       p1.VendorID, p1.Amount
FROM Payments AS p1
INNER JOIN Payments AS p2
  ON  p1.VendorID = p2.VendorID
  AND p1.Amount = p2.Amount
  AND p1.PaymentID < p2.PaymentID
```

| FirstPayment | SecondPayment | VendorID | Amount |
|---:|---:|---:|---:|
| 9001 | 9006 | 301 | 8200 |
| 9002 | 9004 | 302 | 15000 |

The condition `p1.PaymentID < p2.PaymentID` does two jobs. It stops each payment from matching itself, which every payment would otherwise do, since it has the same vendor and amount as itself. And it lists each pair once: without it, 9002 and 9004 would appear both as (9002, 9004) and as (9004, 9002). Writing `<>` instead of `<` does the first job but not the second, so every pair appears twice.

The self-join finds payment 9006 without any string cleaning, because it ignores the invoice number altogether. The price is noise: a vendor billed the same monthly fee produces a pair every month, so auditors usually add a condition on the payment dates to keep only the pairs paid close together. Count pairs with care, too. Three payments with the same vendor and amount make three pairs, (A, B), (A, C), and (B, C), not two.

<MultipleChoice id="q-56bvbq">

Panda Industries' Payments table holds these rows:

| PaymentID | VendorID | Amount |
|---:|---:|---:|
| 501 | 40 | 1200 |
| 502 | 41 | 900 |
| 503 | 40 | 1200 |
| 504 | 40 | 1200 |
| 505 | 41 | 650 |
| 506 | 42 | 900 |

An analyst looks for possible duplicates with this query:

```sql
SELECT p1.PaymentID, p2.PaymentID
FROM Payments AS p1
INNER JOIN Payments AS p2
  ON  p1.VendorID = p2.VendorID
  AND p1.Amount = p2.Amount
  AND p1.PaymentID <> p2.PaymentID
```

How many rows does the query return?

- 2
  > This counts the extra payments to vendor 40, two beyond the first. The query returns pairs of payments, and three payments form three pairs, each listed in both orders.
- 3
  > This is the result with `<`, which lists each pair once. With `<>`, each pair appears twice, once in each order.
- [o] 6
  > Payments 501, 503, and 504 form three pairs, and `<>` lets each pair appear in both orders: 501 with 503, 503 with 501, and so on.
- 9
  > This also counts each of the three payments matched with itself. The `<>` condition rules out a payment pairing with itself.

Only vendor 40 has more than one payment of the same amount: 501, 503, and 504, each \$1,200. Payments 502 and 506 share an amount but not a vendor, and vendor 41's two payments differ in amount. The three payments form three pairs (501 and 503, 501 and 504, 503 and 504), and because `<>` is true in both directions, each pair is returned twice, for 6 rows. Changing `<>` to `<` returns each pair once, 3 rows, which is the list the analyst should review.

</MultipleChoice>

### Example: Customers Over Their Credit Limit {/* #example-customers-over-their-credit-limit */}

Bear Co.'s credit manager uses this query to list customers whose unpaid balance exceeds their credit limit:

```sql
SELECT c.CustomerName, c.CreditLimit, SUM(i.Amount) AS OpenBalance
FROM Customers AS c
INNER JOIN Invoices AS i ON c.CustomerID = i.CustomerID
WHERE i.Status IN ('Open', 'Disputed')
GROUP BY c.CustomerName, c.CreditLimit
HAVING SUM(i.Amount) > c.CreditLimit
```

| CustomerName | CreditLimit | OpenBalance |
|---|---:|---:|
| Grizzly Inc. | 60000 | 75000 |

The result is accurate as far as it goes: Grizzly Inc. owes \$75,000 against a \$60,000 limit. Treating disputed invoices as unpaid is relevant, and `HAVING` is the right place to compare a total with the limit. But the checklist finds two gaps in completeness. The inner join drops invoice 5007, a \$4,000 receivable from a customer with no master record, and therefore no credit limit at all. And a customer whose CreditLimit is NULL, like Sun Bear Sporting, could never be reported, because a total compared with NULL is never true. A complete exception report would add the orphaned invoices (a left join from Invoices) and the customers with no limit on file (`CreditLimit IS NULL`), the two groups the credit control most needs to see.

<MultipleChoice id="q-kppxyx">

To close the gaps found in the credit limit example, the credit manager rewrites the query:

```sql
SELECT i.CustomerID, c.CreditLimit, SUM(i.Amount) AS OpenBalance
FROM Invoices AS i
LEFT JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE i.Status IN ('Open', 'Disputed')
GROUP BY i.CustomerID, c.CreditLimit
HAVING SUM(i.Amount) > c.CreditLimit OR c.CreditLimit IS NULL
```

Using Bear Co.'s sample tables, which customer IDs does the result list?

- Customer 102 only
  > This is the original query's result. The left join from Invoices now keeps orphan invoice 5007, and its NULL credit limit passes the `IS NULL` test.
- [o] Customers 102 and 199
  > Grizzly Inc. (102) owes \$75,000 against a \$60,000 limit. Invoice 5007's customer, 199, has no master record, so its credit limit comes back NULL and the `IS NULL` test keeps it.
- Customers 102 and 105
  > Sun Bear Sporting (105) has a NULL limit but no invoices. A left join from Invoices keeps every invoice, not every customer, so Sun Bear never appears.
- Customers 102, 105, and 199
  > Customer 199 belongs, but Sun Bear Sporting does not: with no invoices, it has no row in a query that starts from Invoices.

Starting from Invoices with a left join keeps every open or disputed invoice, including orphan 5007, and the `IS NULL` test reports any customer with no limit available, whether the customer record or only the limit is missing. The result lists Grizzly Inc. (\$75,000 against \$60,000) and customer 199 (\$4,000 with no master record). It still cannot list Sun Bear Sporting, whose missing limit is a risk even before it is billed. Finding it takes a second query that starts from Customers, `WHERE CreditLimit IS NULL`.

</MultipleChoice>

<MultipleChoice id="q-dj83ja">

In the credit limit example, suppose Bear Co. bills Sun Bear Sporting (customer 105), whose credit limit is NULL, an open invoice of \$80,000, and the credit manager reruns the original query, with its inner join and `HAVING SUM(i.Amount) > c.CreditLimit`. Which customers does the result list?

- No customers
  > A NULL limit affects only Sun Bear's own group. Grizzly's \$75,000 is still compared with its \$60,000 limit in the normal way.
- Grizzly Inc. and customer 199
  > Invoice 5007 never reaches the `HAVING` test: the inner join drops it, because customer 199 has no row in Customers.
- Grizzly Inc. and Sun Bear Sporting
  > This treats the NULL limit as zero, or as a limit that any balance exceeds. A comparison with NULL is unknown, and `HAVING` keeps only groups whose condition is true.
- [o] Grizzly Inc. only
  > Grizzly's \$75,000 exceeds its \$60,000 limit. Sun Bear's \$80,000 is compared with a NULL limit, which makes the condition unknown, so `HAVING` drops the group.

The query compares each customer's open and disputed total with its credit limit in `HAVING`. Sun Bear Sporting's \$80,000 now joins to its customer row, but its limit is NULL, so `SUM(i.Amount) > c.CreditLimit` is unknown and the group is dropped. Polar (\$18,000 open against \$50,000), Panda (\$15,500 against \$30,000), and Kodiak Partners (\$7,000 against \$20,000) are under their limits. The customer with no approved limit and the largest balance is exactly the one the report cannot show; adding `OR c.CreditLimit IS NULL` to `HAVING` brings it in.

</MultipleChoice>

---

## Dialect Differences {/* #dialect-differences */}

Every database product speaks a slightly different version of SQL. Exam questions use standard forms, but you may see these variations, and none of them changes the logic of a query:

| Task | Common standard form | Variations |
|---|---|---|
| Return only the first rows | `FETCH FIRST 10 ROWS ONLY`, or `LIMIT 10` | `SELECT TOP 10 ...` (Microsoft SQL Server) |
| Length of a string | `LENGTH()` or `CHAR_LENGTH()` | `LEN()` (SQL Server) |
| Part of a string | `SUBSTRING()` | `SUBSTR()` (Oracle, SQLite) |
| Join strings | `CONCAT()` | A plus sign in SQL Server, or two vertical bars in Oracle and PostgreSQL |
| Not equal | `<>` | `!=` |
| Date values | `'2026-12-31'` or `DATE '2026-12-31'` | Other formats depend on the database's settings |

The first row deserves a warning. `LIMIT`, `FETCH FIRST`, and `TOP` keep only the first rows of the result, which makes them the one case where sorting affects which rows a data set holds: without `ORDER BY`, the database may return whichever rows it reads first. A query for the ten largest payments needs `ORDER BY Amount DESC` as well as the limit.

<MultipleChoice id="q-u5cba4">

An analyst wants the ten largest payments in Kodiak Corp.'s Payments table, which holds 4,800 rows, and writes:

```sql
SELECT PaymentID, VendorID, Amount
FROM Payments
LIMIT 10
```

What does the query return?

- The ten largest payments, in descending order of amount
  > Nothing in the query refers to the amount. Without `ORDER BY Amount DESC`, the database has no reason to look for the largest payments.
- The ten smallest payments, since ascending is the default
  > Ascending is the default direction of an `ORDER BY`, but this query has no `ORDER BY`, so its rows come back in no defined order.
- An error, because `LIMIT` requires an `ORDER BY` clause
  > `LIMIT` is valid on its own. The query runs; it simply does not do what the analyst intended.
- [o] Ten payments, with no guarantee which ten
  > Without `ORDER BY`, the database returns whichever ten rows it reads first, often in the order they were stored, and the choice can change from one run to the next.

A limit keeps the first rows of the result, and only `ORDER BY` decides which rows come first. Without it, the "ten largest payments" are ten arbitrary payments, and a reviewer who tests them believes the largest items were covered. The fix is `ORDER BY Amount DESC LIMIT 10` (or `SELECT TOP 10 ... ORDER BY Amount DESC` in SQL Server). Whenever a query limits its rows, read its `ORDER BY` as carefully as its `WHERE`.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| The task | Read a query and decide whether the data it returns is relevant (the right population) and complete (nothing missing) |
| Processing order | `FROM` and `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`; rows are lost in the first four |
| `AND` and `OR` | `AND` is evaluated first; check for missing parentheses |
| `BETWEEN` | Includes both endpoints; on dates that carry a time, the last day can be lost, so prefer `< next day` |
| `LIKE` | `%` matches any number of characters, `_` exactly one; relies on coding conventions |
| NULL | Comparisons with NULL are never true; use `IS NULL`; aggregates other than `COUNT(*)` ignore NULLs |
| `WHERE` vs. `HAVING` | `WHERE` filters rows before grouping; `HAVING` filters totals after grouping |
| Inner join | Drops rows with no match in the other table, silently, and repeats rows that match more than once |
| Left join | Keeps every row of the left table, unless `WHERE` tests the right table; with `IS NULL`, finds unmatched records |
| String functions | `UPPER`, `TRIM`, `SUBSTRING`, `REPLACE`, and others make messy text comparable |
| `LIMIT` and `TOP` | Keep only the first rows; without `ORDER BY`, which rows come back is not defined |
| `UPDATE` and `DELETE` | Act on every row the `WHERE` clause selects; restrict, approve, and log them |
| Constraints | `PRIMARY KEY`, `REFERENCES`, `NOT NULL`, and `CHECK` enforce integrity in the database itself |
| Reconcile | Compare the result's record count and control total to an independent source |

---

## Practice Questions {/* #practice-questions */}

Questions 1, 2, and 8 use the sample Customers and Invoices tables. Question 4 uses the Vendors table from the string functions section and the Payments table from the duplicate payments example.

1. {/* #q-rqrmv6 */} What does this query return?

   ```sql
   SELECT CustomerID, SUM(Amount) AS OpenTotal
   FROM Invoices
   WHERE Status = 'Open'
   GROUP BY CustomerID
   HAVING SUM(Amount) > 10000
   ```

2. {/* #q-hemf9e */} An auditor wants every 2026 invoice that has not been paid. The query uses `WHERE Status = 'Open' AND InvoiceDate BETWEEN '2026-01-01' AND '2026-12-31'`. Is the data set relevant and complete?

3. {/* #q-5rufww */} `SELECT COUNT(*) FROM JournalEntries` returns 1,000, and `SELECT COUNT(ApprovedBy) FROM JournalEntries` returns 940. What do the 60 missing entries represent, and how would you list them?

4. {/* #q-rssmpv */} Compare these two queries. How many rows does each return, and which one belongs in a report of total payments by vendor?

   ```sql
   SELECT v.VendorName, SUM(p.Amount) AS TotalPaid
   FROM Vendors AS v
   LEFT JOIN Payments AS p ON v.VendorID = p.VendorID
   GROUP BY v.VendorName
   ```

   The second query is identical except that it uses `INNER JOIN`.

5. {/* #q-8fkuft */} Which vendor names match `VendorName LIKE '_e%'`?

6. {/* #q-6hha4y */} To find terminated employees who were still paid, an analyst writes:

   ```sql
   SELECT p.CheckNumber, p.EmployeeID, p.Amount
   FROM Payroll AS p
   INNER JOIN Employees AS e ON p.EmployeeID = e.EmployeeID
   WHERE e.TerminationDate < p.PayDate
   ```

   What kind of improper payment can this query never find, and how would you find it?

7. {/* #q-avxq44 */} A developer at **Panda Industries** runs `DELETE FROM Invoices WHERE Status = 'Paid'` directly in the production database to "clean up old records." What control weaknesses does this reveal?

8. {/* #q-qvq9fy */} What does this query return, and what did its author probably intend?

   ```sql
   SELECT CustomerName, State, CreditLimit
   FROM Customers
   WHERE State = 'IL' OR State = 'NY' AND CreditLimit > 40000
   ```

:::tip[Answers]

1. Customer 101 with \$18,000 and customer 102 with \$75,000. `WHERE` keeps the six open invoices; grouping gives 101: \$18,000, 102: \$75,000, 103: \$6,000, 104: \$7,000, and 199: \$4,000; `HAVING` keeps the two totals over \$10,000.

2. **Not complete.** A disputed invoice has not been paid, but `Status = 'Open'` excludes it, so invoice 5004 (\$9,500) is missing. Use `Status IN ('Open', 'Disputed')`, or `Status <> 'Paid'` if no status is ever blank. If InvoiceDate stores a time, also replace the `BETWEEN` with `InvoiceDate < '2027-01-01'` so that December 31 is captured in full.

3. They are entries with no approver recorded: `COUNT(ApprovedBy)` skips NULLs, while `COUNT(*)` counts every row. List them with `SELECT * FROM JournalEntries WHERE ApprovedBy IS NULL`, then find out whether they were posted without approval or the approval was not captured.

4. The left join returns **4 rows**: Den Builders \$30,000, Honey Supply LLC \$19,500, Salmon Logistics \$2,400, and Cub Consulting with NULL, because it has no payments. The inner join returns **3 rows** and leaves Cub Consulting out. For a report of payments by vendor, either is accurate, but only the left join shows the whole vendor master file, which matters if the report is also used to spot inactive vendors that should be removed.

5. **Den Builders** only. `_` matches exactly one character (the D) and the next character must be e. The second letters of the other names are o, a, and u.

6. It can never find a payment to someone who is **not in the Employees table at all**, such as a fictitious "ghost" employee or a person deleted from the master file, because the inner join drops payroll rows with no matching employee. Find them with a left join from Payroll and `WHERE e.EmployeeID IS NULL`. Note also that if TerminationDate is NULL for current employees, they are correctly excluded, but so is anyone whose termination was never recorded.

7. The developer has **update and delete rights in production**, which breaks segregation of duties between development and operations. The change bypassed **change management** (no request, approval, or testing), and deleting paid invoices destroys records the company must keep under its **data retention** policy and the audit trail behind its revenue and receivables. Rights should be limited with `REVOKE`, data changes should run through approved procedures, and database logs should be reviewed.

8. Because `AND` is evaluated first, the condition means `State = 'IL' OR (State = 'NY' AND CreditLimit > 40000)`, so it returns Polar Inc. (IL, \$50,000), Grizzly Inc. (NY, \$60,000), and **Kodiak Partners** (IL, \$20,000). The author probably wanted Illinois or New York customers with limits over \$40,000, which is `WHERE State IN ('IL', 'NY') AND CreditLimit > 40000` and returns only Polar Inc. and Grizzly Inc.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-g7arfn">

Using Bear Co.'s sample Invoices table, what is the first row of this query's result?

```sql
SELECT CustomerID, SUM(Amount) AS Total
FROM Invoices
GROUP BY CustomerID
ORDER BY Total DESC
```

- [o] Customer 102, with \$75,000
  > `ORDER BY` runs after `SELECT` has computed and named the totals, so it can sort on the alias. Grizzly Inc.'s \$75,000 is the largest.
- Customer 199, with \$4,000
  > This is the smallest total, which would come first in an ascending sort. `DESC` puts the largest first.
- Customer 101, with \$30,000
  > This is the lowest customer number, the order the rows might come back in without a sort. `ORDER BY Total DESC` sorts on the totals, not the IDs.
- An error, because the alias `Total` does not exist yet
  > An alias cannot be used in `WHERE`, which runs before `SELECT`. `ORDER BY` runs last, after the alias exists.

Processing order explains the result. `GROUP BY` forms one group per customer, `SELECT` computes and names each total, and `ORDER BY`, the last step, sorts on that name: 102 (\$75,000), 101 (\$30,000), 103 (\$15,500), 104 (\$7,000), and 199 (\$4,000). The same alias in a `WHERE` clause would fail, because `WHERE` runs before the totals exist; a filter on the total belongs in `HAVING`, written with the aggregate itself.

</MultipleChoice>

<MultipleChoice id="q-aqcff5">

Using Bear Co.'s sample Customers table, what does this query return for Customers and Limits, respectively?

```sql
SELECT COUNT(*) AS Customers, SUM(CreditLimit) AS Limits
FROM Customers
WHERE CustomerName NOT LIKE '%Inc.'
```

- 2; \$50,000
  > The total is right, but `COUNT(*)` counts rows, including Sun Bear Sporting's, whose credit limit is NULL. Only `COUNT(CreditLimit)` would skip it.
- 2; \$110,000
  > These are Polar Inc. and Grizzly Inc., the names that end in "Inc.", which is the result of `LIKE` without `NOT`.
- 3; NULL
  > The count is right, but `SUM` ignores NULLs, so Sun Bear Sporting's missing limit does not make the total NULL.
- [o] 3; \$50,000
  > `NOT LIKE '%Inc.'` keeps Panda Industries, Kodiak Partners, and Sun Bear Sporting. `COUNT(*)` counts all three rows, and `SUM` adds \$30,000 + \$20,000, skipping the NULL.

`'%Inc.'` matches names that end in "Inc.", Polar Inc. and Grizzly Inc., so `NOT LIKE` keeps the other three customers. `COUNT(*)` counts rows whatever their values, giving 3, while `SUM(CreditLimit)` adds only the values present: \$30,000 + \$20,000 = \$50,000. The pairing hides something a reviewer should notice: one of the three customers counted has no limit at all, which `COUNT(CreditLimit)`, returning 2, would reveal.

</MultipleChoice>

<MultipleChoice id="q-h6wmws">

Kodiak Corp.'s Orders table holds six orders with these statuses: Paid, Open, NULL, Disputed, Open, and NULL. How many rows does `SELECT DISTINCT Status FROM Orders` return, and what does `SELECT COUNT(DISTINCT Status) FROM Orders` return, respectively?

- 3; 3
  > The count is right, but `DISTINCT` in a `SELECT` list keeps NULL as a value of its own, listed once, so the list has four rows.
- 3; 4
  > This reverses the two rules. The list of distinct values includes NULL once, while `COUNT` skips NULLs even when it counts distinct values.
- [o] 4; 3
  > `SELECT DISTINCT` lists Paid, Open, Disputed, and NULL. `COUNT(DISTINCT Status)`, like every aggregate other than `COUNT(*)`, ignores NULLs, so it counts the three statuses that are present.
- 4; 4
  > The list is right, but `COUNT(DISTINCT Status)` ignores NULLs. It counts only values that are present.

`DISTINCT` removes repeated output rows and treats all NULLs as one value, so the list has four rows: Paid, Open, Disputed, and a NULL. `COUNT(DISTINCT Status)` counts the different values that are present and skips NULLs, so it returns 3. The difference of one is the signal that some orders have no status at all. `COUNT(*)` would return 6 and `COUNT(Status)` 4, a gap of two orders with no status.

</MultipleChoice>

<MultipleChoice id="q-euzeyc">

Which of these queries against Bear Co.'s sample Invoices table fails with an error?

- [o] `SELECT CustomerID, Status, SUM(Amount) FROM Invoices GROUP BY CustomerID`
  > Status is neither in the `GROUP BY` nor inside an aggregate. Customer 101 has a paid and an open invoice, so its one result row has no single status to show.
- `SELECT Status, COUNT(*) FROM Invoices GROUP BY Status`
  > Status is the grouping column and `COUNT(*)` is an aggregate, so each output column has one value per group: Paid 1, Open 6, and Disputed 1.
- `SELECT COUNT(*), SUM(Amount) FROM Invoices WHERE Amount > 10000`
  > A query may use aggregates with no `GROUP BY`; the whole filtered table is then one group, and the result is one row: 4 invoices totaling \$105,000.
- `SELECT CustomerID, SUM(Amount) FROM Invoices WHERE Status = 'Open' GROUP BY CustomerID`
  > CustomerID is grouped and Amount is summed, so the query is valid. The `WHERE` clause filters rows before grouping, as it may.

Every column in a grouped query's `SELECT` list must either appear in the `GROUP BY` or sit inside an aggregate function, because the result has one row per group and each column must have one value for that row. Grouping by CustomerID gives customer 101 one row, but its invoices carry two statuses, Paid and Open, so the database cannot choose and rejects the query. Adding Status to the `GROUP BY` would make it valid, with one row for each combination of customer and status.

</MultipleChoice>

<MultipleChoice id="q-j4vvj6">

Using Bear Co.'s sample Customers table, what does this query return?

```sql
SELECT CASE WHEN CreditLimit >= 40000 THEN 'High'
            WHEN CreditLimit < 40000 THEN 'Low'
            ELSE 'None'
       END AS LimitBand,
       COUNT(*) AS Customers
FROM Customers
GROUP BY CASE WHEN CreditLimit >= 40000 THEN 'High'
              WHEN CreditLimit < 40000 THEN 'Low'
              ELSE 'None'
         END
```

- High 2 and Low 3
  > This treats Sun Bear Sporting's NULL limit as zero, which is less than \$40,000. A comparison with NULL is unknown, so the Low test is not true for it.
- [o] High 2, Low 2, and None 1
  > For Sun Bear Sporting, both comparisons with its NULL limit are unknown, not true, so `CASE` falls through to the `ELSE`.
- High 2 and Low 2
  > This drops Sun Bear Sporting, as `WHERE` drops a row whose condition is unknown. `CASE` keeps every row and gives this one its `ELSE` value.
- High 2, Low 2, and NULL 1
  > This is what the query would show without an `ELSE`. Here the `ELSE` gives the row the label None.

`CASE` tests each customer's limit in order. Polar Inc. (\$50,000) and Grizzly Inc. (\$60,000) are High; Panda Industries (\$30,000) and Kodiak Partners (\$20,000) are Low. Sun Bear Sporting's NULL makes both comparisons unknown, and `CASE` treats unknown as not true, so the row reaches the `ELSE` and is labeled None. The two tests look as if they cover every possible limit, yet a third band appears. The bands total 5 customers, which reconciles to the table.

</MultipleChoice>

<MultipleChoice id="q-gvmyjf">

Polar Inc. checks that every shipment was billed and every bill was shipped:

**Shipments**

| ShipmentID | OrderRef |
|---:|---|
| 41 | O-1 |
| 42 | O-2 |
| 43 | O-3 |
| 44 | O-4 |

**Billings**

| OrderRef | Amount |
|---|---:|
| O-1 | 1000 |
| O-2 | 2500 |
| O-5 | 700 |

```sql
SELECT COUNT(*) AS RowsReturned, SUM(b.Amount) AS Billed
FROM Shipments AS s
FULL OUTER JOIN Billings AS b ON s.OrderRef = b.OrderRef
```

What does the query return for RowsReturned and Billed, respectively?

- 2; \$3,500
  > This is an inner join's result: only the two orders that were both shipped and billed. A full outer join also keeps the unmatched rows from each table.
- 3; \$4,200
  > This is a right join's result, every billing with its shipment where there is one. It drops the two shipments that were never billed.
- 4; \$3,500
  > This is a left join's result, every shipment with its billing where there is one. It drops the bill for O-5, which has no shipment.
- [o] 5; \$4,200
  > Two matched orders, two shipments with no billing, and one billing with no shipment make five rows. `SUM` adds the three billed amounts and skips the NULLs on the unbilled shipments.

The full outer join keeps every row from both tables: O-1 and O-2 matched, shipments 43 and 44 with NULL billing columns, and the O-5 billing with NULL shipment columns, 5 rows in all. `SUM(b.Amount)` adds \$1,000 + \$2,500 + \$700 = \$4,200 and ignores the NULLs. Each unmatched row is an exception: orders O-3 and O-4 may be revenue never billed, and O-5 may be a bill for goods never shipped. Adding `WHERE s.OrderRef IS NULL OR b.OrderRef IS NULL` would list just those three.

</MultipleChoice>

<MultipleChoice id="q-rfsgfz">

Grizzly Inc.'s ApprovedVendors table lists vendors 301 and 302, and one row was saved with a NULL VendorID. Its Payments table holds six payments, to vendors 301, 302, 301, 302, 303, and 301. An auditor runs:

```sql
SELECT COUNT(*) AS Payments
FROM Payments
WHERE VendorID IN (SELECT VendorID FROM ApprovedVendors)
```

What number does the query return?

- 0
  > A NULL in the list empties the result of `NOT IN`, not of `IN`. For `IN`, one true comparison is enough, and the NULL cannot turn a match into a non-match.
- 1
  > This counts the payment to vendor 303, the result the auditor would get from `NOT IN` if the list had no NULL. `IN` keeps the payments whose vendor is on the list.
- [o] 5
  > Each payment to vendor 301 or 302 equals a value in the list, so `IN` is true for it. The payment to vendor 303 matches nothing, and its comparison with the NULL is unknown, so it is not counted.
- 6
  > This counts every payment, as if the NULL in the list matched any vendor. A comparison with NULL is unknown, never true, so the payment to vendor 303 is not counted.

`IN` is true when the value equals at least one item in the list. The five payments to vendors 301 and 302 find their match, and the NULL in the list does not matter for them. For the payment to vendor 303, the comparisons with 301 and 302 are false and the comparison with NULL is unknown, so `IN` is unknown and the row is dropped. The NULL trap is one-sided: it empties a `NOT IN` result, which would return nothing here, but leaves an `IN` result intact.

</MultipleChoice>

<MultipleChoice id="q-pvzuhv">

Using the Vendors and Employees tables from the string functions section, an auditor lists the vendors whose address matches no employee:

```sql
SELECT v.VendorName
FROM Vendors AS v
LEFT JOIN Employees AS e
  ON UPPER(TRIM(v.Address)) = UPPER(TRIM(e.Address))
WHERE e.EmployeeID IS NULL
```

How many vendors does the query return?

- 0
  > This is what an inner join with the same `WHERE` would return, since an inner join keeps only matched rows. A left join keeps every vendor and fills in NULLs where no employee matches.
- [o] 2
  > Den Builders and Cub Consulting match Morgan Lee and Riley Diaz once the addresses are cleaned, so only Honey Supply LLC and Salmon Logistics have NULL employee columns.
- 3
  > This leaves Den Builders unmatched, as if its trailing space still mattered. `TRIM` removes spaces at both ends, so its address matches Morgan Lee's.
- 4
  > This is the result with no cleaning, when the exact comparison matches no one. `UPPER` and `TRIM` make Den Builders and Cub Consulting match.

The left join keeps all four vendors. After `UPPER` and `TRIM`, Den Builders' address matches Morgan Lee's and Cub Consulting's matches Riley Diaz's, so those two vendors carry employee data, and the other two carry NULLs. `WHERE e.EmployeeID IS NULL` keeps the unmatched rows: Honey Supply LLC and Salmon Logistics. These are the vendors the address test clears; the two it leaves out are the matches that need follow-up.

</MultipleChoice>

<MultipleChoice id="q-budnyr">

In the duplicate payments example, an analyst builds a matching key for each payment:

```sql
SELECT PaymentID, CONCAT(VendorID, '-', UPPER(TRIM(InvoiceNumber))) AS PaymentKey
FROM Payments
```

What key does the query produce for payment 9006, vendor 301's payment of invoice number `h-1001 ` (with a trailing space)?

- `'301H-1001'`
  > This leaves out the dash that the query adds between the two parts. `CONCAT` joins all three arguments, including the `'-'` in the middle.
- `'301-H1001'`
  > This removes the dash inside the invoice number as well. `UPPER` and `TRIM` change only capitals and outer spaces; removing that dash would take `REPLACE`.
- [o] `'301-H-1001'`
  > `TRIM` removes the trailing space, `UPPER` capitalizes the h, and `CONCAT` joins the vendor ID, a dash, and the cleaned invoice number.
- `'301-h-1001 '`
  > This is the key with no cleaning. The functions inside `CONCAT` run first, so the small h and the trailing space are gone before the parts are joined.

Functions are applied from the inside out. `TRIM('h-1001 ')` gives `'h-1001'`, `UPPER` gives `'H-1001'`, and `CONCAT(301, '-', 'H-1001')` gives `'301-H-1001'`, the same key as payment 9001's, so a `GROUP BY` on the key puts the two payments together. Because the key includes the vendor, it also keeps the same invoice number from two different vendors apart, which a key on the invoice number alone would merge.

</MultipleChoice>

<MultipleChoice id="q-2meh25">

Bear Co.'s credit manager runs this statement against the sample Customers table to bring every low limit up to a new floor:

```sql
UPDATE Customers SET CreditLimit = 40000 WHERE CreditLimit < 30000;
```

What does `SELECT SUM(CreditLimit) FROM Customers` return afterward?

- [o] \$180,000
  > Only Kodiak Partners' \$20,000 limit is below \$30,000, so it rises to \$40,000. Sun Bear Sporting's NULL makes the condition unknown, so its row is not changed.
- \$190,000
  > This also raises Panda Industries' limit, as if `<` included \$30,000. Panda's limit equals \$30,000, so it is not less than \$30,000.
- \$200,000
  > This sets all five customers to \$40,000, as if the statement had no `WHERE` clause. Only the rows the `WHERE` clause selects are changed.
- \$220,000
  > This also sets Sun Bear Sporting's limit, treating its NULL as below \$30,000. A comparison with NULL is unknown, so `UPDATE` skips the row.

`UPDATE` changes only the rows for which its `WHERE` condition is true. Kodiak Partners (\$20,000) qualifies; Panda Industries (\$30,000) does not, because \$30,000 is not less than \$30,000; and Sun Bear Sporting's NULL makes the condition unknown. Kodiak's limit rises by \$20,000, and the total from \$160,000 to \$180,000. The customer with no limit at all, the greatest credit risk, is the one the cleanup missed, which a follow-up query `WHERE CreditLimit IS NULL` would reveal.

</MultipleChoice>

<MultipleChoice id="q-qt7ssk">

Bear Co. rebuilds its Invoices table with the `CREATE TABLE` statement shown in this chapter, which declares InvoiceID the primary key, makes CustomerID a foreign key to Customers, requires an amount greater than zero, and allows only the statuses Open, Paid, and Disputed. It loads the seven sample invoices that pass these rules, then tries to add four more, each with a date. Which new invoice does the database accept?

- Invoice 5008 for Kodiak Partners, \$3,000, Disputed
  > Invoice 5008 already exists (Panda's January invoice), and the primary key requires each InvoiceID to be unique, so the row is refused under entity integrity.
- Invoice 5009 for customer 199, \$4,000, Open
  > Customer 199 has no row in Customers, so the `REFERENCES` constraint refuses the row. That is how referential integrity would have kept invoice 5007 out.
- Invoice 5011 for Polar Inc., \$1,500, Void
  > The `CHECK` on Status allows only Open, Paid, and Disputed, so a status of Void is refused under domain integrity.
- [o] Invoice 5010 for Sun Bear Sporting, \$2,500, Open
  > Customer 105 exists, the amount is positive, and Open is an allowed status. Sun Bear's missing credit limit breaks no constraint on the Invoices table.

The constraints enforce the three integrity rules in the database itself. `PRIMARY KEY` refuses a second invoice 5008 (entity integrity), `REFERENCES Customers` refuses an invoice for a customer who does not exist (referential integrity), and the `CHECK` constraints refuse a zero or negative amount and any status outside the list (domain integrity). The Sun Bear Sporting invoice passes all of them. Whether Bear should bill a customer with no approved credit limit is a credit control question, which a constraint on the Invoices table does not answer.

</MultipleChoice>

<MultipleChoice id="q-vsvpjm">

Bear Co.'s internal auditors need to run the queries in this chapter against the Invoices table but must not be able to change any invoice. Which statement gives them that access?

- `GRANT UPDATE ON Invoices TO internal_audit`
  > `UPDATE` is the right to change existing rows, the one right the auditors must not have, and on its own it does not let them read the table.
- `GRANT ALL ON Invoices TO internal_audit`
  > `ALL` includes reading but also inserting, changing, and deleting rows, far more than the auditors' work needs.
- [o] `GRANT SELECT ON Invoices TO internal_audit`
  > `SELECT` is the right to read. The auditors can query every invoice, and with no other right granted they cannot add, change, or delete one.
- `REVOKE SELECT ON Invoices FROM internal_audit`
  > `REVOKE` removes a right. Taking away `SELECT` would stop the auditors from reading the invoices at all.

`GRANT` and `REVOKE` are data control commands, and each names a right on a table. Granting only `SELECT` gives the internal auditors read access, the least privilege their work requires, and keeps them from changing the records they audit. Rights to change data (`INSERT`, `UPDATE`, and `DELETE`) belong to the people and programs that process transactions, under the restrictions, approvals, and logging described above.

</MultipleChoice>

<MultipleChoice id="q-87y5nb">

An auditor needs every invoice in Bear Co.'s sample tables billed to a customer in Illinois, whatever its status, and runs:

```sql
SELECT i.InvoiceID, i.Amount
FROM Invoices AS i
INNER JOIN Customers AS c ON i.CustomerID = c.CustomerID
WHERE c.State = 'IL' AND i.Status = 'Open'
```

Is the resulting data set relevant and complete, respectively?

- Relevant; complete
  > Every row returned is an Illinois invoice, but paid invoice 5001, billed to Polar Inc., is missing, so the data set is not complete.
- [o] Relevant; incomplete
  > Invoices 5003 and 5006 both belong in the population, so nothing extra was added, but the status test drops paid invoice 5001, which the procedure needs.
- Not relevant; complete
  > The join to Customers is what identifies the Illinois invoices, so it does not make the result irrelevant. The problem is a missing invoice, not an extra one.
- Not relevant; incomplete
  > The result holds no invoice from outside Illinois, so it is relevant. It is incomplete only because of the status test.

Start from the objective: every Illinois invoice, of any status. Polar Inc. and Kodiak Partners are the Illinois customers, and their invoices are 5001 (\$12,000, Paid), 5003 (\$18,000, Open), and 5006 (\$7,000, Open). The query returns 5003 and 5006, both in scope, so the data set is relevant, but `i.Status = 'Open'` drops 5001, so it is incomplete. Removing the status condition fixes it. The inner join does no harm here: the only unmatched invoice, 5007, has no customer record and so nothing to place it in Illinois.

</MultipleChoice>

<MultipleChoice id="q-3348r8">

An analyst converts a query written for one database so that it will run on another. Which change alters the rows the query returns, not just its dialect?

- [o] Writing `'P_'` for `'P%'` in `LIKE`
  > The wildcards mean different things: `%` matches any number of characters and `_` exactly one, so `'P_'` keeps only two-character values beginning with P.
- Writing `!=` for `<>`
  > `!=` is another way to write not equal in many databases. The comparison, and the rows it keeps, are the same.
- Writing `TOP 10` for `LIMIT 10`
  > `TOP` is SQL Server's way of keeping the first rows. With the same `ORDER BY`, both keep the same ten rows; only where the words go differs.
- Writing `SUBSTR()` for `SUBSTRING()`
  > `SUBSTR()` is the name Oracle and SQLite use for the same function, taking the same start position and number of characters.

Dialects differ mostly in names and symbols: `!=` for `<>`, `TOP` for `LIMIT`, `SUBSTR()` for `SUBSTRING()`. None of these changes a query's logic. The `LIKE` wildcards are standard, and `%` and `_` are not interchangeable: `CustomerName LIKE 'P%'` returns Polar Inc. and Panda Industries, while `LIKE 'P_'` returns no customer in the sample, because every name is longer than two characters.

</MultipleChoice>
