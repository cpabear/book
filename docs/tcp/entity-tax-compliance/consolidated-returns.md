---
uid: tcp-consolidated-returns
---

# Consolidated Returns

A parent corporation and its subsidiaries are separate taxpayers, and each could file its own Form 1120. If the parent owns at least 80% of each subsidiary, the group can choose instead to file one **consolidated return** and pay tax on the income of the group as a whole. One member's loss then offsets another member's income in the same year, and a profit earned by selling to another member is not taxed until the group deals with an outsider. In exchange, the group accepts a long set of regulations, a binding election, and joint responsibility for the tax.

The TCP blueprint tests consolidated returns in two tasks. At the **Remembering and Understanding** level: "Recall the requirements for filing a consolidated federal Form 1120" (the U.S. Corporation Income Tax Return). At the **Application** level: "Calculate taxable income for a consolidated federal Form 1120 ... including elimination of intercompany transactions." Expect a multiple-choice question about which corporations can join a group, and a simulation that hands you each member's results and a list of intercompany transactions and asks for consolidated taxable income.

This chapter covers who may file and what the election commits the group to, then the order of the computation and the intercompany transaction rules. A worked case follows a parent and two subsidiaries through 2026 and 2027. The chapter closes with consolidated NOLs, basis in subsidiary stock, and practice questions. The single-corporation rules the computation builds on (the DRD, the charitable limits, capital losses, and NOLs) are in REG's [C Corporation](../../reg/taxation-of-entities/c-corporation.md) chapter and TCP's [C Corporations](./c-corporations.md) chapter.

---

## Who May File {/* #who-may-file */}

### The Affiliated Group {/* #the-affiliated-group */}

Only an **affiliated group** may file a consolidated return. Under §1504(a), an affiliated group is one or more chains of **includible corporations** connected through stock ownership with a **common parent** that is itself an includible corporation, where:

1. The common parent **directly** owns stock with at least **80% of the total voting power and at least 80% of the total value** of at least one other includible corporation.
2. Every other member is owned at the same 80% vote **and** value level by one or more of the other members, directly.

Both tests must be met. Owning 80% of the votes but only 75% of the value is not enough. Plain nonvoting preferred stock is left out of the count, so issuing it to outsiders does not break affiliation. To be left out, the stock must meet all four tests in §1504(a)(4): it is not entitled to vote; it is limited and preferred as to dividends and does not share significantly in the corporation's growth; its redemption and liquidation rights do not exceed its issue price plus a reasonable premium; and it is not convertible into another class of stock. Preferred stock that fails any of them counts in the vote and value tests like common stock.

Ownership can be combined. If Bear Co. owns 60% of Den Builders Inc. and Cub Supply, a Bear Co. subsidiary, owns another 25%, the members together own 85% and Den Builders is a member. What cannot be combined is ownership by **individuals**. Two corporations owned by the same person are a brother-sister controlled group, but there is no parent corporation, so they cannot file a consolidated return.

