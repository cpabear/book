---
uid: tcp-related-party-transactions
---

# Related Party Transactions

## Introduction {/* #introduction */}

Two people who share a household or a business can set prices between themselves at whatever level suits their tax returns. The Code responds with related party rules that look through the deal. A loss on a sale to a relative or a controlled company is disallowed. Gain on depreciable property sold to a controlled company becomes ordinary income. An interest-free loan is treated as if it carried interest. And an installment sale or like-kind exchange can be unwound if the related buyer resells too soon.

REG's [Gains and Losses](../../reg/property-transactions/gains-and-losses.md) chapter introduces the related party loss rule. TCP asks you to identify related parties, compute direct and constructive ownership, work out the result when property bought from a related party is later sold to an outsider, and calculate imputed interest. This chapter takes those tasks in that order and closes with planning points.

---

## Who Is Related {/* #who-is-related */}

### IRC §267(b) {/* #irc-267b */}

Section 267 is the main definition. Its list of related parties drives the loss disallowance rule and several other rules in this chapter.

| Relationship | Detail |
|---|---|
| **Family members** | Brothers and sisters (whole or half blood), spouse, ancestors (parents, grandparents), and lineal descendants (children, grandchildren) |
| **Individual and corporation** | The individual owns **more than 50%** of the value of the stock, directly or constructively |
| **Two corporations** | Members of the same controlled group, using a more-than-50% ownership test |
| **Corporation and partnership** | The same persons own more than 50% of the corporation's stock and more than 50% of the partnership's capital or profits |
| **Trusts** | A grantor and the trust's fiduciary; a fiduciary and a beneficiary of the same trust; fiduciaries of two trusts with the same grantor |
| **Tax-exempt organization** | The organization and a person who (with family) controls it |
| **Estates** | The executor and a beneficiary of the estate, except for a sale to satisfy a pecuniary bequest |

:::warning

Aunts, uncles, nieces, nephews, cousins, and in-laws are **not** related parties under §267. The family definition is narrower than most people expect, and the exam tests it.

:::

Section 267 also has a **matching rule** for expenses. When an accrual-method payer owes a deductible amount, such as salary or interest, to a related cash-method payee, the payer cannot deduct it until the payee includes it in income.

The rule matters most for year-end bonuses. An accrual-method employer normally deducts a bonus that is fixed by year-end and paid within 2½ months after it in the year it accrues, but not when the employee is related.

> **Example:** Bear Co., an accrual-method, calendar-year corporation, accrues year-end bonuses of \$50,000 to Derek, who owns all of its stock, and \$30,000 to an unrelated manager. Both bonuses are fixed on December 31, 2026, and paid on February 15, 2027, and both employees use the cash method. Bear deducts the manager's bonus in 2026, but Derek's only in 2027, the year Derek reports it.

<MultipleChoice>

Kodiak Corp., an accrual-method, calendar-year C corporation, accrues the following 2026 bonuses, all fixed on December 31, 2026, and paid on March 1, 2027, to cash-method employees:

| Employee | Stock owned directly | Bonus |
|---|---:|---:|
| Harper, president | 45% | \$60,000 |
| Harper's husband, sales manager | 10% | 20,000 |
| Plant manager, unrelated to the owners | 0% | 40,000 |

Unrelated investors own the other 45% of Kodiak's stock. What amount of these bonuses may Kodiak deduct for 2026?

- \$0
  > This defers every bonus until it is paid. An unrelated employee's bonus that is fixed at year-end and paid within 2½ months is deductible in the year it accrues.
- [o] \$40,000
  > Only the plant manager's bonus is deductible for 2026. Harper and her husband each own 55% counting the other's shares, so their bonuses wait until 2027.
- \$60,000
  > This defers Harper's bonus but not her husband's. He owns 10% directly and 45% through his wife, so he is related to Kodiak too.
- \$120,000
  > This treats Harper and her husband as unrelated because neither owns more than 50% directly. Constructive ownership counts.

Under the §267 matching rule, an accrual-method payer cannot deduct an amount owed to a related cash-method payee until the payee includes it in income. Each spouse owns more than 50% of Kodiak counting the other's shares (45% + 10% = 55%), so the \$80,000 of bonuses to Harper and her husband is deductible in 2027, when they report it. The plant manager is unrelated, and that bonus was fixed at year-end and paid within 2½ months, so Kodiak deducts it for 2026.

</MultipleChoice>

### IRC §707(b): Partnerships {/* #irc-707b-partnerships */}

Section 707(b) applies the same idea to partnerships. A loss on a sale between a partnership and a partner who owns **more than 50%** of its capital or profits (directly or constructively) is disallowed, and so is a loss between two partnerships in which the same persons own more than 50%. Gain on a sale between those parties is ordinary income if the property is not a capital asset in the buyer's hands.

<MultipleChoice>

Morgan owns a 60% capital and profits interest in Kodiak Partners. In 2027, Kodiak sells Morgan two parcels of land it has held as investments for several years, each at its fair market value. Parcel A, with a basis of \$100,000, sells for \$250,000, and Morgan will subdivide it into lots to sell to customers. Parcel B, with a basis of \$140,000, sells for \$100,000, and Morgan will hold it as an investment. What amounts of ordinary income and deductible loss does Kodiak Partners recognize on the sales, respectively?

- \$0; \$0
  > This treats Parcel A's gain as capital gain because the land was a capital asset to the partnership. Under §707(b), the character depends on what the property is in the buyer's hands.
- \$0; \$40,000
  > This treats both sales as if Morgan were an unrelated buyer. A partner who owns more than 50% of the capital or profits is related to the partnership.
- [o] \$150,000; \$0
  > Parcel A will be inventory in Morgan's hands, so the gain on a sale to a more-than-50% partner is ordinary, and the loss on Parcel B is disallowed.
- \$150,000; \$40,000
  > This makes the gain ordinary but deducts the loss. A loss on a sale between a partnership and a more-than-50% partner is disallowed.

Morgan's 60% interest makes her and Kodiak related under §707(b). Parcel A is not a capital asset in Morgan's hands, because she will hold it for sale to customers, so Kodiak's \$150,000 gain is ordinary income. Parcel B's \$40,000 loss is disallowed. Morgan's basis in Parcel B is her \$100,000 cost, and if she later sells it at a gain, the disallowed loss can reduce that gain, as under §267.

</MultipleChoice>

### Constructive Ownership Under §267(c) {/* #constructive-ownership-under-267c */}

