---
uid: far-investments
---

# Investments

Companies invest surplus cash in other entities' bonds and stock, and some buy large enough stakes to influence how the other company is run. The accounting for these investments turns on one idea: **classification drives measurement**. The category an investment falls into determines whether it is carried at fair value or amortized cost, and whether changes in its value hit net income, other comprehensive income, or neither. This chapter covers debt securities first, then equity securities, then the equity method for investments that give the investor significant influence.

## Financial Instruments {/* #financial-instruments */}

A **financial instrument** is cash, an ownership interest in an entity, or a contract that creates a financial asset for one party and a financial liability (or equity instrument) for the other. Receivables, debt securities, and equity securities are financial assets; accounts payable, notes payable, and bonds payable are financial liabilities. This chapter is about the investor's side: debt and equity securities held as assets.

## Debt Securities {/* #debt-securities */}

A **debt security** represents a creditor relationship, such as a government bond, a corporate bond, or commercial paper. Under Accounting Standards Codification (ASC) 320, a debt security is classified when it is acquired into one of three categories, based on management's intent and ability:

```mermaid
graph TD
    A[Debt security acquired] --> B{Management intent}
    B -->|Buy and sell for<br/>short-term profit| C[Trading]
    B -->|Hold, but<br/>may sell| D[Available-for-sale]
    B -->|Positive intent and<br/>ability to hold| E[Held-to-maturity]
```

| Feature                 | Trading    | Available-for-sale (AFS) | Held-to-maturity (HTM) |
| ----------------------- | ---------- | ------------------------ | ---------------------- |
| Balance sheet           | Fair value | Fair value               | Amortized cost         |
| Unrealized gains and losses | Net income | Other comprehensive income (OCI), except credit losses | Not recognized |
| Credit losses           | Not separately recognized (already in fair value) | Allowance, through net income, limited to the excess of amortized cost over fair value | Allowance for lifetime expected credit losses, through net income |
| Classification          | Usually current | Current or noncurrent | Noncurrent unless maturing within one year |

Interest income on all three categories is recognized using the effective interest method, so any premium or discount is amortized over the life of the security.

Any of these securities may instead be measured at fair value with all changes in net income under the **fair value option** (ASC 825). The election is made instrument by instrument, generally when the investment is first recognized, and it cannot be reversed. It is also available for investments that would otherwise use the equity method. The [Fair Value Measurement](../special-topics-and-transactions/fair-value-measurement.md) chapter covers the election.

<MultipleChoice>

On January 1, Year 1, Bear Co. bought corporate bonds at their par amount. Bear has the positive intent and ability to hold the bonds until they mature, but when it bought them it elected the fair value option for them. In Year 2, after the bonds' fair value fell below their amortized cost, Bear's board voted to measure the bonds at amortized cost from then on. How should Bear measure the bonds in its December 31, Year 2, balance sheet?

- Amortized cost, because Bear intends to hold the bonds to maturity
  > This is the held-to-maturity treatment that would apply without the election. Once Bear elected the fair value option, its intent to hold the bonds no longer decides how they are measured.
- Amortized cost, because Bear's board revoked the election in Year 2
  > The election is irrevocable. A later change of mind, even one prompted by a fall in fair value, cannot undo it.
- Fair value, with the change in fair value in other comprehensive income
  > This is the available-for-sale treatment. Under the fair value option, every change in fair value goes to net income, not OCI.
- [o] Fair value, with the change in fair value in net income
  > The fair value option is elected instrument by instrument, generally when the investment is first recognized, and it cannot be reversed, so the bonds stay at fair value with all changes in net income.

Under the fair value option in ASC 825, an entity may measure an eligible financial instrument at fair value, with all changes in fair value in net income. Bear made the election for these bonds when it bought them, so its intent to hold them to maturity no longer determines their measurement, and the board's Year 2 vote has no effect because the election cannot be reversed. Bear reports the bonds at fair value at December 31, Year 2, and the Year 2 decline in fair value is a loss in net income.

</MultipleChoice>

### Trading Securities {/* #trading-securities */}

Trading securities are bought to profit from short-term price changes, so the balance sheet shows them at **fair value** and every change in fair value goes to **net income**. Bear Co. buys bonds for its trading portfolio:

```journal
Dr. Investment in trading securities[a]   50,000
    Cr. Cash[a]                                50,000
```

At year-end, fair value has risen to \$53,000:

```journal
Dr. Investment in trading securities[a]    3,000
    Cr. Unrealized holding gain (net income)[g]    3,000
```

<MultipleChoice>

