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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

1. What does this query return?

   ```sql
   SELECT CustomerID, SUM(Amount) AS OpenTotal
   FROM Invoices
   WHERE Status = 'Open'
   GROUP BY CustomerID
   HAVING SUM(Amount) > 10000
   ```

2. An auditor wants every 2026 invoice that has not been paid. The query uses `WHERE Status = 'Open' AND InvoiceDate BETWEEN '2026-01-01' AND '2026-12-31'`. Is the data set relevant and complete?

3. `SELECT COUNT(*) FROM JournalEntries` returns 1,000, and `SELECT COUNT(ApprovedBy) FROM JournalEntries` returns 940. What do the 60 missing entries represent, and how would you list them?

4. Compare these two queries. How many rows does each return, and which one belongs in a report of total payments by vendor?

   ```sql
   SELECT v.VendorName, SUM(p.Amount) AS TotalPaid
   FROM Vendors AS v
   LEFT JOIN Payments AS p ON v.VendorID = p.VendorID
   GROUP BY v.VendorName
   ```

   The second query is identical except that it uses `INNER JOIN`.

5. Which vendor names match `VendorName LIKE '_e%'`?

6. To find terminated employees who were still paid, an analyst writes:

   ```sql
   SELECT p.CheckNumber, p.EmployeeID, p.Amount
   FROM Payroll AS p
   INNER JOIN Employees AS e ON p.EmployeeID = e.EmployeeID
   WHERE e.TerminationDate < p.PayDate
   ```

   What kind of improper payment can this query never find, and how would you find it?

7. A developer at **Panda Industries** runs `DELETE FROM Invoices WHERE Status = 'Paid'` directly in the production database to "clean up old records." What control weaknesses does this reveal?

8. What does this query return, and what did its author probably intend?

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
