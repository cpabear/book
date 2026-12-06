---
uid: far-fair-value-measurement
---

# Fair Value Measurement

Fair value appears all over the financial statements: investments in securities, assets and liabilities acquired in a business combination, impaired long-lived assets, and items measured under the fair value option. Accounting Standards Codification (ASC) 820 gives one definition of fair value and one framework for measuring it, used wherever another standard calls for fair value. FAR asks you to identify the valuation techniques, apply the key assumptions (market participants, highest and best use, and unit of account), and classify a measurement within the fair value hierarchy. This chapter follows that order: the definition, the assumptions, the approaches, and the hierarchy.

## What Fair Value Means {/* #what-fair-value-means */}

ASC 820 defines **fair value** as:

> The price that would be received to sell an asset or paid to transfer a liability in an **orderly transaction** between **market participants** at the **measurement date**.

Three features of the definition drive almost every exam question.

**It is an exit price.** Fair value is what the entity would receive to sell the asset (or pay to transfer the liability), not what it would pay to buy it.

**It assumes an orderly transaction.** The transaction is assumed to have had normal exposure to the market before the measurement date. A forced sale or liquidation price is not fair value.

**It is market-based, not entity-specific.** Fair value uses the assumptions that **market participants** would use in pricing the asset or liability, including assumptions about risk. Market participants are buyers and sellers in the principal (or most advantageous) market who are independent of the entity, knowledgeable, and able and willing to transact. What the entity itself intends to do with the asset does not matter.

<MultipleChoice>

At December 31, Year 1, Panda Industries holds 500 units of a raw material that it needs to measure at fair value. The following prices per unit apply on that date:

| Price | Per unit |
|---|---:|
| Price Panda would receive in an orderly sale in its principal market | \$58 |
| Price Panda would pay to buy the same units in that market | 62 |
| Price Panda would receive in a forced liquidation sale | 45 |
| Value to Panda of using the units in its own products | 66 |

What is the fair value of the 500 units?

- \$22,500
  > This uses the forced liquidation price. Fair value assumes an orderly transaction with normal exposure to the market, not a forced sale.
- [o] \$29,000
  > Fair value is the exit price in an orderly transaction in the principal market: 500 units × \$58.
- \$31,000
  > This uses the price Panda would pay to buy the units, an entry price. Fair value is the price that would be received to sell the asset.
- \$33,000
  > This uses the value of the units to Panda itself. Fair value is market-based and uses market participants' assumptions, not the entity's own plans.

Each of the three features of the definition rules out one price. Fair value is an exit price, so the \$62 purchase price is out. It assumes an orderly transaction, so the \$45 liquidation price is out. It is market-based rather than entity-specific, so the \$66 value to Panda is out. What remains is the price Panda would receive in an orderly sale in its principal market: 500 × \$58 = \$29,000.

</MultipleChoice>

---

## Principal Market vs. Most Advantageous Market {/* #principal-market-vs-most-advantageous-market */}

Fair value is measured using the price in one market:

1. **Principal market:** the market with the **greatest volume and level of activity** for the asset or liability. If a principal market exists, its price is used, even if a better price is available somewhere else.
2. **Most advantageous market:** used only if there is no principal market. It is the market that **maximizes** the amount received for an asset (or **minimizes** the amount paid for a liability), after transaction costs and transport costs.

The two kinds of costs are treated differently. **Transaction costs** (such as commissions) are used to choose the most advantageous market, but they are **not** deducted in measuring fair value, because they belong to the transaction, not to the asset. **Transport costs** (the cost to move the asset to the market) **are** deducted, because location is a characteristic of the asset.

Bear Co. holds a commodity that trades in two active markets. Neither market is the principal market.

| Market | Price | Transaction Costs | Transport Costs | Net Proceeds |
|---|--:|--:|--:|--:|
| Market A | \$105 | \$3 | \$2 | \$100 |
| Market B | \$103 | \$1 | \$1 | \$101 |

Market B is the most advantageous market (\$101 > \$100). The reported **fair value**, however, excludes transaction costs:

$$
\text{Fair Value} = \$103 - \$1 \text{ (transport)} = \$102
$$

<MultipleChoice>

