---
uid: tcp-nontaxable-disposition-of-assets
---

# Nontaxable Disposition of Assets

## Introduction {/* #introduction */}

Selling property for cash ends an investment, and the tax law taxes the gain. But when a taxpayer swaps one building for another, or loses property to a fire or a condemnation and replaces it, the investment has not really ended. It has changed form. For these cases the Code lets the taxpayer defer the gain. TCP tests the two main nonrecognition rules, **like-kind exchanges** under IRC §1031 and **involuntary conversions** under IRC §1033, by asking you to compute realized, recognized, and deferred gain and the basis of the replacement property. It also asks you to review transactions and decide whether they qualify at all.

Four terms run through the whole chapter. **Realized gain** is the economic gain: amount realized minus adjusted basis. **Recognized gain** is the part taxed now. **Deferred gain** is the rest, which is not forgiven but carried into the replacement property through a lower basis. **Boot** is anything received that does not qualify for deferral. The chapter covers each rule with worked examples, then opportunity zone deferral, and ends with a framework for telling taxable from nontaxable transactions.

---

## Like-Kind Exchanges (IRC §1031) {/* #like-kind-exchanges-irc-1031 */}

### Qualifying Property {/* #qualifying-property */}

A **like-kind exchange** lets a taxpayer exchange real property held for productive use in a trade or business or for investment for other such real property and defer the gain (or loss). Since the Tax Cuts and Jobs Act of 2017, §1031 applies **only to real property**. Exchanges of equipment, vehicles, artwork, and other personal property are taxable.

| Qualifies for §1031 | Does Not Qualify |
|---|---|
| Improved real property (office building, warehouse) | Personal property (machinery, vehicles, furniture) |
| Unimproved real property (vacant land) | Inventory and property held primarily for sale (dealer property) |
| U.S. real property exchanged for U.S. real property | U.S. real property exchanged for foreign real property |
| A real property leasehold with 30 or more years remaining | Stocks, bonds, notes, and partnership interests |
| Rental residential property exchanged for commercial property | Personal residences |

**Digital assets** never qualify. Trading one cryptocurrency for another, or for an NFT, is a taxable sale of the asset given up, measured at the fair market value of what is received.

:::tip[Exam Tip]

For real property, "like kind" is very broad. Any real property held for business or investment can be exchanged for any other real property held for business or investment: an office building for farmland, or a warehouse for a retail store. What disqualifies a property is its **use**: personal use, or holding it as inventory.

:::

<MultipleChoice>

Which of the following exchanges by Bear Co. qualifies for nonrecognition as a like-kind exchange under §1031? In each, Bear gives up the first property and receives the second.

- [o] A rental apartment building, for vacant land held for investment
  > Both are real property held for business or investment, and improved and unimproved real property are like kind to each other.
- Delivery trucks used in its business, for newer delivery trucks
  > Since 2018, §1031 applies only to real property. Trading in trucks is a taxable sale of the old trucks.
- Lots it holds for sale to customers, for farmland held for investment
  > Property held primarily for sale is excluded, even when it is real property. The lots are inventory in Bear's hands.
- A warehouse in Ohio, for a warehouse in Mexico
  > U.S. real property and foreign real property are not like kind, even when the buildings are used the same way.

For real property, "like kind" refers to the nature of the property, not its grade or quality, so any U.S. real property held for business or investment can be exchanged for any other. What disqualifies an exchange is the kind of property (personal property, stocks, or partnership interests), how it is held (inventory or personal use), or its location (U.S. real property for foreign real property).

</MultipleChoice>

### Boot {/* #boot */}

A like-kind exchange is rarely an even swap. When values differ, one party adds **boot**: cash, other property, or relief from a liability.

| Item | Treatment for the Taxpayer |
|---|---|
| **Cash or other property received** | Boot received; triggers gain up to the realized gain |
| **Taxpayer's liability assumed by the other party** | Boot received |
| **Cash given** | Boot given; adds to the basis of the new property |
| **Other party's liability assumed by the taxpayer** | Boot given |

Giving boot never triggers gain on the like-kind property. (If the taxpayer gives appreciated non-like-kind property as boot, though, the transfer of that property is a taxable sale of it, and the new property's basis includes both that property's basis and the gain recognized on it.)

When liabilities move in both directions, they are **netted**. Liabilities the taxpayer is relieved of are offset by liabilities the taxpayer assumes and by cash the taxpayer pays, and only net liability relief counts as boot received. Cash the taxpayer *receives* is never offset by liabilities the taxpayer assumes.

<MultipleChoice>

Bear Co. gives Grizzly Inc. land held for investment (adjusted basis \$300,000, FMV \$500,000) and a delivery truck (adjusted basis \$10,000 after \$50,000 of depreciation, FMV \$40,000) in exchange for an office building (FMV \$540,000) that Bear will use in its business. What gain does Bear recognize, and what is its basis in the office building, respectively?

- \$0; \$310,000
  > This assumes that giving boot never triggers gain. That is true of cash, but the truck is appreciated property, and transferring it is a taxable sale of the truck.
- \$0; \$340,000
  > This gives the building the truck's full value as basis without taxing the truck's \$30,000 of appreciation. Basis can include that value only because the gain is recognized.
- \$30,000; \$310,000
  > This recognizes the gain on the truck but leaves it out of the building's basis. The gain recognized is added to basis.
- [o] \$30,000; \$340,000
  > The truck is non-like-kind property given as boot, so its \$30,000 of appreciation is recognized. The building's basis is the \$310,000 basis of what Bear gave plus that gain.

Giving boot never triggers gain on the like-kind property, so Bear's \$200,000 gain on the land is deferred. But the truck is not real property, so transferring it is a sale of the truck for its \$40,000 FMV: a \$30,000 gain, all §1245 recapture because it is less than the \$50,000 of depreciation. The building's basis is the adjusted basis of the land and the truck, \$310,000, plus the \$30,000 gain recognized, or \$340,000. Check: the \$540,000 FMV less the \$200,000 deferred gain is \$340,000.

</MultipleChoice>

### Gain Recognition, Deferral, and Basis {/* #gain-recognition-deferral-and-basis */}

$$
\text{Realized Gain} = \text{FMV of Property Received} + \text{Boot Received} - \text{Adjusted Basis of Property Given} - \text{Boot Given}
$$

$$
\text{Recognized Gain} = \min(\text{Net Boot Received},\ \text{Realized Gain})
$$

$$
\text{Deferred Gain} = \text{Realized Gain} - \text{Recognized Gain}
$$

**Losses are never recognized** in a like-kind exchange; a realized loss is deferred in full.

$$
\text{Basis of New Property} = \text{Adjusted Basis of Old Property} - \text{Boot Received} + \text{Boot Given} + \text{Gain Recognized}
$$

A quick check: the basis of the new like-kind property should equal its FMV minus the deferred gain (or plus a deferred loss). Non-like-kind property received takes a basis equal to its FMV.