Grizzly Inc. holds a portfolio of corporate bonds that it classifies as trading, and it bought each bond at its par amount. At December 31, Year 1, the portfolio's cost was \$250,000 and its fair value was \$260,000. During Year 2, Grizzly bought another bond for the portfolio for \$40,000 and sold none, and it received \$15,000 of interest on the bonds. At December 31, Year 2, the fair value of the whole portfolio was \$310,000. What amount, if any, should Grizzly report as a net unrealized holding gain on the portfolio in its Year 2 net income?

- \$0
  > This treats the bonds like available-for-sale securities, whose fair value changes go to OCI. Every change in the fair value of a trading security goes to net income.
- [o] \$10,000
  > Before the year-end remeasurement, the portfolio was carried at \$300,000: its \$260,000 fair value at the start of the year plus the \$40,000 bond. Fair value rose to \$310,000.
- \$20,000
  > This measures the gain from the portfolio's total cost of \$290,000. The \$10,000 gain that arose in Year 1 was already reported in Year 1 net income, so Year 2 reports only the change since then.
- \$50,000
  > This compares year-end fair value with the \$260,000 fair value at the start of the year without adding the \$40,000 bond bought during the year. Buying a bond increases the carrying amount, but it is not a gain.

Trading securities are remeasured to fair value at each reporting date, and the change since the last remeasurement goes to net income. Grizzly's carrying amount before the Year 2 remeasurement was \$260,000 + \$40,000 = \$300,000, so the Year 2 unrealized holding gain is \$310,000 - \$300,000 = \$10,000. The \$15,000 of interest is reported separately as interest income and does not affect the holding gain.

</MultipleChoice>

### Available-for-Sale Securities {/* #available-for-sale-securities */}

AFS securities are also reported at **fair value**, but the unrealized gains and losses go to **OCI** and accumulate in equity as accumulated other comprehensive income (AOCI). The exception is a decline caused by **credit losses**: that portion is recognized in net income through an allowance (ASC 326-30). The allowance cannot exceed the amount by which fair value is below amortized cost, because an investor could always sell the security at fair value.

Polar Co. buys AFS bonds at par for \$100,000. At year-end, fair value has dropped to \$92,000, and Polar determines that \$5,000 of the decline is a credit loss. The credit portion goes to net income:

```journal
Dr. Credit loss expense[x]              5,000
    Cr. Allowance for credit losses (AFS)[ca]   5,000
```

and the remaining \$3,000 goes to OCI:

```journal
Dr. Unrealized loss on AFS (OCI)[oci]  3,000
    Cr. Investment in AFS securities[a]     3,000
```

The investment is now reported at its \$92,000 fair value: \$100,000 of amortized cost, less the \$5,000 allowance and the \$3,000 noncredit decline recorded through OCI. If the credit outlook later improves, the allowance is reduced and the recovery goes to net income.

One case skips the allowance. If Polar **intends to sell** the security, or **more likely than not will be required to sell** it before its amortized cost is recovered, the entire \$8,000 excess of amortized cost over fair value is recognized in net income, and the amortized cost basis is written down to \$92,000.

When an AFS security is sold, the realized gain or loss (proceeds minus amortized cost) goes to net income. The unrealized gain or loss already recorded in OCI for that security is removed with a **reclassification adjustment**, so it is not counted twice in comprehensive income. The [Statement of Comprehensive Income](../financial-statement-presentation/comprehensive-income.md) chapter works through the entries.

<MultipleChoice>

On January 1, Year 2, Polar Co. bought corporate bonds at their par amount of \$500,000 and classified them as available-for-sale. At December 31, Year 2, the bonds' fair value was \$440,000. Polar's analysis of the cash flows it expects to collect shows a credit loss of \$25,000; the rest of the decline reflects a rise in market interest rates. Polar does not intend to sell the bonds, and it is not more likely than not that it will be required to sell them before it recovers their amortized cost. What amount, if any, should Polar report as credit loss expense for Year 2?

- \$0
  > This sends the whole decline to OCI, as if every change in an AFS security's fair value bypassed net income. The credit loss portion goes to net income through an allowance.
- [o] \$25,000
  > The credit loss portion of the decline goes to net income through an allowance for credit losses, and the remaining \$35,000 goes to OCI.
- \$35,000
  > This is the noncredit portion of the decline, which goes to OCI. It reverses the split.
- \$60,000
  > This recognizes the entire excess of amortized cost over fair value in net income. That happens only when Polar intends to sell the bonds, or more likely than not will be required to sell them, before recovery.

The \$60,000 decline in fair value (\$500,000 - \$440,000) is split. The \$25,000 credit loss goes to net income through an allowance, which is limited to the \$60,000 by which fair value is below amortized cost. The other \$35,000 is an unrealized loss in OCI:

