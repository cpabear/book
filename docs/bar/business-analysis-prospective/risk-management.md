---
uid: bar-risk-management
---

# Risk Management

Every strategy carries risk. A new product may not sell, a key supplier may fail, interest rates may jump, or a customer may never pay. **Risk management** is the discipline of identifying such events, judging how likely and how serious they are, and deciding what to do about them. The goal is not to eliminate risk, which would mean doing nothing, but to keep it within limits the organization has chosen so it can pursue its strategy with confidence.

The BAR section tests the COSO Enterprise Risk Management (ERM) framework, including its application to environmental, social, and governance (ESG) risks, along with practical tools: strategies for mitigating financial risks, SWOT analysis, and the effect of a proposed transaction on key performance measures. This chapter covers them in that order. The blueprint also lists strategies for managing working capital with these topics; a short section here introduces them, and [Working Capital Management](./working-capital-management.md) covers them in full.

---

## Basic Risk Concepts {/* #basic-risk-concepts */}

COSO defines **risk** as the possibility that events will occur and affect the achievement of strategy and business objectives. That effect can be negative or positive: the same uncertainty that creates a threat can also create an opportunity. Managing risk follows a continuous cycle:

```mermaid
graph LR
    A["Identify<br/>risks"] --> B["Assess likelihood<br/>and impact"]
    B --> C["Select<br/>responses"]
    C --> D["Monitor<br/>and report"]
    D --> A
```

A few terms recur throughout the framework:

| Concept | Definition |
|---|---|
| **Inherent risk** | The risk before management takes any action to change its likelihood or impact |
| **Residual risk** | The risk that remains after management's response |
| **Risk capacity** | The maximum amount of risk the entity is able to absorb in pursuing its strategy |
| **Risk appetite** | The types and amount of risk, on a broad level, the entity is willing to accept in pursuit of value |
| **Tolerance** | The acceptable range of variation in performance around a specific business objective |

Risk appetite and tolerance work at different levels. The board sets the **risk appetite** as a broad statement about the entity as a whole. Management translates it into **tolerances**: specific, measurable limits for individual objectives.

**Example (Bear Co.):** Bear Co.'s board adopts this risk appetite statement: "We accept moderate financial risk to pursue organic revenue growth of 8% to 12% a year." The CFO sets a tolerance for currency exposure: "Receivables denominated in foreign currencies shall not exceed 15% of total receivables."

<MultipleChoice>

Kodiak Partners' board has adopted this statement: "We accept moderate risk in pursuit of steady revenue growth." Kodiak's CFO then sets a limit for the treasury department: "Variable-rate borrowing shall not exceed 30% of total debt." Kodiak estimates that it could absorb a loss of up to \$40,000,000 before it would have to abandon its strategy. Under the COSO Enterprise Risk Management framework, the CFO's limit is an example of which of the following?

- [o] Tolerance
  > The limit is a specific, measurable range for one objective, set by management to put the board's broad appetite into practice. That is a tolerance.
- Risk appetite
  > The risk appetite is the board's broad statement about the types and amount of risk the entity as a whole will accept. The CFO's limit translates that statement into a measure for one area.
- Risk capacity
  > Risk capacity is the most risk the entity is able to absorb in pursuing its strategy, here a \$40,000,000 loss. The CFO's limit is a chosen limit well inside that capacity.
- Inherent risk
  > Inherent risk is the risk before management takes any action to change its likelihood or impact. It describes an exposure, not a limit that management sets.

The framework sets limits at two levels. The board sets the risk appetite, a broad statement about the entity as a whole: here, moderate risk in pursuit of revenue growth. Management translates the appetite into tolerances, specific and measurable limits on variation around individual objectives, such as the 30% cap on variable-rate debt. Risk capacity, the \$40,000,000 loss Kodiak could absorb, is the outer boundary that both must stay within.

</MultipleChoice>

---

## The COSO ERM Framework (2017) {/* #the-coso-erm-framework-2017 */}

The Committee of Sponsoring Organizations of the Treadway Commission (COSO) published *Enterprise Risk Management: Integrating with Strategy and Performance* in 2017. Its central message is in the title. Risk is managed as part of setting and carrying out strategy, not as a separate compliance exercise. The framework's purpose is to help an organization create, preserve, and realize value by considering risk when it chooses a strategy and when it measures performance. COSO accordingly defines ERM as "the culture, capabilities, and practices, integrated with strategy-setting and its performance, that organizations rely on to manage risk in creating, preserving, and realizing value." ERM is not a department or a checklist; it is how the whole organization makes decisions. (COSO's separate *Internal Control* framework addresses the narrower subject of internal control over operations, reporting, and compliance.)

