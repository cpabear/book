---
uid: tcp-individual-compliance-and-tax-planning
---

# Individual Compliance and Tax Planning

## Introduction {/* #introduction */}

REG teaches the everyday parts of an individual return: filing status, dependents, gross income, and deductions. This chapter picks up the items that make a return nonroutine, the ones TCP expects you to handle when you prepare or review a return and when a client asks what to do before year end. We start with income items (equity compensation, the alternative minimum tax, the kiddie tax, imputed interest, and income earned abroad), then turn to the planning tools (benefit accounts, deductions, estimated taxes, and gifts of property). The year-end review that puts these tools to work, including the effect of changing tax law on timing, has its own chapter, [Year-End Tax Planning](./year-end-tax-planning.md).

Throughout, the chapter teaches the law as amended by the **One Big Beautiful Bill Act** (OBBBA, P.L. 119-21), enacted July 4, 2025. The provisions discussed here have been eligible for testing since July 1, 2026, unless the text says otherwise.

---

## Equity Compensation Awards {/* #equity-compensation-awards */}

Employers often pay key people in stock or in rights to buy stock. For each kind of award, three questions decide the tax result: when the employee has income, whether that income is ordinary or capital, and whether the alternative minimum tax (AMT) is affected.

### Incentive Stock Options (ISOs) {/* #incentive-stock-options-isos */}

An **incentive stock option** under IRC §422 gives an employee the right to buy company stock at a fixed exercise price. ISOs get the most favorable treatment in the Code: there is no regular tax when the option is granted or exercised. If the employee then holds the shares more than 2 years after the grant date and more than 1 year after the exercise date, the entire gain over the exercise price is long-term capital gain when the shares are sold.

The catch is the AMT. The **bargain element** at exercise (FMV minus exercise price) is an AMT adjustment in the year of exercise. If the employee sells too early (a **disqualifying disposition**), the favorable treatment is lost and the bargain element becomes ordinary compensation income.

| Event | Regular Tax | AMT |
|---|---|---|
| **Grant** | No income | No adjustment |
| **Exercise** | No income | Bargain element is a positive adjustment |
| **Qualifying disposition** | Sale price minus exercise price is long-term capital gain | AMT basis includes the bargain element, so AMT gain is smaller (a negative adjustment) |
| **Disqualifying disposition** | Bargain element (limited to the actual gain) is ordinary income; any excess is capital gain | No adjustment if the sale is in the same year as the exercise |

> **Example:** Polar Inc. grants Riley ISOs to buy 1,000 shares at \$20 per share. Two years later, when the stock trades at \$50, Riley exercises.
>
> - **At exercise:** Riley has no regular income. The \$30,000 bargain element ((\$50 - \$20) × 1,000) is a positive AMT adjustment that year.
> - **Qualifying sale:** Riley sells 18 months after exercise for \$70 per share. The \$50,000 gain ((\$70 - \$20) × 1,000) is long-term capital gain. For AMT, Riley's basis is \$50,000, so AMT gain is only \$20,000, a \$30,000 negative adjustment in the year of sale.
> - **Disqualifying sale instead:** Riley sells later in the year of exercise for \$70 per share. The \$30,000 bargain element is ordinary compensation income, and the remaining \$20,000 is short-term capital gain. Because the sale is in the same year as the exercise, there is no AMT adjustment.

<MultipleChoice id="q-e782mv">

On March 1, 2025, Polar Inc. grants its employee Riley incentive stock options to buy 1,000 shares at \$20 per share, the stock's value that day. Riley exercises the options on January 15, 2026, when the stock trades at \$50, and sells all 1,000 shares on February 1, 2027, for \$70 per share. What amount of ordinary income does Riley report for 2027?

- \$0
  > This treats the sale as a qualifying disposition because Riley held the shares more than 1 year after exercise. The shares must also be held more than 2 years after the grant, which would mean selling after March 1, 2027.
- \$20,000
  > This is the gain after exercise, (\$70 - \$50) × 1,000, which is long-term capital gain. In a disqualifying disposition, the ordinary income is the bargain element at exercise.
- [o] \$30,000
  > The sale is a disqualifying disposition, so the bargain element at exercise, (\$50 - \$20) × 1,000, is ordinary compensation income in the year of sale.
- \$50,000
  > This treats the whole gain as ordinary income. Only the bargain element is ordinary; the gain after exercise is capital gain, long-term here because Riley held the shares more than 1 year.

An ISO sale is a qualifying disposition only if the shares are held more than 2 years after the grant and more than 1 year after the exercise. Riley meets the 1-year test but sells a month before the 2-year test is met, so the sale is disqualifying. Riley reports the \$30,000 bargain element as ordinary income for 2027 and the remaining \$20,000 as long-term capital gain. For AMT, Riley had a \$30,000 positive adjustment in 2026 and now has an offsetting \$30,000 negative adjustment, because the AMT basis already includes the bargain element. Waiting one more month would have made all \$50,000 long-term capital gain.

</MultipleChoice>

<MultipleChoice id="q-bznm8x">

On March 1, 2026, Grizzly Inc. grants its employee Kim incentive stock options to buy 1,000 shares at \$20 per share, the stock's value that day. Kim exercises the options on June 1, 2026, when the stock trades at \$50, and sells all 1,000 shares on November 15, 2026, for \$40 per share. Kim has no other stock transactions in 2026. What is Kim's 2026 AMT adjustment from the options, and what amount of ordinary income does Kim report, respectively?

- [o] \$0; \$20,000
  > The sale is a disqualifying disposition in the year of exercise, so there is no AMT adjustment, and the ordinary income is the bargain element limited to the actual gain of \$20,000.
- \$0; \$30,000
  > This reports the full bargain element as ordinary income. In a disqualifying disposition, the ordinary income cannot exceed the actual gain on the sale, (\$40 - \$20) × 1,000.
- \$30,000; \$0
  > This applies the rule for an exercise when the shares are still held at year end. Kim sold the shares in 2026, a disqualifying disposition that produces ordinary income.
- \$30,000; \$20,000
  > This keeps the AMT adjustment for the exercise. When the disqualifying sale is in the same year as the exercise, there is no AMT adjustment.

Kim sells within 2 years of the grant and within 1 year of the exercise, so the sale is a disqualifying disposition. The bargain element at exercise is (\$50 - \$20) × 1,000 = \$30,000, but the ordinary income is limited to the actual gain, (\$40 - \$20) × 1,000 = \$20,000. That uses up the whole gain, so Kim has no capital gain or loss: the \$20,000 of ordinary income raises her basis to \$40,000, the amount realized. Because the exercise and the sale fall in the same year, the regular tax already reflects the income, and there is no AMT adjustment.

</MultipleChoice>

#### ISO Qualification Requirements {/* #iso-qualification-requirements */}

An option gets the treatment above only if it meets every requirement of §422; an option that fails one is taxed as a nonqualified option, described next. Most of the requirements concern the plan and are settled at grant: shareholders must approve the plan, the exercise price must be at least the stock's value on the grant date, the option must expire within 10 years, and it can pass to someone else only at death. Two requirements depend on the employee's own facts, so they are the ones to check when you prepare a return.

**Employment.** The holder must be an employee of the company (or its parent or a subsidiary) at all times from the grant until 3 months before the exercise, or 1 year before if the employee left because of disability. An option exercised later than that is taxed as a nonqualified option, so the bargain element is compensation income at exercise.

**The \$100,000 limit.** Options count as ISOs only to the extent that the stock first becoming exercisable for the employee in any calendar year is worth \$100,000 or less, measured at the grant date. Options over the limit, taken in the order granted, are nonqualified options.

> **Example:** Polar Inc. grants Riley options on 6,000 shares at \$25 per share, the stock's value that day, and all of them first become exercisable in 2027. The stock they cover is worth \$150,000 at grant, so the options on 4,000 shares (\$100,000) are ISOs and the options on the other 2,000 shares are nonqualified. If Riley exercises all of them when the stock trades at \$40, Riley reports \$30,000 of wages (2,000 × \$15) and has a \$60,000 AMT adjustment (4,000 × \$15).

<MultipleChoice id="q-qt8sbc">

On January 15, 2025, Kodiak Corp. grants its employee Emery options to buy 8,000 shares at \$20 per share, the stock's value that day. Kodiak designates all of them as incentive stock options, its plan meets the other requirements of §422, and all of the options first become exercisable on January 15, 2026. Emery exercises all of them on March 1, 2026, when the stock trades at \$32, and still holds the shares at year end. Emery has no other options from Kodiak. What amount of compensation income does Emery report for 2026, and what is Emery's AMT adjustment from the exercise, respectively?

- \$0; \$96,000
  > This treats every option as an ISO. ISO treatment covers only \$100,000 of stock, valued at grant, that first becomes exercisable in a year; the options over that amount are nonqualified.
- [o] \$36,000; \$60,000
  > The options on 5,000 shares (\$100,000 at the \$20 grant-date value) are ISOs, which give a \$60,000 AMT adjustment, and the other 3,000 are nonqualified, which give \$36,000 of wages.
- \$58,500; \$37,500
  > This measures the limit at the \$32 exercise-date value, which leaves only 3,125 shares as ISOs. The limit uses the stock's value on the grant date.
- \$96,000; \$0
  > This treats every option as nonqualified because the grant exceeds the limit. Only the options over the \$100,000 limit lose ISO treatment.

The stock covered by the options that first become exercisable in 2026 is worth 8,000 × \$20 = \$160,000 at grant. ISO treatment is limited to \$100,000 of that value, or 5,000 shares, so the options on the other 3,000 shares are nonqualified. The bargain element is \$32 - \$20 = \$12 per share. Emery reports 3,000 × \$12 = \$36,000 of wages for the nonqualified options, and Kodiak deducts the same amount. The ISOs produce no regular income, but because Emery still holds those shares at year end, their 5,000 × \$12 = \$60,000 bargain element is a positive AMT adjustment.

</MultipleChoice>

<MultipleChoice id="q-bvyjnb">

In 2025, Grizzly Inc. grants its employee Reese incentive stock options to buy 1,000 shares at \$20 per share, the stock's value that day. Reese resigns on March 31, 2027, to join another company, and exercises the options on September 1, 2027, when the stock trades at \$50. Reese is not disabled and still holds the shares at the end of 2027. How should Reese treat the \$30,000 bargain element for 2027?

- As a positive AMT adjustment, with no regular income
  > This is the treatment of an ISO exercise. An option exercised more than 3 months after employment ends is not taxed as an ISO, and Reese exercised about 5 months after resigning.
- As long-term capital gain when the shares are sold
  > This is the result of a qualifying ISO disposition, which requires an option that is still an ISO when exercised. Reese's option is taxed as a nonqualified option.
- As compensation income when the shares are sold
  > This is the timing of a disqualifying ISO disposition. A nonqualified option produces compensation income at exercise, not at the later sale.
- [o] As compensation income in the year of exercise
  > Because Reese exercised more than 3 months after leaving, the option is taxed as a nonqualified option, and the bargain element is compensation income in 2027.

An ISO holder must be an employee from the grant until 3 months before the exercise (1 year for an employee who leaves because of disability). Reese resigned on March 31 and exercised on September 1, about 5 months later, so the option is taxed as a nonqualified option. Reese reports (\$50 - \$20) × 1,000 = \$30,000 of compensation income for 2027, takes a \$50,000 basis in the shares, and starts the holding period at exercise. There is no AMT adjustment, because the income is already in regular taxable income. Exercising within 3 months after leaving would have kept ISO treatment.

</MultipleChoice>

### Nonqualified Stock Options (NQSOs) {/* #nonqualified-stock-options-nqsos */}

Any option that does not meet the ISO rules is a **nonqualified stock option**. NQSOs are simpler and less generous. When the option has no readily ascertainable value at grant (the usual case), nothing happens at grant. At exercise, the bargain element is ordinary compensation income, reported as wages and subject to withholding and FICA, and the employer deducts the same amount. The employee's basis in the shares is their FMV at exercise, and the holding period starts then, so any later gain or loss is capital.

If Riley's options above had been NQSOs, Riley would report \$30,000 of wages at exercise. A later sale at \$70 per share would produce \$20,000 of capital gain, long-term if Riley held the shares more than 1 year after exercise.

<MultipleChoice id="q-2nyhf7">

Kodiak Corp. grants its employee Casey nonqualified stock options, which have no readily ascertainable value, to buy 1,000 shares at \$15 per share, the stock's value on the grant date. Casey exercises the options in 2026, when the stock trades at \$45 per share, and sells the shares 14 months later for \$40 per share. What total amount of compensation income does Casey report, and what compensation deduction does Kodiak take, respectively?

- \$0; \$0
  > This gives the options ISO treatment: no income at exercise and no deduction for the employer. A nonqualified option produces wages at exercise and a matching deduction.
- \$25,000; \$25,000
  > This measures the compensation at the sale (\$40 - \$15 per share). Compensation is fixed at exercise, and the later \$5,000 decline is a capital loss.
- \$30,000; \$0
  > This denies Kodiak a deduction, which is the rule for an ISO. With a nonqualified option, the employer deducts the amount the employee reports as wages.
- [o] \$30,000; \$30,000
  > Casey reports the \$30,000 bargain element, (\$45 - \$15) × 1,000, as wages at exercise, and Kodiak deducts the same amount.

With no readily ascertainable value at grant, a nonqualified option produces nothing until exercise. At exercise, Casey has \$30,000 of wages, subject to withholding and FICA, and Kodiak deducts \$30,000 in the same year. Casey's basis in the shares is their \$45,000 value at exercise, and the holding period starts then, so the sale 14 months later for \$40,000 produces a \$5,000 long-term capital loss. The decline after exercise does not reduce the compensation already reported.

</MultipleChoice>

<MultipleChoice id="q-u3gqzt">

In March 2024, Panda Industries grants its employee Emery nonqualified stock options, which have no readily ascertainable value, to buy 1,000 shares at \$10 per share. Emery exercises the options on May 1, 2026, when the stock trades at \$25 per share, and sells all 1,000 shares on January 4, 2027, for \$32 per share. What gain does Emery report on the sale in 2027?

- \$7,000 long-term capital gain
  > This starts the holding period at the grant in 2024. For shares acquired with a nonqualified option, the holding period starts at exercise, and Emery held them about 8 months.
- [o] \$7,000 short-term capital gain
  > Emery's basis is the \$25,000 value at exercise, so the gain is \$32,000 - \$25,000, and the shares were held for only about 8 months after exercise.
- \$22,000 short-term capital gain
  > This uses the \$10 exercise price as basis. The \$15,000 bargain element was taxed as wages at exercise, so it is part of Emery's basis.
- \$22,000 ordinary income
  > This treats the whole gain over the exercise price as compensation at the sale. A nonqualified option produces compensation at exercise; later gain is capital gain.

At exercise in 2026, Emery reports the \$15,000 bargain element, (\$25 - \$10) × 1,000, as wages, and the shares take a \$25,000 basis, their value at exercise. The holding period starts on May 1, 2026, not at the grant, so the January 4, 2027, sale is short-term. The gain is \$32,000 - \$25,000 = \$7,000 of short-term capital gain, taxed at ordinary rates. Holding the shares until after May 1, 2027, would have made the gain long-term.

</MultipleChoice>

### Restricted Stock and Restricted Stock Units (RSUs) {/* #restricted-stock-and-restricted-stock-units-rsus */}

**Restricted stock** is stock the employee receives now but can forfeit until a vesting condition is met, such as staying with the company for three years. Under §83, the employee has ordinary income when the stock vests, equal to its FMV at vesting minus anything the employee paid. A **restricted stock unit (RSU)** is only a promise to deliver shares later, so the employee has ordinary income when the shares are delivered.

