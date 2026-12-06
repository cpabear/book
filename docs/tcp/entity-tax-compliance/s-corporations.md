---
uid: tcp-s-corporations
---

# S Corporations

An S corporation is a corporation that has elected under Subchapter S to be taxed much like a partnership. It files Form 1120-S, generally pays no income tax itself, and passes its income, losses, deductions, and credits through to its shareholders on Schedule K-1. Because the shareholders pay the tax, each one's **basis** decides how much loss can be deducted and whether a distribution is taxable. TCP tests that basis in detail: stock basis and debt basis, the effect of property contributions and distributions, liquidations, and the split of a year's income when a shareholder sells. This chapter follows that order. [Review Exercise: Basis Schedules](./reviewing-basis-schedules.md) then applies these rules to a shareholder's stock and debt basis schedule with errors planted in it.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) made no substantive changes to the S corporation rules on eligibility, basis, distributions, or built-in gains.

---

## Eligibility in Brief {/* #eligibility-in-brief */}

REG covers the requirements in depth; TCP assumes you know them. A corporation can elect and keep S status only if it is a **domestic** corporation with no more than **100 shareholders** (family members can count as one), only **eligible shareholders** (individuals who are U.S. citizens or residents, estates, certain trusts, and certain tax-exempt organizations, but not partnerships, corporations, or nonresident aliens), and **one class of stock** (differences in voting rights alone are allowed). An S corporation generally must use a calendar year unless it has a business purpose for a fiscal year or makes a §444 election.

<MultipleChoice>

Polar Inc. has been an S corporation since it was formed, and its 60 shareholders are all individuals who are U.S. citizens. Which of the following events during 2026 terminates its S election?

- [o] A shareholder transfers his shares to a partnership
  > A partnership is not an eligible shareholder, so the transfer ends the election on the day it occurs.
- A shareholder dies, and her estate holds her shares
  > An estate is an eligible shareholder, so the election continues while the estate holds the stock.
- Polar issues nonvoting common stock to key employees
  > Shares that differ only in voting rights are still one class of stock, so the election continues.
- Polar issues shares that bring it to 100 shareholders
  > An S corporation may have up to 100 shareholders, so reaching 100 does not end the election.

An S election terminates when the corporation stops meeting the eligibility rules: more than 100 shareholders, an ineligible shareholder, or a second class of stock. Estates are eligible shareholders, and differences in voting rights alone do not create a second class of stock. A partnership is never an eligible shareholder, so the election ends on the date of the transfer. Polar's year then splits into an S short year that ends the day before the transfer and a C short year that begins on that day.

</MultipleChoice>

---

## Stock Basis {/* #stock-basis */}

### Adjustments and Their Order {/* #adjustments-and-their-order */}

A shareholder starts with the stock's cost (or the basis carried over from a §351 contribution) and then adjusts it every year for the shareholder's pro rata share of the corporation's items. The order matters, because basis cannot go below zero:

| Step | Adjustment | Effect |
|---|---|---|
| 1 | Contributions, plus all income items (ordinary income, separately stated income and gains, and tax-exempt income) | Increase |
| 2 | Distributions that are not dividends | Decrease |
| 3 | Nondeductible expenses that are not capital expenditures (for example, the disallowed half of business meals, penalties, and expenses related to tax-exempt income) | Decrease |
| 4 | Losses and deductions (ordinary loss and separately stated loss and deduction items) | Decrease |

Putting income before distributions lets current-year income be distributed tax-free. Putting losses last means a distribution is tested before the year's losses use up basis. Losses that exceed basis are suspended and carry forward indefinitely, but they are personal to the shareholder and do not pass to a buyer of the stock.

One deduction has its own measure. When the corporation gives property to charity, each shareholder's stock basis falls by his or her share of the corporation's **adjusted basis** in the property, not its FMV (§1367(a)(2)), even though the charitable deduction that passes through generally reflects the FMV. The appreciation is deducted without ever reducing basis.

> **Example:** Alex owns 100% of Polar Inc., an S corporation. Alex's stock basis at the start of the year is \$75,000. During the year, Polar has \$40,000 of ordinary income, \$2,000 of tax-exempt interest, and a \$5,000 charitable contribution, and it distributes \$30,000 to Alex.
>
> | Adjustment | Amount |
> |---|---|
> | Beginning stock basis | \$75,000 |
> | Plus: ordinary income and tax-exempt interest | \$42,000 |
> | Less: distribution | (\$30,000) |
> | Less: charitable contribution (a separately stated deduction) | (\$5,000) |
> | **Ending stock basis** | **\$82,000** |

