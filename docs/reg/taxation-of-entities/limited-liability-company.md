---
uid: reg-limited-liability-company
---

# Limited Liability Company

A **limited liability company (LLC)** is a business entity created under state law that gives its owners, called **members**, corporate-style protection from the entity's debts. For federal income tax, though, an LLC is not a tax system of its own. It is taxed as a sole proprietorship, a partnership, a C corporation, or an S corporation, depending on how many members it has and what it elects.

The REG blueprint asks candidates to recall these classification options, so this chapter is short: the default rules, the elections, and what each choice means for the rest of the analysis.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owners:** Members (one or more).
- **Liability:** Members generally are not personally liable for the LLC's debts.
- **Federal return:** Depends on the tax classification.
- **Tax character:** Disregarded entity, partnership, C corporation, or S corporation.

## Default classification rules {/* #default-classification-rules */}

Under the "check-the-box" regulations (Reg. §301.7701-3), a domestic LLC that makes no election is classified by its number of members:

| Members | Default Classification | Federal Reporting |
|---|---|---|
| One | **Disregarded entity** | On the owner's return (Schedule C, E, or F for an individual owner) |
| Two or more | **Partnership** | Form 1065, with a K-1 for each member |

A disregarded entity is ignored only for federal income tax. When the single member is a corporation or a partnership, the LLC's income and deductions go straight onto the owner's own return, as if the LLC were a division of the owner. The LLC still exists under state law, so it keeps its liability protection, and it is treated as a separate entity for some employment and excise taxes.

<MultipleChoice>

Bear Co., a calendar-year C corporation, forms Cub Logistics LLC, a domestic LLC, with Bear as its only member. Cub never files Form 8832 or Form 2553, and in its first year it earns \$200,000 of net income from trucking services. How is Cub's income reported for federal income tax purposes?

- [o] On Bear's own Form 1120
  > A single-member LLC that makes no election is disregarded, so its income is reported on its owner's return. Its owner is a corporation, so the income goes on Bear's Form 1120.
- On Schedule C of a Form 1040
  > Schedule C is where a disregarded LLC's income goes when its single owner is an individual. Cub's owner is a corporation.
- On a Form 1065 filed by Cub
  > Partnership treatment is the default for an LLC with two or more members. Cub has only one.
- On a separate Form 1120 filed by Cub
  > A corporate owner does not make the LLC a corporation. Cub would be taxed as a corporation only if it elected to be on Form 8832 or Form 2553.

Classification depends on the number of members, not on who they are. A domestic LLC with one member that makes no election is a disregarded entity, so its activity is reported on the owner's return as if the owner had earned it directly. Because Bear is a C corporation, the \$200,000 is part of Bear's own taxable income on its Form 1120, and Cub files no income tax return of its own.

</MultipleChoice>

## Elections {/* #elections */}

An LLC that wants a different result can elect it:

- **Corporate classification.** The LLC files **Form 8832** to be taxed as a C corporation. It then files Form 1120 and pays corporate tax, and its members are shareholders for tax purposes.
- **S corporation status.** An LLC that meets the S corporation requirements (domestic, no more than 100 eligible shareholders, one class of stock) can file **Form 2553**. Filing Form 2553 is treated as also electing corporate classification, so no separate Form 8832 is needed.

After an LLC changes its classification by election, it generally cannot change again for 60 months.

> **Example:** Cub Entertainment LLC has two members and makes no election, so it files Form 1065 as a partnership. After a few profitable years, it files Form 2553 to be taxed as an S corporation. From then on it files Form 1120-S, and a member who works in the business must be paid reasonable W-2 compensation.

<MultipleChoice>

Grizzly Design LLC is a domestic LLC with one member, an individual who is a U.S. citizen. It has never filed Form 8832. Early in the current year, it filed a timely Form 2553, and it meets every S corporation requirement. Which return should Grizzly Design file for the current year?

- Schedule C of the member's Form 1040
  > A single-member LLC is disregarded and reported on its owner's return only by default. The valid Form 2553 overrides the default.
