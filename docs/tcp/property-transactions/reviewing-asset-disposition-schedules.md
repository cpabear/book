---
uid: tcp-reviewing-asset-disposition-schedules
---

# Review Exercise: Asset Disposition Schedules

A schedule of asset dispositions lists everything a business sold, traded, scrapped, or lost during the year, with the gain or loss on each. Tax software turns it into Form 4797, Form 6252, Form 4684, and Schedule D, and it computes recapture and netting without arithmetic errors, but only for the dispositions it is told about, at the amounts and asset types it is given. The errors that survive are input errors: a trade-in nobody entered, a sales price copied from the wrong line of a closing statement, book basis where tax basis belongs, a buyer who is the owner's own company.

The TCP blueprint tests this review in two tasks at the **Analysis** skill level: "Review a schedule of asset dispositions for the current year and supporting documentation, including any source data used, to determine the completeness and accuracy of the amount and the character of the gain or loss recognized for tax purposes," and "Review and resolve discrepancies identified by automated diagnostic and validation checks to ensure the completeness and accuracy of the amount and character of a gain or loss reported on a tax return based on the source data used to prepare the return." Both rest on **Application** tasks: calculating §1231 gain and loss, §1245 and §1250 recapture, unrecaptured §1250 gain, the loss allowed on §1244 stock, and the gain on an installment sale, and identifying related parties.

This chapter starts with how to work the review in three passes (completeness, accuracy, and character) and the messages software raises. A short reference shows where each kind of disposition goes on Form 4797 and Schedule D. Then come two exercises for tax year 2026, an individual with a sole proprietorship and a rental building and a C corporation, each with source data, a draft schedule, the software's messages, and a worked solution with the corrected forms. A checklist, exam tips, and a summary close the chapter. The rules are taught in [Gains and Losses on Asset Disposition](./gains-and-losses-on-asset-disposition.md), [Related Party Transactions](./related-party-transactions.md), and [Nontaxable Disposition of Assets](./nontaxable-disposition-of-assets.md); this chapter applies them.

---

## How to Review an Asset Disposition Schedule {/* #how-to-review-an-asset-disposition-schedule */}

Work the schedule in three passes, in this order. There is no point characterizing a gain whose amount is wrong, or checking amounts on a list that is missing a sale.

### Completeness: Find Every Disposition {/* #completeness-find-every-disposition */}

A disposition schedule is usually built from the book fixed-asset system's disposal report, and assets leave a business in ways that never reach that report. So test completeness from the other side: start with every document that could show a disposition and find each one on the schedule.