<MultipleChoice>

Jordan owns all of the stock of Bear Co., an S corporation with no accumulated E&P, and his stock basis at the start of 2026 is \$40,000. For 2026, Bear Co. reports \$30,000 of ordinary business income and \$2,000 of tax-exempt interest, pays a \$1,000 penalty that is not deductible, and distributes \$25,000 of cash to Jordan. It also gives land to a public charity; the land's FMV is \$15,000, and Bear Co.'s adjusted basis in it is \$6,000. What is Jordan's stock basis at December 31, 2026?

- \$31,000
  > This reduces basis by the land's \$15,000 FMV. For a contribution of property, stock basis falls only by the corporation's \$6,000 basis in it.
- [o] \$40,000
  > Income items raise basis to \$72,000, and the distribution, the penalty, and the land's \$6,000 basis reduce it to \$40,000.
- \$41,000
  > This leaves out the \$1,000 penalty. A nondeductible expense still reduces stock basis, after distributions and before losses and deductions.
- \$46,000
  > This leaves out the charitable contribution. A separately stated deduction reduces stock basis even though Jordan claims it on his own return.

The year's income items come first: \$40,000 + \$30,000 + \$2,000 = \$72,000. The \$25,000 distribution is tax-free and reduces basis to \$47,000, the nondeductible penalty to \$46,000, and the charitable contribution to \$40,000. The contribution reduces basis by Bear Co.'s \$6,000 basis in the land, not its \$15,000 FMV (§1367(a)(2)), so the \$9,000 of appreciation that the charitable deduction generally reflects never reduces Jordan's basis.

</MultipleChoice>

<MultipleChoice>

Sam owns all of the stock of Panda Industries, an S corporation that has never been a C corporation, and he works full time in its business. His stock basis at the start of 2026 is \$20,000, and he has made no loans to Panda. For 2026, Panda reports a \$30,000 ordinary business loss and \$4,000 of tax-exempt interest, and in June it distributes \$15,000 of cash to Sam. What amount of the ordinary loss can Sam deduct for 2026 under the basis limitation?

- [o] \$9,000
  > The tax-exempt interest raises Sam's basis to \$24,000, the distribution comes out next and leaves \$9,000, and the loss is limited to that.
- \$20,000
  > This uses Sam's beginning basis without the year's adjustments. Tax-exempt income increases basis, and the distribution reduces it, before any loss is deducted.
- \$24,000
  > This deducts the loss before the distribution. Distributions reduce basis before losses, so the loss gets only the basis left after the \$15,000 comes out.
- \$30,000
  > This deducts the whole loss. A loss is limited to stock basis plus debt basis, and Sam has no debt basis.

Stock basis is adjusted in a fixed order: increases first, then distributions, then nondeductible expenses, then losses. The \$4,000 of tax-exempt interest raises Sam's basis from \$20,000 to \$24,000. The \$15,000 distribution is tax-free and reduces basis to \$9,000. The loss comes last, so Sam deducts \$9,000, his basis falls to zero, and the other \$21,000 is suspended until he has basis again. Had the loss come first, it would have used all \$24,000 of basis, and the whole \$15,000 distribution would have been capital gain.

</MultipleChoice>

### Contributions of Noncash Property {/* #contributions-of-noncash-property */}

A shareholder who contributes property to an S corporation follows the same **§351** rules as for a C corporation. If the contributing shareholders have at least 80% control immediately afterward, no gain or loss is recognized, except to the extent of boot.

| Item | §351 applies | §351 does not apply |
|---|---|---|
| **Shareholder's gain or loss** | None, except gain to the extent of boot or liabilities in excess of basis (§357(c)) | Full gain or loss recognized |
| **Shareholder's stock basis** | Basis of property - boot - liabilities assumed by the corporation + gain recognized | FMV of the stock received |
| **Corporation's basis in the property** | Shareholder's basis + gain recognized | FMV |

The corporation's assumption of a liability on the property is treated as money received for basis purposes, so it **reduces** stock basis.

> **Example:** Jordan contributes equipment (FMV \$80,000, adjusted basis \$50,000, subject to a \$20,000 liability that the corporation assumes) to Bear Co., an S corporation he controls. Jordan recognizes no gain because the liability does not exceed his basis. His added stock basis is \$50,000 - \$20,000 = **\$30,000**, and Bear Co.'s basis in the equipment is **\$50,000**. If the liability had been \$65,000, Jordan would recognize \$15,000 of gain (\$65,000 - \$50,000) and add zero to his stock basis (\$50,000 - \$65,000 + \$15,000), and Bear Co.'s basis in the equipment would be \$50,000 + \$15,000 = **\$65,000**.

