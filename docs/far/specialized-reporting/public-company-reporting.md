---
uid: far-public-company-reporting
---

# Public Company Reporting (SEC, EPS)

A company whose securities trade publicly in the United States takes on a continuing duty to report to investors. The **Securities Exchange Act of 1934** requires registered companies to file periodic reports with the **Securities and Exchange Commission (SEC)**, and the SEC's rules say what those reports contain and when they are due. Public companies must also report **earnings per share (EPS)**, the most widely quoted measure of a company's performance. FAR tests both halves of this chapter: the purpose of Forms 10-K, 10-Q, and 8-K and the main items in the 10-K and 10-Q, and the calculation of basic and diluted EPS.

## The SEC's Role {/* #the-secs-role */}

The SEC has statutory authority to set accounting standards for public companies, but it has long relied on the Financial Accounting Standards Board (FASB) to set them. What the SEC does set is **reporting and disclosure** requirements. **Regulation S-X** governs the form and content of the financial statements in SEC filings, and **Regulation S-K** governs the other disclosures, such as the description of the business, risk factors, and management's discussion and analysis. The detailed requirements of the two regulations, XBRL tagging, and segment reporting are tested in BAR; see the BAR [Public Company Reporting Topics](../../bar/technical-accounting-combinations-and-reporting/public-company-reporting-topics.md) chapter.

---

## Filer Categories {/* #filer-categories */}

The SEC classifies registrants into three filer categories based on **public float**, the market value of voting and nonvoting common equity held by nonaffiliates, measured on the last business day of the company's second fiscal quarter. The category determines filing deadlines and whether the auditor must attest to internal control.

| Filer Type | Public Float |
|---|---|
| **Large Accelerated Filer** | ≥ \$700 million |
| **Accelerated Filer** | ≥ \$75 million but < \$700 million |
| **Non-Accelerated Filer** | < \$75 million |

A **smaller reporting company (SRC)** has public float below \$250 million, or annual revenue below \$100 million with public float below \$700 million. SRC status is separate from filer category and allows scaled-down disclosures. The two overlap in one way: a company that qualifies as an SRC under the revenue test (annual revenue below \$100 million) is a non-accelerated filer even if its public float is \$75 million or more.

Two SEC proposals from May 2026 would change this picture. One would collapse the filer categories into two (large accelerated filers, with a \$2 billion public float threshold, and non-accelerated filers), and the other would let companies file a semiannual report on a new Form 10-S instead of quarterly 10-Qs. As of late 2026 neither has been adopted, and proposals are not tested, so learn the current rules in this chapter.

<MultipleChoice>

Kodiak Corp. has filed annual reports with the SEC for several years. On the last business day of its second fiscal quarter of Year 2, the market value of its common stock held by nonaffiliates was \$500 million, and its officers and directors held shares worth another \$300 million. Kodiak's annual revenue for Year 1 was \$80 million. What is Kodiak's filer category for its Year 2 Form 10-K, and must that 10-K include an auditor's attestation report on internal control over financial reporting, respectively?

- [o] Non-accelerated filer; no
  > Revenue below \$100 million and public float below \$700 million make Kodiak a smaller reporting company under the revenue test, and therefore a non-accelerated filer. Non-accelerated filers need no auditor's attestation on internal control.
- Non-accelerated filer; yes
  > The filer category is right, but the auditor's attestation on internal control is required only of accelerated and large accelerated filers.
- Accelerated filer; yes
  > This applies only the public float test. A company that qualifies as a smaller reporting company under the revenue test is a non-accelerated filer even when its public float is \$75 million or more.
- Large accelerated filer; yes
  > This counts the shares held by officers and directors. Public float includes only common equity held by nonaffiliates, \$500 million here.

Public float is measured on the last business day of the second fiscal quarter and leaves out shares held by affiliates such as officers and directors, so Kodiak's is \$500 million. That would make it an accelerated filer, except that a company with annual revenue below \$100 million and public float below \$700 million qualifies as a smaller reporting company under the revenue test and is a non-accelerated filer. A non-accelerated filer files its 10-K within 90 days and includes management's report on internal control, but no auditor's attestation on it.

</MultipleChoice>

---

## Form 10-K (Annual Report) {/* #form-10-k-annual-report */}

The **Form 10-K** is the annual report filed with the SEC. It gives a complete picture of the company for the fiscal year, including its business and risk factors, its audited financial statements, and management's report on internal control over financial reporting (ICFR). Management's ICFR report is required of all filers (a newly public company is exempt in its first 10-K). The auditor's attestation on ICFR is required only for accelerated and large accelerated filers, and emerging growth companies are exempt. The 10-K also includes a cybersecurity section describing the company's processes for managing cybersecurity risk and the roles of the board and management in overseeing it.

