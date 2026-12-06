---
uid: tcp-c-corporations
---

# C Corporations

A C corporation is a separate taxpayer. It pays its own tax at a flat 21% rate, and its shareholders pay a second tax when earnings come out as dividends. REG introduces this double taxation; TCP asks what happens in the harder cases: a loss year, a capital loss the corporation cannot use, a shareholder who contributes or receives property instead of cash, a group of corporations filing one return, and income that crosses a border. Most questions here are calculations, so most rules below come with a worked example. The chapter moves from loss carryovers to shareholder transactions, then to a short introduction to consolidated returns (covered in full in [Consolidated Returns](./consolidated-returns.md)) and to international issues.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) left the 21% rate and the NOL rules unchanged, but it rewrote parts of the international rules for tax years beginning after December 31, 2025. Those changes have been eligible for TCP testing since July 1, 2026. Its changes to the computation of corporate taxable income (the 1% floor on charitable contributions, the restored EBITDA-based §163(j) interest limit, current deduction of domestic research costs under §174A, and permanent 100% bonus depreciation) are explained in REG's [C Corporation](../../reg/taxation-of-entities/c-corporation.md) chapter. They feed into the NOL and E&P computations below.

---

## Net Operating Losses {/* #net-operating-losses */}

### Computing the NOL {/* #computing-the-nol */}

A corporation has a **net operating loss (NOL)** when its deductions exceed its gross income. You compute the loss year on its own, so NOL carryovers from other years are left out. Two other items behave differently in a loss year:

- The **dividends-received deduction (DRD)** is allowed in full. Its usual taxable income limit does not apply when the full DRD creates or increases an NOL.
- **Charitable contributions** produce no deduction, because the corporate limit is a percentage of taxable income. They carry forward 5 years instead.

A net capital loss never adds to an NOL; it follows the separate capital loss rules below.

> **Example:** In 2026, Bear Co. has \$400,000 of gross income from operations, \$100,000 of dividends from a 30%-owned domestic corporation, and \$560,000 of operating expenses. Before the DRD, Bear Co. has a \$60,000 loss (\$500,000 - \$560,000). The 65% DRD adds \$65,000 of deductions, and because it increases an NOL, the taxable income limit does not cut it back. Bear Co.'s 2026 NOL is **\$125,000**.

<MultipleChoice>

In 2026, Polar Inc. has \$300,000 of gross income from operations, \$80,000 of dividends from a domestic corporation in which it owns 25% of the stock, \$400,000 of operating expenses, and \$10,000 of cash contributions to public charities. What is Polar's net operating loss for 2026?

- \$20,000
  > This applies the DRD's taxable income limit, which leaves no DRD because income before the DRD is already a loss. The limit does not apply when the full DRD creates or increases an NOL.
- \$60,000
  > This uses the 50% DRD, which applies to dividends from a corporation owned less than 20%. Polar owns 25%, so the DRD is 65%.
- [o] \$72,000
  > Income before the DRD is a \$20,000 loss, and the full 65% DRD of \$52,000 increases it to \$72,000. The charitable contributions are not deductible in a loss year.
- \$82,000
  > This deducts the \$10,000 of contributions. The corporate charitable limit is a percentage of taxable income, so a loss year allows no deduction; the contributions carry forward 5 years.

Polar's gross income is \$380,000 and its expenses \$400,000, a \$20,000 loss before the DRD. Owning 25% of the payer entitles Polar to a 65% DRD of \$52,000, and because the full DRD increases an NOL, the usual taxable income limit does not apply. The NOL is \$20,000 + \$52,000 = \$72,000. The \$10,000 of contributions produces no deduction this year and carries forward.

</MultipleChoice>

### Carryforward and the 80% Limit {/* #carryforward-and-the-80-limit */}

For NOLs arising in tax years beginning after 2017, three rules apply:

| Rule | Detail |
|---|---|
| **Carryback** | None, except a 2-year carryback for farming losses (and special rules for some insurance companies) |
| **Carryforward** | Indefinite |
| **Annual limit** | The NOL deduction cannot exceed **80%** of taxable income computed before the NOL deduction |

NOLs from tax years beginning before 2018 follow the old rules: a 2-year carryback, a 20-year carryforward, and no 80% limit. That is why TCP questions about NOLs always give real dates. A corporation that carries both kinds into a year deducts its pre-2018 NOLs first, in full; the 80% limit then applies to the post-2017 NOLs, measured on taxable income after the pre-2018 deduction (§172(a)).

> **Example:** Sloth Security carries a \$500,000 NOL from 2025 into 2026, when its taxable income before the NOL deduction is \$400,000. The deduction is limited to 80% × \$400,000 = **\$320,000**. Sloth Security pays tax on \$80,000 (\$16,800 at 21%) and carries the remaining \$180,000 forward to 2027.

<MultipleChoice>

Sloth Security, a calendar-year corporation, carries two NOLs into 2026: \$100,000 from 2017 and \$600,000 from 2022. Its 2026 taxable income before any NOL deduction is \$500,000. What is Sloth Security's 2026 taxable income?

- \$0
  > This deducts the 2017 NOL in full and then 80% of the whole \$500,000 for the 2022 NOL. The 80% limit is measured on taxable income after the pre-2018 NOL deduction, \$400,000.
- [o] \$80,000
  > The 2017 NOL is deducted in full, leaving \$400,000, and the 2022 NOL is limited to 80% of that, \$320,000: \$500,000 - \$100,000 - \$320,000.
- \$100,000
  > This applies the 80% limit to both NOLs together, deducting \$400,000 in all. NOLs from tax years beginning before 2018 are not subject to the 80% limit.
- \$320,000
  > This is the deduction for the 2022 NOL, not taxable income. Taxable income is what remains after both NOL deductions.

The 2017 NOL arose in a tax year beginning before 2018, so it has a 20-year carryforward and no 80% limit: Sloth Security deducts all \$100,000. The 2022 NOL is limited to 80% of taxable income after that deduction, 80% × (\$500,000 - \$100,000) = \$320,000. Taxable income is \$500,000 - \$100,000 - \$320,000 = \$80,000, and \$280,000 of the 2022 NOL carries forward to 2027.

</MultipleChoice>

### Section 382: NOLs After an Ownership Change {/* #section-382-nols-after-an-ownership-change */}

Losses are valuable, so the Code stops a profitable buyer from acquiring a loss corporation just to use its NOLs. Under **§382**, an **ownership change** occurs when the stock ownership of one or more 5% shareholders increases by **more than 50 percentage points** over a **3-year testing period**. After the change, the corporation can use pre-change NOLs each year only up to the **§382 limitation**:

$$\S 382 \text{ limitation} = \text{Value of the loss corporation's stock just before the change} \times \text{Long-term tax-exempt rate}$$

The IRS publishes the long-term tax-exempt rate monthly, and an exam question will give it. Any unused limitation carries forward and increases the next year's limit. If the new owners do not continue the old business (or use a significant part of its assets) for 2 years, the limitation drops to zero.

> **Example:** Polar Inc. has a \$3,000,000 NOL. At the end of 2026, an investor buys 60% of its stock, an ownership change. Polar's stock is worth \$4,000,000 immediately before the change, and the long-term tax-exempt rate is 3.5%. The annual §382 limitation is \$4,000,000 × 3.5% = **\$140,000**. In 2027, Polar earns \$500,000 before the NOL deduction. The 80% limit would allow \$400,000, but §382 caps the pre-change NOL at **\$140,000**, so Polar's taxable income is \$360,000.

<MultipleChoice>

Panda Industries has a \$2,000,000 NOL from 2023. At the close of December 31, 2026, an investor buys 70% of its stock, an ownership change. Panda's stock is worth \$5,000,000 immediately before the change, the long-term tax-exempt rate is 3.4%, and Panda continues its business. Its taxable income before any NOL deduction is \$100,000 in 2027 and \$600,000 in 2028. What is Panda's NOL deduction for 2028?

- \$170,000
  > This is the annual §382 limitation alone. The part of the 2027 limitation that Panda could not use carries forward and increases the 2028 limit.
- \$240,000
  > This measures the unused 2027 limitation against taxable income before the 80% limit (\$170,000 - \$100,000). Only \$80,000 of pre-change NOL was actually deducted in 2027, so \$90,000 carries forward.
- [o] \$260,000
  > The 2027 deduction is limited to 80% × \$100,000 = \$80,000, so \$90,000 of the \$170,000 limitation is unused and raises the 2028 limit to \$260,000, which is below 80% × \$600,000.
- \$480,000
  > This applies only the 80% limit. After an ownership change, §382 also caps the use of pre-change NOLs.

The annual §382 limitation is \$5,000,000 × 3.4% = \$170,000. In 2027, the 80% limit allows only \$80,000, so \$90,000 of the limitation goes unused and carries forward, making the 2028 limitation \$170,000 + \$90,000 = \$260,000. In 2028, the 80% limit is \$480,000, so §382 is the tighter limit, and Panda deducts \$260,000.

</MultipleChoice>

<MultipleChoice>

Panda Industries, a calendar-year corporation with one class of stock, has a \$2,000,000 NOL carryforward. Its stock is worth \$4,000,000, and the long-term tax-exempt rate is 3.5%. None of the buyers described below owned Panda stock before the purchases shown or is related to any other shareholder. Which of the following results in an ownership change under §382 on May 1, 2026?

- [o] One investor buys 40% of the stock on June 1, 2024, and 15% on May 1, 2026
  > The investor's ownership rises from 0% to 55% within the 3-year testing period that ends May 1, 2026, an increase of more than 50 percentage points.
- One investor buys 30% of the stock on March 1, 2021, and 25% on May 1, 2026
  > The 2021 purchase falls before the 3-year testing period begins. Measured from the 30% the investor already owned when the period began, the increase is only 25 percentage points.
- One investor buys exactly 50% of the stock on May 1, 2026
  > An ownership change requires an increase of more than 50 percentage points. An increase of exactly 50 points is not enough.
- Three unrelated investors each buy 16% of the stock on May 1, 2026
  > Each investor is a 5% shareholder, so all three count, but together their ownership increases by only 48 percentage points.

An ownership change occurs when the stock owned by one or more 5% shareholders increases by more than 50 percentage points during the 3-year testing period, measured against each shareholder's lowest ownership during that period. For a change tested on May 1, 2026, the period began in May 2023. The investor who bought 40% in June 2024 and 15% in May 2026 went from 0% to 55% within the period, so the change occurs. The 2021 buyer's increase within the period is 25 points, the 50% buyer's is not more than 50, and the three new investors together add 48. The stock value and the tax-exempt rate do not decide whether a change occurs; they set the annual limitation that applies once one has.

</MultipleChoice>

---

## Capital Losses {/* #capital-losses */}

A C corporation's capital losses can offset only capital gains. None of a net capital loss is deductible against ordinary income, but the loss can move to other years.

| Rule | C corporation | Individual (for comparison) |
|---|---|---|
| **Offset** | Capital gains only | Capital gains plus up to \$3,000 of ordinary income |
| **Carryback** | **3 years** | None |
| **Carryforward** | **5 years** | Indefinite |
| **Character in other years** | Always **short-term**, whatever the original character | Keeps its character |

The loss goes to the earliest year first. A carryback cannot create or increase an NOL in the carryback year.

> **Example:** In 2026, Panda Industries has \$200,000 of ordinary income and a \$50,000 net capital loss. None of the loss reduces 2026 income. Panda carries it back to 2023 first, where it had \$20,000 of net capital gain, and claims a refund of \$4,200 (21% × \$20,000). It had no capital gains in 2024 or 2025, so the remaining \$30,000 carries forward as a short-term capital loss to 2027 through 2031.

<MultipleChoice>

In 2026, Grizzly Inc. has \$500,000 of ordinary taxable income and a \$70,000 net capital loss. Its net capital gains in earlier years were \$15,000 in 2023, \$0 in 2024, and \$25,000 in 2025, and it has no other capital loss carryovers. What amount of the 2026 capital loss carries forward to 2027?

- [o] \$30,000
  > The loss carries back 3 years, earliest year first: \$15,000 is used in 2023 and \$25,000 in 2025, leaving \$30,000 to carry forward as a short-term capital loss.
- \$45,000
  > This carries the loss back only 2 years, to 2024 and 2025. A corporation's capital loss carries back 3 years, so the 2023 gain absorbs \$15,000 too.
- \$67,000
  > This applies the individual rule and deducts \$3,000 against ordinary income. A corporation's capital losses offset only capital gains.
- \$70,000
  > This carries the whole loss forward. Unlike a post-2017 NOL, a corporate capital loss carries back 3 years before it carries forward.

None of the \$70,000 loss offsets Grizzly's ordinary income. It carries back to the earliest of the three prior years first: \$15,000 absorbs the 2023 gain, nothing is used in 2024, and \$25,000 absorbs the 2025 gain, producing refunds at 21%. The remaining \$30,000 carries forward to 2027 through 2031 as a short-term capital loss.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc., a calendar-year corporation, had no capital gains from 2018 through 2025. It carries two unused net capital losses into 2026: \$25,000 from 2021 and \$30,000 from 2023. In 2026, Grizzly has \$400,000 of ordinary taxable income and a \$20,000 net long-term capital gain before applying the carryovers. What amount of capital loss carries forward to 2027?

- \$0
  > This lets the carryovers offset ordinary income. A corporation's capital losses offset only capital gains, in the loss year and in every year to which they carry.
- \$10,000
  > This applies the 2023 loss first. Carryovers are used in the order the losses arose, so the 2021 loss absorbs the gain, and the unused part of the 2021 loss is what expires.
- [o] \$30,000
  > The 2021 loss absorbs the \$20,000 gain, and its other \$5,000 expires because 2026 is the last of its 5 carryforward years. The 2023 loss carries forward in full.
- \$35,000
  > This keeps the unused \$5,000 of the 2021 loss alive, as an individual's indefinite carryforward would. A corporate capital loss carries forward only 5 years, and 2026 is the fifth year after 2021.

A corporation's net capital loss carries back 3 years and then forward 5, as a short-term capital loss that can offset any capital gain. Grizzly had no gains before 2026, so both losses are still unused. The 2021 loss can be used from 2022 through 2026, so 2026 is its last year. Applied first, it offsets the \$20,000 gain, and its remaining \$5,000 expires. The \$30,000 loss from 2023, which can be used through 2028, is untouched and carries forward to 2027. The \$400,000 of ordinary income does not absorb any of it.

</MultipleChoice>

---

## Transactions Between a Shareholder and the Corporation {/* #transactions-between-a-shareholder-and-the-corporation */}

### Contributions of Property (§351) {/* #contributions-of-property-351 */}

Forming or adding to a corporation is not supposed to be a taxable event when the owners are simply changing the form of their investment. **Section 351** provides that no gain or loss is recognized when one or more persons transfer property to a corporation solely for its stock and the transferors are in **control** immediately afterward. Control means owning at least 80% of the total voting power and at least 80% of the shares of each other class of stock.

If the shareholder also receives **boot** (cash or other property), gain is recognized up to the lesser of the boot or the realized gain. Losses are never recognized.

| Item | Rule |
|---|---|
| **Shareholder's stock basis** | Basis of property transferred - boot received - liabilities assumed by the corporation + gain recognized |
| **Corporation's basis in the property** | Shareholder's basis + gain the shareholder recognized |
| **Loss property** | If the total basis of the transferred property exceeds its total FMV, the corporation's basis is generally limited to FMV (§362(e)(2)), unless the shareholder elects to reduce stock basis instead |

> **Example:** Jordan transfers equipment (FMV \$100,000, adjusted basis \$60,000) to Grizzly Inc. for all of its stock (worth \$85,000) plus \$15,000 cash. Jordan's realized gain is \$100,000 - \$60,000 = \$40,000. Jordan recognizes gain equal to the \$15,000 of boot. Jordan's stock basis is \$60,000 - \$15,000 + \$15,000 = **\$60,000**, and Grizzly's basis in the equipment is \$60,000 + \$15,000 = **\$75,000**.

**Liabilities.** A corporation's assumption of the shareholder's debt is not boot, with two exceptions. Under **§357(c)**, if the total liabilities assumed exceed the total basis of the property transferred, the excess is gain. Under **§357(b)**, if the assumption has no business purpose or is aimed at avoiding tax, the **entire** liability is treated as boot. Either way, the liabilities reduce the shareholder's stock basis.

**Services.** Services are not property. A person who receives stock for services has ordinary income equal to the stock's FMV, and stock issued for services does not count toward control. So if a person who contributes only services ends up with more than 20% of the stock, the property transferors are left without control: §351 does not apply to anyone, and they recognize their entire realized gains or losses.

<MultipleChoice>

Casey transfers land to Grizzly Inc. in exchange for all of its stock, worth \$40,000, and \$10,000 in cash. The land has an adjusted basis of \$50,000 and a fair market value of \$120,000, and Grizzly assumes the \$70,000 mortgage on it for a valid business purpose. What is Grizzly's basis in the land?

- \$50,000
  > This carries over Casey's basis without adding any gain. Casey recognizes \$30,000 of gain, which increases Grizzly's basis.
- \$60,000
  > This adds only the \$10,000 of gain from the cash. The \$20,000 by which the mortgage exceeds the land's basis is also gain, under §357(c).
- \$70,000
  > This adds only the \$20,000 §357(c) gain. The \$10,000 of cash is boot, which Casey also recognizes as gain.
- [o] \$80,000
  > Casey's \$50,000 basis plus the \$30,000 of gain Casey recognizes: \$10,000 for the cash boot and \$20,000 because the liability exceeds the land's basis.

Casey realizes \$70,000 of gain (\$40,000 of stock + \$10,000 of cash + \$70,000 of debt relief - \$50,000 basis) and is in control afterward, so §351 applies. Casey recognizes gain for the \$10,000 of cash boot and, under §357(c), for the \$20,000 by which the \$70,000 liability exceeds the \$50,000 basis, \$30,000 in all. Grizzly's basis in the land is Casey's \$50,000 basis plus that \$30,000, or \$80,000. Casey's stock basis is \$50,000 - \$10,000 - \$70,000 + \$30,000 = \$0.

</MultipleChoice>

<MultipleChoice>

Alex and Blake form Grizzly Inc. Alex transfers land with an adjusted basis of \$60,000 and an FMV of \$140,000 for 70 shares of Grizzly stock. Blake receives the other 30 shares, worth \$60,000, for services he performed in organizing the business, and contributes no property. What amounts of gain to Alex and ordinary income to Blake result from the exchange, respectively?

- \$0; \$0
  > This treats the whole formation as tax-free. Stock received for services is always ordinary income, and here Alex fails the control test as well.
- \$0; \$60,000
  > This counts Blake's shares toward control. Stock issued for services does not count, so Alex, the only transferor of property, holds 70%, short of 80%.
- \$80,000; \$0
  > This taxes Alex but treats Blake's stock as a tax-free part of the formation. Stock received for services is ordinary income equal to its FMV.
- [o] \$80,000; \$60,000
  > Alex alone transfers property and owns only 70%, so §351 does not apply and he recognizes his \$80,000 realized gain. Blake has \$60,000 of ordinary income for his services.

Control requires the transferors of property to own at least 80% afterward. Blake contributed only services, so he is not a transferor, and Alex's 70% falls short. Alex recognizes his full realized gain, \$140,000 - \$60,000 = \$80,000, and takes a \$140,000 basis in his stock. Blake has \$60,000 of ordinary income, the FMV of the stock he received for services, whether or not §351 applies.

</MultipleChoice>

### Nonliquidating Distributions {/* #nonliquidating-distributions */}

A distribution is a dividend only to the extent of the corporation's **earnings and profits (E&P)**, a tax concept that approximates the corporation's economic ability to pay dividends. Each distribution is tested in layers:

| Layer | Treatment to the shareholder |
|---|---|
| **1. Current E&P**, then **accumulated E&P** | **Dividend** (qualified dividend rates for most individual shareholders) |
| **2. Shareholder's stock basis** | **Tax-free return of capital**, reducing basis |
| **3. Any excess** | **Capital gain** (long-term if the stock was held more than 1 year) |

Current E&P is allocated pro rata to all distributions during the year. Accumulated E&P is then applied to distributions in date order.

> **Example:** Bear Co. distributes \$150,000 to its sole shareholder, Dana. Bear Co. has \$90,000 of current and accumulated E&P, and Dana's stock basis is \$40,000. The first \$90,000 is a dividend. The next \$40,000 reduces Dana's basis to zero. The remaining **\$20,000** is capital gain.

**Computing current E&P.** Current E&P starts with the year's taxable income and adjusts it toward what the corporation could actually pay out. The usual adjustments are:

| Adjustment | Common items |
|---|---|
| **Add** income that is excluded or deferred for tax | Tax-exempt interest, life insurance proceeds, deferred gain on an installment sale |
| **Add back** deductions that are not current outlays | The DRD, and NOL, capital loss, and charitable contribution carryovers deducted this year |
| **Add back** accelerated cost recovery | Tax depreciation, including bonus depreciation, in excess of straight-line (ADS) depreciation; §179 expense, which E&P spreads over 5 years |
| **Subtract** outlays that are not deductible | Federal income tax, fines and penalties, the disallowed half of business meals, a net capital loss, and charitable contributions not deductible this year (above the 10% limit or below the 1% floor) |

Because OBBBA made 100% bonus depreciation permanent for property acquired after January 19, 2025, the depreciation add-back can be large.

> **Example:** Bear Co.'s 2026 taxable income is \$500,000, after a \$40,000 DRD and \$100,000 of bonus depreciation on equipment whose ADS depreciation would be \$10,000. Bear Co. also earned \$10,000 of tax-exempt interest, paid a \$5,000 fine, and owes \$105,000 of federal income tax (21% × \$500,000). Current E&P is \$500,000 + \$40,000 + \$90,000 + \$10,000 - \$5,000 - \$105,000 = **\$530,000**.

**When an E&P balance is negative.** The layers above assume both E&P balances are positive. When one is a deficit:

| Current E&P | Accumulated E&P | Dividend |
|---|---|---|
| Positive | Deficit | Up to current E&P; the accumulated deficit is ignored |
| Deficit | Positive | Net the two as of the distribution date (the current deficit is prorated through the year unless the actual amount to that date is known); dividend up to any positive balance |
| Deficit | Deficit | None |

> **Example:** Polar Inc. starts the year with a \$100,000 accumulated deficit, has \$30,000 of current E&P, and distributes \$50,000 to its sole shareholder. The first \$30,000 is a dividend even though Polar's E&P since formation is still negative, and the other \$20,000 reduces stock basis. If Polar had instead started with \$40,000 of accumulated E&P and had a \$60,000 current deficit that arose evenly, a midyear distribution would be a dividend only to the extent of \$40,000 - \$30,000 = **\$10,000**.

**Distributions of property.** When a corporation distributes property instead of cash, it is treated as if it sold the property at fair market value (FMV). It recognizes **gain** on appreciated property (§311(b)) but **no loss** on property that has declined in value. If the property is subject to a liability, its FMV is treated as no less than the liability. Three other results follow:

- The shareholder's **amount distributed** is the property's FMV minus any liability the shareholder assumes.
- The shareholder's **basis** in the property is its full **FMV**.
- The corporation's E&P increases by the recognized gain and decreases by the property's FMV (its adjusted basis, if higher), net of any liability the shareholder assumes.

> **Example:** Panda Industries distributes land (FMV \$80,000, adjusted basis \$30,000, subject to a \$10,000 mortgage that the shareholder assumes) to its shareholder, Alex. Panda recognizes a **\$50,000** gain, which increases its E&P, and its E&P then decreases by \$70,000 for the distribution. Alex receives a distribution of \$80,000 - \$10,000 = **\$70,000**, a dividend to the extent of Panda's E&P. Alex's basis in the land is **\$80,000**.

<MultipleChoice>

Bear Co.'s 2026 taxable income is \$400,000, after a \$26,000 dividends-received deduction and \$90,000 of bonus depreciation on equipment whose straight-line (ADS) depreciation would be \$30,000. Bear Co. also earned \$12,000 of tax-exempt interest, paid a \$3,000 fine, deducted \$4,000 for business meals that cost \$8,000, and owes \$84,000 of federal income tax. What is Bear Co.'s current E&P for 2026?

- \$347,000
  > This leaves out the \$60,000 by which bonus depreciation exceeds ADS depreciation. E&P allows only ADS depreciation, so the excess is added back.
- \$381,000
  > This leaves out the \$26,000 DRD. The DRD is not an outlay, so E&P adds it back.
- \$403,000
  > This subtracts all \$8,000 of meals. Bear Co. already deducted \$4,000; only the nondeductible \$4,000 is subtracted.
- [o] \$407,000
  > \$400,000 + \$26,000 DRD + \$60,000 excess depreciation + \$12,000 tax-exempt interest - \$3,000 fine - \$4,000 nondeductible meals - \$84,000 federal income tax.

Current E&P starts with taxable income and moves it toward what Bear Co. could actually pay out. Add back the DRD (\$26,000) and the depreciation in excess of ADS (\$90,000 - \$30,000 = \$60,000), and add the \$12,000 of tax-exempt interest. Then subtract the outlays that were not deducted: the \$3,000 fine, the \$4,000 nondeductible half of the meals, and the \$84,000 of federal income tax. Current E&P is \$407,000.

</MultipleChoice>

<MultipleChoice>

Bear Co., a calendar-year corporation, has \$20,000 of accumulated E&P on January 1, 2026, and \$60,000 of current E&P for 2026. Dana owns all of its stock until July 1, 2026, when she sells all of it to Jordan. Bear Co. distributes \$100,000 to Dana on March 31 and \$100,000 to Jordan on September 30. What amounts of dividend income do Dana and Jordan have, respectively?

- \$30,000; \$30,000
  > This allocates current E&P correctly but leaves out accumulated E&P. The \$20,000 of accumulated E&P is also a source of dividends, applied to distributions in date order.
- \$40,000; \$40,000
  > This prorates accumulated E&P between the distributions as well. Only current E&P is prorated; accumulated E&P goes to the earliest distribution first.
- [o] \$50,000; \$30,000
  > Current E&P is split equally, \$30,000 each. All \$20,000 of accumulated E&P goes to Dana's earlier distribution, leaving none for Jordan's.
- \$80,000; \$0
  > This applies current E&P in date order, so Dana's distribution uses it all. Current E&P is allocated pro rata to all of the year's distributions.

Current E&P is allocated to the year's distributions in proportion to their size: \$60,000 × \$100,000 / \$200,000 = \$30,000 to each. Accumulated E&P is then applied in date order. Dana's distribution, the earlier one, still has \$70,000 not covered, so it takes all \$20,000, and her dividend is \$50,000. Nothing is left for Jordan, whose dividend is the \$30,000 of current E&P. The rest of each distribution is a return of basis and then capital gain.

</MultipleChoice>

### Liquidating Distributions {/* #liquidating-distributions */}

In a complete liquidation, the corporation distributes everything it owns and goes out of existence. Both sides are treated as if a sale took place:

| Party | Treatment |
|---|---|
| **Corporation (§336)** | Recognizes gain **and loss** as if it sold each asset at FMV |
| **Shareholder (§331)** | Treats the distribution as payment for the stock: **capital gain or loss** equal to the FMV received minus stock basis |
| **Shareholder's basis in property received** | **FMV** |

Losses are limited in two situations. No loss is allowed on a distribution to a **related shareholder** (one owning more than 50%) if the distribution is not pro rata or the property was acquired in a §351 transfer or capital contribution during the previous 5 years; in that second case the whole loss is disallowed, even the part from a decline in value after the corporation acquired the property. And built-in loss on property contributed to the corporation to generate a loss on liquidation is disallowed. Losses on distributions to other shareholders are recognized as usual.

> **Example:** Bear Co. liquidates. It distributes land (FMV \$200,000, basis \$120,000) and equipment it bought years ago (FMV \$50,000, basis \$70,000) to its sole shareholder, Dana, whose stock basis is \$100,000. Bear Co. recognizes an \$80,000 gain on the land and a \$20,000 loss on the equipment (the distribution is pro rata, and the equipment was not recently contributed). Dana recognizes a capital gain of \$250,000 - \$100,000 = **\$150,000** and takes FMV bases of \$200,000 and \$50,000.

**Liquidating a subsidiary (§332).** When a parent corporation owns at least 80% of a subsidiary's voting power and value, the liquidation is tax-free to both. The parent recognizes no gain or loss on its stock, the subsidiary recognizes none on the distributions to the parent (§337), and the parent takes a **carryover basis** in the assets along with the subsidiary's tax attributes, such as its NOLs and E&P.

<MultipleChoice>

Panda Industries adopts a plan of complete liquidation and distributes all of its assets to its two shareholders, who are not related to each other. Dana, who owns 60% of the stock, receives \$120,000 of cash and equipment (FMV \$60,000, adjusted basis \$100,000) that she contributed to Panda in a §351 transfer three years ago, when its value exceeded its basis. Jordan, who owns 40%, receives land (FMV \$100,000, adjusted basis \$30,000) and marketable securities that Panda bought years ago (FMV \$20,000, adjusted basis \$35,000). What net gain does Panda recognize on the distributions?

- \$0
  > This treats the liquidation as tax-free to the corporation. Nonrecognition applies only to distributions to an 80% corporate parent under §332 and §337; Panda's shareholders are individuals.
- \$15,000
  > This allows the \$40,000 loss on the equipment. Dana owns more than 50%, and the equipment came to Panda in a §351 transfer within 5 years, so the loss is disallowed.
- [o] \$55,000
  > Panda recognizes the \$70,000 gain on the land and the \$15,000 loss on the securities distributed to Jordan. The \$40,000 loss on the equipment distributed to Dana is disallowed.
- \$70,000
  > This recognizes no loss at all, the rule for nonliquidating distributions. In a liquidation, losses are recognized unless a limit applies, and none applies to the securities distributed to Jordan.

In a complete liquidation, Panda recognizes gain and loss as if it sold each asset at FMV. The land produces a \$70,000 gain and the securities a \$15,000 loss, which is allowed because Jordan is not a related shareholder. The equipment's \$40,000 loss is disallowed: Dana owns more than 50%, and the equipment is property Panda acquired in a §351 transfer during the 5 years before the distribution. The whole loss is disallowed even though the equipment lost its value after Dana contributed it. Panda's net gain is \$70,000 - \$15,000 = \$55,000.

</MultipleChoice>

<MultipleChoice>

Bear Co. has owned all of the stock of Cub Inc. for years, and its basis in the Cub stock is \$700,000. Cub adopts a plan of complete liquidation and distributes all of its assets, with an FMV of \$900,000 and an adjusted basis of \$500,000, to Bear Co. Cub has no liabilities and a \$50,000 NOL carryforward. What gain does Bear Co. recognize on the liquidation, and what is its total basis in the assets it receives, respectively?

- [o] \$0; \$500,000
  > Under §332, Bear Co. recognizes no gain on its Cub stock, and it takes Cub's \$500,000 carryover basis in the assets.
- \$0; \$700,000
  > This carries Bear Co.'s stock basis over to the assets. In a §332 liquidation, the parent takes the subsidiary's basis in the assets, and its basis in the stock disappears.
- \$0; \$900,000
  > This gives Bear Co. an FMV basis, the rule for a shareholder in a taxable liquidation under §331. Because §332 makes the liquidation tax-free, the parent takes a carryover basis.
- \$200,000; \$900,000
  > This treats the liquidation as taxable to Bear Co. under §331: \$900,000 received minus \$700,000 of stock basis. A parent owning at least 80% of the vote and value recognizes no gain or loss.

Bear Co. owns at least 80% of Cub's voting power and value, so the liquidation is tax-free to both. Bear Co. recognizes no gain or loss on its stock (§332), Cub recognizes none on the distribution to its parent (§337), and Bear Co. takes Cub's \$500,000 basis in the assets along with Cub's tax attributes, including the \$50,000 NOL. Bear Co.'s \$700,000 basis in the Cub stock disappears, so the \$200,000 by which it exceeds the asset basis produces no loss.

</MultipleChoice>

### Loans Between a Corporation and Its Shareholders {/* #loans-between-a-corporation-and-its-shareholders */}

A loan between a corporation and its shareholder is respected only if it looks like real debt. The two issues on the exam are below-market interest and debt that is really equity.

**Below-market loans (§7872).** If a corporation lends to a shareholder at no interest or a rate below the applicable federal rate (AFR), the law treats the forgone interest as if it were paid. The corporation is deemed to pay that amount to the shareholder (as a **dividend** to a shareholder, or as **compensation** to a shareholder-employee), and the shareholder is deemed to pay it back as **interest**. Loans that total \$10,000 or less are exempt unless tax avoidance is a principal purpose.

> **Example:** Bear Co. lends its shareholder Dana \$200,000 interest-free, payable on demand. The AFR is 4%, so the forgone interest for the year is \$8,000. Bear Co. reports \$8,000 of interest income and is treated as paying Dana an \$8,000 dividend, which it cannot deduct. Dana reports an \$8,000 dividend (to the extent of E&P) and is treated as paying \$8,000 of interest, deductible only if it qualifies under the normal rules (for example, as investment interest).

**Debt or equity?** When a shareholder lends to the corporation, the IRS may treat the "loan" as a capital contribution. Interest payments then become nondeductible dividends, and repayments become distributions. Facts that support real debt include a written note with a fixed maturity date, a reasonable stated interest rate, a repayment schedule that is followed, terms an outside lender would accept, and a debt-to-equity ratio that is not excessive (a corporation with very little equity is called **thinly capitalized**).

<MultipleChoice>

Bear Co. lends \$250,000 to Dana, who owns 40% of its stock and is not an employee, on an interest-free demand loan. Dana uses the money for personal living expenses. The forgone interest for 2026, computed at the applicable federal rate, is \$10,000, and Bear Co. has ample E&P. By what amounts does the loan increase Bear Co.'s taxable income and Dana's taxable income for 2026, respectively?

- \$0; \$0
  > This treats the loan as outside §7872. The \$10,000 exemption covers only loans totaling \$10,000 or less, and this loan is \$250,000.
- \$0; \$10,000
  > This treats the deemed payment to Dana as deductible compensation. Dana is not an employee, so the deemed payment is a dividend, which Bear Co. cannot deduct.
- \$10,000; \$0
  > This lets Dana's deemed interest payment offset her deemed dividend. She used the money for personal expenses, so the interest is nondeductible personal interest.
- [o] \$10,000; \$10,000
  > Bear Co. has \$10,000 of interest income and no deduction for the deemed dividend. Dana has a \$10,000 dividend and cannot deduct the deemed interest, which is personal.

Under §7872, the \$10,000 of forgone interest is treated as transferred from Bear Co. to Dana and then paid back as interest. Because Dana is a shareholder and not an employee, the transfer is a dividend: Bear Co. reports \$10,000 of interest income with no offsetting deduction, and Dana reports a \$10,000 dividend. Her deemed interest payment would be deductible only if it qualified under the normal rules, such as investment interest; spent on living expenses, it is personal interest.

</MultipleChoice>

<MultipleChoice>

Dana, the sole shareholder of Bear Co., advances \$300,000 to the corporation and calls it a loan. Bear Co. deducts the payments it makes to her as interest, and it has ample E&P. Which of the following facts most supports treating the advance as debt rather than as a contribution to capital?

- Bear Co. repays the advance only when its earnings permit
  > Repayment that depends on earnings is a feature of equity. A real lender expects to be repaid whether or not the borrower has profits.
- Dana's advances are fourteen times Bear Co.'s total equity
  > A debt-to-equity ratio this high means Bear Co. is thinly capitalized, which points toward treating the advance as equity.
- Dana lets interest and principal go unpaid without protest
  > A repayment schedule that is not followed suggests Dana is acting as an owner rather than a creditor, which points toward equity.
- [o] The advance is due on a fixed date and bears a market rate
  > A fixed maturity date and a reasonable stated interest rate are terms an outside lender would require, so they support treating the advance as debt.

If the IRS treats the advance as equity, Bear Co.'s "interest" payments become nondeductible dividends and its repayments become distributions, taxable to Dana as dividends to the extent of Bear Co.'s E&P. The facts that support real debt are the ones an outside lender would insist on: a written note, a fixed maturity date, a reasonable stated rate, a repayment schedule that is followed, and a debt-to-equity ratio that is not excessive. Repayment only from earnings, thin capitalization, and ignored defaults all point toward equity.

</MultipleChoice>

---

## Consolidated Tax Returns {/* #consolidated-tax-returns */}

An **affiliated group** (a common parent corporation and the subsidiaries in which it and the other members own at least 80% of the vote and value) may elect to file one consolidated Form 1120 in place of separate returns. One member's losses then offset another member's income, and gains on sales between members are deferred until the group deals with an outsider. Who may file, the election, the computation of consolidated taxable income, the elimination of intercompany transactions, and consolidated NOLs are covered, with a full worked case, in [Consolidated Returns](./consolidated-returns.md).

---

## International Tax Issues {/* #international-tax-issues */}

The TCP blueprint tests general concepts of sourcing and allocating income, not specific foreign laws or treaties. Four ideas carry most questions: where income comes from, how a foreign corporation with U.S. income is taxed, how a U.S. corporation is taxed on a controlled foreign corporation, and how the foreign tax credit is limited.

### Sourcing of Income {/* #sourcing-of-income */}

The **source** of income decides which country has the first claim to tax it. A U.S. corporation is taxed on its worldwide income, so for it sourcing matters mainly for the foreign tax credit limitation. For a foreign corporation, sourcing decides whether the United States can tax the income at all.

| Income type | Source |
|---|---|
| **Compensation for services** | Where the services are **performed** |
| **Rents and royalties** | Where the property is **located or used** |
| **Interest** | **Residence** of the payer |
| **Dividends** | **Country of incorporation** of the paying corporation |
| **Purchased inventory** | Where **title passes** |
| **Inventory the seller produces** | Where the **production** takes place |
| **Other personal property** | Generally the **residence** of the seller |

<MultipleChoice>

Bear Co., a U.S. corporation, earns the following items during the year. Which of them is foreign-source income?

- [o] Royalties from a Canadian company for a patent used only in Canada
  > Royalties are sourced where the property is used. The patent is used only in Canada, so the royalties are foreign-source.
- Interest on a U.S. corporation's bonds held by Bear Co.'s London office
  > Interest is sourced by the residence of the payer. A U.S. corporation pays it, so it is U.S.-source wherever the bonds are held.
- Fees for engineering work done in Ohio for a customer in Germany
  > Compensation for services is sourced where the services are performed. The work was done in Ohio, so the fees are U.S.-source.
- Dividends from a U.S. company that earns all of its income in Mexico
  > Dividends are sourced by the paying corporation's country of incorporation. The payer is a U.S. company, so the dividends are U.S.-source.

The source rules look at a different fact for each kind of income: where services are performed, where property is used, where the payer resides, or where the paying corporation is incorporated. Only the royalties have a foreign source, because the patent is used in Canada. Where the customer is, where the bonds are held, and where the dividend payer earns its income do not change the result.

</MultipleChoice>

<MultipleChoice>

Bear Co., a U.S. corporation, has the following gross profit from inventory sales in 2026:

| Sale | Gross profit |
|---|---:|
| Goods Bear Co. manufactures at its plant in Mexico, sold to U.S. customers with title passing in the United States | \$300,000 |
| Goods bought from U.S. suppliers, sold to customers in Japan with title passing in Japan | 200,000 |
| Goods bought from a Korean supplier, sold to U.S. customers with title passing in the United States | 100,000 |
| Goods Bear Co. manufactures in Ohio, shipped to customers in Germany with title passing in Germany | 250,000 |

What amount of this gross profit is foreign-source income?

- \$200,000
  > This sources the goods Bear Co. manufactures by the seller's residence, the rule for other personal property. Inventory the seller produces is sourced where production takes place, so the Mexican goods are foreign-source.
- \$400,000
  > This sources purchased inventory by where Bear Co. bought it. Purchased inventory is sourced where title passes to the buyer, so the Japanese sales are foreign-source and the Korean goods are U.S.-source.
- \$450,000
  > This sources all of the inventory by where title passes. That rule is for purchased inventory; inventory Bear Co. produces is sourced where it is produced.
- [o] \$500,000
  > The goods made in Mexico (\$300,000) are foreign-source because they are produced abroad, and the goods sold with title passing in Japan (\$200,000) are foreign-source purchased inventory.

Two rules apply. Purchased inventory is sourced where title passes, and inventory the seller produces is sourced where production takes place. The goods made in Mexico are foreign-source even though title passes in the United States: \$300,000. The goods bought in the United States and sold with title passing in Japan are foreign-source: \$200,000. The goods bought from Korea are U.S.-source because title passes in the United States, and the goods made in Ohio are U.S.-source even though they are sold in Germany. Foreign-source gross profit is \$300,000 + \$200,000 = \$500,000.

</MultipleChoice>

### A Foreign Corporation With U.S. Operations {/* #a-foreign-corporation-with-us-operations */}

A foreign corporation pays U.S. tax on two kinds of U.S. income, and in different ways:

| Income | How it is taxed |
|---|---|
| **Effectively connected income (ECI)**, from a U.S. trade or business | Net basis at the regular **21%** rate, plus a **30% branch profits tax** on earnings the U.S. branch does not reinvest (a treaty may reduce it) |
| **Fixed, determinable, annual, or periodic (FDAP) income** that is not ECI, such as dividends, interest, rents, and royalties | **30%** of the gross amount, collected through withholding by the U.S. payer (a treaty may reduce the rate) |

The branch profits tax approximates the dividend withholding tax a U.S. subsidiary's foreign parent would pay. Its base is the branch's **dividend equivalent amount**: its effectively connected earnings and profits for the year, after U.S. income tax, reduced by any increase in its **U.S. net equity** (earnings reinvested in U.S. branch assets) or increased by any decrease.

Under most treaties, a foreign corporation's business profits are taxable in the United States only if they are attributable to a **permanent establishment (PE)**. A PE is a fixed place of business through which the enterprise carries on business, such as an office, branch, factory, or workshop. A construction site that lasts longer than a period set by the treaty, or a dependent agent who habitually concludes contracts in the corporation's name, also creates one. Activities that are only preparatory or auxiliary, such as storing goods, displaying them, or purchasing, generally do not.

<MultipleChoice>

Kodiak AG, a foreign corporation resident in a country that has no income tax treaty with the United States, operates a U.S. branch. In 2026, the branch has \$500,000 of taxable income effectively connected with its U.S. trade or business. Its effectively connected E&P for the year, after U.S. income tax, is \$395,000, and its U.S. net equity increases by \$195,000 because it reinvests part of its earnings in new U.S. equipment. Kodiak AG also receives \$100,000 of dividends from a U.S. corporation, unconnected with the branch. What is Kodiak AG's total U.S. tax for 2026?

- \$135,000
  > This leaves out the branch profits tax. The \$200,000 of branch earnings that were not reinvested is taxed at 30%, adding \$60,000.
- \$165,000
  > This leaves out the tax on the dividends. Dividends not connected with the branch are FDAP income, taxed at 30% of the gross amount through withholding.
- [o] \$195,000
  > \$105,000 of regular tax (21% × \$500,000), plus a \$60,000 branch profits tax (30% × \$200,000), plus \$30,000 withheld on the dividends (30% × \$100,000).
- \$253,500
  > This applies the branch profits tax to all \$395,000 of effectively connected E&P. Earnings reinvested in the branch's U.S. net equity are not part of the dividend equivalent amount.

Kodiak AG pays three taxes. Its effectively connected income is taxed on a net basis at 21%: \$105,000. The branch profits tax applies to the dividend equivalent amount, \$395,000 - \$195,000 = \$200,000, at 30% with no treaty to reduce it: \$60,000. The dividends are FDAP income not connected with the branch, so the U.S. payer withholds 30% of the gross \$100,000: \$30,000. The total is \$195,000.

</MultipleChoice>

### A U.S. Corporation With Foreign Operations: Branch or Subsidiary {/* #a-us-corporation-with-foreign-operations-branch-or-subsidiary */}

A U.S. corporation can operate abroad through a **branch** (an unincorporated office of the U.S. company) or a **subsidiary** (a foreign corporation it owns). The choice changes when the income is taxed in the United States.

| Feature | Foreign branch | Foreign subsidiary |
|---|---|---|
| **Legal status** | Part of the U.S. corporation | Separate foreign corporation |
| **U.S. tax on earnings** | Included on the U.S. return as earned | Not taxed as earned, except for Subpart F income and net CFC tested income (below) |
| **Losses** | Reduce U.S. taxable income currently | Stay in the subsidiary |
| **Foreign tax credit** | Direct credit for foreign taxes the branch pays | Deemed-paid credit only for taxes tied to Subpart F and net CFC tested income inclusions |
| **Actual dividends to the U.S. parent** | Not applicable | Foreign-source portion generally eligible for a **100% DRD** (§245A) if the parent owns at least 10% |

> **Example:** Cub Entertainment operates in Country X through a branch that earns \$1,000,000 and pays \$150,000 of Country X tax. Cub includes the \$1,000,000 on its U.S. return and claims a foreign tax credit for the \$150,000, subject to the limitation below. If Cub had used a subsidiary instead, the \$1,000,000 would not appear on Cub's return as earned. Cub would include only its share of any Subpart F income and net CFC tested income, and a later dividend would generally qualify for the 100% DRD.

The §245A deduction has conditions. The recipient must be a domestic C corporation that owns at least 10% of the foreign corporation's vote or value, whether or not the foreign corporation is a CFC, and it must hold the stock for **more than 365 days** during the 731-day period that begins 365 days before the ex-dividend date. The deduction covers only the foreign-source portion of the dividend. A foreign-source dividend from a foreign corporation that fails these tests gets no DRD at all: the 50% and 65% DRDs apply to dividends from domestic corporations, not to a foreign corporation's foreign earnings.

<MultipleChoice>

In 2026, Bear Co., a domestic C corporation, receives three dividends, each paid entirely out of the payer's earnings from operations outside the United States. Polar SA, a foreign corporation (not a CFC) in which Bear Co. has owned 40% of the stock for six years, pays it \$300,000. Grizzly AG, a foreign corporation, pays it \$50,000 on stock representing 30% of Grizzly AG that Bear Co. bought two months before the dividend and sold one month after it. Panda Ltd., a foreign corporation in which Bear Co. has owned 5% of the stock for many years, pays it \$20,000. What is Bear Co.'s dividends-received deduction for these dividends?

- [o] \$300,000
  > Only the Polar SA dividend qualifies for the 100% §245A deduction. Bear Co. held the Grizzly AG stock for only three months, and its 5% stake in Panda Ltd. is below 10%.
- \$310,000
  > This gives the Panda Ltd. dividend the 50% DRD for a less-than-20%-owned payer. That DRD applies to dividends from domestic corporations, not to a foreign corporation's foreign earnings.
- \$320,000
  > This allows §245A on the Panda Ltd. dividend. The deduction requires the domestic corporation to own at least 10% of the foreign corporation.
- \$350,000
  > This allows §245A on the Grizzly AG dividend. Bear Co. must hold the stock more than 365 days in the 731-day period around the ex-dividend date, and it held it about three months.

Section 245A allows a 100% DRD for the foreign-source portion of a dividend that a domestic C corporation receives from a foreign corporation it owns at least 10% of, if it meets the holding period. The Polar SA dividend qualifies; a CFC is not required. The Grizzly AG stock was held about three months in all, far short of 365 days, and the Panda Ltd. stake is only 5%, so those dividends are fully taxable. Bear Co.'s DRD is \$300,000.

</MultipleChoice>

<MultipleChoice>

In 2026, Bear Co., a U.S. corporation, has \$800,000 of taxable income from its U.S. operations. It also begins operating in Country Y, where the new operation has a \$200,000 loss for the year and pays no foreign tax. Bear Co. has no other foreign operations. What is Bear Co.'s 2026 U.S. taxable income if the Country Y operation is a branch, and if it is instead a foreign subsidiary that Bear Co. wholly owns, respectively?

- \$600,000; \$600,000
  > This lets the subsidiary's loss reduce Bear Co.'s income too. A foreign subsidiary is a separate corporation, and its loss stays in the subsidiary.
- [o] \$600,000; \$800,000
  > A branch is part of Bear Co., so its loss reduces U.S. taxable income currently. A foreign subsidiary's loss stays in the subsidiary.
- \$800,000; \$600,000
  > This reverses the two rules. The branch's loss flows into Bear Co.'s return as it is incurred, and the subsidiary's does not.
- \$800,000; \$800,000
  > This keeps the branch's loss off Bear Co.'s return as well. A foreign branch is an unincorporated part of the U.S. corporation, so its results are included as they arise.

A foreign branch is an unincorporated office of Bear Co., so its income and losses go on Bear Co.'s return as they arise: \$800,000 - \$200,000 = \$600,000. A foreign subsidiary is a separate foreign corporation. Its earnings are not taxed to Bear Co. as earned (apart from Subpart F income and NCTI), and its losses stay in the subsidiary, so Bear Co.'s taxable income stays at \$800,000. That is one reason a new foreign operation expected to lose money is often started as a branch.

</MultipleChoice>

### Controlled Foreign Corporations {/* #controlled-foreign-corporations */}

A **controlled foreign corporation (CFC)** is a foreign corporation in which **U.S. shareholders** together own more than **50%** of the vote or value. A U.S. shareholder is a U.S. person owning at least **10%** of the vote or value. Two regimes make a U.S. shareholder include a CFC's income currently, whether or not the CFC pays a dividend:

- **Subpart F income** is mainly passive and easily moved income, such as dividends, interest, rents, and royalties, plus certain sales and services income from related-party deals.
- **Net CFC tested income (NCTI)** picks up most of the CFC's remaining income. OBBBA renamed this inclusion (formerly global intangible low-taxed income, or GILTI) for tax years beginning after December 31, 2025, and repealed the old exclusion for a deemed 10% return on the CFC's tangible assets. A domestic C corporation deducts **40%** of its NCTI inclusion under §250, and it may credit **90%** of the foreign taxes tied to the inclusion.

> **Example:** Bear Co. owns 100% of Bear GmbH, a CFC that earns \$1,000,000 of tested income and, to keep things simple, pays no foreign tax. Bear Co. includes \$1,000,000 of NCTI, deducts 40% (\$400,000), and pays 21% × \$600,000 = **\$126,000**, an effective rate of 12.6%. When Bear GmbH later distributes those earnings, they are previously taxed and are not taxed again. If Bear GmbH had paid foreign tax, Bear Co. would also include the tax as a §78 gross-up and claim a credit for 90% of it.

OBBBA also renamed the related deduction for export income. A domestic C corporation that sells property or services to foreign customers deducts 33.34% of its **foreign-derived deduction eligible income (FDDEI)**, formerly called foreign-derived intangible income (FDII), for an effective rate of about 14%.

<MultipleChoice>

Each of the foreign corporations below has one class of stock. The shareholders named are U.S. persons who are not related to one another, and the rest of each corporation's stock is owned by foreign persons. Which of these corporations is a controlled foreign corporation?

- [o] Bear Co. owns 30%, and a U.S. citizen owns 25%
  > Both owners are U.S. shareholders because each owns at least 10%, and together they own 55%, more than half.
- Bear Co. owns 50%, and foreign persons own the rest
  > A CFC needs U.S. shareholders owning more than 50%. Exactly half is not enough.
- Bear Co. owns 44%, and two U.S. citizens own 8% each
  > The citizens each own less than 10%, so they are not U.S. shareholders and do not count. Only Bear Co.'s 44% counts.
- Six U.S. citizens own 9% each
  > U.S. persons own 54%, but none owns 10%, so none is a U.S. shareholder, and the corporation has no U.S. shareholders to count.

A foreign corporation is a CFC when U.S. shareholders together own more than 50% of its vote or value, and only a U.S. person owning at least 10% is a U.S. shareholder. Count only the 10% owners, then test whether their total exceeds 50%. Bear Co.'s 30% and the citizen's 25% make 55%. In the other three, the qualifying owners hold 50%, 44%, and 0%.

</MultipleChoice>

<MultipleChoice>

Bear Co., a domestic C corporation, owns 60% of the only class of stock of Bear GmbH, a CFC; foreign persons own the rest. In 2026, Bear GmbH earns \$200,000 of interest income that is Subpart F income and \$800,000 of tested income. It pays no foreign income tax and distributes nothing. By what amount do Bear GmbH's earnings increase Bear Co.'s 2026 taxable income?

- \$360,000
  > This applies the 40% §250 deduction to the Subpart F income too. The deduction is for NCTI; Subpart F income is included in full.
- [o] \$408,000
  > Bear Co. includes its 60% share of the Subpart F income, \$120,000, in full, plus its \$480,000 share of tested income less the 40% deduction, \$288,000.
- \$600,000
  > This leaves out the §250 deduction. A domestic C corporation deducts 40% of its NCTI inclusion.
- \$680,000
  > This includes all of Bear GmbH's income instead of Bear Co.'s 60% share. A U.S. shareholder includes only its pro rata share of the CFC's Subpart F income and tested income.

Bear GmbH is a CFC because Bear Co., a U.S. shareholder, owns more than 50%. Bear Co. includes its share of the CFC's Subpart F income and NCTI currently, even though nothing is distributed. Subpart F income: 60% × \$200,000 = \$120,000, with no deduction. NCTI: 60% × \$800,000 = \$480,000, less the 40% §250 deduction of \$192,000, or \$288,000. Taxable income increases by \$120,000 + \$288,000 = \$408,000, and the U.S. tax on it is 21% × \$408,000 = \$85,680. When Bear GmbH later distributes these earnings, they are previously taxed and are not taxed again.

</MultipleChoice>

### The Foreign Tax Credit Limitation {/* #the-foreign-tax-credit-limitation */}

A U.S. corporation can credit foreign income taxes against its U.S. tax, but only up to the U.S. tax on its foreign-source income. Otherwise high foreign taxes would reduce U.S. tax on U.S. income.

$$\text{FTC limitation} = \text{U.S. tax before credit} \times \frac{\text{Foreign-source taxable income}}{\text{Worldwide taxable income}}$$

The limitation is computed separately for each category (basket) of income, such as passive income, general income, and NCTI. Excess credits carry back 1 year and forward 10 years, except that NCTI-basket credits cannot be carried at all. To find foreign-source taxable income, subtract from foreign-source gross income the expenses directly related to it plus a share of the expenses that relate to all income.

> **Example:** Bear Co. has \$3,000,000 of U.S.-source gross income and \$1,000,000 of foreign-source gross income. Expenses directly related to each are \$2,000,000 and \$400,000. Shared overhead of \$600,000 is apportioned by gross income: 25%, or \$150,000, to foreign sources.
>
> - Foreign-source taxable income: \$1,000,000 - \$400,000 - \$150,000 = **\$450,000**
> - U.S.-source taxable income: \$3,000,000 - \$2,000,000 - \$450,000 = **\$550,000**
> - U.S. tax before credit: 21% × \$1,000,000 = \$210,000
> - FTC limitation: \$210,000 × \$450,000 / \$1,000,000 = **\$94,500**
>
> Bear Co. paid \$120,000 of foreign tax, so it credits \$94,500 and carries the other \$25,500 back 1 year or forward 10. Its net U.S. tax of \$115,500 equals 21% of its U.S.-source income, which is the limitation working as intended.

<MultipleChoice>

Bear Co. has \$2,000,000 of worldwide taxable income and \$420,000 of U.S. tax before credits. Its foreign-source taxable income is \$600,000 in the general category, on which it paid \$180,000 of foreign income tax, and \$100,000 in the passive category, on which it paid \$10,000. Bear Co. has no foreign tax credit carryovers. What is Bear Co.'s foreign tax credit for the year?

- \$126,000
  > This is the general category credit alone. The \$10,000 of passive category tax is under that category's own \$21,000 limitation, so it is credited too.
- [o] \$136,000
  > The general category credit is limited to \$420,000 × \$600,000 / \$2,000,000 = \$126,000, and the passive category's \$10,000 is under its \$21,000 limitation.
- \$147,000
  > This uses one limitation for all foreign income, \$420,000 × \$700,000 / \$2,000,000. The limitation is computed separately for each category, so the passive category's unused room cannot absorb general category tax.
- \$190,000
  > This credits all of the foreign tax. The credit in each category cannot exceed the U.S. tax on that category's foreign-source income.

Compute the limitation separately for each category. General: \$420,000 × \$600,000 / \$2,000,000 = \$126,000, less than the \$180,000 paid, so \$126,000 is credited and \$54,000 carries back 1 year and forward 10. Passive: \$420,000 × \$100,000 / \$2,000,000 = \$21,000, more than the \$10,000 paid, so all \$10,000 is credited. The credit is \$136,000. Because the categories are kept apart, the low-taxed passive income cannot shelter the high-taxed general income.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc., a U.S. corporation, has the following results for 2026, all in the general category:

| Item | U.S. source | Foreign source |
|---|---:|---:|
| Gross income | \$2,400,000 | \$600,000 |
| Expenses directly related to that income | 1,400,000 | 200,000 |

Grizzly also has \$400,000 of overhead that relates to all of its income, which it apportions by gross income. Its U.S. tax before credits is 21% of its worldwide taxable income, and it paid \$90,000 of foreign income tax. Grizzly has no foreign tax credit carryovers. What is Grizzly's foreign tax credit for 2026?

- \$42,000
  > This uses foreign-source gross income in the fraction, \$600,000 / \$3,000,000. The limitation uses foreign-source taxable income, after direct and apportioned expenses.
- [o] \$67,200
  > Foreign-source taxable income is \$600,000 - \$200,000 - \$80,000 of overhead = \$320,000, so the limitation is \$210,000 × \$320,000 / \$1,000,000.
- \$84,000
  > This subtracts only the directly related expenses from foreign-source income. A share of the overhead, \$80,000, must also be apportioned to foreign sources.
- \$90,000
  > This credits all of the foreign tax paid. The credit cannot exceed the U.S. tax on foreign-source income.

Worldwide taxable income is \$3,000,000 - \$1,600,000 - \$400,000 = \$1,000,000, so U.S. tax before credits is \$210,000. Foreign sources produce 20% of gross income (\$600,000 / \$3,000,000), so they take \$80,000 of the overhead, and foreign-source taxable income is \$600,000 - \$200,000 - \$80,000 = \$320,000. The limitation is \$210,000 × \$320,000 / \$1,000,000 = \$67,200. Grizzly credits \$67,200 and carries the other \$22,800 back 1 year or forward 10.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| NOL computation | Full DRD allowed; no charitable deduction; no capital loss |
| NOL carryover (post-2017) | No carryback (except farming); indefinite carryforward; deduction limited to 80% of taxable income |
| §382 | After a more-than-50-point ownership change, annual use of pre-change NOLs is limited to stock value × long-term tax-exempt rate |
| Capital losses | Offset capital gains only; 3-year carryback and 5-year carryforward, always as short-term |
| §351 contributions | No gain or loss with 80% control; gain to the extent of boot; liabilities over basis are gain (§357(c)) |
| Nonliquidating distributions | Dividend to the extent of E&P, then return of basis, then capital gain; positive current E&P is a dividend source even with an accumulated deficit; corporation recognizes gain (not loss) on property; shareholder takes FMV basis |
| Current E&P | Taxable income plus excluded income and the DRD, plus tax depreciation over ADS, minus federal income tax and other nondeductible outlays |
| Liquidations | Corporation recognizes gain and loss (with related-party loss limits); shareholder has capital gain or loss; §332 makes an 80% subsidiary's liquidation tax-free |
| Shareholder loans | Below-market loans impute interest (§7872); loans without real debt features may be treated as equity |
| Consolidated returns | 80% vote and value; defer intercompany gains, exclude intercompany dividends (see [Consolidated Returns](./consolidated-returns.md)) |
| Sourcing | Services where performed; interest by payer's residence; dividends by payer's country; produced inventory where produced |
| Foreign corporations | ECI taxed at 21% plus branch profits tax; FDAP withheld at 30% unless a treaty reduces it |
| CFCs | U.S. shareholders include Subpart F income and NCTI (formerly GILTI) currently; 40% §250 deduction and 90% deemed-paid credit for NCTI |
| Foreign tax credit | Limited to U.S. tax × foreign-source income / worldwide income, by basket; 1-year back, 10-year forward |
