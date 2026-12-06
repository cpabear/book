---
uid: far-lease-accounting
---

# Lease Accounting

Before Accounting Standards Codification (ASC) 842, a lessee could keep most of its leases off the balance sheet. Today a lessee recognizes almost every lease as an asset and a liability, and the classification question (finance lease or operating lease) decides only how the cost shows up in the income statement. FAR tests lessee accounting: classifying the lease, measuring the lease liability and right-of-use asset, recording the entries, computing lease cost, and handling residual value guarantees, purchase options, and variable payments. Lessor accounting is a BAR topic, covered in the BAR [Leases](../../bar/technical-accounting-combinations-and-reporting/leases.md) chapter.

## What Is a Lease? {/* #what-is-a-lease */}

A **lease** is a contract that conveys the right to control the use of an identified asset for a period of time in exchange for consideration. The key question is whether the customer has the **right to control the use** of the asset: it directs how and for what purpose the asset is used, and it obtains substantially all of the asset's economic benefits during the period of use. A contract to have a supplier deliver goods using whatever trucks it chooses is a service, not a lease of the trucks.

The asset must also be **identified**, either named in the contract or implicitly specified when it is made available. A supplier's right to swap in a different asset during the period of use means there is no identified asset if the right is **substantive**: the supplier has the practical ability to substitute and would benefit economically from doing so. A portion of a larger asset's capacity, such as 20% of a power plant's output, is an identified asset only if it is physically distinct or is substantially all of the asset's capacity.

<MultipleChoice>

Which of the following contracts contains a lease for Bear Co.?

- Polar supplies rail cars of a stated type and often swaps them at little cost
  > Polar can substitute the cars at any time and benefits from doing so, so its substitution right is substantive. Without an identified asset, the contract is a service.
- Polar delivers Bear's goods each day using whichever of its trucks it chooses
  > Polar decides which trucks to use, so no truck is identified, and Bear does not direct the use of any of them. Bear is buying a delivery service.
- [o] Bear uses five specified trucks for three years and decides their routes
  > The trucks are identified, and Bear directs how they are used and obtains substantially all of their benefits during the three years, so it controls their use.
- Bear buys 20% of a power plant's output, and Polar decides how the plant runs
  > A 20% share of output is not physically distinct and is not substantially all of the plant's capacity, and Polar directs how the plant is used.

A contract contains a lease if it conveys the right to control the use of an identified asset for a period of time. Control means the customer directs how and for what purpose the asset is used and obtains substantially all of its economic benefits. The truck contract is the only one with both an identified asset and a customer that controls its use.

</MultipleChoice>

---

## Lease and Non-Lease Components {/* #lease-and-non-lease-components */}

A contract may contain **lease components** (the right to use an asset) and **non-lease components** (services such as maintenance). Costs of the lessor such as property taxes and insurance are not separate components; payments for them are allocated to the lease and non-lease components.

The general rule is to separate each lease component and allocate the consideration based on relative standalone prices. As a **practical expedient**, a lessee may elect (by class of underlying asset) to combine lease and non-lease components into a single lease component.

Bear Co. leases office space for \$10,000 per month. The payment includes \$1,500 per month for common area maintenance (CAM). If Bear Co. elects the practical expedient, the entire \$10,000 is treated as a lease payment. Otherwise, Bear Co. allocates the \$10,000 between the lease and the CAM service based on relative standalone prices.

<MultipleChoice>

On January 1, Year 1, Bear Co. leases equipment for five years. Bear pays the lessor \$50,000 at the end of each year, both for the use of the equipment and for maintenance services the lessor provides. The standalone price of the equipment lease is \$48,000 a year, and that of the maintenance is \$12,000 a year. Bear has not elected the practical expedient to combine lease and non-lease components. The rate implicit in the lease is not readily determinable, and Bear's incremental borrowing rate is 5%. Present value factors at 5% for five periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 4.329477 |
| Present value of an annuity due of \$1 | 4.545951 |

What amount should Bear record as its lease liability at January 1, Year 1?