Polar Co. holds 1,000 units of a commodity that trades in two active markets. Market X has the greatest volume and level of activity for the commodity, so it is Polar's principal market. Per unit, the two markets show:

| | Market X | Market Y |
|---|---:|---:|
| Quoted price | \$50 | \$56 |
| Transaction costs | 3 | 4 |
| Transport costs | 2 | 1 |

What is the fair value of Polar's 1,000 units at the measurement date?

- \$45,000
  > This deducts transaction costs as well as transport costs. Transaction costs belong to the sale, not to the commodity, so they are never deducted in measuring fair value.
- \$47,000
  > This deducts the \$3 transaction cost instead of the \$2 transport cost. It is the other way around: transport cost is deducted because location is a characteristic of the asset.
- [o] \$48,000
  > Fair value is the principal market's \$50 price less the \$2 cost to transport the commodity there, times 1,000 units.
- \$55,000
  > This uses Market Y, which would leave Polar more after all costs (\$51 a unit against \$45). But when a principal market exists, its price is used even if a better price is available elsewhere.

Polar has a principal market, so it measures fair value there without looking for a better price: (\$50 - \$2) × 1,000 = \$48,000. The most advantageous market, chosen by comparing net proceeds after transaction and transport costs, matters only when there is no principal market. Even then, the fair value reported is that market's price less transport costs alone.

</MultipleChoice>

---

## Highest and Best Use {/* #highest-and-best-use */}

For a **nonfinancial asset**, such as land, a building, or equipment, fair value assumes the asset is put to its **highest and best use** by market participants. That is the use that is physically possible, legally permissible, and financially feasible, and that produces the highest value. The highest and best use may be to use the asset on its own or in combination with other assets. An entity's current use is presumed to be the highest and best use unless market or other factors suggest a different use would be worth more.

Grizzly Inc. owns land that it uses as a parking lot. As a parking lot, the land would sell for \$2,000,000. Zoning permits residential development, and market participants would pay \$3,000,000 for the land as a development site, after the cost of preparing it. The land's fair value is **\$3,000,000**, even though Grizzly plans to keep running the parking lot. For the same reason, an asset acquired in a business combination that the acquirer does not plan to use is still measured at the value market participants would get from it.

The highest and best use concept does not apply to financial assets or to liabilities.

<MultipleChoice>

Grizzly Inc. owns land with a warehouse that it uses in its business; the property's carrying amount is \$900,000. Market participants would pay \$1,500,000 for the property in its current use. Zoning permits residential development, and market participants would pay \$2,000,000 for the land as a vacant residential site; demolishing the warehouse would cost \$200,000. If zoning permitted office towers, the land would sell for \$2,100,000, but no change in zoning is expected. Grizzly plans to keep using the warehouse. What is the fair value of the property?

- \$1,500,000
  > This values the property in Grizzly's current use. The current use is presumed to be the highest and best use only until market participants would pay more for another use, and here they would pay more for residential development.
- [o] \$1,800,000
  > Residential development is physically possible, legally permissible, and financially feasible, and it yields the most: \$2,000,000 for the site less the \$200,000 cost of clearing it.
- \$2,000,000
  > This ignores the \$200,000 cost of demolishing the warehouse. A buyer pricing the land as a development site deducts the cost of preparing it.
- \$2,100,000
  > Office use is not legally permissible under the current zoning, and no change is expected, so market participants would not pay for it.

Fair value of a nonfinancial asset assumes its highest and best use by market participants: the use that is physically possible, legally permissible, and financially feasible and that produces the highest value. The office site fails the legal test. Of the permitted uses, residential development is worth \$2,000,000 - \$200,000 = \$1,800,000, more than the \$1,500,000 in current use, so fair value is \$1,800,000. Grizzly's plan to keep the warehouse and the property's carrying amount do not affect the measurement.

</MultipleChoice>

---

## Unit of Account {/* #unit-of-account */}

The **unit of account** is the level at which an asset or liability is aggregated or disaggregated for measurement: a single share, a block of shares, a single machine, or a group of assets. Other standards set the unit of account; ASC 820 then measures the fair value of that unit.