The **§83(b) election** lets a holder of restricted stock (not RSUs) recognize the income at grant instead. It must be filed within **30 days** after the stock is transferred. The election is a bet that the stock will rise: the ordinary income is locked in at the low grant-date value, later appreciation is capital gain, and the capital gain holding period starts at grant. The risk is forfeiture. If the employee leaves before vesting and forfeits the shares, no deduction is allowed for the income already reported. The only loss allowed is a capital loss for whatever the employee paid for the shares and did not get back.

With or without the election, the employee's basis in the shares is the amount paid for them plus the ordinary income reported, and the capital gain holding period starts on the date that income is recognized: at grant with the election, at vesting without it.

> **Example:** Bear Co. grants Casey 1,000 restricted shares worth \$5 each, vesting in three years. At vesting the shares are worth \$40, and Casey sells them two years after vesting for \$60.
>
> | Item | No Election | §83(b) Election |
> |---|---|---|
> | Ordinary income at grant | \$0 | \$5,000 |
> | Ordinary income at vesting | \$40,000 | \$0 |
> | Basis in shares | \$40,000 | \$5,000 |
> | Long-term capital gain on sale | \$20,000 | \$55,000 |
> | **Total income** | **\$60,000** | **\$60,000** |
>
> Total income is the same either way. The election converts \$35,000 of ordinary income into long-term capital gain. The price is paying tax on \$5,000 at grant, with no deduction if Casey later forfeits the shares.

<MultipleChoice id="q-42esmm">

On March 1, 2026, Grizzly Inc. transfers 2,000 restricted shares to its employee Jamie, who pays \$1 per share. The shares are worth \$8 each that day and vest on March 1, 2028, if Jamie is still employed. Jamie files a timely §83(b) election. The shares are worth \$25 each when they vest, and Jamie sells all of them on June 1, 2029, for \$30 per share. What amount of long-term capital gain does Jamie report on the sale?

- \$10,000
  > This ignores the election. Without it, Jamie would report \$48,000 of ordinary income at vesting and take a \$50,000 basis, leaving \$10,000 of gain. The election fixed the ordinary income at grant instead.
- [o] \$44,000
  > Jamie's basis is the \$2,000 paid plus the \$14,000 of ordinary income reported at grant, or \$16,000, so the gain is \$60,000 - \$16,000. The holding period began at grant, so the gain is long-term.
- \$46,000
  > This uses only the \$14,000 of income reported at grant as basis and leaves out the \$2,000 Jamie paid for the shares.
- \$58,000
  > This uses only the \$2,000 Jamie paid as basis. The \$14,000 of ordinary income Jamie reported at grant is also part of basis, or it would be taxed twice.

The §83(b) election makes Jamie report ordinary income at grant equal to the shares' value less the amount paid: (\$8 - \$1) × 2,000 = \$14,000. Nothing is reported at vesting. Jamie's basis is the amount paid plus the income reported, \$2,000 + \$14,000 = \$16,000, and the holding period starts at grant, so the sale for \$60,000 produces \$44,000 of long-term capital gain. Over the whole period Jamie reports \$58,000 of income (the \$60,000 sale price less the \$2,000 paid), but only \$14,000 of it is ordinary income.

</MultipleChoice>

<MultipleChoice id="q-cu477d">

On April 1, 2026, Polar Inc. transfers 1,000 restricted shares to its employee Casey, who pays \$2 per share. The shares are worth \$12 each that day and vest on April 1, 2029, if Casey is still employed. Casey files a timely §83(b) election. In 2027, Casey resigns before the shares vest and forfeits them, and Polar returns nothing. What amount of loss can Casey deduct for 2027?

- \$0
  > This assumes nothing is deductible after a forfeiture. The election denies a deduction for the income Casey reported, but the amount Casey paid for the shares is still deductible as a capital loss.
- [o] \$2,000
  > The loss is limited to the \$2,000 Casey paid for the shares. No deduction is allowed for the \$10,000 of ordinary income reported under the election.
- \$10,000
  > This deducts the ordinary income Casey reported at grant. The forfeiture rule for §83(b) elections allows no deduction for that income.
- \$12,000
  > This uses Casey's full basis, the \$2,000 paid plus the \$10,000 of income reported. Only the amount paid and not returned can be deducted after a forfeiture.

The election made Casey report (\$12 - \$2) × 1,000 = \$10,000 of ordinary income for 2026, giving a \$12,000 basis. On forfeiture, the regulations allow a loss only for the amount paid less any amount received back: \$2,000, a capital loss. The \$10,000 of income reported under the election produces no deduction, which is the price of the bet the election makes. The election is safest when the grant-date value is low and the employee expects to stay until vesting.

</MultipleChoice>

### Employee Stock Purchase Plans (ESPPs) {/* #employee-stock-purchase-plans-espps */}

An **employee stock purchase plan** under §423 lets nearly all employees buy company stock through payroll deductions at up to a 15% discount. Many plans set the price at 85% of the lower of the stock's value on the first day of the offering period (the grant date) and its value on the purchase date. Like an ISO, a qualified ESPP produces no income at grant or purchase, but unlike an ISO, it creates no AMT adjustment. The tax comes at the sale, and it turns on the ISO holding periods: more than 2 years after the grant date and more than 1 year after the purchase.

- **Qualifying disposition:** ordinary income is the lesser of the actual gain over the price paid or the discount measured at the grant date (the grant-date value minus the price figured as if the purchase had been made that day). The rest of the gain is long-term capital gain, and the employer gets no deduction.
- **Disqualifying disposition:** ordinary income is the full discount at purchase (the value at purchase minus the price paid), even if the shares are later sold for less; unlike an ISO, there is no limit to the actual gain. Basis becomes the value at purchase, so any later change is capital gain or loss, and the employer deducts the ordinary income.

> **Example:** On January 1, 2026, the first day of an offering period under Bear Co.'s plan, the stock trades at \$20. On June 30, 2026, when the stock trades at \$30, Casey buys 1,000 shares at \$17 (85% of \$20).
>
> - **Qualifying sale:** Casey sells on March 1, 2028, for \$40 per share. Ordinary income is the lesser of the \$23,000 gain or the \$3,000 grant-date discount, so \$3,000. Basis becomes \$20,000, and the other \$20,000 is long-term capital gain.
> - **Disqualifying sale:** Casey sells on December 1, 2026, for \$40 per share. Ordinary income is the \$13,000 discount at purchase ((\$30 - \$17) × 1,000), and the other \$10,000 is short-term capital gain.

<MultipleChoice id="q-mnaeuw">

Grizzly Inc.'s employee stock purchase plan meets the requirements of §423 and sets the price at 85% of the lower of the stock's value on the first day of the offering period and its value on the purchase date. The offering period begins on July 1, 2025, when the stock trades at \$50, and on December 31, 2025, when it trades at \$40, Jamie buys 1,000 shares for \$34 per share. Jamie sells all 1,000 shares on August 1, 2027, for \$45 per share. What amount of ordinary income does Jamie report for 2027?

- \$0
  > This treats a qualifying ESPP sale like a qualifying ISO sale, with all of the gain capital. A qualifying ESPP disposition still produces ordinary income for the discount.
- \$6,000
  > This is the discount at purchase, (\$40 - \$34) × 1,000, which measures ordinary income in a disqualifying disposition. Jamie's sale is qualifying, so the discount is measured at the grant date.
- [o] \$7,500
  > The grant-date discount, \$50 - (85% × \$50) = \$7.50 per share, is less than the \$11 gain per share, so \$7,500 is ordinary income.
- \$11,000
  > This treats the entire gain over the price paid as ordinary income. Only the lesser of the gain or the grant-date discount is ordinary; the rest is long-term capital gain.

Jamie held the shares more than 2 years after the July 1, 2025, grant date and more than 1 year after the December 31, 2025, purchase, so the sale is a qualifying disposition. Ordinary income is the lesser of the actual gain, \$45,000 - \$34,000 = \$11,000, or the discount at the grant date figured as if Jamie had bought that day, (\$50 - \$42.50) × 1,000 = \$7,500. Jamie reports \$7,500 of ordinary income, takes a \$41,500 basis, and reports \$3,500 of long-term capital gain. Grizzly gets no deduction.

</MultipleChoice>

<MultipleChoice id="q-74qz37">

Under Panda Industries' §423 employee stock purchase plan, Harper buys 1,000 shares on June 30, 2026, for \$34 per share, 85% of the stock's \$40 value on January 1, 2026, the first day of the offering period. The stock trades at \$50 on the purchase date. Harper sells all 1,000 shares on October 1, 2026, for \$44 per share. What amounts of ordinary income and capital gain (loss) does Harper report for 2026, respectively?

- \$0; \$10,000
  > This treats the whole gain as capital gain. An ESPP sale produces ordinary income for the discount, and a sale this soon after purchase uses the full discount at purchase.
- \$6,000; \$4,000
  > This applies the rule for a qualifying disposition. Harper sold within 1 year after the purchase and 2 years after the grant, so the sale is disqualifying.
- \$10,000; \$0
  > This limits the ordinary income to the actual gain, the rule for a disqualifying ISO disposition. An ESPP has no such limit.
- [o] \$16,000; (\$6,000)
  > The \$16,000 discount at purchase, (\$50 - \$34) × 1,000, is ordinary income. It raises basis to \$50,000, so the sale for \$44,000 produces a \$6,000 capital loss.

Harper sold 3 months after the purchase, so the sale is a disqualifying disposition. Ordinary income is the value at purchase minus the price paid, (\$50 - \$34) × 1,000 = \$16,000, reported as wages for 2026 and deductible by Panda. Harper's basis is \$34,000 + \$16,000 = \$50,000, so the sale for \$44,000 produces a \$6,000 short-term capital loss. Unlike a disqualifying ISO disposition, the ordinary income is not limited to the \$10,000 actual gain, so the decline after purchase becomes a capital loss rather than a reduction in compensation.

</MultipleChoice>

---

## Alternative Minimum Tax (AMT) {/* #alternative-minimum-tax-amt */}

The AMT is a second tax computation that runs alongside the regular one. It starts from regular taxable income, adds back certain deductions and exclusions, subtracts a large exemption, and applies a two-rate schedule. If the resulting **tentative minimum tax** is higher than the regular tax, the difference is owed as AMT. TCP expects you to recall which items enter **alternative minimum taxable income (AMTI)** and to follow the computation.

### The Computation {/* #the-computation */}

| Step | Amount |
|---|---|
| Regular taxable income | Starting point |
| Plus or minus: AMT adjustments | Timing and deduction differences (can be negative) |
| Plus: Tax preference items | Always positive |
| **Equals: AMTI** | |
| Less: Exemption | Reduced by 50% of AMTI above the phase-out threshold |
| Times: AMT rates | 26% and 28%; long-term capital gains and qualified dividends keep their regular rates |
| **Equals: Tentative minimum tax** | |
| Less: Regular tax | |
| **Equals: AMT** | If positive |

OBBBA made the larger TCJA exemption permanent but made it disappear faster at high incomes. Starting in 2026, the exemption is reduced by 50 cents (previously 25 cents) for each dollar of AMTI above the phase-out threshold, and the threshold was reset to \$500,000 (\$1,000,000 for joint filers) for 2026, indexed starting in 2027 (\$515,950 and \$1,031,900 for 2027). The exemption amounts are indexed (for 2026, \$90,100 single and \$140,200 joint; for 2027, \$93,000 and \$144,700). The faster phase-out means a large ISO exercise is more likely to trigger AMT than it was in 2025.

<MultipleChoice id="q-7edvk3">

In 2026, Morgan, who files as single and takes the \$16,100 standard deduction, has regular taxable income of \$180,000 and regular income tax of \$35,800. During the year, Morgan exercises incentive stock options with a \$90,000 bargain element and still holds the shares at year end, and Morgan receives \$10,000 of tax-exempt interest on private activity bonds issued in 2020. Morgan has no capital gains or qualified dividends. For 2026, the AMT exemption for a single filer is \$90,100, reduced by 50% of AMTI above \$500,000, and all of Morgan's AMT base is taxed at 26%. What is Morgan's AMT for 2026?

- \$0
  > This leaves out the \$90,000 ISO bargain element. Without it, the tentative minimum tax (\$30,160) would be below the regular tax, but the bargain element is an AMT adjustment in the year of exercise.
- \$13,574
  > This leaves out the standard deduction, which is not allowed for AMT and must be added back to regular taxable income.
- \$15,160
  > This leaves out the private activity bond interest. It is exempt from regular tax but is a tax preference item for AMT.
- [o] \$17,760
  > AMTI is \$296,100, and the tentative minimum tax is 26% × (\$296,100 - \$90,100) = \$53,560, which exceeds the \$35,800 regular tax by \$17,760.

AMTI starts with regular taxable income of \$180,000 and adds back the \$16,100 standard deduction, the \$90,000 ISO bargain element, and the \$10,000 of private activity bond interest, for \$296,100. That is below \$500,000, so the full \$90,100 exemption applies, leaving an AMT base of \$206,000. The tentative minimum tax is 26% × \$206,000 = \$53,560, and the AMT is the excess over regular tax: \$53,560 - \$35,800 = \$17,760. Because the ISO adjustment is a timing difference, and the add-backs that are not would not have created any AMT on their own, the whole \$17,760 becomes a minimum tax credit Morgan can use in later years.

</MultipleChoice>

<MultipleChoice id="q-ghvphv">

In 2026, Robin, who files as single and takes the \$16,100 standard deduction, has regular taxable income of \$283,900 and regular income tax of \$68,100. During the year, Robin exercises incentive stock options with a \$100,000 bargain element and still holds the shares at year end. Robin has no other AMT adjustments or preferences and no capital gains or qualified dividends. For 2026, the AMT exemption for a single filer is \$90,100, reduced by 50% of AMTI above \$500,000, and the tentative minimum tax is 26% of the first \$244,500 of the AMT base (AMTI less the exemption) plus 28% of the rest. What is Robin's AMT for 2026?

- \$0
  > This treats \$500,000 as the point where the AMT begins. That is only where the exemption starts to phase out; AMT is owed whenever the tentative minimum tax exceeds the regular tax.
- \$9,274
  > This leaves out the \$16,100 standard deduction, which is not allowed for AMT and must be added back to regular taxable income.
- \$12,474
  > This taxes the whole \$309,900 AMT base at 26%. The part of the base above \$244,500 is taxed at 28%.
- [o] \$13,782
  > The tentative minimum tax is 26% × \$244,500 + 28% × \$65,400 = \$81,882, which exceeds the \$68,100 regular tax by \$13,782.

AMTI is \$283,900 + \$16,100 standard deduction + \$100,000 bargain element = \$400,000. That is below \$500,000, so the full \$90,100 exemption applies, and the AMT base is \$309,900. The first \$244,500 is taxed at 26% (\$63,570) and the remaining \$65,400 at 28% (\$18,312), for a tentative minimum tax of \$81,882. The AMT is \$81,882 - \$68,100 = \$13,782, and the part caused by the ISO exercise becomes a minimum tax credit for later years.

</MultipleChoice>

### Common Adjustments and Preferences {/* #common-adjustments-and-preferences */}

| Item | AMT Treatment |
|---|---|
| ISO bargain element at exercise | **Add** (adjustment) |
| State and local taxes deducted as an itemized deduction | **Add back** |
| Standard deduction | **Add back** (not allowed for AMT) |
| Interest on private activity bonds | **Add** (preference item) |
| Depreciation | **Adjust** for the difference between regular and AMT methods; the adjustment turns negative in later years |
| Gain on a later sale of ISO stock | **Subtract** the difference, because AMT basis is higher |