- [o] \$173,179
  > Bear allocates \$40,000 of each payment to the lease (\$50,000 × \$48,000 ÷ \$60,000), and \$40,000 × 4.329477 = \$173,179.
- \$181,838
  > This uses the annuity due factor. Bear pays at the end of each year, so the ordinary annuity factor applies.
- \$207,815
  > This discounts the \$48,000 standalone price of the lease instead of the part of Bear's actual payment allocated to it. Bear's \$50,000 payment is split in proportion to the standalone prices.
- \$216,474
  > This treats the whole \$50,000 payment as a lease payment, which would be right only if Bear had elected the practical expedient. Without it, the maintenance component is separated.

Without the practical expedient, Bear allocates each \$50,000 payment between the lease and the maintenance in proportion to their standalone prices: 48/60 to the lease (\$40,000) and 12/60 to maintenance (\$10,000). The lease liability is the present value of the lease component only: \$40,000 × 4.329477 = \$173,179. The \$10,000 a year for maintenance is expensed as the service is received.

</MultipleChoice>

---

## Classification: Finance vs. Operating Lease (OWNES) {/* #classification-finance-vs-operating-lease-ownes */}

A lessee classifies a lease as a **finance lease** if it meets **any one** of the five OWNES criteria. Each criterion asks, in a different way, whether the lessee has effectively bought the asset:

| Letter | Criterion | Test |
|---|---|---|
| **O** | Ownership transfer | Title transfers to the lessee by the end of the lease |
| **W** | Written purchase option | Lessee has a purchase option it is reasonably certain to exercise |
| **N** | Ninety percent | Present value (PV) of lease payments plus any residual value guaranteed by the lessee ≥ 90% of the asset's fair value |
| **E** | Economic life | Lease term ≥ 75% of the asset's remaining economic life |
| **S** | Specialized asset | Asset is so specialized it has no alternative use to the lessor at the end of the lease |