The more-than-50% tests count shares a taxpayer owns **directly** and shares the taxpayer is treated as owning **constructively** through family members and entities.

| Rule | How It Works |
|---|---|
| **Entity to owner** | Stock owned by a corporation, partnership, estate, or trust is treated as owned proportionately by its shareholders, partners, or beneficiaries |
| **Family** | An individual is treated as owning the stock owned by his or her family: siblings, spouse, ancestors, and lineal descendants |
| **Partner** | An individual who owns stock in a corporation (other than through family attribution) is also treated as owning the stock owned by his or her partners |
| **No double family attribution** | Stock attributed to someone under the family or partner rule cannot be attributed again under those rules. Stock attributed from an entity is treated as actually owned, so it can be attributed again. |

The stock redemption rules use a different set of attribution rules, §318, covered in [Tax Planning for C Corporations](/tcp/entity-tax-planning/tax-planning-for-c-corporations). Its family group (spouse, children, grandchildren, and parents) leaves out siblings and grandparents, and it adds attribution from owners to entities. Use §267(c) for related party sales and §318 for redemptions.

<MultipleChoice>

Panda Industries has 1,000 shares of stock outstanding, owned as follows:

| Owner | Shares |
|---|---:|
| Casey | 200 |
| Casey's grandfather | 100 |
| Reese, Casey's partner in Kodiak Partners | 250 |
| Reese's wife | 150 |
| Unrelated investors | 300 |

Kodiak Partners owns no Panda stock. Under §267(c), what percentage of Panda's stock is Casey treated as owning?

- 20%
  > This counts only Casey's own shares. Casey is also treated as owning the shares of his family and, because he owns stock directly, of his partner.
- 30%
  > This leaves out Reese's shares. An individual who owns stock other than through family attribution is treated as owning the stock owned by his partners.
- 45%
  > This leaves out the grandfather's shares, as the §318 family rules would. Section 267 counts all ancestors as family.
- [o] 55%
  > Casey owns 20% directly, 10% through his grandfather, and 25% through his partner, Reese. The shares of Reese's wife reach Reese only by family attribution, so they cannot pass on to Casey.

Casey owns 200 shares directly. Family attribution adds his grandfather's 100 shares, because §267 counts all ancestors. Because Casey owns stock himself, not just through family attribution, the partner rule adds the 250 shares owned by Reese. Reese is treated as owning his wife's 150 shares, but stock attributed under the family rule cannot be attributed again under the family or partner rule. Casey owns 550 shares, or 55%, so he and Panda are related parties.

</MultipleChoice>

---

## Direct and Indirect Ownership Calculations {/* #direct-and-indirect-ownership-calculations */}

**Direct ownership** is simply the shares held in the taxpayer's own name. If Kai owns 300 of the 1,000 outstanding shares of Panda Industries, Kai's direct ownership is 30%. To test whether a taxpayer is related to a corporation, add constructive ownership to that figure and compare the total with 50%.

### Family Attribution {/* #family-attribution */}

> **Example:** Alex owns 25% of Polar Inc. Alex's spouse, Dana, owns 30%.
>
> | Source | Ownership |
> |---|---|
> | Alex (direct) | 25% |
> | Attributed from spouse Dana | 30% |
> | **Total** | **55%** |
>
> Because Alex's total exceeds 50%, Alex and Polar Inc. are related parties. A loss on a sale between them is disallowed.

Family attribution includes siblings under §267, and the no-double-attribution limit stops the chain after one step.

> **Example:** Taylor owns 30% of Honey Entertainment, and Taylor's brother Drew owns 25%. Taylor is treated as owning Drew's shares, for a total of 55%, so Taylor and Honey Entertainment are related. Taylor's spouse is treated as owning Taylor's 30%, but not Drew's 25%: those shares reached Taylor through family attribution and cannot be passed along again, and a brother-in-law is not family.

<MultipleChoice>

Honey Entertainment has 1,000 shares of stock outstanding, owned as follows:

| Owner | Shares |
|---|---:|
| Rowan | 100 |
| Taylor, Rowan's husband | 300 |
| Drew, Taylor's brother | 250 |
| Blair, Rowan's sister | 150 |
| Unrelated investors | 200 |

Under §267(c), what percentage of Honey's stock is Rowan treated as owning?

- 10%
  > This counts only Rowan's own shares. Under §267(c), she is also treated as owning the shares of her family members.
- 40%
  > This leaves out Blair's shares, as the §318 family rules would. Section 267 counts brothers and sisters as family.
- [o] 55%
  > Rowan owns 10% directly and is treated as owning her husband's 30% and her sister's 15%. Drew is her brother-in-law, not family.
- 80%
  > This adds Drew's 25% by attributing it to Taylor and then on to Rowan. Stock attributed under the family rule cannot be attributed again, and a brother-in-law is not family.

Under §267(c), an individual is treated as owning the stock of a spouse, siblings, ancestors, and lineal descendants. Rowan owns 100 shares and is treated as owning Taylor's 300 and Blair's 150, 550 shares or 55% in all, so a loss on a sale between Rowan and Honey would be disallowed. Drew's shares are attributed to Taylor, his brother, but they cannot be passed on to Rowan, and in-laws are not family.

</MultipleChoice>

### Entity Attribution {/* #entity-attribution */}

> **Example:** Priya owns a 60% capital and profits interest in Kodiak Partners. Kodiak Partners owns 400 of the 1,000 outstanding shares of Grizzly Inc. (40%), and Priya owns another 30% of Grizzly Inc. directly.
>
> | Source | Ownership of Grizzly Inc. |
> |---|---|
> | Priya (direct) | 30% |
> | Attributed from Kodiak Partners (60% × 40%) | 24% |
> | **Total** | **54%** |
>
> Priya and Grizzly Inc. are related parties (54% > 50%).

<MultipleChoice>

Panda Industries has 1,000 shares of stock outstanding. Logan owns 300 shares, and his wife, Priya, owns 100. Priya also owns a 60% capital and profits interest in Kodiak Partners, which owns 400 shares of Panda. Unrelated investors own the other 200 shares. Under §267(c), what percentage of Panda's stock is Logan treated as owning?

- 30%
  > This counts only Logan's own shares. He is also treated as owning his wife's shares, including those attributed to her.
- 40%
  > This attributes Priya's own shares to Logan but not the shares she owns through Kodiak. Stock attributed from an entity is treated as actually owned, so it passes on to family.
- [o] 64%
  > Logan owns 30% directly, 10% through Priya's own shares, and 24% (60% × 40%) that Priya owns through Kodiak, which can be attributed again to him.