The holding period of the relinquished property **tacks onto** the replacement property. If the taxpayer held the old property for 3 years, the new property is treated as already held for 3 years. Boot property received starts a new holding period.

<MultipleChoice>

Polar Inc. exchanges land held for investment (adjusted basis \$500,000, FMV \$400,000) for Kodiak Corp.'s warehouse (FMV \$350,000), which Polar will use in its business, plus \$50,000 of cash. What is Polar's basis in the warehouse?

- \$350,000
  > This is the warehouse's FMV, the basis Polar would have if it could recognize the \$100,000 loss. Losses are never recognized in a like-kind exchange.
- \$400,000
  > This subtracts the \$100,000 realized loss from the land's basis, as if it were a deferred gain. A deferred loss is added to the new property's FMV.
- [o] \$450,000
  > The land's \$500,000 basis is reduced by the \$50,000 of cash received, with no gain recognized. That equals the warehouse's \$350,000 FMV plus the \$100,000 deferred loss.
- \$500,000
  > This carries over the land's basis without subtracting the cash received. Boot received reduces the basis of the new property.

Polar's realized loss is \$350,000 + \$50,000 - \$500,000 = (\$100,000). Receiving boot can trigger gain, but never loss, so Polar recognizes nothing and defers the whole loss. Its basis in the warehouse is \$500,000 - \$50,000 (boot received) + \$0 (boot given) + \$0 (gain recognized) = \$450,000, the \$350,000 FMV plus the \$100,000 deferred loss. Polar could have deducted the loss only by selling the land for cash in a separate transaction.

</MultipleChoice>

### Example 1: No Boot {/* #example-1-no-boot */}

> **Example:** Bear Co. exchanges a warehouse (adjusted basis \$200,000, FMV \$350,000) used in its business for an office building (FMV \$350,000) owned by Grizzly Inc.

| Step | Calculation | Amount |
|---|---|--:|
| FMV of office building received | | \$350,000 |
| Adjusted basis of warehouse given | | \$200,000 |
| **Realized gain** | \$350,000 - \$200,000 | **\$150,000** |
| **Recognized gain** | No boot received | **\$0** |
| **Deferred gain** | \$150,000 - \$0 | **\$150,000** |
| **Basis of office building** | \$200,000 - \$0 + \$0 + \$0 | **\$200,000** |

Check: \$350,000 FMV - \$150,000 deferred gain = \$200,000.

### Example 2: Cash Boot Received {/* #example-2-cash-boot-received */}

> **Example:** Jordan exchanges an apartment building held for investment (adjusted basis \$300,000, FMV \$500,000) with Alex for retail space (FMV \$440,000) plus \$60,000 of cash.

| Step | Calculation | Amount |
|---|---|--:|
| Amount realized | \$440,000 + \$60,000 cash | \$500,000 |
| Adjusted basis of apartment building | | \$300,000 |
| **Realized gain** | \$500,000 - \$300,000 | **\$200,000** |
| **Recognized gain** | min(\$60,000, \$200,000) | **\$60,000** |
| **Deferred gain** | \$200,000 - \$60,000 | **\$140,000** |
| **Basis of retail space** | \$300,000 - \$60,000 + \$0 + \$60,000 | **\$300,000** |

Check: \$440,000 FMV - \$140,000 deferred gain = \$300,000.

<MultipleChoice>

Jordan exchanges an apartment building held for investment (adjusted basis \$450,000, FMV \$500,000) with Alex for retail space (FMV \$420,000) that Jordan will hold for investment, plus a pickup truck (FMV \$50,000) and \$30,000 of cash. What are Jordan's recognized gain and basis in the retail space, respectively?

- \$50,000; \$370,000
  > This gets the gain right but subtracts the truck's value twice. The formula already gives the retail space's basis once the truck takes a basis equal to its FMV.
- [o] \$50,000; \$420,000
  > The \$80,000 of boot exceeds the \$50,000 realized gain, so all of the gain is recognized, and the retail space's basis is \$450,000 - \$80,000 + \$50,000.
- \$50,000; \$470,000
  > This gives all of the basis to the retail space. The truck is non-like-kind property and takes a basis equal to its \$50,000 FMV, so the retail space gets only the rest.
- \$80,000; \$450,000
  > This recognizes all of the boot. Recognized gain is the lesser of the boot received or the realized gain, here \$50,000.

Jordan realizes \$420,000 + \$50,000 + \$30,000 - \$450,000 = \$50,000. The truck and the cash are both boot, \$80,000 in all, and recognized gain is the lesser of boot or realized gain, so all \$50,000 is recognized and none is deferred. The truck takes a basis equal to its \$50,000 FMV and a new holding period. The retail space's basis is \$450,000 - \$80,000 + \$0 + \$50,000 = \$420,000, its FMV less the \$0 of deferred gain.

</MultipleChoice>

### Example 3: Liability Relief as Boot {/* #example-3-liability-relief-as-boot */}

> **Example:** Polar Inc. owns a factory (adjusted basis \$400,000, FMV \$700,000) subject to a \$150,000 mortgage. It exchanges the factory for Dana's distribution center (FMV \$550,000), and Dana assumes the mortgage. For Polar Inc., the mortgage relief is boot received.

| Step | Calculation | Amount |
|---|---|--:|
| Amount realized | \$550,000 + \$150,000 mortgage relief | \$700,000 |
| Adjusted basis of factory | | \$400,000 |
| **Realized gain** | \$700,000 - \$400,000 | **\$300,000** |
| **Recognized gain** | min(\$150,000, \$300,000) | **\$150,000** |
| **Deferred gain** | \$300,000 - \$150,000 | **\$150,000** |
| **Basis of distribution center** | \$400,000 - \$150,000 + \$0 + \$150,000 | **\$400,000** |

Check: \$550,000 FMV - \$150,000 deferred gain = \$400,000.

<MultipleChoice>

Polar Inc. owns a factory (adjusted basis \$400,000, FMV \$700,000) subject to a \$150,000 mortgage. It exchanges the factory for Dana's distribution center (FMV \$590,000). Dana assumes the mortgage, and Polar also pays Dana \$40,000 of cash. Both properties are held for use in a business. What amount of gain does Polar recognize?

- [o] \$110,000
  > The \$150,000 of mortgage relief is boot received, but the \$40,000 of cash Polar paid offsets it, leaving \$110,000 of net boot, less than the \$300,000 realized gain.
- \$150,000
  > This counts all of the mortgage relief as boot. Cash the taxpayer pays offsets liabilities the taxpayer is relieved of.
- \$190,000
  > This adds the cash Polar paid to the mortgage relief. Cash paid is boot given, which reduces net boot received rather than adding to it.
- \$300,000
  > This recognizes the whole realized gain. A like-kind exchange is taxed only to the extent of net boot received.