An **includible corporation** is any corporation except those listed in §1504(b): tax-exempt organizations, life insurance companies (unless the group elects to include them), **foreign corporations**, RICs and REITs, DISCs, and **S corporations**. A wholly owned foreign subsidiary therefore stays outside the group, although its earnings may still reach the parent through the CFC rules in [C Corporations](./c-corporations.md#controlled-foreign-corporations).

<MultipleChoice>

Grizzly Inc., a domestic corporation, owns all of the stock of Cub Supply Inc., also a domestic corporation, and the two file a consolidated return. Grizzly also holds stock in the four corporations below, none of which has any preferred stock. Which of them can be included in the group's consolidated return?

- [o] Den Builders Inc., owned 45% by Grizzly and 40% by Cub Supply
  > Grizzly and Cub Supply are both members, and together they own 85% of Den Builders' vote and value. Ownership by members is combined for the 80% test.
- Salmon Logistics Inc., in which Grizzly holds 85% of the vote and 75% of the value
  > Both tests must be met. Grizzly's 85% of the vote is enough, but 75% of the value falls short of 80%.
- Grizzly GmbH, a German corporation wholly owned by Grizzly
  > Foreign corporations are not includible corporations, however much of their stock the group owns.
- Honey Supply Inc., owned 50% by Grizzly and 50% by Grizzly's sole shareholder
  > Stock owned by an individual never counts toward the 80% test. Members of the group own only 50% of Honey Supply.

An affiliated group is a common parent and the includible corporations that it and the other members own at 80% of both vote and value. Den Builders qualifies because Grizzly (45%) and Cub Supply (40%), both members, together own 85%. Salmon Logistics fails the value test, Grizzly GmbH is a foreign corporation and not includible, and the 50% of Honey Supply held by Grizzly's shareholder is ownership by an individual, which cannot be combined with Grizzly's.

</MultipleChoice>

<MultipleChoice>

Bear Co. owns all of the common stock of Den Builders Inc., a domestic corporation. The common stock carries all of the votes and makes up 75% of the value of Den Builders' stock. Unrelated investors own all of Den Builders' preferred stock, which makes up the other 25% of the value and has no voting rights. Den Builders can be a member of Bear Co.'s affiliated group only if the preferred stock is left out of the value test. Which of the following terms of the preferred stock would cause it to be counted?

- [o] A right to convert into Den Builders common stock
  > Stock that can be converted into another class is not plain preferred stock. It counts, so Bear Co. owns only 75% of the value, short of 80%.
- A 6% cumulative dividend, paid before any common dividend
  > A fixed, preferred dividend is what makes the stock limited and preferred as to dividends, one of the tests for leaving it out.
- A liquidation preference equal to its issue price
  > Liquidation rights up to the issue price, plus a reasonable premium, are allowed. The stock can still be left out.
- Redemption at its issue price plus a small premium
  > A redemption price that does not exceed the issue price plus a reasonable premium is allowed. The stock can still be left out.

Preferred stock is ignored in the 80% tests only if it is nonvoting, limited and preferred as to dividends without a real share in growth, limited on redemption and liquidation to its issue price plus a reasonable premium, and not convertible. A conversion right lets the holders share in Den Builders' growth, so the stock counts, and Bear Co.'s 75% of the value fails the test. With the other three terms, the preferred stock is left out, Bear Co. owns 100% of the counted stock, and Den Builders is a member.

</MultipleChoice>

### The Election and What It Commits the Group To {/* #the-election-and-what-it-commits-the-group-to */}

Filing a consolidated return is an election that the group makes by filing one. The rules are in the regulations under §1502:

| Requirement | Rule |
|---|---|
| **Consent** | Every corporation that was a member during any part of the first consolidated year must consent. Each subsidiary consents by signing **Form 1122**, Authorization and Consent of Subsidiary Corporation To Be Included in a Consolidated Income Tax Return. Form 1122 is attached only for the first year and for each subsidiary that joins later |
| **Return** | The common parent files one Form 1120 for the group, checks the consolidated return box, and attaches **Form 851**, Affiliations Schedule, every year. Form 851 lists each member, its ownership, and its share of the estimated tax payments |
| **Deadline** | The first consolidated return must be filed by the parent's due date, including extensions. It cannot be withdrawn after that date |
| **Tax year** | Every member uses the **common parent's tax year**. A subsidiary with a different year changes to the parent's year when it joins |
| **Continuing** | Once the group files a consolidated return, it must keep filing them. It can stop only with IRS permission, which is granted for good cause, such as a change in the law with a substantial adverse effect on the group |
| **Agent** | The common parent is the **sole agent** for every member in all matters relating to the group's tax for the year: it files, signs, requests extensions, receives notices, and claims refunds |
| **Liability** | Each corporation that was a member during any part of the year is **severally liable** for the group's entire tax for that year. An agreement among the members cannot reduce that liability |
| **Estimated tax** | After two consecutive consolidated years, the group pays estimated tax as a single corporation |

The Form 1120 shows group totals, net of eliminations, with supporting schedules for each member.

:::tip[Exam Tip]

Remember the two forms by when they are used. **Form 851** goes with every consolidated return. **Form 1122** is a subsidiary's one-time consent, attached in the group's first consolidated year or the year that subsidiary joins.

:::

<MultipleChoice>

Bear Co. and its two wholly owned domestic subsidiaries, Cub Supply Inc. and Kodiak Realty Inc., have always filed separate returns. They file their first consolidated return for 2026. Which forms must Bear Co. attach to the group's 2026 Form 1120?

- Form 851 only
  > Form 851 is needed every year, but in the first consolidated year each subsidiary must also consent on Form 1122.
- Form 1122 for each subsidiary only
  > Each subsidiary's Form 1122 is required in the first year, but so is Form 851, the affiliations schedule, which goes with every consolidated return.
- Form 851, plus Form 1122 for each of the three corporations
  > The common parent does not file Form 1122. It consents by filing the consolidated return; only subsidiaries sign Form 1122.
- [o] Form 851, plus Form 1122 for each subsidiary
  > The first consolidated return needs the affiliations schedule (Form 851) and a consent (Form 1122) from each subsidiary, here Cub Supply and Kodiak Realty.

The group makes the election by filing a consolidated return by Bear Co.'s due date, including extensions. Form 851, which lists the members, their ownership, and their shares of the estimated tax payments, goes with every consolidated return. Form 1122 is each subsidiary's consent, and in the group's first year every subsidiary signs one. For 2027, the group must file a consolidated return again, with Form 851 but without new Forms 1122 for Cub Supply and Kodiak Realty.

</MultipleChoice>

<MultipleChoice>

The IRS assesses a \$120,000 deficiency on the Bear Co. group's 2026 consolidated return. Kodiak Realty Inc. was a member of the group for all of 2026, and its items made up 15% of the group's CTI. Under the group's tax-sharing agreement, Kodiak Realty bears 10% of the group's tax. Bear Co., the common parent, has few assets. What is the most the IRS can collect from Kodiak Realty?

- \$0
  > This confuses the parent's role as agent with liability. Bear Co. files and deals with the IRS for the group, but every member is liable for the tax.
- \$12,000
  > This is Kodiak Realty's share under the tax-sharing agreement. An agreement among members binds them, not the IRS, and cannot reduce a member's liability.
- \$18,000
  > This is Kodiak Realty's share of CTI. Liability is not divided by income; each member is liable for the whole tax.
- [o] \$120,000
  > Each corporation that was a member during any part of the year is severally liable for the group's entire tax for that year.

Under the consolidated return regulations, every corporation that was a member of the group during any part of the consolidated return year is severally liable for the group's whole tax for that year. The IRS can collect the full \$120,000 from Kodiak Realty, whatever the tax-sharing agreement says and however much of CTI Kodiak Realty produced. The agreement matters only between the members, for example to give Kodiak Realty a claim against Bear Co. for the excess.

</MultipleChoice>

### Members Joining and Leaving {/* #members-joining-and-leaving */}

A corporation becomes or stops being a member **at the end of the day** its ownership changes, and its tax year ends at that point. Its income for the part of the year before it joins goes on its own separate return (or another group's consolidated return), and its income from the next day on goes on the group's return. The same split happens in reverse when a member leaves. Unless the parties elect to allocate the year's items ratably by day, each part of the year uses the member's actual results. A new member whose tax year differs from the parent's files a separate return for the short year that ends on the day it joins, and from the next day it uses the common parent's tax year.

Leaving has three further consequences:

- **Deferred intercompany items come due.** Any gain or loss deferred on transactions between the departing member and the rest of the group is taken into account immediately before the member leaves, on the group's return (the acceleration rule, below).
- **The member takes its share of the losses.** Consolidated NOLs and capital losses that are attributable to the departing member and not used by the group in the year of departure go with it to its separate returns.
- **It cannot come back quickly.** A corporation that leaves generally cannot rejoin the same group's consolidated return until the 61st month after its first tax year outside the group, unless the IRS waives the rule (§1504(a)(3)).

A corporation that joins brings its own NOLs with it, but the group's use of those losses is limited (see [Losses Brought Into the Group](#losses-brought-into-the-group-srly-and-382) below).

<MultipleChoice>

Bear Co. and its wholly owned subsidiary Cub Supply Inc. file calendar-year consolidated returns. In 2025, Bear Co. sold land to Cub Supply at a \$40,000 gain, which is still deferred because Cub Supply still holds the land. At the end of the day on September 30, 2026, Bear Co. sells all of the Cub Supply stock to an unrelated buyer. Cub Supply's taxable income is \$90,000 for January 1 through September 30 and \$30,000 for October 1 through December 31, and no election is made to allocate the year's items ratably. What total amount of Cub Supply's income and Bear Co.'s deferred gain is included in the group's 2026 consolidated return?

- \$40,000
  > This leaves all of Cub Supply's 2026 income off the group's return. Cub Supply was a member through the end of the day on September 30, so its income through that day belongs on the group's return.
- \$90,000
  > This leaves out the deferred gain. When Cub Supply leaves the group, the matching rule can no longer work, so Bear Co. takes the \$40,000 into account immediately before Cub Supply leaves.
- [o] \$130,000
  > The group's return includes Cub Supply's \$90,000 of income through September 30 and Bear Co.'s \$40,000 deferred gain, accelerated because Cub Supply leaves the group.
- \$160,000
  > This includes Cub Supply's income for the whole year. Its income from October 1 on goes on its own separate return.

Cub Supply stops being a member at the end of the day on September 30, so its year splits there: \$90,000 goes on the group's 2026 return and \$30,000 on Cub Supply's separate return for October through December. Because the member holding the land is leaving the group, Bear Co.'s deferred \$40,000 gain is taken into account immediately before Cub Supply leaves, on the group's return. The group reports \$90,000 + \$40,000 = \$130,000 of these items.

</MultipleChoice>

<MultipleChoice>

Bear Co. and its subsidiaries file calendar-year consolidated returns. At the end of the day on April 30, 2026, Bear Co. buys all of the stock of Sloth Security Inc., a domestic corporation with a June 30 tax year. Sloth Security's taxable income is \$40,000 for January 1 through April 30, 2026, \$20,000 for May 1 through June 30, 2026, and \$70,000 for July 1 through December 31, 2026. No election is made to allocate items ratably. What amount of Sloth Security's income is included in the group's 2026 consolidated return?

- \$20,000
  > This keeps Sloth Security on its June 30 year, so only May and June fall in the group's 2026 return. A member must use the common parent's tax year from the day after it joins.
- \$70,000
  > This starts Sloth Security's membership with its next fiscal year, on July 1. It becomes a member at the end of the day it is bought, so its income from May 1 on is included.
- [o] \$90,000
  > Sloth Security joins at the end of the day on April 30, so its income from May 1 through December 31, \$20,000 + \$70,000, goes on the group's calendar-year return.
- \$130,000
  > This includes Sloth Security's income for all of calendar 2026. Its income through April 30 goes on its own separate return for the short year that ends that day.

A corporation becomes a member at the end of the day its ownership changes, and its tax year ends then. Sloth Security files a separate return for July 1, 2025, through April 30, 2026, which includes the \$40,000 earned in January through April 2026. From May 1 it uses Bear Co.'s calendar year, so the group's 2026 return includes \$20,000 + \$70,000 = \$90,000 of its income.

</MultipleChoice>

### Advantages and Disadvantages {/* #advantages-and-disadvantages */}

Most groups that qualify do elect, because the main benefits are large and current:

- **Losses offset income now.** One member's operating loss reduces another member's income in the same year, instead of waiting until the loss member is profitable. One member's capital loss offsets the others' capital gains.
- **Intercompany gains are deferred** until the group sells outside, depreciates the asset, or the member leaves.
- **Intercompany dividends are simply excluded.** (Filing separately, most would get a 100% DRD anyway.)
- **Limits are measured on group income.** The charitable floor and cap, the DRD limit, the §163(j) interest limit, and the 80% NOL limit are computed once, on consolidated amounts, which helps a member with little income of its own.
- **Stock basis tracks the subsidiary's income**, so selling a subsidiary does not tax the same income twice.

The costs are real:

- **The election is binding** and can be dropped only with IRS permission.
- **Intercompany losses are deferred too**, on the same terms as gains.
- **Every member must use the parent's tax year**, and the group must track intercompany items and stock basis for years.
- **Every member is liable for the whole group's tax**, which matters to a buyer of a subsidiary.
- **Acquired losses are restricted** by the SRLY rules and §382, and a member that leaves takes its share of the group's losses with it.

<MultipleChoice>

Bear Co. and its wholly owned subsidiary Kodiak Realty Inc. have always filed separate calendar-year returns. Kodiak Realty expects a \$200,000 operating loss for 2026, and in 2026 Bear Co. plans to sell Kodiak Realty land with a basis of \$300,000 and a value of \$250,000. Both corporations give to charity every year. If the two file a consolidated return for 2026, which of the following is true?

- [o] Kodiak Realty's 2026 loss offsets Bear Co.'s 2026 income
  > Filing together lets one member's current loss reduce another member's income in the same year, the main benefit of the election.
- Bear Co. deducts its loss on the land sale in 2026
  > An intercompany loss is deferred, just like a gain, until Kodiak Realty sells the land outside the group or another event triggers it.
- Each member applies the charitable limits to its own income
  > The charitable floor and cap are computed once, on the group's adjusted CTI, not member by member.
- The group may return to separate returns in 2027 at will
  > The election is binding. The group must keep filing consolidated returns unless the IRS permits it to stop.

Consolidation lets Kodiak Realty's 2026 operating loss offset Bear Co.'s 2026 income now, instead of carrying forward as an NOL that only Kodiak Realty could use. The other statements are false for a consolidated return: Bear Co.'s \$50,000 loss on the intercompany land sale is deferred until the land leaves the group, the charitable limits are applied once to group income, and the group must keep filing consolidated returns unless the IRS consents to a change.

</MultipleChoice>

---

## Computing Consolidated Taxable Income {/* #computing-consolidated-taxable-income */}

### The Order of the Computation {/* #the-order-of-the-computation */}

The regulations build **consolidated taxable income (CTI)** in layers. Think of it as adding up the members, cleaning out what happened inside the group, and then computing the items that have group-wide limits once, on the totals.

1. **Compute each member's separate taxable income** under the normal corporate rules, but leave out the items in step 3: capital gains and losses, §1231 gains and losses, charitable contributions, the DRD, and NOL deductions.
2. **Adjust for intercompany transactions.** Defer gains and losses on property still inside the group, take into account items deferred in earlier years whose time has come, and exclude intercompany dividends. Intercompany interest, rent, and service fees need no adjustment because the income and deduction offset.
3. **Compute the consolidated items on group totals**: the consolidated net §1231 gain or loss, consolidated capital gain net income, the charitable deduction, the DRD for dividends from corporations outside the group, and the NOL deduction.
4. **Apply the 21% rate** to CTI, and claim credits against the group's tax.

If you studied consolidated financial statements for FAR, steps 1 and 2 will look familiar: the intercompany profit in ending inventory and on land is eliminated in much the same way (see [Consolidated Financial Statements](../../far/special-topics-and-transactions/consolidated-financial-statements.md#intercompany-land-and-depreciable-assets)). The tax rules differ in three ways. The threshold is 80% of vote and value rather than control. There is no noncontrolling interest: a subsidiary that is 85% owned is included in full. And the tax rules defer an intercompany gain by changing when the selling member reports it, not by restating the buyer's basis.

<MultipleChoice>

Grizzly Inc. owns 85% of the vote and value of Den Builders Inc.; unrelated individuals own the rest. The two domestic corporations file a consolidated return for 2026. Computed as if each filed alone, Grizzly's taxable income is \$500,000 and Den Builders' is \$200,000. Grizzly's figure includes \$25,000 of interest on a loan to Den Builders, which Den Builders deducted. There are no other intercompany transactions and no consolidated items. What is the group's 2026 CTI?

- \$670,000
  > This includes only 85% of Den Builders' income, as consolidated financial statements would before a noncontrolling interest. A consolidated return includes each member's income in full.
- \$675,000
  > This removes Grizzly's interest income but keeps Den Builders' deduction. Intercompany interest cancels out by itself, so neither side is removed.
- [o] \$700,000
  > Both members' income is included in full, and the intercompany interest needs no adjustment because Grizzly's income and Den Builders' deduction offset.
- \$725,000
  > This adds back Den Builders' interest deduction but keeps Grizzly's interest income. Removing only one side of an intercompany payment misstates CTI.

A consolidated return has no noncontrolling interest: an 85%-owned member's taxable income is included in full, even though outsiders own 15% of it. Intercompany interest is income to Grizzly and a deduction to Den Builders in the same year, so the two cancel without any entry. CTI is \$500,000 + \$200,000 = \$700,000.

</MultipleChoice>

<MultipleChoice>

Bear Co. and its wholly owned subsidiary Cub Supply Inc. file a consolidated return for 2026. Cub Supply's 2026 items, none of which involves another member, are \$300,000 of operating income (sales less cost of goods sold and deductible operating expenses), a \$40,000 dividend from Polar Inc., a domestic corporation in which Cub Supply owns 25%, a \$15,000 §1231 gain on land it used in its business, and \$12,000 of cash contributions to public charities. In the first step of the consolidated computation, what is Cub Supply's separate taxable income?

- \$300,000
  > This leaves out the dividend. Only the DRD waits for the group computation; the dividend itself is gross income and belongs in separate taxable income.
- \$314,000
  > This subtracts the 65% DRD on the Polar dividend, \$26,000. The DRD is a consolidated item, computed in step 3 on group totals.
- \$328,000
  > This deducts the \$12,000 of contributions. The members' contributions are added together and deducted on group totals, against the group's floor and cap.
- [o] \$340,000
  > Operating income plus the \$40,000 dividend. The §1231 gain, the contributions, and the DRD are left out until step 3.

Separate taxable income is computed under the normal corporate rules, but without the items that have group-wide limits: capital and §1231 gains and losses, charitable contributions, the DRD, and NOL deductions. The dividend is ordinary gross income, so it stays in; only the DRD on it waits. Cub Supply's separate taxable income is \$300,000 + \$40,000 = \$340,000. In step 3, its §1231 gain is netted with the other members' §1231 items, its contributions join the group's charitable computation, and the group claims the 65% DRD on the Polar dividend.

</MultipleChoice>

### Items Computed for the Group as a Whole {/* #items-computed-for-the-group-as-a-whole */}

| Item | How the group computes it |
|---|---|
| **§1231 gains and losses** | All members' §1231 items are netted. A net gain is treated as long-term capital gain (subject to the 5-year lookback on the group's prior net §1231 losses); a net loss is ordinary |
| **Capital gains and losses** | All members' capital gains and losses, plus any net §1231 gain, are netted. A consolidated net capital loss cannot offset ordinary income; it carries back 3 years and forward 5 as short-term |
| **Charitable contributions** | All members' contributions are added together and deducted above a **1% floor** and up to a **10% cap** of adjusted CTI |
| **DRD** | Dividends from corporations outside the group get the usual 50% or 65% DRD, with the taxable income limit measured on CTI |
| **NOL deduction** | Consolidated NOL carryforwards are deducted up to **80%** of CTI computed before the NOL deduction |

**Adjusted CTI**, the base for the charitable floor and cap, is CTI computed before the charitable deduction, the DRD, and any NOL or capital loss carryback. The 1% floor comes from the One Big Beautiful Bill Act (OBBBA, P.L. 119-21) and applies to tax years beginning after December 31, 2025. The regulation for groups applies the percentage limits in §170(b)(2)(A), which now contain both the floor and the cap, to adjusted CTI, so a group meets its floor once, on its combined income. The single-corporation versions of these rules, with examples, are in REG's [C Corporation](../../reg/taxation-of-entities/c-corporation.md#charitable-contributions) chapter, including [the order in which the charitable deduction and the DRD are computed](../../reg/taxation-of-entities/c-corporation.md#putting-it-together).

Two other OBBBA changes reach a consolidated computation. The **§163(j)** limit on business interest is computed once for the group, on consolidated adjusted taxable income, which for tax years beginning after 2024 again adds back depreciation and amortization; interest on loans between members is ignored for this purpose. And while OBBBA made **100% bonus depreciation** permanent for property acquired after January 19, 2025, a member that buys used property from another member cannot claim it, because property acquired from a member of the same controlled group does not qualify.

<MultipleChoice>

Panda Industries and its wholly owned subsidiary Panda Retail file a consolidated return for 2026. The group's adjusted CTI is \$1,800,000: Panda Industries' items contribute \$1,900,000, and Panda Retail's items are a \$100,000 loss. Panda Industries gives \$90,000 in cash to public charities, and Panda Retail gives \$40,000. What is the group's 2026 charitable contribution deduction?

- \$71,000
  > This applies the limits member by member: Panda Industries deducts \$90,000 less a \$19,000 floor, and Panda Retail, with a loss, deducts nothing. A group applies the limits once, to adjusted CTI.
- [o] \$112,000
  > The group's \$130,000 of contributions is below the \$180,000 cap (10% of adjusted CTI), and the floor is 1% of \$1,800,000, or \$18,000.
- \$121,000
  > This subtracts a 0.5% floor of \$9,000. That is the individual floor; a corporation's floor is 1% of taxable income, here of adjusted CTI.
- \$130,000
  > This leaves out the 1% floor that applies to corporations starting in 2026.

Charitable contributions are a consolidated item. The members' gifts are added together (\$130,000) and tested against limits based on the group's adjusted CTI of \$1,800,000: a 1% floor of \$18,000 and a 10% cap of \$180,000. The contributions are under the cap, so the group deducts \$130,000 - \$18,000 = \$112,000. Panda Retail's loss does not keep its gifts from counting, because the limits look at the group's income, not the member's.

</MultipleChoice>

<MultipleChoice>

Bear Co., Cub Supply Inc., and Kodiak Realty Inc. file a consolidated return for 2026. Their ordinary taxable income, computed without capital and §1231 items, is \$400,000 for Bear Co., \$200,000 for Cub Supply, and \$0 for Kodiak Realty. Bear Co. has a \$30,000 long-term capital loss on stock of an unrelated company, Cub Supply has a \$10,000 long-term capital gain on another stock, and Kodiak Realty has a \$15,000 §1231 loss on business equipment. None of these items involves another member, and the group has no carryovers or other items. What is the group's 2026 CTI?

- \$565,000
  > This deducts the group's \$20,000 net capital loss against ordinary income. A consolidated net capital loss cannot offset ordinary income; it carries back 3 years and forward 5.
- [o] \$585,000
  > The \$15,000 net §1231 loss is ordinary and reduces CTI, and the group's capital items net to a \$20,000 loss that is not deductible: \$600,000 - \$15,000.
- \$595,000
  > This nets capital items member by member, so Cub Supply's \$10,000 gain is taxed while Bear Co.'s loss is not deducted. The group nets all members' capital gains and losses together.
- \$600,000
  > This treats the §1231 loss as a capital loss. A net §1231 loss is ordinary, so it reduces ordinary income.

Capital and §1231 items are consolidated items, netted across all members. The group's only §1231 item is Kodiak Realty's \$15,000 loss, a net §1231 loss and therefore ordinary. The capital items net to a \$20,000 loss (\$10,000 - \$30,000), which absorbs Cub Supply's gain but cannot reduce ordinary income; it carries back 3 years and forward 5 as a short-term capital loss. CTI is \$400,000 + \$200,000 - \$15,000 = \$585,000.

</MultipleChoice>

---

## Intercompany Transactions {/* #intercompany-transactions */}

### The Matching Rule {/* #the-matching-rule */}

An **intercompany transaction** is any transaction between two members of the group. The regulations call the member that sells or performs **S** and the member that buys or pays **B**. S's income, gain, deduction, or loss from the transaction is its **intercompany item**; B's later income, deduction, gain, or loss from what it bought is its **corresponding item**.

The guiding idea is that S and B are treated as **divisions of a single corporation**. A transfer between two divisions of one company changes nothing for tax, and the group's income over time should come out the same. The **matching rule** achieves that by changing the timing of S's item:

> Each year, S takes into account enough of its intercompany item to make up the difference between B's corresponding item and the **recomputed corresponding item**, the amount B would have reported if S and B were divisions of one corporation (so that B had S's basis).

S's gain is not erased. It waits until B does something with the asset that would have produced income for a single corporation: resells it outside the group, depreciates it, or uses it up. Holding periods of S and B are added together, and the character of the items is also set on a single-corporation basis. If S is a dealer in the property, for example, B's later gain may be ordinary even though B held the property as an investment.

<MultipleChoice>

Cub Supply Inc. has held investment land since 2019, and its basis is \$150,000. On November 1, 2026, it sells the land to Kodiak Realty Inc., a member of the same consolidated group, for \$250,000. Kodiak Realty also holds the land as an investment and sells it to an unrelated buyer on March 1, 2027, for \$230,000. Neither member is a dealer in land. What amount and character of net gain or loss on the land does the group report in 2027?

- \$20,000 of long-term capital loss
  > This is only Kodiak Realty's own loss. When the land leaves the group, Cub Supply also takes its \$100,000 deferred gain into account.
- [o] \$80,000 of long-term capital gain
  > Cub Supply's \$100,000 gain and Kodiak Realty's \$20,000 loss net to \$80,000, long-term because the two members' holding periods are added together.
- \$80,000 of short-term capital gain
  > This uses Kodiak Realty's own four-month holding period. The holding periods of S and B are aggregated, so the land has been held since 2019.
- \$100,000 of long-term capital gain
  > This takes Cub Supply's deferred gain into account but leaves out Kodiak Realty's \$20,000 loss on its sale to the outsider.

Cub Supply's \$100,000 intercompany gain was deferred in 2026. In 2027, Kodiak Realty sells the land outside the group at a \$20,000 loss (\$230,000 - \$250,000), and Cub Supply takes its whole gain into account. The group's net \$80,000 equals what a single corporation would have had, \$230,000 - \$150,000. Character is set as if the members were divisions of one corporation: the holding periods are aggregated, so both items are long-term.

</MultipleChoice>

<MultipleChoice>

On March 1, 2026, Kodiak Realty Inc. sells investment land with a basis of \$100,000 to Bear Co., a member of the same consolidated group, for \$160,000. On June 1, 2027, Bear Co. sells the land to an unrelated buyer for \$190,000. Both members hold the land as an investment, and neither is a dealer in land. What gain does Bear Co. itself report on its 2027 sale?

- \$0
  > This treats Bear Co.'s gain as deferred too. Bear Co. sold to an outsider, so it reports its own gain now, and Kodiak Realty's deferred gain comes in at the same time.
- [o] \$30,000
  > Bear Co.'s basis is its \$160,000 cost, so its gain is \$190,000 - \$160,000. Kodiak Realty separately takes its \$60,000 gain into account.
- \$60,000
  > This is Kodiak Realty's deferred gain, which Kodiak Realty takes into account in 2027. Bear Co.'s own gain is measured from its \$160,000 cost.
- \$90,000
  > This gives Bear Co. Kodiak Realty's \$100,000 basis, as consolidated financial statements would. The tax rules leave Bear Co. with its cost basis and defer Kodiak Realty's gain instead.

The matching rule changes when S reports its gain; it does not change B's basis. Bear Co.'s basis is the \$160,000 it paid, so its corresponding item is a \$30,000 gain. Had the two been divisions of one corporation, Bear Co. would have had Kodiak Realty's \$100,000 basis and a \$90,000 gain, the recomputed corresponding item. Kodiak Realty takes the \$60,000 difference into account in 2027, so the group reports \$90,000 in all, the same as \$190,000 - \$100,000 for a single corporation.

</MultipleChoice>

### Inventory {/* #inventory */}

When one member sells inventory to another, S's profit is deferred until B sells the goods to an outsider. B's cost of goods sold reflects the price it paid S, so the group is taxed on the right total once both members' items are counted.

> **Example:** In 2026, Panda Industries sells goods that cost \$150,000 to its subsidiary Panda Retail for \$200,000, a \$50,000 intercompany profit. By year-end, Panda Retail has resold 60% of the goods to customers. Panda Industries takes **\$30,000** (60% × \$50,000) of its profit into account in 2026 and defers the **\$20,000** on goods still in Panda Retail's inventory. When Panda Retail sells the rest in 2027, Panda Industries takes the remaining \$20,000 into account.

<MultipleChoice>

In 2026, Grizzly Inc. sells goods that cost \$180,000 to its wholly owned subsidiary Sun Bear Sporting Inc. for \$300,000. By year end, Sun Bear Sporting has resold 70% of the goods to customers. Computed as if each filed alone, Grizzly's taxable income is \$600,000, including the full profit on the sale, and Sun Bear Sporting's is \$100,000. There are no other intercompany transactions and no consolidated items. What is the group's 2026 consolidated taxable income?

- \$580,000
  > This eliminates the whole \$120,000 profit. The profit on the 70% of the goods resold to customers is earned by the group in 2026.
- \$610,000
  > This defers 30% of the \$300,000 sale price, \$90,000. Only the profit on the goods still held is deferred, 30% of \$120,000.
- \$616,000
  > This defers the profit on the 70% that was resold, \$84,000. Profit is deferred only on goods still in Sun Bear Sporting's inventory.
- [o] \$664,000
  > The members' income totals \$700,000, and the profit on the 30% of goods still in Sun Bear Sporting's inventory, 30% × \$120,000 = \$36,000, is deferred.

Grizzly's intercompany profit is \$300,000 - \$180,000 = \$120,000. By year end the group has sold 70% of the goods to outsiders, so \$84,000 of the profit stays in 2026 income; the \$36,000 on goods still in Sun Bear Sporting's inventory is deferred until it sells them. CTI is \$600,000 + \$100,000 - \$36,000 = \$664,000.

</MultipleChoice>

<MultipleChoice>

Bear Co. and its wholly owned subsidiary Cub Supply Inc. file a consolidated return for 2026. During 2026, Bear Co. sells goods that cost it \$240,000 to Cub Supply for \$300,000. By year end, Cub Supply has resold 75% of the goods to customers for \$315,000 and holds the rest in inventory. What total gross profit on these goods do the two members report for 2026?

- \$45,000
  > This is only Bear Co.'s share, the profit on the goods Cub Supply resold. Cub Supply also reports its own gross profit on its sales to customers.
- \$90,000
  > This is only Cub Supply's gross profit. Bear Co. also takes into account its profit on the 75% of the goods that have left the group.
- [o] \$135,000
  > Cub Supply reports \$315,000 - \$225,000 = \$90,000, and Bear Co. takes into account 75% of its \$60,000 profit, \$45,000.
- \$150,000
  > This adds all of Bear Co.'s \$60,000 profit to Cub Supply's \$90,000. The profit on the 25% of the goods still in Cub Supply's inventory is deferred.

Cub Supply's cost of goods sold is what it paid Bear Co. for the goods it resold, 75% × \$300,000 = \$225,000, so its gross profit is \$90,000. Bear Co.'s intercompany profit is \$60,000, and it takes into account the 75% that matches the goods Cub Supply sold to customers, \$45,000, deferring the other \$15,000. Together the members report \$135,000, exactly what a single corporation would have earned: \$315,000 of sales less its own \$180,000 cost of the goods sold (75% × \$240,000).

</MultipleChoice>

### Land and Other Property Held by the Group {/* #land-and-other-property-held-by-the-group */}

For land and other property that is not depreciated, S's entire gain is deferred until B sells the property outside the group. When it does, S takes its gain into account and B reports its own gain or loss, and the two together equal what a single corporation would have reported.

> **Example:** In 2026, Panda Retail sells investment land with a basis of \$70,000 to Panda Industries for \$100,000. Panda Retail's \$30,000 gain is deferred, and nothing is reported in 2026. In 2027, Panda Industries sells the land to an outsider for \$110,000:
>
> | | Panda Retail (S) | Panda Industries (B) | Group |
> |---|---:|---:|---:|
> | 2026 | \$0 | \$0 | \$0 |
> | 2027 | \$30,000 | \$10,000 | \$40,000 |
>
> The group's \$40,000 gain equals \$110,000 - \$70,000, the gain a single corporation would have had. If Panda Industries had sold the land for only \$90,000, it would report a \$10,000 loss, and Panda Retail would still take its full \$30,000 gain into account in 2027, for a group gain of \$20,000 (\$90,000 - \$70,000).

An intercompany **loss** works the same way: it is deferred until B sells outside the group, then taken into account. It is not disallowed, as a loss on a sale to a related party outside a consolidated group can be (see [Related Party Transactions](../property-transactions/related-party-transactions.md#loss-disallowance-irc-267a1)).

<MultipleChoice>

In 2026, Kodiak Realty Inc. sells investment land with a basis of \$200,000 to Cub Supply Inc., a member of the same consolidated group, for \$160,000. In 2027, Cub Supply sells the land to an unrelated buyer for \$175,000. Both members hold the land as an investment. What net gain or loss on the land does the group report for 2026 and 2027, respectively?

- [o] \$0; \$25,000 loss
  > Kodiak Realty's \$40,000 loss is deferred in 2026. In 2027, it is taken into account along with Cub Supply's \$15,000 gain, a net loss of \$25,000.
- \$0; \$15,000 gain
  > This treats Kodiak Realty's loss as permanently disallowed, as under the related party rule. Within a consolidated group, an intercompany loss is deferred, not disallowed.
- \$0; \$40,000 loss
  > This takes Kodiak Realty's deferred loss into account but leaves out Cub Supply's own \$15,000 gain on the sale to the outsider.
- \$40,000 loss; \$15,000 gain
  > This deducts Kodiak Realty's loss when it sells to Cub Supply. An intercompany loss waits until the land leaves the group.

Kodiak Realty's \$40,000 loss on the sale to Cub Supply is an intercompany item, deferred while the land stays in the group. When Cub Supply sells to an outsider in 2027, it reports a \$15,000 gain (\$175,000 - \$160,000), and Kodiak Realty takes its \$40,000 loss into account. The group's net \$25,000 loss equals a single corporation's result, \$175,000 - \$200,000.

</MultipleChoice>

### Depreciable Property {/* #depreciable-property */}

When B buys depreciable property from S, B depreciates its higher cost. S's gain is taken into account each year in an amount equal to B's extra depreciation, so the two offset and the group's net deduction is the depreciation a single corporation would have had. The gain taken in this way is ordinary income, because it offsets ordinary depreciation.

> **Example:** Panda Industries bought equipment for \$100,000 on January 1, 2024, and depreciates it straight-line over 10 years. (To keep the numbers round, the example ignores bonus depreciation and conventions, as the regulation's own example does.) On January 1, 2026, with an adjusted basis of \$80,000, it sells the equipment to Panda Retail for \$130,000, a **\$50,000** intercompany gain.
>
> Panda Retail continues Panda Industries' depreciation on the first \$80,000 of its basis, \$10,000 a year, and depreciates the \$50,000 of extra basis as new 10-year property, \$5,000 a year, for a total of \$15,000. Each year, Panda Industries takes **\$5,000** of its gain into account as ordinary income. The group's net deduction stays at \$10,000, as if the sale had not happened.
>
> If Panda Retail sells the equipment to an outsider on January 1, 2028 for \$110,000, its basis is \$100,000 (\$130,000 - 2 × \$15,000), so it reports a \$10,000 gain, and Panda Industries takes the remaining **\$40,000** (\$50,000 - 2 × \$5,000) into account. The group's total gain is \$50,000, which equals \$110,000 minus the \$60,000 basis a single corporation would have had after four years of \$10,000 depreciation.

<MultipleChoice>

On January 1, 2024, Bear Co. bought equipment for \$80,000 and began depreciating it straight-line over 8 years. On January 1, 2026, when its adjusted basis is \$60,000, Bear Co. sells it to its wholly owned subsidiary Cub Supply Inc. for \$92,000. Cub Supply continues Bear Co.'s depreciation of \$10,000 a year on \$60,000 of its basis and depreciates the \$32,000 excess straight-line over 8 years as new property. On January 1, 2028, Cub Supply sells the equipment to an unrelated buyer for \$70,000. Ignore conventions and bonus depreciation. What total gain does the group report in 2028 on these transactions?

- \$6,000
  > This is only Cub Supply's gain on the sale. Bear Co. also takes the rest of its deferred gain into account when the equipment leaves the group.
- \$24,000
  > This is only Bear Co.'s remaining deferred gain. Cub Supply also reports its own \$6,000 gain on the sale.
- [o] \$30,000
  > Cub Supply's gain is \$70,000 - \$64,000 = \$6,000, and Bear Co. takes into account the \$24,000 of its gain still deferred after matching Cub Supply's extra depreciation in 2026 and 2027.
- \$38,000
  > This adds Bear Co.'s whole \$32,000 gain to Cub Supply's \$6,000. Bear Co. already took \$4,000 into account in each of 2026 and 2027, matching Cub Supply's extra depreciation.

Cub Supply's depreciation is \$10,000 + \$32,000 ÷ 8 = \$14,000 a year, so its basis on January 1, 2028, is \$92,000 - \$28,000 = \$64,000, and it reports a \$6,000 gain. Bear Co. took \$4,000 of its \$32,000 gain into account in each of 2026 and 2027 to offset Cub Supply's extra depreciation, and it takes the remaining \$24,000 into account in 2028. The group's \$30,000 equals the gain a single corporation would have had: \$70,000 less a \$40,000 basis after four years of \$10,000 depreciation.

</MultipleChoice>

<MultipleChoice>

On January 1, 2024, Panda Industries bought equipment for \$60,000 and began depreciating it straight-line over 6 years. On January 1, 2026, when its adjusted basis is \$40,000, Panda Industries sells it for \$70,000 to Panda Retail, a member of the same consolidated group. Panda Retail continues Panda Industries' depreciation of \$10,000 a year on \$40,000 of its basis and depreciates the \$30,000 excess straight-line over 5 years as new property. Ignore conventions and bonus depreciation. What amount of its intercompany gain does Panda Industries take into account in 2026, and what is its character?

- [o] \$6,000 of ordinary income
  > Panda Retail's depreciation exceeds what a single corporation would have deducted by \$30,000 ÷ 5 = \$6,000, and the gain that offsets it is ordinary.
- \$6,000 of §1231 gain
  > The amount is right, but the gain taken into account to match Panda Retail's extra depreciation offsets an ordinary deduction, so it is ordinary income.
- \$16,000 of ordinary income
  > This matches all of Panda Retail's \$16,000 of depreciation. Only the \$6,000 of extra depreciation from the higher basis is matched; the other \$10,000 is what a single corporation would have deducted anyway.
- \$30,000 of ordinary income
  > This takes the whole gain into account in the year of the sale. A gain on depreciable property sold within the group is deferred and taken into account as the buyer depreciates.

Panda Industries' intercompany gain is \$70,000 - \$40,000 = \$30,000. Panda Retail deducts \$16,000 a year: \$10,000 continuing Panda Industries' depreciation and \$6,000 on the \$30,000 of extra basis. A single corporation would have deducted only \$10,000, so Panda Industries takes \$6,000 of its gain into account each year, as ordinary income, and the group's net deduction stays at \$10,000. The other \$24,000 waits for later years' depreciation, a sale outside the group, or an event that accelerates it.

</MultipleChoice>

### Services, Rent, and Interest {/* #services-rent-and-interest */}

When one member performs services for another, rents it property, or lends it money, S's income and B's deduction usually fall in the same year and cancel out in CTI. Nothing needs to be adjusted, but both sides must stay in: removing only the income, or only the deduction, is a common error. If B capitalizes the cost instead of deducting it (for example, fees for work on a building B is constructing), S's income is deferred and taken into account as B depreciates the building. S's intercompany item includes its own costs of doing the work, so what is deferred is S's net profit: its fee less the salaries and other expenses it deducted for the job.

<MultipleChoice>

Bear Co., Cub Supply Inc., and Kodiak Realty Inc. file a consolidated return for 2026. Computed as if each filed alone, their taxable incomes total \$1,000,000. In 2026, Bear Co. charged Kodiak Realty an \$80,000 fee for managing the construction of a new office building and deducted \$50,000 of salaries and other costs of doing the work. Kodiak Realty capitalized the fee into the building, which is still under construction at year-end. Cub Supply also paid Bear Co. \$30,000 of rent for warehouse space and deducted it. There are no other intercompany transactions and no consolidated items. What is the group's 2026 CTI?

- \$920,000
  > This defers the whole \$80,000 fee. S's related costs are part of its intercompany item, so only the \$30,000 net profit is deferred.
- \$940,000
  > This defers the \$30,000 profit on the fee but also removes Bear Co.'s rent income. The rent is income to Bear Co. and a deduction to Cub Supply in the same year, so it needs no adjustment.
- [o] \$970,000
  > Bear Co.'s \$30,000 net profit on the fee (\$80,000 - \$50,000) is deferred because Kodiak Realty capitalized the fee. The rent offsets by itself.
- \$1,000,000
  > This makes no adjustment for the fee. Kodiak Realty has not deducted it, so Bear Co.'s profit is deferred until Kodiak Realty depreciates the building.

Intercompany fees that the paying member deducts in the same year cancel out, as the rent does here. When the payer capitalizes the fee, there is nothing to match yet, so S's net intercompany income, the \$80,000 fee less its \$50,000 of related costs, is deferred. CTI is \$1,000,000 - \$30,000 = \$970,000. Bear Co. will take the \$30,000 into account as Kodiak Realty depreciates the building after placing it in service.

</MultipleChoice>

<MultipleChoice>

Bear Co. and its wholly owned subsidiary Cub Supply Inc. file consolidated returns. In 2026, Bear Co.'s engineers install a new machine that Cub Supply bought for its own use. Bear Co. charges Cub Supply a \$50,000 fee and deducts \$30,000 of salaries and other costs of doing the work. Cub Supply capitalizes the fee into the machine, places the machine in service on January 1, 2027, and depreciates it straight-line over 5 years. Ignore conventions and bonus depreciation. What amount of Bear Co.'s deferred income from the fee is taken into account in 2027?

- \$0
  > This keeps the profit deferred until Cub Supply sells the machine, as for land. Because the fee is part of a depreciable asset, Bear Co. takes its profit into account as Cub Supply depreciates it.
- [o] \$4,000
  > Bear Co.'s deferred net profit of \$20,000 (\$50,000 - \$30,000) is taken into account over the machine's 5-year life, \$4,000 a year.
- \$10,000
  > This matches Cub Supply's depreciation on the whole \$50,000 fee. Bear Co.'s costs were part of its intercompany item, so only its \$20,000 net profit was deferred.
- \$20,000
  > This takes the whole deferred profit into account when the machine is placed in service. It comes in only as Cub Supply depreciates the machine.

Bear Co.'s intercompany item is its \$50,000 fee less the \$30,000 it spent on the job. Because Cub Supply capitalized the fee, the \$20,000 net profit was deferred in 2026. Once the machine is in service, Cub Supply deducts \$10,000 a year of depreciation on the fee, and Bear Co. takes \$20,000 ÷ 5 = \$4,000 of its profit into account each year from 2027 through 2031. The group's net deduction, \$6,000 a year, is depreciation on the \$30,000 that a single corporation would have spent.

</MultipleChoice>

### Intercompany Dividends {/* #intercompany-dividends */}

A dividend from one member to another is **excluded** from the receiving member's gross income. No DRD is claimed on it, and it does not count in the DRD limit. Instead, the parent reduces its basis in the paying subsidiary's stock (see [Basis in Subsidiary Stock](#basis-in-subsidiary-stock)). Dividends from corporations **outside** the group, even ones the parent owns 79% of, are included in income and get the regular DRD.

<MultipleChoice>

The Bear Co. group's 2026 consolidated return includes three dividends received by Bear Co.: \$100,000 from Cub Supply Inc., a member of the group; \$50,000 from Polar Inc., a domestic corporation in which Bear Co. owns 79% of the vote and value; and \$20,000 from Panda Industries, a domestic corporation in which Bear Co. owns 10%. The group's CTI before the DRD is \$2,000,000. What is the group's dividends-received deduction?

- [o] \$42,500
  > The Cub Supply dividend is excluded, with no DRD. Polar's dividend gets the 65% DRD (\$32,500) and Panda's the 50% DRD (\$10,000).
- \$45,500
  > This gives Panda's dividend the 65% DRD. A payer owned less than 20% gets the 50% DRD.
- \$60,000
  > This gives Polar's dividend a 100% DRD as if Polar were a member. At 79%, Polar is outside the group, so the regular 65% DRD applies.
- \$142,500
  > This also claims a 100% DRD on Cub Supply's dividend. A dividend between members is excluded from income, so there is no DRD to claim.

Dividends between members of the group are excluded from income, so Cub Supply's \$100,000 dividend never enters CTI and gets no DRD. Polar and Panda are outside the group (79% falls short of 80%), so their dividends are included and get the regular DRD: 65% × \$50,000 = \$32,500 for Polar, owned 20% or more, and 50% × \$20,000 = \$10,000 for Panda, owned less than 20%. The limit, measured on CTI, does not apply. The DRD is \$42,500.

</MultipleChoice>

<MultipleChoice>

At the start of 2026, Bear Co.'s basis in the stock of its wholly owned subsidiary Cub Supply Inc., a member of its consolidated group, is \$50,000. In 2026, Cub Supply has no taxable income or loss and no other items, and it pays Bear Co. a \$90,000 cash dividend out of earnings it accumulated in earlier years as a member. What amount of the dividend is included in the group's CTI, and what is Bear Co.'s basis in the Cub Supply stock at the end of 2026, respectively?

- [o] \$0; (\$40,000)
  > The dividend is excluded, and it reduces Bear Co.'s basis by \$90,000, to \$40,000 below zero, an excess loss account.
- \$0; \$0
  > This stops the basis reduction at zero. In a consolidated group, basis can go below zero; the negative amount is an excess loss account.
- \$0; \$50,000
  > This excludes the dividend but leaves Bear Co.'s basis unchanged. An intercompany dividend reduces the parent's basis in the paying member's stock.
- \$90,000; \$50,000
  > This treats the dividend like one from a corporation outside the group. A dividend between members is excluded from income, and no DRD is needed.

A dividend from one member to another is excluded from the recipient's income, so none of the \$90,000 enters CTI. Instead, Bear Co. reduces its basis in the Cub Supply stock by the amount distributed. The \$90,000 reduction exceeds the \$50,000 basis by \$40,000, leaving an excess loss account of \$40,000. Nothing is taxed now, but if Bear Co. sells the Cub Supply stock or Cub Supply leaves the group, the excess loss account is taken into income.

</MultipleChoice>

### The Acceleration Rule {/* #the-acceleration-rule */}

Sometimes the matching rule can no longer work, because S or B is leaving the group, or because the property leaves in a way that will never produce a matching item for B. In that case, the **acceleration rule** takes S's remaining deferred item into account immediately before the event. If Panda Industries sold all of Panda Retail's stock in the depreciation example above at the end of 2027, Panda Industries would take its remaining \$40,000 of deferred gain into account on the group's 2027 return.

<MultipleChoice>

On January 1, 2026, Kodiak Realty Inc. sells equipment with an adjusted basis of \$90,000 to Cub Supply Inc., another member of the Bear Co. consolidated group, for \$150,000. Cub Supply continues Kodiak Realty's depreciation on \$90,000 of its basis and depreciates the \$60,000 excess straight-line over 5 years as new property. At the end of the day on December 31, 2027, Bear Co. sells all of the Cub Supply stock to an unrelated buyer; Cub Supply still holds the equipment. Ignore conventions and bonus depreciation. What total amount of its intercompany gain does Kodiak Realty take into account in 2027?

- \$12,000
  > This is only the 2027 matching amount, equal to Cub Supply's extra depreciation. When Cub Supply leaves the group, the rest of the deferred gain is accelerated.
- \$36,000
  > This is only the accelerated amount. Kodiak Realty also takes \$12,000 into account in 2027 under the matching rule, for Cub Supply's extra depreciation that year.
- [o] \$48,000
  > \$12,000 matches Cub Supply's 2027 extra depreciation, and the remaining \$36,000 is accelerated immediately before Cub Supply leaves the group.
- \$60,000
  > This is the whole gain. Kodiak Realty already took \$12,000 into account in 2026, matching that year's extra depreciation.

Kodiak Realty's intercompany gain is \$150,000 - \$90,000 = \$60,000. Cub Supply's extra depreciation is \$60,000 ÷ 5 = \$12,000 a year, so Kodiak Realty takes \$12,000 into account in each of 2026 and 2027. When Cub Supply leaves the group at the end of 2027, the matching rule can no longer work, so the remaining \$60,000 - \$24,000 = \$36,000 is taken into account immediately before it leaves. The 2027 total is \$12,000 + \$36,000 = \$48,000.

</MultipleChoice>

<MultipleChoice>

Kodiak Realty Inc. sold land to Bear Co., the common parent of their consolidated group, in 2024 at a \$40,000 gain, which is still deferred because Bear Co. still holds the land. At the end of the day on December 31, 2026, Bear Co. sells all of the Kodiak Realty stock to an unrelated buyer. How is Kodiak Realty's deferred gain treated?

- Taken into account on the group's return when Bear Co. later sells the land
  > That is when the matching rule would take the gain into account if both members stayed. Once Kodiak Realty leaves, its gain can no longer be matched with Bear Co.'s later sale, so it is accelerated.
- Taken into account on Kodiak Realty's own return when Bear Co. sells the land
  > Kodiak Realty's separate returns cover only the time after it leaves. The gain is taken into account immediately before it leaves, while it is still a member.
- Never taken into account, because the selling member has left the group
  > Deferral never erases an intercompany gain. When the selling member leaves, the gain is accelerated rather than lost.
- [o] Taken into account on the group's 2026 return, before Kodiak Realty leaves
  > Because the seller is leaving, the matching rule can no longer work, so the acceleration rule takes the gain into account immediately before Kodiak Realty leaves the group.

The acceleration rule applies whenever the matching rule can no longer work, and that includes S leaving the group, not just B. Kodiak Realty takes its \$40,000 gain into account immediately before it leaves, on the group's 2026 return. The gain is part of Kodiak Realty's income in the group, so it also increases Bear Co.'s basis in the Kodiak Realty stock, which reduces Bear Co.'s gain on selling that stock. Bear Co. keeps its cost basis in the land, and when it sells the land, it reports only its own gain or loss.

</MultipleChoice>

---

## Worked Case: The Bear Co. Group {/* #worked-case-the-bear-co-group */}

### The Facts {/* #the-facts */}

Bear Co., a manufacturer, has owned all of the stock of **Cub Supply Inc.**, a distributor, and **Kodiak Realty Inc.**, which owns and leases commercial buildings, since 2018. The three calendar-year corporations have filed consolidated returns every year since. Bear Co. also owns 25% of **Polar Inc.**, an unrelated domestic corporation.

```mermaid
flowchart TD
  B["Bear Co.<br/>common parent"] -->|"100%"| C["Cub Supply Inc."]
  B -->|"100%"| K["Kodiak Realty Inc."]
  B -->|"25%"| P["Polar Inc.<br/>not a member"]
```

Each member's 2026 results, computed as if it filed alone, are:

| Item | Bear Co. | Cub Supply | Kodiak Realty |
|---|---:|---:|---:|
| Ordinary income (loss) | \$600,000 | \$150,000 | (\$150,000) |
| Dividend from Cub Supply | \$60,000 | | |
| Dividend from Polar Inc. | \$40,000 | | |
| Capital gain (loss) | (\$20,000) | \$100,000 | |
| §1231 gain (loss) | | (\$20,000) | \$50,000 |
| Charitable contributions | \$30,000 | \$25,000 | \$0 |

The intercompany transactions behind these figures are:

- **Inventory.** Bear Co. sold goods that cost \$200,000 to Cub Supply for \$300,000. Bear Co.'s ordinary income includes the \$100,000 profit. Cub Supply resold 70% of the goods to customers in 2026, so its cost of goods sold includes \$210,000 for them, and 30% are in its ending inventory.
- **Land.** On June 1, 2026, Cub Supply sold investment land it had held since 2019 (basis \$150,000) to Kodiak Realty for \$250,000. Kodiak Realty also holds the land as an investment. Cub Supply's \$100,000 capital gain is that sale.
- **Interest and fees.** Bear Co. received \$30,000 of interest on a loan to Cub Supply and \$24,000 of management fees from Kodiak Realty. Both are in Bear Co.'s ordinary income and deducted by the payers.
- **Dividend.** Cub Supply paid Bear Co. a \$60,000 cash dividend.

The other items involve outsiders. Bear Co. sold stock of an unrelated company at a \$20,000 long-term capital loss. Cub Supply sold old delivery equipment at a \$20,000 loss, and Kodiak Realty sold a storage lot it used in its business at a \$50,000 gain; both are §1231 items, and the group has no net §1231 losses in the prior five years. All contributions were paid in cash to public charities.

### 2026: The Consolidation Worksheet {/* #2026-the-consolidation-worksheet */}

| Step | Amount |
|---|---:|
| Members' ordinary income: \$600,000 + \$150,000 - \$150,000 | \$600,000 |
| Defer Bear Co.'s profit on goods in Cub's inventory: 30% × \$100,000 | (\$30,000) |
| Intercompany interest and fees: income and deductions offset | \$0 |
| **Ordinary income after intercompany adjustments** | **\$570,000** |
| Consolidated net §1231 gain: \$50,000 - \$20,000, treated as long-term capital gain | \$30,000 |
| Bear Co.'s capital loss | (\$20,000) |
| Cub Supply's \$100,000 gain on the land sold to Kodiak: deferred | \$0 |
| **Consolidated capital gain net income** | **\$10,000** |
| Dividend from Polar Inc. (the \$60,000 from Cub Supply is excluded) | \$40,000 |
| **Adjusted CTI** | **\$620,000** |
| Charitable deduction: \$55,000 - \$6,200 floor (1% × \$620,000) | (\$48,800) |
| CTI before the DRD | \$571,200 |
| DRD: 65% × \$40,000 | (\$26,000) |
| **Consolidated taxable income** | **\$545,200** |
| **Tax at 21%** | **\$114,492** |

Walking through the steps:

- **Intercompany items.** Only the inventory profit on goods still inside the group and the land gain are deferred. The \$70,000 of inventory profit on goods Cub Supply resold stays in income, because the group sold those goods to outsiders. The interest and fees need no entry, and the intercompany dividend is simply left out.
- **§1231 and capital items.** Netting the group's §1231 items gives a \$30,000 net gain, which becomes long-term capital gain and absorbs Bear Co.'s \$20,000 capital loss. On its own return, Bear Co. could not have deducted that loss at all this year.
- **Charitable contributions.** The group's contributions total \$55,000. The floor is \$6,200 and the cap is \$62,000. Because the contributions do not exceed the cap, the group deducts \$48,800, and the \$6,200 below the floor is lost for good rather than carried forward.
- **DRD.** The DRD limit, 65% × \$571,200 = \$371,280, is far above the \$26,000 DRD, so it does not apply.

Because the DRD limit is measured on CTI, one member's loss can make it bind even when the member that received the dividend has plenty of income of its own. The limit still does not apply if the full DRD would create or increase a consolidated NOL.

<MultipleChoice>

Bear Co. and its wholly owned subsidiary Cub Supply Inc. file a consolidated return for 2026. Bear Co. has \$300,000 of ordinary income, not counting a \$100,000 dividend it receives from Polar Inc., a domestic corporation in which it owns 25%. Cub Supply has a \$310,000 ordinary loss. The group has no other items. What is the group's 2026 CTI?

- \$25,000
  > This allows the full \$65,000 DRD by testing the limit against Bear Co.'s own \$400,000 of income. The limit is measured on the group's CTI before the DRD, \$90,000.
- [o] \$31,500
  > CTI before the DRD is \$90,000. Subtracting the full \$65,000 DRD would not create an NOL, so the DRD is limited to 65% × \$90,000 = \$58,500.
- \$45,000
  > This uses the 50% DRD and limit for a payer owned less than 20%. Bear Co. owns 25% of Polar, so the rate is 65%.
- \$90,000
  > This allows no DRD, as if the limit were measured on the group's income without the dividend, a \$10,000 loss. The limit is measured on CTI before the DRD, which includes the dividend.

The DRD is a consolidated item. CTI before the DRD is \$300,000 + \$100,000 - \$310,000 = \$90,000. The full DRD, 65% × \$100,000 = \$65,000, would leave \$25,000 of CTI, so it does not create an NOL, and the taxable income limit applies: 65% × \$90,000 = \$58,500. CTI is \$90,000 - \$58,500 = \$31,500. On a separate return, Bear Co. would have deducted the full \$65,000, but Cub Supply's loss would then be an NOL of its own.

</MultipleChoice>

<MultipleChoice>

Bear Co., Cub Supply Inc., and Kodiak Realty Inc. file a consolidated return for 2026. Bear Co. has a \$20,000 long-term capital loss on stock of an unrelated company. Cub Supply has a \$60,000 §1231 gain on a parking lot it used in its business, sold to an unrelated buyer, and an \$80,000 capital gain on investment land it sold to Kodiak Realty, which still holds the land. Kodiak Realty has a \$25,000 §1231 loss on equipment sold to an unrelated buyer. The group has no net §1231 losses in the prior five years. What is the group's consolidated capital gain net income for 2026?

- \$0
  > This treats the net §1231 gain as ordinary income, which leaves the capital items as a net loss. A net §1231 gain is treated as long-term capital gain.
- [o] \$15,000
  > The group's net §1231 gain of \$35,000 is long-term capital gain, and it absorbs Bear Co.'s \$20,000 capital loss. The gain on the land sold to Kodiak Realty is deferred.
- \$40,000
  > This nets §1231 items member by member, treating Cub Supply's \$60,000 gain as capital and Kodiak Realty's \$25,000 loss as ordinary. All members' §1231 items are netted together.
- \$95,000
  > This includes Cub Supply's \$80,000 gain on the land sold to Kodiak Realty. That intercompany gain is deferred while the land stays in the group.

The group nets all members' §1231 items: \$60,000 - \$25,000 = \$35,000, a net gain, which is treated as long-term capital gain because there are no prior net §1231 losses to recapture. Netted with Bear Co.'s \$20,000 capital loss, it leaves \$15,000 of consolidated capital gain net income. Cub Supply's \$80,000 gain on the land is an intercompany item, deferred until Kodiak Realty sells the land outside the group. On a separate return, Bear Co. could not have deducted its capital loss at all this year.

</MultipleChoice>

### What Consolidation Changed {/* #what-consolidation-changed */}

Filed separately, the three members would have reported:

| Member | Separate returns |
|---|---:|
| Bear Co. | \$591,000 |
| Cub Supply | \$209,300 |
| Kodiak Realty | NOL of \$100,000 |
| **Total taxable income** | **\$800,300** |
| **Tax at 21%** | **\$168,063** |

Bear Co.'s separate figure is \$700,000 of income before the charitable deduction (including both dividends), less a \$23,000 charitable deduction and an \$86,000 DRD (65% of the Polar dividend and 100% of the Cub dividend). Cub Supply's is \$230,000 (with the land gain and its §1231 loss as an ordinary loss), less a \$20,700 charitable deduction, with \$4,300 of contributions carried forward. Bear Co.'s \$20,000 capital loss would be carried to other years. Kodiak Realty's \$150,000 loss, less its \$50,000 §1231 gain, is a \$100,000 NOL.

Consolidation lowers 2026 taxable income by **\$255,100** and the tax by **\$53,571**. The pieces are Kodiak Realty's \$100,000 loss, used now instead of carried forward; \$130,000 of deferred intercompany gain (\$30,000 on inventory and \$100,000 on land); Bear Co.'s \$20,000 capital loss, absorbed by the group's §1231 gain; and a charitable deduction that is \$5,100 larger. Most of this is timing. The deferred gains come back in 2027, and on separate returns the NOL and capital loss would have carried forward to later years, usable only if those members had enough income of the right kind. The intercompany dividend changes nothing: separately, Bear Co. would have deducted all of it.

<MultipleChoice>

Bear Co. and its wholly owned subsidiary Cub Supply Inc. have always filed separate returns. For 2026, Bear Co.'s separate taxable income is \$700,000, which includes a \$60,000 gain on land it sold to Cub Supply during the year; Cub Supply still holds the land. Cub Supply has a \$250,000 operating loss for 2026, its first loss. Neither has any other intercompany or consolidated items. By how much would the two corporations' combined 2026 federal income tax fall if they filed a consolidated return for 2026 instead of separate returns?

- \$12,600
  > This counts only the deferral of the \$60,000 land gain. Consolidation also lets Cub Supply's \$250,000 loss offset Bear Co.'s income in 2026.
- \$52,500
  > This counts only Cub Supply's loss. On a consolidated return, Bear Co.'s \$60,000 gain on the sale to Cub Supply is also deferred while the land stays in the group.
- \$54,600
  > This limits the offset to 80% of Cub Supply's loss. The 80% limit applies to NOL carryforwards, not to a member's current-year loss on a consolidated return.
- [o] \$65,100
  > CTI is \$700,000 - \$60,000 - \$250,000 = \$390,000, so the tax falls from \$147,000 to \$81,900. The difference is 21% × \$310,000.

Filed separately, Bear Co. pays 21% × \$700,000 = \$147,000, and Cub Supply pays nothing but cannot carry its NOL back. Consolidated, the land gain is deferred and Cub Supply's loss offsets Bear Co.'s income in the same year: CTI is \$390,000 and the tax is \$81,900, a saving of \$65,100. Most of it is timing. The \$60,000 gain comes back when the land leaves the group, and on separate returns Cub Supply's NOL would have reduced its own future income.

</MultipleChoice>

### 2027: The Land Leaves the Group {/* #2027-the-land-leaves-the-group */}

In 2027, Cub Supply sells the rest of the goods it bought from Bear Co. to customers, and on October 1, 2027, Kodiak Realty sells the land to an unrelated buyer for \$280,000. The members' ordinary results, computed as if each filed alone, are Bear Co. \$650,000, Cub Supply \$180,000, and Kodiak Realty (\$60,000), and there are no other capital, §1231, dividend, or charitable items.

| Step | Amount |
|---|---:|
| Members' ordinary income: \$650,000 + \$180,000 - \$60,000 | \$770,000 |
| Bear Co.'s deferred inventory profit, now that the goods are sold | \$30,000 |
| **Ordinary income** | **\$800,000** |
| Kodiak Realty's gain on the land: \$280,000 - \$250,000 | \$30,000 |
| Cub Supply's deferred gain on the land, taken into account now | \$100,000 |
| **Consolidated capital gain net income** | **\$130,000** |
| **Consolidated taxable income** | **\$930,000** |
| **Tax at 21%** | **\$195,300** |

Over the two years, the land produces exactly what a single corporation would have reported:

| Year | Cub Supply (S) | Kodiak Realty (B) | Group |
|---|---:|---:|---:|
| 2026 | \$0 | \$0 | \$0 |
| 2027 | \$100,000 | \$30,000 | \$130,000 |

The group's \$130,000 equals the outside price of \$280,000 minus Cub Supply's original \$150,000 basis. Both pieces are long-term capital gain: the holding periods of Cub Supply and Kodiak Realty are added together, and neither holds land for sale to customers.

<MultipleChoice>

Grizzly Inc. and its wholly owned subsidiary Sun Bear Sporting Inc. file consolidated returns. In 2026, Grizzly sold goods to Sun Bear Sporting at a \$50,000 profit, and 40% of them were still in Sun Bear Sporting's inventory at the end of 2026. In 2027, Sun Bear Sporting sells the rest of those goods to customers. Also in 2027, Grizzly sells it more goods at a \$120,000 profit, and 20% of them are in Sun Bear Sporting's inventory at the end of 2027. Computed as if each filed alone, the members' 2027 taxable incomes total \$900,000, including the full \$120,000 profit. There are no other intercompany or consolidated items. What is the group's 2027 CTI?

- \$876,000
  > This defers the 2027 profit on goods still held but does not take back the \$20,000 deferred in 2026. Those goods were sold to customers in 2027, so that profit is now taken into account.
- [o] \$896,000
  > \$900,000 + \$20,000 of 2026 profit taken into account now that the goods are sold - \$24,000 of 2027 profit on goods still in inventory (20% × \$120,000).
- \$920,000
  > This takes the 2026 profit into account but does not defer the profit on goods from the 2027 sale still in Sun Bear Sporting's inventory.
- \$926,000
  > This takes back all \$50,000 of the 2026 profit. Only the \$20,000 on goods still held at the end of 2026 was deferred; the rest was taxed in 2026.

Each year's inventory adjustment has two parts. Profit deferred at the end of 2026, 40% × \$50,000 = \$20,000, is taken into account in 2027 when Sun Bear Sporting sells those goods. Profit on 2027 sales still in ending inventory, 20% × \$120,000 = \$24,000, is deferred to 2028. CTI is \$900,000 + \$20,000 - \$24,000 = \$896,000.

</MultipleChoice>

---

## Consolidated Net Operating Losses {/* #consolidated-net-operating-losses */}

### The CNOL and the 80% Limit {/* #the-cnol-and-the-80-limit */}

If the group's deductions exceed its income, the result is a **consolidated net operating loss (CNOL)**. It follows the single-corporation NOL rules in [C Corporations](./c-corporations.md#net-operating-losses): for a loss arising after 2017, no carryback (except for farming losses), an indefinite carryforward, and a deduction limited to **80% of CTI** computed before the NOL deduction (see [Carryforward and the 80% Limit](./c-corporations.md#carryforward-and-the-80-limit)).

The CNOL belongs to the group, but it is also **attributed to the members** that produced it, in proportion to their separate losses. The attribution matters when a member leaves, because the departing member takes its share with it.

> **Example:** In 2025, Panda Industries has \$100,000 of income and its subsidiary Panda Retail has a \$500,000 loss, so the Panda group has a **\$400,000** CNOL. Panda Retail is the only member with a loss, so the whole CNOL is attributed to it. In 2026, the group's CTI before the NOL deduction is \$300,000. The deduction is limited to 80% × \$300,000 = **\$240,000**, so CTI is \$60,000 and the tax is \$12,600. The remaining **\$160,000** carries forward to 2027. If Panda Industries sold Panda Retail's stock, Panda Retail would take whatever part of the \$160,000 the group had not used in the year of the sale.

When more than one member has a loss, the CNOL is split among them by their **separate NOLs**, each computed from that member's own items as if it were the only member. A member with income gets no share, and its income does not reduce any one member's portion; it reduces the CNOL as a whole.

<MultipleChoice>

Bear Co., Cub Supply Inc., and Kodiak Realty Inc. file a consolidated return for 2026, the group's first loss year. Bear Co. has \$120,000 of taxable income, and Cub Supply and Kodiak Realty have losses of \$300,000 and \$100,000, all from ordinary items. At the end of the day on December 31, 2026, Bear Co. sells all of the Cub Supply stock to an unrelated buyer. What amount of the group's 2026 CNOL does Cub Supply carry to its separate return for 2027?

- \$140,000
  > This splits the \$280,000 CNOL equally between the two loss members. It is apportioned by their separate losses, 3 to 1.
- \$180,000
  > This nets all of Bear Co.'s income against Cub Supply's loss. Bear Co.'s income reduces the CNOL as a whole, which is then shared by the loss members in proportion to their separate losses.
- [o] \$210,000
  > The CNOL is \$120,000 - \$300,000 - \$100,000 = (\$280,000), and Cub Supply's share is \$300,000 / \$400,000 of it.
- \$300,000
  > This is Cub Supply's whole separate loss. Part of it was absorbed by Bear Co.'s income in the consolidated computation, so only its share of the \$280,000 CNOL remains.

The group's 2026 CNOL is \$280,000. It is attributed to the members with separate NOLs in proportion to them: Cub Supply \$300,000 / \$400,000 × \$280,000 = \$210,000, and Kodiak Realty \$70,000. The group cannot use a 2026 loss in 2026, and a post-2017 CNOL cannot be carried back, so when Cub Supply leaves at the end of 2026, it takes its full \$210,000 share to its separate return years, starting with 2027.

</MultipleChoice>

<MultipleChoice>

Panda Industries and its wholly owned subsidiary Panda Retail have filed consolidated returns every year since 2015. The group has a \$600,000 CNOL from 2024, all of it attributed to Panda Retail. In 2026, the group's CTI before the NOL deduction is \$350,000, of which Panda Retail's items contribute \$25,000. What is the group's 2026 NOL deduction?

- \$20,000
  > This limits the deduction to 80% of Panda Retail's own contribution to CTI, the SRLY rule. That rule applies to losses a member brings into the group, not to a CNOL the group itself incurred.
- \$25,000
  > This limits the deduction to Panda Retail's own income. A CNOL belongs to the group and offsets all members' income; attribution matters when a member leaves.
- [o] \$280,000
  > The CNOL is a group loss, deducted against the group's CTI up to the 80% limit: 80% × \$350,000.
- \$350,000
  > This leaves out the 80% limit. A CNOL arising after 2017 can offset only 80% of CTI computed before the NOL deduction.

The 2024 loss arose while Panda Retail was a member, so it is the group's CNOL. Attributing it to Panda Retail matters only if Panda Retail leaves; while it stays, the CNOL offsets the income of every member. The deduction is limited to 80% of CTI before the NOL deduction, 80% × \$350,000 = \$280,000. CTI is \$70,000, and \$320,000 of the CNOL carries forward to 2027.

</MultipleChoice>

### Losses Brought Into the Group: SRLY and §382 {/* #losses-brought-into-the-group-srly-and-382 */}

A group cannot buy a loss corporation and use its old NOLs freely against the group's income. Two rules limit losses that a member brings with it.

The **separate return limitation year (SRLY)** rule applies to a loss that arose in a year when the member was not part of the group. The group may deduct that loss only to the extent of the loss member's own **cumulative contribution** to CTI since it joined, in effect only against income the loss member itself earns inside the group. For a loss arising after 2017, the 80% limit applies to that contribution too.

**Section 382** applies when a loss corporation has an **ownership change**, an increase of more than 50 percentage points in ownership by 5% shareholders within three years. It caps the annual use of pre-change losses at the value of the loss corporation's stock times the long-term tax-exempt rate (see [Section 382](./c-corporations.md#section-382-nols-after-an-ownership-change)).

When a group buys 80% or more of a loss corporation at once, the purchase is both a SRLY event and an ownership change. Under the **overlap rule**, if the corporation joins the group within six months of an ownership change, only §382 applies. SRLY matters on its own mainly when a corporation joins the group without an ownership change, for example when a parent that has long held a majority stake buys enough more to reach 80%.

> **Example:** Grizzly Inc. has owned 70% of Sun Bear Sporting Inc. since 2019. At the close of December 31, 2025, it buys another 15%, so Sun Bear Sporting joins the Grizzly group for 2026. Grizzly's ownership rose only 15 points within three years, so there is no ownership change and §382 does not apply. Sun Bear Sporting has a \$300,000 NOL from 2024, a SRLY.
>
> In 2026, the Grizzly group's CTI before the NOL deduction is \$900,000, of which Sun Bear Sporting's items contribute \$100,000. The SRLY limit is 80% × \$100,000 = **\$80,000**. The group's own 80% limit (\$720,000) is not the constraint. The group deducts \$80,000 of Sun Bear Sporting's NOL, so CTI is \$820,000 and the tax is \$172,200. The other **\$220,000** carries forward, still usable only against future income from Sun Bear Sporting.

<MultipleChoice>

Panda Industries has owned 75% of Honey Supply Inc. since 2020. At the close of December 31, 2025, it buys another 10%, and Honey Supply joins the Panda group for 2026. Panda's ownership rose only 10 points within three years, so there is no ownership change under §382. Honey Supply brings a \$400,000 NOL from 2024. In 2026, the group's CTI before the NOL deduction is \$1,000,000, of which Honey Supply's items contribute \$150,000. What is the group's 2026 CTI?

- \$600,000
  > This deducts the whole \$400,000 NOL as if it were the group's own loss. Honey Supply's NOL arose before it joined the group, so it is a SRLY loss.
- \$680,000
  > This deducts 80% of the NOL, \$320,000. The 80% limit applies to income, here Honey Supply's \$150,000 contribution to CTI, not to the loss.
- \$850,000
  > This limits the deduction to Honey Supply's \$150,000 contribution but leaves out the 80% limit, which applies to that contribution for a loss arising after 2017.
- [o] \$880,000
  > The SRLY limit is 80% × \$150,000 = \$120,000, well under the group's own 80% limit of \$800,000, so CTI is \$1,000,000 - \$120,000.

Because Honey Supply joined without an ownership change, the SRLY rule, not §382, limits its NOL. The group can deduct the loss only against Honey Supply's own contribution to CTI, \$150,000, and only 80% of it because the loss arose after 2017: \$120,000. CTI is \$880,000, and the other \$280,000 of the NOL carries forward, still usable only against Honey Supply's future income in the group.

</MultipleChoice>

<MultipleChoice>

At the close of December 31, 2025, Grizzly Inc. buys all of the stock of Salmon Logistics Inc., which joins the Grizzly group for 2026. Salmon Logistics has a \$900,000 NOL from 2023. Its stock was worth \$4,000,000 immediately before the purchase, and the long-term tax-exempt rate is 3.5%. In 2026, the group's CTI before the NOL deduction is \$1,000,000, of which Salmon Logistics' items contribute \$100,000. What is the group's 2026 CTI?

- [o] \$860,000
  > The purchase is an ownership change, and Salmon Logistics joined at the same time, so only §382 applies: \$4,000,000 × 3.5% = \$140,000, under the group's 80% limit of \$800,000.
- \$888,000
  > This takes 80% of the \$140,000 §382 limitation. The 80% limit applies to income, here the group's \$1,000,000, not to the §382 amount.
- \$900,000
  > This limits the deduction to Salmon Logistics' \$100,000 contribution to CTI, a SRLY limit, and leaves out the 80% limit as well. Under the overlap rule, the SRLY limit does not apply at all.
- \$920,000
  > This applies the SRLY limit, 80% × \$100,000. Because Salmon Logistics joined the group within six months of an ownership change, the overlap rule turns off the SRLY limit, and only §382 applies.

Buying all of Salmon Logistics' stock is both an ownership change under §382 and a SRLY event. Because the two happen within six months of each other, the overlap rule applies only §382. The §382 limitation is \$140,000, less than 80% of the group's CTI, so the group deducts \$140,000, more than the \$80,000 the SRLY limit would have allowed. CTI is \$1,000,000 - \$140,000 = \$860,000, and \$760,000 of the NOL carries forward.

</MultipleChoice>

---

## Basis in Subsidiary Stock {/* #basis-in-subsidiary-stock */}

Because a subsidiary's income is taxed on the group's return, the parent's basis in the subsidiary's stock has to move with it. Otherwise, selling the subsidiary would tax its earnings a second time, or let the group deduct the subsidiary's losses twice. The **investment adjustment** rules adjust the parent's basis in each subsidiary's stock at the end of every year:

| Increases basis | Decreases basis |
|---|---|
| The subsidiary's taxable income included in CTI | The subsidiary's taxable loss, to the extent the group uses it |
| The subsidiary's tax-exempt income, such as excluded intercompany dividends it receives | Its noncapital, nondeductible expenses, including the federal income tax allocated to it |
| | Distributions it pays to the parent |

A deferred intercompany gain changes basis only when it is taken into account. If the negative adjustments exceed the parent's basis, the result is negative basis, called an **excess loss account**, which is taken into income if the parent sells the stock or the subsidiary leaves the group.

> **Example:** At the start of 2026, Bear Co.'s basis in its Kodiak Realty stock is \$800,000. In the worked case, the group uses Kodiak's \$150,000 ordinary loss and \$50,000 §1231 gain, a net taxable loss of \$100,000. Assume no tax is allocated to Kodiak and it pays no dividends. Bear Co.'s basis falls to **\$700,000**. In 2027, Kodiak's \$60,000 loss and its \$30,000 gain on the land together reduce the basis by another \$30,000, to **\$670,000**. Cub Supply's \$100,000 land gain increases Bear Co.'s basis in Cub Supply in 2027, the year it is taken into account, not 2026. Cub Supply's \$60,000 dividend in 2026 reduces that basis.

<MultipleChoice>

At the start of 2026, Bear Co.'s basis in its Cub Supply Inc. stock is \$400,000. For 2026, Cub Supply contributes \$150,000 of taxable income to CTI and earns \$10,000 of tax-exempt interest on municipal bonds. It is allocated \$31,500 of the group's federal income tax and pays Bear Co. a \$60,000 dividend. Cub Supply also sold land to Bear Co. in 2026 at a \$20,000 gain. That gain is deferred because Bear Co. still holds the land, and it is not included in the \$150,000. What is Bear Co.'s basis in the Cub Supply stock at the end of 2026?

- [o] \$468,500
  > \$400,000 + \$150,000 of taxable income + \$10,000 of tax-exempt income - \$31,500 of allocated tax - \$60,000 dividend.
- \$488,500
  > This adds the \$20,000 deferred gain. A deferred intercompany gain changes basis only in the year it is taken into account.
- \$500,000
  > This does not subtract the \$31,500 of federal income tax allocated to Cub Supply, a noncapital, nondeductible expense that reduces basis.
- \$528,500
  > This does not subtract the \$60,000 dividend. Distributions to the parent reduce its basis in the subsidiary's stock.

Bear Co.'s basis rises by Cub Supply's \$150,000 of taxable income and its \$10,000 of tax-exempt income, and falls by the \$31,500 of tax allocated to Cub Supply and the \$60,000 dividend: \$400,000 + \$160,000 - \$91,500 = \$468,500. The \$20,000 land gain will increase the basis in the year Cub Supply takes it into account, when Bear Co. sells the land outside the group or the gain is accelerated.

</MultipleChoice>

<MultipleChoice>

At the start of 2026, Bear Co.'s basis in the stock of its wholly owned subsidiary Kodiak Realty Inc. is \$100,000. In 2026 and 2027, Kodiak Realty has taxable losses totaling \$250,000, all of which the group uses against the other members' income. Kodiak Realty has no other items, is allocated no tax, and pays no dividends. At the end of 2027, Bear Co. sells all of the Kodiak Realty stock to an unrelated buyer for \$50,000. What gain or loss does Bear Co. recognize on the sale?

- \$50,000 loss
  > This uses Bear Co.'s original \$100,000 basis. The group used Kodiak Realty's \$250,000 of losses, and each year's investment adjustment reduces the basis.
- \$50,000 gain
  > This stops the basis at zero. In a consolidated group, basis can go below zero; the negative amount is an excess loss account.
- \$150,000 gain
  > This is the excess loss account alone. Bear Co. also realizes \$50,000 from the buyer, so its gain is the price plus the excess loss account.
- [o] \$200,000 gain
  > The losses reduce Bear Co.'s basis to \$100,000 - \$250,000 = (\$150,000), an excess loss account. Its gain is the \$50,000 price plus the \$150,000 account.

The investment adjustments reduce Bear Co.'s basis in Kodiak Realty's stock by the \$250,000 of Kodiak Realty losses the group used, leaving an excess loss account of \$150,000. When Bear Co. sells the stock, the excess loss account is taken into income, so the gain is \$50,000 + \$150,000 = \$200,000. Without this rule, the group would have deducted the losses once against other members' income and again as a loss on the stock.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Affiliated group | Common parent directly owns 80% of vote **and** value of at least one includible corporation; each other member is 80% owned by members |
| Not includible | Exempt organizations, life insurance companies, foreign corporations, RICs, REITs, DISCs, S corporations |
| Election | Form 1122 consent from each subsidiary in the first year (or the year it joins); Form 851 every year; binding until the IRS permits a change |
| Administration | Parent's tax year for all members; parent is sole agent; every member severally liable for the whole tax |
| Joining and leaving | End-of-day rule splits the year; leaving accelerates deferred items and takes the member's share of losses; 5-year wait to rejoin |
| Computation | Separate taxable incomes, intercompany adjustments, then §1231, capital, charitable, DRD, and NOL items on group totals, taxed at 21% |
| Intercompany sales | Gain or loss deferred until B sells outside the group (inventory, land) or as B depreciates (depreciable property); character and holding period set as for one corporation |
| Services, rent, interest | Income and deduction offset; no adjustment |
| Intercompany dividends | Excluded; no DRD; reduce the parent's basis in the payer |
| Charitable contributions | 1% floor and 10% cap of adjusted CTI (from 2026) |
| CNOL | Indefinite carryforward, limited to 80% of CTI; attributed to the members that produced it |
| SRLY and §382 | SRLY losses usable only against the loss member's own contribution to CTI; §382 alone applies if the member joins within six months of an ownership change |
| Stock basis | Up for the subsidiary's income, down for its losses used, distributions, and allocated tax |

## Common Traps {/* #common-traps */}

- **Brother-sister corporations.** Two corporations owned by the same individual cannot file together. A consolidated return needs a parent **corporation**.
- **Vote and value.** 80% of the vote with 79% of the value fails. Plain nonvoting preferred stock is ignored in both tests.
- **Deferred, not eliminated.** An intercompany gain comes back when B sells outside the group, depreciates the asset, or either member leaves. In a two-year question, the second year almost always picks it up.
- **Only the unsold part is deferred.** For inventory, defer the profit on goods still in the buying member's ending inventory, not the whole profit.
- **Excluded dividends versus the DRD.** Dividends between members are excluded with no DRD. Dividends from outside the group, even from a 79%-owned corporation, get the regular DRD on the consolidated return.
- **Group-level limits.** Apply the charitable floor and cap, capital loss netting, §1231 netting, the DRD limit, and the 80% NOL limit to group totals, not member by member. A net capital loss still cannot reduce ordinary income.
- **One-sided eliminations.** Intercompany interest, rent, and fees cancel out by themselves. Removing only one side misstates CTI.

---

## Practice Questions {/* #practice-questions */}

1. Grizzly Inc. owns 90% of the vote and value of Den Builders Inc. Den Builders owns 50% of the stock of Salmon Logistics Inc., and Grizzly owns another 35%. Grizzly also owns 100% of Grizzly GmbH, a German corporation, and 75% of Honey Supply Inc. Which corporations can join Grizzly in a consolidated return?

2. Bear Co. and its two subsidiaries will file their first consolidated return for 2026. Which forms are required, and by when must the return be filed? What changes for 2027?

3. Salmon Entertainment Inc. sells goods that cost \$80,000 to its wholly owned subsidiary for \$120,000 in 2026, and the subsidiary resells 75% of them to customers by year-end. Salmon's separate taxable income, which includes the full profit, is \$500,000, and the subsidiary's is \$100,000. There are no other intercompany items or consolidated items. What are the group's 2026 consolidated taxable income and tax? What happens in 2027 when the subsidiary sells the rest?

4. In 2026, a member sells land with a basis of \$200,000 to another member for \$150,000. In 2028, the buying member sells the land to an outsider for \$170,000. What does each member report, and when?

5. A consolidated group has adjusted CTI of \$2,000,000 in 2026. The parent contributes \$150,000 to charity and a subsidiary contributes \$80,000. What is the group's charitable deduction, and how much carries forward?

6. A consolidated group carries a \$500,000 CNOL from 2024 into 2026, when its CTI before the NOL deduction is \$450,000. Compute the NOL deduction, CTI, tax, and carryforward.

7. At the close of December 31, 2025, Bear Co. buys all of the stock of Sloth Security, which has a \$600,000 NOL. Sloth's stock is worth \$2,000,000, and the long-term tax-exempt rate is 3.5%. In 2026, the Bear group's CTI before the NOL deduction is \$500,000, of which Sloth contributes \$300,000. Which limitation applies, and how much of Sloth's NOL can the group deduct?

8. In 2024, Kodiak Realty sold land to Bear Co. at a \$40,000 gain, which is still deferred because Bear Co. still holds the land. At the end of 2026, Bear Co. sells all of its Kodiak Realty stock to an unrelated buyer. What happens to the deferred gain?

9. A parent's basis in its subsidiary's stock is \$500,000 at the start of the year. The subsidiary contributes \$120,000 of taxable income to CTI, is allocated \$25,200 of the group's federal income tax, and pays the parent a \$50,000 dividend. What is the parent's basis at year-end?

:::tip[Answers]

1. **Den Builders and Salmon Logistics.** Grizzly directly owns 90% of Den Builders, which meets the parent test. Members together own 85% of Salmon Logistics (50% + 35%), which is enough. Grizzly GmbH is a foreign corporation and is not includible, and 75% of Honey Supply is below 80%.

2. The common parent files Form 1120 for the group with **Form 851** attached and a **Form 1122** from each subsidiary, by Bear Co.'s due date, including extensions (April 15, 2027, or October 15, 2027, if extended). For 2027, the group must file a consolidated return again, with Form 851; Form 1122 is needed only for a subsidiary that joins.

3. **CTI \$590,000; tax \$123,900.** The intercompany profit is \$40,000, and 25% of the goods are still in the subsidiary's inventory, so \$10,000 is deferred: \$500,000 + \$100,000 - \$10,000. In 2027, Salmon takes the \$10,000 into account when the subsidiary sells the rest.

4. **Nothing in 2026; a net \$30,000 loss in 2028.** The \$50,000 intercompany loss is deferred, not disallowed. In 2028, the buyer reports a \$20,000 gain (\$170,000 - \$150,000), and the seller takes its \$50,000 loss into account, for a net loss of \$30,000, the same as \$170,000 - \$200,000 for a single corporation.

5. **\$180,000 deduction; \$50,000 carryforward.** Contributions total \$230,000. The floor is \$20,000 and the cap is \$200,000, so the deduction is \$200,000 - \$20,000. The \$30,000 above the cap carries forward, and because the cap was exceeded, so does the \$20,000 below the floor.

6. **Deduction \$360,000; CTI \$90,000; tax \$18,900; carryforward \$140,000.** The deduction is limited to 80% × \$450,000.

7. **Section 382 only.** The purchase is an ownership change, and Sloth joined the group within six months of it, so the overlap rule turns off the SRLY limit. The SRLY limit, which would have been 80% × \$300,000 = \$240,000, does not apply. The §382 limit is \$2,000,000 × 3.5% = **\$70,000**, less than the group's 80% limit of \$400,000, so the group deducts \$70,000 and CTI is \$430,000. The other \$530,000 carries forward.

8. Under the **acceleration rule**, Kodiak Realty takes the \$40,000 gain into account immediately before it leaves, on the group's 2026 consolidated return. The gain also increases Bear Co.'s basis in the Kodiak Realty stock, which reduces Bear Co.'s gain on selling it. Kodiak Realty files separate returns from the next day, takes its share of any unused group losses with it, and cannot rejoin the group for five years without IRS consent.

9. **\$544,800.** \$500,000 + \$120,000 of taxable income - \$25,200 of allocated tax - \$50,000 dividend.

:::
