---
uid: far-stockholders-equity
---

# Stockholders' Equity

**Stockholders' equity** is the residual interest in a corporation's assets after deducting its liabilities: the owners' claim on the company's net assets. Unlike assets and liabilities, equity is not measured directly. Its balance is the cumulative result of transactions with owners (issuing stock, buying it back, paying dividends) and of the company's earnings. FAR tests those owner transactions in journal entry form, especially stock issuances, treasury stock, stock dividends, and stock splits. This chapter starts with the components of equity, then works through common and preferred stock, treasury stock, distributions to shareholders, retained earnings, and book value per share, and closes with a short note on noncontrolling interest.

## Components of Equity {/* #components-of-equity */}

The balance sheet reports equity in five major components:

$$\text{Stockholders' equity} = \text{Capital stock} + \text{APIC} + \text{Retained earnings} + \text{AOCI} - \text{Treasury stock}$$

| Component | Description |
|---|---|
| **Capital stock** | Par or stated value of issued shares (common and preferred) |
| **Additional paid-in capital (APIC)** | Amounts paid in by owners above par value, from stock issuances and from certain treasury stock and other equity transactions |
| **Retained earnings** | Cumulative net income less cumulative dividends and other adjustments |
| **Accumulated other comprehensive income (AOCI)** | Cumulative other comprehensive income (OCI) items, such as unrealized gains and losses on available-for-sale (AFS) debt securities, foreign currency translation adjustments, pension adjustments, and cash flow hedges |
| **Treasury stock** | Cost (or par value) of the company's own shares that have been reacquired and not retired; a deduction |

The first two components together are **contributed capital** (or paid-in capital): what owners have invested. Retained earnings is **earned capital**. Equity is also called shareholders' equity or, in general, net assets. Partnerships use partners' capital accounts instead, covered in [Partnership Accounting](./partnerships.md).

<MultipleChoice>

Kodiak Corp.'s adjusted trial balance at December 31, Year 2, includes the following balances:

| Account | Amount |
|---|---:|
| Common stock, \$1 par | \$100,000 |
| Additional paid-in capital | 900,000 |
| Retained earnings | 600,000 |
| Accumulated other comprehensive income (debit balance) | 40,000 |
| Treasury stock, at cost | 150,000 |
| Dividends payable | 50,000 |

What amount should Kodiak report as total stockholders' equity in its December 31, Year 2, balance sheet?

- [o] \$1,410,000
  > Common stock, APIC, and retained earnings total \$1,600,000, less the \$40,000 debit balance in AOCI and the \$150,000 of treasury stock.
- \$1,490,000
  > This adds AOCI. Its debit balance is an accumulated other comprehensive loss, which reduces equity.
- \$1,560,000
  > This leaves out treasury stock, as if it were an asset. Treasury stock is the cost of reacquired shares and is deducted from equity.
- \$1,710,000
  > This adds treasury stock as if it were a component of capital. A company cannot own itself, so the cost of its reacquired shares is a deduction.

Stockholders' equity is capital stock plus APIC, retained earnings, and AOCI, less treasury stock: \$100,000 + \$900,000 + \$600,000 - \$40,000 - \$150,000 = \$1,410,000. Dividends payable are a liability, created when the dividend was declared, and the declaration already reduced retained earnings.

</MultipleChoice>

---

## Common Stock {/* #common-stock */}

Common stock is the basic ownership interest in a corporation. Common stockholders typically have the right to vote (electing the board of directors and approving major corporate actions), to share in dividends when the board declares them, and to receive a proportionate share of the assets left in liquidation after all other claims are paid. Some corporations also grant **preemptive rights**, which let existing stockholders maintain their percentage ownership when new shares are issued.

### Issuing Common Stock {/* #issuing-common-stock */}

When a corporation issues common stock for cash, it credits **Common Stock** for the par value of the shares and **APIC** for the excess. Par value is a legal amount with no connection to market value, so the split between the two accounts matters for presentation, not for total equity. Bear Co. issues 10,000 shares of \$2 par value common stock at \$25 per share:

```journal
Dr. Cash[a]                     250,000
    Cr. Common Stock[e]             20,000
    Cr. Additional Paid-in Capital[e] 230,000
```

Direct costs of issuing stock, such as underwriting and legal fees, reduce the proceeds, so they are debited to APIC rather than expensed.

Some states allow **no-par stock**. If no-par stock has a **stated value**, the stated value is treated like par value. If there is no stated value, the entire proceeds are credited to Common Stock. When Grizzly Inc. issues 1,000 shares of no-par stock with no stated value at \$40 per share, it credits Common Stock for the full \$40,000.

A corporation sometimes issues two classes of stock together for a single price. The proceeds are then allocated between the classes in proportion to their fair values, the **proportional method**. If only one class has a known fair value, that class is credited with its fair value and the other class receives the remainder, the **incremental method**. Bear Co. issues 1,000 shares of \$50 par preferred stock and 4,000 shares of \$2 par common stock together for \$180,000, when the preferred trades at \$60 a share and the common at \$35. The fair values total \$200,000 (\$60,000 + \$140,000), so the preferred receives 30% of the proceeds (\$54,000) and the common 70% (\$126,000):

```journal
Dr. Cash[a]                          180,000
    Cr. Preferred Stock[e]               50,000
    Cr. APIC (Preferred)[e]               4,000
    Cr. Common Stock[e]                   8,000
    Cr. APIC (Common)[e]                118,000
```

If the common stock had no market price, the preferred would be credited with its \$60,000 fair value and the common with the remaining \$120,000.

<MultipleChoice>

Grizzly Inc. issued 2,000 shares of its \$100 par preferred stock and 12,000 shares of its \$5 par common stock together for a single price of \$540,000. On that date, the preferred stock traded at \$120 per share and the common stock at \$30 per share. What amount should Grizzly credit to additional paid-in capital on common stock?

- \$240,000
  > This uses the incremental method, crediting the preferred stock with its full \$240,000 fair value and the common stock with the rest. That method applies only when one class has no known fair value, and here both do.
- [o] \$264,000
  > The common stock receives \$324,000, its 60% share of the \$540,000 price based on relative fair values, and \$60,000 of that is par.
- \$300,000
  > This credits the common stock with its full \$360,000 fair value, less par. The two classes were issued for less than their combined fair value, so each receives its proportionate share of the \$540,000.
- \$324,000
  > This is the total amount allocated to the common stock. The \$60,000 par value (12,000 × \$5) is credited to common stock, and only the excess goes to APIC.

The fair values total \$600,000: \$240,000 for the preferred (2,000 × \$120) and \$360,000 for the common (12,000 × \$30). The common receives \$360,000 ÷ \$600,000 × \$540,000 = \$324,000, and the preferred \$216,000:

```journal
Dr. Cash[a] 540,000
    Cr. Preferred Stock[e] 200,000
    Cr. APIC (Preferred)[e] 16,000
    Cr. Common Stock[e] 60,000
    Cr. APIC (Common)[e] 264,000
```

</MultipleChoice>

<MultipleChoice>

On March 1, Year 2, Grizzly Inc. issued 20,000 shares of its no-par common stock, which has a stated value of \$5 per share, for \$30 per share in cash. Grizzly paid \$18,000 of underwriting and legal fees directly related to the issuance. In the same month, it paid its auditors \$7,000 for the annual audit of its Year 1 financial statements. What amount should Grizzly credit to additional paid-in capital for the issuance?

- \$0
  > This credits the whole proceeds to common stock, the rule for no-par stock without a stated value. A stated value is treated like par value, so only \$100,000 goes to common stock.
- \$475,000
  > This also deducts the audit fee. The annual audit is an operating expense, not a direct cost of issuing the shares.
- [o] \$482,000
  > Proceeds of \$600,000 less the \$100,000 stated value and the \$18,000 of direct issuance costs.
- \$500,000
  > This expenses the underwriting and legal fees. Direct costs of issuing stock reduce the proceeds, so they are debited to APIC.

The stated value is treated like par: common stock is credited for \$100,000 (20,000 × \$5), and the rest of the net proceeds goes to APIC:

```journal
Mar 1, Year 2
Dr. Cash[a] 582,000
    Cr. Common Stock[e] 100,000
    Cr. Additional Paid-in Capital[e] 482,000
```

The cash debit is the \$600,000 of proceeds less the \$18,000 of issuance costs paid. The \$7,000 audit fee is an expense of the period.

</MultipleChoice>

### Issuing Stock for Noncash Consideration {/* #issuing-stock-for-noncash-consideration */}

Stock issued for property or services is recorded at the **fair value of the consideration received** or the **fair value of the stock issued**, whichever is more readily determinable. Polar Co. issues 5,000 shares of \$1 par common stock, which trades at \$30 per share, in exchange for a building with an appraised value of \$140,000. A quoted market price is more reliable than an appraisal, so Polar uses the stock's fair value of \$150,000 (5,000 × \$30):

```journal
Dr. Building[a]                 150,000
    Cr. Common Stock[e]             5,000
    Cr. Additional Paid-in Capital[e] 145,000
```

Stock issued to **nonemployees** for goods or services is a share-based payment under ASC 718 and is measured at the **grant-date fair value of the equity instruments issued**. If Sloth Security issues 500 shares of \$1 par common stock (market price \$40 per share) to an attorney for legal services billed at \$19,000, it records legal expense of \$20,000 (500 × \$40), Common Stock of \$500, and APIC of \$19,500. Share-based payments in general, including employee stock options, are a BAR topic, covered in the BAR [Stock Compensation](../../bar/technical-accounting-assets-and-revenue/stock-compensation.md) chapter.

<MultipleChoice>

Grizzly Inc. issues 8,000 shares of its \$10 par common stock to acquire a parcel of land. On that date, Grizzly's stock trades actively at \$45 per share. An independent appraiser values the land at \$340,000, and the seller had bought it for \$300,000. At what amount should Grizzly record the land?

- \$80,000
  > This is the par value of the shares issued. Par is a legal amount that sets the credit to common stock, not the value of what was received.
- \$300,000
  > This is the seller's cost. Grizzly records the land at fair value, and what the seller paid years earlier says nothing about the land's value today.
- \$340,000
  > This uses the appraisal. A quoted price in an active market is more reliable than an appraisal, so the stock's fair value is the more readily determinable measure.
- [o] \$360,000
  > The 8,000 shares have a quoted market value of \$360,000 (8,000 × \$45), the more readily determinable fair value.

Stock issued for property is recorded at the fair value of the consideration received or of the stock issued, whichever is more readily determinable. Grizzly's actively traded stock has a quoted price, so the land is recorded at \$360,000. Common stock is credited for par (8,000 × \$10 = \$80,000), and the rest goes to APIC:

```journal
Dr. Land[a] 360,000
    Cr. Common Stock[e] 80,000
    Cr. Additional Paid-in Capital[e] 280,000
```

</MultipleChoice>

### Stock Rights and Subscriptions {/* #stock-rights-and-subscriptions */}

**Stock rights** (or warrants) give existing shareholders the right to buy additional shares at a specified price. Issuing rights to existing shareholders requires only a memo entry. If they are exercised, the corporation records an ordinary stock issuance at the exercise price; if they expire, nothing is recorded.

A **stock subscription** is a contract in which an investor agrees to buy shares now and pay for them later, often in installments. The shares are issued only when they are fully paid. Panda Industries receives subscriptions for 2,000 shares of \$5 par common stock at \$22 per share and collects a 50% down payment:

```journal
Dr. Stock Subscriptions Receivable[ce]    44,000
    Cr. Common Stock Subscribed[e]       10,000
    Cr. APIC (Common)[e]                 34,000
```

```journal
Dr. Cash[a]                           22,000
    Cr. Stock Subscriptions Receivable[ce]    22,000
```

When the subscriber pays the remaining \$22,000, Panda records the cash, then issues the shares by debiting Common Stock Subscribed and crediting Common Stock for \$10,000. Until then, Stock Subscriptions Receivable is generally reported as a **deduction from stockholders' equity**, not as an asset. It may be shown as an asset only when there is substantial evidence that the subscriber will pay within a reasonably short period, and Securities and Exchange Commission (SEC) registrants generally must report it as contra-equity.

<MultipleChoice>

On November 1, Year 2, Panda Industries received subscriptions for 5,000 shares of its \$10 par common stock at \$32 per share and collected a down payment of 40% of the subscription price. The rest is due on June 30, Year 4, and the shares will be issued when they are fully paid. Panda has no evidence that the subscribers will pay sooner. By what amount, if any, did the subscriptions increase Panda's total stockholders' equity at December 31, Year 2?

- \$0
  > This waits for the shares to be issued. A subscription is recorded when it is received, with credits to common stock subscribed and APIC, even though the shares are issued only when fully paid.
- \$50,000
  > This counts only the par value credited to common stock subscribed. APIC is also credited for the excess of the subscription price over par, and only the unpaid balance is deducted.
- [o] \$64,000
  > Contributed capital rises by the \$160,000 subscription price, but the \$96,000 still receivable is deducted from equity, so equity grows by the cash collected.
- \$160,000
  > This reports the unpaid \$96,000 as an asset. With payment not due for well over a year, the subscription receivable is a deduction from stockholders' equity.

Panda records the subscriptions and the down payment:

```journal
Dr. Stock Subscriptions Receivable[ce] 160,000
    Cr. Common Stock Subscribed[e] 50,000
    Cr. APIC (Common)[e] 110,000
```

```journal
Dr. Cash[a] 64,000
    Cr. Stock Subscriptions Receivable[ce] 64,000
```

Equity increases by \$50,000 + \$110,000 - \$96,000 = \$64,000. Each later collection increases equity by the cash received.

</MultipleChoice>

---

## Preferred Stock {/* #preferred-stock */}

Preferred stock carries **preferential rights** over common stock, usually to dividends and to assets in liquidation, and usually gives up voting rights in exchange. Its features vary:

| Type                       | Feature                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Cumulative**             | Unpaid dividends accumulate as **dividends in arrears** and must be paid before any common dividends         |
| **Noncumulative**          | Unpaid dividends do not accumulate; skipped dividends are lost permanently                                   |
| **Participating**          | After receiving its stated dividend, preferred stock shares in additional dividends with common stock        |
| **Convertible**            | Can be exchanged for common stock at a predetermined conversion ratio                                        |
| **Callable**               | The corporation can redeem the stock at a specified call price                                               |
| **Mandatorily redeemable** | Must be redeemed on a specified date or upon an event certain to occur |

One feature changes the classification entirely. Under ASC 480, **mandatorily redeemable** preferred stock is a **liability**, not equity, because the issuer has an unconditional obligation to pay it off. Dividends on it are reported as **interest expense**. Callable and convertible preferred stock remain equity, because redemption or conversion is not certain.

Panda Industries issues 2,000 shares of \$100 par, 6% cumulative preferred stock at \$108 per share:

```journal
Dr. Cash[a]                     216,000
    Cr. Preferred Stock[e]          200,000
    Cr. Additional Paid-in Capital (Preferred)[e]  16,000
```

<MultipleChoice>

At December 31, Year 2, Panda Industries has each of the following outstanding. Which should Panda report as a liability in its balance sheet?

- [o] Preferred stock that Panda must redeem for cash on June 30, Year 6
  > Mandatorily redeemable preferred stock is an unconditional obligation to pay cash on a fixed date, so it is a liability, and its dividends are reported as interest expense.
- Preferred stock that Panda may call at its option at \$105 a share
  > A call option lets Panda redeem the shares but does not require it to. Because redemption is not certain, the stock stays in equity.
- Preferred stock that holders may convert into common stock at any time
  > Conversion would settle the stock in Panda's own shares, not in cash, and may never happen, so the stock stays in equity.
- Two years of undeclared dividends on its cumulative preferred stock
  > Dividends in arrears are not a liability until the board declares them. Panda discloses them in the notes.

Stock is a liability when the issuer is unconditionally obligated to redeem it by transferring assets on a specified or determinable date, or on an event certain to occur. Only the stock Panda must redeem on a fixed date meets that test. Callable and convertible preferred stock remain equity, and undeclared dividends in arrears are disclosed, not accrued.

</MultipleChoice>

### Converting Preferred to Common {/* #converting-preferred-to-common */}

Conversions of convertible preferred stock use the **book value method**: the carrying amount of the preferred stock moves to common stock, and no gain or loss is recognized. Panda Industries converts 1,000 shares of \$50 par preferred stock, originally issued at \$55 per share, into 4,000 shares of \$5 par common stock:

```journal
Dr. Preferred Stock[e]          50,000
Dr. APIC (Preferred)[e]          5,000
    Cr. Common Stock[e]             20,000
    Cr. APIC (Common)[e]            35,000
```

<MultipleChoice>

Panda Industries has 2,000 shares of \$100 par convertible preferred stock outstanding, originally issued at \$110 per share. Each preferred share converts into five shares of Panda's \$10 par common stock. On a day when the common stock traded at \$30 per share, holders converted all 2,000 preferred shares. What amount should Panda credit to additional paid-in capital on common stock for the conversion?

- \$20,000
  > This carries the preferred stock's APIC over to common APIC and credits common stock for the \$200,000 par of the preferred. Common stock is credited only for the par of the 10,000 common shares issued, so the rest of the carrying amount goes to APIC.
- \$100,000
  > This moves only the \$200,000 par of the preferred stock and leaves its \$20,000 of APIC behind. The conversion transfers the preferred stock's whole carrying amount.
- [o] \$120,000
  > The preferred stock's \$220,000 carrying amount moves to the common stock: \$100,000 of par for the 10,000 common shares, and the remaining \$120,000 to APIC.
- \$200,000
  > This records the common shares at their \$300,000 market value. Conversions use the book value method, so market value is not used and no gain or loss is recognized.

Under the book value method, the carrying amount of the preferred stock, \$220,000 (2,000 × \$110), becomes the amount recorded for the common stock issued:

```journal
Dr. Preferred Stock[e] 200,000
Dr. APIC (Preferred)[e] 20,000
    Cr. Common Stock[e] 100,000
    Cr. APIC (Common)[e] 120,000
```

</MultipleChoice>

### Allocating Dividends Between Preferred and Common {/* #allocating-dividends-between-preferred-and-common */}

When both classes are outstanding, dividends go to preferred stockholders first, including any arrears on cumulative preferred stock. Dividends in arrears are **not a liability** until the board declares them, but they must be **disclosed** in the notes.

Polar Co. has 10,000 shares of \$100 par, 6% cumulative preferred stock and 200,000 shares of \$1 par common stock. Preferred dividends are two years in arrears, and the board declares total dividends of \$200,000 in Year 3. The annual preferred dividend is \$60,000 (10,000 × \$100 × 6%):

| Allocation | Preferred | Common |
|---|--:|--:|
| Arrears (2 years × \$60,000) | \$120,000 | \$0 |
| Current year preference | \$60,000 | \$0 |
| Remainder (\$200,000 - \$180,000) | \$0 | \$20,000 |
| **Total** | **\$180,000** | **\$20,000** |

Some preferred stock pays **paid-in-kind (PIK) dividends**: additional preferred shares instead of cash. Under ASU 2026-01, a PIK dividend on equity-classified preferred stock is initially measured using the PIK rate in the preferred stock agreement, for example the PIK rate times the liquidation value of the preferred shares outstanding. If Polar's preferred stock instead paid a 6% PIK dividend on a \$1,000,000 liquidation value, the dividend would be measured at \$60,000. ASU 2026-01 is eligible for testing starting January 1, 2027; before that, GAAP had no specific guidance and practice varied.

<MultipleChoice>

Polar Co. has outstanding 5,000 shares of \$100 par, 6% cumulative preferred stock, 10,000 shares of \$50 par, 5% noncumulative preferred stock, and 200,000 shares of \$1 par common stock. Polar declared no dividends in Year 1 or Year 2. In Year 3, its board declared dividends totaling \$200,000. What amount of the Year 3 dividends should the common stockholders receive?

- \$35,000
  > This also pays two years of arrears on the noncumulative preferred stock. Dividends skipped on noncumulative stock are lost; only the current year's \$25,000 is owed.
- [o] \$85,000
  > The cumulative preferred receives \$90,000 (three years of \$30,000), and the noncumulative preferred receives \$25,000 for the current year, leaving \$85,000.
- \$110,000
  > This gives the noncumulative preferred nothing because its earlier dividends were skipped. It loses only the skipped years and keeps its preference for the current year's dividend.
- \$145,000
  > This treats the cumulative preferred like noncumulative stock, paying it only for Year 3. Its \$60,000 of dividends in arrears must be paid before the common stockholders receive anything.

Preferred dividends come first, including arrears on the cumulative class:

| Class | Arrears | Current year | Total |
|---|---:|---:|---:|
| 6% cumulative preferred (5,000 × \$100 × 6% = \$30,000 a year) | \$60,000 | \$30,000 | \$90,000 |
| 5% noncumulative preferred (10,000 × \$50 × 5% = \$25,000 a year) | 0 | 25,000 | 25,000 |
| Common stock (remainder) | | | 85,000 |
| **Total declared** | | | **\$200,000** |

</MultipleChoice>

---

## Treasury Stock {/* #treasury-stock */}

**Treasury stock** is a corporation's own stock that has been **issued and later reacquired** but not retired. Companies buy back shares to return cash to shareholders, to offset shares issued to employees, or to support the stock price. Treasury stock is not an asset, because a company cannot own itself. It is reported as a **deduction from total stockholders' equity**. Treasury shares are issued but not outstanding: they have no voting or dividend rights and are excluded from the share count in [earnings per share (EPS)](../specialized-reporting/public-company-reporting.md#earnings-per-share-eps). No gain or loss is ever recognized on treasury stock transactions, because they are transactions with owners.

GAAP allows two methods. The **cost method** is far more common.

### Cost Method {/* #cost-method */}

Under the cost method, treasury stock is recorded at its **reacquisition cost**. Polar Co. reacquires 1,000 shares of its own \$5 par common stock at \$35 per share:

```journal
Dr. Treasury Stock[ce]          35,000
    Cr. Cash[a]                     35,000
```

Polar later reissues 400 of the treasury shares at \$40 per share. The \$5 per share excess over cost (\$2,000) is credited to APIC (Treasury Stock):

```journal
Dr. Cash[a]                     16,000
    Cr. Treasury Stock[ce]          14,000
    Cr. APIC (Treasury Stock)[e]    2,000
```

Polar then reissues the remaining 600 shares at \$30 per share, a shortfall of \$3,000 (\$5 × 600) below cost. The shortfall is charged first against the \$2,000 balance in APIC (Treasury Stock), and the remaining \$1,000 goes to retained earnings. APIC (Treasury Stock) is never debited below zero.

```journal
Dr. Cash[a]                     18,000
Dr. APIC (Treasury Stock)[e]     2,000
Dr. Retained Earnings[e]         1,000
    Cr. Treasury Stock[ce]          21,000
```

Suppose instead that, before any reissuance, Polar **retires** 200 of its treasury shares. The shares were originally issued at \$25 (\$5 par plus \$20 APIC per share) and reacquired at \$35. Retirement removes the par and original APIC for those shares, and the \$2,000 excess of cost over the original issue price is charged to retained earnings:

```journal
Dr. Common Stock[e]              1,000
Dr. APIC (Common)[e]             4,000
Dr. Retained Earnings[e]         2,000
    Cr. Treasury Stock[ce]           7,000
```

This entry allocates the excess between APIC and retained earnings. GAAP also lets an entity charge the entire excess over par to retained earnings, and ASU 2025-12 (eligible for testing starting January 1, 2027) restores a third option: charging it entirely to APIC, as long as APIC does not become negative. Unless a question says otherwise, use the allocation shown above.

If a shareholder **donates** shares back to the corporation, only a memo entry is made, because the corporation gives up nothing. When the shares are later resold, the proceeds are credited to APIC (Donated Capital).

<MultipleChoice>

Bear Co. originally issued its \$10 par common stock at \$25 per share. During Year 2, Bear reacquired 3,000 of its shares at \$40 per share, reissued 1,000 of them at \$46 per share, and later reissued the other 2,000 at \$35 per share. Bear uses the cost method and had no additional paid-in capital from treasury stock transactions before Year 2. What amount, if any, should Bear charge to retained earnings as a result of these transactions?

- \$0
  > This charges the whole shortfall to the APIC from the original issuance. A shortfall on reissued treasury stock can be charged to APIC only to the extent of earlier net gains on treasury stock transactions.
- [o] \$4,000
  > The \$10,000 shortfall on the second reissuance (2,000 × \$5) is charged first against the \$6,000 of APIC from the first reissuance, and the remaining \$4,000 goes to retained earnings.
- \$10,000
  > This charges the whole shortfall to retained earnings. The \$6,000 of APIC (Treasury Stock) created by the first reissuance absorbs the shortfall first.
- \$45,000
  > This applies the par value method, which charges the excess of the \$40 cost over the \$25 original issue price to retained earnings at purchase. Bear uses the cost method.

Under the cost method, treasury stock is recorded at its \$120,000 cost (3,000 × \$40). Reissuing 1,000 shares at \$46 credits APIC (Treasury Stock) for the \$6,000 excess over cost. Reissuing 2,000 shares at \$35 falls \$10,000 short of their \$80,000 cost; the shortfall is charged against the \$6,000 of APIC (Treasury Stock), which cannot go below zero, and the remaining \$4,000 to retained earnings:

```journal
Dr. Cash[a] 70,000
Dr. APIC (Treasury Stock)[e] 6,000
Dr. Retained Earnings[e] 4,000
    Cr. Treasury Stock[ce] 80,000
```

No gain or loss is reported in income on treasury stock transactions, because they are transactions with owners.

</MultipleChoice>

### Par Value Method {/* #par-value-method */}

The par value method treats a repurchase as if the shares were retired. Treasury stock is recorded at **par value**, the original APIC on those shares is removed, and any excess of cost over the original issue price is charged to retained earnings (or credited to APIC from treasury stock if the cost is lower). Grizzly Inc. reacquires 500 shares of its own \$10 par common stock, originally issued at \$28 per share, at \$32 per share:

```journal
Dr. Treasury Stock[ce]           5,000
Dr. APIC (Common)[e]             9,000
Dr. Retained Earnings[e]         2,000
    Cr. Cash[a]                     16,000
```

Reissuance is then treated like a **new issuance**: credit Treasury Stock for par and APIC for the excess. Grizzly reissues 300 of the treasury shares at \$36 per share:

```journal
Dr. Cash[a]                     10,800
    Cr. Treasury Stock[ce]           3,000
    Cr. APIC (Common)[e]             7,800
```

| Feature                    | Cost Method               | Par Value Method               |
| -------------------------- | ------------------------- | ------------------------------ |
| Treasury stock recorded at | Reacquisition cost        | Par value                      |
| APIC affected at purchase? | No                        | Yes, original APIC removed     |
| Total equity after purchase | Reduced by the cost paid | Reduced by the cost paid       |
| Presentation               | Single deduction at the end of equity | Deduction from capital stock, with APIC already adjusted |

<MultipleChoice>

Bear Co. originally issued its \$5 par common stock at \$18 per share. During Year 2, Bear reacquired 2,000 of its shares at \$25 per share and later reissued 1,000 of them at \$30 per share. Bear uses the par value method for treasury stock. What amount should Bear charge to retained earnings as a result of these transactions?

- \$0
  > This applies the cost method, under which retained earnings is charged only when treasury shares are reissued below cost and the APIC from treasury stock is used up. Under the par value method, the excess of cost over the original issue price is charged at reacquisition.
- \$7,000
  > This charges retained earnings only for the 1,000 shares still in treasury at year-end. The charge is made when the shares are reacquired, for all 2,000 of them, and the later reissuance does not reverse it.
- \$9,000
  > This treats the \$5,000 by which the reissue price exceeds the \$25 cost as a credit to retained earnings. Under the par value method, a reissuance is recorded like a new issuance, and the excess over par goes to APIC.
- [o] \$14,000
  > At reacquisition, the \$7 by which the \$25 cost exceeds the \$18 original issue price is charged to retained earnings for each of the 2,000 shares.

Under the par value method, treasury stock is recorded at par, the original APIC on the shares is removed, and the excess of cost over the original issue price is charged to retained earnings:

```journal
Dr. Treasury Stock[ce] 10,000
Dr. APIC (Common)[e] 26,000
Dr. Retained Earnings[e] 14,000
    Cr. Cash[a] 50,000
```

The reissuance is recorded like a new issuance and does not affect retained earnings:

```journal
Dr. Cash[a] 30,000
    Cr. Treasury Stock[ce] 5,000
    Cr. APIC (Common)[e] 25,000
```

</MultipleChoice>

---

## Distributions to Shareholders {/* #distributions-to-shareholders */}

### Cash Dividends {/* #cash-dividends */}

Three dates matter for a cash dividend:

| Date | Event | Journal Entry? |
|---|---|---|
| **Declaration date** | Board declares the dividend; a liability is created | Yes |
| **Record date** | Determines which shareholders receive the dividend | No |
| **Payment date** | Cash is distributed to shareholders | Yes |

On March 1, Bear Co. declares a \$2.00 per share cash dividend on 50,000 shares outstanding, payable April 15 to shareholders of record on March 20:

```journal
Mar 1
Dr. Retained Earnings (or Dividends Declared)[Retained Earnings=e, Dividends Declared=ce]  100,000
    Cr. Dividends Payable[l]                       100,000
```

```journal
Apr 15
Dr. Dividends Payable[l]        100,000
    Cr. Cash[a]                     100,000
```

<MultipleChoice>

On December 15, Year 2, Bear Co.'s board declared a cash dividend of \$1.50 per share on its \$1 par common stock, payable on January 20, Year 3, to stockholders of record on January 5, Year 3. The same day, the board declared a 10% stock dividend, to be distributed on February 10, Year 3, to stockholders of record on January 25, Year 3. Bear has issued 90,000 shares of common stock, of which 10,000 are held in treasury. What amount should Bear report as dividends payable in its December 31, Year 2, balance sheet?

- \$0
  > This waits for the record date or the payment date. The liability arises on the declaration date, December 15, Year 2; the record date only identifies who will be paid.
- [o] \$120,000
  > The 80,000 shares outstanding (90,000 issued less 10,000 in treasury) times \$1.50, a liability from the declaration date.
- \$128,000
  > This adds the \$8,000 par value of the 8,000 shares in the stock dividend. Common stock dividend distributable is reported in equity, because the stock dividend will never be settled with assets.
- \$135,000
  > This pays the dividend on all 90,000 shares issued. Treasury shares are not outstanding and receive no dividends.

A cash dividend becomes a liability when the board declares it. At December 31, Year 2, Bear owes \$1.50 on each of its 80,000 outstanding shares, \$120,000:

```journal
Dec 15, Year 2
Dr. Retained Earnings[e] 120,000
    Cr. Dividends Payable[l] 120,000
```

The stock dividend of 8,000 shares (10% of 80,000) is recorded within equity, so it adds nothing to liabilities.

</MultipleChoice>

### Property Dividends {/* #property-dividends */}

A **property dividend** distributes noncash assets. The asset is first **remeasured to fair value** on the declaration date, with the gain or loss recognized in income, and the dividend is then recorded at that fair value. Cub Entertainment declares a dividend of investments with a carrying amount of \$60,000 and a fair value of \$75,000:

```journal
Dr. Investments[a]              15,000
    Cr. Gain on Appreciation of Investments[g]  15,000
```

```journal
Dr. Retained Earnings[e]        75,000
    Cr. Property Dividends Payable[l] 75,000
```

On the payment date, Cub debits Property Dividends Payable and credits Investments for \$75,000.

<MultipleChoice>

On November 1, Year 2, Kodiak Corp.'s board declared a property dividend of land that Kodiak held as an investment, to be distributed on January 15, Year 3. On November 1, the land had a carrying amount of \$140,000 and a fair value of \$200,000. What amount should Kodiak report as a gain in its Year 2 income statement, and what amount should it debit to retained earnings for the dividend, respectively?

- \$0; \$140,000
  > This records the dividend at the land's carrying amount. A property dividend is measured at the fair value of the asset distributed, so the land is first remeasured to fair value.
- \$0; \$200,000
  > This records the dividend at fair value but leaves the \$60,000 increase out of income, as if it were part of a transaction with owners. The remeasurement gain on the land is reported in income.
- \$60,000; \$140,000
  > This recognizes the gain but records the dividend at the old carrying amount. Once the land is remeasured, the dividend is recorded at its \$200,000 fair value.
- [o] \$60,000; \$200,000
  > The land is remeasured to its \$200,000 fair value on the declaration date, with a \$60,000 gain in income, and the dividend is recorded at that fair value.

On the declaration date, Kodiak remeasures the land and records the dividend at fair value:

```journal
Nov 1, Year 2
Dr. Land[a] 60,000
    Cr. Gain on Appreciation of Land[g] 60,000
```

```journal
Nov 1, Year 2
Dr. Retained Earnings[e] 200,000
    Cr. Property Dividends Payable[l] 200,000
```

Retained earnings fall by a net \$140,000, the land's original carrying amount, but the gain and the dividend are reported separately. On January 15, Year 3, Kodiak debits Property Dividends Payable and credits Land for \$200,000.

</MultipleChoice>

### Stock Dividends {/* #stock-dividends */}

A **stock dividend** distributes additional shares to existing shareholders. No assets leave the corporation, and each shareholder's percentage ownership is unchanged; the dividend simply moves an amount from retained earnings to contributed capital. How much it moves depends on the size of the dividend.

A **small stock dividend** (less than 20% to 25% of the shares outstanding) is recorded at the **fair value** of the shares distributed, on the theory that it is small enough not to affect the market price. Cub Entertainment has 100,000 shares outstanding (\$1 par, market price \$30) and declares a 10% stock dividend of 10,000 shares:

```journal
Dr. Retained Earnings[e]        300,000
    Cr. Common Stock Dividend Distributable[e]  10,000
    Cr. APIC (Common)[e]                     290,000
```

When the shares are distributed, Cub debits Common Stock Dividend Distributable and credits Common Stock for \$10,000. Between declaration and distribution, Common Stock Dividend Distributable is reported in **equity**, not as a liability, because the company will never pay out assets to settle it.

A **large stock dividend** (more than 20% to 25%) is likely to reduce the market price per share, much like a split, so it is recorded at **par value** only. If Cub instead declares a 50% stock dividend of 50,000 shares, it debits Retained Earnings and credits Common Stock Dividend Distributable for \$50,000 (50,000 × \$1).

<MultipleChoice>

Cub Entertainment has 200,000 shares of \$2 par common stock outstanding, originally issued at \$10 per share. On the declaration date, when the stock's market price is \$18 per share, Cub declares a 15% stock dividend. After the shares are distributed, the market price settles at \$16 per share. What amount, if any, should Cub debit to retained earnings for the stock dividend?

- \$0
  > This treats the stock dividend like a stock split, which needs only a memo entry. A stock dividend moves an amount from retained earnings to paid-in capital.
- \$60,000
  > This is the par value of the 30,000 new shares, the measure for a large stock dividend. A 15% dividend is small, so it is recorded at fair value.
- \$480,000
  > This is only the excess of fair value over par, the credit to APIC. The debit to retained earnings is the full fair value of the shares distributed.
- [o] \$540,000
  > A 15% dividend is a small stock dividend, recorded at the fair value of the 30,000 new shares on the declaration date: 30,000 × \$18.

A stock dividend of less than 20% to 25% of the shares outstanding is small and is recorded at the fair value of the shares on the declaration date. Cub distributes 200,000 × 15% = 30,000 shares, so it debits retained earnings for \$540,000 and credits common stock dividend distributable for par (\$60,000) and APIC for the rest (\$480,000). The \$10 original issue price and the \$16 price after distribution are not used.

```journal
Dr. Retained Earnings[e] 540,000
    Cr. Common Stock Dividend Distributable[e] 60,000
    Cr. APIC (Common)[e] 480,000
```

</MultipleChoice>

<MultipleChoice>

Cub Entertainment has 300,000 shares of \$2 par common stock outstanding, originally issued at \$12 per share. When the market price is \$40 per share, Cub declares a 30% stock dividend. What amount, if any, should Cub credit to additional paid-in capital for the stock dividend?

- [o] \$0
  > A 30% dividend is a large stock dividend, recorded at the par value of the new shares. Retained earnings is debited and common stock dividend distributable is credited for \$180,000, and APIC is not affected.
- \$180,000
  > This is the par value of the 90,000 new shares. It is the right measure for a large stock dividend, but it is credited to common stock dividend distributable, not to APIC.
- \$900,000
  > This uses the \$12 original issue price, crediting APIC for \$10 a share above par. A stock dividend brings in no new capital, and the original issue price is not used.
- \$3,420,000
  > This records the dividend at fair value (90,000 × \$40) and credits APIC for the excess over par, the treatment for a small stock dividend. A 30% dividend is large, so it is recorded at par.

A stock dividend of more than 20% to 25% of the shares outstanding is likely to reduce the market price per share, much like a split, so it is recorded at par value only. Cub distributes 300,000 × 30% = 90,000 shares:

```journal
Dr. Retained Earnings[e] 180,000
    Cr. Common Stock Dividend Distributable[e] 180,000
```

When the shares are distributed, Cub debits common stock dividend distributable and credits common stock for \$180,000.

</MultipleChoice>

### Stock Splits {/* #stock-splits */}

A **stock split** increases the number of shares outstanding and reduces the par value per share in proportion, so total par value does not change. **No journal entry is required**; only a memo entry is made. Grizzly Inc. has 100,000 shares of \$10 par common stock outstanding and declares a 2-for-1 split:

| | Before Split | After Split |
|---|--:|--:|
| Shares outstanding | 100,000 | 200,000 |
| Par value per share | \$10 | \$5 |
| Total par value | \$1,000,000 | \$1,000,000 |

If the par value is **not** changed, the transaction is a stock split effected in the form of a dividend: the par value of the new shares is transferred to Common Stock, as for a large stock dividend.

| Type                                 | Assets Leave? | Retained Earnings Impact           | Shares Change? | Par Value Change? |
| ------------------------------------ | ------------- | ---------------------------------- | -------------- | ----------------- |
| Cash dividend                        | Yes           | Decrease (amount declared)         | No             | No                |
| Property dividend                    | Yes           | Decrease (fair value of property)  | No             | No                |
| Small stock dividend (under 20%-25%) | No            | Decrease (fair value of new shares) | Increase      | No                |
| Large stock dividend (over 20%-25%)  | No            | Decrease (par value of new shares) | Increase       | No                |
| Stock split                          | No            | No change                          | Increase       | Decrease          |

:::tip[Stock dividend or stock split?]

A small stock dividend transfers fair value from retained earnings to paid-in capital. A large stock dividend transfers par value. A stock split changes the number of shares and the par value but transfers nothing. In all three cases, total stockholders' equity is unchanged. For EPS, the new shares from any of them are treated as outstanding from the beginning of the earliest period presented (see [Stock Dividends and Stock Splits](../specialized-reporting/public-company-reporting.md#stock-dividends-and-stock-splits) in the EPS chapter).

:::

<MultipleChoice>

Grizzly Inc. has 100,000 shares of \$10 par common stock outstanding, and the stock trades well above par. Grizzly also holds treasury shares that it bought under the cost method. Which of the following transactions would decrease Grizzly's total stockholders' equity?

- [o] Declaring a cash dividend payable next month
  > Declaration creates a liability and reduces retained earnings, so equity falls on the declaration date, not when the cash is paid.
- Declaring a 15% stock dividend on common stock
  > A stock dividend moves an amount from retained earnings to paid-in capital. No assets leave and no liability arises, so total equity is unchanged.
- Declaring a 2-for-1 split that halves par value
  > A split changes the number of shares and the par value per share but transfers nothing between accounts, so total equity is unchanged.
- Reissuing treasury stock at a price below its cost
  > Reissuing treasury stock brings in cash and removes part of the deduction for treasury stock, so equity rises by the proceeds. The shortfall below cost only shifts amounts within equity.

Total stockholders' equity falls only when the corporation gives up assets or takes on a liability to its owners, or reports a loss. Declaring a cash dividend creates a liability (Dividends Payable) and reduces retained earnings. Stock dividends and splits rearrange equity without changing the total, and reissuing treasury shares increases equity by the cash received, whatever the price.

</MultipleChoice>

---

## Retained Earnings {/* #retained-earnings */}

Retained earnings is the corporation's cumulative net income since inception, less cumulative dividends declared, plus or minus prior period adjustments:

$$\text{Ending RE} = \text{Beginning RE} + \text{Net income} - \text{Dividends declared} \pm \text{Prior period adjustments}$$

As the treasury stock entries showed, retained earnings also absorbs certain charges from equity transactions once the related APIC is used up.

### Prior Period Adjustments {/* #prior-period-adjustments */}

**Prior period adjustments** correct errors in previously issued financial statements (ASC 250). The correction is reported, net of tax, as an adjustment to the **beginning balance** of retained earnings for the earliest period presented, and any prior periods presented are restated.

Bear Co. discovers in Year 3 that it failed to record \$30,000 of depreciation expense in Year 1. Its tax return correctly deducted the depreciation, and the tax rate is 25%. Because book income was overstated, Bear recorded \$7,500 too much deferred tax expense and a deferred tax liability it should not have. The correction is:

```journal
Dr. Retained Earnings[e]        22,500
Dr. Deferred Tax Liability[l]    7,500
    Cr. Accumulated Depreciation[ca] 30,000
```

The retained earnings adjustment is the error net of tax: \$30,000 × (1 - 0.25) = \$22,500. If the depreciation had also been omitted from the tax return, the \$7,500 debit would go to Income Tax Refund Receivable instead. Error corrections are covered fully in [Accounting Changes and Error Corrections](../special-topics-and-transactions/accounting-changes-and-error-corrections.md).

<MultipleChoice>

Bear Co. presents comparative financial statements for Year 2 and Year 3. While preparing its Year 3 statements, Bear discovers that it failed to record \$40,000 of depreciation expense in Year 1, a material error. Its Year 1 income tax return correctly deducted the depreciation, and its income tax rate is 25%. How should Bear report the correction in its Year 3 comparative financial statements?

- [o] \$30,000 decrease in retained earnings at January 1, Year 2
  > The error is corrected, net of tax, in the opening retained earnings of the earliest period presented, which is Year 2.
- \$30,000 decrease in retained earnings at January 1, Year 3
  > This adjusts only the current year's opening balance. When comparative statements are presented, the adjustment is made to the opening balance of the earliest period presented, and Year 2 is restated.
- \$40,000 decrease in retained earnings at January 1, Year 2
  > This ignores the tax effect. Because the tax return correctly deducted the depreciation, Bear recorded \$10,000 too much deferred tax, so retained earnings falls by only \$30,000.
- \$40,000 of additional depreciation expense in Year 3
  > This runs the correction through the current year's income. An error in previously issued statements is corrected as a prior period adjustment to retained earnings, not in current net income.

A prior period adjustment is reported, net of tax, as an adjustment to the beginning balance of retained earnings for the earliest period presented, and any prior periods presented are restated. The omitted depreciation overstated Year 1 income by \$40,000 before tax and by \$30,000 after the \$10,000 tax effect (\$40,000 × 25%), so Bear reduces retained earnings at January 1, Year 2, by \$30,000:

```journal
Dr. Retained Earnings[e] 30,000
Dr. Deferred Tax Liability[l] 10,000
    Cr. Accumulated Depreciation[ca] 40,000
```

</MultipleChoice>

### Appropriations {/* #appropriations */}

The board of directors may **appropriate** (restrict) part of retained earnings for a specific purpose, such as plant expansion or to signal a loan covenant restriction. Appropriated retained earnings are still part of total retained earnings, and the appropriation sets aside no cash or other asset. It is simply a reclassification within equity that tells readers those earnings are not available for dividends.

<MultipleChoice>

Kodiak Corp.'s retained earnings at December 31, Year 2, were \$500,000 as originally reported. During Year 3, Kodiak discovered that it had recorded Year 2 depreciation on one machine twice, overstating Year 2 depreciation expense by \$20,000. Kodiak made the same error on its Year 2 income tax return, and its income tax rate is 25%. Kodiak's Year 3 net income, correctly computed, was \$120,000. During Year 3, Kodiak declared cash dividends of \$30,000, and its board appropriated \$50,000 of retained earnings for a plant expansion. What amount should Kodiak report as total retained earnings at December 31, Year 3?

- \$555,000
  > This subtracts the \$50,000 appropriation. An appropriation restricts part of retained earnings but leaves the total unchanged.
- \$590,000
  > This omits the prior period adjustment. Correcting the overstated Year 2 depreciation increases beginning retained earnings, net of the extra tax owed.
- [o] \$605,000
  > The \$500,000 opening balance, plus the \$15,000 correction (\$20,000 less 25% tax), plus \$120,000 of net income, less \$30,000 of dividends.
- \$610,000
  > This adds the correction before tax. Correcting the same error on the tax return creates \$5,000 of additional Year 2 tax, so retained earnings increase by \$15,000.

| Kodiak Corp. retained earnings, Year 3 | Amount |
|---|---:|
| Balance, January 1, as originally reported | \$500,000 |
| Correction of Year 2 depreciation error, net of \$5,000 tax | 15,000 |
| Balance, January 1, as adjusted | 515,000 |
| Net income | 120,000 |
| Cash dividends declared | (30,000) |
| **Balance, December 31** | **\$605,000** |

Of the \$605,000, \$50,000 is appropriated for the plant expansion and \$555,000 is unappropriated.

</MultipleChoice>

---

## Book Value Per Share {/* #book-value-per-share */}

**Book value per share** measures the net assets attributable to each share of common stock:

$$\text{Book value per share} = \frac{\text{Total stockholders' equity} - \text{Preferred stock equity}}{\text{Common shares outstanding}}$$

**Preferred stock equity** is the amount preferred stockholders would receive: the call price or liquidation value of the preferred stock (par value if neither applies), plus any dividends in arrears on cumulative preferred stock.

Cub Entertainment reports total stockholders' equity of \$1,200,000 and 50,000 common shares outstanding. It also has 1,000 shares of \$100 par, 8% cumulative preferred stock, callable at \$105, with two years of dividends in arrears (\$16,000):

$$\text{Preferred stock equity} = (1{,}000 \times \$105) + \$16{,}000 = \$121{,}000$$

$$\text{Book value per share} = \frac{\$1{,}200{,}000 - \$121{,}000}{50{,}000} = \$21.58$$

<MultipleChoice>

At December 31, Year 2, Bear Co. reports total stockholders' equity of \$2,400,000. Its equity includes 5,000 shares of \$100 par, 6% cumulative preferred stock with a liquidation value of \$104 per share, on which one year of dividends is in arrears. Bear has issued 120,000 shares of common stock, of which 20,000 are held in treasury. What is Bear's book value per common share at December 31, Year 2?

- \$15.42
  > This divides by the 120,000 shares issued. Treasury shares are not outstanding, so the denominator is 100,000 shares.
- [o] \$18.50
  > Preferred stock equity is \$550,000 (5,000 × \$104 liquidation value, plus \$30,000 of dividends in arrears), which leaves \$1,850,000 for 100,000 common shares outstanding.
- \$18.70
  > This measures the preferred stock at par. Preferred stock equity is what the preferred stockholders would receive, here the \$104 liquidation value per share.
- \$18.80
  > This leaves out the dividends in arrears. Cumulative preferred stockholders must receive their arrears before common stockholders receive anything, so the arrears belong to preferred stock equity.

Preferred stock equity is \$520,000 (5,000 × \$104) plus one year of arrears, \$30,000 (5,000 × \$100 × 6%), or \$550,000. Book value per common share is (\$2,400,000 - \$550,000) ÷ 100,000 = \$18.50.

</MultipleChoice>

---

## Noncontrolling Interest {/* #noncontrolling-interest */}

When a parent consolidates a subsidiary that it does not wholly own, the portion of the subsidiary's equity that belongs to outside shareholders is reported as **noncontrolling interest (NCI)**. NCI is presented **within equity** in the consolidated balance sheet, separately from the parent's equity, and it increases for the noncontrolling shareholders' share of the subsidiary's net income and decreases for their share of its dividends. [Consolidated Financial Statements](../special-topics-and-transactions/consolidated-financial-statements.md) covers the computations.

---

## Summary {/* #summary */}

| Topic                                  | Key Rule                                                |
| -------------------------------------- | ------------------------------------------------------- |
| Common stock issuance                  | Credit par to Common Stock, excess to APIC; issue costs reduce APIC |
| Noncash issuance                       | Fair value of stock or of consideration received, whichever is more readily determinable |
| Mandatorily redeemable preferred stock | Classify as a **liability**; dividends are interest expense |
| Cumulative preferred arrears           | Disclose in notes; not a liability until declared       |
| Treasury stock (cost method)           | Record at reacquisition cost; shortfalls on reissue hit APIC (Treasury Stock), then retained earnings |
| Treasury stock (par value method)      | Record at par; remove original APIC at purchase         |
| Small stock dividend                   | Record at **fair value**; debit Retained Earnings       |
| Large stock dividend                   | Record at **par value**; debit Retained Earnings        |
| Stock split                            | Memo entry only; par value decreases, shares increase   |
| Property dividend                      | Remeasure to **fair value**; recognize gain or loss     |
| Prior period adjustment                | Adjust beginning retained earnings, net of tax          |
| Noncontrolling interest                | Report in equity, separate from parent's equity         |