- **The tax depreciation schedule.** Every asset removed from it during the year, for any reason, belongs on the disposition schedule. Beginning cost plus additions minus disposals should equal ending cost.
- **Closing statements and Forms 1099-S, 1099-B, and 1099-DA.** Each one must tie to a line. A Form 1099 with no matching line is a missing sale, even if its gain turns out to be deferred or excluded. Form 1099-DA may report proceeds with no basis; the client must supply basis for that wallet or account from its own records.
- **Insurance settlements and condemnation awards.** A casualty, theft, or condemnation is a disposition. Proceeds above basis are a gain unless the client elects [§1033 deferral](./nontaxable-disposition-of-assets.md#involuntary-conversions-irc-1033) and reinvests.
- **Trade-ins.** Since 2018, [§1031](./nontaxable-disposition-of-assets.md#like-kind-exchanges-irc-1031) covers only real property, so trading in a truck or a machine is a sale. Purchase invoices show the trade-in allowance.
- **Abandonments and scrapping.** Equipment junked during the year produces an ordinary loss of its remaining basis.
- **Related-party transfers.** Read minutes, leases, and purchase agreements for sales to owners, family members, and commonly controlled entities. These rarely come with a Form 1099 and often carry the largest adjustments.

<MultipleChoice>

In March 2026, Bear Co. traded in a delivery van for a new van priced at \$62,000. The old van cost \$50,000, and its tax depreciation totals \$44,000. The dealer allowed \$21,000 for the old van, and Bear paid \$41,000 in cash. The draft disposition schedule omits the trade-in, and the software recorded the new van at \$47,000, the old van's basis plus the cash paid. What gain should Bear report on the trade-in, and what is its basis in the new van, respectively?

- \$0; \$47,000
  > This is the draft's like-kind treatment. Since 2018, §1031 covers only real property, so trading in a van is a sale.
- \$15,000; \$47,000
  > This recognizes the gain but keeps the draft's carryover basis. Once the trade-in is treated as a sale, the new van is a purchase at its full \$62,000 price.
- [o] \$15,000; \$62,000
  > The old van is sold for the \$21,000 allowance against its \$6,000 adjusted basis, and the new van's basis is its cost: \$41,000 of cash plus the \$21,000 allowance.
- \$21,000; \$62,000
  > This treats the whole trade-in allowance as gain. The gain is the allowance less the old van's \$6,000 adjusted basis.

The trade-in is a disposition that belongs on the schedule. Bear sells the old van to the dealer for the \$21,000 allowance, and the van's adjusted basis is \$50,000 - \$44,000 = \$6,000, so the gain is \$15,000. The gain is less than the \$44,000 of depreciation, so all of it is §1245 ordinary income. The new van's basis is its full \$62,000 cost, which Bear depreciates as a new purchase. The two corrections go together: fixing the missing sale also fixes the new van's basis.

</MultipleChoice>

### Accuracy: Amount Realized and Adjusted Basis {/* #accuracy-amount-realized-and-adjusted-basis */}

Gain is [amount realized minus adjusted basis](../../reg/property-transactions/gains-and-losses.md#computing-gain-or-loss), and each side has a classic error.

The **amount realized** is cash, the FMV of property received, and any liability the buyer assumes or takes the property subject to, minus selling expenses. A closing statement shows several totals, and the wrong one is easy to copy. "Cash to seller" is the price after commissions and after any mortgage paid off from the proceeds. A mortgage paid off at closing is the seller's own debt being repaid with sale proceeds, so it does not reduce the amount realized any more than an assumed mortgage does. Form 4797 wants the gross sales price, which is what Form 1099-S reports, with selling expenses added to basis in a separate column.

The **adjusted basis** must come from the tax fixed-asset records, not the books. Book depreciation is usually straight-line over a useful life; tax depreciation includes [bonus depreciation](../../reg/property-transactions/cost-recovery-depreciation-and-amortization.md#bonus-depreciation), §179 expensing, and MACRS. With 100% bonus depreciation for property acquired after January 19, 2025, and for most property placed in service from late 2017 through 2022, tax basis is often zero while book value is most of the cost.

Basis is reduced by depreciation **allowed or allowable** (§1016(a)(2)), which is why Form 4797 asks for "depreciation allowed or allowable." If the client failed to claim depreciation it was entitled to, basis still drops by the amount it could have claimed. Missed depreciation can often be recovered: when it was missed on two or more consecutive returns, the client can generally claim it with an automatic accounting method change on Form 3115 filed for the year of sale. Finally, real property sold with its land must be split between building and land, using the contract allocation or an appraisal, because they go in different parts of Form 4797.

<MultipleChoice>

In 2026, Kodiak Corp. sold land it had used as a parking lot for ten years (adjusted basis \$140,000) to an unrelated buyer. The closing statement shows a contract price of \$400,000, commissions and closing costs of \$24,000, payoff of Kodiak's \$180,000 mortgage from the proceeds, and \$196,000 of cash to seller. Form 1099-S reports gross proceeds of \$400,000. The draft schedule reports a sales price of \$196,000. What gain should Kodiak report on the sale?

- \$56,000
  > This is the draft's figure, based on cash to seller. Paying off Kodiak's own mortgage from the proceeds does not reduce the amount realized.
- \$80,000
  > This subtracts the mortgage payoff from the price and leaves out the selling costs. The payoff does not reduce the amount realized, and the costs do reduce the gain.
- \$212,000
  > This subtracts the \$24,000 of selling costs twice, once from the price and again as part of basis. They count once.
- [o] \$236,000
  > The gross price of \$400,000, less \$24,000 of selling costs and the \$140,000 basis, gives a \$236,000 gain.

The amount realized starts from the gross contract price, which is what Form 1099-S reports. The mortgage payoff is Kodiak's own debt repaid from the proceeds, so it does not reduce what Kodiak realized. Commissions and closing costs are expenses of sale, added to basis on Form 4797. The gain is \$400,000 - (\$140,000 + \$24,000) = \$236,000, a §1231 gain on land used in the business.

</MultipleChoice>

### Character: Apply the Rules in Order {/* #character-apply-the-rules-in-order */}

Character follows the [order of operations](./gains-and-losses-on-asset-disposition.md#putting-it-together-the-order-of-operations) taught in the main chapter, with the related party rules added. Ask these questions asset by asset, then for the year:

1. **Held more than one year?** If not, the gain or loss is ordinary and none of the steps below apply.
2. **Is the buyer related?** A loss on a sale to a related party is [disallowed under §267](./related-party-transactions.md#loss-disallowance-irc-267a1). Gain on property that is depreciable in the buyer's hands, sold between a person and a controlled entity in either direction, is [ordinary under §1239](./related-party-transactions.md#gain-recharacterization-capital-to-ordinary-irc-1239), and that sale cannot use the installment method. Assets sold together are computed one by one, so a disallowed loss cannot be netted against a gain.
3. **Recapture.** Check the asset type first, because equipment coded as §1250 property, or a building coded as land, escapes recapture it owes. [§1245](./gains-and-losses-on-asset-disposition.md#section-1245-depreciation-recapture) property recaptures all depreciation, bonus and §179 included. [§1250](./gains-and-losses-on-asset-disposition.md#section-1250-depreciation-recapture-real-property) property recaptures only excess depreciation, usually zero after 1986, but a C corporation adds the [§291 amount](./gains-and-losses-on-asset-disposition.md#corporations-the-291-add-on). Recapture is [recognized in the year of sale](./gains-and-losses-on-asset-disposition.md#depreciation-recapture-is-never-deferred), even on an installment sale.
4. **§1231 netting**, after casualty gains and losses are netted among themselves.
5. **The [lookback](./gains-and-losses-on-asset-disposition.md#the-1231-lookback-rule).** A net §1231 gain is ordinary up to the nonrecaptured net §1231 losses of the prior five years. Read the five prior returns, not just last year's carryover field.
6. **Rate layers for individuals.** [Unrecaptured §1250 gain](./gains-and-losses-on-asset-disposition.md#unrecaptured-section-1250-gain) is taxed at up to 25%. It is limited to the net §1231 gain and reduced first by any lookback recapture.

Stock sales have their own checks. A loss on [§1244 stock](./gains-and-losses-on-asset-disposition.md#section-1244-small-business-stock) is ordinary up to \$50,000 a year (\$100,000 on a joint return) only for an original holder of stock issued for money or property by a corporation capitalized at \$1,000,000 or less. A §1202 exclusion depends on the acquisition date and holding period.

<MultipleChoice>

Avery, who is single, sold two business assets to unrelated buyers in 2026, both held more than one year. An office building placed in service in 2015 and depreciated straight-line, with \$120,000 of depreciation, was sold at a gain of \$200,000. A parcel of land used for parking was sold at a loss of \$30,000. Avery's 2023 return reported a net §1231 loss of \$25,000, and he had no other §1231 transactions from 2021 through 2025. What amount of Avery's 2026 gain is unrecaptured §1250 gain, taxed at a maximum rate of 25%?

- \$65,000
  > This subtracts both the land loss and the lookback from the \$120,000. The land loss reduces the 25% gain only when the net §1231 gain is smaller than the unrecaptured §1250 gain.
- [o] \$95,000
  > The \$120,000 of depreciation is less than the \$170,000 net §1231 gain, and the \$25,000 lookback comes out of the 25% gain first.
- \$120,000
  > This stops at the depreciation taken. The lookback recapture of the 2023 loss comes out of the unrecaptured §1250 gain first.
- \$145,000
  > This is the whole long-term capital gain after the lookback. The 25% rate applies only to the part that reflects depreciation; the rest is taxed at 0%, 15%, or 20%.

The building has no §1250 recapture, because it was depreciated straight-line, so its \$200,000 gain is §1231 gain, of which \$120,000 (the lesser of the gain or the depreciation) is unrecaptured §1250 gain. Netting with the land's \$30,000 loss leaves a \$170,000 net §1231 gain. The lookback makes \$25,000 of it ordinary income, and that amount comes out of the 25% layer first: \$120,000 - \$25,000 = \$95,000 is taxed at up to 25%, and the other \$50,000 at 0%, 15%, or 20%.

</MultipleChoice>

### Validation Checks and Diagnostics {/* #validation-checks-and-diagnostics */}

Tax software raises two kinds of messages. **Validation checks** test whether the forms agree with each other and with information returns: Form 4797, line 1a against the Forms 1099-S and 1099-B on file, the depreciation in Part III against the tax fixed-asset ledger, Form 6252's recapture line against Part III, and the lookback line against last year's file. **Diagnostics** flag inputs that look wrong: a building in Part I with depreciation, a corporation's building with no §291 amount, or an asset retired in the fixed-asset ledger with no disposition.

Work every message the same way. Trace it to the source document, apply the rule, correct the input (the sales price, asset type, depreciation, or buyer) and recompute. If the item is right as reported, leave it and write a workpaper note explaining why. Never override a computed amount to clear a message. And expect errors that raise no message, because software cannot read a purchase agreement to see who the buyer is, or know about a §1231 loss on a return prepared in another program.

<MultipleChoice>

Tax software raises the following messages on the draft 2026 Form 4797 of Polar Inc., a C corporation, and the reviewer traces each one to the source documents. Which message should the reviewer clear with a workpaper note rather than by changing an input?

- Basis for a machine differs from the tax ledger, which shows 100% bonus depreciation
  > Basis must come from the tax fixed-asset records, not the books. With 100% bonus depreciation, the machine's tax basis is likely zero, so the input must change.
- A building sold at a gain after straight-line depreciation shows no section 291 amount
  > A corporation's building sold at a gain needs a §291 amount: 20% of the lesser of the gain or the depreciation is ordinary income. The input must change.
- A truck retired in the tax ledger as a trade-in has no matching disposition
  > Since 2018, a trade-in of a vehicle is a sale, not a like-kind exchange, so the missing disposition must be added.
- [o] Gross sales price exceeds cash at closing because the buyer assumed Polar's mortgage
  > A mortgage the buyer assumes is part of the amount realized, so a gross price above the cash received is correct. The reviewer cites the closing statement in a note.

Every message leads back to a source document, and the fix is to the input, never an override of a computed amount. Three of these messages reveal input errors: book basis in place of tax basis, a missing §291 computation, and an unreported trade-in. The fourth reflects a correct entry: the buyer's assumption of Polar's mortgage belongs in the gross sales price, so the reviewer leaves the price as reported and documents why.

</MultipleChoice>

---

## Reference: Where Each Disposition Goes {/* #reference-where-each-disposition-goes */}

Line numbers follow the IRS's draft 2026 Form 4797. It adds lines for livestock (lines 7 and 18) and a checkbox for qualified production property (line 27), so most lines moved: Part II now starts at line 11 and Part III at line 21 (lines 10 and 19 on the 2025 form). On the exam, use the form excerpt you are given.

| Disposition | Where it goes |
|---|---|
| Land and other §1231 property held more than 1 year; depreciable property held more than 1 year sold at a loss | Part I, line 2 |
| Depreciable property held more than 1 year sold at a gain | Part III, lines 21 to 26; recapture totals on line 33 and goes to line 14; the rest (line 34) goes to line 6 |
| Section 291 amount (corporations) | Part III, line 28f, inside the recapture on line 28g |
| Property held 1 year or less; §1244 ordinary loss; abandonment loss | Part II, line 11 |
| Casualty or theft of business property | Form 4684, Section B; a net gain goes to line 3, a net loss to line 15 |
| Installment sale | Recapture in Part III in the year of sale and on Form 6252, line 12; §1231 gain from Form 6252, line 26, to line 4 |
| Like-kind exchange | Form 8824, then line 5 or line 17 |
| Prior five years' nonrecaptured §1231 losses | Line 9; that much of the gain is ordinary on line 13 |
| Net §1231 gain after the lookback | Line 10, to Schedule D, line 11 |
| §179 or listed property whose business use drops to 50% or less | Part IV, lines 35 to 37 |
| Capital assets, and a §1244 loss above the limit | Form 8949 and Schedule D |

Part II totals on line 19. A corporation carries it to Form 1120, line 9; an individual carries line 20b to Schedule 1 (Form 1040), line 4. A casualty gain on depreciable property passes through Part III first, and only the gain above recapture returns to Form 4684 for the casualty netting. Form 4797 has no line labeled for §1239; report that gain as ordinary gain in Part II, line 11, so none of it reaches the §1231 netting.

An individual's unrecaptured §1250 gain is figured on a worksheet in the Schedule D instructions and entered on Schedule D, line 19. The worksheet starts from the lesser of the depreciation (line 24) or the gain (line 26) for each building in Part III, less any §1250 recapture (line 28g), limits the total to the net §1231 gain on line 8, and then subtracts the lookback on line 9.

<MultipleChoice>

Bear Co., a C corporation, had the following dispositions in 2026, all to unrelated buyers. Which one should Bear enter directly in Part II of Form 4797, Ordinary Gains and Losses?

- [o] A loss on a machine used in the business for eight months
  > Business property held one year or less is not §1231 property, so its gain or loss is ordinary and goes straight to Part II.
- A gain on land used as a parking lot for six years
  > Land used in a business for more than one year is §1231 property, reported in Part I.
- A gain on equipment held three years, less than its depreciation
  > Depreciable property held more than one year and sold at a gain goes in Part III, which computes the recapture. Only the recapture total then carries to Part II.
- A loss on stock of another company held as an investment for two years
  > Stock held as an investment is a capital asset, reported on Form 8949 and Schedule D, not Form 4797.

Form 4797 sorts dispositions by holding period and character. Part I takes §1231 property held more than one year: land, and depreciable property sold at a loss. Part III takes depreciable property held more than one year and sold at a gain, so the recapture can be computed. Part II takes ordinary gains and losses entered directly, such as property held one year or less, an individual's §1244 loss, and §1239 gain, plus the recapture and lookback amounts carried from the other parts.

</MultipleChoice>

---

## Exercise 1: Logan {/* #exercise-1-logan */}

Logan, who is single, runs Brown Bear Landscaping as a sole proprietorship and owned a small office building that he leased to tenants. A staff accountant prepared his 2026 disposition schedule in tax software the firm adopted this year, converting its client files from another program. You are the reviewer.

### Source Data {/* #source-data */}

1. **Office building.** Logan bought the building in January 2014 for \$750,000: \$585,000 for the building and \$165,000 for the land. It is nonresidential real property depreciated straight-line over 39 years, \$15,000 a year. The depreciation schedule shows \$157,500 claimed through the sale, including \$8,125 for 2026. The 2021 and 2022 returns claimed none, because the building stood vacant for those two years while listed for rent with a broker.
2. **Building sale.** On July 15, 2026, Logan sold the building and land to an unrelated buyer. The closing statement shows a contract price of \$1,000,000, allocated by appraisal \$800,000 to the building and \$200,000 to the land; \$50,000 of commissions and closing costs; payoff of Logan's \$310,000 mortgage; and \$640,000 of cash to seller. Form 1099-S reports gross proceeds of \$1,000,000.
3. **Truck.** In 2023 Logan bought a heavy pickup (gross vehicle weight rating over 6,000 pounds), used only in the business, for \$64,000. Depreciation allowed through its disposal, including 80% bonus depreciation in 2023 and a half year for 2026, was \$61,051, leaving an adjusted basis of \$2,949. On March 10, 2026, he traded it in for a new truck priced at \$75,000. The dealer's invoice shows a \$34,000 trade-in allowance and \$41,000 paid in cash.
4. **Skid steer.** Logan bought a skid steer loader in 2022 for \$80,000 and claimed 100% bonus depreciation. On November 2, 2026, he sold it to Grizzly Grounds LLC, an unrelated landscaper, for \$45,000: \$15,000 at closing and \$15,000 on each of the next two anniversaries, with interest above the applicable federal rate.
5. **Stock.** In 2021 Logan paid \$70,000 for shares issued to him directly by Moon Bear Compost Inc., a domestic corporation that raised \$600,000 in total for its stock and ran a composting business. It dissolved in 2026 with nothing left for shareholders.
6. **Prior §1231 results.** Logan's 2023 return reported a net §1231 loss of \$40,000, deducted as ordinary. His 2024 return reported a net §1231 gain of \$15,000, all of it treated as ordinary under the lookback. He had no §1231 transactions in 2021, 2022, or 2025, and he has no capital loss carryover.

### Draft Schedule {/* #draft-schedule */}

| No. | Property | Sales price | Basis | Depreciation | Gain (loss) |
|---:|---|---:|---:|---:|---:|
| 1 | Office building and land | \$640,000 | \$750,000 | \$157,500 | \$47,500 |
| 2 | Skid steer (installment) | \$45,000 | \$80,000 | \$80,000 | \$45,000 |
| 3 | Moon Bear Compost stock | \$0 | \$70,000 | | (\$70,000) |

The building and land are on one line in Form 4797, Part I. For the skid steer, the draft Form 6252 uses a gross profit percentage of 100%, so \$15,000 of gain is reported in 2026 on Form 4797, line 4, and \$15,000 in each of 2027 and 2028. Form 4797, line 8 is a \$62,500 net §1231 gain, carried to Schedule D, line 11. The stock is a \$70,000 long-term capital loss on Form 8949, so Schedule D shows a \$7,500 net capital loss: \$3,000 deducted and \$4,500 carried to 2027. The software treated the truck trade as a like-kind exchange and put the new truck on the depreciation schedule at \$43,949, the old truck's basis plus the cash paid.

### Messages Raised by the Software {/* #messages-raised-by-the-software */}

| No. | Message |
|---:|---|
| 1 | Forms 1099-S report gross proceeds of \$1,000,000; the gross sales price reported for that property is \$640,000. |
| 2 | Asset 7 (2023 pickup truck) is marked as disposed of in a like-kind exchange on 3/10/2026; no Form 8824 is attached. |
| 3 | Form 6252, line 12 (income recapture) is zero for property with \$80,000 of depreciation allowed or allowable. |
| 4 | Property with \$157,500 of depreciation is reported in Form 4797, Part I; the Unrecaptured Section 1250 Gain Worksheet shows zero. |

Before reading the solution, work each message against the source data, then read every line of the draft against the notes. Three errors raised no message.

### Solution {/* #solution */}

**Message 1: the sales price.** The draft used cash to seller, the price after commissions and after the mortgage payoff. Paying off Logan's own mortgage out of the proceeds does not reduce what he realized, and commissions belong in basis as an expense of sale. The gross sales price is the \$1,000,000 on Form 1099-S, split by the appraisal: \$800,000 for the building and \$200,000 for the land, with the \$50,000 of costs split the same way (\$40,000 and \$10,000). The building goes in Part III. The land goes in Part I, line 2, with a gain of \$200,000 - \$165,000 - \$10,000 = **\$25,000**.

**No message: depreciation allowable.** A building listed for rent is in service even while vacant, so \$15,000 of depreciation was allowable in each of 2021 and 2022. Basis falls by that \$30,000 although it was never deducted, so the depreciation on line 24 is **\$187,500**, not \$157,500. Because it was missed on two consecutive returns, Logan can generally recover the \$30,000 by filing Form 3115 with his 2026 return, deducting it on Schedule E as a §481(a) adjustment. Without the method change, the deduction is lost but the basis reduction stands.

In Part III the building shows a gross sales price of \$800,000, cost plus expense of sale of \$625,000, depreciation of \$187,500, adjusted basis of \$437,500, and a gain of **\$362,500**. The depreciation was straight-line, so there is no §1250 recapture (line 28g is zero), and the whole gain passes through line 34 to line 6 as §1231 gain.

**Message 4: unrecaptured §1250 gain.** The building's gain is §1231 gain, but the part that reflects depreciation is taxed at up to 25%. The worksheet starts with the lesser of the depreciation (\$187,500) or the gain (\$362,500), which is \$187,500. That is less than the net §1231 gain on line 8, but the lookback below reduces it.

**Message 2: the trade-in.** Section 1031 has applied only to real property since 2018, so the trade-in is a sale of the old truck to the dealer for the \$34,000 allowance. The gain is \$34,000 - \$2,949 = **\$31,051**, less than the \$61,051 of depreciation, so all of it is §1245 ordinary income. The new truck's basis is its full \$75,000 cost (\$41,000 of cash plus the \$34,000 allowance), and because Logan acquired it after January 19, 2025, it gets 100% bonus depreciation: Schedule C depreciation rises by \$31,051. Taxable income does not change, but self-employment income falls by \$31,051: the extra depreciation reduces Schedule C, while gain reported on Form 4797 is not self-employment income.

**Message 3: recapture on the installment sale.** All recapture is recognized in the year of sale. The skid steer's \$45,000 gain is less than its \$80,000 of depreciation, so all of it is §1245 recapture, reported in Part III for 2026. On Form 6252, line 12 becomes \$45,000, which makes line 13 \$45,000 and line 14 zero, so nothing is left for the installment method. The payments in 2027 and 2028 bring only interest income. The draft's \$15,000 on line 4 comes out, and the gain moves from §1231 to ordinary.

**No message: the lookback.** The software conversion did not bring over Logan's §1231 history. Of the 2023 net §1231 loss of \$40,000, only \$15,000 was recaptured in 2024, so **\$25,000** is nonrecaptured. Line 8 is the land's \$25,000 plus the building's \$362,500, or \$387,500. Line 9 is \$25,000, which becomes ordinary income on line 13, and line 10 sends \$362,500 to Schedule D. The 2023 loss is now fully recaptured. Line 8 of the worksheet subtracts the \$25,000 lookback, so unrecaptured §1250 gain is \$187,500 - \$25,000 = **\$162,500**.

**No message: §1244 stock.** The Moon Bear shares were issued directly to Logan for cash by an operating company capitalized at \$600,000, so they qualify. Worthless stock is treated as sold on the last day of the year. Logan is single, so **\$50,000** is an ordinary loss on Form 4797, Part II, line 11, and the other **\$20,000** is a long-term capital loss on Form 8949.

| No. | Property | Gain (loss) | Ordinary | §1231 | Capital |
|---:|---|---:|---:|---:|---:|
| 1a | Office building | \$362,500 | \$0 | \$362,500 | |
| 1b | Land | \$25,000 | | \$25,000 | |
| 2 | Skid steer | \$45,000 | \$45,000 | | |
| 3 | Moon Bear Compost stock | (\$70,000) | (\$50,000) | | (\$20,000) |
| 4 | 2023 pickup truck | \$31,051 | \$31,051 | | |
| | Lookback | | \$25,000 | (\$25,000) | |
| | **Total** | **\$393,551** | **\$51,051** | **\$362,500** | **(\$20,000)** |

| Form line | Draft | Corrected |
|---|---:|---:|
| Form 4797, line 2 | \$47,500 | \$25,000 |
| Form 4797, line 4 | \$15,000 | \$0 |
| Form 4797, line 6 (building, from line 34) | \$0 | \$362,500 |
| Form 4797, line 8, net §1231 gain | \$62,500 | \$387,500 |
| Form 4797, line 9, nonrecaptured §1231 losses | \$0 | \$25,000 |
| Form 4797, line 11, §1244 loss | \$0 | (\$50,000) |
| Form 4797, line 13, lookback | \$0 | \$25,000 |
| Form 4797, line 14, recapture (line 33) | \$0 | \$76,051 |
| **Form 4797, line 20b (Schedule 1, line 4)** | **\$0** | **\$51,051** |
| Schedule D, line 10, Form 8949 | (\$70,000) | (\$20,000) |
| Schedule D, line 11, from Form 4797 | \$62,500 | \$362,500 |
| **Schedule D, line 16** | **(\$7,500)** | **\$342,500** |
| Schedule D, line 19, unrecaptured §1250 gain | \$0 | \$162,500 |

The recapture on line 14 is the truck's \$31,051 plus the skid steer's \$45,000. Logan's \$342,500 net long-term capital gain is \$162,500 taxed at up to 25% and \$180,000 taxed at 0%, 15%, or 20%; the \$20,000 capital loss offsets the lower-rate gain, not the 25% gain. Recognized gain rose by \$401,051 in all: \$340,000 on the building and land (\$310,000 from the mortgage payoff and \$30,000 from allowable depreciation), \$31,051 from the trade-in, and \$30,000 of recapture pulled into 2026 from the installment years.

<MultipleChoice>

In 2026, Riley sold a small office building to an unrelated buyer. The part of the price allocated to the building, apart from the land, is \$420,000, and there were no selling expenses. The building cost \$390,000 and is depreciated straight-line, and the depreciation allowable through the sale totals \$80,000. Riley's returns claimed only \$60,000, because none was claimed for 2021 and 2022, when the building stood vacant while listed for rent. Riley had no other §1231 transactions in 2026 and no §1231 losses in earlier years. What amount of the gain on the building is unrecaptured §1250 gain?

- \$0
  > This confuses §1250 recapture, which is zero for straight-line depreciation, with unrecaptured §1250 gain, the part of the §1231 gain that reflects depreciation.
- \$30,000
  > This is the gain above the building's original cost, which is taxed at 0%, 15%, or 20%. The 25% layer is the part of the gain that reflects depreciation.
- \$60,000
  > This uses the depreciation Riley claimed. Basis falls by depreciation allowed or allowable, so the gain and the 25% layer both reflect the full \$80,000.
- [o] \$80,000
  > Basis is reduced by the \$80,000 allowable, so the gain is \$110,000, and the lesser of the gain or the depreciation, \$80,000, is unrecaptured §1250 gain.

Basis is reduced by depreciation allowed or allowable, so the building's adjusted basis is \$390,000 - \$80,000 = \$310,000, not \$330,000, and the gain is \$110,000. With straight-line depreciation there is no §1250 recapture, so all of it is §1231 gain. Unrecaptured §1250 gain is the lesser of the gain or the depreciation, \$80,000, taxed at up to 25%; the other \$30,000 is taxed at 0%, 15%, or 20%. Because the depreciation was missed on two consecutive returns, Riley can generally claim the missing \$20,000 by filing Form 3115 with the 2026 return.

</MultipleChoice>

---

## Exercise 2: Panda Industries Inc. {/* #exercise-2-panda-industries-inc */}

Panda Industries Inc. is a calendar-year C corporation that makes outdoor furniture. Kai owns 80% of its stock, and unrelated investors own the rest. In 2026 Panda moved into a new plant and sold or lost several assets. A staff accountant built the disposition schedule from the book fixed-asset disposal report and entered every item on Form 4797, Part I.

### Source Data {/* #source-data-1 */}

1. **CNC router.** Panda bought it and placed it in service in March 2025 for \$400,000. The 2025 tax depreciation schedule shows a \$400,000 special depreciation allowance. For books, Panda depreciates it straight-line over 10 years: \$60,000 through its sale. In September 2026 Panda sold it to an unrelated used-equipment dealer for \$330,000.
2. **Warehouse.** Panda bought the warehouse in 2008: \$780,000 for the building and \$200,000 for the land. Straight-line tax depreciation through the June 2026 sale was \$360,000. The closing statement shows a price of \$1,200,000 (\$900,000 for the building and \$300,000 for the land, per the contract), paid as \$700,000 in cash and the unrelated buyer's assumption of Panda's \$500,000 mortgage, and \$60,000 of commissions and closing costs.
3. **Forklift.** Bought in 2022 for \$40,000, with 100% bonus depreciation. It was destroyed in a fire at the warehouse in May 2026, and the insurer's settlement letter shows \$28,000 paid in June. Panda closed that operation and will not replace the forklift.
4. **Headquarters.** Bought in 2012: \$500,000 for the building and \$250,000 for the land. Straight-line tax depreciation through the sale was \$190,000. In December 2026 Panda sold the property to Kai for \$600,000 in cash, its appraised value (\$420,000 for the building and \$180,000 for the land), and Kai leased it back to Panda.
5. **History.** Panda had no §1231 losses in 2021 through 2025. It has a \$500,000 capital loss carryover from 2024, when it sold its stake in a failed supplier.

### Draft Schedule {/* #draft-schedule-1 */}

| No. | Property | Sales price | Basis | Depreciation | Gain (loss) |
|---:|---|---:|---:|---:|---:|
| 1 | CNC router | \$330,000 | \$400,000 | \$60,000 | (\$10,000) |
| 2 | Warehouse building | \$900,000 | \$825,000 | \$360,000 | \$435,000 |
| 3 | Warehouse land | \$300,000 | \$215,000 | \$0 | \$85,000 |
| 4 | Headquarters building and land | \$600,000 | \$750,000 | \$190,000 | \$40,000 |
| | **Form 4797, Part I, line 2** | | | | **\$550,000** |

Basis includes the expense of sale, as Form 4797 does. Line 8 is a \$550,000 net §1231 gain, carried to Schedule D (Form 1120), line 11, where it absorbs the whole \$500,000 capital loss carryover and leaves \$50,000 of capital gain net income. Part II is blank.

### Messages Raised by the Software {/* #messages-raised-by-the-software-1 */}

| No. | Message |
|---:|---|
| 1 | Asset 1 (CNC router): basis and depreciation entered (\$400,000; \$60,000) differ from the tax fixed-asset ledger (\$400,000; \$400,000). |
| 2 | Assets 2 and 4 are section 1250 property of a corporation, with \$550,000 of depreciation reported in Part I. Part III, line 28f (section 291 amount) is not computed. |
| 3 | The tax fixed-asset ledger shows asset 11 (forklift) retired on 5/14/2026, reason "casualty." No matching entry on Form 4684 or Form 4797. |
| 4 | Assets 2 and 3 (warehouse): gross sales price (\$1,200,000) exceeds the cash received at closing (\$640,000). |

### Solution {/* #solution-1 */}

**Message 1: book basis.** Panda acquired the router after January 19, 2025, so it claimed 100% bonus depreciation in 2025, and its tax basis is zero. The gain is **\$330,000**, less than the \$400,000 of depreciation, so all of it is §1245 ordinary income in Part III. The draft's \$10,000 §1231 loss was a book number. Had Panda bought the router under a binding contract signed before January 20, 2025, its 2025 bonus rate would have been 40%, and its basis would be higher; either way the tax ledger, not the reviewer's assumption, supplies the figure.

**Message 4: the mortgage.** Right as reported. The buyer's assumption of Panda's \$500,000 mortgage is part of the amount realized, and the \$60,000 of costs is already in basis as an expense of sale. Clear the message with a note citing the closing statement. A mortgage assumed by the buyer and a mortgage paid off from the proceeds, as in Logan's sale, are in the price either way.

**Message 2: §291.** A corporation's building sold at a gain goes in Part III. For the warehouse, the gross sales price is \$900,000, cost plus expense of sale \$825,000, depreciation \$360,000, adjusted basis \$465,000, and gain \$435,000. There is no §1250 recapture, because the depreciation was straight-line, but §291 makes 20% of the lesser of the gain or the depreciation ordinary: 20% × \$360,000 = **\$72,000** on line 28f. The other \$363,000 goes through line 34 to line 6. The warehouse land stays in Part I, line 2, at \$85,000. The same computation for the headquarters building would give \$22,000, but that sale has a larger problem.

**Message 3: the forklift.** Insurance proceeds of \$28,000 against a zero basis are a \$28,000 casualty gain, and since Panda will not replace the forklift, there is no §1033 deferral to elect. The gain is less than the \$40,000 of depreciation, so all of it is §1245 recapture. It is reported on Form 4684, Section B, and runs through Form 4797, Part III, to line 14; nothing above recapture returns to Form 4684 for the casualty netting.

**No message: the buyer of the headquarters.** The purchase agreement names Kai, who owns 80% of Panda. Two related party rules apply, and the draft's single line netted them away. Each asset is computed separately. The building's gain is \$420,000 - (\$500,000 - \$190,000) = \$110,000. Kai will depreciate it as rental property, and Panda is his controlled entity, so §1239 makes all **\$110,000** ordinary income (Part II, line 11), not §1231 gain with a §291 slice. The land's \$70,000 loss (\$180,000 - \$250,000) is not covered by §1239, because land is not depreciable, but Panda and Kai are related under §267, so the loss is **disallowed**. It cannot offset the building's gain. Kai's basis in the land is his \$180,000 cost, and if he later sells it at a gain, the \$70,000 reduces that gain.

| No. | Property | Gain (loss) | Ordinary | §1231 |
|---:|---|---:|---:|---:|
| 1 | CNC router | \$330,000 | \$330,000 | |
| 2 | Warehouse building | \$435,000 | \$72,000 | \$363,000 |
| 3 | Warehouse land | \$85,000 | | \$85,000 |
| 4a | Headquarters building | \$110,000 | \$110,000 | |
| 4b | Headquarters land (loss disallowed) | \$0 | | |
| 5 | Forklift (casualty) | \$28,000 | \$28,000 | |
| | **Total** | **\$988,000** | **\$540,000** | **\$448,000** |

| Form line | Draft | Corrected |
|---|---:|---:|
| Form 4797, line 2 | \$550,000 | \$85,000 |
| Form 4797, line 6 (warehouse building, from line 34) | \$0 | \$363,000 |
| Form 4797, line 8, to Schedule D (Form 1120), line 11 | \$550,000 | \$448,000 |
| Form 4797, line 11, §1239 gain | \$0 | \$110,000 |
| Form 4797, line 14, recapture (line 33) | \$0 | \$430,000 |
| **Form 4797, line 19 (Form 1120, line 9)** | **\$0** | **\$540,000** |
| Capital loss carryover used | \$500,000 | \$448,000 |
| **Form 1120, line 8, capital gain net income** | **\$50,000** | **\$0** |
| Capital loss carryover to 2027 | \$0 | \$52,000 |

The recapture on line 14 is the router's \$330,000, the §291 amount of \$72,000, and the forklift's \$28,000. Panda's gains in taxable income rise from \$50,000 to \$540,000, an increase of \$490,000, or \$102,900 of tax at 21%. Only \$438,000 of that is new gain: \$340,000 on the router, \$28,000 on the forklift, and \$70,000 from the land loss that can no longer offset the building's gain. The other \$52,000 comes from character. A corporation pays one rate on all its income, but only capital gains, including a net §1231 gain, can absorb a capital loss carryover. The net §1231 gain fell from \$550,000 to \$448,000, so \$52,000 of the carryover goes unused and carries to 2027 (it expires after 2029).

<MultipleChoice>

Jordan owns 30% of the stock of Grizzly Inc., a C corporation, and Jordan's daughter owns 40%; unrelated investors own the rest. In 2026, Grizzly sells Jordan an office building and its land for their appraised value of \$500,000, and Jordan will lease the building to tenants. The building, on which Grizzly has claimed \$150,000 of straight-line depreciation, sells for \$380,000 against an adjusted basis of \$300,000. The land sells for \$120,000 against a basis of \$160,000. What amounts of ordinary income and deductible loss should Grizzly report on the sale, respectively?

- \$16,000; \$40,000
  > This treats the sale as one to an unrelated buyer: a §291 amount on the building and a deductible land loss. Counting his daughter's shares, Jordan owns 70% of Grizzly, so the related party rules apply.
- \$40,000; \$0
  > This nets the land loss against the building's gain. Each asset is computed separately, and the disallowed land loss cannot reduce the building's gain.
- [o] \$80,000; \$0
  > Section 1239 makes the whole \$80,000 gain on the building ordinary, because the building is depreciable by Grizzly's controlling shareholder, and §267 disallows the \$40,000 land loss.
- \$80,000; \$40,000
  > This applies §1239 to the building but deducts the land loss. Section 267 disallows a loss on a sale between a corporation and a more-than-50% shareholder.

Jordan owns 30% directly and 40% through family attribution from his daughter, 70% in all, so he and Grizzly are related under §267, and Grizzly is his controlled entity under §1239. Computed asset by asset, the building's \$80,000 gain is all ordinary income under §1239, which makes the §291 computation unnecessary, and the land's \$40,000 loss is disallowed. Jordan's basis in the land is his \$120,000 cost; if he later sells it at a gain, the \$40,000 disallowed loss reduces that gain.

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Completeness.** Every asset retired from the tax depreciation schedule, every Form 1099-S, 1099-B, and 1099-DA, every insurance settlement and condemnation award, every trade-in on a purchase invoice, and every abandonment is on the schedule.
- **Amount realized.** The gross contract price, including liabilities assumed by the buyer or paid off at closing, agrees with the closing statement and Form 1099-S, and selling expenses are added to basis.
- **Basis.** Cost and depreciation come from the tax ledger, after bonus and §179, and depreciation is at least the allowable amount. Buildings and land are split.
- **Related parties.** Every buyer is checked against owners, their families, and controlled entities. Related-party losses are disallowed and §1239 gains are ordinary, asset by asset.
- **Recapture first.** §1245 on all depreciation, §291 for corporations, all in the year of sale even on an installment sale.
- **Netting and lookback.** Casualty netting, then §1231 netting, then the prior five years' §1231 results, read from the returns themselves.
- **Rate layers and stock.** Unrecaptured §1250 gain on Schedule D, line 19, after the lookback; §1244 losses ordinary within the annual limit.
- **Forms.** Form 4797, line 1a agrees with the information returns, line 19 or 20b agrees with the return, and Schedule D, line 11 agrees with Form 4797.

:::tip[Exam Tips]

Simulations plant a familiar set of errors: a sales price copied from cash to seller, book basis instead of tax basis, a trade-in or casualty left off, recapture spread over installment payments, a building in Part I with no unrecaptured §1250 gain (individuals) or §291 amount (corporations), a lookback ignored, a §1244 loss treated as capital, and a sale to an owner reported like any other sale. Read the buyer's name on every sale and the prior years' §1231 results before you accept any character. Expect at least one message that is right as reported, such as a mortgage assumed by the buyer included in the price, and expect corrections to cascade: the lookback shrinks the 25% gain, a trade-in changes the new asset's basis, and a change in character changes how much of a capital loss carryover is used.

:::

---

## Summary {/* #summary */}

| Check | Rule applied in the exercises |
|---|---|
| Completeness | Trade-ins of personal property and casualties are dispositions; every Form 1099 ties to a line |
| Amount realized | Gross price, including liabilities assumed or paid off at closing, less selling expenses |
| Adjusted basis | Tax basis, reduced by depreciation allowed or allowable |
| §1245 | All depreciation recaptured, in the year of sale even on an installment sale |
| §1250 and §291 | No §1250 recapture on straight-line buildings; corporations treat 20% of the lesser of gain or depreciation as ordinary |
| Unrecaptured §1250 gain | Lesser of depreciation or gain, limited to the net §1231 gain and reduced first by the lookback |
| Lookback | Net §1231 gain is ordinary up to nonrecaptured §1231 losses of the prior 5 years |
| Related parties | §267 disallows losses; §1239 makes gain on depreciable property ordinary; compute asset by asset |
| §1244 | Ordinary loss up to \$50,000 (\$100,000 joint) a year; the rest is capital |