For securities with a quoted price in an active market (Level 1, described below), the unit of account is the individual security. Fair value is the quoted price times the quantity held. No **blockage factor** (a discount for holding a block too large for the market to absorb at once) is allowed, at Level 1 or any other level, because the size of the holding is a characteristic of the holder, not of the asset.

The same logic applies to restrictions on sale. A restriction that is a characteristic of the security itself, and would pass to any buyer, is reflected in fair value. A **contractual sale restriction** that the holder agreed to, such as an underwriter's lock-up agreement, is a separate agreement, not part of the unit of account, so it is **not** considered in measuring fair value (ASU 2022-03). Coming change: ASU 2026-03, eligible for testing January 1, 2028, will require investment companies to consider contractual sale restrictions; other entities will continue to ignore them.

Polar Co. holds 1,000,000 shares of a listed stock that closes at \$45 per share. Polar agreed to a 180-day lock-up when the shares were issued, and its block is large compared with the stock's daily trading volume. Fair value is still 1,000,000 × \$45 = **\$45,000,000**, with no discount for the block size or the lock-up.

<MultipleChoice>

Polar Co. holds 400,000 shares of Kodiak Corp. common stock, which trades actively on a national exchange. Which of the following should Polar reflect in measuring the fair value of its shares?

- [o] A restriction on resale that is part of the shares and passes to any buyer
  > A restriction that is a characteristic of the security itself would pass to any market participant who bought the shares, so it affects the price a buyer would pay and is reflected in fair value.
- A discount because its block is large compared with daily trading volume
  > A blockage factor reflects the size of Polar's holding, not a characteristic of the shares, so it is not allowed at any level of the hierarchy.
- A 180-day lock-up period that Polar agreed to with the offering's underwriter
  > A contractual sale restriction that Polar agreed to is a separate agreement, not part of the unit of account, so it is not considered in measuring fair value.
- The commissions Polar would pay a broker to sell the shares on the exchange
  > Commissions are transaction costs: they belong to the sale, not to the shares, so they are not deducted in measuring fair value.

Fair value is measured for the unit of account, here the individual share, using the assumptions of market participants. A restriction on resale that is part of the security itself transfers with it to any buyer, so a buyer would pay less, and fair value reflects that. The size of Polar's block, restrictions that Polar agreed to separately, and the costs of selling are characteristics of the holder or of the transaction, not of the shares.

</MultipleChoice>

---

## Valuation Approaches {/* #valuation-approaches */}

ASC 820 describes three approaches for measuring fair value. The entity uses whichever technique is appropriate and for which sufficient data are available, and it maximizes the use of observable inputs.

### Market Approach {/* #market-approach */}

The market approach uses prices and other information from **market transactions** involving identical or comparable assets or liabilities.

| Technique | Description |
|---|---|
| Quoted prices | Directly observable market prices |
| Matrix pricing | Values debt securities by reference to quoted prices of similar benchmark securities |
| Market multiples | Comparable company ratios such as price-to-earnings (P/E) or enterprise value to earnings before interest, taxes, depreciation, and amortization (EV/EBITDA) |

The lock-up example above used the market approach: a quoted price times the number of shares.

### Cost Approach {/* #cost-approach */}

The cost approach reflects the amount required today to **replace** the service capacity of an asset (its **current replacement cost**), adjusted for obsolescence. It is often used for specialized tangible assets.

$$
\text{Fair Value} = \text{Replacement Cost} - \text{Physical Deterioration} - \text{Functional Obsolescence} - \text{Economic Obsolescence}
$$

Grizzly Inc. owns a specialized machine. A new equivalent machine costs \$200,000, and the existing machine has 40% of its useful life remaining, so fair value is approximately \$200,000 × 40% = \$80,000.

<MultipleChoice>

Grizzly Inc. measures a specialized machine at fair value using the cost approach. Grizzly bought the machine six years ago for \$250,000, and its carrying amount is now \$140,000. A new machine with the same service capacity would cost \$300,000 today. Market participants would deduct \$90,000 for the existing machine's physical deterioration, \$20,000 for functional obsolescence, and \$10,000 for economic obsolescence. What is the fair value of the machine?

