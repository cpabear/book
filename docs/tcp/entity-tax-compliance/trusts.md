---
uid: tcp-trusts
---

# Trusts

A trust is an arrangement in which a **grantor** transfers property to a **trustee**, who holds and manages it for one or more **beneficiaries**. For income tax purposes, most trusts are partial pass-through entities: income the trust distributes is taxed to the beneficiaries, and income it keeps is taxed to the trust. The tool that splits the income between them is **distributable net income (DNI)**. TCP tests the vocabulary (simple, complex, grantor, and revocable trusts, and the roles of the parties) and the computations: trust accounting income, DNI, the income distribution deduction, and the trust's taxable income. This chapter covers the types of trusts first, then works through one set of numbers from accounting income to taxable income, and ends with the filing rules for Form 1041.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) did not amend the trust income tax rules, and it made the current rate structure permanent.

---

## The Parties and the Corpus {/* #the-parties-and-the-corpus */}

| Role | Description |
|---|---|
| **Grantor** | The person who creates the trust and funds it with property (also called the settlor) |
| **Trustee** | The person or institution that manages the assets and makes distributions under the trust instrument |
| **Beneficiary** | A person or organization entitled to income, corpus, or both |
| **Corpus** | The trust's principal: the property transferred to it, plus items such as capital gains that the trust instrument or state law adds to principal |

Beneficiaries who receive the current income are **income beneficiaries**. Those who receive the corpus when the trust ends are **remaindermen**. Their interests can conflict, which is why the line between income and corpus matters so much.

<MultipleChoice>

In 2025, Alex transferred publicly traded stock to the Bear Family Trust, an irrevocable trust, and named First Polar Bank to manage it. The trust instrument requires the bank to pay the trust's income to Alex's mother, Dana, for her life and, at Dana's death, to distribute the trust property to Alex's daughter, Pat. In 2026 the bank sells some of the stock at a \$30,000 gain, which the instrument adds to principal. Which of the following describes Pat?

- The grantor
  > Alex is the grantor: he created the trust and funded it with the stock.
- An income beneficiary
  > Dana is the income beneficiary, because she receives the trust's current income. Pat receives nothing until Dana dies.
- [o] A remainderman
  > Pat receives the corpus when the trust ends at Dana's death, so she is the remainderman.
- The trustee
  > First Polar Bank is the trustee: it holds and manages the stock and makes the distributions the instrument requires.

The grantor creates and funds a trust (Alex), the trustee manages it and makes distributions (First Polar Bank), and the beneficiaries are entitled to its income, its corpus, or both. Dana, who receives the income for her life, is the income beneficiary. Pat, who receives the corpus when the trust ends, is the remainderman. Because the instrument adds capital gains to principal, the \$30,000 gain increases the corpus Pat will receive rather than Dana's income, which is why the two can disagree about where the line between income and corpus falls.

</MultipleChoice>

---

## Types of Trusts {/* #types-of-trusts */}

### Simple and Complex Trusts {/* #simple-and-complex-trusts */}

A **simple trust** meets three conditions for the year: the trust instrument requires it to distribute all of its accounting income currently, it makes no charitable contributions, and it distributes no corpus. Any trust that is not simple is a **complex trust**. The test is applied each year, so a simple trust that distributes corpus in a given year is complex for that year.