Most AMT adjustments are timing differences. AMT paid because of them creates a **minimum tax credit** that can reduce regular tax in later years, which softens the cost of an ISO exercise.

:::tip[Exam Tip]

The ISO bargain element is the most commonly tested AMT adjustment. When a question mentions an ISO exercise, check the AMT consequences in the year of exercise and again in the year of sale.

:::

<MultipleChoice id="q-jsddxz">

Morgan, who files as single, exercises incentive stock options in 2026 and still holds the shares at year end. The bargain element at exercise is \$100,000. Morgan's 2026 regular taxable income is \$420,000, after \$55,000 of itemized deductions made up of \$40,000 of state and local taxes and \$15,000 of charitable contributions, and Morgan has no other AMT adjustments or preferences. For 2026, the AMT exemption for a single filer is \$90,100, reduced by 50% of AMTI above \$500,000. What is Morgan's AMT exemption for 2026?

- [o] \$60,100
  > AMTI is \$420,000 + \$40,000 + \$100,000 = \$560,000, which is \$60,000 over the threshold. The exemption falls by 50% of that excess, or \$30,000.
- \$75,100
  > This reduces the exemption by 25 cents per dollar, the rule before 2026. OBBBA doubled the phase-out rate to 50 cents starting in 2026.
- \$80,100
  > This leaves out the \$40,000 of state and local taxes, which are not deductible for AMT and must be added back. AMTI of \$520,000 would cut the exemption by only \$10,000.
- \$90,100
  > This leaves out the ISO bargain element. It is an AMT adjustment in the year of exercise even though it is not regular income, and it pushes AMTI over the threshold.

AMTI starts with regular taxable income of \$420,000, adds back the \$40,000 of state and local taxes deducted for regular tax, and adds the \$100,000 ISO bargain element, for \$560,000. The charitable contributions are deductible for AMT too, so they stay out. The exemption is \$90,100 - 50% × (\$560,000 - \$500,000) = \$60,100. A large ISO exercise both creates AMTI and shrinks the exemption, which is why the faster phase-out makes AMT more likely after a big exercise.

</MultipleChoice>

<MultipleChoice id="q-fp4smh">

A taxpayer who files as single computes alternative minimum taxable income for 2026. Which of the following items is a negative adjustment in that computation?

- Taking the standard deduction instead of itemizing
  > This is a positive adjustment. The standard deduction is not allowed for AMT, so it is added back to regular taxable income.
- Receiving interest on private activity bonds issued in 2020
  > This is a tax preference item, and preferences are always added. The interest is exempt from regular tax but not from the AMT.
- Exercising ISOs and holding the shares at year end
  > This is a positive adjustment. The bargain element is added to AMTI in the year of exercise when the shares are still held at year end.
- [o] Selling ISO stock acquired by an exercise in 2024
  > The AMT basis of the stock includes the bargain element added in 2024, so the AMT gain is smaller than the regular gain, and the difference is subtracted.

Most adjustments add to regular taxable income, and preference items always do. An adjustment turns negative when an earlier timing difference reverses. Shares acquired by exercising an ISO have a higher basis for AMT, because the bargain element was added to AMTI in the year of exercise, so when they are sold in a later year the AMT gain is smaller and the difference is subtracted. Depreciation adjustments reverse the same way in an asset's later years.

</MultipleChoice>

### The Minimum Tax Credit {/* #the-minimum-tax-credit */}

AMT is not always a permanent cost. The items that create it come in two kinds. **Deferral items**, such as the ISO bargain element and the depreciation adjustment, change only when income is taxed, so they reverse in later years. **Exclusion items**, such as the add-backs for the standard deduction and for state and local taxes, and the preference for private activity bond interest, never reverse. AMT caused by deferral items becomes a **minimum tax credit**; AMT caused by exclusion items is never recovered. To measure the credit, recompute the AMT counting only the exclusion items. The credit is the actual AMT minus that amount.

The credit carries forward indefinitely, with no carryback. In a later year it reduces regular tax, but only by the amount that regular tax exceeds that year's tentative minimum tax, so using it can never create AMT. Whatever is not used keeps carrying forward. The sale of ISO shares often frees up credit, because the negative adjustment in the year of sale lowers the tentative minimum tax.

> **Example:** Riley pays \$12,000 of AMT for 2026, all of it caused by an ISO exercise, so the whole \$12,000 becomes a credit. In 2027, Riley's regular tax is \$46,000 and tentative minimum tax is \$41,000. Riley uses \$5,000 of the credit, pays \$41,000, and carries the other \$7,000 to 2028.

<MultipleChoice id="q-9hef92">

Kim paid \$9,000 of AMT for 2026, all of it caused by exercising incentive stock options, and had no earlier minimum tax credit. For 2027, Kim's regular income tax is \$52,000, her tentative minimum tax is \$48,500, and she has no other credits. Kim still holds the ISO shares at the end of 2027. What amount of minimum tax credit does Kim carry forward to 2028?

- \$0
  > This uses the entire \$9,000 credit in 2027. The credit can reduce regular tax only down to the tentative minimum tax, which allows \$3,500 this year.
- \$3,500
  > This is the credit Kim uses in 2027, the excess of her regular tax over her tentative minimum tax. The question asks what remains for 2028.
- [o] \$5,500
  > Kim uses \$3,500, the excess of her \$52,000 regular tax over her \$48,500 tentative minimum tax, and carries the remaining \$5,500 forward.
- \$9,000
  > This assumes the credit cannot be used until the ISO shares are sold. It can be used in any later year in which regular tax exceeds the tentative minimum tax.

All of Kim's 2026 AMT came from the ISO exercise, a deferral item, so all \$9,000 becomes a minimum tax credit. In 2027, the credit can reduce regular tax only to the tentative minimum tax: \$52,000 - \$48,500 = \$3,500. Kim pays \$48,500 for 2027, and \$9,000 - \$3,500 = \$5,500 carries forward with no time limit. A later sale of the shares, which lowers the tentative minimum tax, would let her use more of it.

</MultipleChoice>

<MultipleChoice id="q-r77yjp">

Alex owes AMT for 2026. Which of the following items, to the extent it causes the AMT, creates a minimum tax credit that Alex can use in later years?

- The add-back of state and local income taxes
  > State and local taxes are never deductible for AMT, so the add-back is an exclusion item. It never reverses, and AMT it causes is not recovered.
- The add-back of the standard deduction
  > The standard deduction is permanently disallowed for AMT. It is an exclusion item, so AMT it causes creates no credit.
- Interest on private activity bonds issued in 2020
  > This preference never reverses, because the interest is never taxed for regular tax. It is an exclusion item, so AMT it causes creates no credit.
- [o] The AMT depreciation adjustment on equipment
  > AMT depreciation on some property is slower, and the adjustment reverses in the asset's later years. As a deferral item, AMT it causes becomes a minimum tax credit.

The minimum tax credit gives back AMT that only changes when income is taxed. Deferral items, such as depreciation and the ISO bargain element, reverse in later years, so AMT they cause becomes a credit against later regular tax. Exclusion items, including the disallowed standard deduction, state and local taxes, and private activity bond interest, never reverse, so AMT they cause is a permanent cost.

</MultipleChoice>

---

## Tax on a Child's Unearned Income (Kiddie Tax) {/* #tax-on-a-childs-unearned-income-kiddie-tax */}

Parents in high brackets have an obvious incentive to move investment assets to their children, whose income would otherwise be taxed at the lowest rates. The **kiddie tax** under §1(g) blocks most of that benefit by taxing a child's net unearned income at the parent's marginal rate.

The kiddie tax applies to a child who, at the end of the year:

1. Is under age 18, or is age 18 or a full-time student age 19 through 23 whose earned income does not exceed half of the child's own support,
2. Has at least one living parent,
3. Does not file a joint return, and
4. Has unearned income above the threshold (\$2,700 for 2026 and \$2,800 for 2027, indexed).

The child's unearned income (interest, dividends, capital gains, and other investment income) is split into three layers. The first layer is offset by the child's standard deduction, the second is taxed at the child's own rates, and everything above that is **net unearned income** taxed at the parent's rate. Each of the first two layers is \$1,350 for 2026 (\$1,400 for 2027). Earned income, such as wages from a summer job, is always taxed at the child's rates.

> **Example:** Dana's 16-year-old child has \$5,000 of taxable interest and no other income in 2026. The first \$1,350 is offset by the child's standard deduction, the next \$1,350 is taxed at the child's rate, and the remaining \$2,300 of net unearned income is taxed at Dana's marginal rate. If the child's rate is 10% and Dana's is 32%, the child's tax is 10% × \$1,350 = \$135 plus 32% × \$2,300 = \$736, a total of \$871.

The child normally reports the kiddie tax on the child's own return (Form 8615). If the child's only income is interest and dividends below an indexed ceiling, the parent can instead elect to include it on the parent's return (Form 8814), which avoids a separate return but can raise the parent's AGI and shrink the parent's AGI-based benefits.

Because the kiddie tax reaches only current income, gifts to children work better when the property produces little current income: growth stock that will not be sold until the child is older, or tax-exempt bonds. Accounts that defer income, such as a 529 plan or a Trump account (see [Personal Financial Planning](/tcp/personal-financial-planning)), avoid the kiddie tax while the money stays in the account.

<MultipleChoice id="q-x8g9kt">

In 2027, Dana's 15-year-old child has \$6,000 of taxable interest from bonds the child's grandparents gave the child, and no other income. Dana's marginal rate is 35%, and the child's own rate is 10%. For 2027, the child's standard deduction is \$1,400, and the kiddie tax reaches unearned income above \$2,800. What is the child's 2027 income tax?

- \$460
  > This taxes all \$4,600 of taxable income at the child's 10% rate and ignores the kiddie tax. The child is under 18 and has a living parent, so unearned income above \$2,800 is taxed at Dana's rate.
- \$1,120
  > This is only the tax on the \$3,200 of net unearned income at Dana's 35% rate. The child also owes 10% on the \$1,400 layer taxed at the child's own rate.
- [o] \$1,260
  > The first \$1,400 is offset by the standard deduction, the next \$1,400 is taxed at 10% (\$140), and the remaining \$3,200 is taxed at 35% (\$1,120).
- \$1,610
  > This taxes everything above the standard deduction at Dana's rate. Only unearned income above \$2,800 is net unearned income; the layer between \$1,400 and \$2,800 is taxed at the child's rate.

The child's \$6,000 of interest splits into three layers: \$1,400 offset by the child's standard deduction, \$1,400 taxed at the child's 10% rate (\$140), and \$3,200 of net unearned income taxed at Dana's 35% rate (\$1,120). The child's tax is \$1,260. Who gave the child the bonds does not matter; the kiddie tax looks at the child's age and support, whether a parent is living, and the amount of unearned income.

</MultipleChoice>

<MultipleChoice id="q-4nsgpw">

Each of the following children has \$6,000 of interest income in 2026, no other unearned income, and two living parents. Ages are at the end of 2026. Which child is subject to the kiddie tax for 2026?

- [o] A 17-year-old whose wages exceed half of her support
  > A child under 18 at year end is subject to the kiddie tax whatever her earned income. The support test applies only to children who are 18 and to full-time students 19 through 23.
- An 18-year-old whose wages exceed half of her support
  > At 18, the kiddie tax applies only if the child's earned income does not exceed half of her support. Her wages exceed that, so her income is taxed at her own rates.
- A 20-year-old who attends college part-time
  > A child 19 through 23 is covered only if a full-time student. A 20-year-old who studies part-time is outside the kiddie tax.
- A 16-year-old who files a joint return with her spouse
  > A child who files a joint return is not subject to the kiddie tax, even if under 18.

The kiddie tax applies to a child who is under 18 at the end of the year, or who is 18 or a full-time student 19 through 23 and whose earned income does not exceed half of the child's own support, provided a parent is living, the child does not file a joint return, and unearned income exceeds the \$2,700 threshold for 2026. The 17-year-old meets these conditions; her wages do not matter at her age, although they are taxed at her own rates. The 18-year-old supports herself with earnings, the 20-year-old is not a full-time student, and the 16-year-old files jointly.

</MultipleChoice>

### The Parent's Election {/* #the-parents-election */}

A child who owes the kiddie tax normally files a return with Form 8615. For a child with modest investment income, a parent can skip that return by electing to report the child's income on the parent's own return (Form 8814). The election is available only if:

- the child is under 19 at the end of the year, or under 24 if a full-time student;
- the child's only income is interest and dividends, including capital gain distributions;
- the child's gross income is more than \$1,350 but less than \$13,500 for 2026 (10 times the base amount);
- no estimated tax was paid and no tax was withheld for the child; and
- the child does not file a joint return.

The arithmetic follows the same layers. The parent adds the child's income above \$2,700 to the parent's own gross income, where it is taxed at the parent's rates, and adds a separate tax of 10% of the child's income between \$1,350 and \$2,700 (at most \$135 for 2026). The first \$1,350 stays tax free.

For interest income, the tax usually comes out the same as on the child's return, so the cost of the election lies elsewhere. The amount added raises the parent's AGI, which can shrink AGI-based deductions and credits and add to the net investment income tax. And qualified dividends that might be taxed at 0% on the child's return bear the 10% tax instead.

> **Example:** If Dana makes the election for the child in the example above, Dana adds \$5,000 - \$2,700 = \$2,300 to Dana's own income, taxed at 32% (\$736), plus \$135 of tax on the middle layer. The total, \$871, is the same as on the child's return, but Dana's AGI rises by \$2,300.

<MultipleChoice id="q-m4snwh">

In 2026, Dana's 12-year-old child has \$9,000 of taxable interest from corporate bonds and no other income, and no tax was withheld or paid for the child. Dana, whose marginal rate is 32%, elects to report the child's interest on Dana's own return. For 2026, the kiddie tax base amount is \$1,350. By how much does the election increase Dana's federal income tax?

- \$2,016
  > This taxes only the \$6,300 above \$2,700 at Dana's rate. The election also adds a tax of 10% on the child's income between \$1,350 and \$2,700, or \$135.
- [o] \$2,151
  > Dana adds \$6,300 to income, taxed at 32% (\$2,016), plus 10% of the \$1,350 middle layer (\$135).
- \$2,448
  > This taxes everything above the first \$1,350 at Dana's rate, 32% × \$7,650. The layer between \$1,350 and \$2,700 bears only the 10% tax.
- \$2,880
  > This taxes all \$9,000 at Dana's rate. The first \$1,350 is tax free, and the next \$1,350 bears only 10%.

The child qualifies for the election: under 19, interest as the only income, gross income between \$1,350 and \$13,500, and no withholding or estimated payments. Dana adds \$9,000 - \$2,700 = \$6,300 to Dana's own income, taxed at 32% (\$2,016), and adds 10% × \$1,350 = \$135, for \$2,151. That equals the tax the child would have owed on the child's own return, but Dana's AGI is \$6,300 higher, which can cost Dana AGI-based benefits.

</MultipleChoice>

---

## Imputed Interest on Below-Market Loans {/* #imputed-interest-on-below-market-loans */}

When a lender charges less than market interest, the borrower receives something of value: the use of money at a discount. **Section 7872** makes that benefit visible. It treats the lender as charging interest at the **applicable federal rate (AFR)** and treats the forgone interest as transferred from the lender to the borrower and then paid back as interest. What the first transfer is called depends on the relationship:

| Loan | Deemed Transfer to Borrower | Lender Reports | Borrower Reports |
|---|---|---|---|
| **Gift loan** (for example, parent to child) | Gift | Interest income | Deemed interest paid, deductible only if it qualifies (investment or home mortgage interest) |
| **Compensation-related loan** (employer to employee) | Compensation | Interest income, plus a deduction for the compensation | Compensation income, plus deemed interest paid as above |
| **Corporation-to-shareholder loan** | Dividend (to the extent of E&P) | Interest income, with no deduction for the dividend | Dividend income, plus deemed interest paid as above |

> **Example:** Grizzly Inc. lends its employee Quinn \$100,000 interest-free, payable on demand, when the AFR is 4%. For the year, Grizzly Inc. is treated as paying Quinn \$4,000 of compensation (which it deducts) and receiving \$4,000 of interest income. Quinn reports \$4,000 of compensation income and is treated as paying \$4,000 of interest, which is nondeductible personal interest unless the loan qualifies as investment or home mortgage debt.

Small loans are exempt, and gift loans of \$100,000 or less get relief tied to the borrower's investment income. Those exceptions, term loans, and seller-financed sales are covered in [Related Party Transactions](/tcp/property-transactions/related-party-transactions).

<MultipleChoice id="q-sb8jr6">

On January 1, 2026, Bear Co. lends \$200,000 to Alex, its sole shareholder, interest-free and payable on demand. Alex uses the money to buy a boat for personal use. The loan is outstanding all year, the applicable federal rate is 4%, and Bear Co. has ample E&P. By how much does the loan increase Bear Co.'s taxable income and Alex's AGI for 2026, respectively?

- \$0; \$0
  > This ignores §7872. A \$200,000 interest-free loan fits none of the exceptions, so \$8,000 of forgone interest is imputed.
- \$0; \$8,000
  > This gives Bear Co. a deduction that offsets the imputed interest, which is the treatment of a loan to an employee. A deemed dividend is not deductible.
- \$8,000; \$0
  > This lets Alex deduct the deemed interest against the dividend. Interest on a loan used for a personal purchase is nondeductible personal interest.
- [o] \$8,000; \$8,000
  > Bear Co. has \$8,000 of interest income and no deduction for the deemed dividend, and Alex has an \$8,000 dividend and no deduction for the deemed interest.

Section 7872 treats Bear Co. as paying Alex the \$8,000 of forgone interest (4% × \$200,000) and Alex as paying it back as interest. Because Alex is a shareholder, the first payment is a dividend: Bear Co. cannot deduct it, but it reports the \$8,000 of deemed interest it receives, so its taxable income rises by \$8,000. Alex reports an \$8,000 dividend, and the deemed interest he pays is personal interest, which is not deductible, so his AGI also rises by \$8,000. Had Alex been an employee rather than a shareholder, Bear Co. would have deducted the deemed compensation and its taxable income would not have changed.

</MultipleChoice>

<MultipleChoice id="q-qyn24b">

On January 1, 2026, Dana lends her son \$250,000, payable on demand, at 1% interest, and the son pays her \$2,500 of interest for 2026. The loan is outstanding all year, the applicable federal rate is 4%, and the son's net investment income for 2026 is \$800. Dana makes no other loans or gifts to her son. What amount of interest income should Dana report for 2026?

- \$2,500
  > This reports only the interest actually paid, as if the exception for small gift loans applied because the son's investment income is low. That relief covers only gift loans of \$100,000 or less.
- \$7,500
  > This reports only the imputed interest. Dana also has the \$2,500 of interest her son actually paid.
- [o] \$10,000
  > Dana reports the \$2,500 her son paid plus \$7,500 of forgone interest, the 4% AFR interest less the 1% charged, for a total equal to interest at the AFR.
- \$12,500
  > This imputes the full 4% without subtracting the 1% Dana charged, then adds the interest actually paid. Only the shortfall below the AFR is imputed.

This is a gift loan of more than \$100,000, so none of the exceptions applies. Interest at the AFR would be 4% × \$250,000 = \$10,000, and the son pays only \$2,500, so the forgone interest is \$7,500. Section 7872 treats Dana as giving her son \$7,500 (a gift within the annual exclusion) and the son as paying it back to her as interest. Dana's interest income is the \$2,500 actually paid plus the \$7,500 deemed paid, or \$10,000.

</MultipleChoice>

---

## Income Earned Outside the U.S. {/* #income-earned-outside-the-us */}

U.S. citizens and resident aliens are taxed on **worldwide income**, so wages earned in another country belong on the U.S. return. Two provisions prevent double taxation: the **foreign tax credit** and the **foreign earned income exclusion (FEIE)** under §911. A taxpayer cannot claim a credit for foreign taxes on income that has been excluded.

To use the FEIE, the taxpayer must have a **tax home** in a foreign country and meet one of two tests:

- **Bona fide residence test:** a bona fide resident of a foreign country for an uninterrupted period that includes an entire tax year, or
- **Physical presence test:** physically present in a foreign country for at least **330 full days** during any 12 consecutive months.

The exclusion covers **earned income only** (wages, salaries, and self-employment income), not interest, dividends, or pensions. The maximum is indexed (\$132,900 for 2026 and \$137,300 for 2027) and is prorated for a partial qualifying year. A taxpayer can also exclude or deduct a **foreign housing amount**, the reasonable housing costs above a base amount.

Two rules surprise people. First, the exclusion does not remove income from the bottom of the rate schedule. Under the **stacking rule**, the remaining income is taxed at the rates that would apply if the excluded income were still included. Second, the FEIE is an income tax rule only: self-employment tax is still due on excluded self-employment income.

> **Example:** Kodiak Partners sends Avery, a U.S. citizen, to work in Germany for all of 2026 at a salary of \$150,000. Avery meets the physical presence test and elects the exclusion (\$132,900 for 2026). Only \$17,100 of salary is taxable, but it is taxed at the rates that apply to income between \$132,900 and \$150,000, not at the 10% and 12% rates. When the foreign country's tax rate is higher than the U.S. rate, the foreign tax credit alone often eliminates U.S. tax on the salary, so the exclusion adds little.

<MultipleChoice id="q-twtmt7">

Avery, a U.S. citizen, lives in Country X for all of 2027 and works there as a self-employed consultant, earning \$160,000 of net self-employment income. Avery also earns \$4,000 of interest from a Country X bank. The United States has no social security (totalization) agreement with Country X. Avery meets the physical presence test and elects the foreign earned income exclusion, which is \$137,300 for 2027. Which of the following statements about Avery's 2027 U.S. taxes is correct?

- [o] The excluded earnings are still subject to self-employment tax.
  > The exclusion is an income tax rule only. Self-employment tax is figured on all of Avery's net earnings, including the \$137,300 excluded from income.
- The \$4,000 of interest is also excluded from gross income.
  > The exclusion covers only earned income, such as wages and self-employment income. Interest is investment income, so it stays taxable.
- The \$22,700 of taxable earnings is taxed starting at the 10% rate.
  > Under the stacking rule, the remaining income is taxed at the rates that would apply if the excluded \$137,300 were still included, not from the bottom of the rate schedule.
- Country X tax on the excluded earnings is eligible for the credit.
  > No foreign tax credit is allowed for foreign tax on income that has been excluded. Only tax on income Avery does not exclude can be credited.

The foreign earned income exclusion removes up to \$137,300 of Avery's consulting income from income tax, and does nothing else. The \$22,700 that remains is taxed at the rates for income above \$137,300 (the stacking rule), the bank interest is fully taxable because it is not earned income, foreign tax on the excluded income cannot also be credited, and self-employment tax still applies to all of Avery's net earnings.

</MultipleChoice>

<MultipleChoice id="q-s979nk">

Parker, a U.S. citizen, moves to Country Y in 2026 to work for Kodiak Partners and establishes a tax home there. Parker meets the physical presence test for a 12-month period that includes 146 days of 2026. During those 146 days, Parker earns \$80,000 of salary for work in Country Y; earlier in 2026, Parker earned \$90,000 for work in the United States. Parker elects the foreign earned income exclusion, which is \$132,900 for 2026. What amount of 2026 income can Parker exclude?

- \$0
  > This requires a full tax year abroad, a condition of the bona fide residence test. The physical presence test can be met with a 12-month period that spans two tax years.
- \$32,000
  > This applies the 146/365 fraction to Parker's foreign salary. The fraction prorates the maximum exclusion, and Parker's foreign salary is more than the prorated amount.
- [o] \$53,160
  > The maximum exclusion is prorated for the 146 qualifying days, \$132,900 × 146 ÷ 365, and Parker's \$80,000 of foreign salary exceeds it.
- \$80,000
  > This excludes all of the foreign salary because it is below \$132,900. For a partial qualifying year, the maximum exclusion is prorated by days.

Parker qualifies under the physical presence test, but only 146 days of 2026 fall in the qualifying period, so the maximum exclusion is \$132,900 × 146 ÷ 365 = \$53,160. The exclusion is the lesser of that amount or Parker's foreign earned income for the period, \$80,000, so Parker excludes \$53,160. The \$90,000 earned in the United States is not foreign earned income. The other \$26,840 of foreign salary and the U.S. wages are taxable, at the rates that would apply if the excluded amount were still included.

</MultipleChoice>

### The Foreign Housing Exclusion {/* #the-foreign-housing-exclusion */}

Housing abroad often costs more than at home, so §911 adds a second benefit to the earned income exclusion. A taxpayer who qualifies for the FEIE can also exclude a **housing amount**: reasonable housing expenses for the taxpayer and family above a base amount. Housing expenses include rent, utilities other than telephone, insurance, and furniture rental, but not the cost of buying a home, mortgage principal, or domestic help. Two percentages of the maximum exclusion set the amount, and both are prorated by days for a partial qualifying year:

- **Base amount:** 16% of the maximum exclusion (\$21,264 for 2026).
- **Limit:** expenses count only up to 30% of the maximum exclusion (\$39,870 for 2026). The IRS raises this limit for listed high-cost cities.

Because the limit applies to the expenses before the base amount comes off, the housing amount in a city without a higher limit is at most \$39,870 - \$21,264 = \$18,606 for 2026. Employees exclude the housing amount; self-employed taxpayers deduct it instead. The housing exclusion is figured first, and the FEIE is then limited to foreign earned income minus the housing exclusion. The stacking rule covers both exclusions.

> **Example:** Continuing the example above, Avery pays \$30,000 of rent and utilities in Germany for 2026. The housing exclusion is \$30,000 - \$21,264 = \$8,736. Avery excludes \$132,900 + \$8,736 = \$141,636 of the \$150,000 salary, leaving \$8,364 taxable at the rates for income above \$141,636.

<MultipleChoice id="q-6dshy4">

Drew, a U.S. citizen employed by Kodiak Partners, lives and works in Country Y for all of 2026, meets the bona fide residence test, and earns a salary of \$200,000. Drew pays \$45,000 of reasonable rent and utilities for an apartment in a city for which the IRS has not raised the housing limit. For 2026, the maximum foreign earned income exclusion is \$132,900. Drew elects both the foreign earned income exclusion and the housing exclusion. What total amount can Drew exclude from 2026 gross income?

- [o] \$151,506
  > Housing expenses count only up to \$39,870, so the housing exclusion is \$39,870 - \$21,264 = \$18,606, which is added to the full \$132,900 exclusion.
- \$156,636
  > This subtracts the \$21,264 base amount from all \$45,000 of expenses. The 30% limit caps the expenses taken into account before the base amount is subtracted.
- \$172,770
  > This excludes expenses up to the full \$39,870 limit without subtracting the base amount. Only housing expenses above 16% of the maximum exclusion can be excluded.
- \$177,900
  > This excludes all \$45,000 of housing costs. Only expenses above the base amount, and only up to the limit, qualify.

For 2026, the base amount is 16% × \$132,900 = \$21,264, and housing expenses count only up to 30% × \$132,900 = \$39,870. Drew's \$45,000 of expenses is capped at \$39,870, so the housing exclusion is \$18,606. The FEIE is then the lesser of \$132,900 or Drew's \$200,000 salary minus the housing exclusion, so the full \$132,900 applies. Drew excludes \$151,506, and the other \$48,494 of salary is taxed at the rates that would apply if the excluded amounts were still included.

</MultipleChoice>

---

## Flexible Spending Accounts (FSAs) and Health Savings Accounts (HSAs) {/* #flexible-spending-accounts-fsas-and-health-savings-accounts-hsas */}

Both accounts let a client pay medical costs with pretax dollars. When contributions go through an employer's cafeteria plan, they escape both income tax and FICA. The differences lie in what happens to unspent money, who can open an account, and whether the balance can be invested. The blueprint asks you to project the tax savings from using them.

### Flexible Spending Accounts {/* #flexible-spending-accounts */}

A **health FSA** is funded by salary reduction up to an indexed limit (\$3,400 for 2026 and \$3,500 for 2027). The full annual election is available from the first day of the plan year. Unspent amounts are generally forfeited at year end, although a plan may allow a limited carryover or a grace period of up to two and a half months.

A **dependent care FSA** (a dependent care assistance program under §129) works the same way for child care. Starting in 2026, the exclusion rises from \$5,000 to **\$7,500** (\$3,750 for married filing separately). This amount is fixed in the statute and not indexed.

Dollars excluded through a dependent care FSA reduce the expenses that qualify for the **child and dependent care credit**. OBBBA raised that credit's top rate to 50% for AGI of \$15,000 or less. The rate phases down to 35%, and then to a 20% floor once AGI is high enough (the second phase-down starts above \$75,000 of AGI, or \$150,000 for joint filers). The qualifying expense caps are unchanged at \$3,000 for one dependent and \$6,000 for two or more. The amount excluded through the FSA comes off the cap itself, dollar for dollar: a family with two children that excludes \$5,000 can claim the credit on at most \$1,000 of other expenses.

> **Example:** Sam and Pat (married filing jointly, AGI \$300,000, 24% marginal rate) pay \$9,000 a year for day care for two children. At their income, the credit rate is the 20% floor.
>
> - **Credit only:** 20% × \$6,000 expense cap = \$1,200 of tax saved.
> - **Dependent care FSA:** excluding \$7,500 saves 24% × \$7,500 = \$1,800 of income tax, plus payroll tax. The \$7,500 exclusion uses up the \$6,000 expense cap, so no credit remains.
>
> The FSA saves more. For most middle- and higher-income families, the exclusion beats the 20% credit.

<MultipleChoice id="q-f2cjk7">

Sam and Pat, who file jointly and have AGI of \$300,000, pay \$9,000 for day care for their two young children in 2026 so that both can work. Pat excludes \$4,000 from wages through her employer's dependent care FSA. At their income, the child and dependent care credit rate is 20%. What child and dependent care credit can they claim for 2026?

- \$0
  > This assumes any FSA exclusion rules out the credit. The \$4,000 excluded reduces the \$6,000 expense cap, which still leaves \$2,000 of expenses eligible.
- [o] \$400
  > The \$6,000 cap for two children is reduced by the \$4,000 excluded, leaving \$2,000 of eligible expenses, and 20% × \$2,000 is \$400.
- \$1,000
  > This subtracts the \$4,000 from the \$9,000 of expenses but not from the cap, and takes 20% of the \$5,000 left. The excluded amount reduces the cap itself.
- \$1,200
  > This ignores the FSA. Amounts excluded through a dependent care FSA cannot also count toward the credit.