- 80%
  > This attributes all of Kodiak's 40% instead of Priya's 60% share of it. Entity attribution is proportionate.

Kodiak's 400 shares are attributed proportionately to its partners, so Priya is treated as owning 60% × 40% = 24% in addition to her own 10%. Stock attributed from an entity counts as actually owned and can be attributed again, so Logan, as Priya's husband, is treated as owning her 34%. With his own 30%, Logan owns 64% and is related to Panda. Only stock that reaches someone through the family or partner rule is barred from a second round.

</MultipleChoice>

### Chains of Ownership {/* #chains-of-ownership */}

> **Example:** Sam owns 80% of Cub Entertainment, which owns 70% of Sloth Security. Sam's spouse, Robin, owns another 10% of Sloth Security.
>
> | Source | Ownership of Sloth Security |
> |---|---|
> | Sam (direct) | 0% |
> | Attributed from Cub Entertainment (80% × 70%) | 56% |
> | Attributed from spouse Robin | 10% |
> | **Total** | **66%** |
>
> Sam and Sloth Security are related. Cub Entertainment and Sloth Security are also related to each other, as members of the same controlled group (Cub owns more than 50% of Sloth).

The same tests apply to partnerships, using the greater of the capital interest or the profits interest.

:::tip[Exam Tip]

When a question gives a chain of ownership percentages, **multiply through** the chain for entity attribution, but **add in full** for family attribution: all of a family member's shares are attributed, not a proportion of them.

:::

<MultipleChoice>

Polar Inc. has 1,000 shares of stock outstanding, owned as follows:

| Owner | Shares |
|---|---:|
| Alex | 200 |
| Blake, Alex's brother | 150 |
| Alex's uncle | 100 |
| Kodiak Partners, in which Alex has a 40% capital and profits interest | 300 |
| Unrelated individuals | 250 |

None of Alex's partners in Kodiak owns Polar stock directly. Under the §267 constructive ownership rules, what percentage of Polar's stock does Alex own?

- 32%
  > This leaves out Blake's shares, as the §318 family rules would. Section 267 counts brothers and sisters as family.
- [o] 47%
  > Alex owns 20% directly, 15% through his brother, and 12% (40% × 30%) through Kodiak Partners. His uncle's shares are not attributed to him.
- 57%
  > This attributes the uncle's 10% to Alex. Aunts, uncles, nieces, nephews, and cousins are not family under §267.
- 65%
  > This attributes all of Kodiak's 30% to Alex. Entity attribution is proportionate, so Alex is treated as owning 40% of Kodiak's shares.

Alex owns 20% directly. Family attribution adds all of his brother's 15%, and entity attribution adds his proportionate share of the partnership's stock, 40% × 30% = 12%, for a total of 47%. The uncle is not a family member under §267. Because 47% is not more than 50%, Alex and Polar are not related parties, and §267 would not disallow a loss on a sale between them.

</MultipleChoice>

---

## Loss Disallowance (IRC §267(a)(1)) {/* #loss-disallowance-irc-267a1 */}

### The Basic Rule {/* #the-basic-rule */}

When a taxpayer sells or exchanges property **at a loss** to a related party, the loss is **disallowed**. The seller cannot deduct it now, later, or as a carryforward. The rule applies even when the sale is at fair market value and has a good business reason. One exception: a loss on a sale between two corporations in the same controlled group is deferred rather than disallowed, and the seller deducts it when the property leaves the group (§267(f)).

The **buyer** gets a limited benefit. The buyer's basis is what it paid, but if the buyer later sells the property to an **unrelated** party at a gain, the seller's disallowed loss can reduce that gain.

<MultipleChoice>

Polar Inc. owns 80% of the stock of Grizzly Inc., so the two corporations are members of the same controlled group. In 2026, Polar sells Grizzly land with an adjusted basis of \$500,000 for its \$420,000 fair market value. In 2027, Grizzly sells the land to an unrelated buyer for \$450,000. Which of the following describes the treatment of Polar's \$80,000 loss?

- [o] Polar recognizes it in 2027, when Grizzly sells the land
  > A loss on a sale between members of a controlled group is deferred, not disallowed, and the seller recognizes it when the property leaves the group.
- Polar recognizes it in 2026, the year of the sale
  > This treats the sale as allowed because it was at fair market value. Polar and Grizzly are members of the same controlled group, so the loss is deferred.
- Grizzly uses it to reduce its own gain on the 2027 sale of the land
  > This applies the rule for a disallowed loss, which the buyer can use to reduce a later gain. Within a controlled group, the loss is deferred rather than disallowed, so it stays with Polar.
- Neither corporation can ever recognize it
  > This treats the loss as permanently disallowed. Between members of a controlled group, it is only deferred until the property leaves the group.

Section 267 generally disallows a loss on a sale to a related party, but under §267(f) a loss on a sale between two corporations in the same controlled group is deferred instead. Polar recognizes the \$80,000 loss in 2027, when Grizzly sells the land outside the group. Because the loss stays with Polar, Grizzly recognizes its own \$30,000 gain (\$450,000 - \$420,000) in full.

</MultipleChoice>

### Three Possible Outcomes on a Later Sale {/* #three-possible-outcomes-on-a-later-sale */}

| Buyer's Later Sale | Tax Treatment |
|---|---|
| **1. Gain larger than the disallowed loss** | Recognize the gain **minus** the disallowed loss |
| **2. Gain equal to or smaller than the disallowed loss** | Recognize **no gain and no loss**; the unused part of the disallowed loss is gone |
| **3. Loss** | Recognize only the buyer's own loss; the disallowed loss provides no benefit |

The rule applies to any property. The wash sale rule (§1091), by contrast, applies only to stock and securities, and under current law it does not reach digital assets, such as bitcoin, that are not securities. Selling cryptocurrency at a loss on an exchange and buying it back is not a wash sale, but selling it at a loss directly to a related party produces a disallowed §267 loss.

<MultipleChoice>

In December 2026, Drew, who is not a dealer in securities or digital assets, sells the following property at a loss. Which of the losses can Drew recognize for 2026?

- [o] The loss on bitcoin sold on an exchange and bought back four days later
  > The wash sale rule applies only to stock and securities, and bitcoin is neither, so buying it back does not disallow the loss.
- The loss on Polar stock sold on an exchange and bought back four days later
  > Buying identical stock back within 30 days makes this a wash sale, so the loss is disallowed and added to the basis of the new shares.