- \$130,000
  > This starts from the \$250,000 Grizzly paid six years ago. The cost approach starts from what it would cost today to replace the machine's service capacity.
- \$140,000
  > This is the machine's carrying amount, which reflects historical cost and Grizzly's own depreciation. Fair value is a current, market-based measure.
- [o] \$180,000
  > The \$300,000 current replacement cost, less \$90,000 of physical deterioration and \$30,000 of functional and economic obsolescence.
- \$210,000
  > This deducts only physical deterioration. Under the cost approach, replacement cost is also reduced for functional and economic obsolescence.

The cost approach measures what a market participant would pay today for an asset of comparable utility, adjusted for obsolescence: \$300,000 - \$90,000 - \$20,000 - \$10,000 = \$180,000. Neither the original cost nor the carrying amount enters the measurement.

</MultipleChoice>

### Income Approach {/* #income-approach */}

The income approach converts **future amounts** (cash flows or earnings) to a **single present value**. Techniques include discounted cash flow (DCF) models, option pricing models such as Black-Scholes and binomial models, and the multi-period excess earnings method used for intangible assets.

Panda Industries values a patent using DCF. Expected annual cash flows are \$50,000 for 5 years, discounted at 8%:

$$
\text{Fair Value} = \$50{,}000 \times \frac{1 - (1.08)^{-5}}{0.08} = \$50{,}000 \times 3.99271 = \$199{,}636
$$

<MultipleChoice>

Panda Industries measures the fair value of a license using the income approach. The license is expected to generate cash flows of \$40,000 at the end of each of the next 4 years. Market participants would discount those cash flows at 10%, and Panda's own incremental borrowing rate is 8%. Present value factors for 4 periods are:

| Factor | 8% | 10% |
|---|---:|---:|
| Present value of an ordinary annuity of \$1 | 3.312127 | 3.169865 |
| Present value of an annuity due of \$1 | 3.577097 | 3.486852 |

What is the fair value of the license?

- [o] \$126,795
  > The four end-of-year cash flows discounted at the 10% rate market participants would use: \$40,000 × 3.169865.
- \$132,485
  > This discounts at Panda's own 8% borrowing rate. Fair value uses market participants' assumptions, including the rate they would require for the risk of these cash flows.
- \$139,474
  > This uses the annuity due factor, as if each cash flow arrived at the start of a year. The cash flows come at the end of each year, so the ordinary annuity factor applies.
- \$160,000
  > This adds up the cash flows without discounting them. The income approach converts future amounts to a single present value.

The income approach discounts the expected cash flows to a single present value at a rate that reflects market participants' assumptions about risk. The cash flows arrive at the end of each year, so the ordinary annuity factor applies: \$40,000 × 3.169865 = \$126,795. Panda's own borrowing rate is entity-specific and plays no part.

</MultipleChoice>

---

## Fair Value Hierarchy {/* #fair-value-hierarchy */}

Not all fair values are equally reliable. A quoted price for the identical asset in an active market leaves little room for judgment; a model built on management's own forecasts leaves a lot. ASC 820 ranks the **inputs** to a measurement in three levels:

| Level | Inputs | Examples |
|---|---|---|
| **Level 1** | **Unadjusted** quoted prices for **identical** assets or liabilities in **active** markets that the entity can access at the measurement date | Stock traded on the New York Stock Exchange (NYSE); exchange-traded commodity futures |
| **Level 2** | Observable inputs other than Level 1 prices: quoted prices for **similar** items in active markets, quoted prices for identical or similar items in **inactive** markets, and observable inputs such as interest rates, yield curves, and credit spreads | Interest rate swap valued with the Secured Overnight Financing Rate (SOFR) yield curve; corporate bond priced from Treasury rates plus an observed credit spread; real estate valued from comparable sales |
| **Level 3** | **Unobservable** inputs that reflect the entity's own assumptions about what market participants would use | Private company valued with internal cash flow projections; reporting unit valued for a goodwill impairment test using internal forecasts |

A measurement is classified **in its entirety** at the **lowest level input that is significant** to it. If a measurement uses mostly Level 2 inputs but a significant Level 3 input, the whole measurement is Level 3.