COSO lists the benefits an organization can expect: a wider range of opportunities, risks identified and managed entity-wide, more positive outcomes with fewer negative surprises, less variability in performance, better deployment of resources, and greater resilience (the ability to anticipate and respond to change).

<MultipleChoice>

Polar Inc.'s board asks its new chief risk officer to describe enterprise risk management (ERM) as COSO's framework *Enterprise Risk Management: Integrating with Strategy and Performance* defines it. Which of the following descriptions should the chief risk officer give?

- A compliance function that checks business plans after they are adopted
  > COSO says ERM is not a department or a checklist. Risk is considered when the strategy is chosen and as it is carried out, not reviewed afterward.
- [o] Practices integrated with strategy and performance to create value
  > COSO defines ERM as the culture, capabilities, and practices, integrated with strategy-setting and its performance, that organizations rely on to manage risk in creating, preserving, and realizing value.
- A system of internal control over operations, reporting, and compliance
  > This is the subject of COSO's separate *Internal Control* framework, which addresses a narrower subject than ERM.
- A process for removing the risks that threaten the entity's objectives
  > The aim is to keep risk within limits the entity has chosen, not to remove it, which would mean doing nothing. COSO's definition of risk also includes positive effects.

The framework's central message is in its title: risk is managed as part of setting and carrying out strategy, not as a separate compliance exercise. ERM is how the whole organization makes decisions, and its purpose is to help the entity create, preserve, and realize value. COSO's *Internal Control* framework covers the narrower subject of internal control, and no framework aims to eliminate risk, since every strategy carries some.

</MultipleChoice>

### Five Components and Twenty Principles {/* #five-components-and-twenty-principles */}

The framework has five interrelated components, supported by 20 principles. You do not need to memorize the principles word for word, but you should know which component each group belongs to.

| Component | Focus | Principles |
|---|---|---|
| **Governance and Culture** | Who is responsible for risk, and what values guide decisions | 1-5: board risk oversight, operating structures, desired culture, commitment to core values, attracting, developing, and retaining capable individuals |
| **Strategy and Objective-Setting** | How much risk the entity is willing to take | 6-9: analyzing business context, defining risk appetite, evaluating alternative strategies, formulating business objectives |
| **Performance** | What could go wrong, or right, and what to do about it | 10-14: identifying risk, assessing severity, prioritizing risks, implementing risk responses, developing a portfolio view |
| **Review and Revision** | Whether the approach is still working | 15-17: assessing substantial change, reviewing risk and performance, pursuing improvement in ERM |
| **Information, Communication, and Reporting** | Whether the right people get the right risk information | 18-20: leveraging information and technology, communicating risk information, reporting on risk, culture, and performance |

<MultipleChoice>

Panda Industries' board forms a risk committee to oversee enterprise risk management, and management adopts a code of conduct that states the company's core values and the behavior it expects from employees. Under the COSO ERM framework, to which component do these actions belong?

- [o] Governance and Culture
  > Board risk oversight, the desired culture, and commitment to core values are principles 1, 3, and 4, all part of Governance and Culture.
- Strategy and Objective-Setting
  > This component analyzes the business context, defines risk appetite, and formulates business objectives. Board oversight and core values set the tone for all of that from Governance and Culture.
- Performance
  > This component identifies, assesses, prioritizes, and responds to specific risks. Forming an oversight committee and stating values do not assess any risk.
- Information, Communication, and Reporting
  > A code of conduct must be communicated, but stating core values is a Governance and Culture principle. This component covers information systems, communicating risk information, and reporting on risk.

The framework's five components are supported by 20 principles. Governance and Culture (principles 1-5) covers board risk oversight, operating structures, the desired culture, commitment to core values, and attracting, developing, and retaining capable individuals. Panda's risk committee is board oversight, and its code of conduct states its core values and desired behavior, so both belong to this component.

</MultipleChoice>

### Identifying and Assessing Risks {/* #identifying-and-assessing-risks */}