The first condition looks at what the trust instrument requires, not at what the trustee happens to do. A trust whose trustee may accumulate income is complex even in a year when the trustee pays out every dollar of it. Keeping capital gains in corpus, on the other hand, does not make a trust complex, because capital gains allocated to corpus are not accounting income (see [Trust Accounting Income](#trust-accounting-income) below).

| Feature | Simple trust | Complex trust |
|---|---|---|
| **Income** | Must distribute all accounting income currently | May accumulate income |
| **Charitable contributions** | None | Allowed |
| **Corpus distributions** | None that year | Allowed |
| **Exemption** | **\$300** | **\$100** |

The exemptions are fixed in the Code and are not indexed. (A decedent's estate, which is taxed under the same rules, gets \$600.)

<MultipleChoice>

The Sloth Family Trust's instrument requires it to distribute all of its accounting income currently to Dana, allocates capital gains to corpus, and lets the trustee pay corpus to Dana for her medical needs. In 2025 the trust distributed only its income. For 2026 it has \$24,000 of taxable interest, a \$10,000 long-term capital gain, and no expenses. The trustee pays Dana the \$24,000 of income and, in addition, \$6,000 of corpus for her medical bills; the capital gain stays in corpus. What is the trust's taxable income for 2026?

- \$3,900
  > This deducts the whole \$30,000 distributed. The distribution deduction is limited to DNI of \$24,000, because the capital gain stays in corpus and is taxed to the trust.
- \$9,400
  > This uses the \$600 exemption of a decedent's estate. A trust's exemption is \$300 or \$100, depending on whether it is simple or complex for the year.
- \$9,700
  > This uses the \$300 exemption of a simple trust. A trust that distributes corpus is complex for that year, even though its instrument requires all income to be distributed.
- [o] \$9,900
  > The corpus distribution makes the trust complex for 2026, so its exemption is \$100, and it is taxed on the \$10,000 gain it keeps, less that \$100.

A trust is simple for a year only if it must distribute all of its accounting income currently, makes no charitable contributions, and distributes no corpus that year. The \$6,000 paid from corpus makes the trust complex for 2026, whatever its instrument requires and whatever it did in 2025, so its exemption is \$100. Taxable income before the distribution deduction is \$24,000 + \$10,000 - \$100 = \$33,900, and DNI is \$33,900 + \$100 - \$10,000 = \$24,000. The deduction is the lesser of the \$30,000 distributed or DNI, so it is \$24,000, and taxable income is \$34,000 - \$24,000 - \$100 = \$9,900. In a later year when the trust distributes only its income, it is simple again.

</MultipleChoice>

### Grantor Trusts {/* #grantor-trusts */}

A **grantor trust** is one in which the grantor keeps enough control or benefit that the Code ignores the trust for income tax purposes. All of its income, deductions, and credits are taxed to the **grantor**, not to the trust or the beneficiaries. The trust reports the items to the grantor, either through a Form 1041 that serves as an information return or through an optional reporting method. Powers or interests that create grantor trust status include:

| Power or interest | IRC section |
|---|---|
| A **reversionary interest** worth more than 5% of the trust | §673 |
| Power to control **beneficial enjoyment** (decide who gets income or corpus) | §674 |
| Certain **administrative powers**, such as the power to deal with trust assets for less than adequate consideration or to borrow without adequate interest or security | §675 |
| Power to **revoke** the trust | §676 |
| Income that is or may be paid to, or accumulated for, the **grantor or the grantor's spouse** | §677 |

<MultipleChoice>

In 2025, Alex transferred securities to the Cub Trust, an irrevocable trust for his children, and kept the power to decide each year which of the children receives the trust's income and corpus. For 2026 the trust has \$12,000 of taxable interest, \$8,000 of qualified dividends, \$3,000 of tax-exempt interest, and a \$5,000 long-term capital gain that the trust instrument allocates to corpus. The trustee pays \$15,000 to Alex's daughter, Dana. What amount of the trust's income must Alex include in his gross income for 2026?

- \$0
  > This treats the trust as a separate taxpayer. Alex's power to decide who benefits makes it a grantor trust under §674, so the Code ignores the trust and taxes him on its income.
- \$10,000
  > This subtracts the \$15,000 paid to Dana as if it were a distribution deduction. A grantor trust has no distribution deduction; the payment is treated as Alex's own transfer to Dana and does not reduce his income.
- \$20,000
  > This leaves out the capital gain because it is allocated to corpus. Alex's power reaches corpus as well as income, so every item of the trust, including the gain, is taxed to him.
- [o] \$25,000
  > Alex reports the interest, dividends, and capital gain as if he held the securities himself, and he excludes the tax-exempt interest just as he would on his own investments.

Because Alex can decide who enjoys the trust's income and corpus, the trust is a grantor trust under §674, and Alex is treated as owning its assets. He reports \$12,000 + \$8,000 + \$5,000 = \$25,000 of gross income, each item keeping its character (the dividends are qualified and the gain is long-term), and he excludes the \$3,000 of tax-exempt interest. The \$15,000 paid to Dana does not change his income, Dana reports nothing, and the trust itself pays no income tax.

</MultipleChoice>

### Revocable Trusts {/* #revocable-trusts */}

A **revocable trust** (often called a living trust) is the most common grantor trust. The grantor can amend or revoke it at any time.

| Stage | Treatment |
|---|---|
| **During the grantor's life** | A grantor trust: all income is taxed to the grantor |
| **At the grantor's death** | Becomes **irrevocable** and a separate taxpayer (simple or complex under its terms); because the assets are included in the grantor's estate, they get a basis equal to FMV at death |
| **Planning effect** | Avoids probate, but does **not** remove the assets from the gross estate |

<MultipleChoice>

Four trusts had the following terms and activity for 2026. None of them made a charitable contribution.

| Trust | Terms and activity for 2026 |
|---|---|
| Bear Trust | Must distribute all accounting income currently; paid all of it out; trustee fees were charged half to corpus |
| Kodiak Trust | Must distribute all accounting income currently; paid all of it out; kept a \$20,000 capital gain allocated to corpus |
| Panda Trust | The grantor may revoke it at any time; paid all of its income to the grantor |
| Polar Trust | The trustee may accumulate income or pay it out; paid all of its accounting income out |

Which trust is a complex trust for 2026?

- Bear Trust
  > Charging part of the trustee fees to corpus is an allocation of expenses, not a distribution of corpus. The trust must distribute all of its income and did, so it is a simple trust.
- Kodiak Trust
  > A capital gain allocated to corpus is not accounting income, so keeping it does not break the requirement to distribute all income. The trust is a simple trust that pays tax on the gain itself.
- Panda Trust
  > A trust the grantor can revoke is a grantor trust under §676. Its income is taxed to the grantor, and it is not taxed as a simple or a complex trust.
- [o] Polar Trust
  > The trust instrument does not require all income to be distributed currently. A trust whose trustee may accumulate income is complex, even in a year when it pays everything out.

A trust is simple for a year only if its instrument requires all accounting income to be distributed currently, and it makes no charitable contributions and distributes no corpus that year. Bear Trust and Kodiak Trust meet all three conditions: fees charged to corpus and capital gains kept in corpus are not distributions of corpus. Polar Trust fails the first condition, because its trustee has discretion to accumulate, so it is complex and its exemption is \$100. Panda Trust is a revocable grantor trust, so its income is reported by the grantor.

</MultipleChoice>

<MultipleChoice>

In 2018, Sam transferred stock that cost him \$40,000 to a revocable trust he created. Sam died on March 1, 2026, when the stock was worth \$100,000, and the trust became irrevocable. No alternate valuation election is made for Sam's estate. In November 2026, the trustee sells the stock for \$110,000. What gain does the trust recognize on the sale?

- \$0
  > This treats the trust's assets as passing free of any further income tax. Avoiding probate does not exempt a later sale: the trust takes a \$100,000 basis and is taxed on the appreciation after Sam's death.
- [o] \$10,000
  > The stock is included in Sam's gross estate, so its basis becomes the \$100,000 FMV at his death, and the sale for \$110,000 produces a \$10,000 gain.
- \$60,000
  > This is the appreciation during Sam's life. The step-up in basis at his death means that gain is never taxed.
- \$70,000
  > This uses Sam's \$40,000 cost as a carryover basis, as for a gift. Property in a revocable trust is included in the grantor's gross estate, so its basis steps up to FMV at death.

While Sam was alive, the trust was a grantor trust and he was treated as owning the stock. Because he could revoke the trust, the stock is included in his gross estate, and under §1014 its basis becomes its \$100,000 FMV on the date of death. The trust, now a separate taxpayer, recognizes \$110,000 - \$100,000 = \$10,000 of gain. The gain is long-term even though the trust sold the stock within a year of Sam's death, because property acquired from a decedent is treated as held for more than one year.

</MultipleChoice>

### The Trust as a Conduit {/* #the-trust-as-a-conduit */}

A non-grantor trust is taxed only on income it keeps. It deducts what it distributes, and the beneficiaries report that income on their own returns from Schedule K-1 (Form 1041).

```mermaid
flowchart TD
    A[Trust Receives Income] --> B{"Income Distributed to Beneficiaries?"}
    B -->|Yes| C["Taxed to Beneficiaries (via K-1)"]
    B -->|No| D[Taxed to Trust at Compressed Rates]
    C --> E["Trust Claims Income Distribution Deduction"]
```

Keeping income in the trust is expensive. The trust brackets use four of the individual rates, 10%, 24%, 35%, and 37%, but they are compressed: for 2026 the 37% rate applies to taxable income over \$16,000 (\$16,500 for 2027; the bracket amounts are indexed). Undistributed net investment income above that same point is also subject to the 3.8% net investment income tax. Distributing income to beneficiaries in lower brackets therefore saves tax. A complex trust can even elect to treat distributions made within the first **65 days** of the next year as made on the last day of the current year, which lets the trustee fine-tune the deduction after year-end.

<MultipleChoice>

The Panda Family Trust, a complex trust that uses the calendar year, has DNI of \$50,000 for 2026, all of it taxable interest. It distributes \$20,000 to its beneficiary, Pat, during 2026, then \$12,000 on February 20, 2027, and \$8,000 on March 20, 2027. The trustee makes the 65-day election for 2026. What is the trust's income distribution deduction for 2026?

- \$20,000
  > This counts only the payments made during 2026. With the 65-day election, payments made through March 6, 2027, are treated as made on December 31, 2026.
- [o] \$32,000
  > The \$12,000 paid on February 20 falls within the first 65 days of 2027, so it is treated as paid in 2026 and added to the \$20,000 paid during the year.
- \$40,000
  > This also counts the March 20 payment. The 65th day of 2027 is March 6, so that payment counts only for 2027.
- \$50,000
  > This deducts all of DNI. DNI caps the deduction, but the trust deducts only what it distributed, or is treated as distributing, for 2026.

The 65-day election lets a complex trust treat distributions made within the first 65 days of the next year as made on the last day of the current year. In 2027 the 65th day is March 6 (31 days in January, 28 in February, and 6 in March), so the \$12,000 paid on February 20 counts for 2026 and the \$8,000 paid on March 20 does not. Distributions for 2026 are \$20,000 + \$12,000 = \$32,000, less than DNI, so the deduction is \$32,000. The trust is taxed on the \$18,000 it kept, less its \$100 exemption, and the February payment cannot be counted again for 2027.

</MultipleChoice>

---

## Income and Deductions {/* #income-and-deductions */}

### Trust Accounting Income {/* #trust-accounting-income */}

**Trust accounting income** (also called fiduciary accounting income) is the amount available to the income beneficiaries. It is set by the **trust instrument** first and by **state law** (usually a version of the Uniform Principal and Income Act) where the instrument is silent. It is not the same as taxable income. Typical allocations are:

| Item | Usually goes to | Note |
|---|---|---|
| Interest, dividends, and rents | Income | Includes tax-exempt interest |
| Capital gains | Corpus | Unless the trust instrument allocates them to income |
| Stock dividends and stock splits | Corpus | They are part of the principal investment |
| Trustee fees | Split between income and corpus | Often half each under state law, unless the instrument says otherwise |
| Depreciation | Set by the instrument or state law | A trustee may reserve income to cover it |

> **Example:** The Bear Family Trust receives \$60,000 of taxable interest, \$20,000 of dividends, and a \$35,000 long-term capital gain. The trust instrument allocates capital gains to corpus and requires all income to be paid currently to the beneficiary, Dana, so it is a simple trust. Its accounting income is \$60,000 + \$20,000 = **\$80,000**. The \$35,000 gain stays in corpus.

<MultipleChoice>

The Cub Family Trust's instrument allocates capital gains and stock dividends to corpus and charges trustee fees half to income and half to corpus. For 2026 the trust has the following items:

| Item | Amount |
|---|---:|
| Taxable interest | \$40,000 |
| Tax-exempt interest | 6,000 |
| Cash dividends | 14,000 |
| Stock dividend received, at fair value | 5,000 |
| Long-term capital gain | 20,000 |
| Trustee fees | 8,000 |

What is the trust's accounting income for 2026?

- [o] \$56,000
  > Interest of \$46,000, taxable and tax-exempt, plus \$14,000 of cash dividends, less the \$4,000 of fees charged to income, is \$56,000.
- \$60,000
  > This leaves out the half of the trustee fees charged to income. Expenses charged to income reduce what is available to the income beneficiaries.
- \$61,000
  > This counts the stock dividend as income. The instrument allocates stock dividends to corpus, because they are part of the principal investment.
- \$76,000
  > This includes the capital gain, which the instrument allocates to corpus.

Accounting income is the amount the trust instrument, or state law where it is silent, makes available to the income beneficiaries; it is not taxable income. It includes the \$40,000 of taxable interest, the \$6,000 of tax-exempt interest, and the \$14,000 of cash dividends, and it bears half of the \$8,000 of fees: \$40,000 + \$6,000 + \$14,000 - \$4,000 = \$56,000. The capital gain, the stock dividend, and the other \$4,000 of fees belong to corpus.

</MultipleChoice>

### Distributable Net Income {/* #distributable-net-income */}

**DNI** does three jobs:

1. It **caps the income distribution deduction**: the trust cannot deduct more than DNI.
2. It **caps what beneficiaries report**: they are not taxed on more than their share of DNI.
3. It **sets the character** of what they report: each distribution carries out a proportionate share of each kind of income in DNI.

| Step | Adjustment |
|---|---|
| Start with | The trust's taxable income **before** the income distribution deduction |
| Add | The exemption (\$300 or \$100) |
| Add | Tax-exempt interest, net of the expenses allocable to it |
| Subtract | Capital gains allocated to **corpus** (unless they are distributed or required to be distributed) |
| Add | Any net capital loss deducted (losses allocated to corpus stay out of DNI) |
| = | **DNI** |

Deductible expenses reduce DNI whether the trustee charges them to income or to corpus. Trustee fees and other costs that arise only because property is held in trust are deductible under §67(e), so the permanent repeal of miscellaneous itemized deductions does not reach them. The part of any expense that is allocable to tax-exempt income is not deductible.

> **Example:** The Kodiak Family Trust, a complex trust, has the following items for the year. Fees that are not tied to one kind of income are allocated in part to tax-exempt income, usually in proportion to its share of the trust's income. Here \$1,000 of the fees is allocated to the tax-exempt interest (an exam question gives this amount or the ratio to compute it), so that \$1,000 is not deductible.
>
> | Item | Amount |
> |---|---|
> | Taxable interest | \$50,000 |
> | Dividends | \$30,000 |
> | Long-term capital gain (allocated to corpus) | \$25,000 |
> | Tax-exempt interest | \$10,000 |
> | Trustee fees (\$8,000 charged to income, \$2,000 to corpus) | \$10,000 |
>
> | Step | Amount |
> |---|---|
> | Taxable income before the distribution deduction: \$50,000 + \$30,000 + \$25,000 - \$9,000 deductible fees - \$100 exemption | \$95,900 |
> | Add: exemption | \$100 |
> | Add: tax-exempt interest net of allocable fees (\$10,000 - \$1,000) | \$9,000 |
> | Subtract: capital gain allocated to corpus | (\$25,000) |
> | **DNI** | **\$80,000** |

<MultipleChoice>

The Polar Family Trust, a complex trust, has the following items for 2026:

| Item | Amount |
|---|---:|
| Taxable interest | \$30,000 |
| Qualified dividends | 20,000 |
| Tax-exempt interest | 10,000 |
| Long-term capital gain, allocated to corpus | 15,000 |
| Trustee fees | 6,000 |

Of the trustee fees, \$1,000 is allocable to the tax-exempt interest. The trustee distributes \$25,000 to the beneficiary, Sam. What is the trust's distributable net income for 2026?

- [o] \$54,000
  > Taxable interest and dividends of \$50,000, plus \$9,000 of tax-exempt interest net of its fees, less \$5,000 of deductible fees, gives \$54,000.
- \$55,000
  > This adds all \$10,000 of tax-exempt interest without taking out the \$1,000 of fees allocable to it. Those fees are not deductible, but they still reduce the tax-exempt income that goes into DNI.
- \$59,900
  > This is taxable income before the distribution deduction, the starting point. DNI adds back the exemption and the net tax-exempt interest and removes the capital gain allocated to corpus.
- \$69,000
  > This keeps the \$15,000 capital gain in DNI. Capital gains allocated to corpus and not distributed stay out of DNI and are taxed to the trust.

Taxable income before the distribution deduction is \$30,000 + \$20,000 + \$15,000 - \$5,000 of deductible fees - \$100 exemption = \$59,900. DNI adds back the \$100 exemption and the \$9,000 of tax-exempt interest net of its allocable fees, and subtracts the \$15,000 capital gain allocated to corpus: \$59,900 + \$100 + \$9,000 - \$15,000 = \$54,000. The \$25,000 distribution does not change DNI; DNI is what limits the trust's deduction for it.

</MultipleChoice>

### Income Distribution Deduction {/* #income-distribution-deduction */}

The **income distribution deduction** is how the trust avoids being taxed on income the beneficiaries report.

| Trust type | Deduction |
|---|---|
| **Simple trust** | The accounting income required to be distributed, but not more than DNI, minus the tax-exempt income included in it |
| **Complex trust** | The **lesser of** (1) income required to be distributed plus other amounts properly paid, or (2) DNI; either way minus the tax-exempt income included |

The trust's taxable income is then:

$$\text{Trust taxable income} = \text{Gross income} - \text{Deductions} - \text{Income distribution deduction} - \text{Exemption}$$

> **Example (simple trust):** The Bear Family Trust above has no tax-exempt income and no expenses.
>
> - Taxable income before the distribution deduction: \$60,000 + \$20,000 + \$35,000 - \$300 = \$114,700
> - DNI: \$114,700 + \$300 - \$35,000 capital gain = **\$80,000**
> - Income distribution deduction: the \$80,000 required distribution, limited to \$80,000 of DNI = **\$80,000**
> - Trust taxable income: \$115,000 - \$80,000 - \$300 = **\$34,700**, the capital gain less the exemption
>
> Dana reports \$60,000 of interest and \$20,000 of dividends. For a simple trust that distributes all of its income, the trust's taxable income is usually just its corpus capital gains less the exemption.

<MultipleChoice>

The Bruin Family Trust must distribute all of its accounting income currently to its beneficiary, Dana. Its instrument allocates capital gains to corpus and charges all trustee fees to corpus. For 2026 it has \$40,000 of taxable interest, \$10,000 of tax-exempt interest, a \$15,000 long-term capital gain, and \$5,000 of trustee fees, of which \$1,000 is allocable to the tax-exempt interest. It distributes its \$50,000 of accounting income to Dana. What is the trust's income distribution deduction for 2026?

- [o] \$36,000
  > DNI of \$45,000 caps the deduction below the \$50,000 distributed, and the \$9,000 of net tax-exempt interest in DNI comes out, leaving \$36,000.
- \$41,000
  > This takes the net tax-exempt interest out of the \$50,000 distributed without first limiting the distribution to DNI. Fees charged to corpus still reduce DNI, so DNI of \$45,000 is the cap.
- \$45,000
  > This is DNI, the cap, but it still includes \$9,000 of tax-exempt interest, which is never part of the deduction.
- \$50,000
  > This deducts the whole distribution. The deduction is limited to DNI and excludes the tax-exempt income included in it.

Taxable income before the distribution deduction is \$40,000 + \$15,000 - \$4,000 of deductible fees - \$300 exemption = \$50,700. DNI adds back the \$300 exemption and the \$9,000 of tax-exempt interest net of its fees, and removes the \$15,000 gain allocated to corpus: \$50,700 + \$300 + \$9,000 - \$15,000 = \$45,000. The deduction is the \$50,000 required distribution, limited to \$45,000 of DNI, less the \$9,000 of tax-exempt income: \$36,000. Dana reports \$36,000 of taxable interest and excludes \$9,000, and the trust's taxable income is \$50,700 - \$36,000 = \$14,700, the capital gain less the exemption.

</MultipleChoice>

### Character of Distributions {/* #character-of-distributions */}

Distributions carry out each class of income in DNI in proportion to its share of DNI, so a beneficiary who receives a distribution of a trust's tax-exempt interest keeps the exemption.

> **Example (complex trust):** The Kodiak Family Trust distributes \$60,000 to its beneficiary, Sam. Its \$80,000 of DNI is made up of \$50,000 of interest, \$21,000 of dividends (the trustee charged the \$9,000 of deductible fees against dividends), and \$9,000 of net tax-exempt interest. Sam's \$60,000 is 75% of DNI, so it carries out:
>
> | Class | Share of DNI | Carried out to Sam |
> |---|---|---|
> | Taxable interest | \$50,000 | \$37,500 |
> | Dividends | \$21,000 | \$15,750 |
> | Tax-exempt interest | \$9,000 | \$6,750 |
> | **Total** | **\$80,000** | **\$60,000** |
>
> Sam reports \$37,500 + \$15,750 = **\$53,250** and excludes the \$6,750. The trust's distribution deduction is the lesser of \$60,000 or \$80,000, minus the \$6,750 of tax-exempt interest, which is **\$53,250**, matching what Sam reports. The trust's taxable income is \$95,900 - \$53,250 = **\$42,650**: the \$25,000 capital gain plus the \$17,750 of interest and dividends it kept, less the \$100 exemption.

**Several beneficiaries.** When a complex trust's distributions exceed DNI, DNI is carried out first to income that must be distributed currently (the **first tier**), and any DNI left is shared pro rata among all other distributions (the **second tier**), such as discretionary payments and distributions of corpus. A beneficiary never reports more than the DNI assigned to him or her; the rest of the distribution is a tax-free distribution of corpus.

> **Example:** Suppose instead that the Kodiak Family Trust must pay Dana \$50,000 of income each year, and this year it also makes a \$60,000 discretionary distribution to Sam. Dana's first-tier \$50,000 carries out \$50,000 of the \$80,000 of DNI. Only \$30,000 of DNI is left for the second tier, so Sam's \$60,000 carries out \$30,000 of DNI, and the other \$30,000 reaches him tax-free.

<MultipleChoice>

The Grizzly Family Trust has DNI of \$60,000 for 2026, all of it taxable interest. Its trust instrument requires it to pay Dana \$40,000 of income each year and lets the trustee distribute income or corpus to Sam and Pat at its discretion. For 2026 the trust pays Dana \$40,000 and makes discretionary distributions of \$30,000 to Sam and \$10,000 to Pat. What amount of taxable interest does Sam's distribution carry out to him?

- [o] \$15,000
  > Dana's first-tier \$40,000 uses \$40,000 of DNI, and Sam's \$30,000 is three-quarters of the \$40,000 of second-tier distributions, so he gets three-quarters of the \$20,000 of DNI left.
- \$20,000
  > This gives Sam all of the DNI left after the first tier, as if second-tier distributions were filled in order. The DNI left is shared pro rata among all second-tier distributions.
- \$22,500
  > This shares DNI pro rata among all \$80,000 of distributions. Income required to be distributed currently carries out DNI before any discretionary distribution does.
- \$30,000
  > This treats all of Sam's distribution as income. A beneficiary reports no more than the DNI assigned to him; the rest of the distribution is tax-free corpus.

The trust's distributions of \$80,000 exceed its \$60,000 of DNI, so the tier rules decide who is taxed. Dana's required \$40,000 is first tier and carries out \$40,000 of DNI. The remaining \$20,000 of DNI is shared by the second-tier distributions in proportion to their size: \$15,000 to Sam (\$30,000 of \$40,000) and \$5,000 to Pat. Sam reports \$15,000 of taxable interest, and the other \$15,000 he received is a tax-free distribution of corpus.

</MultipleChoice>

<MultipleChoice>

The Panda Family Trust is a complex trust whose trustee may accumulate income or distribute it. Its DNI for 2026 is \$80,000: \$40,000 of taxable interest, \$24,000 of qualified dividends, and \$16,000 of tax-exempt interest, each net of its allocable expenses. The trust also has a \$20,000 long-term capital gain allocated to corpus. The trustee distributes \$40,000 to Sam, the only beneficiary, and the trust instrument says nothing about the character of distributions. What amount of qualified dividends does Sam report for 2026?

- \$0
  > This carries out the taxable interest first, so the \$40,000 never reaches the dividends. A distribution carries out each class of income in proportion to its share of DNI.
- [o] \$12,000
  > Sam's \$40,000 is half of the \$80,000 of DNI, so it carries out half of each class, including half of the \$24,000 of dividends.
- \$15,000
  > This shares the distribution among the taxable classes only. Tax-exempt interest is part of DNI and takes its own proportionate share of the distribution.
- \$24,000
  > This carries out the dividends first. No class of income comes out ahead of another; each is carried out in proportion to its share of DNI.

A distribution carries out a proportionate share of each class of income in DNI. Sam's \$40,000 is \$40,000 / \$80,000 = 50% of DNI, so he reports \$20,000 of taxable interest and \$12,000 of qualified dividends and excludes \$8,000 of tax-exempt interest. The capital gain allocated to corpus is not part of DNI, so none of it is carried out to Sam; the trust pays tax on it. The trust's distribution deduction is \$40,000 - \$8,000 = \$32,000, matching the taxable income Sam reports.

</MultipleChoice>

### Other Deduction Rules {/* #other-deduction-rules */}

| Deduction | Rule |
|---|---|
| **Charitable contributions** | Deductible with no percentage limit if paid out of gross income under the terms of the trust instrument (simple trusts cannot make them) |
| **Depreciation** | Divided between the trust and the beneficiaries in proportion to the accounting income allocated to each, unless the instrument requires a depreciation reserve |
| **Expenses allocable to tax-exempt income** | Not deductible |

<MultipleChoice>

The Polar Rental Trust, a complex trust, owns a rental building. The trust instrument says nothing about depreciation, and state law does not require a reserve for it. For 2026 the trust's accounting income is \$80,000; the trustee distributes \$60,000 of it to the beneficiary, Sam, and accumulates \$20,000. Depreciation on the building is \$16,000. What amount of the depreciation deduction is allocated to Sam?

- \$0
  > This leaves all of the depreciation with the trust because it owns the building. Without a reserve, depreciation is divided between the trust and the beneficiaries in proportion to the accounting income allocated to each.
- \$4,000
  > This is the trust's share, based on the \$20,000 of income it kept, one-quarter of the accounting income.
- [o] \$12,000
  > Sam receives \$60,000 of the \$80,000 of accounting income, or 75%, so 75% of the \$16,000 of depreciation is allocated to him.
- \$16,000
  > This gives all of the depreciation to Sam because he receives most of the income. It is divided in proportion, so the trust keeps the share that matches the income it accumulated.

Under §167(d), when the instrument does not require a depreciation reserve, the depreciation deduction is divided between the trust and its beneficiaries in proportion to the accounting income allocated to each. Sam is allocated \$16,000 × \$60,000 / \$80,000 = \$12,000, which he deducts on his own return, and the trust deducts the other \$4,000. If the instrument required the trustee to set aside income as a reserve for depreciation, the deduction would go first to the trust, up to the amount of the reserve.

</MultipleChoice>

---

## Filing Form 1041 {/* #filing-form-1041 */}

A non-grantor trust reports its income, deductions, and income distribution deduction on **Form 1041**, and gives each beneficiary a Schedule K-1 showing the share of each class of income carried out.

| Item | Rule |
|---|---|
| **Who must file** | Any trust with taxable income, gross income of \$600 or more, or a beneficiary who is a nonresident alien |
| **Tax year** | A calendar year (an estate may choose a fiscal year) |
| **Due date** | The 15th day of the 4th month after the year ends (April 15 for a calendar year), with an automatic 5½-month extension available |
| **Estimated tax** | Generally required on the same basis as for individuals |

<MultipleChoice>

Each of the following trusts has \$500 of taxable interest for 2026 and no other income. None of them is a grantor trust or has a beneficiary who is a nonresident alien. Which trust must file Form 1041 for 2026?

- A simple trust that distributes all \$500 of its interest
  > Its \$500 distribution deduction leaves no taxable income, and its gross income is under \$600, so it does not have to file.
- A complex trust that distributes all \$500 of its interest
  > Its \$500 distribution deduction leaves no taxable income, and its gross income is under \$600.
- A complex trust that distributes \$450 and keeps \$50
  > The \$50 it keeps is less than its \$100 exemption, so it has no taxable income, and its gross income is under \$600.
- [o] A complex trust that accumulates all \$500 of its interest
  > With no distribution deduction, its \$500 of interest less the \$100 exemption leaves \$400 of taxable income, and any taxable income requires a return.

A trust must file Form 1041 if it has any taxable income, gross income of \$600 or more, or a beneficiary who is a nonresident alien. Each trust's gross income is \$500, below \$600, so taxable income decides. The two trusts that distribute everything deduct all \$500, and the trust that keeps \$50 has it covered by its \$100 exemption, so none of them has taxable income. The trust that accumulates all \$500 has \$500 - \$100 = \$400 of taxable income and must file.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Simple trust | Distributes all income; no charitable gifts; no corpus distributions that year; \$300 exemption |
| Complex trust | Any other trust; may accumulate, give to charity, or distribute corpus; \$100 exemption |
| Grantor trust | Grantor keeps powers or benefits (§§673-677); all income taxed to the grantor |
| Revocable trust | Grantor trust during life; irrevocable at death; avoids probate but stays in the gross estate |
| Accounting income | Set by the instrument, then state law; capital gains usually go to corpus |
| DNI | Taxable income before the distribution deduction + exemption + net tax-exempt interest - corpus capital gains |
| Distribution deduction | Lesser of amounts distributed (or required) or DNI, minus tax-exempt income carried out |
| Character | Each distribution carries out a pro rata share of each class of income in DNI; required (first-tier) distributions absorb DNI before other (second-tier) distributions |
| Form 1041 | Required with any taxable income or \$600 of gross income; calendar year; due April 15 |
| Rates | Four of the individual rates (10%, 24%, 35%, 37%), but the 37% rate starts at a low, indexed amount; the 65-day election helps time distributions |