If **none** of the criteria are met, the lease is an **operating lease**. (ASC 842 says "substantially all" and "major part"; 90% and 75% are the commonly used thresholds. The economic life test is skipped when the lease begins at or near the end of the asset's economic life, commonly read as its last 25%.) Both kinds of leases put a **right-of-use (ROU) asset** and a **lease liability** on the balance sheet. The difference is in how expense is recognized.

<MultipleChoice>

Bear Co. leases a machine from Polar Co. The machine has a fair value of \$200,000 and a remaining economic life of 10 years, and title stays with Polar at the end of the lease. Which of the following facts, by itself, would require Bear to classify the lease as a finance lease?

- The lease term is seven years, and Bear has no option to renew
  > Seven years is 70% of the machine's remaining economic life, short of a major part (commonly 75%), so this fact alone does not make the lease a finance lease.
- [o] The machine is built to Bear's design and has no other use to Polar
  > An asset so specialized that it has no alternative use to the lessor at the end of the lease meets the specialized asset criterion, and any one criterion makes the lease a finance lease.
- The present value of the lease payments is \$170,000
  > That is 85% of the machine's fair value, short of substantially all (commonly 90%), so this fact alone does not make the lease a finance lease.
- Bear may buy the machine at the end of the lease at its fair value then
  > An option priced at fair value gives Bear no economic reason to exercise it, so it is not a purchase option Bear is reasonably certain to exercise.

A lessee classifies a lease as a finance lease if it meets any one of five criteria: ownership transfers, a purchase option the lessee is reasonably certain to exercise, a lease term that is a major part of the remaining economic life, payments (plus any residual value the lessee guarantees) worth substantially all of the fair value, or an asset so specialized that it has no alternative use to the lessor. Only the specialized machine meets one. The term and the payments fall short of the thresholds commonly used (75% and 90%), and a fair value purchase option gives no reason to expect exercise.

</MultipleChoice>

---

## Measuring the Lease Liability and ROU Asset {/* #measuring-the-lease-liability-and-rou-asset */}

At the commencement date, the lessee measures the **lease liability** at the present value of the lease payments not yet paid. Three inputs drive the calculation: the lease term, the lease payments, and the discount rate.

### Lease Term {/* #lease-term */}

The lease term is the **noncancelable period**, plus periods covered by an **option to extend** that the lessee is reasonably certain to exercise, plus periods covered by an **option to terminate** that the lessee is reasonably certain **not** to exercise.

### Lease Payments {/* #lease-payments */}

Lease payments include:

- Fixed payments, less any lease incentives receivable
- Variable payments that depend on an **index or rate**
- The exercise price of a purchase option the lessee is reasonably certain to exercise
- Termination penalties, if the lease term reflects the lessee exercising a termination option
- Amounts **probable of being owed** under residual value guarantees

Three items deserve a closer look, because the exam tests them by name.

**Purchase options.** An option's exercise price is included only if the lessee is **reasonably certain** to exercise it. If it is, the lease is also a finance lease (the W criterion), and the ROU asset is amortized over the asset's useful life rather than the lease term, because the lessee expects to keep the asset.

**Residual value guarantees.** In a residual value guarantee, the lessee promises the lessor that the asset will be worth at least a stated amount at the end of the lease and agrees to make up any shortfall. The lessee includes only the amount it **expects to owe**, not the full guaranteed amount. Grizzly Inc. guarantees that a leased truck will be worth \$10,000 at the end of the lease and expects it to be worth \$7,000. Grizzly includes the expected \$3,000 shortfall in its lease payments. (For the 90% classification test, by contrast, the full guaranteed amount is used.)

**Variable payments.** Payments that vary with an **index or rate**, such as rent adjusted annually for the consumer price index, are included using the index or rate at commencement. Later changes in the index are recognized in expense as they occur; the liability is not remeasured for them alone. Payments based on **usage or performance**, such as rent equal to a percentage of the lessee's sales, are **excluded** from the lease liability entirely and expensed as incurred.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. leases a machine for five years, paying \$30,000 at the end of each year. Grizzly guarantees the lessor that the machine will be worth at least \$20,000 at the end of the lease, and it expects the machine to be worth \$14,000 then. The machine's economic life is 10 years, the rate implicit in the lease is not readily determinable, and Grizzly's incremental borrowing rate is 6%. Present value factors at 6% for five periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.747258 |
| Present value of an ordinary annuity of \$1 | 4.212364 |

What amount should Grizzly record as its lease liability at January 1, Year 1?

- \$126,371
  > This leaves out the residual value guarantee. The \$6,000 Grizzly expects to owe under it is a lease payment.
- [o] \$130,854
  > The five payments are worth \$126,371 (\$30,000 × 4.212364), and the \$6,000 shortfall Grizzly expects to pay at the end of the lease adds \$4,484 (\$6,000 × 0.747258).
- \$132,371
  > This adds the expected \$6,000 shortfall without discounting it. The shortfall is paid at the end of the fifth year, so it is discounted with the present value of \$1 factor.
- \$141,316
  > This includes the full \$20,000 guarantee. A lessee includes only the amount it expects to owe, the \$6,000 by which the guarantee exceeds the expected residual value; the full amount is used only in the 90% classification test.

The lease liability is the present value of the lease payments: the fixed payments plus the amount probable of being owed under the residual value guarantee. Grizzly expects the machine to be worth \$6,000 less than the guaranteed \$20,000, so it includes \$6,000: \$126,371 + \$4,484 = \$130,854 (\$130,854.47 before rounding). The machine's economic life matters for classification, not for measuring the liability.

</MultipleChoice>

### Discount Rate {/* #discount-rate */}

The lessee uses the rate **implicit in the lease** if it is readily determinable. Otherwise, it uses its **incremental borrowing rate**. A lessee that is not a public business entity may elect, by class of underlying asset, to use a risk-free rate instead.

<MultipleChoice>

On January 1, Year 1, Kodiak Partners, which is not a public business entity, leases equipment for five years, paying \$40,000 at the end of each year. The lessor's implicit rate of 6% is not known to Kodiak. Kodiak's incremental borrowing rate is 8%, the risk-free rate is 4%, and Kodiak has not elected to use a risk-free rate. Present value factors for five periods are:

| Factor | 4% | 6% | 8% |
|---|---:|---:|---:|
| Present value of an ordinary annuity of \$1 | 4.451822 | 4.212364 | 3.992710 |
| Present value of an annuity due of \$1 | 4.629895 | 4.465106 | 4.312127 |

What amount should Kodiak record as its lease liability at January 1, Year 1?

- [o] \$159,708
  > The implicit rate is not readily determinable to Kodiak, and it has not elected the risk-free rate, so it discounts at its 8% incremental borrowing rate: \$40,000 × 3.992710.
- \$168,495
  > This uses the lessor's 6% implicit rate. A lessee uses the implicit rate only when it is readily determinable, and Kodiak does not know it.
- \$172,485
  > This uses the annuity due factor, as if each payment were made at the start of a year. The payments come at the end of each year, so the ordinary annuity factor applies.
- \$178,073
  > This uses the 4% risk-free rate. A lessee that is not a public business entity may use it only if it elects to, by class of asset, and Kodiak has not.

The lessee discounts the lease payments at the rate implicit in the lease when that rate is readily determinable, and otherwise at its incremental borrowing rate. A lessee that is not a public business entity may elect a risk-free rate instead, but Kodiak has not. The liability is \$40,000 × 3.992710 = \$159,708 (\$159,708.40 before rounding).

</MultipleChoice>

### The ROU Asset {/* #the-rou-asset */}

The **ROU asset** starts at the amount of the lease liability, adjusted for three items: add lease payments made at or before commencement and **initial direct costs** (incremental costs of obtaining the lease, such as commissions), and subtract **lease incentives** received.

The first adjustment matters whenever payments are due at the **start** of each period. Kodiak Partners leases a machine for 3 years at \$10,000 per year, paid each January 1, and its discount rate is 10%. The first payment is made at commencement, so the lease liability is the PV of the two remaining payments, \$17,355 (\$10,000 × 1.73554). The ROU asset is \$27,355: the \$17,355 liability plus the \$10,000 paid at commencement, which equals the PV of all three payments as an annuity due.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. leases equipment for six years. Grizzly pays \$50,000 each January 1, beginning at commencement. The rate implicit in the lease is not readily determinable, and Grizzly's incremental borrowing rate is 7%. At commencement, Grizzly paid a \$4,000 commission to a broker to arrange the lease and received a \$10,000 cash incentive from the lessor. Present value factors at 7% for six periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 4.766540 |
| Present value of an annuity due of \$1 | 5.100197 |

What amount should Grizzly record as its right-of-use asset at commencement?

- \$205,010
  > This is the lease liability after the first payment. The ROU asset also includes the payment made at commencement and the initial direct costs, less the incentive.
- \$232,327
  > This uses the ordinary annuity factor (\$50,000 × 4.766540 = \$238,327), as if payments came at year-end. Grizzly pays at the start of each year, so the annuity due factor applies.
- [o] \$249,010
  > The present value of all six payments, \$255,010 (\$50,000 × 5.100197), plus the \$4,000 commission, less the \$10,000 incentive.
- \$259,010
  > This adds the commission but does not subtract the lease incentive received, which reduces the ROU asset.

The lease liability is the present value of the payments not yet made: \$255,010 - \$50,000 = \$205,010. The ROU asset starts at that liability, adds the \$50,000 paid at commencement and the \$4,000 of initial direct costs, and subtracts the \$10,000 incentive: \$205,010 + \$50,000 + \$4,000 - \$10,000 = \$249,010. Classification does not matter here, because operating and finance leases are measured the same way at commencement.

</MultipleChoice>

---

## Lessee Operating Lease Accounting {/* #lessee-operating-lease-accounting */}

Under an operating lease, the lessee recognizes a **single lease cost on a straight-line basis** over the lease term.

Polar Co. leases equipment for 5 years beginning January 1. Annual payments of \$24,000 are due at the **end** of each year, and the incremental borrowing rate is 6%. The equipment has a fair value of \$150,000 and an economic life of 10 years. The lease term is only 50% of the economic life, the PV of the payments (computed below) is about 67% of fair value, and none of the other criteria applies, so this is an operating lease.

### Initial Measurement {/* #initial-measurement */}

$$
\text{PV of Lease Payments} = \$24{,}000 \times \frac{1 - (1.06)^{-5}}{0.06} = \$24{,}000 \times 4.21236 = \$101{,}097
$$

```journal
Dr. Right-of-use asset[a]     101,097
    Cr. Lease liability[l]            101,097
```

### Year 1: Payment and Expense {/* #year-1-payment-and-expense */}

Straight-line lease expense is \$24,000 per year (\$120,000 total payments ÷ 5 years). Behind that single expense, the liability is still accounted for like a loan:

- Interest on the lease liability: \$101,097 × 6% = \$6,066
- Lease liability reduction: \$24,000 payment - \$6,066 interest = \$17,934
- ROU asset amortization (the plug that keeps total expense straight-line): \$24,000 - \$6,066 = \$17,934

Record the payment and the straight-line lease expense:

```journal
Dec 31
Dr. Lease expense[x]           24,000
    Cr. Cash[a]                        24,000
```

Then reduce the lease liability and the ROU asset by the same amount:

```journal
Dec 31
Dr. Lease liability[l]         17,934
    Cr. Right-of-use asset[a]          17,934
```

At the end of Year 1, both the lease liability and the ROU asset are \$83,163 (\$101,097 - \$17,934). Because the payments are level and there is no prepaid rent, lease incentive, or initial direct cost, the two balances stay equal throughout the lease.

Initial direct costs and lease incentives change the straight-line amount, because the single lease cost spreads the **total cost of the lease** evenly over its term. If Polar had also paid a \$5,000 commission to arrange the lease, the ROU asset would start at \$106,097, and lease cost would be \$25,000 per year (\$120,000 of payments plus the \$5,000 commission, divided by 5 years). Variable payments that are not in the lease liability, such as usage-based rent, are added to lease cost in the period they are incurred.

<MultipleChoice>

On January 1, Year 1, Polar Co. leases retail space for four years and classifies the lease as an operating lease. Fixed payments, due each December 31, are \$40,000 for Year 1, \$42,000 for Year 2, \$44,000 for Year 3, and \$46,000 for Year 4. Polar also pays rent of 1% of its annual sales above \$1,000,000; its Year 1 sales were \$1,250,000. Polar paid a \$2,000 commission to obtain the lease, and its incremental borrowing rate is 6%. What amount should Polar report as lease cost for Year 1?

- \$42,500
  > This is the cash Polar paid in Year 1 (\$40,000 + \$2,500). An operating lease's fixed cost is recognized on a straight-line basis, not as paid.
- \$43,500
  > This is the straight-line cost of the fixed payments and the commission, but it leaves out the \$2,500 of sales-based rent, which is added to lease cost in the period it is incurred.
- \$45,500
  > This spreads only the fixed payments (\$172,000 ÷ 4 = \$43,000) and adds the variable rent. The commission is an initial direct cost, part of the total cost spread over the term.
- [o] \$46,000
  > The \$172,000 of fixed payments plus the \$2,000 commission, spread evenly over four years, gives \$43,500, and the \$2,500 of sales-based rent is added to it.

An operating lease's single lease cost spreads the total fixed cost of the lease, including initial direct costs, evenly over the term: (\$172,000 + \$2,000) ÷ 4 = \$43,500. Rent based on sales is not a lease payment; it is left out of the lease liability and added to lease cost when incurred: 1% × (\$1,250,000 - \$1,000,000) = \$2,500. Year 1 lease cost is \$43,500 + \$2,500 = \$46,000. The 6% rate measures the liability and the ROU asset, but it does not change the straight-line cost.

</MultipleChoice>

---

## Lessee Finance Lease Accounting {/* #lessee-finance-lease-accounting */}

Under a finance lease, the lessee recognizes **two separate expenses**: amortization of the ROU asset and interest on the lease liability. Because interest is highest when the liability is largest, total expense is higher in the early years (front-loaded).

Grizzly Inc. enters a 4-year finance lease on January 1 for a machine with a fair value of \$80,000. Annual payments are \$22,000 at the end of each year. The rate implicit in the lease is 5%.

### Initial Measurement {/* #initial-measurement-1 */}

$$
\text{PV} = \$22{,}000 \times \frac{1 - (1.05)^{-4}}{0.05} = \$22{,}000 \times 3.54595 = \$78{,}011
$$

The PV is 97.5% of the machine's \$80,000 fair value, so the 90% test is met and the lease is a finance lease.

```journal
Dr. Right-of-use asset[a]      78,011
    Cr. Lease liability[l]             78,011
```

### Year 1 {/* #year-1 */}

- **Interest expense:** \$78,011 × 5% = \$3,901
- **Lease liability reduction:** \$22,000 - \$3,901 = \$18,099

```journal
Dr. Interest expense[x]         3,901
Dr. Lease liability[l]         18,099
    Cr. Cash[a]                        22,000
```

**ROU asset amortization** is usually straight-line over the lease term (or the asset's useful life, if that is shorter). If ownership transfers or a purchase option is reasonably certain to be exercised, the asset is amortized over its useful life instead.

$$
\frac{\$78{,}011}{4} = \$19{,}503
$$

```journal
Dr. Amortization expense[x]    19,503
    Cr. Right-of-use asset[a]          19,503
```

Total Year 1 expense is \$23,404 (\$3,901 + \$19,503), more than the \$22,000 cash payment. That is the front-loading effect.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. leases a specialized machine that has no alternative use to the lessor, so the lease is a finance lease. Grizzly pays \$40,000 at the end of each of the five years of the lease. Title does not transfer, there is no purchase option, and the machine's useful life is 8 years. The rate implicit in the lease, 7%, is known to Grizzly, and the present value of an ordinary annuity of \$1 at 7% for five periods is 4.100197. What amount should Grizzly report as total expense on the lease for Year 1?

- \$31,982
  > This amortizes the right-of-use asset over the machine's 8-year useful life. Without a transfer of title or a reasonably certain purchase option, Grizzly will not keep the machine, so it amortizes over the 5-year lease term.
- \$32,802
  > This is the amortization of the right-of-use asset alone. A finance lease also produces interest expense on the lease liability.
- \$40,000
  > This is the straight-line expense of an operating lease, equal to the annual payment. A finance lease reports interest and amortization separately, and their total is higher in the early years.
- [o] \$44,283
  > Interest of \$11,481 (\$164,008 × 7%) plus amortization of \$32,802 (\$164,008 ÷ 5) on the right-of-use asset.

The lease liability and the right-of-use asset start at \$40,000 × 4.100197 = \$164,008. Year 1 interest is \$164,008 × 7% = \$11,481. The right-of-use asset is amortized straight-line over the shorter of the lease term and the useful life, here the 5-year term: \$164,008 ÷ 5 = \$32,802. Total Year 1 expense is \$11,481 + \$32,802 = \$44,283, more than the \$40,000 payment, because a finance lease front-loads expense.

</MultipleChoice>

### Amortization Schedule {/* #amortization-schedule */}

| Year | Beg. Liability | Interest (5%) | Payment  | Principal | End Liability |
| ---- | -------------: | ------------: | -------: | --------: | ------------: |
| 1    | \$78,011       | \$3,901       | \$22,000 | \$18,099  | \$59,912      |
| 2    | \$59,912       | \$2,996       | \$22,000 | \$19,004  | \$40,908      |
| 3    | \$40,908       | \$2,045       | \$22,000 | \$19,955  | \$20,953      |
| 4    | \$20,953       | \$1,047       | \$22,000 | \$20,953  | \$0           |

Year 4 interest is rounded so the liability ends at zero.

<MultipleChoice>

On January 1, Year 1, Polar Co. leases a machine for four years, paying \$25,000 at the end of each year. At the end of the lease, Polar may buy the machine for \$10,000, and it is reasonably certain to do so. The machine has a useful life of eight years and no salvage value. The rate implicit in the lease, 8%, is known to Polar. Present value factors at 8% for four periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.735030 |
| Present value of an ordinary annuity of \$1 | 3.312127 |

What amount should Polar report as amortization of the right-of-use asset for Year 1?

- \$10,350
  > This leaves the \$10,000 purchase price out of the lease payments (\$82,803 ÷ 8). The exercise price of an option the lessee is reasonably certain to exercise is a lease payment.
- [o] \$11,269
  > The right-of-use asset is \$90,153 (\$25,000 × 3.312127 + \$10,000 × 0.735030), amortized over the machine's 8-year useful life because Polar expects to keep it.
- \$18,481
  > This is total Year 1 expense on the lease: \$11,269 of amortization plus \$7,212 of interest on the lease liability (\$90,153 × 8%). A finance lease reports the two separately.
- \$22,538
  > This amortizes the asset over the 4-year lease term. When the lessee is reasonably certain to exercise a purchase option, it amortizes the right-of-use asset over the asset's useful life.

The reasonably certain purchase option makes this a finance lease and puts the \$10,000 exercise price into the lease payments, so the lease liability and the right-of-use asset are \$82,803 + \$7,350 = \$90,153. Because Polar expects to own the machine, it amortizes the right-of-use asset over the machine's 8-year useful life, not the 4-year term: \$90,153 ÷ 8 = \$11,269. Interest on the liability, \$7,212, is reported separately.

</MultipleChoice>

---

## Comparison: Operating vs. Finance Lease {/* #comparison-operating-vs-finance-lease */}

| Feature                 | Operating Lease                    | Finance Lease                                 |
| ----------------------- | ---------------------------------- | --------------------------------------------- |
| Balance sheet           | ROU asset + Lease liability        | ROU asset + Lease liability                   |
| Income statement        | Single straight-line lease expense | Amortization + Interest (front-loaded)        |
| Cash flow statement     | Operating section                  | Principal in financing; interest in operating |
| Total expense over life | Equals total lease payments        | Equals total lease payments                   |

<MultipleChoice>

Polar Co. signs a five-year lease of equipment that calls for equal payments at the end of each year. Compared with classifying the lease as a finance lease, what effect would classifying it as an operating lease have on Polar's total lease expense for Year 1 and on its Year 1 cash outflows from operating activities, respectively?

- Higher; higher
  > This gets the expense backward. A finance lease front-loads expense, because interest is highest when the liability is largest, so the operating lease's straight-line expense is lower in Year 1.
- Lower; no effect
  > The expense is right, but the classification also changes the cash flow statement. An operating lease puts the whole payment in operating activities; a finance lease puts only the interest there.
- [o] Lower; higher
  > The operating lease's straight-line expense is below the finance lease's interest plus amortization in Year 1, and the whole payment, not just the interest, is an operating outflow.
- No effect; higher
  > Total expense over the life of the lease is the same either way, but not each year's. In Year 1, the finance lease's interest and amortization exceed the operating lease's straight-line expense.

Both classifications put the same right-of-use asset and lease liability on the balance sheet. An operating lease reports a single straight-line expense, here equal to the annual payment, and classifies the whole payment as an operating cash outflow. A finance lease reports interest plus amortization, which is higher than the payment in the early years, and classifies only the interest as operating, with the principal in financing activities. Compared with a finance lease, the operating lease gives lower Year 1 expense and higher Year 1 operating cash outflows.

</MultipleChoice>

---

## Short-Term Lease Exception {/* #short-term-lease-exception */}

A lessee may elect **not** to recognize an ROU asset and lease liability for a lease with a term of **12 months or less** at commencement that has no purchase option the lessee is reasonably certain to exercise. The election is made by **class of underlying asset**, not lease by lease. Under this election, lease payments are recognized as expense on a **straight-line basis** over the lease term.

Kodiak Partners leases a copier for 10 months at \$500 per month and has elected the exception for office equipment. Each month it records:

```journal
Dr. Lease expense[x]              500
    Cr. Cash[a]                          500
```

<MultipleChoice>

Kodiak Partners has elected the short-term lease exception for all classes of equipment. Which of the following leases may Kodiak leave off its balance sheet?

- A 10-month lease with a purchase option Kodiak is reasonably certain to exercise
  > A lease with a purchase option the lessee is reasonably certain to exercise does not qualify, however short its term.
- A 9-month lease with a 6-month renewal option Kodiak is reasonably certain to exercise
  > The lease term includes a renewal the lessee is reasonably certain to exercise, so the term is 15 months, more than 12.
- A four-year lease that, at the end of this year, has 10 months left to run
  > The 12-month test is applied at commencement. A lease that began with a four-year term stays on the balance sheet as it nears its end.
- [o] A 12-month lease with a 12-month renewal option Kodiak is unlikely to exercise
  > The lease term is the 12-month noncancelable period, because Kodiak is not reasonably certain to renew, and there is no purchase option, so the lease qualifies.

A short-term lease has a lease term of 12 months or less at commencement, counting renewal periods the lessee is reasonably certain to exercise, and no purchase option the lessee is reasonably certain to exercise. Only the 12-month lease meets both conditions. Kodiak recognizes its payments as expense on a straight-line basis and records no right-of-use asset or lease liability.

</MultipleChoice>

---

## Leasehold Improvements and Common Control Leases {/* #leasehold-improvements-and-common-control-leases */}

Improvements a lessee makes to leased property, such as interior build-outs, are normally amortized over the **shorter** of their useful life and the remaining lease term. ASU 2023-01 created an exception for leases between entities under **common control** (for example, two companies owned by the same parent). In those leases, the lessee amortizes the improvements over their useful life to the common control group, regardless of the lease term, for as long as it controls the use of the leased asset. If the lessee later stops controlling the asset, the remaining improvements are accounted for as a transfer between entities under common control, through equity. The same ASU lets private companies (and not-for-profit entities that are not conduit bond obligors) use the written terms of a common control arrangement to decide whether a lease exists and how to classify it.

<MultipleChoice>

On January 1, Year 1, Bear Co. leased a store from an unrelated landlord for eight years, with an option to renew for five more years that Bear is not reasonably certain to exercise. On January 1, Year 3, Bear spent \$180,000 on improvements to the store, which have a useful life of 15 years and no residual value. Bear uses the straight-line method. What amount should Bear report as the carrying amount of the leasehold improvements at December 31, Year 3?

- [o] \$150,000
  > The improvements are amortized over the 6 years left in the lease term, shorter than their 15-year life: \$180,000 - \$30,000.
- \$157,500
  > This amortizes over the lease's full 8-year term. On January 1, Year 3, only 6 years of the term remain.
- \$163,636
  > This adds the 5-year renewal period to the remaining term (11 years). The renewal is not reasonably certain, so it is not part of the lease term.
- \$168,000
  > This amortizes over the 15-year useful life. That applies to a lease between entities under common control; this landlord is unrelated, so the shorter of the useful life and the remaining lease term applies.

Leasehold improvements are amortized over the shorter of their useful life and the remaining lease term. The lease term is the 8-year noncancelable period, because the renewal is not reasonably certain, and 6 years of it remain when Bear makes the improvements. Annual amortization is \$180,000 ÷ 6 = \$30,000, so the carrying amount at December 31, Year 3, is \$150,000.

</MultipleChoice>

---

## Disclosures {/* #disclosures */}

Lessees disclose information about the nature of their leasing activities; finance and operating lease costs; a maturity analysis of lease liabilities (each of the next five years, then a total for the remaining years); the weighted-average remaining lease term and discount rate; and ROU assets obtained in exchange for new lease liabilities.