Within the Performance component, management first identifies the events that could affect its objectives, using techniques such as brainstorming, scenario analysis, process flow analysis, and industry benchmarking. It then assesses each risk's severity on two dimensions: **likelihood** (how probable the event is) and **impact** (how much it would matter). A **heat map** plots the two to show where attention is needed most:

| | Low Impact | Medium Impact | High Impact |
|---|---|---|---|
| **High Likelihood** | Monitor | Significant | Critical |
| **Medium Likelihood** | Low | Monitor | Significant |
| **Low Likelihood** | Low | Low | Monitor |

The framework also asks for a **portfolio view**: looking at risks together, because several moderate risks that move together can add up to more than the entity's appetite.

<MultipleChoice>

Grizzly Industries' risk team rates the likelihood and the impact of each risk as low, medium, or high and plots them on a heat map to set priorities. Which of the following risks should the team rate as the most severe?

- A strike at a supplier, rated high likelihood and low impact
  > A likely event that would matter little is worth monitoring, but likelihood is only one of the two dimensions. Its low impact keeps its severity low.
- A flood at the main plant, rated low likelihood and high impact
  > A high impact alone does not make a risk the most severe. Its low likelihood puts it in the same band as the supplier strike.
- [o] A product recall, rated medium likelihood and high impact
  > This risk is at least medium on both dimensions and high on one, which places it in the significant band of the heat map, above the other three.
- A departure of key staff, rated medium likelihood and medium impact
  > This risk is in the middle on both dimensions. The product recall is just as likely and would matter more, so it is more severe.

COSO assesses a risk's severity on two dimensions, likelihood and impact, and a heat map combines them. A risk that is high on one dimension and low on the other, like the strike and the flood, falls in the monitor band, as does a risk that is medium on both. Medium likelihood with high impact is significant, so the product recall needs attention first. Only a risk that is high on both dimensions would rank as critical.

</MultipleChoice>

### Risk Responses {/* #risk-responses */}

For each significant risk, management chooses a response. COSO 2017 lists five:

| Response | Description | Example |
|---|---|---|
| **Accept** | Take no action, because the risk is within appetite | Bear Co. accepts minor price swings on office supplies |
| **Avoid** | Exit the activity that creates the risk | Bear Co. leaves an unprofitable foreign market rather than carry its currency risk |
| **Pursue** | Accept more risk to achieve better performance | Polar Inc. expands aggressively into a fast-growing market, judging that the added risk is within its appetite |
| **Reduce** | Act to lower the likelihood or impact | Polar Inc. strengthens its controls over cash disbursements to reduce fraud risk |
| **Share** | Transfer part of the risk to another party | Kodiak Partners buys property insurance to cover catastrophic loss |

Sharing usually means insurance, hedging, or outsourcing. The risk does not disappear; a counterparty bears it in exchange for a premium or fee.

<MultipleChoice>

Kodiak Partners has agreed to pay a Canadian supplier 5,000,000 Canadian dollars in six months. A sharp rise in the Canadian dollar would push the cost of the order beyond the tolerance Kodiak's CFO has set for currency exposure. To stay within that tolerance, Kodiak enters into a forward contract with its bank to buy 5,000,000 Canadian dollars in six months at a fixed rate. Under the COSO Enterprise Risk Management framework, which type of risk response has Kodiak chosen?

- Accept
  > Accepting means taking no action because the risk is already within appetite. Kodiak acted because the exposure exceeded its tolerance.
- Avoid
  > Avoiding means exiting the activity that creates the risk, for example by buying from a domestic supplier instead. Kodiak kept the Canadian purchase and its exposure to the Canadian dollar.
- Reduce
  > Reducing means acting to lower a risk's likelihood or impact, often inside the entity, such as by strengthening controls or adding suppliers. COSO classifies hedging, which moves the risk to another party, as sharing.
- [o] Share
  > The forward contract transfers the currency risk to the bank, which takes the other side of the exchange. COSO lists hedging, along with insurance and outsourcing, as ways to share a risk.

COSO's ERM framework names five risk responses: accept, avoid, pursue, reduce, and share. Kodiak keeps the purchase but passes the effect of currency movements to a counterparty, which is sharing. The risk does not disappear: the bank bears it, and Kodiak gives up any gain if the Canadian dollar falls. What remains is the residual risk, which the hedge brings back within Kodiak's tolerance.

</MultipleChoice>

---

## ESG Risk Management {/* #esg-risk-management */}