- Form 1065
  > Form 1065 is the default return for an LLC with two or more members. Grizzly Design has one member and has elected S status.
- Form 1120
  > An LLC files Form 1120 when it elects to be taxed as a C corporation. Filing Form 2553 is treated as electing corporate classification and S status together, so the LLC is an S corporation, not a C corporation.
- [o] Form 1120-S
  > An eligible LLC that files a timely Form 2553 is taxed as an S corporation. It needs no separate Form 8832, because the S election is treated as also electing corporate classification.

By default, a single-member LLC is a disregarded entity reported on its owner's return. An LLC can change that by election: Form 8832 to be taxed as a C corporation, or Form 2553 to be taxed as an S corporation, which is treated as electing corporate classification at the same time. Grizzly Design filed a timely Form 2553 and meets the S corporation requirements, so it files Form 1120-S, and its member reports the K-1 items on his or her own return.

</MultipleChoice>

<MultipleChoice>

Polar Ventures LLC, a domestic LLC with three members, was formed in 2019 and was taxed as a partnership by default. It filed Form 8832 to be taxed as a C corporation, effective January 1, 2025. In 2027, the members decide they want the LLC taxed as a partnership again. Its ownership has not changed, and it has not asked the IRS for permission to change sooner. Which of the following describes when Polar Ventures can change its classification?

- It can elect partnership status for 2028 by filing a new Form 8832.
  > This ignores the 60-month rule. After an LLC changes its classification by election, it generally cannot change again for 60 months.
- [o] It cannot elect a new classification effective before January 1, 2030.
  > The 60 months run from January 1, 2025, the effective date of the election to be taxed as a C corporation, so the earliest effective date for a new election is January 1, 2030.
- It cannot elect a new classification effective before January 1, 2032.
  > This counts 60 months from 2027, when the members decided to change. The 60 months run from the effective date of the earlier election.
- It can never be taxed as a partnership again, because the election is permanent.
  > A classification election is not permanent. The 60-month rule only delays the next change.

An LLC that changes its classification by election generally cannot change it again for 60 months after the election takes effect. Polar Ventures' election to be taxed as a C corporation took effect on January 1, 2025, so it may not elect another classification effective before January 1, 2030. Until then it files Form 1120 and pays corporate tax.

</MultipleChoice>

## Why LLCs are popular {/* #why-llcs-are-popular */}

LLCs combine **limited liability**, which a partnership's general partners lack, with **tax flexibility**: the default pass-through treatment of a partnership or sole proprietorship, plus the option to elect corporate or S corporation status later. That combination makes LLCs common for closely held businesses, real estate ventures, and professional practices.

## How classification drives the analysis {/* #how-classification-drives-the-analysis */}

Always identify how the LLC is taxed before analyzing basis, distributions, or owner compensation.

- **Disregarded entity:** use the sole proprietorship rules. The owner pays self-employment tax on net profit.
- **Partnership:** use the partnership rules for basis (including shares of LLC debt), distributions, and guaranteed payments. A member who works in the business is not an employee; payments for services are guaranteed payments, generally subject to self-employment tax.
- **C corporation:** use the corporate rules, including double taxation of distributed profits.
- **S corporation:** use the S corporation rules. Member-employees receive W-2 wages subject to payroll taxes, and their share of the remaining income is not self-employment income.

> **Example:** Two members each contribute \$30,000 to an LLC, which borrows \$80,000 from a bank that neither member guarantees. Taxed as a partnership, the LLC's debt is nonrecourse to the members and is shared between them, so each member's outside basis is \$30,000 + \$40,000 = \$70,000. Taxed as an S corporation, the same LLC gives each member a stock basis of only \$30,000, because entity-level debt never adds to a shareholder's basis.

<MultipleChoice>