<MultipleChoice>

Pat contributes land she has held as an investment (adjusted basis \$30,000, FMV \$100,000) to Kodiak Corp., an S corporation, in exchange for newly issued shares that give her 25% of Kodiak's outstanding stock. No other shareholder transfers property to Kodiak as part of the same plan. What amount of gain does Pat recognize, and what is her basis in the new shares, respectively?

- \$0; \$30,000
  > This applies §351, which requires the transferors to control at least 80% of the corporation immediately afterward. Pat, the only transferor, ends up with 25%.
- \$0; \$100,000
  > This gives Pat an FMV basis without taxing her gain. The shares take an FMV basis only because the exchange is taxable.
- \$70,000; \$30,000
  > This taxes the gain but keeps a carryover basis. In a taxable exchange, the shares Pat receives take a basis equal to their FMV.
- [o] \$70,000; \$100,000
  > Without 80% control, §351 does not apply, so Pat recognizes her \$70,000 gain and takes the shares at their \$100,000 FMV.

Section 351 applies only if the transferors of property control at least 80% of the corporation immediately after the exchange. Pat is the only transferor and owns 25%, so the exchange is taxable: she recognizes a \$70,000 long-term capital gain (\$100,000 - \$30,000), her shares take a \$100,000 basis, and Kodiak's basis in the land is also \$100,000. The S election does not change this, because contributions to an S corporation follow the same §351 rules as contributions to a C corporation.

</MultipleChoice>

<MultipleChoice>

Jordan owns all of the stock of Bear Co., an S corporation, and his stock basis is \$40,000. He contributes a warehouse he has owned for 10 years (adjusted basis \$90,000, FMV \$200,000) to Bear Co. in exchange for 100 more shares, and Bear Co. assumes the \$120,000 mortgage on the warehouse. What gain does Jordan recognize, and by what amount does the contribution increase his stock basis, respectively?

- \$0; \$0
  > This treats the contribution as wholly tax-free under §351 and simply stops the added basis at zero. When the liabilities assumed exceed the property's basis, §357(c) taxes the excess.
- \$0; \$90,000
  > This ignores the mortgage. Bear Co.'s assumption of it is treated as money received, which reduces the basis Jordan adds and is gain to the extent it exceeds his basis in the warehouse.
- [o] \$30,000; \$0
  > The \$120,000 liability exceeds Jordan's \$90,000 basis by \$30,000, which is gain, and \$90,000 - \$120,000 + \$30,000 adds nothing to his stock basis.
- \$30,000; \$120,000
  > This adds the gain to the warehouse's basis but does not subtract the liability Bear Co. assumed, which reduces stock basis like money received.

Jordan controls Bear Co., so §351 applies, but under §357(c) he recognizes gain to the extent the liability assumed exceeds his basis in the property: \$120,000 - \$90,000 = \$30,000. The basis he adds to his stock is the warehouse's basis, less the liability assumed, plus the gain recognized: \$90,000 - \$120,000 + \$30,000 = \$0, so his stock basis stays at \$40,000. Bear Co.'s basis in the warehouse is \$90,000 + \$30,000 = \$120,000. The warehouse's FMV enters neither computation.

</MultipleChoice>

---

## Debt Basis {/* #debt-basis */}

Here S corporations differ sharply from partnerships. A partner's basis includes a share of the partnership's debts. An S corporation shareholder gets **no** basis from the corporation's debts, even debts the shareholder guarantees. The only debt that counts is **debt basis** from loans the shareholder makes **directly** to the corporation.

| Source of debt | Effect on the shareholder's basis |
|---|---|
| **Corporation borrows from a bank** | None, even if the shareholder guarantees the loan |
| **Shareholder lends directly to the corporation** | Creates debt basis equal to the loan |
| **Shareholder pays on a guarantee** | Creates debt basis only when, and to the extent, the shareholder actually pays |

### Using Debt Basis to Deduct Losses {/* #using-debt-basis-to-deduct-losses */}

Losses reduce stock basis first. Once stock basis reaches zero, further losses reduce debt basis. Losses beyond both are suspended until basis is restored. (Deductible losses must then also clear the at-risk and passive activity limits.)

<MultipleChoice>