In 2018, COSO and the World Business Council for Sustainable Development (WBCSD) issued *Enterprise Risk Management: Applying Enterprise Risk Management to Environmental, Social and Governance-related Risks*. Its message is that ESG risks belong in the same ERM process as every other risk, not in a separate silo.

| Category | Examples | Potential Impact |
|---|---|---|
| **Environmental** | Carbon emissions, water scarcity, waste, physical climate risks such as floods | Regulatory fines, asset impairment, supply chain disruption |
| **Social** | Labor practices, data privacy, community relations, workforce diversity | Litigation, reputational damage, loss of talent |
| **Governance** | Board independence, executive pay, anti-corruption policies, lobbying transparency | Shareholder activism, regulatory sanctions, loss of investor confidence |

The guidance walks each ESG risk through the five components:

1. **Governance and Culture.** The board takes on oversight of ESG risks and sets the tone for sustainable practices.
2. **Strategy and Objective-Setting.** Management builds ESG factors into the business context, the risk appetite, and strategic planning.
3. **Performance.** ESG risks are identified, assessed for severity, prioritized alongside other risks, and given responses, such as reducing emissions, diversifying the supply chain, or strengthening data privacy controls.
4. **Review and Revision.** ESG exposures are monitored against targets, such as emissions reduction goals, and the approach is revised as conditions and regulations change.
5. **Information, Communication, and Reporting.** ESG risk information is communicated inside the entity and reported to stakeholders, often using a recognized sustainability reporting framework.

ESG regulation keeps changing, so the exam focuses on applying the COSO framework, not on any one set of reporting rules. The SEC's climate disclosure rules adopted in 2024, for example, were stayed and never took effect, and in 2026 the SEC proposed rescinding them. They are not tested as requirements.

<MultipleChoice>

Polar Inc. applies COSO's guidance on enterprise risk management for environmental, social, and governance (ESG) risks. Its risk team estimates how likely water shortages are at each of Polar's bottling plants and how much they would cost, then ranks water risk against Polar's other risks to decide which responses to fund first. Under the COSO ERM framework, to which component does this work belong?

- [o] Performance
  > Identifying risks, assessing their severity, prioritizing them, and choosing responses are principles 10-14 of the framework, all in the Performance component.
- Strategy and Objective-Setting
  > This component analyzes the business context, defines risk appetite, and evaluates alternative strategies. Assessing and ranking specific risks comes later, in Performance.
- Review and Revision
  > This component asks whether ERM is still working, for example by tracking emissions against targets and responding to substantial change. It does not assess individual risks.
- Governance and Culture
  > This component covers board oversight, operating structures, culture, and core values, which set the tone for ESG risk. The work described is management's assessment of a specific risk.

The COSO and WBCSD guidance on ESG-related risks applies the same five components to ESG risks as to any other. Estimating a risk's likelihood and impact (its severity), ranking it against other risks, and choosing responses fall under Performance (principles 10-14). Defining how much water risk Polar will accept would belong to Strategy and Objective-Setting, and checking later whether the responses worked would belong to Review and Revision.

</MultipleChoice>

---

## Mitigating Financial Risks {/* #mitigating-financial-risks */}

Financial risks come from movements in market prices, interest rates, and exchange rates, and from the possibility of running short of cash. As with other risks, the aim is to bring exposure within the entity's appetite, not to remove it entirely.

### Market (Price) Risk {/* #market-price-risk */}

Market risk is the risk of loss from changes in market prices, such as commodity or equity prices. Derivatives are the usual hedge.

**Example (Grizzly Industries):** Grizzly Industries uses 50,000 barrels of crude oil a quarter. To protect against rising prices, it buys futures contracts at \$75 a barrel. If the spot price rises to \$85, the hedge saves \$10 a barrel, or \$500,000. If the price falls to \$70, Grizzly effectively pays \$5 a barrel more than the market price. Either way, it has locked in a cost of \$75.

<MultipleChoice>

Panda Industries expects to buy 100,000 barrels of crude oil next quarter. To protect against rising prices, it buys futures contracts for 60,000 barrels at \$70 a barrel, on a day when the spot price is \$68. When Panda buys the oil, the spot price is \$80, and Panda settles the futures contracts at that price. What is Panda's net cost for the 100,000 barrels, after the gain or loss on the futures?

- \$7,000,000
  > This treats all 100,000 barrels as hedged at \$70. Only 60,000 barrels are covered, so the other 40,000 cost the \$80 spot price.