Kodiak Ventures LLC is a domestic LLC with two equal members, Jamie and Sarah. It filed a timely Form 2553, effective from its formation on January 1, 2026, and meets every S corporation requirement. Each member contributed \$30,000 of cash. During 2026, the LLC borrowed \$80,000 from a bank, which neither member guaranteed, and it reported a \$10,000 ordinary loss. It made no distributions. What is Jamie's basis in her LLC interest, her stock basis for tax purposes, at December 31, 2026?

- \$20,000
  > This charges Jamie with the LLC's entire \$10,000 loss. Each shareholder takes a pro rata share, so Jamie's share is \$5,000.
- [o] \$25,000
  > The LLC is taxed as an S corporation, so Jamie's basis is her \$30,000 contribution less her \$5,000 share of the loss. Entity-level debt is not part of a shareholder's basis.
- \$30,000
  > This leaves out Jamie's share of the loss. A shareholder's stock basis is reduced by her pro rata share of the corporation's losses.
- \$65,000
  > This adds half of the bank loan, the rule for an LLC taxed as a partnership. Under S corporation rules, debt of the entity never adds to a shareholder's basis.

Find the classification first. Kodiak Ventures elected S status, so it is analyzed as an S corporation, and each member's basis is stock basis: \$30,000 contributed, less a 50% share of the \$10,000 loss, or \$25,000. The bank loan does not count, because an S corporation shareholder gets debt basis only for loans the shareholder makes to the corporation, not for the entity's own borrowing. Had the LLC kept its default partnership status, Jamie's basis would have been \$30,000 + \$40,000 - \$5,000 = \$65,000.

</MultipleChoice>

<MultipleChoice>

Morgan is the sole member of Honey Consulting LLC, a domestic LLC. In 2026, the LLC's net profit is \$90,000 before any payment to Morgan, and Morgan withdraws \$40,000 of cash during the year. What amounts of the LLC's income are self-employment income to Morgan, before the 92.35% adjustment, if the LLC keeps its default classification, and if it instead has a valid S election and pays Morgan \$50,000 of reasonable W-2 wages, respectively?

- \$0; \$0
  > This treats the owner of a disregarded LLC as an investor because the LLC gives limited liability. A disregarded LLC is analyzed under the sole proprietorship rules, so its net profit is self-employment income.
- \$40,000; \$0
  > This counts only the cash Morgan withdraws. A sole proprietor's self-employment income is the business's net profit, whether or not it is withdrawn.
- [o] \$90,000; \$0
  > By default the LLC is disregarded, and Morgan pays self-employment tax on its whole \$90,000 net profit. As an S corporation, it pays him wages subject to payroll taxes, and his share of the rest is not self-employment income.
- \$90,000; \$40,000
  > This treats the S corporation's income beyond Morgan's wages as self-employment income. A shareholder's share of S corporation income is not self-employment income.

Identify the classification first. With no election, a single-member LLC is a disregarded entity, so Morgan reports the business on Schedule C and all \$90,000 of net profit is self-employment income; the \$40,000 he withdraws does not matter. With a valid S election, Morgan is an employee: his \$50,000 of wages are subject to payroll taxes rather than self-employment tax, and the remaining income passes through to him on a K-1 as income that is not self-employment income.

</MultipleChoice>

## Advantages and disadvantages {/* #advantages-and-disadvantages */}

| Topic | LLC |
| --- | --- |
| Liability protection | Generally strong |
| Tax flexibility | Very high |
| Administrative burden | Usually lower than a corporation |
| Investor preferences | Some institutional investors prefer corporations |
| Exam complexity | Must identify the tax classification first |

## REG quick hits {/* #reg-quick-hits */}

- An LLC is a **legal form**, not a federal tax regime.
- One member: disregarded by default. Two or more: partnership by default.
- Form 8832 elects corporate classification; Form 2553 elects S status (and is treated as electing corporate classification too).
- A classification change by election generally cannot be changed again for 60 months.
- Analyze the LLC under the rules for its classification.

## Bottom line {/* #bottom-line */}

An LLC is often the most flexible choice for a closely held business. The exam trap is assuming every LLC is taxed the same way. Find the classification first, and the rest of the question follows the rules for that classification.