```journal
Dec 31, Year 2
Dr. Credit loss expense[x]                 25,000
Dr. Unrealized loss on AFS (OCI)[oci]       35,000
    Cr. Allowance for credit losses (AFS)[ca]   25,000
    Cr. Investment in AFS securities[a]         35,000
```

The bonds are reported at their \$440,000 fair value.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Polar Co. bought corporate bonds at their par amount of \$200,000 and classified them as available-for-sale. At December 31, Year 1, the bonds' fair value was \$190,000, and none of the decline was a credit loss. On June 30, Year 2, right after receiving the semiannual interest payment, Polar sold the bonds for \$204,000. What amount should Polar report as a gain on the sale in its Year 2 income statement?

- [o] \$4,000
  > The realized gain on an available-for-sale security is the proceeds less amortized cost: \$204,000 - \$200,000.
- \$10,000
  > This is the reclassification adjustment, the Year 1 unrealized loss that is removed from AOCI when the bonds are sold. It is part of the entry, not the gain.
- \$14,000
  > This measures the gain from the bonds' \$190,000 carrying amount at fair value, as for a trading security. For an available-for-sale security, the \$10,000 loss held in AOCI is reclassified into net income on the sale, which reduces the gain.
- \$24,000
  > This adds the \$10,000 loss held in AOCI to the \$14,000 excess of the proceeds over the carrying amount instead of subtracting it. Reclassifying a loss out of AOCI reduces the gain in net income.

When an available-for-sale security is sold, the realized gain or loss is the proceeds minus amortized cost: \$204,000 - \$200,000 = \$4,000. The unrealized loss recorded in OCI in Year 1 is removed with a reclassification adjustment:

```journal
Jun 30, Year 2
Dr. Cash[a] 204,000
    Cr. Investment in AFS securities[a] 190,000
    Cr. Unrealized loss on AFS (OCI)[oci] 10,000
    Cr. Gain on sale of investments[g] 4,000
```

Net income includes the \$4,000 gain, and OCI includes the \$10,000 reversal of the Year 1 loss, so the bonds add \$14,000 to Year 2 comprehensive income, the rise in their value from \$190,000 to \$204,000.

</MultipleChoice>

### Held-to-Maturity Securities {/* #held-to-maturity-securities */}

HTM securities are those the investor has the positive intent and ability to hold until they mature. Because the investor does not plan to sell, interim changes in fair value are not relevant to it, and the securities are reported at **amortized cost**.

Grizzly Inc. purchases a \$100,000, five-year, 6% bond (annual interest) for \$95,900, a price that yields 7%:

```journal
Dr. Investment in HTM securities[a]    95,900
    Cr. Cash[a]                            95,900
```

At the first interest date, interest income is the carrying amount times the market (effective) rate, and the difference from the cash received is discount amortization:

$$
\text{Interest income} = \$95{,}900 \times 7\% = \$6{,}713 \qquad \text{Discount amortization} = \$6{,}713 - (\$100{,}000 \times 6\%) = \$713
$$

```journal
Dr. Cash[a]                            6,000
Dr. Investment in HTM securities[a]       713
    Cr. Interest income[r]                  6,713
```

After the first year, the carrying amount is \$96,613 (\$95,900 + \$713), and it reaches the \$100,000 face amount at maturity.

HTM securities are financial assets at amortized cost, so they follow the **current expected credit loss (CECL)** model in ASC 326-20. An allowance for **lifetime expected credit losses** is recorded from the date of purchase and adjusted at each reporting date, as with trade receivables. Expected losses may be zero for securities such as U.S. Treasuries. If Grizzly estimates lifetime expected credit losses of \$1,200 on its bond at year-end:

```journal
Dr. Credit loss expense[x]               1,200
    Cr. Allowance for credit losses (HTM)[ca]  1,200
```

The bond is then reported at \$95,413, its amortized cost of \$96,613 less the allowance.