| Scenario | Level |
| -------- | ----- |
| NYSE-traded equity security | Level 1 |
| Over-the-counter (OTC) bond priced with observable yield curves | Level 2 |
| Real estate appraised using comparable sales | Level 2 |
| Private company valued with an internal DCF model | Level 3 |
| Goodwill tested for impairment using internal projections | Level 3 |

:::warning[Common trap]

The level depends on the **inputs**, not on the valuation approach. A DCF model is Level 2 if all its significant inputs are observable market data, and Level 3 if a significant input is the entity's own forecast.

:::

<MultipleChoice>

Panda Industries measures the fair value of a customer relationship intangible asset by discounting the cash flows it expects the relationship to generate. The projections rest on Panda's own forecasts of customer retention, which are significant to the measurement. Which valuation approach does Panda use, and in which level of the fair value hierarchy is the measurement classified, respectively?

- Cost approach; Level 3
  > The cost approach measures what it would cost to replace an asset's service capacity. Discounting expected future cash flows is the income approach.
- Income approach; Level 2
  > Panda does use the income approach, but its own retention forecasts are unobservable inputs. Because they are significant, the whole measurement is Level 3.
- Market approach; Level 2
  > The market approach uses prices from transactions in identical or comparable assets. Panda converts future cash flows to a present value, which is the income approach.
- [o] Income approach; Level 3
  > Discounting future cash flows is the income approach, and a significant unobservable input, Panda's own forecast, puts the whole measurement in Level 3.

The approach comes from the technique: converting future amounts to a single present value is the income approach. The level comes from the inputs: a measurement takes the level of the lowest-level input that is significant to it, and Panda's own retention forecasts are unobservable, Level 3 inputs. A discounted cash flow model built only on observable market data would be Level 2.

</MultipleChoice>

---

## Disclosures {/* #disclosures */}

Fair value disclosures tell users how much judgment sits behind the numbers. For each class of assets and liabilities measured at fair value, an entity discloses the fair value and its level in the hierarchy. For Level 2 and Level 3 measurements, it describes the valuation techniques and inputs used, and any change in technique. Level 3 measurements get the most disclosure: entities give quantitative information about the significant unobservable inputs, and for recurring Level 3 measurements, public entities also provide a reconciliation of beginning to ending balances (purchases, sales, gains and losses, and transfers into or out of Level 3). For a nonrecurring measurement, such as an impaired asset written down to fair value, the entity also discloses the reason for the measurement.

<MultipleChoice>

Kodiak Corp., a public business entity, holds the following assets at fair value. For which of them must Kodiak disclose a reconciliation of the beginning and ending balances, showing purchases, sales, gains and losses, and transfers?

- Listed shares remeasured each period at their quoted market price
  > A quoted price for identical shares in an active market is a Level 1 measurement. The reconciliation is required only for recurring Level 3 measurements.
- Corporate bonds remeasured each period by matrix pricing from similar bonds
  > Matrix pricing uses observable prices of similar securities, so this is a Level 2 measurement. Kodiak describes the technique and inputs but gives no reconciliation.
- A building written down once to fair value using internal cash flow forecasts
  > This is a Level 3 measurement, but a nonrecurring one. Kodiak discloses the reason for the measurement; the reconciliation applies only to recurring measurements.
- [o] Private company shares remeasured each period using internal forecasts
  > This measurement recurs each period and rests on unobservable inputs, so it is a recurring Level 3 measurement, the one kind that requires the reconciliation.

Disclosure grows with judgment. Every class measured at fair value is disclosed with its level, Level 2 and Level 3 measurements add a description of techniques and inputs, and Level 3 measurements add quantitative information about the significant unobservable inputs. For recurring Level 3 measurements, public entities also reconcile the beginning and ending balances. Only the private company shares are both recurring and Level 3.

</MultipleChoice>

---

## Scope Exceptions and the NAV Practical Expedient {/* #scope-exceptions-and-the-nav-practical-expedient */}

Some measurements that look like fair value are outside ASC 820. Share-based payment awards (ASC 718) and lease classification and measurement (ASC 842) follow their own standards, and measurements such as net realizable value for inventory resemble fair value but are not fair value.