The credit is figured on the lesser of the qualifying expenses not paid through the FSA (\$9,000 - \$4,000 = \$5,000) or the \$6,000 cap reduced by the FSA exclusion (\$6,000 - \$4,000 = \$2,000). The credit is 20% × \$2,000 = \$400. Together the two benefits cover \$6,000 of expenses: \$4,000 excluded at the couple's marginal rate and \$2,000 credited at 20%. Excluding the full \$7,500 instead would cost the \$400 credit but exclude \$3,500 more of wages, which saves more at any marginal rate above about 11%.

</MultipleChoice>

<MultipleChoice id="q-74xw22">

Logan elects to contribute \$3,000 to the employer's calendar-year health FSA for 2026, withheld at \$250 from the last paycheck of each month. On February 10, 2026, Logan has knee surgery and pays \$3,600 of costs that insurance does not cover. The plan has no carryover or grace period, and the 2026 limit on health FSA salary reductions is \$3,400. What amount can the FSA reimburse Logan for the surgery in February?

- \$250
  > This limits the reimbursement to the January contribution withheld before the surgery. A health FSA must make the full annual election available from the first day of the plan year.
- [o] \$3,000
  > Logan's full \$3,000 election is available from January 1, even though only \$250 has been withheld by February 10.
- \$3,400
  > This uses the annual limit on salary reductions. The FSA can pay no more than the amount Logan elected, \$3,000.
- \$3,600
  > This reimburses the full cost of the surgery. Reimbursements cannot exceed Logan's \$3,000 election; the other \$600 is paid with after-tax dollars.

A health FSA must make the employee's full annual election available for reimbursement from the first day of the plan year, whatever has been contributed so far. Logan elected \$3,000, so the FSA reimburses \$3,000 of the \$3,600 cost in February, and the remaining \$2,750 is withheld over the rest of the year. If Logan left the job in March, the employer would bear the shortfall. The \$3,400 limit only caps what Logan could have elected.

</MultipleChoice>

### Health Savings Accounts {/* #health-savings-accounts */}

An **HSA** is a savings account the individual owns, paired with a **high-deductible health plan (HDHP)**. It is the only account with a triple tax advantage: contributions are deductible for AGI (or excluded from wages and FICA when made through payroll), earnings grow tax-free, and distributions for qualified medical expenses are tax-free. Nonqualified distributions are taxable and, before age 65, also subject to a 20% penalty.

| Requirement | Rule |
|---|---|
| **HDHP coverage** | Required. Starting in 2026, bronze and catastrophic plans bought on an exchange count as HDHPs. |
| **No other coverage** | No Medicare and no general-purpose health FSA (a limited-purpose dental and vision FSA is allowed). Telehealth coverage before the deductible is permanently allowed, and starting in 2026 a direct primary care arrangement does not disqualify the account. |
| **Not a dependent** | The account holder cannot be claimed as someone else's dependent. |
| **Contribution limits** | Indexed (\$4,400 self-only and \$8,750 family for 2026; \$4,500 and \$9,000 for 2027), plus a \$1,000 catch-up at age 55 or older. Employer contributions count toward the same limit. |

:::tip[Planning Opportunity]

Both accounts save income tax and, when funded through payroll, FICA. The HSA's advantages are that unspent money carries over indefinitely, can be invested, and stays with the employee after a job change. The health FSA's advantages are that it requires no HDHP and the full annual amount can be spent on day one. A client who can pay current medical bills out of pocket can let the HSA grow as a supplemental retirement account.

:::

<MultipleChoice id="q-x3zqre">

Avery, age 56, has family coverage under a high-deductible health plan for all of 2026 and no other health coverage. Avery's employer contributes \$2,000 to Avery's HSA for 2026. For 2026, the HSA contribution limit is \$8,750 for family coverage, and the catch-up contribution for an account holder age 55 or older is \$1,000. What is the most Avery can contribute to the HSA for 2026?

- \$6,750
  > This leaves out the \$1,000 catch-up contribution, which Avery can make because Avery is 55 or older.
- [o] \$7,750
  > Avery's limit is \$8,750 plus the \$1,000 catch-up, or \$9,750, and the employer's \$2,000 contribution uses part of it.
- \$9,750
  > This ignores the employer's contribution. Employer contributions count toward the same annual limit as Avery's own.
- \$11,750
  > This adds the employer's \$2,000 to the limit. Employer contributions use up part of the limit; they do not raise it.

Avery's 2026 limit is the \$8,750 family amount plus the \$1,000 catch-up for age 55 or older, \$9,750 in all, and it covers contributions from every source. With \$2,000 coming from the employer, Avery can add \$7,750 and deduct it for AGI. Had Avery contributed through the employer's cafeteria plan instead, the same \$7,750 would also have escaped FICA.

</MultipleChoice>

<MultipleChoice id="q-ysm587">

In 2026, Avery, age 62, withdraws \$6,000 from an HSA and uses it for a vacation. Avery has no unreimbursed medical expenses for the year and a 24% marginal income tax rate. How much federal tax does the withdrawal cost Avery?

- \$0
  > This treats HSA distributions as tax-free whatever their use. Only distributions for qualified medical expenses are tax-free.
- \$1,200
  > This charges only the 20% additional tax. A distribution not used for medical expenses is also included in gross income.
- \$1,440
  > This includes the distribution in income but drops the 20% additional tax, as if the age 59½ rule for IRAs applied. For an HSA, the additional tax applies until age 65.
- [o] \$2,640
  > The \$6,000 is taxed at Avery's 24% rate (\$1,440), and because Avery is under 65, it also bears the 20% additional tax (\$1,200).

A distribution not used for qualified medical expenses is included in gross income and, unless the account holder is 65 or older, disabled, or has died, is subject to a 20% additional tax. Avery owes 24% × \$6,000 = \$1,440 of income tax plus 20% × \$6,000 = \$1,200 of additional tax, \$2,640 in all. After 65, the same withdrawal would cost only the \$1,440 of income tax, like a distribution from a traditional IRA.

</MultipleChoice>

#### Partial-Year Eligibility and the Last-Month Rule {/* #partial-year-eligibility-and-the-last-month-rule */}

The limits in the table assume the account holder is eligible all year. Eligibility is tested on the first day of each month, and a person who is eligible for only part of the year can contribute 1/12 of the annual limit, including any catch-up amount, for each eligible month. This comes up when a client starts HDHP coverage partway through the year, switches to a plan that is not an HDHP, or enrolls in Medicare.

The **last-month rule** is an exception for people who become eligible late in the year. Anyone eligible on December 1 is treated as eligible for the whole year and can contribute the full annual amount. The price is a **testing period**: the person must stay eligible through December 31 of the following year. If eligibility ends during the testing period for any reason other than death or disability, the contributions that only the last-month rule allowed are included in gross income for the year eligibility ends, and they bear a 10% additional tax. The money itself stays in the HSA.

Contributions for a year can be made until the return's original due date, April 15 of the next year, so a client can decide after year end how much to put in.

> **Example:** Avery, age 40, starts self-only HDHP coverage on October 1, 2026. Counting only the months of coverage, Avery could contribute 3/12 × \$4,400 = \$1,100 for 2026. Under the last-month rule, Avery can contribute the full \$4,400 instead, as long as Avery keeps HDHP coverage, and no disqualifying coverage, through December 31, 2027. If Avery switches to a plan that is not an HDHP during 2027, Avery includes \$3,300 in 2027 income and owes a \$330 additional tax.

<MultipleChoice id="q-cvm64d">

Robin has self-only coverage under a high-deductible health plan, and no other coverage, until Robin's Medicare coverage begins on July 1, 2026. Robin turns 65 in June 2026 and keeps the HDHP after enrolling in Medicare. For 2026, the HSA contribution limit for self-only coverage is \$4,400, and the catch-up contribution for an account holder age 55 or older is \$1,000. What is the most Robin can contribute to an HSA for 2026?

- [o] \$2,700
  > Robin is eligible on the first day of January through June, 6 months, so the limit is 6/12 of \$5,400 (the \$4,400 limit plus the \$1,000 catch-up).
- \$3,150
  > This counts July as an eligible month. Eligibility is tested on the first day of each month, and Robin's Medicare coverage began on July 1.
- \$3,200
  > This prorates the \$4,400 limit but adds the full \$1,000 catch-up. The catch-up amount is prorated by month as well.
- \$5,400
  > This allows the full annual amount, as if the last-month rule applied. That rule requires eligibility on December 1, and Robin's eligibility ended in July.

Enrolling in Medicare ends HSA eligibility, even though Robin keeps the HDHP. Robin is eligible on the first day of 6 months, January through June. The annual limit with the catch-up is \$4,400 + \$1,000 = \$5,400, so Robin's 2026 limit is 6/12 × \$5,400 = \$2,700. Robin can keep using the account for qualified medical expenses after enrolling in Medicare; only new contributions stop.

</MultipleChoice>

<MultipleChoice id="q-nst3jy">

Morgan, age 40, starts self-only coverage under a high-deductible health plan on July 1, 2026, has no other coverage, and contributes \$4,400 to an HSA for 2026, the full annual limit, under the last-month rule. In April 2027, Morgan changes jobs and enrolls in the new employer's health plan, which is not an HDHP. Morgan is not disabled. Because of the change, what amount must Morgan include in gross income for 2027, and what additional tax applies, respectively?

- \$0; \$0
  > This treats the 2026 contribution as settled once made. Losing eligibility during the testing period, which runs through December 31, 2027, brings income and an additional tax.
- [o] \$2,200; \$220
  > Without the last-month rule, Morgan could have contributed 6/12 × \$4,400 = \$2,200. The other \$2,200 is included in 2027 income and bears a 10% additional tax.
- \$2,200; \$440
  > This applies the 20% additional tax on HSA distributions not used for medical expenses. The additional tax for failing the testing period is 10%.
- \$4,400; \$440
  > This includes the whole contribution. Only the amount the last-month rule allowed beyond the monthly limit is included.

Morgan was eligible on the first day of July through December, so the monthly rule would have allowed 6/12 × \$4,400 = \$2,200. The last-month rule allowed the full \$4,400 because Morgan was eligible on December 1, 2026, but Morgan lost eligibility in April 2027, during the testing period. The extra \$2,200 is included in gross income for 2027, the year eligibility ended, and bears a 10% additional tax of \$220. The money stays in the HSA, and Morgan can still use it tax-free for qualified medical expenses.

</MultipleChoice>

---

## Deductions After OBBBA {/* #deductions-after-obbba */}

Every individual deducts the larger of the standard deduction or itemized deductions. OBBBA made the larger standard deduction permanent (\$16,100 single and \$32,200 joint for 2026, and \$16,600 and \$33,200 for 2027, indexed) and reworked several itemized deductions. It also created four temporary deductions for 2025 through 2028 that are claimed whether or not the taxpayer itemizes. Because those four are available either way, they do not change the itemize-or-not decision, but their income phase-outs matter for planning.

### Temporary Deductions for 2025-2028 {/* #temporary-deductions-for-2025-2028 */}

These deductions are taken after AGI, so they reduce taxable income but not AGI. Their dollar limits and phase-out thresholds are fixed in the statute and not indexed, which means they can be tested. Each phase-out is based on modified AGI (MAGI), which here means AGI plus excluded foreign and possessions income.

| Deduction | Maximum | Phase-Out | Key Conditions |
|---|---|---|---|
| **Qualified tips** | \$25,000 per return | \$100 for each \$1,000 of MAGI over \$150,000 (\$300,000 MFJ) | Voluntary tips in an occupation on Treasury's list of tipped occupations, reported on a W-2, 1099, or Form 4137; not earned in a specified service trade or business (the QBI deduction's list of fields such as health, law, and consulting) |
| **Qualified overtime** | \$12,500 (\$25,000 MFJ) | Same as tips | Only the premium the Fair Labor Standards Act (FLSA) requires: the "half" in time-and-a-half |
| **Car loan interest** | \$10,000 | \$200 for each \$1,000 (or part) of MAGI over \$100,000 (\$200,000 MFJ) | Loan taken out after 2024 to buy a new personal-use vehicle with final assembly in the U.S., secured by the vehicle; VIN on the return |
| **Senior deduction** | \$6,000 per person age 65 or older | 6% of MAGI over \$75,000 (\$150,000 MFJ) | Each qualifying spouse on a joint return gets one |

For the tips, overtime, and senior deductions, the taxpayer's Social Security number must be on the return, and married taxpayers must file jointly. Tips and overtime remain subject to FICA; only income tax is affected. Recall the blueprint assumption as well: a question's reference to wages does not include tips or overtime unless it says so.

<MultipleChoice id="q-zr8zga">

In 2026, Jamie, who files as single, earns \$18,000 of overtime pay at one and a half times the regular rate, as the Fair Labor Standards Act requires, and the employer reports the qualified overtime on Jamie's Form W-2. Jamie's MAGI is \$160,000, and Jamie has a valid Social Security number. What is Jamie's 2026 deduction for qualified overtime compensation?

- [o] \$5,000
  > Only the premium half of time-and-a-half pay qualifies, which is one-third of the overtime pay (\$6,000), reduced by \$100 for each \$1,000 of MAGI over \$150,000 (\$1,000).
- \$6,000
  > This leaves out the phase-out. Jamie's MAGI is \$10,000 over the \$150,000 threshold, which reduces the deduction by \$1,000.
- \$8,000
  > This treats half of the overtime pay as the premium. At time and a half, the premium is the extra half of the regular rate, which is one-third of the overtime pay.
- \$11,500
  > This treats all of the overtime pay as qualified, limited to \$12,500 and reduced by the phase-out. Only the premium portion qualifies.

Overtime pay at time and a half is 1.5 times the regular rate, and only the extra 0.5 is qualified overtime compensation: \$18,000 × 0.5 ÷ 1.5 = \$6,000. That is under the \$12,500 single limit. MAGI exceeds \$150,000 by \$10,000, so the deduction is reduced by 10 × \$100 = \$1,000, to \$5,000. The deduction reduces taxable income but not AGI, and all \$18,000 remains subject to FICA.

</MultipleChoice>

<MultipleChoice id="q-capwdj">

In 2026, Skyler, who files as single, works as a restaurant server, an occupation on Treasury's list of tipped occupations, and receives \$30,000 of voluntary cash tips, all reported to the employer and shown on Skyler's Form W-2. Skyler's MAGI is \$175,000, and Skyler has a valid Social Security number. The restaurant is not a specified service trade or business. What is Skyler's 2026 deduction for qualified tips?

- \$20,000
  > This uses the car loan interest phase-out of \$200 for each \$1,000. The tips deduction falls by \$100 for each \$1,000 of MAGI over \$150,000.
- [o] \$22,500
  > The deduction is capped at \$25,000 and then reduced by \$100 for each \$1,000 of MAGI over \$150,000: 25 × \$100 = \$2,500.
- \$25,000
  > This applies the cap but leaves out the phase-out. Skyler's MAGI is \$25,000 over the \$150,000 threshold for a single filer.
- \$27,500
  > This applies the phase-out to all \$30,000 of tips and ignores the \$25,000 cap. The reduction comes off the deduction after the cap.

Skyler's tips qualify: they are voluntary, received in a listed occupation outside a specified service business, and reported on Form W-2. The deduction is limited to \$25,000, and that amount is reduced by \$100 for each \$1,000 by which MAGI exceeds \$150,000. Skyler's MAGI is \$25,000 over, so the reduction is \$2,500 and the deduction is \$22,500. It reduces taxable income but not AGI, and all \$30,000 of tips remain subject to FICA.

</MultipleChoice>

### Itemized Deductions {/* #itemized-deductions */}