Polar's amount realized is the \$590,000 distribution center plus the \$150,000 of mortgage relief, less the \$40,000 of cash paid, or \$700,000, so its realized gain is \$300,000. Liability relief is boot received, and the cash Polar pays offsets it: \$150,000 - \$40,000 = \$110,000 of net boot received. Polar recognizes the lesser of \$110,000 or \$300,000. Its basis in the distribution center is \$400,000 - \$150,000 + \$40,000 + \$110,000 = \$400,000, which is the \$590,000 FMV less the \$190,000 deferred gain.

</MultipleChoice>

### Example 4: Liabilities on Both Sides {/* #example-4-liabilities-on-both-sides */}

> **Example:** Sam owns a rental property (adjusted basis \$250,000, FMV \$600,000) subject to a \$200,000 mortgage. Sam exchanges it for Priya's office building (FMV \$500,000), which is subject to a \$100,000 mortgage, and each party assumes the other's mortgage. Sam is relieved of \$200,000 and assumes \$100,000, so Sam has **\$100,000 of net boot received**.

| Step | Calculation | Amount |
|---|---|--:|
| Amount realized | \$500,000 + (\$200,000 - \$100,000) | \$600,000 |
| Adjusted basis of rental property | | \$250,000 |
| **Realized gain** | \$600,000 - \$250,000 | **\$350,000** |
| **Recognized gain** | min(\$100,000, \$350,000) | **\$100,000** |
| **Deferred gain** | \$350,000 - \$100,000 | **\$250,000** |
| **Basis of office building** | \$250,000 - \$200,000 + \$100,000 + \$100,000 | **\$250,000** |

Check: \$500,000 FMV - \$250,000 deferred gain = \$250,000. Priya, who has net liabilities assumed, gave boot and recognizes no gain.

<MultipleChoice>

Polar Inc. exchanges an office building (adjusted basis \$250,000, FMV \$600,000, subject to a \$100,000 mortgage) for Grizzly Inc.'s warehouse (FMV \$650,000, subject to a \$180,000 mortgage). Each company assumes the other's mortgage, and Grizzly also pays Polar \$30,000 of cash. Both properties are held for use in a business. What amount of gain does Polar recognize?

- \$0
  > This offsets the \$30,000 of cash Polar received against the net \$80,000 of liabilities it assumed. Liabilities assumed offset liabilities relieved, but never cash received.
- [o] \$30,000
  > Polar assumed more debt than it was relieved of, so it has no net liability relief. The cash is boot received, and the \$350,000 realized gain is recognized to that extent.
- \$110,000
  > This treats the net \$80,000 of liabilities Polar assumed as boot received. Assuming the other party's mortgage is boot given, which never triggers gain.
- \$130,000
  > This counts the full \$100,000 of mortgage relief as boot without netting the \$180,000 mortgage Polar assumed.

Polar's amount realized is \$650,000 + \$30,000 + \$100,000 - \$180,000 = \$600,000, so its realized gain is \$600,000 - \$250,000 = \$350,000. The liabilities are netted: Polar was relieved of \$100,000 and assumed \$180,000, so it has no net liability relief. The \$30,000 of cash it received is not offset by the liabilities it assumed, so its recognized gain is the lesser of \$30,000 or \$350,000. Polar's basis in the warehouse is \$250,000 - \$130,000 + \$180,000 + \$30,000 = \$330,000, which is its \$650,000 FMV less the \$320,000 deferred gain.

</MultipleChoice>

### Related Party Exchanges {/* #related-party-exchanges */}

If the parties to a like-kind exchange are **related** (under the §267(b) or §707(b)(1) definitions: family members, controlled entities, and so on), both must keep the property they received for at least **2 years**. If either one disposes of it sooner, the exchange is disqualified, and the gain that was deferred becomes taxable in the year of the later disposition. The rule stops related parties from swapping a high-basis property and a low-basis property so that the one with high basis can sell for cash with little gain. Exceptions apply for dispositions after the death of either party, for involuntary conversions, and when tax avoidance was not a principal purpose.

> **Example:** Blake exchanges investment land (basis \$100,000, FMV \$250,000) with his sister Harper for her rental building (FMV \$250,000). Fourteen months later, Harper sells the land for \$260,000. Because siblings are related and the sale came within 2 years, Blake must recognize his \$150,000 deferred gain in the year Harper sells.

The [Related Party Transactions](/tcp/property-transactions/related-party-transactions) chapter explains who is related and how constructive ownership is counted.

<MultipleChoice>

In June 2026, Morgan exchanges investment land (adjusted basis \$120,000, FMV \$400,000) with her brother, Drew, for his rental building (FMV \$400,000), and both report the exchange under §1031. In September 2027, Drew sells the land to an unrelated buyer for \$430,000. Morgan still owns the building, and no exception to the related party rule applies. What amount of gain does Morgan recognize in 2027?

- \$0
  > This assumes the rule turns only on whether Morgan keeps what she received. In an exchange between related parties, a disposition by either party within 2 years ends the deferral.
- \$30,000
  > This is the land's increase in value after the exchange. Morgan's gain is the gain she deferred in the exchange, not the later appreciation of property she no longer owns.
- [o] \$280,000
  > Drew disposed of the land within 2 years of the exchange, so Morgan's \$280,000 deferred gain becomes taxable in 2027, the year of his sale.
- \$310,000
  > This adds the land's appreciation after the exchange to Morgan's deferred gain. Morgan recognizes only the gain she deferred, \$400,000 - \$120,000.

A brother and a sister are related parties, so each must hold the property received for 2 years. Drew sold the land 15 months after the exchange, so Morgan loses nonrecognition. The gain is taken into account in the year of Drew's disposition, 2027, rather than by amending Morgan's 2026 return, and it is the \$400,000 - \$120,000 = \$280,000 she deferred. Had Drew waited until after June 2028, or had he died before selling, the exchange would have stood.

</MultipleChoice>

### Deferred (Starker) Exchanges {/* #deferred-starker-exchanges */}

Most exchanges are not simultaneous. In a **deferred exchange** (also called a Starker exchange), the taxpayer transfers the relinquished property first and receives the replacement property later. A **qualified intermediary (QI)** holds the sale proceeds in between, so the taxpayer never touches the cash.

```mermaid
flowchart TD
    A["Day 0: transfer relinquished property;<br/>QI holds the proceeds"] --> B{"Replacement identified<br/>in writing by day 45?"}
    B -->|Yes| C{"Replacement received<br/>by day 180, or the return<br/>due date if earlier?"}
    B -->|No| F["Exchange fails:<br/>taxable sale"]
    C -->|Yes| E["Valid §1031 exchange"]
    C -->|No| F
```

| Rule | Requirement |
|---|---|
| **45-day identification period** | Identify the replacement property in writing within 45 days after transferring the relinquished property |
| **180-day exchange period** | Receive the replacement property within 180 days after the transfer **or** by the due date (with extensions) of the return for that year, **whichever is earlier** |
| **Three-property rule** | Identify up to 3 properties of any value |
| **200% rule** | Or identify any number of properties whose total FMV does not exceed 200% of the relinquished property's FMV |