- [o] \$7,400,000
  > Panda pays \$8,000,000 at the spot price and gains \$600,000 on the futures (60,000 barrels × \$10), the same as paying \$70 for 60,000 barrels and \$80 for the rest.
- \$8,000,000
  > This is the cost at the spot price, without the \$600,000 gain on the futures that offsets the higher price.
- \$8,600,000
  > This treats the futures as a loss when prices rise. Panda agreed to buy at \$70, so a rise to \$80 makes the contracts worth \$10 a barrel to it.

Panda buys all 100,000 barrels at the \$80 spot price, \$8,000,000. Its futures contracts let it buy 60,000 barrels at \$70 when the market is at \$80, a gain of \$10 × 60,000 = \$600,000, so its net cost is \$7,400,000. Put another way, the hedged 60,000 barrels cost \$70 each (\$4,200,000) and the unhedged 40,000 cost \$80 each (\$3,200,000). The \$68 spot price on the day Panda bought the futures does not enter the calculation: the hedge locks in the futures price, not the spot price at that time.

</MultipleChoice>

### Interest Rate Risk {/* #interest-rate-risk */}

Interest rate risk is the risk that rate changes will raise borrowing costs (on variable-rate debt) or change the fair value of fixed-rate instruments.

| Strategy | Description | When It Fits |
|---|---|---|
| **Fixed-rate borrowing** | Locks in a known interest cost | Rates are expected to rise |
| **Variable-rate borrowing** | Interest cost moves with the market | Rates are expected to fall |
| **Interest rate swap** | Exchanges fixed payments for variable payments, or the reverse | To change existing exposure without refinancing |

**Example (Bear Co.):** Bear Co. has a \$10,000,000 variable-rate loan at SOFR + 2%. Worried about rising rates, it enters into a pay-fixed, receive-variable swap: it pays 5% fixed and receives SOFR. Whatever SOFR does, Bear's net cost is fixed at 7%:

| | SOFR at 3% | SOFR at 4% |
|---|---|---|
| Pay on loan (SOFR + 2%) | 5% | 6% |
| Receive on swap (SOFR) | (3%) | (4%) |
| Pay on swap (fixed) | 5% | 5% |
| **Net cost** | **7%** | **7%** |

The swap converts variable-rate debt into synthetic fixed-rate debt. The reverse swap, receiving fixed and paying variable, converts fixed-rate debt into synthetic variable-rate debt, which suits a borrower that expects rates to fall. Either way, add up every rate the borrower pays and subtract what it receives. Accounting for swaps as hedges is covered in [Derivatives and Hedge Accounting](../technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting.md).

<MultipleChoice>

Polar Inc. has \$6,000,000 of bonds outstanding that pay a fixed 7% a year. Expecting interest rates to fall, Polar enters into an interest rate swap on a \$6,000,000 notional amount under which it receives a fixed 6.25% and pays SOFR plus 0.75%, settled annually. SOFR averages 4% during the year. What is Polar's net interest cost for the year on the bonds and the swap together?

- \$45,000
  > This nets the 7% bond coupon against the 6.25% Polar receives on the swap but leaves out the variable payment Polar makes on the swap, SOFR plus 0.75%.
- \$285,000
  > This counts only the swap's variable payment of 4.75%. The 6.25% Polar receives does not fully cover the 7% coupon on its bonds, so 0.75% of the coupon remains a cost.
- [o] \$330,000
  > Polar pays 7% on the bonds and 4.75% on the swap and receives 6.25%, a net 5.50% of \$6,000,000.
- \$420,000
  > This is the bond interest alone. The swap's payments and receipts change Polar's net cost.

| Item | Rate |
|---|---:|
| Pay on the bonds (fixed) | 7.00% |
| Receive on the swap (fixed) | (6.25%) |
| Pay on the swap (SOFR + 0.75%) | 4.75% |
| Net cost | 5.50% |

The net cost is 5.50% × \$6,000,000 = \$330,000. Whatever SOFR does, Polar now pays SOFR plus 1.50%: the swap has turned its fixed-rate bonds into synthetic variable-rate debt. That helps while SOFR stays below 5.50% and costs Polar more than its 7% coupon if SOFR rises above that.

</MultipleChoice>

### Currency Risk {/* #currency-risk */}

Currency risk arises when an entity has assets, liabilities, or expected cash flows in a foreign currency.

