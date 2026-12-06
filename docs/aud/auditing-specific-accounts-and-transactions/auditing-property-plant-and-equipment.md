---
uid: aud-auditing-property-plant-and-equipment
---

# Auditing Property, Plant, and Equipment

Property, plant, and equipment (PP&E) changes slowly. Most of the buildings and machines on this year's balance sheet were there last year and were audited then. So instead of re-auditing the whole balance every year, the auditor starts from the prior year's audited balance and concentrates on what changed: **additions**, **disposals**, and **depreciation**. This chapter follows that rollforward, then covers the search for capital items hidden in repair expense, impairment, and disclosure.

---

## Starting with the Rollforward {/* #starting-with-the-rollforward */}

The auditor obtains a schedule from the client that rolls each asset class forward:

$$
\text{Beginning Balance} + \text{Additions} - \text{Disposals} = \text{Ending Balance}
$$

The auditor agrees the beginning balances to the prior year's audited figures, agrees the ending balances to the general ledger, and then tests the two moving parts. Accumulated depreciation gets the same treatment, with depreciation expense as the addition and the accumulated depreciation on disposed assets as the reduction.

---

## Vouching Additions {/* #vouching-additions */}

For significant additions, the auditor examines:

- **Authorization**, such as an approved capital expenditure request or board approval for large projects
- **Vendor invoices, purchase contracts, and payment records**, to confirm the cost (including freight, installation, and other costs needed to get the asset ready for use)
- **The asset itself**, by physical inspection of significant items, to confirm it exists and is in service

The auditor also checks that each addition was properly capitalized under the entity's policy, assigned to the right asset class, and given a sensible useful life and depreciation method. Errors run both ways: capitalizing an item that should have been expensed overstates assets and income, and expensing an item that should have been capitalized understates them.

**Example.** Sloth Security bought surveillance equipment for \$450,000. The auditor agrees the cost to the vendor invoice and the payment, confirms that the purchase was approved in the capital budget, inspects the equipment at the main facility, and confirms it was recorded as security equipment with a seven-year life consistent with similar assets.

Physical inspection works in two directions, just as test counts do for inventory. Selecting items from the asset register and finding them on the premises tests **existence**. Selecting assets on the premises and finding them in the register tests **completeness**.

---

## Reviewing Disposals {/* #reviewing-disposals */}

When assets are sold, scrapped, or retired, the cost and accumulated depreciation must come off the books and any gain or loss must be measured correctly. The auditor reviews the schedule of disposals and the authorization for each one, recalculates the gain or loss, and makes sure depreciation was recorded up to the date of disposal. Skipping the current year's depreciation before removing the asset overstates the carrying amount and misstates the gain or loss.

The harder problem is the disposal nobody recorded. Assets that were scrapped, abandoned, or idled may still be on the register, overstating PP&E. To find them, the auditor asks plant and operations personnel about retirements, looks for proceeds from scrap sales in miscellaneous income, and notes when new assets clearly replaced old ones that are still listed.

**Example.** Grizzly Industries sold equipment for \$30,000. Its cost was \$120,000 and accumulated depreciation through the sale date was \$100,000, a carrying amount of \$20,000. The auditor recalculates a \$10,000 gain (\$30,000 - \$20,000) and agrees it to the recorded entry:

```journal
Dr. Cash[a] 30,000
Dr. Accumulated Depreciation[ca] 100,000
Cr. Equipment[a] 120,000
Cr. Gain on Disposal of Equipment[g] 10,000
```

<MultipleChoice>

During the audit of Grizzly Industries for Year 1, the auditor learns that the company replaced several production machines during the year. The auditor is concerned that some old machines were scrapped but never removed from the equipment accounts. Which procedure would most likely detect this?

- [o] Reviewing miscellaneous income for proceeds from sales of scrap
  > Scrapped machines are often sold for their scrap value, and the proceeds tend to land in miscellaneous income. A scrap sale with no recorded disposal points to an asset still on the books.
- Vouching recorded equipment additions to vendor invoices
  > This tests the cost and existence of the new machines. It says nothing about whether the old ones were removed.
- Recalculating depreciation expense for a sample of equipment
  > Recalculation checks the arithmetic for assets in the register. A scrapped machine still in the register would be depreciated correctly on paper, so the error would not show up.
- Tracing equipment observed on the plant floor to the asset register
  > This direction tests completeness: are the assets on hand recorded? A scrapped machine is no longer on the floor, so a test that starts there cannot find it.

An unrecorded disposal overstates PP&E, which is an existence problem. Because the disposal was never recorded, the auditor looks for traces of it outside the PP&E accounts: proceeds from scrap sales in miscellaneous income, inquiries of plant personnel about retirements, and new assets that clearly replaced old ones still listed. Selecting items from the asset register and looking for them on the premises would also work, because that test starts with the recorded assets.

</MultipleChoice>

---

## Testing Depreciation {/* #testing-depreciation */}

The auditor tests depreciation expense by recalculation for a sample of assets, often supplemented by an analytical procedure: dividing each class's depreciation expense by its average depreciable cost gives an implied rate that should be consistent with the useful lives in the entity's policy. The auditor also checks that methods and lives are applied consistently from year to year and still make sense given how the assets are actually used.

**Example.** Polar Inc. depreciates equipment straight-line. For a \$200,000 machine with a 10-year life and \$20,000 salvage value, the auditor recalculates annual depreciation of (\$200,000 - \$20,000) ÷ 10 = \$18,000, which agrees with the client's records.