:::warning

If the taxpayer has **actual or constructive receipt** of the proceeds, for example because they were deposited in the taxpayer's own bank account, the exchange fails and the transaction is a taxable sale.

:::

> **Example:** On March 1, Ursa Security transfers a commercial building (adjusted basis \$500,000) to a buyer for \$900,000, which a QI holds. On April 10 (within 45 days), Ursa Security identifies an office complex. On July 15 (within 180 days), the QI uses the \$900,000 to buy the \$950,000 office complex, and Ursa Security pays the other \$50,000.

| Step | Calculation | Amount |
|---|---|--:|
| FMV of office complex received | | \$950,000 |
| Adjusted basis of old building plus cash paid | \$500,000 + \$50,000 | \$550,000 |
| **Realized gain** | \$950,000 - \$550,000 | **\$400,000** |
| **Recognized gain** | No boot received | **\$0** |
| **Deferred gain** | \$400,000 - \$0 | **\$400,000** |
| **Basis of office complex** | \$500,000 - \$0 + \$50,000 + \$0 | **\$550,000** |

Check: \$950,000 FMV - \$400,000 deferred gain = \$550,000. Because Ursa Security reinvested all of the proceeds and more, it received no boot and defers the entire gain.

<MultipleChoice>

On October 20, 2026, Bear Co., a calendar-year corporation, transfers a warehouse to a buyer, and a qualified intermediary holds the \$800,000 of proceeds. On November 20, 2026, Bear identifies a replacement office building in writing. Bear's 2026 return is due April 15, 2027, and Bear does not extend it. What is the latest date on which Bear can receive the office building for the exchange to qualify under §1031?

- December 4, 2026
  > This is the end of the 45-day identification period. Bear met that deadline on November 20, and receiving the property has its own, later deadline.
- [o] April 15, 2027
  > The exchange period ends 180 days after the transfer (April 18, 2027) or on the due date of the return for the year of the transfer, whichever is earlier. Without an extension, the return is due April 15.
- April 18, 2027
  > This is 180 days after the transfer, but the exchange period ends sooner if the return's due date comes first. Bear did not extend, so April 15 comes first.
- October 15, 2027
  > This is the due date of an extended return. Bear did not extend, and even with an extension the exchange period could not run past 180 days.

The exchange period ends on the earlier of 180 days after the transfer of the relinquished property or the due date, including extensions, of the transferor's return for the year of the transfer. One hundred eighty days after October 20, 2026, is April 18, 2027, but Bear's unextended return is due April 15, 2027. Had Bear extended its return, it would have had the full 180 days, so a taxpayer who transfers property late in the year and still needs time should extend.

</MultipleChoice>

<MultipleChoice>

On March 1, Ursa Security transfers an office building with an FMV of \$900,000 to a buyer, and a qualified intermediary holds the proceeds for a deferred exchange. Ursa plans to acquire one replacement property worth about \$900,000. Which of the following identifications of replacement property is valid?

- [o] Five properties worth \$1,600,000 in total, identified in writing on day 40
  > Five properties are more than the three-property rule allows, but their total value is within 200% of the relinquished property's value, \$1,800,000.
- Four properties worth \$2,000,000 in total, identified in writing on day 30
  > More than three properties may be identified only if their total value does not exceed 200% of the relinquished property's value, \$1,800,000.
- Three properties of any total value, identified in writing on day 50
  > The three-property rule allows any value, but identification must be made within 45 days after the transfer.
- Two properties worth \$1,000,000 in total, identified by phone on day 20
  > The number, value, and timing all work, but the identification must be in writing.

A replacement property must be identified in writing within 45 days after the relinquished property is transferred. The taxpayer may identify up to three properties of any value, or any number of properties whose total FMV does not exceed 200% of the relinquished property's FMV, here \$1,800,000. Five properties worth \$1,600,000 meet the 200% rule; four worth \$2,000,000 meet neither rule.

</MultipleChoice>

---

## Involuntary Conversions (IRC §1033) {/* #involuntary-conversions-irc-1033 */}

### The Rule {/* #the-rule */}

An **involuntary conversion** occurs when property is destroyed, stolen, condemned, or sold under threat of condemnation, and the owner receives insurance proceeds, a condemnation award, or other compensation. The owner did not choose to sell, so §1033 lets the owner **elect** to defer the gain by reinvesting the proceeds in qualifying replacement property within the replacement period. Unlike §1031, which is mandatory when its requirements are met, §1033 deferral of gain on proceeds is **elective**. It applies only to gains; losses are handled under the ordinary loss rules.

| Qualifying Event | Description |
|---|---|
| **Destruction** | Fire, flood, storm, earthquake, or other casualty |
| **Theft** | Property stolen from the owner |
| **Condemnation** | The government takes the property through eminent domain |
| **Threat of condemnation** | The owner sells after learning that condemnation is imminent |

<MultipleChoice>

In 2027, thieves steal a delivery truck that Bear Co. had used in its business for three years (adjusted basis \$30,000). Bear's insurer pays \$22,000, and two months later Bear buys a replacement truck for \$40,000. What amount of loss does Bear recognize on the theft, and what is its basis in the new truck, respectively?

- \$0; \$30,000
  > This carries over the old truck's basis, as for a direct conversion. Bear received cash and bought the new truck itself, and §1033 does not reach losses in any case.
- \$0; \$40,000
  > This disallows the loss, as if it were a personal casualty loss. A theft loss on business property is deductible.
- \$0; \$48,000
  > This defers the loss into the new truck's basis, as a like-kind exchange would. Section 1033 defers gains only, so the loss is recognized.
- [o] \$8,000; \$40,000
  > The \$8,000 by which the truck's basis exceeds the insurance is a deductible theft loss, and the new truck is a purchase with a basis equal to its cost.

Section 1033 lets an owner defer a gain from an involuntary conversion by reinvesting the proceeds; it does not apply to losses. Bear's theft loss is \$30,000 - \$22,000 = \$8,000, deductible because the truck was business property, and it enters Bear's netting of casualty and theft gains and losses on property held more than one year. The new truck is simply a purchase, with a \$40,000 cost basis and a new holding period.

</MultipleChoice>

### Direct Conversion versus Proceeds Received {/* #direct-conversion-versus-proceeds-received */}

| Conversion Type | Rule |
|---|---|
| **Direct conversion** (the owner receives replacement property instead of cash) | No gain recognized (mandatory); the replacement property takes the old property's basis |
| **Proceeds received** (insurance or a condemnation award) | If the owner elects, gain is recognized only to the extent the proceeds exceed the cost of the replacement property |

<MultipleChoice>