Because the HTM category depends on intent, selling or transferring an HTM security before maturity is a serious matter. Outside narrow exceptions (such as a significant deterioration in the issuer's credit), a sale calls into question the entity's intent to hold its other HTM securities, which can "taint" the entire portfolio and force it into AFS.

<MultipleChoice>

On January 1, Year 1, Polar Co. bought \$200,000 face amount of 8% bonds that pay interest each December 31 and mature on December 31, Year 5. Polar paid \$208,200, a price that yields 7%, and classified the bonds as held-to-maturity. Polar expects no credit losses on the bonds. Their fair value was \$205,000 at December 31, Year 1. What amount should Polar report as interest income on the bonds for Year 2?

- [o] \$14,474
  > Year 1 premium amortization of \$1,426 (\$16,000 of cash less \$14,574 of income) leaves a carrying amount of \$206,774, and Year 2 income is 7% of that amount.
- \$14,574
  > This is Year 1 interest income, 7% of the \$208,200 price. Each year's income is based on the carrying amount at the start of that year, which falls as the premium is amortized.
- \$16,000
  > This is the cash interest, 8% of the face amount. Under the effective interest method, income is the carrying amount times the 7% yield, and the difference from the cash received amortizes the premium.
- \$17,526
  > This adds the Year 2 premium amortization of \$1,526 to the cash interest, as if it were a discount. A premium reduces interest income, because Polar will collect only the \$200,000 face amount at maturity.

Interest income is the carrying amount at the start of each year times the 7% effective rate:

| Year | Carrying amount, January 1 | Interest income (7%) | Cash interest (8%) | Premium amortization |
|---|---:|---:|---:|---:|
| 1 | \$208,200 | \$14,574 | \$16,000 | \$1,426 |
| 2 | 206,774 | 14,474 | 16,000 | 1,526 |

The \$205,000 fair value is not used, because held-to-maturity securities are carried at amortized cost.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Panda Industries bought \$400,000 face amount of 6% bonds that pay interest each December 31 and mature on December 31, Year 5. Panda paid \$417,318, a price that yields 5%, and classified the bonds as held-to-maturity. At December 31, Year 1, Panda estimated lifetime expected credit losses on the bonds of \$4,000, and the bonds' fair value was \$405,000. What amount should Panda report for the bonds in its December 31, Year 1, balance sheet?

- [o] \$410,184
  > Amortized cost after the first year's premium amortization is \$414,184, and the bonds are reported net of the \$4,000 allowance for credit losses.
- \$413,318
  > This subtracts the allowance from the \$417,318 price without amortizing the premium. Interest income of \$20,866 is less than the \$24,000 of cash interest, and the \$3,134 difference reduces the carrying amount.
- \$414,184
  > This is amortized cost before the allowance. Held-to-maturity securities are reported net of an allowance for lifetime expected credit losses, recorded through net income.
- \$416,452
  > This adds the \$3,134 of amortization to the price, as if the bonds had been bought at a discount. A premium is amortized down toward the \$400,000 face amount.

Held-to-maturity securities are reported at amortized cost less an allowance for lifetime expected credit losses. Year 1 interest income is \$417,318 × 5% = \$20,866, and the cash interest is \$400,000 × 6% = \$24,000, so \$3,134 of premium is amortized and amortized cost is \$414,184. Less the \$4,000 allowance, the bonds are reported at \$410,184. The \$405,000 fair value is not used, because held-to-maturity securities are not remeasured to fair value.

</MultipleChoice>

## Equity Securities {/* #equity-securities */}

Under ASC 321, investments in stock that do **not** give the investor significant influence or control are measured at **fair value through net income (FVTNI)**. There is no AFS category for equity securities. Dividends received are dividend income.

Kodiak Partners buys equity securities for \$30,000. At year-end, fair value has risen to \$34,000:

```journal
Dr. Investment in equity securities[a]    4,000
    Cr. Unrealized holding gain (net income)[g]   4,000
```

Because the carrying amount already reflects every fair value change, the gain or loss on a later sale is only the change since the last remeasurement. If Kodiak sells the securities for \$37,000:

```journal
Dr. Cash[a]                           37,000
    Cr. Investment in equity securities[a] 34,000
    Cr. Gain on sale of investments[g]      3,000
```

<MultipleChoice>

During Year 2, Bear Co. bought the following investments, all of which it still held at December 31, Year 2. Bear bought each bond at its par amount, none of the bonds has a credit loss, and Bear has no significant influence over any issuer.

| Investment | Cost | Fair value, Dec. 31, Year 2 |
|---|---:|---:|
| Corporate bonds classified as trading | \$100,000 | \$108,000 |
| Corporate bonds classified as available-for-sale | 200,000 | 215,000 |
| Government bonds classified as held-to-maturity | 150,000 | 141,000 |
| Common stock of a listed company (3% of its shares) | 80,000 | 92,000 |

What amount should Bear report as net unrealized holding gains in net income for Year 2?

- \$8,000
  > This includes only the trading bonds. Equity securities with readily determinable fair values are also measured at fair value through net income; there is no available-for-sale category for stock.
- \$11,000
  > This also recognizes the \$9,000 decline on the held-to-maturity bonds. HTM securities are carried at amortized cost, so changes in their fair value are not recognized.
- \$12,000
  > This includes only the stock, treating the trading bonds like available-for-sale bonds. Every change in the fair value of a trading security goes to net income.
- [o] \$20,000
  > The \$8,000 gain on the trading bonds and the \$12,000 gain on the stock go to net income.

Unrealized gains and losses go to net income for trading debt securities and for equity securities with readily determinable fair values: \$8,000 + \$12,000 = \$20,000. The \$15,000 gain on the available-for-sale bonds goes to other comprehensive income, and the held-to-maturity bonds stay at their \$150,000 amortized cost.

</MultipleChoice>

### The Measurement Alternative {/* #the-measurement-alternative */}

Some equity securities, such as shares of a private company, do **not** have a readily determinable fair value. For these, an entity may elect, investment by investment, to measure the security at cost, adjusted for observable price changes in orderly transactions for the identical or a similar security of the same issuer, less impairment:

$$
\text{Carrying amount} = \text{Cost} \pm \text{Observable price changes} - \text{Impairment}
$$

At each reporting date, the entity makes a qualitative assessment of whether the security is impaired. If it is, the security is written down to fair value, and the loss goes to net income.

<MultipleChoice>

In Year 1, Kodiak Corp. paid \$400,000 for 10,000 shares of Cub Entertainment, a private company, and elected to measure the shares under the measurement alternative; it carried them at that cost at December 31, Year 1. Kodiak has no significant influence over Cub. In June, Year 2, Cub sold 50,000 identical shares to a new investor for \$46 per share in an orderly transaction. In December, Year 2, Kodiak received a \$5,000 cash dividend from Cub. At December 31, Year 2, Kodiak's qualitative assessment found no indication of impairment, and Kodiak's own discounted cash flow model valued its shares at \$480,000. What amount should Kodiak report as its investment in Cub in its December 31, Year 2, balance sheet?

- \$400,000
  > This keeps the investment at cost. Under the measurement alternative, cost is adjusted for observable price changes in orderly transactions for identical or similar securities of the same issuer.
- \$455,000
  > This also subtracts the dividend, as the equity method would. Kodiak has no significant influence, so the dividend is dividend income and does not change the carrying amount.
- [o] \$460,000
  > The June sale of identical shares at \$46 is an observable price change, so Kodiak remeasures its 10,000 shares to \$460,000 and reports the \$60,000 increase in net income.
- \$480,000
  > This uses Kodiak's own valuation model. The measurement alternative adjusts cost only for observable transactions and impairment, and an internal estimate of fair value is neither.

Under the measurement alternative, the carrying amount is cost, plus or minus observable price changes, less impairment. The June transaction is an observable price for identical shares of the same issuer, so Kodiak's shares go from \$400,000 to \$460,000 (10,000 × \$46), with the \$60,000 increase in net income. The \$5,000 dividend is dividend income, and no impairment is recorded because the qualitative assessment found none.

</MultipleChoice>

## Equity Method Investments {/* #equity-method-investments */}

When an investor holds enough voting stock to have **significant influence** over the investee's operating and financial policies, but not control, fair value no longer tells the whole story. The investor applies the **equity method** under ASC 323.

Ownership of **20% to 50%** of the voting stock creates a **rebuttable presumption** of significant influence. The presumption can be overcome by evidence such as the investee's successful opposition to the investor's influence, and significant influence can exist below 20%. Indicators include representation on the board of directors, participation in policy-making, material transactions between the two companies, interchange of managerial personnel, and technological dependency. An investor that qualifies for the equity method may instead elect the fair value option.

### Core Mechanics {/* #core-mechanics */}

The equity method treats the investor's share of the investee's results as if the investor had earned it directly:

1. **Record** the initial investment at cost.
2. **Increase** the investment for the investor's share of the investee's **net income** (or decrease it for a loss), recognizing the same amount as equity method income.
3. **Decrease** the investment for **dividends received**. Dividends are a return of the investment, not income, because the income was already recognized in step 2.

Panda Industries acquires 30% of Sloth Security for \$600,000. During the year, Sloth Security reports net income of \$200,000 and pays dividends of \$50,000.

```journal
Dr. Investment in Sloth Security[a]  600,000
    Cr. Cash[a]                           600,000
```

Panda's share of net income is \$60,000 (30% × \$200,000):

```journal
Dr. Investment in Sloth Security[a]   60,000
    Cr. Equity in earnings of investee[r]  60,000
```

Panda's share of dividends is \$15,000 (30% × \$50,000):

```journal
Dr. Cash[a]                           15,000
    Cr. Investment in Sloth Security[a]   15,000
```

The ending carrying amount is \$645,000 (\$600,000 + \$60,000 - \$15,000). If the investee reports losses, the investor records its share until the investment reaches zero and then generally stops, unless it has guaranteed the investee's obligations or committed to provide more support.

While the equity method is suspended, the investor keeps track of its share of the losses it has not recognized. If the investee later reports net income, the investor resumes recognizing its share only after that share equals the losses it did not recognize. Suppose Panda's investment had been reduced to zero with \$30,000 of its share of Sloth's losses unrecognized, and Sloth then earned \$200,000. Panda's \$60,000 share would first absorb the \$30,000, so Panda would recognize \$30,000 of equity method income that year.

<MultipleChoice>

Bear Co. owns 40% of the common stock of Polar Co. and accounts for the investment by the equity method. The carrying amount of the investment was \$100,000 at January 1, Year 2. Polar reported a net loss of \$300,000 for Year 2 and net income of \$150,000 for Year 3, and it paid no dividends in either year. Bear has not guaranteed any of Polar's obligations or committed to provide further financial support. What amount, if any, should Bear report as equity in earnings of Polar for Year 3?

- \$0
  > This treats the equity method as ended once the investment reached zero. It is only suspended: Bear resumes recognizing income once its share of Polar's income covers the losses it did not recognize.
- [o] \$40,000
  > Bear's \$60,000 share of Year 3 income first absorbs the \$20,000 of Year 2 losses that Bear could not recognize after the investment reached zero.
- \$60,000
  > This is 40% of Polar's Year 3 income, ignoring the losses Bear did not recognize in Year 2. Bear resumes the equity method only after its share of income equals those unrecognized losses.
- \$80,000
  > This adds the \$20,000 of unrecognized Year 2 losses to Bear's share of income instead of subtracting it. The unrecognized losses must be absorbed before any income is recognized.

Bear's share of the Year 2 loss is \$120,000 (40% × \$300,000). With no guarantee or commitment, Bear recognizes only \$100,000, which brings the investment to zero, and tracks the other \$20,000. In Year 3, Bear's \$60,000 share of income (40% × \$150,000) first covers the \$20,000, so Bear recognizes \$40,000 of equity in earnings, and the investment's carrying amount is \$40,000 at December 31, Year 3.

</MultipleChoice>

### Excess of Cost Over Book Value {/* #excess-of-cost-over-book-value */}

An investor usually pays more than its share of the investee's **book value**, because the investee's assets are worth more than their carrying amounts and because of goodwill. The excess is allocated first to identifiable assets whose fair value exceeds book value, with any remainder treated as goodwill. The investor does not record these amounts separately; they are part of the single investment account, but they affect the income it recognizes:

| Item | Treatment |
|------|-----------|
| Depreciable assets (fair value above book value) | Amortize the excess over the remaining useful life, reducing equity method income |
| Inventory (fair value above book value) | Expense the excess as the investee sells the inventory, usually in the first year |
| Land (fair value above book value) | **Not amortized** |
| Goodwill | **Not amortized** and not tested separately for impairment; the investment as a whole is evaluated for an other-than-temporary decline in value |

Panda pays \$600,000 for 30% of Sloth Security. Sloth's book value is \$1,500,000, and its building has a fair value \$200,000 above book value, with a remaining life of 10 years:

| Component | Amount |
|-----------|-------:|
| Cost | \$600,000 |
| Share of book value (30% × \$1,500,000) | (\$450,000) |
| **Total excess** | **\$150,000** |
| Allocated to building (30% × \$200,000) | (\$60,000) |
| **Goodwill** | **\$90,000** |

Each year Panda amortizes the \$60,000 building excess over 10 years. The extra depreciation is not on Sloth's books, so Panda records it as a reduction of its equity method income:

```journal
Dr. Equity in earnings of investee[r]  6,000
    Cr. Investment in Sloth Security[a]   6,000
```

Combined with the basic entries above, Panda's equity method income for the year is \$54,000, and its year-end carrying amount is \$639,000 (\$645,000 less \$6,000).

<MultipleChoice>

On January 1, Year 2, Grizzly Inc. paid \$900,000 for 25% of the outstanding common stock of Kodiak Corp. and obtained significant influence. At that date, Kodiak's net assets had a carrying amount of \$3,000,000. Their fair values equaled their carrying amounts except for equipment, whose fair value exceeded its carrying amount by \$400,000 and which had a remaining useful life of five years. Any remaining excess of cost is goodwill. For Year 2, Kodiak reported net income of \$500,000 and paid dividends of \$200,000. The fair value of Grizzly's investment was \$980,000 at December 31, Year 2. What amount should Grizzly report as equity in earnings of Kodiak for Year 2?

- \$45,000
  > This amortizes the whole \$400,000 equipment excess (\$80,000 a year). Grizzly paid for only its 25% share of the excess, \$100,000, so it amortizes \$20,000 a year.
- \$55,000
  > This also subtracts Grizzly's \$50,000 share of the dividends. Dividends reduce the carrying amount of the investment, not equity method income.
- [o] \$105,000
  > Grizzly's 25% share of Kodiak's net income (\$125,000), less one year of amortization of its share of the equipment excess (\$100,000 ÷ 5 = \$20,000).
- \$125,000
  > This leaves out the amortization of the excess paid for the equipment. Kodiak depreciates the equipment on its carrying amount, so Grizzly records the extra depreciation on its share of the fair value excess.

Grizzly's \$900,000 cost exceeds its \$750,000 share of Kodiak's book value (25% × \$3,000,000) by \$150,000: \$100,000 for the equipment (25% × \$400,000) and \$50,000 of goodwill, which is not amortized. Equity in earnings is \$125,000 - \$20,000 = \$105,000. The year-end carrying amount is \$900,000 + \$105,000 - \$50,000 = \$955,000; the \$980,000 fair value is not used under the equity method.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 2, Bear Co. paid \$1,000,000 for 40% of the outstanding common stock of Polar Co. and obtained significant influence. At that date, Polar's net assets had a carrying amount of \$2,000,000. Their fair values equaled their carrying amounts except for inventory, whose fair value exceeded its carrying amount by \$100,000, and land, whose fair value exceeded its carrying amount by \$250,000. Polar sold all of that inventory during Year 2. Any remaining excess of cost is goodwill. For Year 2, Polar reported net income of \$300,000 and paid dividends of \$80,000. What amount should Bear report as equity in earnings of Polar for Year 2?

- \$20,000
  > This expenses the whole \$100,000 inventory excess. Bear paid for only its 40% share of the excess, \$40,000, so that is the amount expensed when Polar sells the inventory.
- \$48,000
  > This also subtracts Bear's \$32,000 share of the dividends. Dividends reduce the carrying amount of the investment, not equity method income.
- [o] \$80,000
  > Bear's 40% share of Polar's net income (\$120,000), less its \$40,000 share of the inventory excess, which is expensed because Polar sold the inventory in Year 2.
- \$120,000
  > This leaves out the inventory excess. Polar's cost of goods sold reflects the inventory's carrying amount, so Bear expenses the extra \$40,000 it paid for its share when Polar sells the inventory.

Bear's \$1,000,000 cost exceeds its \$800,000 share of Polar's book value (40% × \$2,000,000) by \$200,000: \$40,000 for inventory (40% × \$100,000), \$100,000 for land (40% × \$250,000), and \$60,000 of goodwill. The inventory excess is expensed as Polar sells the inventory, all of it in Year 2. The land excess and the goodwill are not amortized. Equity in earnings is \$120,000 - \$40,000 = \$80,000, and the year-end carrying amount is \$1,000,000 + \$80,000 - \$32,000 = \$1,048,000.

</MultipleChoice>

### Moving to the Equity Method {/* #moving-to-the-equity-method */}

When an investor's ownership **increases** to the point of significant influence, for example from 15% to 25%, the equity method is applied **prospectively** from that date. Prior periods are not restated. The investor adds the cost of the new shares to the carrying amount of the shares it already holds. Because the earlier shares were measured at fair value through net income under ASC 321, their past fair value changes are already in earnings, and nothing needs to be reclassified.

Bear Co.'s 15% stake is carried at its fair value of \$300,000, and it pays \$200,000 in cash for another 10%:

```journal
Dr. Investment in investee (equity method)[a]   500,000
    Cr. Investment in equity securities[a]           300,000
    Cr. Cash[a]                                      200,000
```

From this point forward, Bear records its share of the investee's earnings and reduces the investment for dividends. Fair value adjustments stop.

<MultipleChoice>

In Year 1, Bear Co. paid \$160,000 for 10% of the common stock of Polar Co. and measured the shares at fair value through net income. On July 1, Year 2, when those shares had a fair value of \$200,000, Bear paid \$400,000 for another 20% of Polar's common stock and obtained significant influence. On that date, Polar's net assets had a carrying amount of \$2,000,000, equal to their fair value. Polar's net income for Year 2 was \$300,000, earned evenly over the year, and Polar paid a cash dividend of \$40,000 on December 1, Year 2. What amount should Bear report as its investment in Polar in its December 31, Year 2, balance sheet?

- \$593,000
  > This starts from the \$160,000 Bear paid for its first shares. Those shares were carried at fair value, so the equity method starts from their \$200,000 carrying amount plus the cost of the new shares.
- \$622,000
  > This applies the equity method only to the 20% bought on July 1. From that date Bear has significant influence through its whole 30% interest, so it records 30% of Polar's income and dividends.
- [o] \$633,000
  > The \$600,000 basis on July 1, plus 30% of the \$150,000 Polar earned after July 1 (\$45,000), less 30% of the \$40,000 dividend (\$12,000).
- \$678,000
  > This records 30% of Polar's income for the whole year. The equity method applies prospectively from July 1, when Bear obtained significant influence, and earlier periods are not restated.

When an investment becomes qualified for the equity method, the investor adds the cost of the new shares to the carrying amount of the shares it already holds and applies the equity method from that date. Bear's basis is \$200,000 + \$400,000 = \$600,000, exactly 30% of Polar's \$2,000,000 of net assets, so there is no excess to amortize. Bear then adds \$45,000 (30% × \$300,000 × 6/12) and subtracts \$12,000 (30% × \$40,000): \$600,000 + \$45,000 - \$12,000 = \$633,000. The change in the first shares' fair value before July 1 is already in net income under ASC 321.

</MultipleChoice>

### Comparing Fair Value and the Equity Method {/* #comparing-fair-value-and-the-equity-method */}

| Feature            | Fair Value (FVTNI)           | Equity Method                           |
| ------------------ | ---------------------------- | --------------------------------------- |
| Typical ownership  | Less than 20%                | 20% to 50%                              |
| Balance sheet      | Fair value                   | Cost plus share of earnings, less dividends and excess amortization |
| Income recognized  | Dividends, plus unrealized gains and losses | Share of investee's net income |
| Dividends received | Dividend income              | Reduce the carrying amount              |
| Goodwill           | Not applicable               | May arise on purchase (inside the investment account) |

:::tip[Dividends are the giveaway]

When a question asks about dividends received, check the method first. Under fair value they are income; under the equity method they reduce the investment. Recording equity method dividends as income double-counts the investee's earnings.

:::

<MultipleChoice>

On January 1, Year 2, Grizzly Inc. bought 15% of the voting common stock of Kodiak Corp., a listed company, for \$450,000. Grizzly holds two of the seven seats on Kodiak's board and supplies the technology on which Kodiak's main product depends. No other shareholder owns more than 5% of Kodiak. Grizzly has not elected the fair value option. During Year 2, Kodiak reported net income of \$400,000 and paid dividends of \$100,000. Which method should Grizzly use for its investment in Kodiak, and how should it report the dividends it receives, respectively?

- Fair value through net income; dividend income
  > This applies the 20% threshold as a firm rule. Owning less than 20% only creates a presumption of no significant influence, and the board seats and technological dependency overcome it.
- Fair value through other comprehensive income; dividend income
  > U.S. GAAP has no available-for-sale category for equity securities, and Grizzly has significant influence in any case, so the equity method applies.
- Equity method; dividend income
  > This uses the right method but treats dividends as income. Under the equity method, Grizzly recognizes its share of Kodiak's income, and dividends are a return of the investment.
- [o] Equity method; reduction of the investment
  > Board representation and Kodiak's dependence on Grizzly's technology give Grizzly significant influence with only 15%, and equity method dividends reduce the carrying amount.

Ownership of 20% to 50% creates a rebuttable presumption of significant influence, but significant influence can also exist below 20%. Representation on the board and technological dependency are two of the indicators, and no larger shareholder blocks Grizzly's influence. Grizzly recognizes 15% of Kodiak's net income (\$60,000) as equity in earnings and reduces the investment by its \$15,000 share of the dividends, for a carrying amount of \$495,000 at December 31, Year 2.

</MultipleChoice>

## Disclosures {/* #disclosures */}

Investment notes describe each category's amortized cost and fair value, the methods and assumptions used to measure fair value, unrealized gains and losses on AFS securities, the allowance for credit losses, and the significant terms of the instruments. Entities must also disclose **concentrations of credit risk**, including the maximum exposure to loss, even if no loss has occurred. The potential for loss is enough to require the disclosure.

## Summary {/* #summary */}

| Investment Type            | Measurement                              | Income Effect                                     |
| -------------------------- | ---------------------------------------- | ------------------------------------------------- |
| Trading debt               | Fair value                               | Unrealized gains and losses in net income         |
| AFS debt                   | Fair value                               | Credit losses in net income; other changes in OCI |
| HTM debt                   | Amortized cost, less allowance           | Interest income; credit losses through the allowance |
| Equity (default)           | Fair value                               | Unrealized gains and losses in net income         |
| Equity (no readily determinable fair value, elected) | Cost ± observable price changes, less impairment | Price changes and impairment in net income |
| Equity method (20% to 50%) | Cost plus share of earnings, less dividends | Share of investee net income, less excess amortization |
