---
uid: reg-venture-capital-and-emerging-growth-structures
---

# Venture Capital and Emerging-Growth Structures

**Venture capital** is a way of financing high-growth businesses, not a separate kind of tax entity. It involves two layers of entities: the **fund** that pools investors' money, and the **portfolio companies** the fund invests in. Each layer tends to use a particular structure for tax and practical reasons.

The REG blueprint does not name venture capital, so treat this short chapter as an application of the entity rules it does test: partnership pass-through treatment, S corporation eligibility, and the C corporation. It explains why funds are usually partnerships, why the startups they back are usually C corporations, and why S corporations rarely fit, drawing on the entity chapters that come before it.

## Venture capital fund structure {/* #venture-capital-fund-structure */}

Most venture capital funds are organized as a **limited partnership** or as an **LLC taxed as a partnership**. That structure gives the fund:

- Pass-through taxation, so fund income is taxed once, to the investors
- A clean split between active managers and passive investors
- Flexible allocations of profits among the partners

<MultipleChoice>

Kodiak Ventures is being organized to pool money from 40 individual investors, all U.S. citizens, and invest it in startups. Its sponsors want the fund's income taxed only once. They want the managers to run the fund while the investors stay passive and risk no more than they invest, and they want the managers to receive a larger share of profits than their own capital would earn. Which structure best fits these goals?

- A C corporation
  > A C corporation's income is taxed to the corporation and again to the investors when it is distributed as dividends, so the fund's income would not be taxed only once.
- A general partnership
  > Every general partner has a right to manage and is personally liable for the partnership's debts, so the investors would be neither passive nor protected.
- [o] A limited partnership
  > The fund's income passes through and is taxed once, the general partner manages while the limited partners stay passive with limited liability, and the partnership agreement can give the managers a larger profit share.
- An S corporation
  > An S corporation is taxed once, but it must have one class of stock and allocates its income to shareholders pro rata by shares, so it cannot give the managers a larger share of profits than their stock.

A limited partnership meets all three goals. As a partnership it pays no entity-level income tax, so fund income is taxed once, to the partners. The general partner manages the fund, while the limited partners supply most of the capital, take no part in management, and risk only what they invest. And partnership allocations are flexible, so the agreement can give the managers a share of profits larger than their share of the capital. An S corporation would also avoid the second tax, but its pro rata allocations rule out the managers' larger share.

</MultipleChoice>

### Roles inside the fund {/* #roles-inside-the-fund */}

- **General partner (GP):** manages the fund and makes the investment decisions.
- **Limited partners (LPs):** supply most of the capital and do not manage day-to-day operations; their losses are generally passive.
- **Management company:** often an affiliate of the GP that receives a management fee for running the fund.

## Portfolio company structure {/* #portfolio-company-structure */}

The startup that receives venture money is usually a **C corporation**, very often a Delaware corporation. Investors prefer C corporations because they can:

- Issue **preferred stock** alongside common stock
- Admit many investors of any type
- Offer stock options and other equity compensation easily
- Accept institutional, foreign, and tax-exempt investors without passing taxable business income through to them
- Qualify for the **qualified small business stock (QSBS)** exclusion of §1202, if its requirements are met. For stock acquired after July 4, 2025, the One Big Beautiful Bill Act (OBBBA, P.L. 119-21) allows a 50% exclusion after 3 years, 75% after 4 years, and 100% after 5 years, and it raised the per-company gain cap to \$15 million and the gross assets test to \$75 million (both indexed for inflation after 2026: \$15.48 million and \$77.39 million for 2027).

Stock acquired before July 5, 2025, keeps the earlier rule: it must be held **more than 5 years** to qualify for any exclusion, and stock acquired after September 27, 2010, then gets a 100% exclusion. Any part of the gain that is not excluded is long-term capital gain taxed at a maximum rate of 28%.

<MultipleChoice>

On September 2, 2025, Sarah buys newly issued common stock of Cub Robotics Inc. for \$1,000,000. The stock meets every requirement for qualified small business stock under §1202. On October 15, 2029, she sells it for \$9,000,000. What amount of the \$8,000,000 gain must Sarah include in gross income?

- \$0
  > This applies the 100% exclusion, which requires holding the stock for at least 5 years. Sarah held it for just over 4 years.
- [o] \$2,000,000
  > Stock acquired after July 4, 2025, and held at least 4 years qualifies for a 75% exclusion, so 25% of the \$8,000,000 gain, or \$2,000,000, is included.
- \$4,000,000
  > This applies the 50% exclusion for stock held at least 3 years. Sarah held the stock for more than 4 years, which raises the exclusion to 75%.
- \$8,000,000
  > This applies the rule for stock acquired before July 5, 2025, which allows no exclusion unless the stock is held more than 5 years. Sarah bought after July 4, 2025.