The city condemns a parking garage that Polar Inc. owns and uses in its business (adjusted basis \$300,000). Instead of paying cash, the city transfers to Polar another parking garage, worth \$520,000, which Polar will use the same way. Polar makes no election under §1033. What gain does Polar recognize, and what is its basis in the new garage, respectively?

- \$0; \$80,000
  > This subtracts the \$220,000 deferred gain from the old garage's basis. The deferred gain reduces the new garage's \$520,000 value, which leaves the old \$300,000 basis.
- [o] \$0; \$300,000
  > In a direct conversion, nonrecognition is mandatory, and the new garage takes the old garage's basis.
- \$0; \$520,000
  > This gives the new garage a basis equal to its value. In a direct conversion, the \$220,000 deferred gain stays with the property through a carryover basis.
- \$220,000; \$520,000
  > This taxes the gain because Polar made no election. The election matters only when proceeds are received; a direct conversion defers the gain automatically.

Polar realizes a \$220,000 gain (\$520,000 - \$300,000), but it received replacement property instead of cash, so the conversion is direct. No gain is recognized, whether or not Polar elects, and the new garage takes the old garage's \$300,000 basis, its \$520,000 value less the \$220,000 deferred gain. The election under §1033 matters only when the owner receives insurance proceeds or a condemnation award and has to decide whether to reinvest them.

</MultipleChoice>

### Replacement Property Requirements {/* #replacement-property-requirements */}

| Situation | Replacement Standard | Replacement Period |
|---|---|---|
| **General rule** (destroyed, stolen, or condemned property) | **Similar or related in service or use**: the replacement must serve the same function | **2 years** after the close of the tax year in which gain is first realized |
| **Condemned real property held for business or investment** | **Like-kind**, the broader §1031 standard | **3 years** after the close of that tax year |
| **Principal residence in a federally declared disaster area** | Similar or related in service or use | **4 years** after the close of that tax year |

:::info

The replacement standard for **condemned business or investment real property** is the broad like-kind standard, while other conversions use the narrower functional-use test. This distinction is frequently tested.

:::

<MultipleChoice>

On August 14, 2026, the state condemned an office building that Grizzly Inc., a calendar-year corporation, held for rental to tenants. The state paid Grizzly an award that day, and Grizzly realized a gain. Grizzly elects §1033 and plans to buy a warehouse to lease to tenants. What is the last day on which Grizzly can buy the replacement property and defer all of the gain?

- February 10, 2027
  > This is 180 days after the condemnation, the deadline for receiving property in a deferred §1031 exchange. Section 1033 has its own, longer replacement periods.
- December 31, 2028
  > This applies the general 2-year period for destroyed or stolen property. Condemned real property held for business or investment gets 3 years.
- August 14, 2029
  > This counts 3 years from the condemnation. The period runs from the end of the tax year in which the gain is first realized.
- [o] December 31, 2029
  > For condemned real property held for business or investment, the replacement period ends 3 years after the close of the tax year in which gain is first realized, here 2026.

Because the building was condemned real property held for business use, two special rules apply. The replacement period ends 3 years after the close of the first tax year in which any part of the gain is realized, December 31, 2029. And the replacement only has to be like-kind real property, the broader §1031 standard, so a rental warehouse qualifies. Grizzly recognizes gain only to the extent the award exceeds the cost of the replacement property.

</MultipleChoice>

<MultipleChoice>

A fire destroys a warehouse that Bear Co., a calendar-year corporation, owned and used to store its inventory. In 2026, Bear receives insurance proceeds that exceed the warehouse's adjusted basis, and it elects §1033. Which of the following purchases qualifies as replacement property?

- An office building bought in 2027 for use as Bear's headquarters
  > An office building is like kind to a warehouse, but the like-kind standard applies only to condemned business or investment real property. A destroyed building needs a replacement that serves the same function.
- Machinery bought in 2027 for Bear's factory
  > Reinvesting in other business property is not enough. The replacement must be similar or related in service or use to the warehouse.
- [o] A warehouse bought in 2028 to store Bear's inventory
  > A warehouse used for the same purpose is similar or related in service or use, and 2028 is within the 2-year replacement period.
- A warehouse bought in 2029 to store Bear's inventory
  > This uses the 3-year period for condemned business real property. For property destroyed by fire, the period ends 2 years after the close of the tax year in which gain is first realized.

For property destroyed, stolen, or condemned (other than condemned business or investment real property), the replacement must be similar or related in service or use: it must serve the same function as the property it replaces. A warehouse that Bear uses to store inventory qualifies; an office building or machinery does not. Bear first realized the gain in 2026, so the replacement period ends 2 years after the close of that year, on December 31, 2028.

</MultipleChoice>

### Gain Recognition and Basis {/* #gain-recognition-and-basis */}

$$
\text{Realized Gain} = \text{Proceeds} - \text{Adjusted Basis of Converted Property}
$$

$$
\text{Recognized Gain} = \min(\text{Realized Gain},\ \text{Proceeds Not Reinvested})
$$

$$
\text{Basis of Replacement Property} = \text{Cost of Replacement Property} - \text{Deferred Gain}
$$

When the election is made, the holding period of the converted property tacks onto the replacement property.

<MultipleChoice>

A fire destroys a packaging machine that Polar Inc. has used in its business for four years. The machine's adjusted basis was \$80,000, and Polar receives \$200,000 of insurance proceeds. Within a year, Polar buys a replacement machine for \$230,000 and elects §1033. What is Polar's basis in the replacement machine?

- [o] \$110,000
  > Polar reinvested more than the proceeds, so the whole \$120,000 gain is deferred, and the machine's \$230,000 cost is reduced by it.
- \$120,000
  > This is the deferred gain itself. The deferred gain reduces the replacement's cost to arrive at its basis.
- \$200,000
  > This gives the machine a basis equal to the insurance proceeds. Basis is the replacement's cost less the deferred gain, and Polar paid \$30,000 more than the proceeds.
- \$230,000
  > This is the machine's cost, which would be its basis only if Polar had not elected to defer the gain.

Polar's realized gain is \$200,000 - \$80,000 = \$120,000. It recognizes gain only to the extent the proceeds exceed the cost of the replacement, and it spent \$30,000 more than it received, so it recognizes nothing and defers all \$120,000. The replacement's basis is \$230,000 - \$120,000 = \$110,000: the old basis plus the \$30,000 of new money. Because the replacement is also §1245 property, the deferral covers the depreciation recapture too, and the old machine's holding period tacks on.

</MultipleChoice>

### Example 5: Full Reinvestment {/* #example-5-full-reinvestment */}

> **Example:** Bear Co.'s warehouse (adjusted basis \$300,000) is destroyed by fire. Bear Co. receives \$500,000 of insurance proceeds and spends all of it on a new warehouse within 2 years.

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$500,000 - \$300,000 | **\$200,000** |
| Proceeds not reinvested | \$500,000 - \$500,000 | \$0 |
| **Recognized gain** | min(\$200,000, \$0) | **\$0** |
| **Deferred gain** | \$200,000 - \$0 | **\$200,000** |
| **Basis of new warehouse** | \$500,000 - \$200,000 | **\$300,000** |

