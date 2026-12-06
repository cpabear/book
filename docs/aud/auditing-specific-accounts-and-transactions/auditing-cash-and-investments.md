---
uid: aud-auditing-cash-and-investments
---

# Auditing Cash and Investments

Cash is the most liquid asset an entity owns, which makes it the easiest to steal and one of the easiest balances to manipulate around year-end. Investments raise a different problem: the balance may be easy to confirm, but its fair value can rest on models and judgment. This chapter covers the core cash procedures (confirmation and the bank reconciliation), two cash fraud schemes the exam likes (lapping and kiting), and then the audit of investments in securities, with emphasis on the audit considerations for measuring and disclosing fair value.

---

## Confirming Cash {/* #confirming-cash */}

The auditor confirms cash balances directly with the financial institutions that hold them. For bank deposits and loans, the AICPA's **Standard Form to Confirm Account Balance Information with Financial Institutions** asks the bank to report each deposit balance and each direct loan, with its interest rate, due date, and collateral. Many confirmations are now sent and returned electronically through an intermediary service, which the auditor must evaluate for reliability (see [External Confirmations](../audit-evidence-and-procedures/external-confirmations.md)).

The auditor sends requests to **every bank the client did business with during the year**, including banks where the client closed an account. An account closed in March may have been reopened, and a bank relationship may include a loan the client has not recorded. The standard form does not ask the bank to search its records comprehensively, so the auditor confirms lines of credit, compensating balance arrangements, and guarantees separately, usually with letters addressed to the bank officer responsible for the relationship.

For issuers, PCAOB AS 2310 (effective for fiscal years ending on or after June 15, 2025) **requires** the auditor to confirm cash and cash equivalents held by third parties, or to obtain the same evidence by directly accessing information held by a knowledgeable external source, such as the bank's records. For nonissuers, current AICPA standards (AU-C 505) leave the decision to confirm cash to the auditor's judgment, although confirming bank balances is standard practice. SAS 150 adds an explicit cash confirmation requirement for nonissuers, but it is effective for periods ending on or after December 15, 2028, and is not testable until 2029.

<MultipleChoice>

Kodiak Corp. used four banks during Year 1. It closed its account at North Bank in April, Year 1. At December 31, Year 1, Kodiak had a material balance at South Bank, a material balance and a term loan at East Bank, and an immaterial balance at West Bank. To which banks should Kodiak's auditor send confirmation requests?

- East Bank only
  > This confirms only the bank with a recorded loan. The standard form also asks each bank to report deposit balances, and the auditor confirms with every bank the client used, not just its lenders.
- East Bank and South Bank
  > This limits the requests to material balances. An immaterial balance at West Bank does not rule out an unrecorded loan or other arrangement there, and this choice also skips the closed account at North Bank.
- East Bank, South Bank, and West Bank
  > This leaves out North Bank because the account was closed. An account closed in April may have been reopened, and the bank may hold a loan Kodiak has not recorded.
- [o] All four banks
  > The auditor sends requests to every bank the client did business with during the year, including a bank where the client closed its account.

The auditor confirms cash with every bank the client did business with during the year, whatever the size of the year-end balance and even where the client closed its account during the year. A reply can reveal a balance or a loan the client did not record, which requests sent only to banks with known material balances would miss. Kodiak used all four banks during Year 1, so all four receive requests.

</MultipleChoice>

---

## Testing the Bank Reconciliation {/* #testing-the-bank-reconciliation */}

The client's year-end bank reconciliation connects the balance the bank reports to the balance in the general ledger. The auditor tests it by:

1. Agreeing the **balance per bank** to the bank confirmation and the **balance per books** to the general ledger.
2. Recalculating the reconciliation.
3. Tracing **outstanding checks** to checks that cleared the bank after year-end, and investigating any that are unusually large or long outstanding.
4. Tracing **deposits in transit** to deposits the bank recorded shortly after year-end. A deposit that takes a week to appear deserves a question.
5. Examining support for any other reconciling items.

The key evidence for steps 3 and 4 is a **cutoff bank statement**: a statement covering a short period after year-end (often 7 to 10 days) that the bank sends **directly to the auditor**. Because it never passes through the client's hands, the client cannot alter it to hide a problem.