For qualified small business stock acquired after July 4, 2025, the exclusion is 50% after 3 years, 75% after 4 years, and 100% after 5 years. Sarah held her stock from September 2, 2025, to October 15, 2029, just over 4 years, so she excludes 75% of the gain (\$6,000,000) and includes \$2,000,000. The gain is well under the \$15 million per-company cap, so the cap does not limit the exclusion.

</MultipleChoice>

## Why S corporations and LLCs are less common in VC-backed companies {/* #why-s-corporations-and-llcs-are-less-common-in-vc-backed-companies */}

### S corporation limits {/* #s-corporation-limits */}

An S corporation is usually a poor fit for venture capital because it cannot have ineligible shareholders (such as the fund itself, if it is a partnership, or a corporate investor), more than 100 shareholders, or more than one class of stock. Venture deals almost always involve a partnership investor and preferred stock, so the election would terminate.

<MultipleChoice>

Cub Robotics Inc. is a calendar-year S corporation owned by its three founders, all U.S. citizens. On June 1, 2027, it sells convertible preferred stock to Kodiak Ventures LP, a venture capital fund organized as a limited partnership. What is the effect on Cub Robotics' S election?

- [o] It ends on June 1, 2027, the date of the sale
  > A partnership is not an eligible shareholder, and preferred stock is a second class of stock. Either one ends the election on the date of the sale.
- It ends on January 1, 2028, the start of the next tax year
  > A start-of-next-year date applies to a revocation filed after the 15th day of the 3rd month. Ceasing to be eligible ends the election on the date of the disqualifying event.
- It continues, because preferred stock may be nonvoting
  > Differences in voting rights alone are allowed, but preferred stock also has different rights to distributions and liquidation proceeds, which makes it a second class.
- It continues, because the fund's partners are individuals
  > A partnership cannot hold S corporation stock, whoever its partners are. The rules do not look through the fund to its investors.

An S corporation may have only eligible shareholders and one class of stock. The sale to Kodiak Ventures breaks both rules: the fund is a partnership, and convertible preferred stock carries preferred rights to distributions and liquidation proceeds. The election ends on June 1, 2027, so Cub Robotics files a short S corporation return through May 31 and is a C corporation from June 1, which is the structure venture investors usually expect.

</MultipleChoice>

### LLC limits {/* #llc-limits */}

An LLC taxed as a partnership can work at an early stage, but it becomes less attractive once investors want preferred equity, standardized exit terms, or corporate-style stock options. Tax-exempt and foreign investors also generally avoid partnerships that run operating businesses, because the business income would flow through to them.

<MultipleChoice>

Cub Robotics is being formed to build warehouse robots. Its first outside investors will be a university endowment that is exempt from federal income tax and a foreign pension fund, and both want convertible preferred stock. Cub expects operating losses for several years and plans to grant stock options to its employees. Which structure best fits Cub Robotics?

- A limited partnership
  > A partnership passes its operating income through to its partners, giving a tax-exempt investor unrelated business income and a foreign investor income effectively connected with a U.S. business.
- An LLC taxed as a partnership
  > An LLC taxed as a partnership has the same pass-through problem for exempt and foreign investors, and it does not handle preferred stock and stock options as easily.
- An S corporation
  > A foreign investor is not an eligible shareholder, and convertible preferred stock would be a second class of stock, so the election would terminate.
- [o] A C corporation
  > A C corporation can issue preferred stock and options and can admit exempt and foreign investors without passing its business income through to them.

The investors decide the structure. Tax-exempt and foreign investors generally avoid partnerships that run operating businesses, because the business income would flow through to them, and an S corporation can have neither a foreign shareholder nor preferred stock. A C corporation keeps the business income at the corporate level and supports preferred stock and stock options. The expected early losses would pass through to owners of a partnership, but that benefit does not outweigh these problems, which is why venture-backed startups are usually C corporations.

</MultipleChoice>

## CPA exam connections {/* #cpa-exam-connections */}

Venture capital itself is not a REG blueprint topic, but the entity rules behind these choices are, so a question about them can use a venture-backed business as its setting:

- Venture funds commonly use partnership-style entities.
- Operating companies seeking institutional growth capital commonly use C corporations.
- Preferred stock and broad investor bases fit a C corporation, not an S corporation.

## Quick comparison {/* #quick-comparison */}

| Structure | Typical VC Use |
| --- | --- |
| Limited partnership | Common for the investment fund |
| LLC taxed as a partnership | Also common for the fund or the manager |
| C corporation | Common for the portfolio company |
| S corporation | Usually a poor fit for VC financing |
| Sole proprietorship | Not practical for venture-backed growth |

## REG quick hits {/* #reg-quick-hits */}

- Venture capital is a financing approach, not an entity type.
- VC funds are commonly LPs or LLCs taxed as partnerships.
- Venture-backed startups are commonly C corporations.
- S corporation eligibility limits conflict with venture financing.

## Bottom line {/* #bottom-line */}

When a question mentions venture capital, match the investors to the structure: passive investors pool their money in a partnership-style fund, and the high-growth operating business is usually a C corporation.