The deferred gain lives on in the lower basis of the new warehouse.

### Example 6: Partial Reinvestment {/* #example-6-partial-reinvestment */}

> **Example:** The city condemns investment land owned by Kodiak Partners (adjusted basis \$150,000) for a highway and pays a \$400,000 award. Kodiak Partners elects §1033 and buys replacement investment land for \$350,000 within 3 years (condemned investment real property, so the 3-year period applies).

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$400,000 - \$150,000 | **\$250,000** |
| Proceeds not reinvested | \$400,000 - \$350,000 | \$50,000 |
| **Recognized gain** | min(\$250,000, \$50,000) | **\$50,000** |
| **Deferred gain** | \$250,000 - \$50,000 | **\$200,000** |
| **Basis of replacement land** | \$350,000 - \$200,000 | **\$150,000** |

### Example 7: Unreinvested Proceeds Exceed the Gain {/* #example-7-unreinvested-proceeds-exceed-the-gain */}

> **Example:** Morgan's rental property (adjusted basis \$180,000) is destroyed by a storm. Morgan receives \$280,000 of insurance but spends only \$170,000 on replacement rental property within the replacement period.

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$280,000 - \$180,000 | **\$100,000** |
| Proceeds not reinvested | \$280,000 - \$170,000 | \$110,000 |
| **Recognized gain** | min(\$100,000, \$110,000) | **\$100,000** |
| **Deferred gain** | \$100,000 - \$100,000 | **\$0** |
| **Basis of replacement property** | \$170,000 - \$0 | **\$170,000** |

Recognized gain can **never exceed** realized gain. Here the unreinvested proceeds are larger than the gain, so all of the gain is recognized, and the replacement property's basis is simply its cost.

<MultipleChoice>

A flood destroys a warehouse that Panda Industries used in its business (adjusted basis \$240,000). In 2026, Panda receives \$400,000 of insurance proceeds. In 2027, it buys a replacement warehouse for \$210,000 and uses the rest of the proceeds to pay down a bank loan. Panda elects §1033. What are Panda's recognized gain and its basis in the replacement warehouse, respectively?

- \$0; \$50,000
  > This defers the whole gain because the \$210,000 reinvested exceeds the \$160,000 gain, the rule for a qualified opportunity fund. Under §1033, gain is recognized to the extent the proceeds are not reinvested.
- \$160,000; \$50,000
  > This recognizes the right gain but still subtracts it from the warehouse's cost. Only deferred gain reduces basis, and none is deferred here.
- [o] \$160,000; \$210,000
  > The \$190,000 of proceeds not reinvested exceeds the \$160,000 realized gain, so all of the gain is recognized, and the warehouse's basis is its cost.
- \$190,000; \$210,000
  > This recognizes all of the proceeds not reinvested. Recognized gain can never exceed the \$160,000 realized gain.

Panda's realized gain is \$400,000 - \$240,000 = \$160,000. It reinvested only \$210,000, leaving \$190,000 of proceeds not reinvested, and the recognized gain is the lesser of the realized gain or the proceeds not reinvested: \$160,000. No gain is deferred, so the replacement warehouse's basis is its \$210,000 cost.

</MultipleChoice>

### Example 8: Direct Conversion {/* #example-8-direct-conversion */}

> **Example:** The city condemns Bear Co.'s commercial building (adjusted basis \$450,000) and gives Bear Co. a replacement building worth \$600,000 instead of cash. No gain is recognized, and the replacement building's basis is \$450,000, carried over from the old building. Because Bear Co. never received cash, there was nothing to cash out.

---

## Qualified Opportunity Fund Deferral {/* #qualified-opportunity-fund-deferral */}

One more deferral provision works differently from the two above. A taxpayer who sells **any** property at a capital gain can defer that gain by investing an amount equal to the gain (not the whole proceeds) in a **qualified opportunity fund (QOF)**, which invests in designated low-income communities, generally within 180 days of the sale. The replacement does not need to be like-kind. OBBBA made the program permanent, with new zone designations every 10 years, and changed the deferral rules:

| Rule | Gains Invested Before 2027 | Gains Invested After December 31, 2026 |
|---|---|---|
| **When deferred gain is taxed** | The earlier of a sale of the QOF investment or **December 31, 2026** | The earlier of a sale or **5 years** after the investment |
| **Basis increase** | 10% of the deferred gain after 5 years (15% after 7), counting only time held before December 31, 2026 | 10% of the deferred gain after 5 years (30% for a qualified rural opportunity fund) |
| **Holding for 10 years** | Appreciation on the QOF investment is tax-free | Same |

For example, if Morgan invests a \$100,000 gain in a QOF in 2027 and holds the investment for five years, Morgan reports the deferred gain in 2032, reduced by the 10% basis increase, so \$90,000 is taxed. Under the AICPA's six-month rule, the new deferral rules for gains invested after December 31, 2026 should not be eligible for testing before July 1, 2027.

<MultipleChoice>

In March 2027, Riley sells for \$500,000 shares of Grizzly Inc. stock that she has held for three years. Her basis in the shares is \$300,000. Within 180 days of the sale, she invests \$150,000 in a qualified opportunity fund and elects to defer gain. What amount of gain from the stock sale does Riley recognize in 2027?

- \$0
  > This defers the whole gain because Riley invested part of it. Only the amount invested in the fund, up to the gain, is deferred.
- \$35,000
  > This also subtracts a 10% basis increase on the \$150,000 deferred gain. That increase comes only after the investment is held 5 years, and it reduces the deferred gain taxed later, not the gain taxed now.
- [o] \$50,000
  > Riley defers the \$150,000 she invested in the fund, and the other \$50,000 of her \$200,000 gain is recognized in 2027.
- \$200,000
  > This applies the §1033 rule, which compares the reinvestment with the whole proceeds. A QOF deferral needs only an amount equal to the gain, and Riley invested \$150,000 of it.

Riley's gain is \$500,000 - \$300,000 = \$200,000. A taxpayer defers a capital gain by investing an amount equal to the gain, not the whole proceeds, in a QOF within 180 days, so Riley defers \$150,000 and recognizes the other \$50,000 as long-term capital gain in 2027. Under the rules for gains invested after 2026, the deferred \$150,000 is taxed at the earlier of a sale of the QOF investment or 5 years after the investment. If Riley holds it 5 years, her basis increases by 10% of the deferred gain, so \$135,000 is taxed in 2032.

</MultipleChoice>

---

## Determining Taxable versus Nontaxable Transactions {/* #determining-taxable-versus-nontaxable-transactions */}

### A Framework for Reviewing Transactions {/* #a-framework-for-reviewing-transactions */}

When you review a disposition, ask three questions in order:

1. **Was the property involuntarily converted** (casualty, theft, condemnation, or sale under threat of condemnation)? If so, gain is deferred to the extent the proceeds were reinvested in qualifying property within the replacement period and the owner elected §1033. Otherwise, it is taxable.
2. **If not, was business or investment real property exchanged for other like-kind real property**, directly or through a qualified intermediary within the 45-day and 180-day deadlines? If so, gain is recognized only to the extent of net boot received.
3. **If neither applies**, the disposition is a taxable sale, unless the client reinvested a capital gain in a qualified opportunity fund.

A sale of the client's **principal residence** is the other common case of untaxed gain: the §121 exclusion, covered in REG's [Gains and Losses](../../reg/property-transactions/gains-and-losses.md) chapter, shelters up to \$250,000 of gain (\$500,000 on a joint return). It interacts with this chapter's rules in two ways. A home that is destroyed or condemned is treated as sold, so §121 applies first, and for §1033 the proceeds are reduced by the excluded gain; only the rest must be reinvested to defer the remaining gain. And a home acquired in a §1031 exchange, such as a rental the client later moves into, qualifies for the exclusion only if it is sold more than 5 years after the exchange.

<MultipleChoice>

Casey, who is single, had owned and lived in her home as her principal residence for six years when a fire destroyed it in 2026. Her adjusted basis in the home was \$200,000, and her insurer paid \$650,000. In 2027, she buys a replacement home for \$380,000 and elects §1033 for any gain that is not excluded. What amount of gain must Casey recognize?

- [o] \$20,000
  > The \$250,000 exclusion applies first, leaving \$200,000 of gain. For §1033, the \$650,000 of proceeds is reduced by the \$250,000 excluded, and Casey reinvested all but \$20,000 of the remaining \$400,000.
- \$180,000
  > This is the gain Casey defers, not the gain she recognizes. Of the \$200,000 left after the exclusion, \$180,000 reduces the new home's basis.
- \$200,000
  > This compares the reinvestment with the full \$650,000 of proceeds, so all of the gain left after the exclusion is taxed. The proceeds are reduced by the excluded gain before the comparison.
- \$270,000
  > This applies §1033 without the §121 exclusion. A destroyed principal residence is treated as sold, so up to \$250,000 of the gain is excluded first.

Casey's realized gain is \$650,000 - \$200,000 = \$450,000. A destroyed principal residence is treated as sold, so §121 excludes \$250,000, leaving \$200,000. For §1033, the amount realized is reduced by the excluded gain: \$650,000 - \$250,000 = \$400,000. Casey reinvested \$380,000, so she recognizes the \$20,000 she did not reinvest and defers \$180,000. Her basis in the new home is \$380,000 - \$180,000 = \$200,000.

</MultipleChoice>

<MultipleChoice>

In 2023, Jordan exchanged a rental condominium for a rental house in a valid §1031 exchange. Jordan rented out the house until 2024, then moved in and has used it as a principal residence since. Jordan, who is single, plans to sell the house at a gain and claim the §121 exclusion. Which of the following is a condition for the exclusion?

- Jordan must reinvest the proceeds in another home within 2 years
  > This confuses §121 with §1033, which defers gain only when proceeds are reinvested. The §121 exclusion requires no reinvestment.
- Jordan must first report the gain deferred in the 2023 exchange
  > The gain deferred in the exchange stays in the house's carryover basis; nothing requires it to be reported first. It is part of the gain on the sale.
- Jordan must have lived in the house for at least 5 years
  > This confuses the 5-year rule for exchanged homes with the use test, which requires only 2 years of ownership and use in the 5 years before the sale.
- [o] The sale must occur more than 5 years after the 2023 exchange
  > A home acquired in a §1031 exchange qualifies for the exclusion only if it is sold more than 5 years after the exchange.

The §121 exclusion requires that the taxpayer owned and used the home as a principal residence for 2 of the 5 years before the sale. A home acquired in a §1031 exchange must also be held more than 5 years after the exchange, which keeps a taxpayer from deferring gain on a rental in an exchange and then excluding it by moving in. Jordan will meet the use test in 2026, but a sale qualifies only once more than 5 years have passed since the 2023 exchange, sometime in 2028. Until then, the whole gain on a sale is taxable.

</MultipleChoice>

### Documentation to Review {/* #documentation-to-review */}

| Document or Fact | What It Shows |
|---|---|
| **Exchange agreement and QI agreement** | A qualified intermediary was used and the taxpayer never had access to the cash |
| **45-day identification notice** | The replacement property was identified on time |
| **Closing statements** | Amounts paid, boot received, and liabilities assumed or relieved |
| **Deeds** | Real property was actually transferred and received |
| **Insurance claim or condemnation award** | The conversion event and the proceeds |
| **Replacement purchase agreement** | Cost and date of the replacement, to test the replacement period |
| **Appraisals** | FMV of the properties, especially in related party exchanges |
| **Use and holding records** | The property was held for business or investment, not personal use or inventory |

<MultipleChoice>

Kodiak Partners reported a deferred like-kind exchange of a warehouse for an office building, using a qualified intermediary. Which of the following findings from the review of the exchange documents means that the exchange fails to qualify under §1031?

- The office building was identified in writing on day 44
  > Written identification within 45 days after the transfer is timely.
- The office building cost more than the warehouse sold for
  > Buying up is allowed. The extra cash Kodiak paid is boot given, which adds to basis and triggers no gain.
- The office building is in another state from the warehouse
  > Any U.S. real property held for business or investment is like kind to any other; only foreign real property is excluded.
- [o] The sale proceeds went to Kodiak's own bank account
  > Actual or constructive receipt of the proceeds makes the transaction a taxable sale, whatever Kodiak later does with the cash.

In a deferred exchange, the qualified intermediary must hold the proceeds so that the taxpayer never has actual or constructive receipt of them. Proceeds paid into the taxpayer's own account have been received, so the transfer of the warehouse is a taxable sale, even if Kodiak uses the money to buy the office building. Timely written identification, buying a more expensive property, and exchanging real property in two states are all consistent with §1031. The QI agreement and the closing statements show where the money went.

</MultipleChoice>

### Comparing the Three Outcomes {/* #comparing-the-three-outcomes */}

| Feature | Taxable Sale | §1031 Like-Kind Exchange | §1033 Involuntary Conversion |
|---|---|---|---|
| **Trigger** | Voluntary sale | Exchange of like-kind real property | Casualty, theft, or condemnation |
| **Gain recognized** | All of it | To the extent of net boot received | To the extent proceeds are not reinvested |
| **Loss recognized** | Yes (subject to the usual limits) | **No**; deferred | §1033 does not apply to losses; business losses are deductible, and personal casualty losses only in limited cases |
| **Election required?** | No | No; mandatory if requirements are met | **Yes**, for proceeds received |
| **Replacement property** | Not applicable | Like-kind real property | Similar or related in service or use (like-kind for condemned real property) |
| **Time limits** | Not applicable | 45 days to identify, 180 days to receive | 2 years (3 for condemned real property, 4 for a disaster-area residence) |
| **Basis of new property** | Cost | Old basis - boot received + boot given + gain recognized | Cost - deferred gain |
| **Holding period** | Starts new | **Tacks** | **Tacks** when gain is deferred |