FAR focuses on three items in **Part II** of the 10-K:

| Item | Title | What It Contains |
|---|---|---|
| **Item 7** | Management's Discussion and Analysis of Financial Condition and Results of Operations (MD&A) | Management's explanation of the results of operations, liquidity, and capital resources, including known trends, uncertainties, and critical accounting estimates |
| **Item 7A** | Quantitative and Qualitative Disclosures About Market Risk | The company's exposure to market risks such as interest rates, foreign currency exchange rates, commodity prices, and equity prices, and how it manages them (smaller reporting companies may omit this item) |
| **Item 8** | Financial Statements and Supplementary Data | The audited financial statements and notes (balance sheet, income statement, statement of comprehensive income, statement of cash flows, and statement of stockholders' equity) and the independent auditor's report. Balance sheets are presented for two years and the other statements generally for three (two for smaller reporting companies) |

The SEC eliminated the former requirement for a five-year table of selected financial data in 2021.

| Filer Type              | 10-K Deadline After Fiscal Year-End |
| ----------------------- | ------------------------------ |
| Large Accelerated Filer | **60 days**                    |
| Accelerated Filer       | **75 days**                    |
| Non-Accelerated Filer   | **90 days**                    |

Larger filers have the **shortest** deadlines, on the theory that they have the most resources to prepare their filings.

<MultipleChoice>

Cub Entertainment has been an SEC registrant for five years. It is a non-accelerated filer and qualifies as a smaller reporting company. Which of the following may Cub omit from its annual report on Form 10-K?

- Management's report on internal control
  > Management's report on internal control over financial reporting is required in every 10-K after a company's first. Only the auditor's attestation on it is limited to larger filers.
- Management's discussion and analysis
  > MD&A, Item 7, is required of every registrant. A smaller reporting company may scale it down, but it may not leave it out.
- The audited statement of cash flows
  > The statement of cash flows is part of the audited financial statements in Item 8. A smaller reporting company presents two years of it rather than three, but it must present it.
- [o] Market risk disclosures in Item 7A
  > Smaller reporting companies may omit Item 7A, Quantitative and Qualitative Disclosures About Market Risk.

Smaller reporting companies get scaled disclosures. Of the items FAR focuses on, Item 7A is the one they may leave out entirely. They still include MD&A in Item 7 and the audited financial statements in Item 8, with two years of income statements and cash flows instead of three, as well as management's report on internal control. As a non-accelerated filer, Cub does not need an auditor's attestation on that report.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. is a large accelerated filer that does not qualify as a smaller reporting company. Its fiscal year ends December 31, Year 3. What is the deadline for its Year 3 Form 10-K, and for how many years must the 10-K present audited income statements, respectively?

- 60 days after year-end; two years
  > The deadline is right, but two years is the rule for balance sheets, and for the income statements of a smaller reporting company. Grizzly presents income statements for three years.
- [o] 60 days after year-end; three years
  > A large accelerated filer has 60 days to file its 10-K, and every statement except the balance sheet generally covers three years.
- 75 days after year-end; three years
  > 75 days is the 10-K deadline for an accelerated filer. A large accelerated filer, with public float of \$700 million or more, has the shortest deadline, 60 days.
- 90 days after year-end; three years
  > 90 days is the 10-K deadline for a non-accelerated filer. A large accelerated filer has 60 days.

A 10-K is due 60 days after year-end for a large accelerated filer, 75 days for an accelerated filer, and 90 days for a non-accelerated filer. Item 8 presents balance sheets for two years and the other statements, including income statements, generally for three; a smaller reporting company presents two years of each. Grizzly's 10-K is due 60 days after December 31, Year 3, and includes income statements for Years 1 through 3.

</MultipleChoice>

---

## Form 10-Q (Quarterly Report) {/* #form-10-q-quarterly-report */}

The **Form 10-Q** is the quarterly report, filed for each of the **first three fiscal quarters**. The 10-K covers the fourth quarter, so there is no fourth-quarter 10-Q. The 10-Q keeps investors informed between annual reports. Its financial statements are **unaudited** but are **reviewed** by the independent auditor.

FAR focuses on the first three items in **Part I** of the 10-Q:

| Item | Title | What It Contains |
|---|---|---|
| **Item 1** | Financial Statements | Condensed interim financial statements: balance sheet, income statement, statement of comprehensive income, statement of cash flows, and an analysis of changes in stockholders' equity, with comparative periods and notes |
| **Item 2** | Management's Discussion and Analysis of Financial Condition and Results of Operations | Interim MD&A, focused on material changes since the last annual report |
| **Item 3** | Quantitative and Qualitative Disclosures About Market Risk | Material changes in market risk since the last 10-K |

Part II of the 10-Q covers other information, such as legal proceedings and material changes to risk factors.

| Filer Type              | 10-Q Deadline After Quarter-End |
| ----------------------- | -------------------------- |
| Large Accelerated Filer | **40 days**                |
| Accelerated Filer       | **40 days**                |
| Non-Accelerated Filer   | **45 days**                |

The interim statements in Item 1 follow ASC 270, which treats each quarter as an **integral part of the year** rather than a stand-alone period. Most revenues and expenses are recognized just as they would be in the annual statements, but costs that benefit the whole year, such as annual property taxes, may be spread across the quarters, and each quarter's income tax expense applies the **estimated annual effective tax rate** to year-to-date pretax income.

Coming change: ASU 2025-11, eligible for testing January 1, 2028, gives a complete list of the disclosures required in interim financial statements and adds a principle that interim reports disclose events since the last annual period that have a material effect on the entity.

<MultipleChoice>

Polar Co. is an accelerated filer with a December 31 fiscal year-end. What is the deadline for filing its Form 10-Q for the quarter ended March 31, Year 2, and what involvement by its independent auditor do the quarter's financial statements require, respectively?

- [o] 40 days after quarter-end; a review
  > Accelerated and large accelerated filers have 40 days to file a 10-Q, and the interim financial statements are reviewed, not audited, by the independent auditor.
- 40 days after quarter-end; an audit
  > The deadline is right, but 10-Q financial statements are unaudited. Only the annual statements in the 10-K are audited; the quarterly statements are reviewed.
- 45 days after quarter-end; a review
  > 45 days is the 10-Q deadline for a non-accelerated filer. Polar is an accelerated filer, so it has 40 days.
- 75 days after quarter-end; a review
  > 75 days is an accelerated filer's deadline for its annual report on Form 10-K, not for a quarterly report.

Large accelerated and accelerated filers file each 10-Q within 40 days after the quarter ends, and non-accelerated filers within 45 days. The 10-Q is filed for the first three quarters only, and its condensed interim statements are reviewed by the independent auditor rather than audited.

</MultipleChoice>

<MultipleChoice>

Polar Co. reported pretax income of \$400,000 for the first quarter of Year 2 and \$600,000 for the second quarter. At the end of the first quarter, it estimated its effective income tax rate for Year 2 at 30%. At the end of the second quarter, it revised the estimate to 25%. What amount should Polar report as income tax expense in its Form 10-Q for the second quarter of Year 2?

- [o] \$130,000
  > Year-to-date tax is \$1,000,000 × 25% = \$250,000. The first quarter already reported \$120,000 (\$400,000 × 30%), so the second quarter reports the other \$130,000.
- \$150,000
  > This applies the new 25% rate to the second quarter's income alone. The rate is applied to year-to-date income, so the second quarter also absorbs the effect of the lower rate on the first quarter's income.
- \$180,000
  > This applies the first quarter's 30% estimate. Each quarter uses the latest estimate of the annual effective rate, which was 25% at the end of the second quarter.
- \$250,000
  > This is the tax on year-to-date income. The first quarter's \$120,000 was already reported, so the second quarter reports only the difference.

Under ASC 270, each quarter applies the estimated annual effective tax rate to year-to-date pretax income and then subtracts the tax already reported in earlier quarters. Year-to-date tax at the end of the second quarter is (\$400,000 + \$600,000) × 25% = \$250,000. Subtracting the \$120,000 reported for the first quarter leaves \$130,000 for the second. The first quarter is not restated; the change in estimate is absorbed in the quarter in which it is made.

</MultipleChoice>

---

## Form 8-K (Current Report) {/* #form-8-k-current-report */}

The **Form 8-K** reports **material events** that occur between periodic filings, so investors do not have to wait for the next 10-Q or 10-K. It must generally be filed within **4 business days** of the triggering event. Common triggering events include:

- Entry into or termination of a material agreement
- Bankruptcy or receivership
- Completion of a significant acquisition or disposition of assets
- A **material cybersecurity incident** (Item 1.05), generally reported within four business days after the company determines the incident is material
- Changes in the company's certifying accountant
- A conclusion that previously issued financial statements should no longer be relied on
- Changes in control of the registrant
- Departure or appointment of directors or principal officers
- Unregistered sales of equity securities

Because the 8-K is event-driven, it does not contain a regular set of financial statements. The main exception is a significant business acquisition, which requires the acquired business's financial statements and pro forma financial information (these may be filed later by amendment).

<MultipleChoice>

On April 20, Year 2, Polar Co.'s information technology staff discovered a ransomware attack on its systems. Polar's management investigated without unreasonable delay and concluded on May 6, Year 2, that the incident was material. Polar's fiscal quarter ends June 30. When must Polar report the incident on Form 8-K?

- Within four business days after April 20
  > Discovery does not start the clock. Polar must first assess materiality, and the 8-K is due four business days after it concludes that the incident is material.
- In the 10-Q for the quarter ending June 30
  > A material cybersecurity incident is reported currently on Form 8-K. It does not wait for the next periodic report.
- [o] Within four business days after May 6
  > The four business days run from the date the company determines that the incident is material, a determination it must make without unreasonable delay after discovery.
- In the cybersecurity item of its next 10-K
  > The 10-K's cybersecurity item describes the company's risk management processes and governance. A material incident is reported on Form 8-K once it is found to be material.

Item 1.05 of Form 8-K requires a company to disclose a material cybersecurity incident within four business days after it determines that the incident is material, and it must make that determination without unreasonable delay after discovering the incident. Polar concluded on May 6, Year 2, so its 8-K is due four business days later.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp. is an SEC registrant. Which of the following events requires Kodiak to file a Form 8-K?

- Its auditor's review of its third-quarter financial statements
  > The review is part of the routine quarterly reporting cycle, and its results go in the 10-Q. A Form 8-K reports events between periodic filings.
- A 5% decline in the market price of its common stock
  > A change in the market price of the company's stock is not a corporate event reported on Form 8-K. The 8-K covers events such as acquisitions, material agreements, and changes in management or auditors.
- The hiring of a new regional sales manager
  > Departures and appointments of directors and principal officers require an 8-K, but a regional sales manager is not a principal officer.
- [o] The dismissal of its independent auditor
  > A change in the company's certifying accountant is a triggering event, so Kodiak must file an 8-K, generally within four business days.

Form 8-K reports material events between periodic filings, generally within four business days, and a change in the certifying accountant is one of the listed triggering events. Routine quarterly work belongs in the 10-Q, market price movements are not company events, and only changes in directors and principal officers, not other employees, trigger an 8-K.

</MultipleChoice>

---

## Earnings Per Share (EPS) {/* #earnings-per-share-eps */}

EPS is governed by **ASC 260**, *Earnings Per Share*. Public entities report EPS on the **face of the income statement**, for both **income from continuing operations** and **net income**.

| Structure   | Description                                                                              | EPS Reported                      |
| ----------- | ---------------------------------------------------------------------------------------- | --------------------------------- |
| **Simple**  | No potentially dilutive securities (for example, only common and nonconvertible preferred stock) | **Basic EPS** only                |
| **Complex** | Has potentially dilutive securities (options, warrants, convertibles, contingent shares) | **Basic EPS** and **Diluted EPS** |

With a complex capital structure, basic and diluted EPS are presented with **equal prominence**. Basic EPS measures performance using the shares actually outstanding. Diluted EPS shows what EPS would have been if every dilutive security had become common stock.

<MultipleChoice>

Panda Industries is a public company. Its capital structure consists of common stock, nonconvertible preferred stock, and stock options whose exercise price is below the average market price of its common stock. In Year 2, Panda reported a gain from discontinued operations. Which per-share amounts must Panda present on the face of its Year 2 income statement?

- [o] Basic and diluted EPS, for continuing operations and net income
  > The options make Panda's capital structure complex, so it presents basic and diluted EPS with equal prominence, for both income from continuing operations and net income.
- Basic EPS only, for income from continuing operations and net income
  > Basic EPS alone is for a simple capital structure. Panda's options are potentially dilutive securities, which make its structure complex.
- Basic and diluted EPS, for net income only
  > Public entities report EPS on the face of the income statement for income from continuing operations as well as net income. The per-share amount for discontinued operations may go on the face or in the notes.
- Diluted EPS only, for income from continuing operations and net income
  > Diluted EPS does not replace basic EPS. With a complex capital structure, the two are presented with equal prominence.

A public entity reports EPS on the face of the income statement for income from continuing operations and for net income. Nonconvertible preferred stock does not make a capital structure complex, but stock options do, because they are potentially dilutive. So Panda presents both basic and diluted EPS, with equal prominence, on both lines. The per-share amount for the discontinued operation may be shown on the face of the income statement or in the notes.

</MultipleChoice>

## Basic EPS {/* #basic-eps */}

$$
\text{Basic EPS} = \frac{\text{Income Available to Common Shareholders}}{\text{Weighted Average Common Shares Outstanding}}
$$

### Numerator: Income Available to Common Shareholders {/* #numerator-income-available-to-common-shareholders */}

Start with **net income** and subtract the dividends that belong to preferred shareholders for the period:

| Preferred Stock Type | Adjustment |
|---|---|
| **Cumulative preferred** | Subtract the **current year's dividend** whether or not it was declared (prior-year dividends in arrears are not subtracted again) |
| **Noncumulative preferred** | Subtract dividends **only if declared** |

The cumulative rule is the most commonly tested nuance. A cumulative preferred dividend that the board skipped is still owed to preferred shareholders before common shareholders get anything, so it reduces income available to common shareholders this year. Dividends paid in additional preferred shares (paid-in-kind, or PIK, dividends) are subtracted the same way; under ASU 2026-01, effective in 2027, they are measured at the stated PIK rate times the liquidation preference.

<MultipleChoice>

Panda Industries reported net income of \$500,000 for Year 2 and had 100,000 weighted average common shares outstanding. It also had two issues of nonconvertible preferred stock outstanding all year:

| Preferred stock | Annual dividend |
|---|---:|
| 6% cumulative, \$100 par, 10,000 shares | \$60,000 |
| 8% noncumulative, \$100 par, 5,000 shares | 40,000 |

The board declared no preferred dividends in Year 1 or Year 2, so the cumulative preferred stock had \$120,000 of dividends in arrears at December 31, Year 2. What amount should Panda report as basic EPS for Year 2?

- \$3.80
  > This subtracts all \$120,000 in arrears. The Year 1 dividend reduced Year 1 income available to common shareholders, so only the current year's \$60,000 is subtracted in Year 2.
- \$4.00
  > This also subtracts the \$40,000 noncumulative dividend. A noncumulative dividend is subtracted only if it is declared, and none was.
- [o] \$4.40
  > Income available to common shareholders is \$500,000 less the current year's \$60,000 cumulative dividend, declared or not: \$440,000 ÷ 100,000 = \$4.40.
- \$5.00
  > This subtracts no preferred dividends because none was declared. The current year's cumulative dividend is subtracted whether or not it is declared.

Basic EPS subtracts the dividends that belong to preferred shareholders for the period. For cumulative preferred stock, that is the current year's dividend whether or not it was declared (\$60,000); for noncumulative preferred stock, only dividends declared (none). (\$500,000 - \$60,000) ÷ 100,000 = \$4.40. The Year 1 dividend in arrears was already subtracted in computing Year 1 EPS and is not subtracted again.

</MultipleChoice>

### Denominator: Weighted Average Shares Outstanding {/* #denominator-weighted-average-shares-outstanding */}

Shares are weighted by the **fraction of the year** they were outstanding. Bear Co. has the following common stock activity during the year:

| Date | Event | Shares |
|---|---|--:|
| Jan 1 | Beginning balance | 100,000 |
| Apr 1 | Issued new shares | +20,000 |
| Oct 1 | Repurchased treasury shares | (10,000) |

The weighted average common shares outstanding (WACSO) are:

$$
\text{WACSO} = (100{,}000 \times \tfrac{12}{12}) + (20{,}000 \times \tfrac{9}{12}) + (-10{,}000 \times \tfrac{3}{12})
$$

$$
= 100{,}000 + 15{,}000 - 2{,}500 = 112{,}500
$$

If Bear Co. reported net income of \$450,000 and had \$50,000 of cumulative preferred dividends:

$$
\text{Basic EPS} = \frac{\$450{,}000 - \$50{,}000}{112{,}500} = \frac{\$400{,}000}{112{,}500} = \$3.56
$$

### Stock Dividends and Stock Splits {/* #stock-dividends-and-stock-splits */}

A stock dividend or split changes the number of shares without bringing in any resources, so it is treated as if it had occurred at the **beginning of the earliest period presented**. The shares are **retroactively adjusted** for all periods presented, and the new shares are **not** weighted by their issue date. The same treatment applies to a split or stock dividend that occurs **after year-end but before the statements are issued**. If Bear Co. declared a 2-for-1 stock split on July 1, the weighted average computation would use post-split share counts for the **entire year**, and prior-year EPS would be restated.

<MultipleChoice>

Grizzly Inc. had 90,000 shares of common stock outstanding on January 1, Year 1. During Year 1, it issued 30,000 shares for cash on April 1, distributed a 10% stock dividend on July 1, and bought 12,000 shares of its own stock as treasury stock on October 1. What weighted average number of common shares should Grizzly use to compute basic EPS for Year 1?

- 115,500
  > This weights the 12,000 dividend shares from July 1. A stock dividend brings in no resources, so it is applied retroactively to the shares outstanding before it, as if it had occurred on January 1.
- 120,000
  > This is the number of shares outstanding at year-end (132,000 - 12,000). Basic EPS uses a weighted average, so the April shares count for nine months and the treasury shares are removed only for the last three.
- [o] 120,750
  > The 90,000 original shares, restated for the dividend, count as 99,000 for the full year; the 33,000 restated April shares count for nine months (24,750); and the treasury shares reduce the total by 12,000 × 3/12 (3,000).
- 123,750
  > This ignores the treasury stock purchase. Reacquired shares are no longer outstanding, so they reduce the weighted average from October 1.

Restate every share outstanding before the stock dividend by 110%, and weight each block by the months it was outstanding:

| Block | Shares after the dividend | Months | Weighted |
|---|---:|---:|---:|
| Original shares | 99,000 | 12 | 99,000 |
| Issued April 1 | 33,000 | 9 | 24,750 |
| Treasury stock, October 1 | (12,000) | 3 | (3,000) |
| **Weighted average** | | | **120,750** |

The treasury shares were bought after the dividend, so they need no restatement.

</MultipleChoice>

## Diluted EPS {/* #diluted-eps */}

Diluted EPS assumes that all **dilutive** potential common shares were converted or exercised. It shows the maximum potential dilution of earnings.

$$
\text{Diluted EPS} = \frac{\text{Adjusted Income}}{\text{Adjusted Weighted Average Shares}}
$$

### If-Converted Method (Convertible Securities) {/* #if-converted-method-convertible-securities */}

The **if-converted method** is used for **convertible bonds** and **convertible preferred stock**. It assumes conversion at the **beginning of the period** (or at the date of issuance, if later), so it removes the cost of the security from the numerator and adds the shares to the denominator. Convertible instruments that the issuer may settle in cash or shares are presumed to be settled in shares for this purpose.

For **convertible bonds**, the numerator adds back the **after-tax** interest expense that would not have been incurred. Grizzly Inc. has \$1,000,000 of 6% convertible bonds, convertible into 50,000 shares. The tax rate is 25%:

- **Numerator adjustment:** \$1,000,000 × 6% × (1 - 0.25) = +\$45,000
- **Denominator adjustment:** +50,000 shares

For **convertible preferred stock**, the numerator adds back the preferred dividends that were subtracted in basic EPS. There is **no tax adjustment**, because preferred dividends are not tax-deductible. Polar Co. has 10,000 shares of convertible preferred stock (\$5 dividend per share), each convertible into 4 common shares:

- **Numerator adjustment:** +\$50,000 (10,000 × \$5 of preferred dividends added back)
- **Denominator adjustment:** +40,000 shares (10,000 × 4)

<MultipleChoice>

Polar Co. reported net income of \$1,200,000 for Year 1 and had 400,000 weighted average common shares outstanding. On July 1, Year 1, it issued \$2,000,000 of 6% convertible bonds at face. The bonds are convertible into a total of 80,000 shares of common stock, and none were converted during Year 1. Polar's income tax rate is 25%. What amount should Polar report as diluted EPS for Year 1?

- \$2.69
  > This adds back a full year of interest and all 80,000 shares, as if the bonds had been outstanding all year. Conversion is assumed at the beginning of the year or the issue date, whichever is later: July 1.
- [o] \$2.83
  > (\$1,200,000 + \$45,000) ÷ (400,000 + 40,000) = \$2.83, with six months of after-tax interest added back and the conversion shares weighted for six months.
- \$2.86
  > This adds back the \$60,000 of interest before tax. Without the interest deduction, Polar would have paid more tax, so only the \$45,000 after-tax amount is added back.
- \$3.00
  > This is basic EPS, which leaves the bonds out. The bonds add \$1.125 per incremental share, less than \$3.00, so they are dilutive and included.

Under the if-converted method, conversion is assumed at the beginning of the period or at the issue date, if later. Polar's bonds were outstanding for six months, so the numerator adds back six months of after-tax interest, \$2,000,000 × 6% × 6/12 × (1 - 0.25) = \$45,000, and the denominator adds 80,000 × 6/12 = 40,000 weighted shares. Diluted EPS is \$1,245,000 ÷ 440,000 = \$2.83, below basic EPS of \$3.00.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp. reported net income of \$800,000 for Year 1 and had 200,000 weighted average common shares outstanding. Throughout Year 1, it also had 20,000 shares of 6%, \$100 par convertible preferred stock outstanding, each convertible into 3 shares of common stock, and it declared and paid the \$120,000 preferred dividend. Kodiak's income tax rate is 25%. What amount should Kodiak report as diluted EPS for Year 1?

- \$2.62
  > This adds the 60,000 conversion shares but leaves the \$120,000 of preferred dividends subtracted. If the preferred stock had been converted, there would have been no preferred dividends, so they are added back.
- \$2.96
  > This adds back the preferred dividends net of tax, as for bond interest. Preferred dividends are not tax-deductible, so the full \$120,000 is added back.
- [o] \$3.08
  > With conversion assumed, there are no preferred dividends: \$800,000 ÷ (200,000 + 60,000) = \$3.08.
- \$3.40
  > This is basic EPS. The convertible preferred adds \$2.00 per incremental share (\$120,000 ÷ 60,000), less than \$3.40, so it is dilutive and must be included.

Basic EPS is (\$800,000 - \$120,000) ÷ 200,000 = \$3.40. Under the if-converted method, the preferred stock is assumed converted at the beginning of the year, so the \$120,000 dividend is added back with no tax adjustment, and 20,000 × 3 = 60,000 shares are added to the denominator. The incremental effect, \$120,000 ÷ 60,000 = \$2.00 per share, is below \$3.40, so the preferred is dilutive: \$800,000 ÷ 260,000 = \$3.08.

</MultipleChoice>

### Treasury Stock Method (Options and Warrants) {/* #treasury-stock-method-options-and-warrants */}

The **treasury stock method** is used for **stock options** and **warrants**. It assumes the options are exercised and the exercise proceeds are used to **buy back shares** at the average market price for the period:

1. Assume all options and warrants are exercised, and count the shares issued.
2. Calculate the proceeds: shares × exercise price.
3. Assume the proceeds are used to repurchase shares at the average market price.
4. **Net new shares** = shares issued minus shares repurchased.

Cub Entertainment has 10,000 stock options with an exercise price of \$20. The average market price is \$50.

$$
\text{Shares repurchased} = \frac{10{,}000 \times \$20}{\$50} = 4{,}000
$$

$$
\text{Net new shares} = 10{,}000 - 4{,}000 = 6{,}000
$$

The numerator does not change (options have no income effect), and the denominator increases by 6,000 shares. Options and warrants are dilutive **only when the exercise price is below the average market price** (in the money). If the exercise price is above the average market price, they are antidilutive and excluded.

<MultipleChoice>

Cub Entertainment had the following outstanding throughout Year 1:

| Security | Number | Exercise price |
|---|---:|---:|
| Stock options | 10,000 | \$40 |
| Warrants | 5,000 | 55 |

Cub's common stock had an average market price of \$50 during Year 1 and closed the year at \$60. How many incremental shares should Cub add to the denominator of diluted EPS for Year 1?

- 1,500
  > This includes the warrants, which would reduce the total by 500 shares. Their exercise price is above the average market price, so they are antidilutive and left out.
- [o] 2,000
  > The options' \$400,000 of proceeds would buy back 8,000 shares at the \$50 average price, adding 2,000 net shares. The warrants are out of the money at the average price and are excluded.
- 3,750
  > This uses the \$60 year-end price for both securities, which also puts the warrants in the money. The treasury stock method uses the average market price for the period.
- 15,000
  > This adds every share that would be issued and assumes no buyback. The treasury stock method assumes the exercise proceeds buy back shares at the average market price.

Under the treasury stock method, options and warrants are dilutive only when their exercise price is below the average market price for the period. The options add 10,000 - (10,000 × \$40 ÷ \$50) = 10,000 - 8,000 = 2,000 shares. The warrants' \$55 exercise price is above the \$50 average, so assumed exercise would buy back more shares than it issues. They are antidilutive and excluded, and Cub discloses them among the securities left out of diluted EPS.

</MultipleChoice>

### Potentially Dilutive Securities {/* #potentially-dilutive-securities */}

| Security | Method | Dilutive When |
|---|---|---|
| Stock options and warrants | Treasury stock | Exercise price < average market price |
| Convertible bonds | If-converted | Incremental EPS < EPS before including it |
| Convertible preferred | If-converted | Incremental EPS < EPS before including it |
| Contingently issuable shares | Include if the conditions are met | Conditions are satisfied as of period-end |

### Antidilution {/* #antidilution */}

:::danger[Critical Rule]

A security is **antidilutive** if including it would **increase** EPS (or decrease the loss per share). Antidilutive securities are **excluded** from diluted EPS.

Compute each security's incremental EPS, rank the securities from **most dilutive to least dilutive** (lowest incremental EPS first), and add them one at a time. Stop when the next security would raise EPS.

:::

$$
\text{Incremental EPS} = \frac{\text{Increase in Numerator}}{\text{Increase in Denominator}}
$$

The test always uses **income from continuing operations** (after preferred dividends) as the benchmark, called the control number, even when the entity also reports discontinued operations. So if an entity reports a **loss from continuing operations**, every potential common share is antidilutive and diluted EPS equals basic EPS on every line, even if a gain on discontinued operations makes net income positive.

Sloth Security has income available to common shareholders of \$400,000 and 100,000 weighted average shares, so basic EPS is \$4.00. It has three potentially dilutive securities:

| Security | Numerator Effect | Denominator Effect | Incremental EPS |
|---|--:|--:|--:|
| Options | \$0 | +5,000 | \$0.00 |
| Convertible bonds | +\$30,000 | +10,000 | \$3.00 |
| Convertible preferred | +\$80,000 | +15,000 | \$5.33 |

Rank by incremental EPS: options (\$0.00), bonds (\$3.00), preferred (\$5.33).

1. **Add options:** EPS = \$400,000 / 105,000 = \$3.81 (dilutive)
2. **Add bonds:** EPS = \$430,000 / 115,000 = \$3.74 (dilutive)
3. **Add preferred:** EPS = \$510,000 / 130,000 = \$3.92 (antidilutive, because EPS rises from \$3.74)

**Diluted EPS = \$3.74**. The convertible preferred is excluded.

## Comprehensive Example {/* #comprehensive-example */}

Panda Industries reports the following for the year ended December 31:

| Item | Amount |
|---|---|
| Net income | \$900,000 |
| Cumulative preferred dividends (nonconvertible) | \$100,000 |
| Weighted average common shares | 200,000 |
| 8% convertible bonds (face \$500,000; convertible into 20,000 shares) | Interest = \$40,000 |
| Stock options (15,000 options, exercise price \$25, average market price \$50) | N/A |
| Tax rate | 25% |

**Step 1: Basic EPS**

$$
\text{Basic EPS} = \frac{\$900{,}000 - \$100{,}000}{200{,}000} = \frac{\$800{,}000}{200{,}000} = \$4.00
$$

**Step 2: Rank the potentially dilutive securities**

Options (treasury stock method): 15,000 - (15,000 × \$25 ÷ \$50) = 15,000 - 7,500 = **7,500 net shares**

| Security | Numerator Effect | Denominator Effect | Incremental EPS |
|---|---|--:|--:|
| Options | \$0 | +7,500 | \$0.00 |
| Convertible bonds | +\$30,000 (= \$40,000 × 0.75) | +20,000 | \$1.50 |

**Step 3: Add the most dilutive security first**

1. Add options: \$800,000 / (200,000 + 7,500) = \$800,000 / 207,500 = **\$3.86** (dilutive)
2. Add bonds: (\$800,000 + \$30,000) / (207,500 + 20,000) = \$830,000 / 227,500 = **\$3.65** (dilutive)

**Diluted EPS = \$3.65**

<MultipleChoice>

Bear Co. reported net income of \$750,000 for Year 1 and had 300,000 weighted average common shares outstanding. It declared and paid \$30,000 of dividends on nonconvertible preferred stock. All year, Bear also had 20,000 stock options outstanding with an exercise price of \$30 and \$1,000,000 of 5% bonds, issued at face in an earlier year and convertible into 40,000 shares of common stock. Bear's common stock had an average market price of \$40 for Year 1 and closed the year at \$48. Bear's income tax rate is 25%. What amount should Bear report as diluted EPS for Year 1?

- \$2.09
  > This adds the 40,000 conversion shares but not the \$37,500 of after-tax interest that conversion would have saved. The if-converted method adjusts both the numerator and the denominator.
- \$2.10
  > This adds all 20,000 option shares. The treasury stock method assumes the \$600,000 of exercise proceeds buy back 15,000 shares at the average price, so only 5,000 net shares are added.
- \$2.18
  > This buys back shares at the \$48 year-end price instead of the \$40 average price, which adds 7,500 net shares instead of 5,000. The treasury stock method uses the average market price for the period.
- [o] \$2.20
  > (\$750,000 - \$30,000 + \$37,500) ÷ (300,000 + 5,000 + 40,000) = \$757,500 ÷ 345,000 = \$2.20.

Basic EPS is (\$750,000 - \$30,000) ÷ 300,000 = \$2.40. The options add 5,000 net shares and nothing to income, and the bonds add \$37,500 of after-tax interest (\$1,000,000 × 5% × 0.75) and 40,000 shares, an incremental \$0.94 per share. Both are below \$2.40, so both are dilutive: \$757,500 ÷ 345,000 = \$2.196, which rounds to \$2.20.

</MultipleChoice>

## EPS Disclosure Requirements {/* #eps-disclosure-requirements */}

ASC 260 requires basic and diluted EPS on the face of the income statement for income from continuing operations and net income; EPS for discontinued operations, on the face of the income statement or in the notes; a **reconciliation** of the numerators and denominators of basic and diluted EPS; and a description of potentially dilutive securities that were excluded because they were antidilutive.