The auditor can also turn the analysis around and build an expectation of the year's expense for a whole asset class. Two adjustments make the expectation precise. Assets that are fully depreciated but still in use stay in the cost balance, yet they no longer generate depreciation, so the auditor removes them from the base. Assets added or disposed of during the year are depreciated only for the part of the year they were in service, under the entity's policy (often by month). The auditor then compares the expectation with the recorded expense and investigates any difference larger than the threshold set for the procedure. A recorded amount well above the expectation can mean, for example, that the client is still depreciating fully depreciated assets or took a full year on assets bought during the year.

<MultipleChoice>

Polar Inc. depreciates its equipment straight-line over 10 years with no salvage value, taking depreciation for the months an asset is in service. To develop an expectation of Year 2 depreciation expense, the auditor gathers the following data:

| Item | Amount |
|---|---:|
| Equipment cost, January 1, Year 2 | \$5,400,000 |
| Fully depreciated equipment still in use, included in the cost above | 400,000 |
| Equipment purchased and placed in service on July 1, Year 2 | 1,200,000 |
| Depreciation expense recorded by Polar for Year 2 | 610,000 |

There were no disposals. What amount should the auditor expect Polar's Year 2 depreciation expense to be?

- \$500,000
  > This depreciates the \$5,000,000 of equipment that is not yet fully depreciated but leaves out the July 1 purchase, which was in service for six months: \$1,200,000 ÷ 10 × 6/12 = \$60,000.
- [o] \$560,000
  > Depreciation on the equipment held all year is (\$5,400,000 - \$400,000) ÷ 10 = \$500,000, and the July 1 purchase adds \$1,200,000 ÷ 10 × 6/12 = \$60,000.
- \$600,000
  > This depreciates the whole \$5,400,000 beginning balance (\$540,000), including \$400,000 of equipment that is already fully depreciated and generates no more expense.
- \$620,000
  > This takes a full year of depreciation on the July 1 purchase (\$120,000) instead of six months.

The expectation starts from the depreciable base: the January 1 cost less the fully depreciated equipment still on the books, \$5,400,000 - \$400,000 = \$5,000,000, which gives \$500,000 for the year. The July 1 purchase adds six months, \$60,000, for an expectation of \$560,000. Polar's recorded \$610,000 is not part of the expectation; it is what the expectation is compared with. The \$50,000 difference goes to the auditor's threshold, and if it is larger, the auditor investigates, starting with whether Polar depreciated fully depreciated equipment or took a full year on the additions.

</MultipleChoice>

---

## Searching Repairs Expense for Capital Items {/* #searching-repairs-expense-for-capital-items */}

One of the most productive PP&E procedures looks outside PP&E entirely. The auditor scans **repairs and maintenance expense** for large or unusual charges and examines the invoices for any that extend an asset's life, increase its capacity, or improve its efficiency, since those costs should be capitalized. Data analytics makes it easy to list every repair invoice over a threshold for review.

**Example.** In Bear Co.'s repairs and maintenance account, the auditor finds a \$75,000 charge for replacing the building's HVAC system. Replacing a major component that extends the building's life is a capital expenditure, so the auditor proposes an adjustment:

```journal
December 31
Dr. Building Improvements[a] 75,000
Cr. Repairs and Maintenance Expense[x] 75,000
```

The auditor would also consider the depreciation on the improvement from the date it was placed in service.

<MultipleChoice>

In auditing Bear Co.'s Year 1 financial statements, the auditor uses data analytics to list every charge to repairs and maintenance expense over \$20,000 and examines the related invoices. Which of the following charges should the auditor propose to reclassify to property, plant, and equipment?

- Annual servicing of delivery trucks under a maintenance contract
  > Routine servicing keeps the trucks running at their existing level. It does not extend their lives or add capacity, so it stays in expense.
- Repainting the interior walls of the headquarters offices
  > Repainting is ordinary maintenance that preserves the building's condition. It is expensed.
- Repairing a broken conveyor belt to restore its normal operation
  > Fixing a breakdown returns the asset to its previous working order without improving it, so the cost is a repair.
- [o] Installing a new motor that raises a machine's output by 30%
  > A cost that increases an asset's capacity or efficiency is a capital expenditure. Leaving it in repairs understates equipment and net income, so the auditor proposes reclassifying it.

Scanning repairs and maintenance expense finds capital expenditures that never reached the asset accounts, which is why it is one of the most productive PP&E procedures. A cost is capitalized when it extends an asset's useful life, increases its capacity, or improves its efficiency. Costs that maintain an asset or restore it to its previous condition are expensed. Of the four charges, only the new motor makes the machine produce more. Along with the reclassification, the auditor considers depreciation on the motor from the date it was placed in service.

</MultipleChoice>

---

## Impairment, Cutoff, and Disclosure {/* #impairment-cutoff-and-disclosure */}

The auditor considers whether **impairment indicators** exist, such as idle plants, a significant drop in an asset's market value, or operating losses tied to a group of assets. If they do, the auditor evaluates management's impairment test as an accounting estimate. **Cutoff** for PP&E follows the same idea as for inventory: assets received and disposals completed before year-end belong in the current year.

Finally, the auditor reviews the notes for the depreciation methods and useful lives used, the balances of each major asset class and accumulated depreciation, assets **pledged as collateral**, impairment losses, and significant commitments to buy assets. Kodiak Partners, for example, has pledged \$3.2 million of buildings under its mortgage. The auditor agrees the pledge to the loan agreement and the bank confirmation and checks that the note discloses it.