| Deduction | Current Rule |
|---|---|
| **State and local taxes (SALT)** | Capped at \$40,000 for 2025 and \$40,400 for 2026, rising 1% a year through 2029 and falling back to \$10,000 in 2030 (half for married filing separately). The cap is reduced by 30% of MAGI above \$500,000 for 2025 (\$505,000 for 2026, also rising 1% a year), but never below \$10,000 (\$5,000 MFS). |
| **Home mortgage interest** | Interest on up to \$750,000 of acquisition debt (\$375,000 MFS), permanently. No deduction for home equity debt not used to buy, build, or improve the home. Starting in 2026, mortgage insurance premiums again count as deductible interest, phased out above \$100,000 of AGI. |
| **Charitable contributions** | Starting in 2026, deductible only to the extent the year's total gifts exceed 0.5% of the contribution base (generally AGI). The 60% of AGI limit for cash gifts to public charities is permanent. |
| **Medical expenses** | Deductible to the extent they exceed 7.5% of AGI. |
| **Personal casualty losses** | Only losses from federally declared disasters (and, starting in 2026, state-declared disasters), after a \$100 floor and 10% of AGI. |
| **Wagering losses** | Starting in 2026, only 90% of losses are deductible, and only up to wagering gains. |
| **Miscellaneous itemized deductions** | Those subject to the 2% floor are permanently eliminated. Starting in 2026, unreimbursed educator expenses are an exception, deductible with no floor and no cap. |

The SALT phase-down works like this:

> **Example:** In 2026, Jordan (single) has MAGI of \$555,000 and pays \$45,000 of state income and property taxes. The \$40,400 cap is reduced by 30% × (\$555,000 - \$505,000) = \$15,000, to \$25,400. Jordan deducts \$25,400.

Owners of partnerships and S corporations can often do better through a **pass-through entity tax**. When the entity pays the state tax, the entity deducts it, and the individual SALT cap does not apply.

**The 2/37 limit for top-bracket taxpayers.** OBBBA permanently repealed the old Pease limitation and replaced it, starting in 2026, with a rule that holds the value of itemized deductions to about 35 cents per dollar. Itemized deductions are reduced by 2/37 of the lesser of (a) total itemized deductions or (b) the amount by which taxable income plus itemized deductions exceeds the start of the 37% bracket. Because the test adds the deductions back, the limit can reach a taxpayer whose taxable income, after the deductions, falls below the 37% bracket. The limit applies after every other limit, including the SALT cap and the 0.5% charitable floor.

> **Example:** In 2026, a married couple filing jointly has taxable income of \$900,000 before this rule and \$100,000 of itemized deductions. Taxable income plus itemized deductions is \$1,000,000, which is \$231,300 above the start of the 37% bracket (\$768,700 for 2026). The lesser amount is the \$100,000 of deductions, so the reduction is 2/37 × \$100,000 = \$5,405.

<MultipleChoice id="q-x8zvb7">

In 2026, Jordan, who files as single, has MAGI of \$545,000, pays \$36,000 of state income and property taxes, and pays \$18,000 of home mortgage interest. For 2026, the SALT cap is \$40,400, reduced by 30% of MAGI above \$505,000 but not below \$10,000. What amount of state and local taxes can Jordan deduct as an itemized deduction for 2026?

- \$10,000
  > This uses the cap's floor, which was also the cap before 2025. Jordan's MAGI is only \$40,000 over the threshold, so the reduced cap is well above \$10,000.
- \$24,000
  > This subtracts the \$12,000 reduction from the taxes Jordan paid. The phase-down reduces the cap, and Jordan deducts the lesser of the taxes paid and the reduced cap.
- [o] \$28,400
  > The cap falls by 30% × (\$545,000 - \$505,000) = \$12,000, to \$28,400, which is less than the \$36,000 Jordan paid.
- \$36,000
  > This compares the taxes paid with the full \$40,400 cap. At Jordan's MAGI, the cap is reduced to \$28,400.

The 2026 SALT cap of \$40,400 shrinks by 30% of MAGI above \$505,000: 30% × \$40,000 = \$12,000, leaving a \$28,400 cap. Jordan paid \$36,000, so the deduction is limited to \$28,400. The mortgage interest is deductible separately and does not affect the SALT limit, and Jordan's taxable income is far below the 37% bracket, so the 2/37 limit does not apply.

</MultipleChoice>

<MultipleChoice id="q-ag9ams">

In 2026, Morgan and Pat, who file jointly, have \$74,000 of itemized deductions after the SALT cap and the 0.5% charitable floor, and taxable income of \$731,700 before applying the 2/37 limit. For 2026, the 37% bracket for joint filers begins at \$768,700. By how much does the 2/37 limit reduce their itemized deductions?

- \$0
  > This concludes the limit does not apply because taxable income is below the start of the 37% bracket. The test adds the itemized deductions back to taxable income.
- \$1,480
  > This cuts the deductions by 2% of their total, as if the rule simply lowered their value from 37 to 35 cents per dollar. The statute reduces them by 2/37 of the lesser amount.
- [o] \$2,000
  > Taxable income plus itemized deductions (\$805,700) exceeds \$768,700 by \$37,000, which is less than the \$74,000 of deductions, so the reduction is 2/37 × \$37,000.
- \$4,000
  > This applies 2/37 to all \$74,000 of deductions. The reduction is based on the lesser of the deductions or the amount by which taxable income plus the deductions exceeds the start of the 37% bracket.

Taxable income before the limit plus itemized deductions is \$731,700 + \$74,000 = \$805,700, which is \$37,000 above the start of the 37% bracket. The lesser of \$74,000 and \$37,000 is \$37,000, and 2/37 × \$37,000 = \$2,000. Their deductions fall to \$72,000, and taxable income rises to \$733,700. Only the \$37,000 of deductions that would otherwise save tax at 37% is trimmed, so each of those dollars ends up saving about 35 cents.

</MultipleChoice>

### Standard Deduction or Itemize: Bunching {/* #standard-deduction-or-itemize-bunching */}

Most taxpayers take the standard deduction, so the planning question is whether shifting deductible payments can push one year over the line. **Bunching** concentrates two or more years of discretionary deductions, usually charitable gifts, into one year so the taxpayer itemizes that year and takes the standard deduction in the others. Two OBBBA changes affect the math. The 0.5% floor trims the charitable deduction in each itemizing year, and starting in 2026 non-itemizers can deduct up to **\$1,000 (\$2,000 MFJ)** of cash gifts to public charities (not donor-advised funds) on top of the standard deduction.

> **Example:** Alex is single with AGI of \$100,000 each year, pays \$6,000 of state and local taxes, and gives \$8,000 in cash to public charities every year. Assume a \$16,100 standard deduction in both years. Itemizing in a normal year would give only \$6,000 + (\$8,000 - \$500 floor) = \$13,500, less than the standard deduction.
>
> | Year | Give \$8,000 Each Year | Bunch \$16,000 into Year 1 |
> |---|---|---|
> | Year 1 | \$16,100 standard + \$1,000 non-itemizer gift deduction = \$17,100 | \$6,000 SALT + (\$16,000 - \$500 floor) = \$21,500 itemized |
> | Year 2 | \$17,100 | \$16,100 standard (no gifts) |
> | **Two-year total** | **\$34,200** | **\$37,600** |
>
> Bunching adds \$3,400 of deductions over two years. A donor-advised fund lets Alex take the bunched deduction in Year 1 while the fund makes grants to charities over both years.