| Strategy | Description |
|---|---|
| **Forward contract** | Locks in an exchange rate for a future date, removing the uncertainty |
| **Currency option** | Gives the right, but not the obligation, to exchange at a set rate; protects against loss while keeping the upside, for a premium |
| **Natural hedge** | Matches revenues and expenses (or assets and liabilities) in the same foreign currency so they offset |

**Example (Polar Inc.):** Polar Inc. expects to receive €2,000,000 from a European customer in 90 days. The spot rate is \$1.10 per euro. Polar enters a 90-day forward contract at \$1.09, locking in proceeds of \$2,180,000 regardless of how the rate moves.

Suppose Polar instead buys an option to sell €2,000,000 at \$1.09 in 90 days, paying a premium of \$0.01 per euro, or \$20,000. If the euro falls to \$1.05, Polar exercises the option and receives \$2,180,000, or \$2,160,000 net of the premium. If the euro rises to \$1.15, Polar lets the option lapse and sells its euros at the market rate for \$2,300,000, or \$2,280,000 net. The option sets a floor under the proceeds while keeping the upside, and the premium is the price of that flexibility.

<MultipleChoice>

Grizzly Industries expects to receive €2,000,000 from a European customer in 90 days. To protect against a weaker euro, it buys an option to sell €2,000,000 at \$1.08 per euro in 90 days and pays a premium of \$0.02 per euro. A 90-day forward contract at \$1.09 was also available, but Grizzly chose the option. When the customer pays, the spot rate is \$1.02. How much will Grizzly receive for the euros, net of the premium?

- \$2,000,000
  > This sells the euros at the \$1.02 spot rate (\$2,040,000) and then subtracts the premium. Grizzly would exercise its right to sell at \$1.08, the higher rate.
- [o] \$2,120,000
  > Grizzly exercises the option and sells at \$1.08 for \$2,160,000, less the \$40,000 premium (€2,000,000 × \$0.02).
- \$2,160,000
  > This is the proceeds from exercising the option, but the \$40,000 premium is part of the option's cost and reduces what Grizzly nets.
- \$2,180,000
  > This is the result of the forward contract at \$1.09. Grizzly chose the option, so the forward rate does not apply.

An option to sell gives Grizzly the right, but not the obligation, to sell at \$1.08. With the spot rate at \$1.02, it exercises: €2,000,000 × \$1.08 = \$2,160,000, less the \$40,000 premium, nets \$2,120,000. In this outcome the forward contract would have done \$60,000 better. Had the euro risen above \$1.11, the option would have done better, because Grizzly could let it lapse, sell at the market rate, and keep the gain.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners sells about €10,000,000 of products a year to European customers, who pay in euros, and it buys all of its materials and services in U.S. dollars. Kodiak wants to reduce its exposure to a fall in the euro. Which of the following actions would create a natural hedge?

- [o] Buying materials from European suppliers, payable in euros
  > Euro costs offset part of the euro revenue: when the euro falls, both shrink in dollars. Matching revenues and expenses in the same currency is a natural hedge.
- Entering into forward contracts with its bank to sell euros
  > A forward contract locks in an exchange rate, but it is a derivative with a counterparty, not a hedge built from Kodiak's own operations.
- Buying options that give it the right to sell euros at a set rate
  > A currency option protects against a fall while keeping the upside, for a premium. It is a derivative, not a natural hedge.
- Requiring its European customers to pay in U.S. dollars
  > This moves the currency risk to the customers, who may buy less as a result, rather than offsetting euro inflows with euro outflows.

A natural hedge matches revenues and expenses, or assets and liabilities, in the same foreign currency so that their changes in value offset. Buying materials in euros gives Kodiak euro outflows to set against its euro inflows. Forward contracts and options also reduce the exposure, but they use derivatives. Invoicing in dollars does not hedge the risk; it shifts it to the customers.

</MultipleChoice>

### Liquidity Risk {/* #liquidity-risk */}

Liquidity risk is the risk that an entity cannot meet its obligations as they come due. The common defenses are a cash reserve, a **revolving credit facility** (pre-arranged borrowing capacity), careful cash flow forecasting, and holding assets that can be sold quickly without significant loss. When a question describes a company under liquidity pressure, look for whether it can draw on a credit line, speed up collections, or renegotiate payables.

---

## Working Capital Management {/* #working-capital-management */}