The cutoff bank statement also supports a test in the other direction. The auditor compares the checks dated on or before year-end that cleared on the cutoff statement with the list of outstanding checks. A check that cleared but is missing from the list means outstanding checks were understated, which inflates the adjusted bank balance. Leaving checks off the list is a classic way for an employee who prepares the reconciliation to hide a cash shortage, and tracing only the checks on the list will never find it.

**Example.** Kodiak Partners' December 31 bank reconciliation shows a balance per bank of \$425,000, outstanding checks of \$42,000, and a deposit in transit of \$15,000. The auditor agrees \$425,000 to the bank confirmation and recalculates: \$425,000 - \$42,000 + \$15,000 = \$398,000, which agrees with the general ledger. Using the cutoff bank statement through January 10, the auditor confirms that the outstanding checks cleared and that the bank recorded the \$15,000 deposit on January 2.

<MultipleChoice>

Bear Co.'s cashier receives cash, records cash receipts, and prepares the monthly bank reconciliation. The auditor suspects that the cashier has taken cash and concealed the shortage by leaving some checks off the list of outstanding checks on the December 31, Year 1, reconciliation. The auditor has obtained a cutoff bank statement directly from the bank. Which procedure would most likely detect the concealment?

- Tracing each check on the outstanding check list to the cutoff bank statement
  > This starts from the listed checks and confirms that they were real and cleared. A check left off the list is never selected, so this direction cannot find it.
- Agreeing the balance per bank on the reconciliation to the bank confirmation
  > The balance per bank is correct; the concealment is in a reconciling item. Agreeing the bank balance does not reveal checks missing from the outstanding list.
- Tracing the deposits in transit to deposits on the cutoff bank statement
  > This tests whether the listed deposits were real and timely. The suspected scheme understates outstanding checks rather than inventing deposits.
- [o] Comparing checks dated by year-end that cleared in January with the list
  > Checks dated on or before December 31 that cleared in early January were outstanding at year-end. Any such check missing from the list reveals understated outstanding checks.

Understating outstanding checks raises the adjusted bank balance so that it agrees with a book balance that includes cash the cashier has taken. To detect it, the auditor starts from evidence outside the reconciliation, the checks dated on or before year-end that cleared on the cutoff bank statement, and compares them with the list of outstanding checks. The cutoff statement comes directly from the bank, so the cashier cannot alter it. Tracing the listed checks tests the other direction and would not find the omitted ones.

</MultipleChoice>

---

## Cash Fraud Schemes {/* #cash-fraud-schemes */}

### Lapping {/* #lapping */}

**Lapping** hides the theft of customer payments by applying later payments to the accounts of earlier customers. An employee at Panda Industries pockets a \$1,000 check from Customer A. When Customer B pays \$1,200, the employee credits \$1,000 of it to Customer A's account. When Customer C pays, part of that payment goes to Customer B, and so on. The shortage never disappears; it just moves from account to account, usually growing over time.

Lapping requires an employee who handles cash receipts and can also post to customer accounts, so the best prevention is segregating those duties. To detect it, the auditor compares the names, dates, and amounts on the **detailed deposit slips** (or the remittance list prepared when mail is opened) with the postings to individual customer accounts. Lapping shows up as payments posted to the wrong customers or posted days after the cash arrived. **Confirming receivables** can also expose it, because customers whose payments were diverted report balances lower than the client's records show.

<MultipleChoice>

At Panda Industries, the same employee opens the mail, prepares the daily deposit, and posts customer payments to the accounts receivable subsidiary ledger. The auditor is concerned that the employee may be stealing customer payments and covering the shortage with later payments from other customers. Which procedure would most likely detect this scheme?

- Preparing a schedule of transfers between Panda's bank accounts around year-end
  > A bank transfer schedule is the tool for kiting, which exploits the float between banks. It says nothing about which customer accounts were credited for which payments.
- [o] Comparing the details on deposit slips with the postings to customer accounts
  > Lapping shows up as payments posted to the wrong customers or days after the cash arrived. Matching names, dates, and amounts on the deposit detail to the customer postings exposes it.
- Tracing deposits in transit on the reconciliation to the cutoff bank statement
  > This tests whether year-end deposits were real and recorded in the right period. Lapped payments are deposited; the problem is the account they are posted to.
