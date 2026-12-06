---
uid: tcp-tax-planning-for-s-corporations
---

# Tax Planning for S Corporations

S corporation planning is about keeping the benefits of pass-through treatment while working inside the rules that come with it. Most of the traps come from a corporation's C corporation past: the built-in gains tax on appreciation from before the election, and accumulated earnings and profits that can turn distributions into dividends or even end the election. The TCP blueprint asks you to project the built-in gains tax on a proposed sale, identify what happens when an election terminates, work out the tax result of contributions, distributions, and loans between the corporation and its shareholders, and evaluate the election to distribute accumulated earnings and profits before the accumulated adjustments account. This chapter builds on [S Corporations](../entity-tax-compliance/s-corporations.md) and takes those topics in turn, adding the one planning question every owner-employee faces: how much salary to take.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) did not change the S corporation rules. It did make the 20% qualified business income deduction permanent for tax years beginning after December 31, 2025, which keeps the S election attractive for profitable businesses whose owners would otherwise face two levels of tax in a C corporation.

---

## Built-In Gains Tax Planning {/* #built-in-gains-tax-planning */}

### How the Tax Works {/* #how-the-tax-works */}

A C corporation that elects S status could otherwise sell its appreciated assets after the election and escape the corporate-level tax. The **built-in gains (BIG) tax** of §1374 prevents that. It taxes built-in gain that the corporation recognizes during the **recognition period**, the **5 years** beginning on the first day of its first S year. The total subject to tax is capped at the **net unrealized built-in gain (NUBIG)**: the excess of the FMV of all the corporation's assets over their total basis on that first day. Because NUBIG nets every asset, an asset worth less than its basis on that day reduces it.

| Element | Rule |
|---|---|
| **Built-in gain** | Gain on an asset, up to the asset's built-in gain on the conversion date; appreciation after conversion is not built-in gain |
| **Rate** | The highest corporate rate, **21%** |
| **Annual limit** | Net recognized built-in gain for the year, but not more than the corporation's taxable income computed as if it were a C corporation (an excess carries to later years in the period) |
| **Overall limit** | Total recognized built-in gain over the period cannot exceed NUBIG |
| **Offsets** | NOL and capital loss carryforwards from C corporation years reduce the gain taxed, and C year business credit carryforwards reduce the tax |
| **Pass-through** | The gain still passes through to the shareholders, reduced by the BIG tax, which passes through as a loss |

> **Example:** Bear Co. converted from a C corporation to an S corporation on January 1, 2023. That day it held:
>
> | Asset | FMV | Basis | Built-in gain |
> |---|---|---|---|
> | Land | \$400,000 | \$250,000 | \$150,000 |
> | Equipment | \$180,000 | \$120,000 | \$60,000 |
> | Inventory | \$70,000 | \$50,000 | \$20,000 |
> | **NUBIG** | | | **\$230,000** |
>
> On June 15, 2026, within the recognition period (2023 through 2027), Bear Co. sells the land for \$450,000, a \$200,000 gain with no change in basis since conversion. The recognized built-in gain is the lesser of the \$200,000 gain or the land's \$150,000 built-in gain: **\$150,000**. Assuming taxable income does not limit it, the BIG tax is 21% × \$150,000 = **\$31,500**. The other \$50,000 is post-conversion appreciation and is not subject to the tax. The shareholders report the full \$200,000 gain and a \$31,500 loss for the BIG tax.

<MultipleChoice>

Bear Co. converted from a C corporation to an S corporation on January 1, 2024, with net unrealized built-in gain of \$200,000. In 2025, it recognized \$50,000 of built-in gain on a sale of equipment. In 2026, it sells land it held at conversion for \$350,000; the land's basis is \$200,000, and its FMV at conversion was \$320,000. Also in 2026, it sells a machine it bought in 2025 at a \$20,000 loss. Bear's 2026 taxable income, computed as if it were a C corporation, is \$400,000, and it has no carryforwards from its C corporation years. What is Bear's built-in gains tax for 2026?

- \$6,300
  > This taxes the land's \$30,000 of appreciation after conversion. That part of the gain is outside the tax; only the \$120,000 of built-in gain at conversion is taxed.
- \$14,700
  > This subtracts the \$50,000 recognized in 2025 from the land's own built-in gain. Earlier recognized gain counts against the NUBIG ceiling, which still has \$150,000 left, not against each asset's built-in gain.
- \$21,000
  > This nets the \$20,000 loss on the machine against the built-in gain. The machine was bought after conversion, so its loss is not a recognized built-in loss.
- [o] \$25,200
  > The land's recognized built-in gain is the lesser of its \$150,000 gain or its \$120,000 built-in gain at conversion, which fits within the \$150,000 of NUBIG left and the \$400,000 taxable income limit.

The sale falls within the recognition period (2024 through 2028). The land's recognized built-in gain is the lesser of the \$150,000 gain on the sale or the \$120,000 by which its FMV exceeded its basis at conversion. Only assets held at conversion produce recognized built-in gain or loss, so the loss on the machine bought in 2025 does not reduce it. The overall ceiling is NUBIG of \$200,000 less the \$50,000 recognized in 2025, or \$150,000, and taxable income of \$400,000 does not limit it either. The tax is 21% × \$120,000 = \$25,200, and only \$30,000 of NUBIG remains for later years of the period.

</MultipleChoice>

### Minimizing the Tax {/* #minimizing-the-tax */}