Kim owns all of the stock of Cub Inc., an S corporation. At the start of 2026, her stock basis is \$15,000, and she holds a \$10,000 note for a loan she made directly to Cub in 2025. Kim has also personally guaranteed a \$60,000 bank loan to Cub. During 2026 Cub misses payments, and Kim pays the bank \$25,000 under her guarantee. Cub reports a \$70,000 ordinary business loss for 2026 and no other items. What amount of the loss can Kim deduct for 2026 under the basis limitation?

- \$15,000
  > This limits the loss to stock basis. Once stock basis is zero, losses reduce debt basis from Kim's direct loan and from her payment on the guarantee.
- \$25,000
  > This counts stock basis and the direct loan but not the \$25,000 Kim paid the bank. A payment on a guarantee creates debt basis when it is made.
- [o] \$50,000
  > Kim has \$15,000 of stock basis, \$10,000 of debt basis from her loan, and \$25,000 of debt basis from her payment on the guarantee.
- \$70,000
  > This counts the whole \$60,000 guarantee as debt basis. A guarantee creates debt basis only to the extent Kim actually pays.

The loss reduces stock basis first and then debt basis. Kim's direct loan gives her \$10,000 of debt basis. Her guarantee gave her none until she paid; her \$25,000 payment makes Cub indebted to her for that amount, so it adds \$25,000 of debt basis. She deducts \$15,000 + \$10,000 + \$25,000 = \$50,000 (before the at-risk and passive limits) and carries \$20,000 forward. The \$35,000 of the bank loan she has not paid still adds nothing.

</MultipleChoice>

### Restoring Debt Basis and Repayments {/* #restoring-debt-basis-and-repayments */}