Personal casualty losses are deductible only for losses from federally declared disasters (and, starting in 2026, state-declared disasters), generally after a \$100 floor and 10% of AGI. REG's [Adjustments and Deductions](../../reg/taxation-of-individuals/adjustments-and-deductions.md#casualty-and-theft-losses) chapter covers the details, including the more generous rules for qualified disaster losses.

:::danger

A common trap: §1031 **defers losses**. If a question presents a like-kind exchange of property worth less than its basis, the answer is **no loss recognized**, and the unrecognized loss increases the basis of the new property. A taxpayer who wants the loss should sell the property for cash and buy the replacement separately.

:::

<MultipleChoice>

Bear Co. owns land held for investment with an adjusted basis of \$500,000 and an FMV of \$380,000. Bear wants to acquire another parcel of investment land, worth \$380,000, and to recognize in 2027 the loss on the land it owns. Which of the following approaches lets Bear recognize the loss?

- [o] Sell the land for cash to an unrelated buyer, then buy the other land
  > A sale for cash, with the new land bought in a separate transaction, is a taxable sale, so the \$120,000 loss is recognized.
- Exchange the land directly with the owner of the other parcel
  > This is a like-kind exchange, and §1031 is mandatory when its requirements are met, so the loss is deferred into the new land's basis.
- Transfer the land to a qualified intermediary, which buys the other land
  > A deferred exchange through a qualified intermediary is still a §1031 exchange, so the loss is deferred.
- Sell the land for cash to Bear's sole shareholder, then buy the other land
  > A loss on a sale to a shareholder who owns more than 50% of the corporation is disallowed under §267, so this sale does not work either.

Section 1031 is not elective. When real property held for investment is exchanged for other such property, directly or through a qualified intermediary, a realized loss is deferred in full and added to the basis of the new property. To recognize its \$120,000 loss, Bear must sell the land in a taxable sale and buy the replacement separately. The buyer must not be a related party: §267 disallows a loss on a sale to a shareholder who owns more than 50% of the seller's stock.

</MultipleChoice>

### Example 9: Sale Under Threat of Condemnation {/* #example-9-sale-under-threat-of-condemnation */}

> **Example:** Honey Entertainment receives a letter from the county saying it intends to take Honey's parking lot (adjusted basis \$120,000) for a public park. Honey sells the lot to the county for \$200,000 and spends \$185,000 on a replacement parking lot within 2 years.

A sale under **threat of condemnation** is treated as a condemnation, so §1033 applies. Because the property is business real property, the replacement period is 3 years and the like-kind standard applies.

| Step | Calculation | Amount |
|---|---|--:|
| **Realized gain** | \$200,000 - \$120,000 | **\$80,000** |
| Proceeds not reinvested | \$200,000 - \$185,000 | \$15,000 |
| **Recognized gain** | min(\$80,000, \$15,000) | **\$15,000** |
| **Deferred gain** | \$80,000 - \$15,000 | **\$65,000** |
| **Basis of replacement lot** | \$185,000 - \$65,000 | **\$120,000** |

The threat must be real: the owner must have been notified or have reasonable grounds to believe condemnation is imminent. A rumor is not enough.

<MultipleChoice>

Kodiak Partners receives written notice that the state will condemn its warehouse (adjusted basis \$260,000) to widen a highway. Before the condemnation, Kodiak sells the warehouse to the state for \$500,000. Eighteen months later, it buys a replacement warehouse for \$440,000 and elects §1033. What are Kodiak's recognized gain and its basis in the replacement warehouse, respectively?

- \$0; \$200,000
  > This defers the whole \$240,000 gain. Gain is recognized to the extent the \$500,000 of proceeds exceeds the \$440,000 reinvested.
- [o] \$60,000; \$260,000
  > The \$60,000 not reinvested is recognized, and the \$180,000 deferred gain reduces the warehouse's \$440,000 cost to \$260,000.
- \$60,000; \$440,000
  > This recognizes the right gain but gives the warehouse a cost basis. The \$180,000 deferred gain reduces the replacement's basis.
- \$240,000; \$440,000
  > This treats the sale as a voluntary, taxable sale. A sale under threat of condemnation is treated as a condemnation, so §1033 applies.

A sale to the government after written notice of a coming condemnation is treated as an involuntary conversion. The realized gain is \$500,000 - \$260,000 = \$240,000, and Kodiak recognizes the lesser of that gain or the \$60,000 of proceeds it did not reinvest. The other \$180,000 is deferred, so the replacement's basis is \$440,000 - \$180,000 = \$260,000. Eighteen months is well within the 3-year period for condemned business real property, and a warehouse replacing a warehouse meets either replacement standard.

</MultipleChoice>

### Example 10: A Transaction That Does Not Qualify {/* #example-10-a-transaction-that-does-not-qualify */}

> **Example:** Reese owns investment land (adjusted basis \$90,000, FMV \$160,000). Reese sells it to an unrelated buyer for \$160,000 cash and three months later uses the cash to buy other investment land for \$160,000.

This is a **taxable sale**. It is not a §1031 exchange, because Reese received the cash and no qualified intermediary was involved; a sale followed by a separate purchase is not an exchange. It is not a §1033 conversion, because the sale was voluntary. Reese recognizes the full \$70,000 gain, and the new land's basis is its \$160,000 cost.

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| **§1031: Qualifying property** | Real property held for business or investment only; personal property and digital assets do not qualify |
| **§1031: Recognized gain** | Lesser of net boot received or realized gain; losses are never recognized |
| **§1031: Basis of new property** | Old basis - boot received + boot given + gain recognized (equals FMV - deferred gain) |
| **§1031: Holding period** | Tacks from the relinquished property |
| **§1031: Deferred exchanges** | Identify within **45 days**; receive within **180 days** or by the return due date, if earlier; use a qualified intermediary |
| **§1031: Related parties** | Both must hold the property received for **2 years**, or the deferred gain is triggered |
| **§1033: Events** | Casualty, theft, condemnation, or threat of condemnation |
| **§1033: Election** | Elective for proceeds received; automatic for direct conversions |
| **§1033: Recognized gain** | Lesser of realized gain or proceeds not reinvested |
| **§1033: Basis** | Cost of replacement property - deferred gain |
| **§1033: Replacement** | Similar use within 2 years; like-kind within 3 years for condemned business or investment real property |
| **Opportunity funds** | Invest a capital gain in a QOF to defer it; pre-2027 deferrals ended December 31, 2026; new 5-year rules for gains invested after 2026 |
| **Taxable versus nontaxable** | Voluntary cash sales are taxable; exchanges and reinvested conversions defer gain |