| Strategy | Description |
|---|---|
| **Wait out the recognition period** | Gain recognized after the 5 years end is not subject to the tax |
| **Use C corporation carryforwards** | NOLs and capital losses from C years offset recognized built-in gain; they cannot pass through to the shareholders, so this is often their only use |
| **Sell assets with little built-in gain first** | Sell post-conversion purchases or low-gain assets during the period, and hold high-gain assets until it ends |
| **Track the NUBIG ceiling** | Once cumulative recognized built-in gain reaches NUBIG, no more BIG tax applies |
| **Keep records from the conversion date** | An appraisal at conversion supports the claim that later gain is post-conversion appreciation |

Installment sales do not escape the tax. If the sale happens during the recognition period, gain from payments received after the period ends is still built-in gain.

> **Example:** Bear Co. converted with NUBIG of \$500,000 and a \$200,000 NOL carryforward from its C years. In its second S year, it recognizes \$300,000 of built-in gain. The NOL offsets \$200,000, so the BIG tax is 21% × \$100,000 = **\$21,000**. The remaining NUBIG ceiling is \$500,000 - \$300,000 = **\$200,000**.

:::tip[Exam Tip]

The built-in gain on any one sale is limited to that asset's built-in gain at conversion, and total built-in gain over the 5 years is limited to NUBIG. A question that gives you the sale price, the conversion-date values, and the earlier sales is testing both limits.

:::

<MultipleChoice>

Kodiak Corp., a calendar-year C corporation, elected S corporation status effective January 1, 2024. On that date, it had a \$40,000 net operating loss carryforward from its C corporation years and held these assets:

| Asset | FMV | Adjusted basis |
|---|---:|---:|
| Land | \$230,000 | \$100,000 |
| Equipment | 50,000 | 80,000 |
| Cash | 60,000 | 60,000 |

Kodiak recognized no built-in gain or loss in 2024, 2025, or 2026. In March 2027, it sells the land for \$260,000. Its 2027 taxable income, computed as if it were a C corporation, is \$250,000. What is Kodiak's built-in gains tax for 2027?

- [o] \$12,600
  > NUBIG is \$340,000 - \$240,000 = \$100,000, which caps the land's \$130,000 of built-in gain. The NOL carryforward reduces the \$100,000 to \$60,000, and 21% × \$60,000 = \$12,600.
- \$18,900
  > This taxes the land's full \$130,000 built-in gain, less the NOL. The equipment's \$30,000 built-in loss reduces NUBIG to \$100,000, and total recognized built-in gain cannot exceed NUBIG.
- \$21,000
  > This leaves out the NOL carryforward. A net operating loss from C corporation years reduces the net recognized built-in gain that is taxed.
- \$25,200
  > This treats the whole \$160,000 gain on the land as built-in gain. The \$30,000 of appreciation after January 1, 2024, is not built-in gain, and the total taxed cannot exceed NUBIG in any case.

The sale falls within the recognition period, which runs from January 1, 2024, through December 31, 2028. Three limits apply in turn. The land's recognized built-in gain is the lesser of its \$160,000 gain or its \$130,000 built-in gain at conversion. Net recognized built-in gain cannot exceed NUBIG of \$100,000, because the equipment's built-in loss offsets part of the land's built-in gain; the \$250,000 of taxable income does not limit it further. Finally, the \$40,000 C year NOL reduces the gain taxed: (\$100,000 - \$40,000) × 21% = \$12,600. The shareholders report the full \$160,000 gain and a \$12,600 loss for the tax.

</MultipleChoice>

<MultipleChoice>

Bear Co. converted from a C corporation to an S corporation on January 1, 2022, so its recognition period runs through December 31, 2026. On December 1, 2026, it sells land it held at conversion, when the land's FMV was \$400,000 and its basis was \$100,000, to an unrelated buyer for \$400,000. The buyer pays \$100,000 at closing and \$300,000, plus adequate interest, in 2027, and Bear reports the gain under the installment method. Bear's NUBIG and its taxable income each year are more than enough to absorb the gain, and it has no carryforwards from its C corporation years. What is Bear's built-in gains tax for 2027?

- \$0
  > This assumes gain received after the recognition period escapes the tax. When the sale takes place within the period, installment gain reported in later years is still built-in gain.
- \$15,750
  > This treats 25% of each payment (basis ÷ price) as gain. The gross profit percentage is \$300,000 ÷ \$400,000 = 75%, so 75% of each payment is gain.
- \$42,000
  > This subtracts the land's whole \$100,000 basis from the 2027 payment. Under the installment method, basis is recovered in proportion to each payment through the gross profit percentage.
- [o] \$47,250
  > The 2027 payment brings in 75% × \$300,000 = \$225,000 of gain, all of it built-in gain from a sale within the period, and 21% × \$225,000 = \$47,250.

The land's gain is \$400,000 - \$100,000 = \$300,000, all of it built-in gain at conversion, and the gross profit percentage is 75%. Bear reports 75% × \$100,000 = \$75,000 of gain in 2026 and 75% × \$300,000 = \$225,000 in 2027. Because the sale happened during the recognition period, gain from the payment received after the period ends is still built-in gain, so the 2027 tax is 21% × \$225,000 = \$47,250 (and the 2026 tax was \$15,750). An installment sale spreads the tax over two years but does not avoid it; only waiting until 2027 to sell would have.

</MultipleChoice>

---

## Terminating the S Election {/* #terminating-the-s-election */}

### How an Election Ends {/* #how-an-election-ends */}

| Event | When the termination takes effect |
|---|---|
| **Voluntary revocation**, with the consent of shareholders owning more than 50% of the shares | The first day of the tax year if made by the 15th day of the 3rd month; otherwise the first day of the next tax year; or a later date the revocation specifies |
| **Ceasing to qualify**, such as a 101st shareholder, an ineligible shareholder, or a second class of stock | The day the disqualifying event occurs |
| **Excess passive investment income**: passive investment income above 25% of gross receipts for 3 consecutive years while the corporation has accumulated E&P at the end of each year | The first day of the fourth year |