Managing working capital is liquidity risk management in daily practice: deciding how much to hold in cash, receivables, and inventory, how quickly to pay suppliers, and how to finance the difference. The blueprint asks you to compare strategies for doing it, and the [Working Capital Management](./working-capital-management.md) chapter does so with one company's numbers, covering conservative, matching, and aggressive strategies, the cash conversion cycle, credit policy, factoring and bank lines, inventory models, and the cost of skipping a trade discount.

---

## SWOT Analysis {/* #swot-analysis */}

A **SWOT analysis** looks at an entity's **Strengths, Weaknesses, Opportunities, and Threats** to help it choose a strategy. Strengths and weaknesses are **internal**: they describe the entity itself. Opportunities and threats are **external**: they describe its environment.

| Factor | Source | Nature | Examples |
|---|---|---|---|
| **Strengths** | Internal | Favorable | Strong brand, proprietary technology, low-cost production |
| **Weaknesses** | Internal | Unfavorable | High employee turnover, aging equipment, limited product line |
| **Opportunities** | External | Favorable | Growing market, favorable regulation, emerging technology |
| **Threats** | External | Unfavorable | New competitors, economic downturn, changing customer preferences |

### Worked Example: Sloth Security {/* #worked-example-sloth-security */}

Sloth Security is a mid-size cybersecurity firm deciding whether to expand into government contracts.

| | Favorable | Unfavorable |
|---|---|---|
| **Internal** | **Strengths:** Experienced engineering team; 95% client retention rate; proprietary threat-detection software | **Weaknesses:** Little experience with government procurement; small sales team; dependence on three key engineers |
| **External** | **Opportunities:** Government cybersecurity spending projected to grow 12% a year; few competitors hold the required federal security authorizations | **Threats:** Large defense contractors entering cybersecurity; complex federal compliance requirements |

**Interpretation:** Sloth Security can use its proprietary technology (a strength) to pursue the growing government market (an opportunity). Before it does, it needs to fix its lack of procurement experience (a weakness), through hiring or a partnership, before larger competitors (a threat) take the market. A good SWOT conclusion ties each recommendation to specific factors, which is what exam questions ask you to do.

<MultipleChoice>

Panda Industries is preparing a SWOT analysis before deciding whether to expand into Canada. Which of the following should Panda classify as a weakness?

- A recession that is reducing demand across the industry
  > A recession is unfavorable, but it comes from Panda's environment, so it is a threat. Weaknesses describe the company itself.
- A competitor's new line of lower-priced products
  > A competitor's action is external to Panda, so it is a threat, not a weakness.
- Proposed tariffs on the raw materials Panda imports
  > Tariffs are set by governments outside Panda's control, so they are an external threat.
- [o] High turnover among Panda's warehouse employees
  > Turnover is a condition inside Panda that works against it, which makes it a weakness.

SWOT sorts factors on two dimensions: internal or external, and favorable or unfavorable. Strengths and weaknesses are internal, describing the company itself; opportunities and threats are external, describing its environment. All four choices are unfavorable, so the test is where each one comes from. Only employee turnover arises inside Panda, so it is the weakness; the other three are threats.

</MultipleChoice>

---

## Impact of Transactions on Key Performance Measures {/* #impact-of-transactions-on-key-performance-measures */}

A common exam task gives you a proposed transaction and asks how it would change key performance measures, such as the current ratio, debt-to-equity, return on assets (ROA), return on equity (ROE), or earnings per share. A five-step approach works every time:

1. **Identify** the measures being tested.
2. **Compute the baseline** before the transaction.
3. **Apply the transaction** to every affected account, including income effects such as interest.
4. **Recompute** the measures.
5. **Interpret** the change.

### Worked Example: Bear Co. Borrows to Buy Back Stock {/* #worked-example-bear-co-borrows-to-buy-back-stock */}

Bear Co. has total assets of \$5,000,000, total liabilities of \$2,000,000, total equity of \$3,000,000, and net income of \$450,000. It proposes to issue \$1,000,000 of long-term bonds at par at 6% and use the proceeds to repurchase common stock. Its tax rate is 25%.

The bonds bring in \$1,000,000 of cash, and the buyback pays it out, so total assets stay at \$5,000,000. Liabilities rise to \$3,000,000 and equity falls to \$2,000,000. The new interest costs \$60,000 a year, or \$45,000 after tax, so net income falls to \$405,000.