- Counting petty cash on a surprise basis on the last day of the year
  > A surprise count tests the petty cash fund. The scheme involves customer remittances and receivables postings, not petty cash.

The scheme described is lapping: stealing one customer's payment and applying later payments to that customer's account. Lapping requires one person to handle receipts and post to customer accounts, so segregating those duties prevents it. To detect it, the auditor compares the detail of deposit slips (or the remittance list) with the postings to individual customer accounts, looking for payments credited to the wrong customer or posted later than they were received. Confirming receivables can also reveal it.

</MultipleChoice>

<MultipleChoice>

At Grizzly Inc., one clerk opens the mail, lists the customer checks received, prepares the daily bank deposit, and posts customer payments to the accounts receivable subsidiary ledger. A supervisor in another department approves all credit memos. Which change would most effectively prevent the clerk from lapping customer payments?

- [o] Having another employee post payments to customer accounts
  > Lapping requires one person who both handles receipts and posts to customer accounts. Without posting access, the clerk cannot credit an earlier customer's account with a later customer's payment to cover a theft.
- Requiring the clerk to deposit each day's receipts intact
  > The clerk both lists the checks and prepares the deposit, so no one else would know if a check were withheld, and the clerk still controls the postings that hide the shortage.
- Having the clerk also prepare the monthly bank reconciliation
  > This adds another incompatible duty instead of removing one. Lapped payments are deposited, so the reconciliation would not reveal the misapplied postings anyway.
- Requiring the clerk to take a two-week vacation each year
  > A required vacation can help detect lapping, because the scheme needs daily upkeep and may come to light while someone else does the work. It exposes the scheme after the fact rather than preventing it.

Lapping requires an employee who handles cash receipts and can also post to customer accounts, so the best prevention is to segregate those duties: the person who opens the mail and prepares the deposit should not post to the subsidiary ledger. Required vacations and confirmations of receivables are detective measures that can expose lapping once it has started. Independent approval of credit memos addresses a different scheme, hiding a theft by writing off a customer's balance.

</MultipleChoice>

### Kiting {/* #kiting */}

**Kiting** exploits the float, the days between depositing a check in one bank and that check clearing the bank it was drawn on. Near year-end, an employee at Bear Co. writes a check on Bank A and deposits it in Bank B. If the deposit is recorded before year-end but the disbursement is recorded after year-end, the same cash appears in both accounts on the balance sheet, overstating cash. Kiting can also conceal a shortage in one account.

The auditor's main tool is a **bank transfer schedule**, which lists every transfer between the client's accounts in the days around year-end, with the dates each side was recorded in the books and cleared each bank.

| Transfer | Disbursement recorded in books | Cleared Bank A | Receipt recorded in books | Cleared Bank B | Problem? |
|---|---|---|---|---|---|
| #1 | 12/30 | 1/3 | 12/30 | 1/2 | No, both sides recorded in December |
| #2 | **1/3** | 1/5 | **12/31** | 1/4 | **Yes, receipt recorded before the disbursement** |
| #3 | 12/29 | 1/2 | 12/29 | 1/3 | No, both sides recorded in December |

Transfer #2 is the warning sign. Bear Co. recorded the deposit in Bank B on December 31 but did not record the matching disbursement from Bank A until January 3, so the transferred amount is counted twice in year-end cash.

The opposite pattern, a disbursement recorded in December and the matching receipt in January, leaves the transferred cash out of both accounts at year-end and understates cash. That is a cutoff error the auditor would ask the client to correct, but it is not the double counting that kiting relies on.

<MultipleChoice>

Panda Industries moves cash between its accounts at two banks. The auditor prepares the following schedule of transfers made near December 31, Year 1, Panda's year-end:

| Transfer | Disbursement recorded in books | Check cleared paying bank | Receipt recorded in books | Deposit cleared receiving bank |
|---|---|---|---|---|
| 1 | Dec. 28 | Jan. 2 | Dec. 28 | Dec. 31 |
| 2 | Dec. 31 | Jan. 4 | Jan. 2 | Jan. 3 |
| 3 | Jan. 3 | Jan. 6 | Dec. 31 | Jan. 5 |
| 4 | Jan. 2 | Jan. 5 | Jan. 2 | Jan. 4 |