The passive income rule applies only to a corporation with **accumulated E&P** from C years. Before it ends the election, it costs money: in each year passive investment income exceeds 25% of gross receipts, the corporation pays a 21% tax on its excess net passive income (§1375).

<MultipleChoice>

Grizzly Inc., a calendar-year S corporation, has 1,000 shares of stock outstanding: Alex owns 400 shares, Dana owns 200, and Sam owns 400. On March 10, 2027, Grizzly files a revocation of its S election, with the consent of Alex and Dana. Sam does not consent. The revocation does not specify an effective date. On what date, if any, does Grizzly's S election terminate?

- [o] January 1, 2027
  > Shareholders owning more than 50% of the shares (Alex and Dana, 60%) consented, and a revocation made by the 15th day of the third month of the tax year (March 15) takes effect on the first day of that year.
- March 10, 2027
  > This treats the revocation like an event that disqualifies the corporation, such as a transfer to an ineligible shareholder, which ends the election the day it occurs. A revocation with no specified date takes effect at the start of a tax year.
- January 1, 2028
  > A revocation takes effect at the start of the next tax year only when it is made after the 15th day of the third month. Grizzly revoked before March 15.
- None, because Sam did not consent
  > Revoking the election needs the consent of shareholders owning more than half of the shares, not all of them. Unanimous consent is needed to make an S election, not to revoke one.

A voluntary revocation needs the consent of shareholders holding more than 50% of the outstanding shares, and Alex and Dana hold 600 of 1,000. A revocation made on or before the 15th day of the third month of the tax year takes effect on the first day of that year, unless it specifies a later date. Grizzly revoked on March 10, so its election ends on January 1, 2027, and it is a C corporation for all of 2027. Grizzly generally cannot elect S status again for 5 years without IRS consent.

</MultipleChoice>

### What Termination Means {/* #what-termination-means */}

When an election ends partway through a year, the year splits into an **S short year** and a **C short year**. Income is allocated between them per day, unless all shareholders consent to close the books on the termination date. The corporation files Form 1120-S for the S period and Form 1120 for the C period. It generally **cannot re-elect S status for 5 years** without IRS consent.

An **inadvertent termination**, such as stock passing to an ineligible trust without anyone noticing, can be forgiven under §1362(f) if the corporation and its shareholders fix the problem promptly once it is discovered and the IRS agrees the termination was inadvertent.

<MultipleChoice>

Grizzly Inc., a calendar-year S corporation, loses its election on May 1, 2027, when a shareholder sells shares to a nonresident alien. Grizzly's ordinary income for all of 2027 is \$730,000, of which \$400,000 was earned before May 1. The S short year (January 1 through April 30) has 120 days, and the C short year (May 1 through December 31) has 245 days. Grizzly's shareholders do not elect to close the books on the termination date. What is Grizzly's federal income tax for its C short year?

- \$50,400
  > This taxes the income allocated to the 120-day S short year. That income passes through to the shareholders; the corporation pays tax only on the C short year's share.
- \$69,300
  > This uses the \$330,000 actually earned after April 30, which requires an election to close the books. Without it, income is allocated by days.
- [o] \$102,900
  > Without an election, the C short year gets 245/365 of the year's \$730,000, or \$490,000, which is taxed at 21%.
- \$153,300
  > This taxes the whole year's income at the corporate rate. Income allocated to the S short year passes through to the shareholders instead.

Without the shareholders' election, Grizzly allocates its 2027 income between the short years by days: \$730,000 × 120/365 = \$240,000 passes through to the shareholders on Form 1120-S, and \$730,000 × 245/365 = \$490,000 is taxed to Grizzly on Form 1120 at 21%, or \$102,900. (The C short year's income is annualized to figure the tax, which makes no difference at a flat 21% rate.) Because Grizzly earned most of its income early in the year, closing the books would have moved \$160,000 into the S short year and cut the corporate tax to \$69,300; the shareholders would decide whether that trade is worth it at their own rates.

</MultipleChoice>

### Planning Around Termination {/* #planning-around-termination */}

| Strategy | Description |
|---|---|
| **Shareholder agreements** | Restrict transfers to eligible shareholders and include buy-sell provisions, so no one can terminate the election by selling to an ineligible buyer |
| **Monitor passive investment income** | If the corporation has accumulated E&P, keep passive investment income at or below 25% of gross receipts |
| **Eliminate accumulated E&P** | A corporation with no accumulated E&P can never lose its election, or pay §1375 tax, because of passive income (see the AE&P election below) |
| **Time a voluntary revocation** | Choosing the first day of a tax year avoids a split year and a short-year return |

Until a corporation's accumulated E&P is gone, it helps to know what the §1375 tax costs. Passive investment income means gross receipts from royalties, most rents, dividends, interest, and annuities. Net passive income is that income less the expenses directly connected with producing it. The tax is 21% of **excess net passive income**, the share of net passive income that matches the share of passive investment income above 25% of gross receipts: net passive income × (passive investment income - 25% of gross receipts) ÷ passive investment income. Excess net passive income cannot exceed the corporation's taxable income computed as if it were a C corporation. The tax applies in every year the 25% test is failed, not only after three years, and it reduces the passive income that passes through to the shareholders.

<MultipleChoice>