In a later year, net income restores **debt basis first**, up to its original amount, before increasing stock basis. If the loan is repaid during a year, that year's net income restores debt basis effective immediately before the repayment. If the corporation repays the loan in full while debt basis is still reduced, the shareholder recognizes gain equal to the repayment minus the reduced debt basis. A partial repayment is gain in proportion: each dollar repaid carries the same fraction of gain as the loan as a whole (see REG's [S Corporation](../../reg/taxation-of-entities/s-corporation.md#repayment-of-a-shareholder-loan-with-reduced-basis) chapter). The gain is capital if the loan is evidenced by a note, and ordinary if it is an open account advance: an advance with no separate written instrument, which the regulations treat, together with the shareholder's other such advances and repayments, as a single debt while the total owed at year-end is \$25,000 or less.

> **Example:** Dana's stock basis in Bear Co. is \$10,000, and her debt basis is \$25,000 from a direct loan evidenced by a note. Bear Co. allocates a \$30,000 loss to her. The first \$10,000 reduces stock basis to zero, and the next \$20,000 reduces debt basis to \$5,000. If Bear Co. repays the full \$25,000 next year and has no net income that year to restore her debt basis, Dana recognizes a **\$20,000 capital gain** (\$25,000 - \$5,000).

:::warning

A guarantee is not an economic outlay. Candidates often add a guaranteed bank loan to an S shareholder's basis because they are thinking of partnership rules. For an S corporation, only a direct loan from the shareholder, or an actual payment on the guarantee, creates debt basis.

:::

<MultipleChoice>

In 2024, Dana advanced \$20,000 to Bear Co., her wholly owned S corporation, without a note or any other written instrument; it is her only loan to Bear Co. Losses in 2025 reduced her stock basis to zero and her debt basis to \$8,000. In 2026, Bear Co. has no income, loss, or distributions, and it repays \$10,000 of the advance. What income does Dana report on the repayment?

- \$2,000 of ordinary income
  > This subtracts all \$8,000 of debt basis from the \$10,000 repayment. A partial repayment recovers basis in proportion: \$8,000 / \$20,000, or 40%, of each dollar repaid.
- [o] \$6,000 of ordinary income
  > Debt basis is 40% of the balance, so 40% of the repayment is tax-free and \$6,000 is income, ordinary because the advance has no written instrument.
- \$6,000 of capital gain
  > This gets the amount right but not the character. Gain on repaying an open account advance is ordinary; only a loan evidenced by a note gives capital gain.
- \$10,000 of ordinary income
  > This treats the whole repayment as income. Dana still has \$8,000 of debt basis, and a proportionate part of it comes back tax-free.

Debt basis is \$8,000 on a \$20,000 balance, so each dollar repaid carries 40 cents of basis and 60 cents of income: \$10,000 × 60% = \$6,000. An advance with no written instrument is open account debt, and its repayment is not a sale or exchange, so the income is ordinary. Had Dana taken a note, the same \$6,000 would be capital gain. Her debt basis in the remaining \$10,000 balance is \$4,000.

</MultipleChoice>

<MultipleChoice>

Dana owns all of the stock of Bear Co., an S corporation. In 2024 she lent Bear Co. \$25,000, evidenced by a note that pays 6% interest. Losses in 2025 reduced her stock basis to zero and her debt basis to \$5,000. For 2026, Bear Co. has \$12,000 of ordinary business income and no other items or distributions, and in December it repays the \$25,000 of principal in full. What gain does Dana recognize on the repayment of the principal?

- \$0
  > This treats the repayment of principal as tax-free. Dana's debt basis is less than the \$25,000 repaid even after the year's income restores it, and the difference is gain.
- [o] \$8,000
  > The \$12,000 of income restores debt basis to \$17,000 immediately before the repayment, so \$25,000 - \$17,000 is gain.
- \$13,000
  > This restores debt basis by the year's income but starts from zero, leaving out the \$5,000 of debt basis Dana still had.
- \$20,000
  > This adds the year's income to stock basis, or restores debt basis only after the repayment. Net income restores debt basis first, effective immediately before the repayment.

In a year when the loan is repaid, the year's net income restores debt basis first, effective immediately before the repayment. Bear Co.'s \$12,000 of income raises Dana's debt basis from \$5,000 to \$17,000, still below the note's \$25,000 face, so none of it goes to stock basis. The \$25,000 repayment then produces \$25,000 - \$17,000 = \$8,000 of gain, capital gain because the loan is evidenced by a note. Her stock basis stays at zero, and the interest on the note is ordinary income reported separately.

</MultipleChoice>

---

## Distributions {/* #distributions */}

### Cash Distributions {/* #cash-distributions */}

For most S corporations, distributions are simple: they are tax-free to the extent of stock basis, and any excess is capital gain. The complication arises only when the corporation was once a C corporation and still has **accumulated earnings and profits (AE&P)** from those years. Then distributions come out in this order:

| Order | Source | Treatment |
|---|---|---|
| 1 | **Accumulated adjustments account (AAA)**, which tracks income taxed to shareholders during the S years | Tax-free to the extent of stock basis; any excess is capital gain |
| 2 | **AE&P** from C corporation years | **Taxable dividend** |
| 3 | Remaining stock basis | Tax-free return of capital |
| 4 | Any excess | Capital gain |

The order makes sense once you see what each layer represents. AAA is income the shareholders were already taxed on, so it comes out first and tax-free. AE&P was never taxed to the shareholders, so it is a dividend. The corporation can elect to reverse the first two layers; that planning choice is covered in [Tax Planning for S Corporations](../entity-tax-planning/tax-planning-for-s-corporations.md).

Two details decide the numbers. AAA, like stock basis, is increased by the year's income before the year's distributions are applied, so current-year income can come out tax-free. And the part of a distribution that is a dividend out of AE&P does **not** reduce stock basis, because the shareholder is taxed on it.

> **Example:** Bear Co. was a C corporation before its S election and still has \$20,000 of AE&P. At the start of the year, its AAA is \$5,000 and Jordan, its only shareholder, has a stock basis of \$15,000. Bear Co. earns \$25,000 of ordinary income and distributes \$65,000 to Jordan. The income raises AAA to \$30,000 and stock basis to \$40,000. The first \$30,000 comes from AAA, tax-free, and reduces basis to \$10,000. The next \$20,000 is a dividend from AE&P and leaves basis alone. The last \$15,000 returns the remaining \$10,000 of basis tax-free, and the other **\$5,000 is capital gain**.

<MultipleChoice>

Grizzly Inc. was a C corporation for several years before it elected S status, and it still has \$30,000 of accumulated E&P from those years. At the start of 2026, its AAA is \$10,000 and its sole shareholder, Sam, has a stock basis of \$25,000. For 2026, Grizzly reports \$40,000 of ordinary business income and no other items, and in December it distributes \$105,000 of cash to Sam. Grizzly makes no election to change the order of distributions. What amounts should Sam report as dividend income and as capital gain from the distribution, respectively?

- \$0; \$40,000
  > This treats Grizzly as if it had no AE&P, so the distribution is tax-free up to the \$65,000 basis and the rest is capital gain. Because Grizzly still has AE&P from its C years, the part of the distribution beyond AAA is a dividend first.
- [o] \$30,000; \$10,000
  > The first \$50,000 comes from AAA tax-free and leaves \$15,000 of basis, the next \$30,000 is a dividend from AE&P, and the last \$25,000 is a \$15,000 return of basis and \$10,000 of capital gain.
- \$30,000; \$25,000
  > This reduces stock basis by the \$30,000 dividend as well, leaving no basis for the last \$25,000. The dividend part of a distribution is taxed to Sam, so it does not reduce his stock basis.
- \$30,000; \$50,000
  > This applies the distribution before the year's income, using the beginning AAA of \$10,000 and beginning basis of \$25,000. Income increases both AAA and stock basis before distributions are applied.

The year's \$40,000 of income comes first: it raises AAA to \$50,000 and Sam's stock basis to \$65,000. The \$105,000 distribution then comes out in layers. The first \$50,000 is from AAA and is tax-free, reducing basis to \$15,000. The next \$30,000 exhausts AE&P and is a dividend, which does not reduce basis. The remaining \$25,000 is a return of the last \$15,000 of basis, and the \$10,000 excess is capital gain. Sam reports a \$30,000 dividend and a \$10,000 capital gain, and his stock basis ends at zero.

</MultipleChoice>

### Distributions of Noncash Property {/* #distributions-of-noncash-property */}

An S corporation that distributes appreciated property recognizes **gain** as if it sold the property at FMV, just as a C corporation would. The difference is that the gain passes through to the shareholders and increases their stock basis before the distribution reduces it. Loss on depreciated property is **not** recognized. The shareholder's basis in the property is its **FMV**.

> **Example:** Bear Co., an S corporation owned entirely by Jordan, distributes equipment (FMV \$45,000, adjusted basis \$20,000). Jordan's stock basis before the distribution is \$30,000. Bear Co. recognizes a \$25,000 gain (ordinary §1245 recapture, because the drop in basis came from depreciation), which passes through and raises Jordan's basis to \$55,000. The \$45,000 distribution then reduces it to **\$10,000**. Jordan's basis in the equipment is **\$45,000**.

<MultipleChoice>

Polar Inc., an S corporation that has never been a C corporation, is owned entirely by Alex. Polar distributes to Alex land it has held as an investment for six years (FMV \$70,000, adjusted basis \$40,000). Polar has no other items for the year, and Alex's stock basis before the distribution is \$60,000. What are Alex's basis in the land and his stock basis immediately after the distribution, respectively?

- \$40,000; \$20,000
  > This treats the distribution like one from a partnership: no gain to Polar and a carryover basis for Alex. An S corporation recognizes gain on distributing appreciated property, and the shareholder takes the property at FMV.
- \$40,000; \$50,000
  > This passes through Polar's gain but then measures the distribution, and Alex's basis in the land, at Polar's \$40,000 basis. An S corporation's property distribution reduces stock basis by the property's FMV, and the shareholder's basis in the property is FMV.
- \$70,000; \$0
  > This skips the pass-through of Polar's \$30,000 gain, so the \$70,000 distribution exceeds the \$60,000 basis by \$10,000. The gain increases Alex's stock basis before the distribution reduces it.
- [o] \$70,000; \$20,000
  > Polar's \$30,000 gain raises Alex's stock basis to \$90,000, and the distribution at FMV reduces it to \$20,000. Alex takes the land at its \$70,000 FMV.

Polar recognizes gain as if it sold the land for its \$70,000 FMV (§311(b)), a \$30,000 long-term capital gain that passes through to Alex and raises his stock basis from \$60,000 to \$90,000. The distribution then reduces basis by the land's FMV, leaving \$20,000, and Alex's basis in the land is its \$70,000 FMV. Alex is taxed once, on the \$30,000 of appreciation.

</MultipleChoice>

<MultipleChoice>

Bear Co., an S corporation that has never been a C corporation, is owned entirely by Jordan, whose stock basis is \$70,000. Bear Co. distributes to Jordan a parcel of land it has held as an investment for three years, which has fallen in value (FMV \$30,000, adjusted basis \$50,000). Bear Co. has no other items for the year. What are Jordan's stock basis immediately after the distribution and his basis in the land, respectively?

- \$20,000; \$30,000
  > This lets Bear Co. recognize the \$20,000 loss, which then passes through and reduces Jordan's stock basis. A corporation does not recognize a loss on distributing property.
- \$20,000; \$50,000
  > This applies the partnership rules: a carryover basis for the land and stock basis reduced by Bear Co.'s basis. An S corporation shareholder takes distributed property at FMV.
- [o] \$40,000; \$30,000
  > Bear Co. recognizes no loss, the distribution reduces Jordan's stock basis by the land's \$30,000 FMV, and he takes the land at FMV.
- \$40,000; \$50,000
  > This keeps Bear Co.'s basis in the land, as if the unrecognized loss were saved in it. A shareholder's basis in distributed property is its FMV, so the loss disappears.

An S corporation recognizes gain, but not loss, when it distributes property. Bear Co.'s \$20,000 decline in value goes unrecognized, so nothing passes through to Jordan. The distribution reduces his stock basis by the land's \$30,000 FMV, from \$70,000 to \$40,000, and he takes the land at its \$30,000 FMV. No one ever deducts the \$20,000 loss; Bear Co. could have kept it by selling the land and distributing the cash.

</MultipleChoice>

### Liquidating Distributions {/* #liquidating-distributions */}

In a complete liquidation, the S corporation recognizes gain and loss on its assets as if it sold them at FMV (§336). That gain or loss passes through and adjusts stock basis first. Then each shareholder treats the distribution as payment for the stock and recognizes **capital gain or loss** equal to the FMV received minus the adjusted stock basis (§331). The shareholder's basis in the property received is FMV. If the corporation converted from C status within the last 5 years, the built-in gains tax may also apply at the entity level (see [Tax Planning for S Corporations](../entity-tax-planning/tax-planning-for-s-corporations.md)).

> **Example:** Polar Inc., an S corporation owned entirely by Alex, liquidates by distributing land (FMV \$300,000, basis \$120,000). Alex's stock basis is \$100,000. Polar's \$180,000 gain passes through and raises Alex's basis to \$280,000. Alex then receives land worth \$300,000 and recognizes a **\$20,000 capital gain**. In total Alex is taxed on \$200,000, which is exactly the land's value minus his original basis. There is one level of tax, not two.

<MultipleChoice>

Bear Co., an S corporation since it was formed, is owned entirely by Jordan, whose stock basis is \$250,000. In 2026 Bear Co. liquidates, distributing to Jordan \$30,000 of cash and land it has held as an investment for eight years (FMV \$200,000, adjusted basis \$120,000). Bear Co. has no liabilities and no other assets or items for the year. What amounts of gain passed through from Bear Co. and of capital loss on his stock should Jordan report, respectively?

- \$0; \$20,000
  > This treats the liquidation as if Bear Co. recognized no gain, as a partnership would not. A liquidating S corporation recognizes gain as if it sold the land at FMV, and the gain passes through.
- \$80,000; \$0
  > This recognizes no loss on the stock, as in a partnership liquidation that includes land. A shareholder's gain or loss in a corporate liquidation is recognized under §331, whatever property is received.
- \$80,000; \$20,000
  > This passes the gain through but does not add it to Jordan's stock basis before measuring the loss. The pass-through gain increases basis first.
- [o] \$80,000; \$100,000
  > Bear Co.'s \$80,000 gain on the land passes through and raises Jordan's basis to \$330,000, and he receives \$230,000 for stock with that basis.

Bear Co. recognizes gain as if it sold the land for its \$200,000 FMV (§336): \$80,000 of long-term capital gain, which passes through to Jordan and raises his stock basis from \$250,000 to \$330,000. Jordan then treats the \$230,000 he receives, \$30,000 of cash and land worth \$200,000, as payment for his stock (§331) and recognizes a \$100,000 capital loss. Together, the \$80,000 gain and the \$100,000 loss equal what he received less his original basis: \$230,000 - \$250,000, a \$20,000 net loss. His basis in the land is its \$200,000 FMV.

</MultipleChoice>

---

## Allocating Income After a Shareholder Sells {/* #allocating-income-after-a-shareholder-sells */}

When a shareholder sells stock during the year, the corporation's items are allocated **per share, per day**. The selling shareholder is treated as owning the stock on the day of the sale. If the seller's entire interest ends, the corporation and all affected shareholders can instead elect to **close the books** as of the sale date and allocate actual results to each period.

> **Example:** Cub Entertainment, an S corporation with \$365,000 of ordinary income for the year, has one shareholder, Marcus. Marcus sells all of his stock to Pat on July 1, the 182nd day of the year. Under the per-day method, Marcus is allocated 182/365 × \$365,000 = **\$182,000**, and Pat is allocated 183/365 × \$365,000 = **\$183,000**.

<MultipleChoice>

Kodiak Corp., a calendar-year S corporation, has 1,000 shares outstanding: Dana owns 500 and Sam owns 500. On April 10, 2026, the 100th day of the year, Sam sells all of his shares to Pat. Kodiak's ordinary business income for 2026 is \$730,000, of which \$150,000 was earned through April 10. Kodiak and its shareholders do not elect to close the books. What amount of Kodiak's 2026 ordinary business income is allocated to Sam?

- \$75,000
  > This is half of the income actually earned through April 10, which is the result of closing the books. Without that election, income is allocated per share, per day.
- \$99,000
  > This counts only the 99 days before the sale. The seller is treated as owning the stock on the day of the sale, so Sam's period runs through April 10.
- [o] \$100,000
  > Sam's 500 shares earn half of \$2,000 a day (\$730,000 ÷ 365) for the 100 days through the sale date: \$1,000 × 100 = \$100,000.
- \$365,000
  > This is half of the full year's income, as if Sam had owned his shares all year. Pat owned them for the 265 days after the sale, and that income is allocated to Pat.

Without an election to close the books, an S corporation allocates each item per share, per day, and the seller is treated as the owner on the day of the sale. Kodiak's income is \$2,000 a day, and Sam's shares are half of the stock, so they carry \$1,000 a day. Sam owned them for days 1 through 100, so he is allocated \$100,000, and Pat is allocated \$1,000 × 265 = \$265,000. Dana's \$365,000 share is not affected by the sale.

</MultipleChoice>

---

## Reviewing Stock and Debt Basis Schedules {/* #reviewing-stock-and-debt-basis-schedules */}

The blueprint also asks you to review a shareholder's stock and debt basis schedules (Form 7203) against the K-1 and the documents behind them: loan notes, contribution records, and the statement of property distributed. Most errors break one of the rules above, such as losses taken before distributions, a guaranteed bank loan counted as debt basis, a property distribution at the corporation's basis instead of FMV, or a beginning debt basis that ignores last year's reduction. [Review Exercise: Basis Schedules](./reviewing-basis-schedules.md) works through a full review, with the corrected Form 7203.

<MultipleChoice>

Grizzly Inc. was a C corporation before it elected S status and still has accumulated E&P. During 2026 it earned tax-exempt interest and distributed land and cash to Sam, its sole shareholder, and part of the cash was a dividend out of AE&P. Sam lent Grizzly money in 2024, earlier losses reduced the loan's basis, and Grizzly had a net increase for 2026. A reviewer is checking the staff's draft 2026 Form 7203 for Sam. Which entry in the draft is an error?

- Stock basis increased by Grizzly's tax-exempt interest
  > Tax-exempt income increases stock basis, so this entry is right.
- Stock basis reduced by the land's FMV, not its basis to Grizzly
  > An S corporation's property distribution reduces stock basis by the property's FMV, after Grizzly's gain on it passes through, so this entry is right.
- Debt basis restored first by the year's net increase
  > A net increase restores reduced debt basis before it increases stock basis, so this entry is right.
- [o] Stock basis reduced by the dividend part of the cash
  > The part of a distribution taxed as a dividend out of AE&P does not reduce stock basis, because Sam pays tax on it. Only the AAA layer and any return of basis do.

A distribution from an S corporation with AE&P comes out of AAA first, then AE&P, then remaining basis. The AAA layer and any return of basis reduce stock basis; the dividend layer does not, because it is taxed to Sam as a dividend. The other three entries follow the rules: tax-exempt income increases basis, property distributions reduce it at FMV, and a net increase restores debt basis before stock basis. Correcting the error raises Sam's ending stock basis by the amount of the dividend.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Stock basis order | Income (and contributions), then distributions, then nondeductible expenses, then losses; never below zero |
| Noncash contributions | §351 if 80% control; liabilities assumed reduce stock basis; gain if liabilities exceed basis |
| Debt basis | Only from direct shareholder loans or actual payments on a guarantee |
| Loss order | Stock basis, then debt basis, then suspended indefinitely |
| Restoring debt basis | Net income restores debt basis first; repaying a loan with reduced debt basis produces gain in proportion to the reduction |
| Distributions with no AE&P | Tax-free to the extent of stock basis; excess is capital gain |
| Distributions with AE&P | AAA, then AE&P (dividend), then remaining basis, then capital gain |
| Property distributions | Corporation recognizes gain (not loss), which passes through; shareholder takes FMV basis |
| Liquidations | Entity-level gain or loss passes through first; shareholder has capital gain or loss; one level of tax |
| Sale of stock | Per-share, per-day allocation (seller owns the stock on the sale day); elective closing of the books |