Which transfer most likely indicates kiting?

- Transfer 1
  > Both sides were recorded in December, so the books count the cash only once. The check was still outstanding at year-end, which is ordinary float that the bank reconciliation lists as an outstanding check.
- Transfer 2
  > The disbursement was recorded in December but the receipt not until January, so at year-end the cash is in neither account on the books. That cutoff error understates cash; kiting overstates it.
- [o] Transfer 3
  > The receipt was recorded on December 31 but the matching disbursement not until January 3, so the same cash appears in both accounts on the December 31 books.
- Transfer 4
  > Both sides were recorded in January, after year-end, so the transfer has no effect on year-end cash.

At year-end, kiting overstates cash by recording a transfer's receipt before year-end and its disbursement after year-end, so the same cash is counted in both accounts. The bank transfer schedule exposes it by comparing the dates on which the two sides were recorded in the books. Only Transfer 3 has a December receipt and a January disbursement. Differences between book dates and clearing dates, as in Transfer 1, are normal reconciling items, and Transfer 2 has the opposite cutoff problem, which understates cash.

</MultipleChoice>

---

## Investments in Securities {/* #investments-in-securities */}

### Existence, Rights, and Classification {/* #existence-rights-and-classification */}

Most securities are held by a broker, bank, or trustee, so the auditor **confirms** the holdings with the custodian: a description and quantity of each security, and whether any are pledged or restricted. Securities the client holds itself are **inspected**, and the inspection takes place at the same time as the cash count (or with all liquid assets under the auditor's control). Otherwise an employee could use cash to cover missing securities, or securities to cover missing cash, by moving them between counts.

Classification drives the accounting, so the auditor gathers evidence about management's intent. A debt security can be carried at amortized cost as held-to-maturity only if the entity has the positive intent and ability to hold it to maturity. The auditor looks for support in investment committee minutes and the entity's history of holding (or selling) such securities, and obtains a written representation about intent. The auditor also evaluates management's assessment of credit losses on debt securities.

<MultipleChoice>

Grizzly Inc. keeps certificates for some of its equity securities in a safe at its headquarters, where it also keeps a large fund of cash on hand. A broker holds Grizzly's other securities. The auditor plans to inspect the certificates in the safe at the same time as counting the cash. What is the main reason for timing the two procedures this way?

- To verify that the securities are reported at their fair value
  > Inspecting certificates supports existence and ownership, not valuation. Fair value is tested by agreeing prices to an outside source or evaluating how management measured them, whenever the inspection takes place.
- [o] To keep an employee from covering a shortage of one with the other
  > If the counts took place at different times, an employee could use cash to replace missing securities, or securities to replace missing cash, by moving them between the counts.
- To confirm that none of the securities is pledged as collateral
  > Pledges and restrictions are confirmed with the custodian or the lender and found in loan agreements and minutes. Counting cash at the same time does not reveal them.
- To limit the number of visits the audit team makes to the headquarters
  > Saving a visit may be a side benefit, but the reason for the timing is the quality of the evidence, not the audit team's convenience.

Securities the client holds itself are inspected, and the inspection takes place at the same time as the cash count, or with all liquid assets under the auditor's control at once. Counting them at different times would let an employee hide a shortage in one by moving assets from the other between counts. The securities held by the broker are confirmed with the broker instead.

</MultipleChoice>

### Equity Method Investments {/* #equity-method-investments */}

For an **equity method investment**, the evidence for the entity's share of earnings comes from the investee's financial statements. The auditor reads the investee's audited statements and the auditor's report on them and decides whether they are satisfactory for this purpose. The auditor also evaluates any difference between the investee's year-end and the entity's year-end, and obtains evidence for any material difference between the investment's carrying amount and the entity's share of the investee's net assets. If the investee's statements are unaudited, or the report is not satisfactory, the auditor (or another auditor) performs procedures on the investee's financial information. For nonissuers, AU-C 600 (as revised by SAS 149) sets out these requirements, because an equity method investee is treated as a component of the group.

<MultipleChoice>

Bear Co. owns 30% of the common stock of Polar Inc. and accounts for the investment by the equity method. Polar's shares trade on a stock exchange, and Polar has the same year-end as Bear. Another firm audited Polar's Year 1 financial statements and expressed an unmodified opinion. Which of the following provides Bear's auditor with the primary evidence for Bear's share of Polar's Year 1 earnings?

- [o] Polar's audited financial statements and the report on them
  > Bear's share of earnings is computed from Polar's net income, so the auditor reads Polar's audited statements and the auditor's report on them and decides whether they are satisfactory for this purpose.
- The quoted market price of Polar's shares at December 31, Year 1
  > A market price is evidence of fair value. Under the equity method, the investment is adjusted for the investor's share of earnings, which the share price does not measure.
- A confirmation from Polar of the number of shares that Bear owns
  > Confirming the shares held supports existence and the 30% ownership, but it says nothing about how much Polar earned.
- A written representation from Bear's management about Polar's income
  > A representation from the investor's own management is internal and cannot replace evidence from the investee's financial statements.

For an equity method investment, the evidence for the investor's share of earnings comes from the investee's financial statements. The auditor reads the investee's audited statements and the auditor's report on them and decides whether they are satisfactory, and evaluates any difference between the two year-ends (here there is none). If Polar's statements were unaudited, or the report were not satisfactory, the auditor or another auditor would perform procedures on Polar's financial information. The market price and the share count are evidence about other matters.

</MultipleChoice>

### Fair Value: Audit Considerations {/* #fair-value-audit-considerations */}

Fair value is an accounting estimate, so AU-C 540 (as revised by SAS 143) and, for issuers, PCAOB AS 2501 govern the work, and the approaches from [Auditing Accounting Estimates](./auditing-accounting-estimates.md) apply: the auditor tests how management measured fair value, develops an independent estimate, or uses evidence from events after year-end. What changes from one security to the next is how much judgment the measurement involves, and the fair value hierarchy is a good guide to the risk.

- **Level 1 (quoted prices in active markets).** The risk is low. The auditor agrees the prices to an independent source as of the measurement date, such as the closing exchange price on December 31, and recalculates quantity times price.
- **Level 2 (observable inputs other than quoted prices).** Many securities, such as corporate bonds, are priced by a **pricing service** or a broker. The auditor evaluates the source (as described below) and often compares a sample of prices to a second independent source.
- **Level 3 (unobservable inputs).** The value comes from a model, such as discounted cash flows for a private company investment. The auditor tests management's method, significant assumptions (such as the discount rate and projected cash flows), and data, or develops an independent estimate. A valuation specialist is often involved. Because small changes in assumptions can move the value a great deal, the auditor pays close attention to sensitivity and to bias.

The auditor's responsibility is to evaluate fair value **as of the measurement date**, using conditions that existed at that date. The auditor is not responsible for predicting future market moves. A market decline in February does not make a December 31 fair value wrong, although a significant decline may call for a subsequent events disclosure.

Disclosure is part of the measurement, not an afterthought. The auditor checks that the notes present the level of the hierarchy for each class of securities, the valuation techniques and significant inputs for Level 2 and Level 3 measurements, and the changes in Level 3 measurements during the year: a reconciliation of the opening and closing balances for a public business entity, or the purchases, issues, and transfers into and out of Level 3 for other entities.

<MultipleChoice>

Kodiak Corp. reports listed equity securities at their fair value of \$5,000,000 at December 31, Year 1, based on closing exchange prices, which the auditor has agreed to an independent source. Before the auditor's report date, a broad market decline in February, Year 2, reduces the securities' fair value to \$3,500,000. What should the auditor do?

- Require Kodiak to remeasure the securities at their February fair value
  > Fair value is measured as of the balance sheet date, using conditions that existed then. A decline in February reflects later conditions, so it is not recognized in the Year 1 statements.
- Qualify the opinion because the year-end fair value is no longer reliable
  > The year-end value was supported by closing prices at the measurement date. Later market moves do not make it unreliable, and nothing limits the auditor's evidence.
- [o] Accept the year-end value and evaluate whether the decline must be disclosed
  > The decline is a nonrecognized subsequent event. The year-end measurement stands, and the auditor evaluates whether the decline is significant enough that disclosure is needed to keep the statements from being misleading.
- Take no action, because events after year-end are outside the scope of the audit
  > The auditor's responsibility extends to subsequent events up to the report date. A significant decline may require disclosure, which the auditor must evaluate.

The auditor evaluates fair value as of the measurement date, using conditions that existed at that date, and is not responsible for predicting later market moves. A market decline after year-end does not change the December 31 measurement, so no adjustment is made. Because the decline happened before the report date, the auditor considers whether it is significant enough to require disclosure as a nonrecognized subsequent event.

</MultipleChoice>

<MultipleChoice>

At December 31, Year 1, Kodiak Corp. holds four investments measured at fair value, each with a carrying amount of about \$2,000,000. Which investment's fair value most likely carries the highest risk of material misstatement?

- Shares of a company listed on a national stock exchange
  > These are Level 1: the fair value is the quantity times a closing price that the auditor can agree to an independent source. The risk is low.
- Treasury notes priced from quotes in an active dealer market
  > Quoted prices in an active market make these Level 1, so the measurement involves little judgment.
- Corporate bonds priced by a pricing service from trades of similar bonds
  > These are Level 2. Observable inputs limit the judgment involved, and the auditor can compare the prices with a second source.
- [o] A stake in a private company valued with a discounted cash flow model
  > This is a Level 3 measurement based on unobservable inputs, such as projected cash flows and a discount rate. Small changes in those assumptions can move the value a great deal, and they are open to management bias.

The fair value hierarchy is a good guide to the risk in a fair value measurement. Level 1 prices are quoted in active markets and easy to verify, and Level 2 inputs are observable, which limits judgment. Level 3 measurements rest on models and unobservable inputs, so they involve the most judgment, are the most sensitive to assumptions, and are the most exposed to bias. The private company stake is the only Level 3 measurement. Because the four carrying amounts are similar, size does not separate them.

</MultipleChoice>

### Pricing Services and Broker Quotes {/* #pricing-services-and-broker-quotes */}

A price from an outside source is not automatically good evidence. AU-C 540 (in an appendix added by SAS 144) and PCAOB AS 2501 (in its Appendix A) ask the same questions about it.

For a **pricing service**, a firm that sells uniform prices to subscribers, reliability depends on the service's experience with the type of security, whether its method is consistent with the fair value framework, and whether management has a relationship with the service that would let it influence the price. Relevance depends on what the price is based on. Trades of the identical security in an active market are the strongest evidence; trades of similar securities are weaker, and the auditor asks how the service chose them; when there have been no recent trades, the auditor evaluates how the price was developed and whether its inputs reflect what market participants would assume. When several pricing services price the same security, mostly from observable inputs, and their prices agree, the auditor needs less information about each service's methods.

A **broker quote** is most persuasive when it is timely (as of the measurement date), binding on the broker, free of disclaimers, and from an unaffiliated market maker that trades that type of security. An indicative, nonbinding quote is weaker, and the auditor often looks for another pricing source.

Management sometimes **adjusts** an outside price, for example by applying a discount for lack of marketability or replacing a quote it considers stale. An adjustment is a significant assumption, so the auditor asks why it was made, obtains evidence that market participants would make it, and notices whether management's adjustments always move the value in the direction that helps reported results.

<MultipleChoice>

Bear Co. holds a thinly traded corporate bond that it measures at fair value. The bond has not traded for several months, so management supports its fair value at December 31, Year 1, with a quote from a broker or dealer. Which of the following quotes would provide the most persuasive evidence of the bond's fair value?

- [o] A binding December 31 quote from an unaffiliated dealer that makes a market in such bonds
  > This quote meets every test: it is as of the measurement date, it commits the dealer to trade at that price, and it comes from an independent market maker that trades this type of bond.
- A nonbinding, indicative December 31 quote from an unaffiliated dealer that makes a market in such bonds
  > An indicative quote is the dealer's view of value, not a price at which it will trade. It is weaker evidence, and the auditor would usually look for another pricing source.
- A binding February 15 quote from an unaffiliated dealer that makes a market in such bonds
  > Fair value is measured as of December 31. A February price reflects market conditions after year-end, so it is less relevant to the year-end measurement than an otherwise identical December 31 quote.
- A binding December 31 quote from a broker-dealer owned by Bear's chief executive officer
  > A broker owned by Bear's CEO is not independent of management, which may be able to influence the price. The relationship makes the quote less reliable.

A broker quote is most persuasive when it is timely (as of the measurement date), binding on the broker, free of disclaimers, and from an unaffiliated market maker that trades that type of security. Each wrong choice fails one of those tests: an indicative quote is not binding, a February quote is not as of the measurement date, and a broker owned by an officer is not independent of the entity. When the only available quote is weak, the auditor looks for another pricing source or evaluates how the price was developed.

</MultipleChoice>

<MultipleChoice>

Polar Inc. measures its investment in a thinly traded equity security at fair value. A pricing service reports a December 31, Year 1, price of \$40 per share. Management considers that price stale, replaces it with its own estimate of \$46 per share, and records the higher amount. What should the auditor do about the adjustment?

- Accept the \$46 price as a matter of management's judgment
  > An adjustment to an outside price is a significant assumption. Management's judgment does not support itself; the auditor asks why it was made and looks for evidence.
- [o] Obtain evidence that market participants would make the adjustment
  > Management's change to the outside price is a significant assumption, so the auditor asks why it was made and obtains evidence that market participants would price the security the same way.
- Require Polar to record the pricing service's \$40 price instead
  > An outside price is not automatically right, and replacing a stale quote can be appropriate. The auditor evaluates the adjustment rather than rejecting it out of hand.
- Ask the pricing service to confirm the \$46 price as of December 31
  > The service reported \$40; the \$46 is management's own estimate. The service cannot confirm an amount it did not produce.

When management adjusts a price from an outside source, for example by replacing a quote it considers stale, the adjustment is a significant assumption. The auditor asks why it was made, obtains evidence that market participants would make it, and notices whether management's adjustments consistently move values in the direction that helps reported results, as this one does by raising the value from \$40 to \$46 per share.

</MultipleChoice>

### Example: Grizzly Industries' Portfolio {/* #example-grizzly-industries-portfolio */}

Grizzly Industries holds listed equity securities, corporate bonds, and a minority stake in a private company. The auditor:

- Confirms the listed securities and bonds with the brokerage firm and confirms the private company shares with the investee.
- Agrees the year-end prices of the listed equities (Level 1) to closing exchange prices.
- Obtains an understanding of how the pricing service values the corporate bonds (Level 2) and compares a sample of its prices to a second pricing source.
- Engages a valuation specialist to evaluate the discounted cash flow model for the private company stake (Level 3), tests the projected cash flows against the investee's budgets and history, and compares the discount rate to rates for similar companies.
- Notes that a comparable private company was sold in January at a price consistent with Grizzly's valuation, which corroborates the year-end amount.
- Reviews the fair value disclosures, including the changes in the Level 3 measurement during the year.

<MultipleChoice>

Panda Industries holds corporate bonds that trade infrequently. A broker holds the bonds, and Panda's investment committee approved their purchase. Management measures the bonds at fair value using prices from a pricing service, which develops them from recent trades of similar bonds. Which procedure would the auditor most likely perform to test the bonds' fair value at December 31, Year 1?

- Agree the prices to closing exchange prices on December 31, Year 1
  > This is the procedure for Level 1 securities with quoted prices in an active market. These bonds trade infrequently and have no closing exchange price to agree to.
- Read the investment committee minutes approving the purchase
  > The minutes show that the purchase was authorized and bear on management's intent, which drives classification. They do not show what the bonds were worth at year-end.
- [o] Compare a sample of the prices with a second pricing source
  > For Level 2 securities priced by a pricing service, the auditor evaluates the service and often compares a sample of its prices with a second independent source.
- Engage a valuation specialist to build a discounted cash flow model
  > A specialist and a model are typical for Level 3 measurements, such as a private company stake, where observable inputs are lacking. Observable prices for similar bonds make that unnecessary here.

The bonds are a Level 2 measurement: their fair value comes from observable inputs other than quoted prices for the identical security, here trades of similar bonds. The auditor evaluates the pricing service, including its experience with this type of bond and how it develops its prices, and often compares a sample of the prices with a second independent source. Agreeing prices to an exchange fits Level 1, a model and a specialist fit Level 3, and the committee minutes address authorization and classification rather than value.

</MultipleChoice>