Panda Industries, an S corporation, has \$50,000 of accumulated E&P from its years as a C corporation. In 2026, its gross receipts are \$400,000, including \$160,000 of interest and dividends. Expenses directly connected with producing the interest and dividends are \$20,000. Its taxable income, computed as if it were a C corporation, is \$150,000. 2026 is the first year Panda's passive investment income has exceeded 25% of its gross receipts. What is Panda's excess net passive income tax for 2026?

- [o] \$11,025
  > Net passive income of \$140,000 × (\$160,000 - \$100,000) ÷ \$160,000 is \$52,500 of excess net passive income, taxed at 21%.
- \$12,600
  > This taxes the \$60,000 by which passive investment income exceeds 25% of gross receipts. The tax base is net passive income times that excess's share of passive investment income.
- \$29,400
  > This taxes all \$140,000 of net passive income. Only the part in proportion to the excess over 25% of gross receipts is taxed.
- \$33,600
  > This taxes all \$160,000 of passive investment income, before the directly connected expenses and without the excess fraction.

Twenty-five percent of gross receipts is \$100,000, so passive investment income exceeds it by \$60,000, or three-eighths of the \$160,000. Excess net passive income is three-eighths of the \$140,000 of net passive income, \$52,500, which is less than the \$150,000 of taxable income, and the tax is 21% × \$52,500 = \$11,025. The tax applies even though this is the first such year; three consecutive years would also end the election. Eliminating the \$50,000 of AE&P, for example with the §1368(e)(3) election described below, would stop both.

</MultipleChoice>

---

## Shareholder Transactions {/* #shareholder-transactions */}

### Contributing Property {/* #contributing-property */}

A contribution of property to an S corporation follows §351, exactly as for a C corporation: no gain or loss if the contributing shareholders have 80% control, except to the extent of boot or liabilities in excess of basis.

| Property | Planning point |
|---|---|
| **Appreciated property** | The gain is deferred, and the corporation takes a carryover basis; when it sells, the gain passes through to **all** shareholders by ownership |
| **Property worth less than its basis** | No loss is recognized; selling it to an unrelated buyer first lets the shareholder deduct the loss |
| **Mortgaged property** | The liability reduces stock basis, and gain results if liabilities exceed the basis of the property contributed |

The first row is the important difference from a partnership. A partnership allocates built-in gain on contributed property back to the contributing partner under §704(c). An S corporation has no such rule: every item passes through in proportion to stock ownership. If one shareholder contributes appreciated property and the corporation sells it, all shareholders share the gain, so the owners should account for the built-in gain when they set the number of shares issued, or use a sale instead of a contribution.

<MultipleChoice>

Alex and Dana form Polar Inc., which elects S corporation status from its first day. Alex contributes land (FMV \$100,000, adjusted basis \$40,000) for 50 shares, and Dana contributes \$100,000 of cash for 50 shares. Two years later, Polar sells the land to an unrelated buyer for \$120,000. What amount of the gain on the sale does Alex report?

- \$10,000
  > This gives Alex half of only the \$20,000 of appreciation after the contribution and leaves out the \$60,000 built-in gain. The tax-free contribution deferred that gain; it did not eliminate it.
- [o] \$40,000
  > Polar's gain is \$120,000 - \$40,000 carryover basis = \$80,000, and an S corporation passes every item through by stock ownership, so Alex reports half.
- \$70,000
  > This applies the partnership rule of §704(c): the \$60,000 built-in gain to Alex plus half of the later \$20,000. S corporations have no such rule.
- \$80,000
  > This allocates the whole gain to Alex because he contributed the land. An S corporation allocates every item pro rata by shares, whoever contributed the property.

Alex and Dana together own all of Polar's stock after the transfers, so §351 applies and Polar takes Alex's \$40,000 basis in the land. On the sale, Polar's \$80,000 gain passes through by stock ownership: \$40,000 to Alex and \$40,000 to Dana. Dana reports \$30,000 of gain that arose while Alex owned the land. In a partnership, §704(c) would have given Alex \$70,000 and Dana \$10,000. To avoid that shift, the owners could have issued Alex fewer shares to reflect the tax built into the land, or Alex could have sold the land to Polar instead.

</MultipleChoice>

<MultipleChoice>

Dana and Sam form Cub Inc., which elects S corporation status from its first day. Dana contributes land (FMV \$200,000, adjusted basis \$120,000) subject to a \$50,000 mortgage, which Cub assumes, for 50 shares. Sam contributes \$150,000 of cash for the other 50 shares. Dana took out the mortgage six years ago to buy the land. What is Dana's basis in her Cub stock?

- [o] \$70,000
  > Dana's stock basis is her \$120,000 basis in the land less the \$50,000 mortgage Cub assumes. The liability does not exceed her basis, so she recognizes no gain to add back.
- \$95,000
  > This adds back Dana's half of the mortgage, as a partner would add her share of partnership debt. A shareholder gets no basis for an S corporation's debts.
- \$120,000
  > This ignores the mortgage. A liability the corporation assumes is treated like cash received and reduces the shareholder's stock basis.
- \$150,000
  > This is the land's FMV less the mortgage, Dana's equity in it. In a §351 exchange, stock basis starts from the basis of the property contributed, not its value.

Dana and Sam together own all of Cub's stock after the transfers, so §351 applies. The mortgage had a business purpose and is less than Dana's \$120,000 basis in the land, so she recognizes no gain, and her stock basis is \$120,000 - \$50,000 = \$70,000. Cub takes a carryover basis of \$120,000 in the land. In a partnership, Dana would have added her \$25,000 share of the debt back to her basis, but S corporation debt never adds to stock basis.

</MultipleChoice>

### Distributing Property {/* #distributing-property */}

