---
uid: bar-stock-compensation
---

# Stock Compensation (Share-Based Payments)

Companies pay employees with stock because it ties pay to the company's success and conserves cash. The accounting question is how to put a cost on something that may be worth a lot or nothing, and that the employee earns only over several years. **ASC 718** answers in three moves: **measure** the award at fair value, **classify** it as equity or a liability, and **recognize** the cost over the period the employee works to earn it. The 2027 BAR blueprint (Area II, Group D) asks you to recall the key concepts (grant date, vesting conditions, valuation inputs and models) and to prepare journal entries from a given fair value for both equity-classified and liability-classified awards. This chapter covers the vocabulary first, then equity awards, liability awards, valuation inputs and the private company expedients, forfeitures, modifications, and profits interests.

---

## The Framework {/* #the-framework */}

ASC 718 applies whenever an entity acquires goods or services by issuing, or offering to issue, its own shares, options, or other equity instruments, or by incurring liabilities that are based on the price of its shares or that may be settled in its shares. It covers awards to **employees and nonemployees** alike, and it can also cover the profits interests that partnerships and LLCs grant (see [Profits Interests](#profits-interests) below).

```mermaid
graph LR
    A["Grant date<br/>Measure fair value"] --> B["Vesting period<br/>Recognize cost"]
    B --> C["Settlement<br/>Exercise or expiration"]
    style A fill:#c2e2ff,stroke:#333
    style B fill:#b4efbf,stroke:#333
    style C fill:#fef925,stroke:#333
```

A few terms carry most of the weight:

| Term | Meaning |
| --- | --- |
| **Grant date** | The date the employer and employee reach a mutual understanding of the key terms. It is the measurement date for equity-classified awards. |
| **Vesting** | The employee earns the right to the award by satisfying its conditions. |
| **Requisite service period** | The period over which the employee must provide service to earn the award, usually the vesting period. Compensation cost is recognized over it. |
| **Exercise (strike) price** | The price the option holder pays for each share. |
| **Fair value** | The price at which the award would be exchanged between willing parties, estimated with an option pricing model. |
| **Intrinsic value** | The share price minus the exercise price. ASC 718 uses it only in limited cases, such as the nonpublic entity election described below. |

On the exam, the fair value of an award is **given**. You will not compute a Black-Scholes value, but you should know what the inputs are and which way each one moves the answer.

<MultipleChoice>

On January 1, Year 1, Polar Inc. grants employees 6,000 stock options to buy its common stock at \$20 per share, the market price of a share on that date. The grant-date fair value of each option, estimated with an option pricing model, is \$5. The options cliff-vest after 3 years, and Polar expects all of them to vest. On December 31, Year 1, the share price is \$23. What amount should Polar recognize as compensation cost for the options for Year 1?

- \$0
  > This measures the options at their intrinsic value on the grant date, which is zero because the exercise price equals the share price. Compensation cost is based on grant-date fair value, which includes the chance that the share price will rise.
- \$6,000
  > This remeasures the options at their intrinsic value at year-end, (\$23 - \$20) × 6,000 × 1/3. An award settled in shares is measured once, at its grant-date fair value.
- [o] \$10,000
  > The \$30,000 grant-date fair value (6,000 × \$5), recognized evenly over the 3-year requisite service period.
- \$30,000
  > This recognizes the whole grant-date fair value at once. The employees earn the options by working until they vest, so the cost is spread over the 3-year requisite service period.

The grant date is the measurement date for an award settled in shares, and the award is measured at fair value, not intrinsic value. Total cost is 6,000 × \$5 = \$30,000, recognized over the 3-year requisite service period, or \$10,000 a year. The \$23 share price at year-end does not matter, because the options are not remeasured.

</MultipleChoice>

### Vesting Conditions {/* #vesting-conditions */}

How an award vests changes how its cost is measured and recognized.

| Condition | Example | Effect on the accounting |
| --- | --- | --- |
| **Service condition** | Employee must work for 3 years | Cost is recognized over the 3 years |
| **Performance condition** | Revenue must exceed \$10 million | Not built into fair value. Cost is recognized only if achieving the target is **probable**; the cumulative cost is adjusted when that assessment changes |
| **Market condition** | Share price must reach \$50 | Built into the **grant-date fair value**. Cost is recognized if the employee provides the service, even if the target is never met |

The contrast between the last two rows is a favorite exam point. If a performance target turns out to be unreachable, previously recognized cost is reversed. If a market target is missed, nothing is reversed, because the chance of missing it was already priced into the fair value.

<MultipleChoice>

On January 1, Year 1, Polar Inc. grants a group of managers 12,000 stock options that vest on December 31, Year 3, if the managers are still employed and Polar's share price has reached \$60 by that date. The grant-date fair value, estimated with a Monte Carlo simulation that reflects the share price target, is \$6 per option. Polar accounts for forfeitures as they occur. A manager holding 1,000 of the options leaves in Year 2, and the others stay through Year 3. On December 31, Year 3, Polar's share price is \$48, so the target is missed, and each option's fair value is \$2. What total compensation cost should Polar recognize for the options over Years 1 through 3?

- \$0
  > This treats the share price target like a performance condition and reverses the cost when the target is missed. A market condition is built into the grant-date fair value, so cost is recognized for every manager who provides the service.
- \$22,000
  > This remeasures the options at their \$2 fair value on December 31, Year 3. Options settled in shares are equity-classified and measured once, at the grant date.
- [o] \$66,000
  > Cost is recognized for the 11,000 options held by the managers who stayed through Year 3, at the \$6 grant-date fair value, even though the share price target was missed.
- \$72,000
  > This includes the 1,000 options of the manager who left in Year 2. Failing a service condition forfeits the award, and the cost recognized for it is reversed.

The share price target is a market condition. Its effect is already reflected in the \$6 grant-date fair value, so missing the target reverses nothing, as long as the employees provide the required service. The requirement to stay employed through Year 3 is a service condition, and the manager who left in Year 2 did not meet it, so the cost for those 1,000 options is reversed when they are forfeited. Total cost is 11,000 × \$6 = \$66,000, recognized over the three years. The options never become exercisable, but the cost remains in paid-in capital.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Bear Co. grants managers 9,000 stock options that vest on December 31, Year 3, if the managers are still employed and Bear's cumulative revenue for Years 1 through 3 exceeds \$50 million. The grant-date fair value is \$10 per option, and Bear expects no forfeitures. At December 31, Year 1, Bear judges that meeting the revenue target is not probable and recognizes no cost. During Year 2, Bear signs several large contracts, and at December 31, Year 2, it judges the target probable. On that date, each option's fair value is \$8. What amount should Bear recognize as compensation cost for the options for Year 2?

- \$0
  > This waits until the revenue target is actually met. For a performance condition, cost is recognized once meeting the target becomes probable.
- \$30,000
  > This recognizes only Year 2's third of the cost. When the probability assessment changes, the cumulative cost is caught up to the portion of service completed, which includes Year 1.
- [o] \$60,000
  > The cumulative cost for 2 of the 3 years of service, 9,000 × \$10 × 2/3, all recognized in Year 2 because nothing was recognized in Year 1.
- \$90,000
  > This recognizes the whole cost as soon as the target becomes probable. The cost is still attributed over the 3-year service period, so only two-thirds of it belongs to the first two years.

A revenue target is a performance condition. It is not built into the \$10 grant-date fair value; instead, cost is recognized only while meeting the target is probable, and the cumulative cost is adjusted when that assessment changes. Total cost if the options vest is 9,000 × \$10 = \$90,000. At the end of Year 2, two of the three years of service are complete, so the cumulative cost is \$60,000, and because nothing was recognized in Year 1, all \$60,000 is Year 2 cost. The options are settled in shares, so their \$8 fair value at December 31, Year 2, is not used.

</MultipleChoice>

---

## Equity-Classified Awards {/* #equity-classified-awards */}

An award is **equity-classified** when it will be settled by issuing the entity's own shares. Stock options and restricted stock units are the usual examples. Fair value is measured **once, at the grant date**, and is never remeasured, however much the share price moves afterward. Each period's cost is credited to an equity account (additional paid-in capital).

### Example: Bear Co. Stock Options {/* #example-bear-co-stock-options */}

On January 1, Year 1, Bear Co. grants employees 10,000 options to buy its \$1 par common stock at \$25 per share. The grant-date fair value is \$8 per option, the options cliff-vest after 4 years, and Bear Co. expects no forfeitures.

Total compensation cost is 10,000 × \$8 = \$80,000, recognized evenly at \$80,000 / 4 = \$20,000 per year. The same entry is made at the end of each of Years 1 through 4:

```journal
Dec 31, Year 1
Dr. Compensation Expense[x] 20,000
Cr. Additional Paid-In Capital (Stock Options)[e] 20,000
```

After vesting, the employees exercise all 10,000 options and pay \$250,000 (10,000 × \$25). The option account is closed into common stock and APIC:

```journal
Dr. Cash[a] 250,000
Dr. Additional Paid-In Capital (Stock Options)[e] 80,000
Cr. Common Stock[e] 10,000
Cr. Additional Paid-In Capital[e] 320,000
```

If the options instead expire unexercised (because the share price stayed below \$25), the cost already recognized is **not** reversed. The balance is simply moved to ordinary APIC:

```journal
Dr. Additional Paid-In Capital (Stock Options)[e] 80,000
Cr. Additional Paid-In Capital[e] 80,000
```

<MultipleChoice>

On January 1, Year 1, Polar Inc. grants employees 10,000 options to buy its \$1 par common stock at \$25 per share. The grant-date fair value is \$8 per option, the options cliff-vest after 4 years, and all of them vest. In Year 5, when the share price is \$40, employees exercise 8,000 options; the other 2,000 expire unexercised. Ignore income taxes. By what total amount do the grant, vesting, exercise, and expiration of these options increase Polar's total stockholders' equity?

- [o] \$200,000
  > Only the cash employees pay on exercise (8,000 × \$25) adds to equity. The \$80,000 credited to paid-in capital is offset by the same compensation expense in retained earnings, and the later entries move amounts between equity accounts.
- \$264,000
  > This takes the credits to common stock and APIC in the exercise entry. \$64,000 of that comes out of APIC (stock options), which is already part of equity.
- \$280,000
  > This adds the \$80,000 credited to APIC over the vesting period but ignores that the compensation expense reduced retained earnings by the same amount.
- \$320,000
  > This values the shares issued at the \$40 market price on exercise. Equity increases by the cash the employees pay; the options' value was already recognized at the grant-date fair value.

Over the vesting period, Polar debits compensation expense and credits APIC (stock options) for \$80,000, so paid-in capital rises and retained earnings falls by the same amount, with no net effect on total equity. On exercise, Polar receives \$200,000 of cash and moves \$64,000 from APIC (stock options) into common stock (\$8,000) and APIC (\$256,000). On expiration, the remaining \$16,000 moves to ordinary APIC and is not reversed. Only the \$200,000 of cash changes total equity.

</MultipleChoice>

### Example: Bear Co. Restricted Stock Units {/* #example-bear-co-restricted-stock-units */}

A **restricted stock unit (RSU)** entitles the employee to receive a share when it vests, with no exercise price. Its grant-date fair value is generally the share price on the grant date.

On January 1, Year 1, Bear Co. grants an executive 4,500 RSUs when its share price is \$40. The RSUs cliff-vest after 3 years. Total cost is 4,500 × \$40 = \$180,000, or \$60,000 a year:

```journal
Dec 31, Year 1
Dr. Compensation Expense[x] 60,000
Cr. Additional Paid-In Capital (RSUs)[e] 60,000
```

When the RSUs vest at the end of Year 3, Bear Co. issues 4,500 shares of \$1 par stock:

```journal
Dec 31, Year 3
Dr. Additional Paid-In Capital (RSUs)[e] 180,000
Cr. Common Stock[e] 4,500
Cr. Additional Paid-In Capital[e] 175,500
```

<MultipleChoice>

On January 1, Year 1, Panda Industries grants an executive 3,000 RSUs when its \$1 par common stock trades at \$50 per share. The RSUs cliff-vest after 4 years, and Panda recognizes \$37,500 of compensation cost each year. On December 31, Year 4, when the share price is \$65, the RSUs vest and Panda issues 3,000 shares to the executive. In the entry to issue the shares, what amount should Panda credit to additional paid-in capital?

- \$0
  > This credits the whole \$150,000 to common stock. Common stock is credited only for the \$3,000 par value of the shares issued, and the rest goes to additional paid-in capital.
- [o] \$147,000
  > The \$150,000 balance in APIC (RSUs), 3,000 × \$50, less the \$3,000 par value credited to common stock.
- \$150,000
  > This credits the whole \$150,000 to APIC and leaves out common stock. The \$1 par value of the 3,000 shares issued is credited to common stock.
- \$192,000
  > This measures the shares at the \$65 share price on the vesting date, less par. An award settled in shares is measured at the grant date, and the shares are issued for the \$150,000 already in APIC (RSUs).

An RSU's grant-date fair value is generally the share price on the grant date, so total cost is 3,000 × \$50 = \$150,000, recognized at \$37,500 a year and credited to APIC (RSUs). The award is equity-classified, so the \$65 share price at vesting plays no role. When the shares are issued, the \$150,000 moves out of APIC (RSUs): \$3,000 to common stock for par and \$147,000 to APIC.

```journal
Dec 31, Year 4
Dr. Additional Paid-In Capital (RSUs)[e] 150,000
Cr. Common Stock[e] 3,000
Cr. Additional Paid-In Capital[e] 147,000
```

</MultipleChoice>

### Graded Vesting {/* #graded-vesting */}

Suppose instead the RSUs vested one-third each year (**graded vesting**), so each \$60,000 tranche is earned over a different period. For an award with only service conditions, the entity makes a policy election:

- **Straight-line** over the total service period: \$60,000 each year. The cumulative cost recognized must at least equal the value of the tranches already vested, which it does here.
- **Graded (accelerated) attribution**: each tranche is treated as a separate award and expensed over its own vesting period.

| Year | Tranche 1 (1 year) | Tranche 2 (2 years) | Tranche 3 (3 years) | Graded expense | Straight-line expense |
| --- | --: | --: | --: | --: | --: |
| 1 | \$60,000 | \$30,000 | \$20,000 | \$110,000 | \$60,000 |
| 2 | | \$30,000 | \$20,000 | \$50,000 | \$60,000 |
| 3 | | | \$20,000 | \$20,000 | \$60,000 |
| **Total** | **\$60,000** | **\$60,000** | **\$60,000** | **\$180,000** | **\$180,000** |

Both methods recognize \$180,000 in total; graded attribution simply front-loads it. The election is only for awards with service conditions alone: graded-vesting awards with performance or market conditions must use graded attribution.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. grants employees 8,000 restricted stock units (RSUs) when its share price is \$30. One-fourth of the RSUs vest on December 31 of each of Years 1 through 4 if the employee is still employed. The award has only a service condition, Grizzly expects no forfeitures, and it has elected graded (accelerated) attribution. What amount should Grizzly recognize as compensation cost for the RSUs for Year 2?

- \$60,000
  > This uses straight-line attribution over the 4-year service period. Under the graded election, each tranche is a separate award expensed over its own vesting period, which front-loads the cost.
- [o] \$65,000
  > Tranches 2, 3, and 4 each recognize a year's share of their \$60,000 cost: \$30,000 + \$20,000 + \$15,000. Tranche 1 was fully expensed in Year 1.
- \$125,000
  > This is the Year 1 cost under graded attribution, which includes all of tranche 1 and half of tranche 2. By Year 2, tranche 1 has been fully expensed.
- \$190,000
  > This is the cumulative cost through Year 2 (\$125,000 + \$65,000). The Year 2 cost is only the amount added in Year 2.

Total cost is 8,000 × \$30 = \$240,000, or \$60,000 for each of the four tranches. Under graded attribution, each tranche is expensed over its own vesting period: tranche 1 over 1 year, tranche 2 over 2 years, tranche 3 over 3 years, and tranche 4 over 4 years. Year 1 cost is \$60,000 + \$30,000 + \$20,000 + \$15,000 = \$125,000, and Year 2 cost is \$30,000 + \$20,000 + \$15,000 = \$65,000. Straight-line attribution would recognize \$60,000 in each year; both methods total \$240,000.

</MultipleChoice>

---

## Liability-Classified Awards {/* #liability-classified-awards */}

An award is **liability-classified** when the entity must, or can be required to, settle it in **cash** or other assets. Cash-settled **stock appreciation rights (SARs)** and phantom stock plans are the common examples. Shares the employee can put back to the company for cash within six months after the shares are issued are also liabilities, because the employee never bears the risks and rewards of owning them for a reasonable period.

```mermaid
graph TD
    A["Will the award be settled<br/>in the entity's own shares?"] -->|Yes| E["Equity-classified"]
    A -->|"No, cash settlement"| L["Liability-classified"]
    E --> E1["Measure once<br/>at grant date"]
    L --> L1["Remeasure at each<br/>reporting date"]
    style E fill:#b4efbf,stroke:#333
    style L fill:#ffd2cc,stroke:#333
```

The difference in measurement drives everything else. Because the company will pay cash based on the share price at settlement, a liability award is **remeasured at fair value at each reporting date until it is settled**. At each date, the cumulative cost equals the current fair value times the portion of the service period completed, and the period's expense is whatever brings the liability up (or down) to that amount:

$$
\text{Cumulative cost} = \text{Fair value per award} \times \text{Number of awards} \times \frac{\text{Service completed}}{\text{Total service period}}
$$

A **nonpublic entity** may elect to measure all of its liability-classified awards at intrinsic value instead of fair value, still remeasured each reporting date.

<MultipleChoice>

Kodiak Corp., a nonpublic entity, has elected to measure all of its liability-classified awards at intrinsic value. On January 1, Year 1, it grants employees 4,000 cash-settled stock appreciation rights (SARs) with a base price of \$20, the value of a share on that date. The SARs cliff-vest after 2 years. Each SAR's fair value, estimated with an option pricing model, is \$7 on January 1, Year 1, and \$9 on December 31, Year 1, when an appraisal values a share at \$26. What amount should Kodiak report as the SAR liability in its December 31, Year 1, balance sheet?

- [o] \$12,000
  > The intrinsic value of \$6 a SAR (\$26 - \$20), times 4,000 SARs, times the half of the service period completed.
- \$14,000
  > This uses the \$7 grant-date fair value, as for an equity-classified award. A liability award is remeasured at each reporting date, here at intrinsic value under Kodiak's election.
- \$18,000
  > This measures the SARs at their \$9 fair value. Kodiak elected intrinsic value, which a nonpublic entity may use for all of its liability-classified awards.
- \$24,000
  > This recognizes the full intrinsic value. Only one of the two years of service is complete, so only half of the cost has been recognized.

Cash-settled SARs are liability-classified, so they are remeasured at each reporting date until they are settled, and a nonpublic entity may elect to remeasure them at intrinsic value instead of fair value. At December 31, Year 1, the intrinsic value is (\$26 - \$20) × 4,000 = \$24,000, and one of the two years of service is complete, so the liability, and Year 1 compensation expense, is \$24,000 × 1/2 = \$12,000.

</MultipleChoice>

### Example: Polar Inc. Cash-Settled SARs {/* #example-polar-inc-cash-settled-sars */}

On January 1, Year 1, Polar Inc. grants employees 6,000 cash-settled SARs with a base price of \$30. Each SAR pays the excess of the share price over \$30. The SARs cliff-vest after 3 years. Fair values per SAR are:

| Date | Fair value per SAR |
| --- | --: |
| Jan 1, Year 1 (grant) | \$7 |
| Dec 31, Year 1 | \$9 |
| Dec 31, Year 2 | \$11 |
| Dec 31, Year 3 (vesting) | \$10 |

The grant-date value plays no role in the accounting, because the award is remeasured at every year-end:

| | Year 1 | Year 2 | Year 3 |
| --- | --: | --: | --: |
| Fair value per SAR | \$9 | \$11 | \$10 |
| Portion of service completed | 1/3 | 2/3 | 3/3 |
| Cumulative cost (and liability balance) | \$18,000 | \$44,000 | \$60,000 |
| **Expense for the year** | **\$18,000** | **\$26,000** | **\$16,000** |

For Year 1, \$9 × 6,000 × 1/3 = \$18,000. For Year 2, \$11 × 6,000 × 2/3 = \$44,000, so the expense is \$44,000 - \$18,000 = \$26,000. Each year's entry has the same form:

```journal
Dec 31, Year 2
Dr. Compensation Expense[x] 26,000
Cr. SAR Liability[l] 26,000
```

On December 31, Year 3, the share price is \$40 and the employees exercise immediately. Polar Inc. pays (\$40 - \$30) × 6,000 = \$60,000, which equals the liability:

```journal
Dec 31, Year 3
Dr. SAR Liability[l] 60,000
Cr. Cash[a] 60,000
```

Total cost for a liability award is not known until settlement. If the fair value falls, the cumulative cost falls with it, and the entity records a credit to compensation expense. If the SARs had stayed outstanding after vesting, Polar Inc. would keep remeasuring the full liability each period, with every change going to expense.

<MultipleChoice>

On January 1, Year 1, Bear Co. grants employees 9,000 cash-settled stock appreciation rights (SARs) that cliff-vest on December 31, Year 4. Bear expects no forfeitures. The fair value of each SAR is \$5 on January 1, Year 1, \$6 on December 31, Year 1, and \$7 on December 31, Year 2. What amount should Bear recognize as compensation expense for the SARs for Year 2?

- \$11,250
  > This spreads the \$5 grant-date fair value evenly over four years, as for an equity-classified award. Cash-settled SARs are liabilities, remeasured at fair value at each reporting date.
- \$13,500
  > This repeats Year 1's measurement (\$6 × 9,000 × 1/4) without remeasuring. At December 31, Year 2, the liability is updated to the \$7 fair value.
- \$15,750
  > This applies the \$7 fair value to Year 2's quarter of the service period only. The remeasurement also covers the quarter of service already provided in Year 1.
- [o] \$18,000
  > The cumulative cost at December 31, Year 2, is \$7 × 9,000 × 2/4 = \$31,500. Less the \$13,500 recognized in Year 1 (\$6 × 9,000 × 1/4), Year 2 expense is \$18,000.

A liability-classified award is remeasured at fair value at each reporting date. The cumulative cost equals the current fair value times the portion of the service period completed, and each year's expense is the change in that amount. At the end of Year 1, the liability is \$6 × 9,000 × 1/4 = \$13,500. At the end of Year 2, it is \$7 × 9,000 × 2/4 = \$31,500, so the Year 2 expense is \$18,000:

```journal
Dec 31, Year 2
Dr. Compensation Expense[x] 18,000
Cr. SAR Liability[l] 18,000
```

</MultipleChoice>

---

## Valuation Inputs {/* #valuation-inputs */}

Options are usually valued with the **Black-Scholes-Merton** model. You will not run the model on the exam, but you should know its six inputs and their directional effects:

| Input | What it is | Effect of an increase on option value |
| --- | --- | --- |
| Current share price | Market price of the underlying share | Increases |
| Exercise price | Price the holder pays per share | Decreases |
| Expected term | Expected time until exercise | Increases |
| Risk-free interest rate | Treasury yield for the expected term | Increases |
| Expected volatility | Expected fluctuation of the share price | Increases |
| Expected dividends | Dividends expected during the option's life | Decreases |

The intuition is that an option holder gains from upside but has limited downside. More time and more volatility both widen the range of outcomes and so add value. A higher exercise price and higher dividends (which the option holder does not receive) both reduce it.

Black-Scholes-Merton assumes a single exercise date and constant inputs. A **binomial (lattice) model** handles early exercise and assumptions that change over time. A **Monte Carlo simulation** is common for awards with market conditions, such as total shareholder return targets, where the payoff depends on the path of the share price.

<MultipleChoice>

Bear Co. estimates the grant-date fair value of employee stock options with the Black-Scholes-Merton model. After reviewing its employees' exercise history, it shortens the expected term from 6 years to 5 years. It also raises the expected dividend yield from 1% to 2%, because its board has announced a higher dividend. What is the effect of each change on the estimated fair value of the options, respectively?

- Increase; increase
  > This reverses both effects. A shorter term leaves less time for the share price to rise, and dividends go to shareholders rather than option holders, so both changes lower the value.
- Increase; decrease
  > This gets the expected term wrong. Less time until exercise narrows the range of possible share prices, which lowers the value of an option.
- Decrease; increase
  > This gets the dividend yield wrong. Dividends lower the share price and are paid to shareholders, not option holders, so higher expected dividends lower the value of an option.
- [o] Decrease; decrease
  > A shorter expected term gives the share price less time to rise above the exercise price, and higher dividends, which the holder does not receive, lower the expected share price.

An option holder gains from upside and has limited downside, so anything that widens the range of possible share prices adds value, and anything that lowers the expected share price takes it away. A shorter expected term narrows the range, so it decreases fair value. A higher expected dividend yield lowers the expected share price, and option holders do not receive dividends, so it also decreases fair value.

</MultipleChoice>

### Practical Expedients for Nonpublic Entities {/* #practical-expedients-for-nonpublic-entities */}

A private company has no quoted share price and often no history of its own volatility, so ASC 718 gives a **nonpublic entity** (broadly, one whose equity does not trade in a public market) several simplifications. Each is an election, not a requirement.

| Expedient | What it allows |
| --- | --- |
| **Calculated value** | If the entity cannot reasonably estimate its own expected volatility, it uses the historical volatility of an appropriate industry sector index instead |
| **Current share price** (ASU 2021-07) | For equity-classified awards, the entity may use as the current share price a valuation performed under the methods that the tax rules for deferred compensation (IRC Section 409A) presume reasonable, such as an independent appraisal |
| **Expected term** | For simple at-the-money options with a service condition, the entity may estimate the expected term as the midpoint between the vesting date and the end of the contractual term |
| **Intrinsic value for liabilities** | The entity may measure all liability-classified awards at intrinsic value, remeasured at each reporting date |

<MultipleChoice>

Grizzly Inc., a nonpublic entity, grants employees stock options with an exercise price equal to the current value of its shares. The options have only a service condition: they cliff-vest after 4 years and have a 10-year contractual term. Grizzly has too little exercise history to estimate the expected term, so it elects the practical expedient for nonpublic entities. Because it cannot estimate its own expected volatility, it also uses the historical volatility of an industry sector index. What expected term should Grizzly use in its option pricing model?

- 4 years
  > This uses the vesting period. Employees cannot exercise before the options vest, and many hold them longer, so the expedient takes the midpoint between vesting and the end of the contractual term.
- 5 years
  > This takes half of the 10-year contractual term. The expedient's midpoint lies between the vesting date and the end of the contractual term, not between the grant date and the end.
- [o] 7 years
  > The midpoint between the vesting date, 4 years after the grant, and the end of the 10-year contractual term: (4 + 10) / 2.
- 10 years
  > This uses the full contractual term. Employees often exercise well before an option expires, so the expected term is shorter than the contractual term.

For a simple at-the-money option with only a service condition, a nonpublic entity may estimate the expected term as the midpoint between the vesting date and the end of the contractual term: (4 + 10) / 2 = 7 years. The industry index volatility is a separate expedient, the calculated value, and does not affect the expected term.

</MultipleChoice>

---

## Forfeitures {/* #forfeitures */}

Employees who leave before vesting **forfeit** their awards, and cost is recognized only for awards that vest. For employee and nonemployee awards, the entity makes a policy election:

- **Estimate forfeitures** at the grant date, then true up the estimate as actual departures differ, through a cumulative catch-up.
- **Account for forfeitures as they occur**: recognize cost as if every award will vest, and reverse the cost of an award in the period it is forfeited.

### Example: Forfeiture True-Up {/* #example-forfeiture-true-up */}

Return to Bear Co.'s grant of 10,000 options (fair value \$8, 4-year cliff vesting), but now assume Bear Co. estimates forfeitures. Through Year 2 it expected 5% to forfeit (9,500 options to vest). During Year 3, departures lead it to expect 8% (9,200 options).

$$
\text{Cumulative cost through Year 3} = 9{,}200 \times \$8 \times \frac{3}{4} = \$55{,}200
$$

$$
\text{Cost recognized through Year 2} = 9{,}500 \times \$8 \times \frac{2}{4} = \$38{,}000
$$

Year 3 expense is \$55,200 - \$38,000 = \$17,200. The catch-up keeps cumulative cost equal to the current estimate times the portion of service completed.

:::note[2027 update: awards to customers]

Under ASU 2025-04 (eligible for testing starting January 1, 2027), the forfeiture election is **not** available for share-based consideration payable to a **customer**, such as warrants that vest based on the customer's purchases. The grantor must estimate forfeitures for those awards, and the vesting condition is treated as a performance condition. Awards to employees and other nonemployees keep the election. See [Revenue Recognition](./revenue-recognition.md) for how these awards reduce revenue.

:::

<MultipleChoice>

On January 1, Year 1, Panda Industries grants employees 20,000 stock options with a grant-date fair value of \$6 each. The options cliff-vest after 4 years. Panda's history suggests that about 10% of options granted are forfeited, but Panda has elected to account for forfeitures as they occur. No employees leave in Year 1. In Year 2, employees holding 2,000 of the options leave. What amount should Panda recognize as compensation expense for the options for Year 2?

- \$18,000
  > This reverses the whole \$12,000 grant-date fair value of the forfeited options. Only the cost already recognized for them (\$3,000 in Year 1) is reversed.
- [o] \$24,000
  > Cumulative cost at the end of Year 2 is 18,000 × \$6 × 2/4 = \$54,000. Less the \$30,000 recognized in Year 1, Year 2 expense is \$24,000.
- \$27,000
  > This recognizes a year's cost for the 18,000 remaining options but does not reverse the \$3,000 recognized in Year 1 for the options forfeited in Year 2.
- \$30,000
  > This ignores the forfeiture. Under the as-they-occur election, the cost of a forfeited award is reversed in the period it is forfeited.

Under the as-they-occur election, Panda recognizes cost as if every option will vest until one is actually forfeited, so the 10% history plays no part. Year 1 cost is 20,000 × \$6 × 1/4 = \$30,000. In Year 2, the cumulative cost for the 18,000 options still outstanding is 18,000 × \$6 × 2/4 = \$54,000, so Year 2 expense is \$54,000 - \$30,000 = \$24,000. That equals a year's cost for the remaining options (\$27,000) less the \$3,000 reversed for the forfeited ones.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. grants employees 15,000 stock options with a grant-date fair value of \$4 each. The options cliff-vest after 3 years. Grizzly has elected to estimate forfeitures. At the grant date it expects 10% of the options to be forfeited, and it recognizes Year 1 cost on that basis. During Year 2, more employees leave than expected, and Grizzly now expects 20% of the options to be forfeited. What amount should Grizzly recognize as compensation expense for the options for Year 2?

- [o] \$14,000
  > Cumulative cost at the end of Year 2 is 12,000 × \$4 × 2/3 = \$32,000. Less the \$18,000 recognized in Year 1 (13,500 × \$4 × 1/3), Year 2 expense is \$14,000.
- \$16,000
  > This applies the new estimate to Year 2's third of the service period only (12,000 × \$4 × 1/3). A change in the forfeiture estimate is a cumulative catch-up, so the cost recognized in Year 1 is also brought in line with it.
- \$18,000
  > This keeps the original estimate of 10%. Under the estimate election, the estimate is trued up when expected forfeitures change, so Year 2 reflects the 20% now expected.
- \$32,000
  > This is the cumulative cost through Year 2. The Year 2 expense is that amount less the \$18,000 already recognized in Year 1.

When an entity estimates forfeitures, a change in the estimate is recognized through a cumulative catch-up, so cumulative cost always equals the current estimate times the portion of service completed. Year 1 cost was 13,500 options (90% of 15,000) × \$4 × 1/3 = \$18,000. At the end of Year 2, Grizzly expects 12,000 options (80%) to vest, so cumulative cost is 12,000 × \$4 × 2/3 = \$32,000, and Year 2 expense is \$32,000 - \$18,000 = \$14,000.

</MultipleChoice>

---

## Modifications {/* #modifications */}

A **modification** is any change to the terms of an award, such as lowering the exercise price of options that are underwater (a **repricing**) or extending the time to exercise. ASC 718 treats it as an exchange of the original award for a new one, and the extra value given to the employee is extra compensation:

$$
\text{Incremental cost} = \text{FV of modified award} - \text{FV of original award immediately before the modification}
$$

For a vested award, the incremental cost is expensed at once. For an unvested award, it is added to the grant-date cost not yet recognized, and the total is spread over the remaining service period. The original grant-date cost is still recognized in full, as long as the award was expected to vest before the modification, so a modification of such an award can add cost but never reduce it. A change that leaves the award's fair value, vesting conditions, and classification all the same needs no modification accounting.

<MultipleChoice>

On January 1, Year 1, Polar Inc. grants employees 5,000 stock options with a grant-date fair value of \$10 each. The options cliff-vest after 4 years, and Polar expects all of them to vest, so it recognizes \$12,500 of cost a year. On January 1, Year 3, Polar shortens the options' contractual term. Each option is worth \$7 immediately before the change and \$5 immediately after, and Polar still expects all of the options to vest. What total compensation cost should Polar recognize for the options over the 4 years?

- \$25,000
  > This measures the whole award at the \$5 fair value of the modified options, as if the modification replaced the original grant. The original grant-date cost is still recognized in full.
- \$37,500
  > This keeps the \$25,000 already recognized and measures the remaining half of the service at the modified fair value (5,000 × \$5 × 2/4). An award that is expected to vest keeps its full grant-date cost.
- \$40,000
  > This subtracts the \$10,000 decline in value, 5,000 × (\$7 - \$5), as negative incremental cost. When the modified award is worth less, the incremental cost is zero, not a reduction.
- [o] \$50,000
  > The original grant-date cost, 5,000 × \$10. The modification lowered the options' value, so there is no incremental cost to add, and the original cost is not reduced.

A modification is treated as an exchange of the original award for a new one. The incremental cost is the fair value of the modified award less the fair value of the original immediately before the modification: (\$5 - \$7) × 5,000, a decrease of \$10,000. A decrease adds no cost, and because the options were expected to vest before the modification, Polar still recognizes the full \$50,000 grant-date cost, \$12,500 in each of the four years.

</MultipleChoice>

### Example: Bear Co. Reprices Its Options {/* #example-bear-co-reprices-its-options */}

Return to Bear Co.'s 10,000 options (grant-date fair value \$8, exercise price \$25, 4-year cliff vesting, \$20,000 of cost a year). At the start of Year 3, after \$40,000 has been recognized, the share price has fallen well below \$25, and Bear Co. lowers the exercise price to \$15. Each option is worth \$2 immediately before the repricing and \$5 immediately after.

$$
\text{Incremental cost} = (\$5 - \$2) \times 10{,}000 = \$30{,}000
$$

The cost still to be recognized is the \$40,000 of original cost not yet expensed plus the \$30,000 of incremental cost, or \$70,000, which is \$35,000 in each of Years 3 and 4:

```journal
Dec 31, Year 3
Dr. Compensation Expense[x] 35,000
Cr. Additional Paid-In Capital (Stock Options)[e] 35,000
```

Total cost over the four years is \$110,000: the original \$80,000 plus the \$30,000 of value the repricing added. If Bear Co. had instead **canceled** the options without granting anything in their place, it would have recognized the \$40,000 of unrecognized cost immediately.

<MultipleChoice>

Grizzly Inc. granted employees 8,000 stock options with a 10-year contractual term and a grant-date fair value of \$4 each. The options vested on December 31, Year 4, and Grizzly has recognized all \$32,000 of their cost. On January 1, Year 5, with the share price well below the exercise price, Grizzly lowers the exercise price. Each option is worth \$2 immediately before the repricing and \$5 immediately after. What amount of compensation cost should Grizzly recognize in Year 5 because of the repricing?

- \$0
  > This treats the cost as complete once the options vested. A repricing gives employees extra value, and that incremental value is compensation even for vested options.
- \$4,000
  > This spreads the \$24,000 of incremental cost over the 6 years left in the contractual term. The options are vested, so no further service is required, and the cost is recognized at once.
- \$8,000
  > This measures the incremental cost against the \$4 grant-date fair value. It is the fair value after the repricing less the fair value immediately before it: \$5 - \$2.
- [o] \$24,000
  > The incremental fair value, (\$5 - \$2) × 8,000, is recognized immediately because the options are already vested.

A repricing is a modification, treated as an exchange of the original options for new ones. The incremental cost is the fair value of the modified options less the fair value of the original options immediately before the modification: (\$5 - \$2) × 8,000 = \$24,000. Because the options are vested, no service period remains, and Grizzly expenses the \$24,000 in Year 5. The \$32,000 already recognized stays as it is.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Bear Co. grants employees 6,000 stock options with a grant-date fair value of \$10 each. The options cliff-vest after 3 years, and Bear recognizes \$20,000 of cost in Year 1. On January 1, Year 2, after its share price has fallen, Bear lowers the exercise price. Each option is worth \$3 immediately before the repricing and \$7 immediately after. Bear expects all of the options to vest. What amount should Bear recognize as compensation expense for the options for Year 2?

- \$20,000
  > This ignores the repricing. The \$24,000 of extra value it gives the employees is also compensation.
- [o] \$32,000
  > The \$40,000 of original cost not yet recognized plus \$24,000 of incremental cost, (\$7 - \$3) × 6,000, spread over the 2 remaining years of service.
- \$41,000
  > This treats the whole \$42,000 fair value of the repriced options (\$7 × 6,000) as incremental cost. The incremental cost is the fair value after the repricing less the fair value immediately before it.
- \$44,000
  > This expenses the \$24,000 of incremental cost at once, as for vested options. These options are unvested, so the incremental cost is spread over the remaining service period with the original cost not yet recognized.

The repricing is a modification. Its incremental cost is (\$7 - \$3) × 6,000 = \$24,000. Because the options are unvested, the incremental cost is added to the \$40,000 of original grant-date cost not yet recognized (\$60,000 - \$20,000), and the \$64,000 total is recognized over the 2 remaining years: \$32,000 in each of Years 2 and 3. Total cost over the three years is \$84,000, the original \$60,000 plus the \$24,000 of incremental value.

</MultipleChoice>

---

## Profits Interests {/* #profits-interests */}

Partnerships and LLCs often pay employees with a **profits interest**: a right to share in the entity's future profits and growth in value, but not in the value that existed when the award was granted. The question is whether such an award is a share-based payment under Topic 718 or a profit-sharing or bonus arrangement under ASC 710 (Compensation, General). ASU 2024-01 (eligible for testing since January 1, 2025) answers it with an example of four cases that apply the ordinary ASC 718 scope test from the start of this chapter: an award is in scope if the holder receives an equity interest, or if a payout is based, at least in part, on the price of the entity's equity or may have to be settled in equity.

| Award | In Topic 718? | Why |
| --- | --- | --- |
| Units that give the holder an equity interest and a share of distributions, vesting with service or on a sale of the company (two of the cases) | Yes | The entity issues equity in exchange for service |
| Phantom units settled in cash at the fair value of the entity's equity units when the company is sold | Yes | The cash payout is based on the price of the entity's equity, so the award is a cash-settled (liability) award |
| Phantom units that pay 1% of the prior year's net income and share in no sale proceeds | No (ASC 710) | The payout is based on an operating metric, not on the price of equity, and can never be settled in equity |

Being in scope settles only which Topic applies. An in-scope award must still be classified as equity or a liability, measured, and recognized under the rules earlier in this chapter.

<MultipleChoice>

Kodiak Partners LLC grants two awards in Year 1. A manager receives Class B units that give her an equity interest in Kodiak and a share of its distributions; they vest after 4 years of service, and Kodiak can never be required to settle them in cash. A sales director receives phantom units that pay cash each year equal to 1% of Kodiak's prior-year net income and share in no sale proceeds. How should Kodiak account for the Class B units and the phantom units, respectively?

- [o] Topic 718 equity award; ASC 710 profit-sharing arrangement
  > The Class B units are equity issued for service, settled only in units. The phantom units pay on an operating metric, not on the price of equity, so they fall under ASC 710.
- Topic 718 equity award; Topic 718 liability award
  > This treats the phantom units as cash-settled share-based awards. Their payout is based on net income, not on the price of Kodiak's equity, and they can never be settled in equity, so they are outside Topic 718.
- ASC 710 profit-sharing arrangement; Topic 718 liability award
  > This reverses the two awards. The Class B units give an equity interest, which puts them in Topic 718, and the phantom units pay on net income, which keeps them out.
- ASC 710 profit-sharing arrangement; ASC 710 profit-sharing arrangement
  > This treats the Class B units as profit sharing because they share in profits. An award that gives the holder an equity interest is a share-based payment under Topic 718, whatever it is called.

An award is in Topic 718 if the holder receives an equity interest, or if its payout is based, at least in part, on the price of the entity's equity or may have to be settled in equity. The Class B units give an equity interest and are settled only in units, so they are an equity-classified award, measured at grant-date fair value and recognized over the 4 years of service. The phantom units pay a share of net income, an operating metric, and can never be settled in equity, so they are a profit-sharing arrangement under ASC 710.

</MultipleChoice>

---

## Summary {/* #summary */}

| Step | Equity-classified award | Liability-classified award |
| --- | --- | --- |
| **Classify** | Settled in the entity's own shares | Settled, or can be required to be settled, in cash |
| **Measure** | Fair value at grant date, fixed | Fair value at each reporting date until settlement (nonpublic entities may elect intrinsic value) |
| **Recognize** | Over the requisite service period | Cumulative cost trued up each period to current fair value |
| **Record** | Dr. Compensation Expense, Cr. APIC | Dr. Compensation Expense, Cr. Liability |
| **Settle** | Close APIC account to common stock and APIC | Debit the liability, credit cash |