- The loss on bitcoin sold to his brother at fair market value
  > This treats digital assets as outside §267 as well as the wash sale rule. Section 267 applies to any property, so a loss on a sale to a brother is disallowed.
- The loss on Polar stock sold to his brother at fair market value
  > A brother is a related party under §267, so the loss is disallowed, even though the sale was at fair market value.

Section 267 disallows a loss on a sale to a related party, such as a brother, whatever the property and whatever the price. The wash sale rule disallows a loss on stock or securities when substantially identical ones are bought within 30 days before or after the sale, but under current law it does not reach digital assets, such as bitcoin, that are not securities. Only the loss on the bitcoin sold on the exchange is recognized. The wash sale loss is added to the basis of the new Polar shares, and the losses on the sales to the brother can only reduce his gain if he later sells the property at a gain.

</MultipleChoice>

### Scenario 1: Gain Exceeds the Disallowed Loss {/* #scenario-1-gain-exceeds-the-disallowed-loss */}

> **Example:** Derek owns 100% of Bear Co. He sells land with a basis of \$100,000 to Bear Co. for \$70,000. Derek's \$30,000 loss is disallowed, and Bear Co.'s basis in the land is its \$70,000 cost.
>
> Bear Co. later sells the land to an unrelated buyer for \$120,000:
>
> | Item | Amount |
> |---|---|
> | Amount realized | \$120,000 |
> | Bear Co.'s basis | (\$70,000) |
> | Realized gain | \$50,000 |
> | Less: Derek's disallowed loss | (\$30,000) |
> | **Recognized gain** | **\$20,000** |

### Scenario 2: Gain Is Less Than the Disallowed Loss {/* #scenario-2-gain-is-less-than-the-disallowed-loss */}

> **Example:** Same facts, but Bear Co. sells the land for \$90,000. Its \$20,000 realized gain is fully offset by \$20,000 of the disallowed loss, so Bear Co. recognizes **no gain and no loss**. The remaining \$10,000 of the disallowed loss is permanently lost.

### Scenario 3: Loss on the Later Sale {/* #scenario-3-loss-on-the-later-sale */}

> **Example:** Same facts, but Bear Co. sells the land for \$60,000. Bear Co. recognizes its own \$10,000 loss (\$60,000 - \$70,000). Derek's \$30,000 disallowed loss provides no benefit, because it can only reduce a gain, never create or increase a loss.

:::tip[Exam Tip]

Think of the disallowed loss as a coupon the buyer holds. It can **reduce a gain** on a later sale to an unrelated party, but it can never create or increase a loss. If the buyer sells at a loss, the coupon expires worthless.

:::

<MultipleChoice>

In 2025, Kai sold shares of Sloth Security stock with a basis of \$50,000 to his sister, Sasha, for their \$35,000 fair market value. In 2027, Sasha sells the shares to an unrelated buyer for \$28,000. What amount of loss does Sasha recognize on the 2027 sale?

- \$0
  > This treats property bought from a related party as unable to produce any loss. The buyer always recognizes her own loss; only the seller's disallowed loss is lost.
- [o] \$7,000
  > Sasha's basis is her \$35,000 cost, so she recognizes her own \$7,000 loss. Kai's disallowed loss can only reduce a gain, so it does not add to her loss.
- \$15,000
  > This is Kai's disallowed loss. It never becomes deductible by either party when the buyer later sells at a loss.
- \$22,000
  > This adds Kai's \$15,000 disallowed loss to Sasha's own loss, which is the same as using Kai's \$50,000 basis. The disallowed loss can reduce a later gain but never create or increase a loss.

Siblings are related under §267, so Kai's \$15,000 loss (\$35,000 - \$50,000) was disallowed. Sasha's basis is her \$35,000 cost. When she sells for \$28,000, she recognizes her own \$7,000 capital loss. Kai's disallowed loss could have reduced a gain on her sale, but it cannot increase a loss, so it is gone for good.

</MultipleChoice>

### Putting the Steps Together {/* #putting-the-steps-together */}

> **Example:** Jordan owns 40% of Ursa Security, and Jordan's mother owns another 20%. Jordan sells investment land with a basis of \$80,000 to Ursa Security for \$55,000. Two years later, Ursa Security sells the land to an unrelated buyer for \$72,000.
>
> - **Related?** Jordan owns 40% directly and 20% through family attribution from a parent, a total of 60%. Yes.
> - **Jordan's loss:** \$55,000 - \$80,000 = (\$25,000), disallowed. Ursa Security's basis is \$55,000.
> - **Ursa Security's later sale:** \$72,000 - \$55,000 = \$17,000 of realized gain. That is less than the \$25,000 disallowed loss, so Ursa Security recognizes \$0. The remaining \$8,000 of disallowed loss is gone for good.

<MultipleChoice>

Riley owns 45% of the stock of Bear Co., and Riley's grandfather owns 10%; unrelated investors own the rest. In 2025, Riley sold investment land with an adjusted basis of \$140,000 to Bear Co. for its \$110,000 FMV. In 2027, Bear Co. sells the land to an unrelated buyer for \$165,000. What amount of loss can Riley deduct for 2025, and what amount of gain does Bear Co. recognize in 2027, respectively?