A distribution of property is taxed as if the S corporation sold it. Gain on appreciated property is recognized and passes through to the shareholders. A loss on property worth less than its basis is never recognized, and the shareholder takes an FMV basis, so the loss disappears. [S Corporations](../entity-tax-compliance/s-corporations.md#distributions-of-noncash-property) shows how the gain and the distribution adjust stock basis. Two planning points follow. Sell loss property and distribute the cash, so the shareholders get the deduction. And within the recognition period, distributing an asset that had built-in gain at conversion triggers the BIG tax just as selling it would.

<MultipleChoice>

Polar Inc., which has been an S corporation since it was formed, distributes land (FMV \$90,000, adjusted basis \$30,000) and equipment (FMV \$20,000, adjusted basis \$50,000) to its sole shareholder, Jordan. Jordan's stock basis before the distribution is \$100,000, and Polar has no other income, loss, or distributions for the year. What is Jordan's stock basis after the distribution?

- \$0
  > This leaves out the \$60,000 gain on the land, which passes through and increases Jordan's basis before the distribution reduces it.
- \$20,000
  > This nets the \$30,000 loss on the equipment against the land's gain. An S corporation recognizes gain on distributed appreciated property but no loss on depreciated property.
- [o] \$50,000
  > The \$60,000 gain on the land passes through and raises Jordan's basis to \$160,000, and the distribution of property worth \$110,000 then reduces it to \$50,000.
- \$80,000
  > This reduces basis by Polar's \$80,000 basis in the property. A property distribution is measured at the property's FMV, here \$110,000.

Polar is treated as selling the land for its \$90,000 FMV, so it recognizes \$60,000 of gain, which passes through to Jordan. The equipment's \$30,000 built-in loss is not recognized. Stock basis is increased for the year's income before it is reduced for distributions: \$100,000 + \$60,000 - \$110,000 = \$50,000. Jordan takes FMV bases of \$90,000 in the land and \$20,000 in the equipment, so the \$30,000 loss is gone for good. Selling the equipment and distributing the cash would have passed a \$30,000 loss through to Jordan.

</MultipleChoice>

<MultipleChoice>

Panda Industries converted from a C corporation to an S corporation on January 1, 2024, with NUBIG of \$150,000, and it has recognized no built-in gain or loss since. In 2026, it distributes two parcels of land that it held at conversion to its shareholders:

| Parcel | FMV at conversion | FMV when distributed | Adjusted basis |
|---|---:|---:|---:|
| Land A | \$130,000 | \$150,000 | \$60,000 |
| Land B | 25,000 | 30,000 | 50,000 |

Panda's 2026 taxable income, computed as if it were a C corporation, is \$300,000, and it has no carryforwards from its C corporation years. What is Panda's built-in gains tax for 2026?

- \$0
  > This treats a distribution as outside the tax because nothing is sold. A distribution of appreciated property is treated as a sale, and within the recognition period it triggers the tax.
- \$4,200
  > This taxes only Land A's \$20,000 of appreciation after conversion. That part of the gain is exempt; the \$70,000 of built-in gain at conversion is what is taxed.
- \$10,500
  > This nets the \$20,000 loss on Land B against the gain. A loss on distributed property is not recognized, so there is no recognized built-in loss to offset.
- [o] \$14,700
  > Distributing Land A recognizes \$90,000 of gain, of which \$70,000 is built-in gain at conversion. Land B's loss is not recognized, so the tax is 21% × \$70,000.

A distribution is taxed as if Panda sold the property for its FMV. Land A produces a \$90,000 gain, and its recognized built-in gain is the lesser of that gain or its \$70,000 built-in gain at conversion (\$130,000 - \$60,000). Land B is worth less than its basis, and a loss on distributed property is never recognized, so it has no recognized built-in loss to offset Land A. The \$70,000 is within both the \$150,000 of NUBIG and the \$300,000 of taxable income, so the tax is 21% × \$70,000 = \$14,700. Selling Land B and distributing the cash would have produced a recognized loss and a lower tax.

</MultipleChoice>

### Distributions From AAA and AE&P {/* #distributions-from-aaa-and-aep */}

A corporation with accumulated E&P distributes first from the **accumulated adjustments account (AAA)**, tax-free to the extent of stock basis, then from **AE&P** as a taxable dividend, then from any remaining basis, and finally as capital gain.

Under **§1368(e)(3)**, the corporation can elect, with the consent of every shareholder who receives a distribution that year, to distribute **AE&P first**. That seems backward, since it makes distributions taxable sooner, but it is the way to eliminate AE&P and with it the passive income tax and the termination risk. The regulations also allow a **deemed dividend** election, which treats AE&P as distributed and immediately contributed back, so the corporation can purge AE&P without paying out cash.

> **Example:** Cub Entertainment, an S corporation, has AAA of \$200,000 and AE&P of \$80,000. It distributes \$250,000 to its sole shareholder, Alex, who has ample stock basis.
>
> | Ordering | From AAA (tax-free) | From AE&P (dividend) | AE&P left |
> |---|---|---|---|
> | **Default: AAA first** | \$200,000 | \$50,000 | \$30,000 |
> | **§1368(e)(3) election: AE&P first** | \$170,000 | \$80,000 | **\$0** |
>
> The election adds \$30,000 of dividend income this year (\$7,140 at a 23.8% rate). In exchange, Cub has no AE&P left, so its passive income can no longer trigger the §1375 tax or end its election.

:::tip[Exam Tip]

When an S corporation with AE&P has passive investment income near or above 25% of gross receipts, compare the tax on the extra dividend with the cost of the §1375 tax and a possible loss of the election. The election is usually worth making in that situation.

:::

<MultipleChoice>

Polar Inc., an S corporation that was a C corporation until 2019, has one shareholder, Jordan, whose stock basis is \$400,000. At the end of 2027, before distributions, Polar's accumulated adjustments account (AAA) is \$150,000 and its accumulated earnings and profits (AE&P) are \$60,000. Polar distributes \$180,000 of cash to Jordan in 2027 and, with Jordan's consent, makes the §1368(e)(3) election to distribute AE&P first. What amount of dividend income does Jordan report for 2027?

- \$0
  > This treats the whole distribution as a tax-free return of stock basis, the rule for an S corporation with no AE&P. Polar has AE&P from its C corporation years, and the election sends the distribution through it first.
- \$30,000
  > This is the result without the election: \$150,000 from AAA first, then \$30,000 from AE&P. The election reverses that order.
- [o] \$60,000
  > With the election, the first \$60,000 comes out of AE&P as a dividend, and the remaining \$120,000 comes out of AAA, tax-free because Jordan's stock basis is ample.
- \$180,000
  > This taxes the whole distribution as a dividend, as if Polar were a C corporation. Only the part that comes from AE&P is a dividend.

The election, which needs the consent of every shareholder who receives a distribution during the year, makes distributions come from AE&P before AAA. Jordan reports \$60,000 of dividend income, and the other \$120,000 reduces AAA and his stock basis tax-free. The cost is \$30,000 more dividend income than the default order would produce. The benefit is that Polar has no AE&P left, so its passive investment income can no longer trigger the §1375 tax or end its election.

</MultipleChoice>

### Loans and Debt Basis {/* #loans-and-debt-basis */}

A shareholder can deduct S corporation losses only up to stock basis plus **debt basis**, and debt basis comes only from loans the shareholder makes **directly** to the corporation.

| Approach | Effect on basis |
|---|---|
| **Shareholder lends directly to the corporation** | Creates debt basis, allowing more loss to be deducted |
| **Shareholder guarantees a bank loan to the corporation** | No debt basis unless and until the shareholder actually pays |
| **Back-to-back loan** | The shareholder borrows from the bank personally and lends the money to the corporation; this creates debt basis because the corporation owes the shareholder |

> **Example:** Polar Inc., an S corporation, allocates a \$120,000 loss to its sole shareholder, Jordan, whose stock basis is \$50,000 and debt basis is \$0. Jordan can deduct only \$50,000. If Jordan lends Polar \$70,000 before year-end, his debt basis becomes \$70,000 and he can deduct the full \$120,000 (\$50,000 against stock basis and \$70,000 against debt basis).

A back-to-back loan must have substance: the shareholder must be personally liable to the bank, and the corporation must owe the shareholder. Having the bank lend to the corporation with the shareholder's guarantee does not create debt basis, however the paperwork describes it.

<MultipleChoice>

For 2026, Polar Inc., an S corporation, allocates a \$120,000 ordinary loss to its sole shareholder, Jordan. At the start of 2026, Jordan's stock basis is \$25,000, and he has no debt basis. During 2026, Jordan borrows \$40,000 from his bank on his own note and lends it to Polar in exchange for Polar's note to him. Polar also borrows \$60,000 from another bank, and Jordan guarantees that loan. Polar has repaid nothing on either loan, and Jordan has paid nothing under the guarantee. Before the at-risk and passive activity rules, what amount of the loss can Jordan deduct for 2026?

- \$25,000
  > This allows only stock basis, as if the back-to-back loan were a guarantee. Because Polar owes Jordan, that loan gives him \$40,000 of debt basis.
- [o] \$65,000
  > Jordan can deduct up to his \$25,000 stock basis plus the \$40,000 of debt basis from the back-to-back loan. The guaranteed bank loan gives no basis until Jordan pays on it.
- \$85,000
  > This counts the guaranteed loan as debt basis but not the back-to-back loan, which reverses the two rules.
- \$120,000
  > This counts both loans as basis. A guarantee creates debt basis only if and when Jordan actually pays the bank.

Loss deductions are limited to stock basis plus debt basis, and debt basis arises only from a debt the corporation owes directly to the shareholder. The back-to-back loan qualifies, because Jordan is personally liable to his bank and Polar owes him \$40,000. The guarantee does not, because Polar owes the bank, not Jordan. Jordan deducts \$65,000, reducing stock basis and then debt basis to zero, and carries the other \$55,000 forward until he has basis again. If he later pays the bank under the guarantee, the payment will create debt basis.

</MultipleChoice>

### Repaying a Shareholder Loan {/* #repaying-a-shareholder-loan */}

If losses have reduced debt basis, repaying the loan produces gain. A full repayment produces gain equal to the repayment minus the reduced debt basis, and a partial repayment produces gain in the same proportion (see [S Corporation](../../reg/taxation-of-entities/s-corporation.md#repayment-of-a-shareholder-loan-with-reduced-basis) in REG). The gain is capital if the loan is evidenced by a note and ordinary if it is an open account. Net income restores debt basis before stock basis, and income for the year of a repayment restores it before the repayment is measured, so the timing of a repayment matters.

> **Example:** Dana lent \$50,000 to Panda Industries, an S corporation, and losses have reduced her debt basis to \$15,000. If Panda repays the full loan now, Dana recognizes a **\$35,000 gain** (\$50,000 - \$15,000), capital if the loan is evidenced by a note. If Panda first allocates \$35,000 of net income to her, that income restores her debt basis to \$50,000, and the repayment is then tax-free.

<MultipleChoice>

In 2024, Jordan lent \$60,000 to Polar Inc., an S corporation he owns entirely, in exchange for a written note. Polar's losses in 2024 through 2026 reduced Jordan's stock basis to zero and his debt basis to \$24,000. For 2027, Polar allocates \$10,000 of ordinary income to Jordan and makes no distributions, and during 2027 it repays \$30,000 of the note's principal. What amount of gain does Jordan recognize on the 2027 repayment?

- \$0
  > This compares the \$30,000 repayment with the restored \$34,000 debt basis, as if all of the basis covered a partial repayment. Each dollar repaid carries only its proportionate share of the basis.
- [o] \$13,000
  > The \$10,000 of income first restores debt basis to \$34,000. Half the loan is repaid, so half the basis (\$17,000) is recovered, and the other \$13,000 of the repayment is gain.
- \$18,000
  > This measures the repayment against the \$24,000 debt basis before the year's income. Income for the year of a repayment restores debt basis before the repayment is measured.
- \$26,000
  > This recognizes all of the loan's unrecovered basis (\$60,000 - \$34,000), though only half the loan was repaid. A partial repayment produces gain only in proportion.

Net income restores debt basis before stock basis, and income for the year of a repayment counts before the repayment is measured, so Jordan's debt basis is \$24,000 + \$10,000 = \$34,000. A partial repayment is part return of basis and part gain, in the ratio of debt basis to the loan's face amount: \$30,000 × \$34,000 ÷ \$60,000 = \$17,000 of basis, leaving \$30,000 - \$17,000 = \$13,000 of gain. The loan is evidenced by a note held more than a year, so the gain is long-term capital gain. The \$30,000 of principal still owed carries the other \$17,000 of debt basis.

</MultipleChoice>

### Reasonable Compensation {/* #reasonable-compensation */}

A shareholder who works in the business must be paid a **reasonable salary** before taking distributions (see [S Corporation](../../reg/taxation-of-entities/s-corporation.md#compensation-issues) in REG). The salary is wages: the corporation deducts it, and the corporation and the shareholder each pay FICA, 15.3% in total below the Social Security wage base. Distributions and the rest of the pass-through income bear no payroll or self-employment tax. That gap is the S corporation's main payroll tax advantage over a partnership or sole proprietorship, and it is why the IRS treats distributions as wages when an owner-employee takes too little salary.

The QBI deduction pulls the other way, but only partly. Wages paid to a shareholder are not qualified business income, so a higher salary shrinks the deduction. Above the income threshold, though, the deduction is limited by the W-2 wages the business pays, including the owner's own salary, so a salary set too low can also cut it.

> **Example:** Jordan owns all of Polar Inc., an S corporation, and works in it full time. Polar earns \$200,000 before paying him, and comparable businesses would pay \$80,000 for his work. If Polar pays him an \$80,000 salary, the salary bears \$12,240 of FICA (15.3% × \$80,000, half paid by Polar, which deducts its share), and the rest of the income passes through free of payroll and self-employment tax. If Polar pays no salary and distributes everything, the IRS can treat \$80,000 of the distributions as wages and assess the payroll taxes, plus penalties and interest. As a sole proprietor, Jordan would owe self-employment tax on the business's net earnings, not just on a salary.

<MultipleChoice>

Jordan owns all of Polar Inc., an S corporation, and works in it full time. In 2026, Polar earns \$200,000 before paying Jordan, pays him an \$80,000 salary that is reasonable for his work, and pays the 7.65% employer share of FICA on it. Polar has no other items. Jordan's taxable income is below the threshold at which the W-2 wage limit begins to apply, and 20% of his taxable income exceeds 20% of his qualified business income. What is Jordan's 2026 qualified business income (QBI) deduction?

- [o] \$22,776
  > QBI is Polar's ordinary income after the salary and the \$6,120 employer share of FICA, \$113,880, and the deduction is 20% of it.
- \$24,000
  > This leaves out the employer's share of FICA (7.65% × \$80,000 = \$6,120), which Polar deducts in computing its ordinary income.
- \$38,776
  > This counts Jordan's \$80,000 salary as QBI. Wages an S corporation pays its shareholder are not qualified business income.
- \$40,000
  > This takes 20% of Polar's income before it pays Jordan. The salary and the employer's FICA are deductions that reduce QBI.

Polar's ordinary business income is \$200,000 - \$80,000 - \$6,120 = \$113,880, and that is Jordan's QBI. The \$80,000 salary is wage income, not QBI. Below the threshold, the deduction is simply 20% × \$113,880 = \$22,776. Each extra dollar of salary adds FICA and shrinks QBI, which is one more reason not to overpay salary. Above the threshold, though, the W-2 wage limit can make some salary necessary to keep the deduction.

</MultipleChoice>

<MultipleChoice>

Kim owns all of Grizzly Inc., an S corporation that runs a machine shop, which is not a specified service business, and she works in it full time. In 2026, Grizzly earns \$250,000 before paying Kim. It pays her a reasonable \$60,000 salary, its only W-2 wages, plus \$4,590 of employer FICA, and it has no other items. Its qualified property has an unadjusted basis immediately after acquisition (UBIA) of \$800,000. Kim's taxable income is above the range in which the W-2 wage limit phases in, so her deduction cannot exceed the greater of 50% of W-2 wages or 25% of W-2 wages plus 2.5% of UBIA. Twenty percent of her taxable income is more than 20% of her QBI. What is Kim's 2026 QBI deduction?

- \$15,000
  > This takes 25% of the W-2 wages but leaves out 2.5% of the UBIA, which is part of the same alternative limit.
- \$30,000
  > This uses only the 50% of W-2 wages limit. The limit is the greater of the two amounts, and the alternative using UBIA, \$35,000, is higher.
- [o] \$35,000
  > The wage limit is the greater of \$30,000 (50% of wages) or \$35,000 (25% of wages plus 2.5% of UBIA), and it caps the \$37,082 tentative deduction.
- \$37,082
  > This is 20% of QBI with no wage limit. Above the phase-in range, the deduction cannot exceed the W-2 wage and UBIA limit.

QBI is Grizzly's income after the salary and the employer's FICA: \$250,000 - \$60,000 - \$4,590 = \$185,410, so the tentative deduction is 20% × \$185,410 = \$37,082. Kim's salary is wages, not QBI, but it counts as W-2 wages for the limit, which is the greater of 50% × \$60,000 = \$30,000 or 25% × \$60,000 + 2.5% × \$800,000 = \$15,000 + \$20,000 = \$35,000. The deduction is the lesser of \$37,082 or \$35,000, or \$35,000. A higher salary would raise the wage limit but shrink QBI and add FICA.

</MultipleChoice>

---

## The Post-Termination Transition Period {/* #the-post-termination-transition-period */}

After an S election ends, the former shareholders get a limited window, the **post-termination transition period (PTTP)**, to finish S corporation business. It generally runs for 1 year after the last day of the last S year (or until the due date of the last S return, including extensions, if later).

| Item | Rule |
|---|---|
| **Cash distributions during the PTTP** | Come first from AAA, tax-free to the extent of stock basis |
| **Suspended losses** | Deductible on the last day of the PTTP, up to the shareholder's stock basis at that time |
| **After the PTTP** | Distributions follow C corporation rules: dividends to the extent of E&P |

Because the window is short, plan the AAA distributions and any contributions needed to free suspended losses as soon as the election ends.

<MultipleChoice>

Jordan, the sole shareholder of Polar Inc., revoked its S election effective January 1, 2027. Polar's last S year was 2026, and its 2026 Form 1120-S was filed on March 15, 2027, without an extension. At the end of 2026, Jordan's stock basis was zero, he had no debt basis, and he had \$50,000 of suspended losses. On September 1, 2027, Jordan contributes \$20,000 of cash to Polar, and on November 1, 2027, he lends Polar \$25,000. What amount of the suspended losses can Jordan deduct?

- \$0
  > This assumes suspended losses are lost when the election ends. They can be deducted at the end of the post-termination transition period, which runs through December 31, 2027.
- [o] \$20,000
  > The losses are treated as incurred on December 31, 2027, the last day of the transition period, and are deductible up to Jordan's \$20,000 stock basis on that day.
- \$45,000
  > This counts the \$25,000 loan. During the transition period, suspended losses are deductible only up to stock basis; a loan to the corporation does not count.
- \$50,000
  > This deducts all the suspended losses. They are limited to Jordan's stock basis at the end of the transition period.

The transition period runs until the later of 1 year after the last day of the last S year (December 31, 2027) or the due date of the last S return, including extensions (March 15, 2027). Suspended losses are treated as incurred on the last day of that period and are deductible up to the shareholder's stock basis then. Jordan's \$20,000 cash contribution creates stock basis; his \$25,000 loan does not. He deducts \$20,000 for 2027, and the other \$30,000 is lost. Contributing \$30,000 more by December 31, 2027, would have freed all of it.

</MultipleChoice>

---

## Comprehensive Planning Example {/* #comprehensive-planning-example */}

> **Example:** The owners of Grizzly Inc., a C corporation, are considering an S election. Grizzly's assets are worth \$2,000,000 and have a total basis of \$1,200,000, so NUBIG is \$800,000. Grizzly also has \$300,000 of accumulated E&P and a \$150,000 NOL carryforward. The owners plan to sell the business in about 6 years.
>
> | Planning question | Analysis |
> |---|---|
> | **BIG tax exposure** | If the assets are sold within the 5-year recognition period, the NOL offsets \$150,000 of the \$800,000 built-in gain, and the BIG tax is 21% × \$650,000 = **\$136,500** |
> | **Timing the sale** | An asset sale in year 6, after the recognition period, avoids the BIG tax entirely, saving \$136,500 |
> | **Passive income risk** | The \$300,000 of AE&P makes passive investment income a risk; Grizzly should monitor it each year |
> | **Purging AE&P** | A §1368(e)(3) election or a deemed dividend election can eliminate the \$300,000 of AE&P, at the cost of dividend tax to the shareholders now |

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| BIG tax | 21% on built-in gain recognized within 5 years of conversion; limited by each asset's built-in gain, taxable income, and NUBIG |
| Reducing the BIG tax | Wait out the period, use C year NOLs, sell low-gain assets first; installment sales do not escape it |
| Termination events | Revocation with more than 50% consent, failing to qualify, or 3 years of excess passive income with AE&P |
| After termination | S and C short years; 5-year wait to re-elect; relief for inadvertent terminations |
| Contributions | §351 applies; no §704(c) equivalent, so gain on contributed property is shared by all shareholders |
| Property distributions | Gain recognized and passed through; no loss, so sell loss property first; BIG tax applies within the recognition period |
| AAA and AE&P | Default order is AAA first; the §1368(e)(3) or deemed dividend election purges AE&P |
| Loans | Direct and back-to-back loans create debt basis; guarantees do not until paid |
| Loan repayments | Gain to the extent repayment exceeds reduced debt basis (proportionate for a partial repayment); net income restores debt basis first |
| Reasonable compensation | Salary bears FICA and is not QBI; distributions bear neither payroll nor self-employment tax; too little salary invites recharacterization |
| PTTP | About 1 year to take AAA distributions tax-free and deduct suspended losses against stock basis |