For investments in certain funds without readily determinable fair values, such as hedge funds and private equity funds, an entity may use the fund's **net asset value (NAV) per share** as a practical expedient. Investments measured this way are **not** classified within the fair value hierarchy.

<MultipleChoice>

Kodiak Corp. measures the following investments at fair value at December 31, Year 1. Which measurement should Kodiak classify within Level 2 of the fair value hierarchy?

- [o] A corporate bond that rarely trades, priced from yields on similar bonds
  > The bond has no active market of its own, so it is priced from observable inputs other than a quoted price for the identical item: the yields of similar bonds that do trade. Those inputs are Level 2.
- Listed common stock, at its unadjusted closing price on the exchange
  > An unadjusted quoted price for the identical security in an active market that Kodiak can access is a Level 1 input.
- Shares of a private company, valued with Kodiak's own cash flow forecasts
  > Kodiak's forecasts are unobservable inputs, and they are significant to the measurement, so the whole measurement is Level 3.
- An interest in a hedge fund, at the fund's net asset value per share
  > An investment measured at NAV per share as a practical expedient is not classified within the hierarchy at all.

The inputs, not the valuation technique, decide the level, and the whole measurement takes the level of the lowest-level input that is significant to it. A quoted price for the identical item in an active market is Level 1; observable inputs such as prices of similar items or market yields are Level 2; the entity's own assumptions are Level 3. Pricing the bond from similar bonds' yields (matrix pricing) uses only observable market data, so it is Level 2.

</MultipleChoice>

---

## Fair Value Option {/* #fair-value-option */}

Under ASC 825, an entity may **elect** to measure many financial assets and financial liabilities at fair value, with changes in fair value reported in earnings. The election is made instrument by instrument, generally when the instrument is first recognized, and it is **irrevocable**.

Cub Entertainment elects the fair value option for a \$500,000 note payable. At year-end, the note's fair value is \$480,000. The entire decline is caused by a rise in market interest rates, not by a change in Cub's own credit risk:

$$
\text{Gain} = \$500{,}000 - \$480{,}000 = \$20{,}000
$$

```journal
Dr. Notes payable[l]                      20,000
    Cr. Unrealized gain (fair value option)[g]    20,000
```

The fair value of a liability reflects **nonperformance risk**, the risk that the obligation will not be paid, which includes the entity's own credit risk. So for a liability measured under the fair value option, the part of the change in fair value caused by **instrument-specific credit risk** (the entity's own credit standing) is reported in **other comprehensive income (OCI)**, not net income. Without that rule, a company whose credit was deteriorating would report a gain in earnings.

<MultipleChoice>

On January 1, Year 1, Cub Entertainment issued a \$1,000,000 note payable at par and elected the fair value option for it. At December 31, Year 1, the note's fair value was \$940,000. Of the \$60,000 decline, \$25,000 resulted from a deterioration in Cub's own credit standing and the rest from a rise in market interest rates. What amount, if any, should Cub report as a gain on the note in net income for Year 1?

- \$0
  > This sends the whole change to other comprehensive income. Under the fair value option, changes in fair value go to earnings, except the part caused by the entity's own instrument-specific credit risk.
- \$25,000
  > This is the part caused by Cub's own credit risk, which is reported in other comprehensive income. The part caused by market interest rates is the part reported in net income.
- [o] \$35,000
  > The \$60,000 decline in the liability is a gain, but the \$25,000 caused by Cub's worsening credit goes to other comprehensive income, leaving \$35,000 in net income.
- \$60,000
  > This reports the whole decline in earnings. The part caused by instrument-specific credit risk is reported in other comprehensive income, so a company does not report income because its own credit has worsened.

A liability measured under the fair value option is remeasured each period, with the change in fair value reported in earnings, except that the part caused by a change in instrument-specific credit risk is reported in other comprehensive income. The liability fell by \$60,000: \$35,000 from higher market rates, reported as a gain in net income, and \$25,000 from Cub's own credit, reported in other comprehensive income.

```journal
Dec 31, Year 1
Dr. Notes payable[l] 60,000
    Cr. Unrealized gain (fair value option)[g] 35,000
    Cr. Other comprehensive income, own credit risk[oci] 25,000
```

</MultipleChoice>