- [o] \$0; \$25,000
  > Riley is related to Bear Co. (55% with the grandfather's shares), so the \$30,000 loss is disallowed. Bear's \$55,000 gain is reduced by the disallowed loss to \$25,000.
- \$0; \$55,000
  > This disallows Riley's loss but forgets that the buyer can use it. The disallowed loss reduces Bear's gain on a later sale to an unrelated party.
- \$30,000; \$25,000
  > This lets Riley deduct the loss and also lets Bear use it, counting it twice. A loss disallowed to the seller is available only to reduce the buyer's later gain.
- \$30,000; \$55,000
  > This treats Riley and Bear as unrelated. A grandparent is an ancestor, so the grandfather's 10% is attributed to Riley, for 55% in all.

Riley owns 45% directly and 10% through family attribution from an ancestor, 55% in all, so Riley and Bear Co. are related under §267, and Riley's \$30,000 loss (\$110,000 - \$140,000) is disallowed. Bear Co.'s basis is its \$110,000 cost, so its realized gain in 2027 is \$165,000 - \$110,000 = \$55,000. Because the gain exceeds the disallowed loss, Bear recognizes \$55,000 - \$30,000 = \$25,000.

</MultipleChoice>

---

## Gain Recharacterization: Capital to Ordinary (IRC §1239) {/* #gain-recharacterization-capital-to-ordinary-irc-1239 */}

### The Rule {/* #the-rule */}

Without a special rule, an owner could sell an appreciated building to his own corporation, pay tax on a capital gain, and let the corporation depreciate the stepped-up basis against ordinary income. **Section 1239** stops that: when property is sold between related persons and is **depreciable in the buyer's hands**, all of the seller's gain is **ordinary income**.

| Requirement | Detail |
|---|---|
| **Sale at a gain** | §1239 does not apply to losses (§267 handles those) |
| **Depreciable property** | The property is depreciable **by the buyer** |
| **Related persons** | Under §1239's own definition, below |

<MultipleChoice>

Kai owns 80% of the stock of Panda Industries Inc. and 70% of the stock of Polar Inc.; unrelated investors own the rest of each. In 2027, Panda sells Polar a warehouse, excluding land, for \$650,000, and Polar will depreciate it in its business. Panda's cost for the building was \$500,000, and it has claimed \$200,000 of straight-line depreciation. What amount of Panda's gain on the building is ordinary income?

- \$40,000
  > This is the §291 amount, 20% of the depreciation, which would apply on a sale to an unrelated buyer. Here the buyer is related.
- \$70,000
  > This applies the §291 percentage to the whole gain. Section 291 uses the lesser of the gain or the depreciation, and in any case §1239 governs this sale.
- \$200,000
  > This treats the depreciation as fully recaptured, as §1245 would. Section 1239 goes further and makes the whole gain ordinary.
- [o] \$350,000
  > Panda and Polar are both controlled by Kai, so they are related persons under §1239, and the building is depreciable in Polar's hands. All of the gain is ordinary.

Panda's adjusted basis is \$500,000 - \$200,000 = \$300,000, so its gain is \$350,000. Two entities controlled by the same person are related under §1239, and Kai owns more than 50% of each. Because the building will be depreciable by Polar, the entire gain, including the \$150,000 of appreciation above Panda's cost, is ordinary income. Without §1239, only the \$40,000 §291 amount would be ordinary, and the other \$310,000 would be §1231 gain.

</MultipleChoice>

### Related Persons Under §1239 {/* #related-persons-under-1239 */}

| Relationship | §1239 Applies? |
|---|---|
| A person and a **controlled entity**: more than 50% of the value of a corporation's stock, or of a partnership's capital or profits, counting constructive ownership | Yes |
| Two entities controlled by the same person | Yes |
| A taxpayer and a trust in which the taxpayer or the taxpayer's spouse is a beneficiary (other than a remote contingent interest) | Yes |
| An executor and a beneficiary of the estate (except for a pecuniary bequest) | Yes |
| Siblings, parents, or children selling directly to each other | No |
| Spouses | Not needed: transfers between spouses are nontaxable under §1041 |

:::info

Control is measured with the §267(c) attribution rules (other than the partner rule). A parent who sells depreciable property to a corporation owned entirely by the parent's child is selling to a controlled entity, because the parent constructively owns the child's shares.

:::

> **Example:** Quinn owns 100% of Salmon Entertainment and sells it a building for \$500,000. Quinn's adjusted basis is \$350,000, and Salmon Entertainment will depreciate the building in its business. Without §1239, much of the \$150,000 gain could have been §1231 gain taxed at capital gain rates. Because the buyer is Quinn's controlled entity and the building is depreciable in its hands, the entire **\$150,000 gain is ordinary income**.

> **Example:** Ellis sells a business computer (cost \$6,000, adjusted basis \$2,000) to Ellis's sibling, Lee, for \$5,000, and Lee uses it in a sole proprietorship. Siblings are related under §267 but **not** under §1239, because no entity is involved. The \$3,000 gain keeps its normal character, which here is ordinary income anyway under §1245, because it is less than the \$4,000 of depreciation taken.

<MultipleChoice>

Harper owns 20% of the stock of Kodiak Corp., and Harper's son owns 35%; unrelated investors own the rest. Harper sells Kodiak a building and its land that she had used in her sole proprietorship, and Kodiak will use the building in its business. The price allocates \$330,000 to the building, whose adjusted basis is \$210,000 after \$90,000 of straight-line depreciation, and \$70,000 to the land, which equals its basis. What amount of ordinary income does Harper recognize on the sale?

- \$0
  > This treats Kodiak as unrelated, so the gain is §1231 gain with no §1250 recapture. Harper's son's shares are attributed to her, giving her 55% of Kodiak.
- \$18,000
  > This applies §291, which makes 20% of the depreciation ordinary only when a corporation sells real property. Harper is an individual, and §1239 applies in any case.
- \$90,000
  > This treats the part of the gain that reflects depreciation as ordinary. For an individual that part is unrecaptured §1250 gain, still capital, but here §1239 makes the whole gain ordinary.
- [o] \$120,000
  > Harper owns 55% of Kodiak counting her son's shares, so Kodiak is her controlled entity, and §1239 makes the entire \$120,000 gain on the depreciable building ordinary.

Section 1239 measures control with the §267(c) attribution rules: Harper owns 20% directly and 35% through her son, 55% in all, so Kodiak is her controlled entity. The building is depreciable in Kodiak's hands, so all of Harper's \$330,000 - \$210,000 = \$120,000 gain on it is ordinary income, not §1231 gain. The land produces no gain or loss, and §1239 would not reach it anyway, because land is not depreciable.

</MultipleChoice>

<MultipleChoice>

Priya owns 20% of the stock of Grizzly Inc. Kendall, Priya's partner in Kodiak Partners but not a family member, owns 35%; unrelated investors own the rest, and Kodiak Partners owns no Grizzly stock. Priya sells Grizzly two assets she has used in her sole proprietorship: land, at a \$30,000 loss, and a building that Grizzly will depreciate, at a \$100,000 gain. Priya has claimed \$60,000 of straight-line depreciation on the building. What amount of loss can Priya deduct, and what amount of ordinary income does she recognize, respectively?

- [o] \$0; \$0
  > The partner rule gives Priya 55% for §267, so the loss is disallowed. Section 1239 ignores the partner rule, so at 20% Grizzly is not her controlled entity, and the gain stays §1231 gain.
- \$0; \$60,000
  > This treats the depreciation as recaptured. A building depreciated straight-line has no §1250 recapture; for an individual, that part of the gain is unrecaptured §1250 gain.
- \$0; \$100,000
  > This uses the partner rule for §1239 as well. Control under §1239 is measured without the partner rule, so Priya owns only 20%.
- \$30,000; \$0
  > This ignores the partner rule for §267. Priya owns stock directly, so she is treated as owning the stock of her partner, 55% in all.

For §267, an individual who owns stock directly is treated as owning the stock owned by his or her partners, so Priya owns 20% + 35% = 55% of Grizzly, and her \$30,000 loss on the land is disallowed. Section 1239 measures control with the §267(c) rules other than the partner rule, so Priya owns only 20%, Grizzly is not her controlled entity, and §1239 does not apply. Her \$100,000 gain on the building has no §1250 recapture, so it is §1231 gain, of which \$60,000 is unrecaptured §1250 gain.

</MultipleChoice>

---

## Imputed Interest (IRC §7872 and §1274) {/* #imputed-interest-irc-7872-and-1274 */}

### Overview {/* #overview */}

When related parties make a loan or a seller-financed sale at a **below-market** interest rate, or with no interest at all, the Code **imputes** interest at the **applicable federal rate (AFR)**. Without this rule, a parent could make a large interest-free loan instead of a taxable gift, and a seller could raise the price and drop the interest, converting ordinary interest into capital gain.

### Applicable Federal Rates {/* #applicable-federal-rates */}

The IRS publishes AFRs monthly in three categories:

| Loan Term | AFR Category |
|---|---|
| 3 years or less (and demand loans) | Short-term AFR |
| More than 3 years, up to 9 years | Mid-term AFR |
| More than 9 years | Long-term AFR |

A question will give you the rate. You need to know which category applies and how to compute the imputed interest.

### Below-Market Loans (IRC §7872) {/* #below-market-loans-irc-7872 */}

Section 7872 treats the lender as if it charged the AFR and then transferred the forgone interest to the borrower, who paid it back as interest. What that deemed transfer is called depends on the relationship:

| Loan Type | Deemed Transfer to the Borrower | Deemed Interest |
|---|---|---|
| **Gift loan** (for example, parent to child) | A **gift** from lender to borrower | Interest income to the lender; possibly deductible by the borrower |
| **Compensation-related loan** (employer to employee) | **Compensation** to the employee, deductible by the employer | Interest income to the employer |
| **Corporation-to-shareholder loan** | A **dividend** to the shareholder (to the extent of E&P) | Interest income to the corporation |
| **Shareholder-to-corporation loan** | A **contribution to capital** by the shareholder | Interest income to the shareholder; interest expense for the corporation |
| **Tax avoidance loan** | Depends on the facts | Interest income to the lender |

For a **demand loan** (payable whenever the lender asks), imputed interest is computed each year:

$$
\text{Imputed Interest} = \text{Loan Principal} \times (\text{AFR} - \text{Stated Rate})
$$

For a **term loan** (with a fixed repayment date) that is not a gift loan, the lender is treated as transferring, on the date of the loan, the excess of the amount loaned over the **present value** of the required payments, discounted at the AFR. That excess is then treated as original issue discount, interest that accrues over the term of the loan. A gift term loan is taxed like a demand loan for income tax purposes, but for gift tax purposes the gift is that same up-front excess.

> **Example:** On January 1, Pat lends \$200,000 to Pat's adult child Jamie as a demand loan at 1% interest. The short-term AFR is 5%.
>
> | Item | Amount |
> |---|---|
> | Loan principal | \$200,000 |
> | AFR minus stated rate | 5% - 1% = 4% |
> | **Imputed interest** | **\$8,000** |
>
> - Pat is treated as making an **\$8,000 gift** to Jamie (which may be covered by the annual gift tax exclusion).
> - Jamie is treated as paying **\$8,000 of interest** to Pat, deductible only if it qualifies (for example, as investment interest or home mortgage interest).
> - Pat reports **\$10,000 of interest income**: the \$2,000 actually received plus the \$8,000 imputed.

<MultipleChoice>

On January 1, 2027, Bear Co., a C corporation with ample earnings and profits, lends \$250,000 to Jordan, who owns 70% of its stock, as an interest-free demand loan. The loan is outstanding all year. The applicable federal rates for 2027 are 4% short-term, 5% mid-term, and 6% long-term; ignore compounding. By what amount does the loan increase Bear's 2027 taxable income?

- \$0
  > This treats the forgone interest as deductible by Bear, as it would be on a loan to an employee. On a loan to a shareholder, the deemed transfer is a dividend, which Bear cannot deduct.
- [o] \$10,000
  > Bear is treated as receiving \$10,000 of interest at the short-term rate, and the matching deemed dividend to Jordan is not deductible.
- \$12,500
  > This uses the mid-term rate. A demand loan uses the short-term AFR.
- \$20,000
  > This counts the deemed dividend as income to Bear as well. Bear pays the dividend, so only the interest is income to it.

A corporation-to-shareholder loan of more than \$10,000 at below the AFR is recast. For a demand loan, the forgone interest is computed each year at the short-term AFR: \$250,000 × 4% = \$10,000. Bear is treated as paying Jordan a \$10,000 dividend, which it cannot deduct, and Jordan as paying it back as interest, which is income to Bear, so Bear's taxable income rises by \$10,000. Jordan reports a \$10,000 dividend and \$10,000 of interest expense, deductible only if it qualifies, for example as investment interest.

</MultipleChoice>

<MultipleChoice>

On January 1, 2027, Riley, who owns 60% of the stock of Grizzly Inc., lends Grizzly \$300,000 as an interest-free demand loan to help it buy equipment. The loan is outstanding all year. The applicable federal rates for 2027 are 4% short-term, 5% mid-term, and 6% long-term; ignore compounding. What amount of interest income does Riley report for 2027, and by what amount does the loan increase her basis in her Grizzly stock, respectively?

- \$0; \$0
  > This treats §7872 as reaching only loans to shareholders, employees, and family members. A below-market loan from a shareholder to her corporation is recast too.
- \$0; \$12,000
  > This records the contribution to capital but not the interest. Grizzly is treated as paying the forgone interest back to Riley, which is interest income to her.
- \$12,000; \$0
  > This reports the interest but treats the deemed transfer as a gift or an expense. On a loan from a shareholder to the corporation, it is a contribution to capital, which increases her stock basis.
- [o] \$12,000; \$12,000
  > Riley is treated as contributing the \$12,000 of forgone interest to Grizzly's capital, which adds to her stock basis, and Grizzly as paying it back to her as interest.

A demand loan's forgone interest is computed each year at the short-term AFR: \$300,000 × 4% = \$12,000. On a shareholder-to-corporation loan, the shareholder is treated as transferring that amount to the corporation as a contribution to capital, which increases the basis of her stock, and the corporation as paying it back as interest. Riley reports \$12,000 of interest income, and Grizzly deducts \$12,000 of interest expense.

</MultipleChoice>

### De Minimis Exceptions {/* #de-minimis-exceptions */}

| Exception | Threshold | Condition |
|---|---|---|
| **Gift loans between individuals** | Total outstanding loans between the two of **\$10,000 or less** | No imputed interest, unless the loan is used to buy or carry income-producing assets |
| **Gift loans between individuals: investment income cap** | Total outstanding loans of **\$100,000 or less** | Imputed interest is limited to the borrower's **net investment income** for the year, and is treated as **\$0** if that income is \$1,000 or less; not available if tax avoidance is a principal purpose |
| **Compensation-related and corporation-shareholder loans** | Total outstanding loans of **\$10,000 or less** | No imputed interest, unless tax avoidance is a principal purpose |

> **Example:** Morgan lends \$8,000 interest-free to his son Casey, who uses it for living expenses. Because total gift loans between them do not exceed \$10,000 and the money is not used for income-producing assets, no interest is imputed.

> **Example:** Harper lends \$60,000 interest-free to her daughter Reese, whose net investment income for the year is \$750. The loan exceeds \$10,000 but not \$100,000, so imputed interest is capped at Reese's net investment income. Because that income is \$1,000 or less, it is treated as \$0, and no interest is imputed this year.

<MultipleChoice>

On January 1, 2027, Pat lends \$90,000 to Pat's daughter, Jamie, as a demand loan at 1% interest, and Jamie pays the \$900 of interest on December 31. Jamie uses the money toward a home. The short-term AFR is 5% for all of 2027; ignore compounding. Jamie's net investment income for 2027 is \$1,800, and the loan has no tax avoidance purpose. What amount of interest income does Pat report for 2027?

- \$900
  > This reports only the interest Jamie paid. The loan exceeds \$10,000, so interest at the AFR is imputed, limited by Jamie's net investment income.
- \$1,800
  > This is the imputed interest alone. Pat also reports the \$900 of interest Jamie actually paid.
- [o] \$2,700
  > Pat reports the \$900 actually paid plus \$1,800 of imputed interest: the \$3,600 of forgone interest, capped at Jamie's \$1,800 of net investment income.
- \$4,500
  > This imputes the full \$3,600 of forgone interest. For a gift loan of \$100,000 or less, imputed interest is limited to the borrower's net investment income.

Forgone interest is \$90,000 × (5% - 1%) = \$3,600. Because this gift loan between individuals is more than \$10,000 but not more than \$100,000, the imputed interest is limited to Jamie's net investment income of \$1,800, which is more than \$1,000, so the limit does not reduce it to zero. Pat is treated as giving Jamie \$1,800, which Jamie pays back as interest, so Pat's interest income is \$900 + \$1,800 = \$2,700.

</MultipleChoice>

<MultipleChoice>

On January 1, 2027, Morgan lends his son, Casey, \$9,000 as an interest-free demand loan, and Casey uses the money to buy dividend-paying stock. It is the only loan between them, and it is outstanding all year. The short-term AFR is 5% and the mid-term AFR is 6% for all of 2027; ignore compounding. Casey's net investment income for 2027 is \$1,500, and the loan has no tax avoidance purpose. What amount of interest income does Morgan report for 2027 from the loan?

- \$0
  > This applies the \$10,000 de minimis exception. It does not cover a gift loan used to buy or carry income-producing assets, such as dividend-paying stock.
- [o] \$450
  > The forgone interest at the short-term AFR is \$450, and Casey's \$1,500 of net investment income is more than that, so the cap does not reduce it.
- \$540
  > This uses the mid-term AFR. A demand loan uses the short-term AFR.
- \$1,500
  > This imputes Casey's net investment income. For a gift loan of \$100,000 or less, net investment income only caps the imputed interest, and the \$450 of forgone interest is below the cap.

The \$10,000 de minimis exception for gift loans between individuals does not apply, because Casey used the loan to buy income-producing assets. The loan is not over \$100,000, so the imputed interest is limited to Casey's net investment income, \$1,500, which is more than \$1,000. The forgone interest is \$9,000 × 5% = \$450, below that limit, so Morgan is treated as giving Casey \$450, which Casey pays back as interest, and Morgan reports \$450 of interest income.

</MultipleChoice>

### Seller-Financed Sales and Original Issue Discount (IRC §1274) {/* #seller-financed-sales-and-original-issue-discount-irc-1274 */}

When a seller finances a sale with a note that carries too little interest, §1274 recasts part of the stated price as interest, called **original issue discount (OID)**.

1. Compute the **present value** of all payments on the note, discounted at the AFR.
2. If the present value is **less than** the stated principal, the difference is OID, which the seller reports as interest income and the buyer deducts as interest expense as it accrues over the life of the note.
3. The selling price, and therefore the seller's amount realized and the buyer's basis, is reduced to the present value.

> **Example:** Avery sells investment land (basis \$100,000) to Honey Security Inc., which Avery owns entirely, for \$300,000. The buyer gives a 5-year note with **0% stated interest**, payable in a single \$300,000 payment at the end of Year 5. The mid-term AFR is 5% (compounded annually here for simplicity).
>
> $$
> \text{PV} = \frac{\$300{,}000}{(1.05)^5} = \frac{\$300{,}000}{1.27628} = \$235{,}058
> $$
>
> | Item | Amount |
> |---|---|
> | Stated price | \$300,000 |
> | Less: OID (imputed interest) | (\$64,942) |
> | **Amount realized** | **\$235,058** |
> | Avery's basis | (\$100,000) |
> | **Gain on sale** | **\$135,058** |
>
> Avery reports the \$64,942 of OID as interest income as it accrues over the 5 years, and Honey Security deducts it. The \$135,058 gain is capital gain (the land is a capital asset in Avery's hands). Because the land is not depreciable, §1239 does not apply, and Avery can report the gain under the installment method when the payment arrives, unless Honey Security resells the land within 2 years. Honey Security's basis in the land is \$235,058, not \$300,000.

| Selling Price | Rule |
|---|---|
| **\$250,000 or less** | §1274 does not apply, but §483 imputes interest in much the same way on payments due more than one year after the sale |
| **More than \$250,000** | §1274 applies if the stated rate is below the AFR |

:::danger

Do not confuse the **\$10,000** de minimis rule for loans under §7872 with the **\$250,000** line between §483 and §1274 for seller-financed sales. They apply to different transactions.

:::

<MultipleChoice>

On January 1, 2027, Morgan sells investment land with an adjusted basis of \$150,000 to Bear Co., which Morgan owns entirely, for \$400,000. Bear Co. gives a note with no stated interest, payable in a single \$400,000 payment on December 31, 2029. The applicable federal rates, compounded annually for simplicity, and the present value of \$1 for three periods at each rate are:

| AFR | Rate | Present value of \$1, three periods |
|---|---:|---:|
| Short-term | 4% | 0.888996 |
| Mid-term | 5% | 0.863838 |
| Long-term | 6% | 0.839619 |

What amount of gain does Morgan realize on the sale?

- \$185,848
  > This discounts at the long-term AFR, which applies to notes of more than 9 years.
- \$195,535
  > This discounts at the mid-term AFR, which applies to notes of more than 3 years. A 3-year note takes the short-term rate.
- [o] \$205,598
  > The price is reduced to the note's present value at the short-term AFR, \$400,000 × 0.888996 = \$355,598, less the \$150,000 basis.
- \$250,000
  > This uses the stated price. Because the note carries no interest and the price exceeds \$250,000, §1274 recasts part of the price as interest.

The note's term is 3 years, so the short-term AFR applies. Its present value is \$400,000 × 0.888996 = \$355,598, which becomes the selling price, so Morgan realizes a \$205,598 capital gain. The other \$44,402 is original issue discount: interest income to Morgan and an interest deduction for Bear Co. as it accrues over the 3 years. Bear Co.'s basis in the land is \$355,598.

</MultipleChoice>

<MultipleChoice>

On January 1, 2027, Avery sells investment land with an adjusted basis of \$80,000 to Polar Inc., a corporation she owns entirely, for \$200,000. Polar gives her a note with no stated interest, payable in a single \$200,000 payment on December 31, 2029. The short-term AFR is 4%. Which of the following is true of the note?

- [o] Section 483 treats part of the \$200,000 as interest
  > Because the price is \$250,000 or less, §1274 does not apply, but §483 imputes interest in much the same way on payments due more than one year after the sale.
- Section 1274 treats part of the \$200,000 as original issue discount
  > Section 1274 applies only when the selling price is more than \$250,000. Below that line, §483 imputes the interest instead.
- No interest is imputed, because the price is not over \$250,000
  > The \$250,000 line divides §483 from §1274; it is not an exemption. Interest is still imputed, because the payment is due more than one year after the sale.
- Section 7872 treats the forgone interest as a contribution to capital
  > This applies the below-market loan rules to seller financing. A note given for property is recast under §483 or §1274, not §7872.

A seller-financed sale with too little interest is recast whatever the price. When the price is more than \$250,000, §1274 treats part of it as original issue discount; when it is \$250,000 or less, §483 imputes interest in much the same way on payments due more than one year after the sale. Avery's payment is due 3 years after the sale, so §483 treats part of it as interest, computed at the 4% short-term AFR, and only the rest is the selling price that enters her gain.

</MultipleChoice>

### Other Related Party Rules on Dispositions {/* #other-related-party-rules-on-dispositions */}

Two more related party rules appear in the property transactions chapters:

- **Installment sales:** if a related buyer resells within 2 years, the seller's deferred gain is accelerated, and depreciable property sold to a controlled entity cannot use the installment method. See [Gains and Losses on Asset Disposition](/tcp/property-transactions/gains-and-losses-on-asset-disposition).
- **Like-kind exchanges:** related parties must each hold the exchanged property for 2 years. See [Nontaxable Disposition of Assets](/tcp/property-transactions/nontaxable-disposition-of-assets).

---

## Planning Considerations {/* #planning-considerations */}

Most related party problems can be avoided with planning before the deal. A client who wants to deduct a loss should sell the property to an unrelated buyer on the open market, not to a family member or a controlled company. If the family wants to keep the property, the related buyer can purchase a similar asset separately. Ownership just above 50% can sometimes be reduced below the line, but constructive ownership must be counted before concluding that two parties are no longer related.

For loans and seller financing, the simplest protection is to charge at least the AFR and put the terms in writing: a promissory note, a repayment schedule, and actual payments. A sale between family members at a price well below fair market value can be treated as part sale and part gift, so independent appraisals are worth the cost for significant transfers.

<MultipleChoice>

Morgan owns investment land with an adjusted basis of \$200,000 and a fair market value of \$150,000. He plans to sell it at its fair market value and wants to deduct the loss. To which of the following buyers can he sell the land and deduct the loss?

- His younger sister
  > Siblings are family under §267, so a loss on a sale to a sister is disallowed.
- A corporation his son owns entirely
  > Morgan is treated as owning his son's shares, so he owns more than 50% of the corporation, and the loss is disallowed.
- A trust of which he is the grantor
  > A grantor and the fiduciary of the grantor's trust are related parties under §267.
- [o] His wife's brother
  > In-laws are not family under §267, so a sale to a brother-in-law at fair market value produces a deductible capital loss.

Section 267 disallows a loss on a sale to a related party: family members (siblings, a spouse, ancestors, and lineal descendants), a corporation the seller owns more than 50% of directly or constructively, and the fiduciary of a trust the seller created, among others. A brother-in-law is not on the list, so a sale to him at fair market value lets Morgan deduct his \$50,000 capital loss. A sale on the open market would work too; the planning point is to avoid every buyer on the related party list.

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| **Related parties (§267)** | Family (siblings, spouse, ancestors, lineal descendants); an individual and a more-than-50%-owned corporation; controlled groups; trust, estate, and exempt organization relationships |
| **Related parties (§707(b))** | A partnership and a more-than-50% partner; two partnerships with more-than-50% common ownership |
| **Constructive ownership (§267(c))** | Add family members' shares in full and entity shares proportionately; no second round of family attribution |
| **Loss disallowance** | Loss on a sale to a related party is disallowed to the seller |
| **Later sale at a gain** | The buyer's gain is reduced by the disallowed loss, but not below zero |
| **Later sale at a loss** | Only the buyer's own loss is recognized; the disallowed loss is gone |
| **§1239** | Gain on depreciable property sold to a controlled entity is ordinary income |
| **§7872** | Below-market loans are recast at the AFR as a gift, compensation, dividend, or capital contribution plus interest |
| **De minimis loans** | \$10,000 or less: no imputed interest (with exceptions); gift loans of \$100,000 or less: limited to the borrower's net investment income, zero if \$1,000 or less |
| **§1274 and §483** | Seller financing below the AFR: the price is reduced to present value, and the difference is interest (OID) |