[Year-End Tax Planning](./year-end-tax-planning.md#deductions-itemize-or-take-the-standard-deduction) shows how to combine bunching with a donor-advised fund and gifts of appreciated stock in a full planning case.

<MultipleChoice id="q-ubhzcd">

Sam and Pat, who file jointly, expect AGI of \$200,000 in both 2026 and 2027. Each year they pay \$12,000 of state and local taxes and \$10,000 of home mortgage interest, and they give \$9,000 in cash to their church. Assume a standard deduction of \$32,200 in both years. Instead of giving to the church directly, they could contribute \$18,000 in cash to a donor-advised fund in 2026, which would make grants to the church in both years, and make no other gifts in 2027. Compared with giving \$9,000 directly each year, by how much would the donor-advised fund plan increase their total deductions for the two years?

- [o] \$2,800
  > The fund plan deducts \$39,000 in 2026 and \$32,200 in 2027, a total of \$71,200, against \$34,200 a year (\$68,400) for direct gifts with the \$2,000 non-itemizer deduction.
- \$3,800
  > This leaves out the 0.5% floor (\$1,000) on the itemized gift in 2026.
- \$4,800
  > This also gives the couple the \$2,000 non-itemizer deduction in 2027 for the fund's grants. The couple made no gift in 2027, and gifts to a donor-advised fund never qualify for that deduction.
- \$6,800
  > This leaves out the \$2,000 non-itemizer deduction the couple would take each year if they gave directly. Their cash gifts to the church qualify for it on top of the standard deduction.

Giving directly, they would itemize \$12,000 + \$10,000 + (\$9,000 - \$1,000 floor) = \$30,000, less than the \$32,200 standard deduction, so each year they take the standard deduction plus \$2,000 for cash gifts to a public charity: \$34,200 a year, or \$68,400. With the fund, they itemize \$12,000 + \$10,000 + (\$18,000 - \$1,000) = \$39,000 in 2026 and take the \$32,200 standard deduction in 2027, for \$71,200. The fund plan adds \$2,800 of deductions while the church still receives \$9,000 a year.

</MultipleChoice>

---

## Estimated Tax Payments {/* #estimated-tax-payments */}

Wages come with withholding; investment income, self-employment income, and gains usually do not. An individual whose withholding falls short must make quarterly estimated payments or owe an **underpayment penalty** under §6654, which works like interest on each late installment.

No penalty applies if the tax due after withholding is less than \$1,000. Otherwise, the taxpayer must pay, through withholding and estimates, the **required annual payment**, which is the **lesser of**:

- **90%** of the current year's tax, or
- **100%** of the prior year's tax (**110%** if prior-year AGI exceeded \$150,000, or \$75,000 for married filing separately). This safe harbor is not available if the prior tax year was shorter than 12 months or the taxpayer did not file a return for it.

Each installment is 25% of the required annual payment, due April 15, June 15, September 15, and January 15 of the following year (moved to the next business day when a date falls on a weekend or holiday).

> **Example:** Morgan's 2026 tax was \$40,000 on AGI of \$200,000. Morgan projects 2027 tax of \$60,000 and expects \$30,000 of withholding.
>
> - 90% of 2027 tax: \$54,000
> - 110% of 2026 tax (prior-year AGI over \$150,000): \$44,000
> - Required annual payment: the lesser, \$44,000
>
> Morgan needs \$14,000 beyond withholding, or \$3,500 per quarter. Paying under the prior-year safe harbor avoids the penalty even though Morgan will still owe \$16,000 with the return.

Two tools help clients with uneven income. Withholding is treated as paid evenly through the year no matter when it was withheld, so increasing withholding in December can cure underpaid earlier installments. And the **annualized income installment method** lets a taxpayer whose income arrives late in the year (for example, a large gain in November) base each installment on the income actually earned through that quarter.

For a year-end case that sizes the fourth-quarter payment and cures earlier shortfalls with December withholding, see [Year-End Tax Planning](./year-end-tax-planning.md#the-fourth-quarter-estimate).

<MultipleChoice id="q-3ryh34">

Morgan's 2026 tax was \$40,000 on AGI of \$200,000, and Morgan's 2027 tax will be \$60,000. Under Morgan's current Form W-4, the employer will withhold \$20,000 during 2027, and Morgan has made no estimated payments for 2027. In early December 2027, Morgan asks how much more to have withheld from the year's last paychecks. What is the smallest additional amount of December withholding that avoids any underpayment penalty for 2027?

- [o] \$24,000
  > The required annual payment is the lesser of \$54,000 (90% of the 2027 tax) or \$44,000 (110% of the 2026 tax). Withholding counts as paid evenly through the year, so \$24,000 more brings each quarter to \$11,000.
- \$34,000
  > This uses 90% of the 2027 tax (\$54,000). Because 110% of the 2026 tax is lower, Morgan needs only \$44,000 in total.
- \$40,000
  > This uses 100% of the 2027 tax, the corporate safe harbor. For an individual, the required annual payment is the lesser of 90% of the current year's tax or, at Morgan's income, 110% of the prior year's.
- \$44,000
  > This ignores the \$20,000 already being withheld, which counts toward the \$44,000 required annual payment.

Morgan's prior-year AGI exceeded \$150,000, so the prior-year safe harbor is 110% × \$40,000 = \$44,000, which is less than 90% × \$60,000 = \$54,000. Morgan needs \$44,000 of withholding and estimates in total, and \$20,000 is already coming, so \$24,000 more is needed. Because withholding is treated as paid evenly through the year, the extra December withholding covers all four installments at \$11,000 each. A \$24,000 estimated payment on January 15, 2028, would instead cover only the fourth installment, leaving penalties on the first three.

</MultipleChoice>

<MultipleChoice id="q-ruznfe">

Blake's 2026 tax was \$24,000 on AGI of \$120,000. For 2027, Blake projects tax of \$36,000, and Blake's employer will withhold \$26,000 evenly through the year. Blake has no other payments and expects 2027 AGI of \$165,000. What is the smallest total of 2027 estimated tax payments that avoids an underpayment penalty?

- [o] \$0
  > The required annual payment is the lesser of \$32,400 (90% of the 2027 tax) or \$24,000 (100% of the 2026 tax), and withholding of \$26,000 already covers it.
- \$400
  > This uses 110% of the 2026 tax. The 110% rule depends on the prior year's AGI, and Blake's 2026 AGI of \$120,000 did not exceed \$150,000.
- \$6,400
  > This aims for 90% of the 2027 tax, \$32,400. The required payment is the lesser of that amount and 100% of the 2026 tax.
- \$10,000
  > This pays the whole projected balance. Blake will owe it with the return, but the safe harbor does not require paying it during the year.

The required annual payment is the lesser of 90% × \$36,000 = \$32,400 or 100% of the 2026 tax, \$24,000. The prior-year test is 100% because Blake's 2026 AGI was \$120,000; the higher 2027 AGI does not matter. Withholding of \$26,000, treated as paid evenly through the year, exceeds \$24,000, so Blake needs no estimated payments. Blake will still owe \$10,000 with the 2027 return, without a penalty.

</MultipleChoice>

### The Annualized Income Installment Method {/* #the-annualized-income-installment-method */}

The four equal installments assume that income arrives evenly. A client whose income comes late in the year, such as a large gain in November or a seasonal business, would otherwise pay early installments on income not yet earned. The **annualized income installment method** (Form 2210, Schedule AI) bases each installment on the income actually earned before its due date.

For each installment, the taxpayer annualizes the income and deductions for the months that end before the due date: 3, 5, 8, and 12 months, using factors of 4, 2.4, 1.5, and 1. (A taxpayer who takes the standard deduction subtracts it in full rather than annualizing it.) The taxpayer figures the tax on the annualized income, including any AMT and self-employment tax, multiplies it by 22.5%, 45%, 67.5%, and 90% for the four installments, and subtracts the installments already required. Each required installment is the lesser of this annualized amount or the regular installment, 25% of the required annual payment. When the annualized amount is lower, the difference is added to the next regular installment, so the method helps only while income lags behind.

> **Example:** Blake's required annual payment for 2027 is \$40,000, so the regular installments are \$10,000 each. Blake itemizes, has \$12,000 of taxable income for January through March, and is taxed at an assumed flat 20%. Annualized taxable income is \$12,000 × 4 = \$48,000, the tax on it is \$9,600, and the first installment is 22.5% × \$9,600 = \$2,160 instead of \$10,000.

<MultipleChoice id="q-dsgtez">

Blake, who itemizes, expects most of 2027's income to come from the sale of a business interest in November. Blake's 2026 tax was \$60,000 on AGI of \$180,000, Blake's 2027 tax will be \$100,000, and Blake has no withholding. Blake's taxable income for January through March 2027 is \$30,000. Assume Blake's tax is 20% of taxable income at every level. Under the annualized income installment method, what is Blake's required installment due April 15, 2027?

- [o] \$5,400
  > Annualized taxable income is \$120,000, the tax on it is \$24,000, and 22.5% of that tax is less than the \$16,500 regular installment.
- \$6,000
  > This takes 25% of the annualized tax, which is also the tax on the quarter's actual income. The first annualized installment is 22.5%, a quarter of the 90% target.
- \$16,500
  > This is the regular installment, 25% of the \$66,000 required annual payment. The annualized method lets Blake pay the lesser amount.
- \$21,600
  > This applies 90% to the annualized tax, the percentage for the last installment. The first installment uses 22.5%.

The required annual payment is the lesser of 90% × \$100,000 = \$90,000 or 110% × \$60,000 = \$66,000 (Blake's 2026 AGI exceeded \$150,000), so the regular installment is \$16,500. Under the annualized method, the first 3 months' taxable income is annualized to \$30,000 × 4 = \$120,000, the tax on it is 20% × \$120,000 = \$24,000, and the first installment is 22.5% × \$24,000 = \$5,400. The required installment is the lesser, \$5,400. The \$11,100 difference is added to the regular June 15 installment, which Blake can again reduce if the annualized amount for the first 5 months is lower.

</MultipleChoice>

---

## Charitable Contributions of Noncash Property {/* #charitable-contributions-of-noncash-property */}

When a client wants to give, the choice of what to give can matter as much as how much. The deduction depends on the type of property and the type of charity, and the AGI limit is lower when the deduction is measured at fair market value. For gifts to public charities:

| Property | Deduction | AGI Limit |
|---|---|---|
| **Cash** | Amount given | 60% |
| **Long-term capital gain property** (held more than 1 year) | Fair market value | 30% |
| **Long-term capital gain property**, if the donor elects | Basis | 50% |
| **Ordinary income property** (inventory, property held 1 year or less) | Basis (or FMV if lower) | 50% |
| **Tangible personal property** the charity does not use in its exempt purpose | Basis (or FMV if lower) | 50% |

Gifts to private nonoperating foundations face lower limits. Deductions over a limit carry forward 5 years. Starting in 2026, the 0.5% floor applies to the year's total itemized gifts, and the 2/37 limit applies to donors whose taxable income plus itemized deductions reaches the 37% bracket. Gifts of property worth more than \$5,000 generally need a qualified appraisal.

The blueprint asks you to pick the property that minimizes the current year's tax. Two rules drive the answer:

- **Give appreciated long-term property.** The donor deducts full FMV and never pays tax on the appreciation.
- **Sell loss property, then give the cash.** A gift of property worth less than its basis is deductible only at FMV, and the built-in loss is lost forever. Selling first lets the donor deduct both the loss and the cash gift.

> **Example:** Taylor, a Honey Entertainment director, wants to give \$50,000 to a public charity this year. Taylor is in the 35% bracket, pays 15% on long-term capital gains, and has AGI high enough that the percentage limits do not bind. Taylor owns two blocks of stock, each worth \$50,000:
>
> | Item | Stock A | Stock B |
> |---|---|---|
> | Basis | \$10,000 | \$60,000 |
> | Holding period | 3 years | 2 years |
> | Built-in gain (loss) | \$40,000 | (\$10,000) |
>
> - **Give Stock A:** the \$50,000 deduction saves \$17,500 (35%), and Taylor avoids the \$6,000 of capital gains tax (15% × \$40,000) a sale would have cost.
> - **Give Stock B:** the deduction is also \$50,000, but the \$10,000 loss disappears.
> - **Sell Stock B and give the cash:** a \$50,000 deduction plus a \$10,000 capital loss Taylor can use against other gains.
>
> Taylor should give Stock A. If Taylor also wants out of Stock B, Taylor should sell it rather than donate it. The 0.5% floor reduces the deduction by the same amount under every option, so it does not change the choice.

<MultipleChoice id="q-2vgepn">

In 2027, Pat, who is single and itemizes, gives two blocks of stock to a public charity and makes no other gifts:

| Stock | Held | Basis | Fair market value |
|---|---|---:|---:|
| Polar Inc. | 4 years | \$10,000 | \$25,000 |
| Grizzly Inc. | 7 months | 8,000 | 11,000 |

Pat's AGI is \$400,000, and Pat is in the 35% bracket. What is Pat's 2027 charitable contribution deduction?

- \$16,000
  > This deducts both blocks at basis. Long-term capital gain property given to a public charity is deductible at its full fair market value.
- [o] \$31,000
  > The Polar Inc. stock is deductible at its \$25,000 value and the short-term Grizzly Inc. stock at its \$8,000 basis, a total of \$33,000, less the 0.5% floor of \$2,000.
- \$33,000
  > This leaves out the floor. Starting in 2026, itemized gifts are deductible only to the extent they exceed 0.5% of the contribution base, here 0.5% × \$400,000 = \$2,000.
- \$34,000
  > This deducts the Grizzly Inc. stock at its \$11,000 value. Stock held one year or less is ordinary income property, deductible only at basis.

Long-term capital gain property is deductible at fair market value (\$25,000), and property held one year or less only at basis (\$8,000). The \$33,000 total is well under the AGI limits, so the only other step is the 0.5% floor: \$33,000 - \$2,000 = \$31,000. Pat is in the 35% bracket, so the 2/37 limit does not apply. Had Pat waited until the Grizzly Inc. stock had been held more than one year, it would have been deductible at its \$11,000 value.

</MultipleChoice>

<MultipleChoice id="q-9qrv87">

In 2026, Taylor, who is single and itemizes, has AGI of \$200,000 and makes two gifts to a public hospital: a painting Taylor has owned for 6 years (basis \$20,000, FMV \$50,000), which the hospital plans to sell, and Bear Co. stock Taylor has held for 3 years (basis \$5,000, FMV \$15,000). Taylor makes no other gifts. What is Taylor's 2026 charitable contribution deduction?

- \$24,000
  > This deducts the stock at its basis. Long-term capital gain stock given to a public charity is deductible at its full FMV.
- [o] \$34,000
  > The painting is deductible at its \$20,000 basis because the hospital will not use it in its exempt function, and the stock at its \$15,000 FMV; the 0.5% floor (\$1,000) then reduces the \$35,000 total.
- \$35,000
  > This leaves out the 0.5% floor. Starting in 2026, itemized gifts are deductible only to the extent they exceed 0.5% of the contribution base, here \$1,000.
- \$64,000
  > This deducts the painting at its FMV. Tangible personal property that the charity will not use in its exempt function is deductible only at basis.

Long-term capital gain stock is deductible at FMV (\$15,000). Tangible personal property is deductible at FMV only if the charity uses it in its exempt function; a hospital that will sell the painting does not, so the deduction is limited to Taylor's \$20,000 basis. The \$35,000 total is well within the AGI limits, and the 0.5% floor reduces it by \$1,000, to \$34,000. Giving the painting to a museum that would display it would have allowed a deduction based on its \$50,000 value, subject to the 30% of AGI limit for capital gain property.

</MultipleChoice>

### Bargain Sales to Charity {/* #bargain-sales-to-charity */}

Sometimes a client wants to give appreciated property to a charity but needs some cash back, and the charity pays part of the value. A sale to a charity for less than fair market value is a **bargain sale**: part sale and part gift. The gift part is the FMV minus the amount the charity pays, and it is deductible under the rules in the table above. The sale part produces gain, but the donor cannot set the whole basis against the price. Under §1011(b), basis is split in proportion to the two parts: the basis allocated to the sale is the adjusted basis times the amount realized divided by the FMV.

The surprise is that a client who sells to a charity at cost, expecting no gain, still has a taxable gain. Debt the charity takes over counts as an amount realized, so a gift of mortgaged property is a bargain sale too.

> **Example:** Taylor sells land held for 6 years, with a \$40,000 basis and a \$100,000 FMV, to a public charity for \$40,000. The gift part is \$60,000, deductible as long-term capital gain property. The basis allocated to the sale is \$40,000 × \$40,000 ÷ \$100,000 = \$16,000, so Taylor recognizes \$24,000 of long-term capital gain, even though the price equals the land's full basis.

<MultipleChoice id="q-2uy5zm">

In 2026, Jordan sells Polar Inc. stock that Jordan has held for 5 years to a public charity for \$40,000. Jordan's basis in the stock is \$30,000, and its fair market value is \$120,000. Jordan itemizes deductions and has AGI of \$500,000. What amount of gain does Jordan recognize on the sale?

- \$10,000
  > This subtracts the entire \$30,000 basis from the \$40,000 price. In a bargain sale, only the part of the basis allocated to the sale offsets the price.
- \$20,000
  > This allocates basis to the sale using the gift part (\$80,000 of \$120,000) instead of the sale part (\$40,000 of \$120,000).
- [o] \$30,000
  > The basis allocated to the sale is \$30,000 × \$40,000 ÷ \$120,000 = \$10,000, and \$40,000 - \$10,000 = \$30,000 is long-term capital gain.
- \$90,000
  > This is the stock's entire appreciation. Jordan is taxed only on the part sold; the appreciation in the part given away is never taxed.

The sale is a bargain sale: Jordan gives \$120,000 - \$40,000 = \$80,000 of value and sells the rest. Basis is split in proportion to the price, so the sale part takes \$30,000 × \$40,000 ÷ \$120,000 = \$10,000 of basis and produces \$30,000 of long-term capital gain. The \$80,000 gift part is long-term capital gain property, deductible at FMV, within the 30% of AGI limit and subject to the 0.5% floor.

</MultipleChoice>

### Gifts to Private Foundations {/* #gifts-to-private-foundations */}

Many wealthy clients give through a family foundation, which is usually a **private nonoperating foundation**. Gifts to such a foundation are deductible on less favorable terms than gifts to a public charity, in two ways. First, the AGI limits are lower: 30% of AGI for cash and 20% for capital gain property. Second, appreciated long-term capital gain property is generally deductible only at its basis, so the appreciation is never deducted.

The exception is **qualified appreciated stock**: long-term capital gain stock with market quotations readily available on an established securities market. It is deductible at full FMV, as long as the donor and family have not given private foundations more than 10% of the company's stock. Land, closely held stock, and art get no such exception.

The planning rule follows. A donor who wants to fund a family foundation with appreciated property should use publicly traded stock and give other appreciated property to public charities, where it is deductible at FMV.

> **Example:** Taylor, from the example above, could give Stock A (basis \$10,000, FMV \$50,000) to the Taylor Family Foundation. If Stock A is publicly traded, Taylor deducts its \$50,000 FMV, within the 20% limit. If it were stock of a closely held company, the deduction would be only the \$10,000 basis.

<MultipleChoice id="q-xzcdnn">

In 2026, Taylor, who is single and itemizes, has AGI of \$500,000 and taxable income well below the 37% bracket. Taylor gives two assets to the Kodiak Family Foundation, a private nonoperating foundation, and makes no other gifts:

| Asset | Held | Basis | Fair market value |
|---|---|---:|---:|
| Polar Inc. stock, traded on a national exchange | 6 years | \$15,000 | \$45,000 |
| Land | 10 years | 25,000 | 50,000 |

What is Taylor's 2026 charitable contribution deduction?

- \$37,500
  > This deducts both assets at basis. Publicly traded stock is qualified appreciated stock, deductible at FMV even when given to a private foundation.
- \$62,500
  > This reverses the rules, deducting the stock at basis and the land at FMV. The exception for qualified appreciated stock does not reach land.
- [o] \$67,500
  > The stock is deductible at its \$45,000 FMV and the land at its \$25,000 basis, a total of \$70,000, less the 0.5% floor of \$2,500.
- \$92,500
  > This deducts both assets at FMV, the rule for gifts to public charities. Other appreciated property given to a private nonoperating foundation is deductible only at basis.

Long-term capital gain property given to a private nonoperating foundation is deductible at basis, except qualified appreciated stock, which is deductible at FMV. The Polar Inc. stock qualifies (\$45,000), and the land does not (\$25,000). The \$70,000 total is within the 20% of AGI limit for capital gain property given to a private foundation (\$100,000), so the only other step is the 0.5% floor: \$70,000 - \$2,500 = \$67,500. Giving the land to a public charity instead would have allowed a deduction based on its \$50,000 value.

</MultipleChoice>

---

## Year-End Tax Planning {/* #year-end-tax-planning */}

Year-end planning is where the pieces of this chapter come together: before December 31, you review a client's projected income and deductions and recommend moves such as deferring income, bunching charitable gifts, harvesting losses, and topping up retirement and health accounts. The principle is to recognize income in the year it is taxed at the lower effective rate, after phase-outs, and to take deductions in the year they save the most, while making sure the estimated tax safe harbors are met. [Year-End Tax Planning](./year-end-tax-planning.md) works through the projection, the timing rules and scheduled changes in the law, and a full case.

---

## Summary {/* #summary */}

| Topic | Key Concept |
|---|---|
| ISOs | No regular tax at grant or exercise; bargain element is an AMT adjustment; qualifying disposition produces long-term capital gain |
| NQSOs | Bargain element is ordinary income at exercise; basis is FMV at exercise |
| Restricted stock and RSUs | Ordinary income at vesting or delivery; §83(b) (restricted stock only) moves income to grant |
| AMT | Regular taxable income plus adjustments and preferences, less an exemption that phases out at 50% from 2026 |
| Kiddie tax | Net unearned income of a qualifying child is taxed at the parent's rate |
| Imputed interest | Below-market loans are recast at the AFR; the deemed transfer is a gift, compensation, or dividend |
| Foreign earned income | FEIE for earned income only, with stacking; foreign tax credit as the alternative |
| FSAs and HSAs | Pretax medical and dependent care dollars; dependent care exclusion is \$7,500 from 2026; HSAs carry over and can be invested |
| Deductions | Permanent larger standard deduction; four temporary deductions for 2025-2028; SALT cap with phase-down; 0.5% charitable floor and 2/37 limit from 2026 |
| Estimated taxes | Lesser of 90% of current-year tax or 100% (110%) of prior-year tax |
| Noncash charitable gifts | Give appreciated long-term property; sell loss property and give the cash |
| Year-end planning | Income in the lower-rate year, deductions in the higher-rate year; covered in [Year-End Tax Planning](./year-end-tax-planning.md) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-vf2t8w">

Bear Co. grants its employee Kim 1,000 restricted stock units in 2024. The units vest, and Bear Co. delivers 1,000 shares to Kim, on March 1, 2026, when the stock trades at \$40 per share. On December 1, 2026, when the shares trade at \$55, Kim gives all of them to a public charity. Kim itemizes, has AGI of \$300,000, and makes no other gifts. What is Kim's 2026 charitable contribution deduction?

- \$0
  > This gives the shares a zero basis because Kim paid nothing for them. The \$40,000 of ordinary income Kim reported when the shares were delivered is her basis.
- [o] \$38,500
  > Kim held the shares only 9 months, so they are deductible at their \$40,000 basis, less the 0.5% floor of \$1,500.
- \$40,000
  > This leaves out the 0.5% floor. Starting in 2026, itemized gifts are deductible only to the extent they exceed 0.5% of the contribution base, here \$1,500.
- \$53,500
  > This deducts the shares at FMV, as if the holding period began at the grant in 2024. For RSUs, the holding period starts when the shares are delivered, so these are short-term.

An RSU produces ordinary income when the shares are delivered: Kim reported \$40,000 on March 1, 2026, which became her basis and started her holding period. When she gave the shares away 9 months later, they were property held 1 year or less, which is deductible only at basis (or FMV if lower): \$40,000. The total is well within the 50% of AGI limit for such property, and the 0.5% floor (0.5% × \$300,000 = \$1,500) leaves \$38,500. Waiting until after March 1, 2027, would have made the shares long-term capital gain property deductible at full FMV.

</MultipleChoice>

<MultipleChoice id="q-avx367">

Morgan's 2026 tax was \$60,000 on AGI of \$220,000. In 2027, Morgan exercises incentive stock options and still holds the shares at year end. Morgan projects 2027 regular income tax of \$58,000 and a tentative minimum tax of \$70,000. What is Morgan's required annual payment for 2027, the total of withholding and estimated payments needed to avoid an underpayment penalty?

- \$52,200
  > This takes 90% of the regular tax alone. The AMT is part of the tax that the estimated tax rules cover.
- \$54,000
  > This applies 90% to the 2026 tax. The 90% test uses the current year's tax; the prior-year test uses 100% or 110% of last year's tax.
- \$60,000
  > This uses 100% of the 2026 tax. Morgan's 2026 AGI exceeded \$150,000, so the prior-year test is 110%, or \$66,000, which is more than 90% of the 2027 tax.
- [o] \$63,000
  > Morgan's 2027 tax, including \$12,000 of AMT, is \$70,000, and 90% of it is less than 110% of the 2026 tax.

Morgan's 2027 tax is the larger tentative minimum tax, \$70,000: \$58,000 of regular tax plus \$12,000 of AMT caused by the ISO exercise. The estimated tax rules count the AMT, so 90% of the current year's tax is \$63,000. Because 2026 AGI exceeded \$150,000, the prior-year safe harbor is 110% × \$60,000 = \$66,000. The required annual payment is the lesser, \$63,000, or \$15,750 a quarter. A client who exercises ISOs early in the year should size the estimates with the AMT in mind.

</MultipleChoice>

<MultipleChoice id="q-qcaazv">

In 2026, Alex, who files as single and itemizes, has MAGI of \$525,000 and pays \$50,000 of state income and property taxes. For 2026, the SALT cap is \$40,400, reduced by 30% of MAGI above \$505,000 but not below \$10,000. In computing alternative minimum taxable income, what amount of state and local taxes does Alex add back to regular taxable income?

- \$0
  > This treats state and local taxes as deductible for AMT. They are not, so the amount deducted for regular tax is added back.
- \$10,000
  > This uses the \$10,000 cap that applied before 2025, which now serves only as the floor of the phase-down. Alex's reduced cap is \$34,400.
- \$15,600
  > This adds back the taxes the cap disallowed. Those were never deducted for regular tax, so there is nothing to add back; the add-back is the amount deducted.
- [o] \$34,400
  > The cap falls by 30% × \$20,000 = \$6,000, to \$34,400, which is the amount Alex deducts for regular tax and therefore adds back for AMT.

The 2026 SALT cap of \$40,400 shrinks by 30% of MAGI above \$505,000: 30% × (\$525,000 - \$505,000) = \$6,000, leaving \$34,400. Alex paid \$50,000, so the regular tax deduction is \$34,400. State and local taxes are not deductible in computing AMTI, so Alex adds back the \$34,400 deducted. The \$15,600 the cap disallowed never reduced regular taxable income, so it needs no adjustment.

</MultipleChoice>

<MultipleChoice id="q-dggs44">

In 2026, Dana's 17-year-old child, whom Dana claims as a dependent, has \$2,500 of interest income and no other income. Dana's marginal rate is 32%, and the child's own rate is 10%. For 2026, the kiddie tax base amount is \$1,350. What is the child's 2026 income tax?

- \$0
  > This gives the child the \$16,100 standard deduction for a single filer. A dependent with only unearned income gets a standard deduction of \$1,350.
- [o] \$115
  > The child's taxable income is \$2,500 - \$1,350 = \$1,150, taxed at the child's 10% rate. Unearned income does not exceed \$2,700, so none of it is taxed at Dana's rate.
- \$250
  > This taxes all \$2,500 at the child's rate and leaves out the child's \$1,350 standard deduction.
- \$368
  > This taxes the \$1,150 of taxable income at Dana's 32% rate. The kiddie tax reaches only unearned income above \$2,700.

The first \$1,350 of the child's unearned income is offset by the dependent's standard deduction. The kiddie tax applies only to net unearned income, the amount above \$2,700, and the child has none. The remaining \$1,150 is taxed at the child's own 10% rate, for a tax of \$115. Keeping a child's investment income at or below \$2,700 keeps all of it at the child's rates.

</MultipleChoice>

<MultipleChoice id="q-3xe8re">

On January 1, 2026, Grizzly Inc. lends its employee Quinn \$150,000, interest-free and payable on demand, and Quinn uses the money to buy corporate bonds. The loan is outstanding all year, and the applicable federal rate is 4%. The bonds pay Quinn \$7,000 of interest for 2026, Quinn has no other investment income or investment expenses, and Quinn itemizes deductions. By how much do the amounts imputed under §7872 increase Quinn's AGI and taxable income, respectively?

- \$0; \$0
  > This nets the deemed interest against the deemed compensation in AGI. The compensation is in AGI, but investment interest is an itemized deduction, so it reduces only taxable income.
- [o] \$6,000; \$0
  > Quinn has \$6,000 of compensation income, and the \$6,000 of deemed interest is investment interest, fully deductible because Quinn's \$7,000 of net investment income exceeds it.
- \$6,000; \$6,000
  > This treats the deemed interest as nondeductible personal interest. Quinn used the loan to buy bonds, so the deemed interest is investment interest.
- \$12,000; \$6,000
  > This also counts the deemed interest as Quinn's income. Quinn is treated as paying that interest to Grizzly, which reports it as interest income.

Section 7872 treats Grizzly as paying Quinn 4% × \$150,000 = \$6,000 of compensation and Quinn as paying it back as interest. The compensation raises Quinn's AGI by \$6,000. Because Quinn used the loan to buy bonds, the deemed interest is investment interest, an itemized deduction allowed up to net investment income, here \$7,000, so the full \$6,000 is deductible and taxable income does not change. Grizzly reports \$6,000 of interest income and deducts \$6,000 of compensation.

</MultipleChoice>

<MultipleChoice id="q-zkgndc">

In 2026, Lee, a U.S. citizen who files as single and is 67 years old, works in Country Z as an employee and excludes \$30,000 of foreign wages under the foreign earned income exclusion. Lee's AGI, after the exclusion, is \$90,000, and Lee has a valid Social Security number. What is Lee's 2026 senior deduction?

- \$0
  > This uses the car loan interest phase-out of \$200 for each \$1,000 over the threshold. The senior deduction falls by 6% of MAGI over \$75,000.
- \$1,500
  > This uses the phase-out for tips and overtime, \$100 for each \$1,000 over the threshold. The senior deduction falls by 6% of MAGI over \$75,000.
- [o] \$3,300
  > MAGI adds the \$30,000 of excluded wages back to AGI, for \$120,000, and the \$6,000 deduction falls by 6% × \$45,000 = \$2,700.
- \$5,100
  > This measures the phase-out with AGI alone (6% × \$15,000 = \$900). MAGI for the temporary deductions adds back foreign earned income excluded under §911.

The senior deduction is \$6,000 for a taxpayer age 65 or older, reduced by 6% of MAGI above \$75,000 for a single filer. For this deduction, MAGI is AGI plus income excluded under the foreign earned income exclusion: \$90,000 + \$30,000 = \$120,000. The reduction is 6% × \$45,000 = \$2,700, leaving \$3,300. The deduction is taken after AGI, so it reduces Lee's taxable income but not AGI.

</MultipleChoice>

<MultipleChoice id="q-vrfac9">

Logan, who is single, earns a salary of \$80,000 in 2026, has a 24% marginal income tax rate, and pays FICA tax of 7.65% on all wages. Logan elects to put \$2,000 into the employer's health FSA through its cafeteria plan and uses all of it for qualified medical expenses during the year. Logan takes the standard deduction. Compared with paying the same expenses out of after-tax pay, how much federal tax does the FSA save Logan for 2026?

- \$153
  > This counts only the FICA savings. The salary reduction also removes the \$2,000 from income subject to income tax.
- \$480
  > This counts only the income tax savings. Salary reductions through a cafeteria plan also escape FICA.
- [o] \$633
  > The \$2,000 escapes both the 24% income tax and the 7.65% FICA tax: 31.65% × \$2,000.
- \$786
  > This also counts the employer's 7.65% share of FICA. That saving goes to the employer, not to Logan.

Salary reductions for a health FSA through a cafeteria plan are excluded from both income and FICA wages. Logan saves 24% × \$2,000 = \$480 of income tax and 7.65% × \$2,000 = \$153 of FICA, \$633 in all. Because Logan takes the standard deduction, paying the expenses directly would have produced no deduction, so the FSA is the only way to pay them with pretax dollars. The savings depend on spending the full election, since unspent amounts are generally forfeited.

</MultipleChoice>

<MultipleChoice id="q-bjvkcf">

Avery has self-only coverage under a high-deductible health plan for all of 2026 and wants to contribute to an HSA. Which of the following, if it also covers Avery for all of 2026, would make Avery ineligible to contribute?

- A limited-purpose dental and vision FSA
  > A limited-purpose FSA that pays only dental and vision costs is allowed alongside an HSA.
- Telehealth coverage before the deductible
  > Coverage of telehealth before the deductible is permanently allowed and does not affect HSA eligibility.
- A direct primary care plan at \$100 a month
  > Starting in 2026, a direct primary care arrangement does not disqualify the account.
- [o] An employer's general-purpose health FSA
  > A general-purpose health FSA pays medical costs before the HDHP deductible is met, so it is other health coverage that ends HSA eligibility.

An HSA requires HDHP coverage and no other health coverage that pays benefits before the deductible, with a few exceptions. A limited-purpose FSA for dental and vision costs, telehealth coverage, and, starting in 2026, a direct primary care arrangement are all allowed. A general-purpose health FSA is not, so Avery would have to choose between it and the HSA, or ask whether the employer offers a limited-purpose FSA instead.

</MultipleChoice>

<MultipleChoice id="q-sj2js6">

In 2026, Skyler, who files as single, pays \$4,000 of interest on a loan taken out in March 2026 to buy a new car for personal use. The car's final assembly was in the United States, the loan is secured by the car, and Skyler reports the vehicle identification number on the return. Skyler's MAGI is \$104,500. What is Skyler's 2026 deduction for car loan interest?

- [o] \$3,000
  > MAGI exceeds \$100,000 by \$4,500, which counts as 5 portions of \$1,000, so the deduction falls by 5 × \$200 = \$1,000.
- \$3,200
  > This ignores the partial \$1,000. The reduction is \$200 for each \$1,000 or part of \$1,000, so \$4,500 counts as 5.
- \$3,500
  > This uses the phase-out for tips and overtime, \$100 for each \$1,000. Car loan interest falls by \$200 for each \$1,000 or part.
- \$4,000
  > This leaves out the phase-out. Skyler's MAGI exceeds the \$100,000 threshold for a single filer.

The interest qualifies: the loan was taken out after 2024 to buy a new, U.S.-assembled car for personal use, it is secured by the car, and the VIN is on the return. The \$4,000 is under the \$10,000 limit. MAGI exceeds \$100,000 by \$4,500, and each \$1,000 or part of \$1,000 cuts the deduction by \$200, so the reduction is 5 × \$200 = \$1,000 and the deduction is \$3,000. It reduces taxable income but not AGI.

</MultipleChoice>

<MultipleChoice id="q-3yug6t">

In 2026, Jordan, who itemizes, wins \$20,000 at a casino and has \$21,000 of wagering losses during the year. Jordan is not a professional gambler. What amount of wagering losses can Jordan deduct for 2026?

- \$0
  > This treats wagering losses as a miscellaneous itemized deduction subject to the eliminated 2% floor. Wagering losses are a separate itemized deduction that remains allowed.
- \$18,000
  > This applies 90% to the \$20,000 of winnings. The 90% applies to the losses, and the result is then limited to the winnings.
- [o] \$18,900
  > Starting in 2026, 90% of wagering losses are deductible, 90% × \$21,000, and that amount is less than the \$20,000 of winnings.
- \$20,000
  > This applies the rule through 2025, which allowed losses in full up to the winnings. Starting in 2026, only 90% of losses count.

Jordan includes the \$20,000 of winnings in gross income. Starting in 2026, only 90% of wagering losses are deductible, and only up to wagering gains: 90% × \$21,000 = \$18,900, which is less than \$20,000. Although Jordan lost \$1,000 overall, \$1,100 of net gambling income is taxed.

</MultipleChoice>

<MultipleChoice id="q-zswtd7">

Parker, who is married and files separate returns for 2026 and 2027, had 2026 AGI of \$80,000 and total 2026 tax of \$12,000. Parker is self-employed, has no withholding, and projects total 2027 tax of \$20,000, including self-employment tax. What quarterly estimated tax payment for 2027 avoids an underpayment penalty?

- \$2,700
  > This applies 90% to the 2026 tax. The prior-year safe harbor is 100% of last year's tax, or 110% at Parker's AGI.
- \$3,000
  > This uses 100% of the 2026 tax. For a married person filing separately, the 110% rule applies when prior-year AGI exceeds \$75,000, not \$150,000.
- [o] \$3,300
  > The required annual payment is 110% of the 2026 tax, \$13,200, which is less than 90% of the 2027 tax, and a quarter of it is \$3,300.
- \$4,500
  > This uses 90% of the 2027 tax, \$18,000. The required annual payment is the lesser of that amount and the prior-year amount.

Because Parker files separately and 2026 AGI of \$80,000 exceeded \$75,000, the prior-year safe harbor is 110% × \$12,000 = \$13,200. That is less than 90% × \$20,000 = \$18,000, so the required annual payment is \$13,200, paid in four installments of \$3,300. Estimated tax covers self-employment tax as well as income tax. Parker will owe the remaining \$6,800 with the return, without a penalty.

</MultipleChoice>

<MultipleChoice id="q-3v6fac">

In 2026, Taylor, who is single and itemizes, has AGI of \$200,000 and wants to give \$30,000 to a public charity. Taylor gives the charity Kodiak Corp. stock held for 4 years, with a basis of \$45,000 and a fair market value of \$30,000, and makes no other gifts. What is Taylor's 2026 charitable contribution deduction?

- [o] \$29,000
  > Stock worth less than its basis is deductible at its \$30,000 FMV, and the 0.5% floor (0.5% × \$200,000) reduces the deduction by \$1,000.
- \$29,850
  > This figures the floor as 0.5% of the gift. The floor is 0.5% of the contribution base, which is generally AGI.
- \$30,000
  > This leaves out the 0.5% floor. Starting in 2026, itemized gifts are deductible only to the extent they exceed 0.5% of the contribution base.
- \$44,000
  > This deducts the stock at its \$45,000 basis. Property worth less than its basis is deductible only at FMV, and the built-in loss is lost.

A gift of property worth less than its basis is deductible at FMV, here \$30,000, and the \$15,000 built-in loss is never deducted. The 0.5% floor reduces the deduction by 0.5% × \$200,000 = \$1,000, to \$29,000. Had Taylor sold the stock and given the \$30,000 of cash, Taylor would have the same \$29,000 deduction plus a \$15,000 capital loss to use against other gains.

</MultipleChoice>