| Measure | Before | After |
|---|---|---|
| Debt-to-equity | \$2,000,000 ÷ \$3,000,000 = 0.67 | \$3,000,000 ÷ \$2,000,000 = 1.50 |
| ROA | \$450,000 ÷ \$5,000,000 = 9.0% | \$405,000 ÷ \$5,000,000 = 8.1% |
| ROE | \$450,000 ÷ \$3,000,000 = 15.0% | \$405,000 ÷ \$2,000,000 = 20.3% |

Leverage more than doubles. ROA falls because of the interest. ROE rises, because the assets earn more (9% after tax, before the new interest) than the debt costs after tax (4.5%), and the earnings are now spread over a smaller equity base. With fewer shares outstanding, EPS would also likely rise. Management has to weigh those gains against the higher financial risk and any loan covenants that limit leverage.

<MultipleChoice>

Polar Inc. has total assets of \$8,000,000, total liabilities of \$3,000,000, equity of \$5,000,000, and net income of \$600,000. Its assets include \$1,500,000 of cash and short-term investments that earn 4% a year, and its current ratio is 2.5. Polar proposes to use \$1,000,000 of that cash to repurchase its own common stock. Its income tax rate is 25%. If nothing else changes, what would Polar's return on equity be after the repurchase, measured as net income divided by equity after the repurchase?

- 11.40%
  > This lowers net income for the lost interest but divides by the original \$5,000,000 of equity. The repurchase also reduces equity by \$1,000,000.
- 14.00%
  > This subtracts the \$40,000 of lost interest before tax. Giving up taxable interest also lowers income tax by \$10,000, so net income falls by only \$30,000.
- [o] 14.25%
  > Net income falls by the after-tax interest given up, \$1,000,000 × 4% × (1 - 25%) = \$30,000, to \$570,000, and equity falls to \$4,000,000: \$570,000 ÷ \$4,000,000 = 14.25%.
- 15.00%
  > This divides the original \$600,000 of net income by the smaller equity. The cash used for the repurchase was earning interest, so net income falls too.

Apply the transaction to every affected account. The repurchase removes \$1,000,000 of cash and \$1,000,000 of equity, leaving equity of \$4,000,000. It also removes the interest that cash earned: \$40,000 before tax, or \$30,000 after tax, so net income falls to \$570,000. ROE rises from 12.00% (\$600,000 ÷ \$5,000,000) to 14.25%, because the cash earned only 3% after tax, far less than the 12% return on equity. ROA rises too, from 7.5% to about 8.1% (\$570,000 ÷ \$7,000,000), because the idle cash earned less than the other assets. The cost is liquidity: Polar's current ratio falls, and it has less cash to absorb a bad quarter.

</MultipleChoice>

<MultipleChoice>

Grizzly Industries has current assets of \$2,400,000, current liabilities of \$1,200,000, total liabilities of \$3,000,000, and equity of \$4,000,000. It proposes to issue \$1,000,000 of five-year notes at 7%, with no principal due within the next year, and to use \$600,000 of the proceeds to pay accounts payable, keeping the rest as cash. Its income tax rate is 25%. What would Grizzly's current ratio be immediately after the transaction?

- 1.75
  > This classifies the new notes as current liabilities. No principal is due within a year, so the notes are long-term debt.
- 2.83
  > This adds the \$1,000,000 of proceeds to current assets but leaves out the payment to suppliers, which lowers both cash and accounts payable by \$600,000.
- 3.00
  > This records the payment of accounts payable but not the \$1,000,000 of cash the notes bring in.
- [o] 4.67
  > Current assets become \$2,800,000 (\$2,400,000 + \$1,000,000 - \$600,000) and current liabilities \$600,000 (\$1,200,000 - \$600,000): \$2,800,000 ÷ \$600,000 = 4.67.

Apply the transaction to every affected account. The notes add \$1,000,000 of cash and \$1,000,000 of long-term debt, and paying suppliers removes \$600,000 of cash and \$600,000 of accounts payable. Current assets are then \$2,800,000 and current liabilities \$600,000, so the current ratio rises from 2.00 to 4.67, and working capital rises by the \$1,000,000 borrowed long term, to \$2,200,000. The added liquidity has a price: total liabilities rise to \$3,400,000, so debt-to-equity rises from 0.75 to 0.85, and the \$70,000 of annual interest, \$52,500 after tax, lowers net income.

</MultipleChoice>
