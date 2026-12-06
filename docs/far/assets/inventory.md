---
uid: far-inventory
---

# Inventory

For most companies that sell goods, inventory is the largest current asset, and cost of goods sold is the largest expense. The two are linked: every dollar of cost that is not left in ending inventory ends up in cost of goods sold, so an inventory error is also an income error. FAR inventory questions usually combine three issues: who owns the goods, which cost flow assumption is used, and whether the carrying amount must be written down. This chapter takes them in that order, then covers purchase commitments, estimation methods, and the rollforward and count reconciliations that appear in simulations.

## What Counts as Inventory {/* #what-counts-as-inventory */}

Inventory includes goods held for sale in the ordinary course of business, goods in production, and materials that will be consumed in production. A manufacturer such as Panda Industries carries three kinds: **raw materials** (lumber waiting to be used), **work in process** (partially completed goods), and **finished goods** ready for sale. A retailer carries only merchandise inventory.

The cost of inventory includes the purchase price and the costs of bringing the goods to a saleable condition and location, such as freight-in and, for a manufacturer, direct labor and allocated overhead. Purchase discounts reduce cost. Selling costs, freight-out, and abnormal amounts of waste or idle capacity are expensed as incurred rather than added to inventory.

A manufacturer allocates fixed production overhead to units on the basis of the plant's **normal capacity**. When production is abnormally low, because of a strike or a long shutdown, the fixed overhead per unit is not increased: the overhead left unallocated is expensed in the period. When production is abnormally high, the rate per unit is lowered so that inventory is not carried above actual cost.

<MultipleChoice>

Panda Industries normally produces 10,000 units a year, but a two-month strike cut its Year 2 production to 8,000 units. It had no beginning inventory and sold 6,000 of the units in Year 2. Its Year 2 costs were:

| Cost | Amount |
|---|---:|
| Direct materials used, including \$12,000 of materials wasted when a machine malfunctioned, an abnormal loss | \$252,000 |
| Direct labor | 160,000 |
| Variable manufacturing overhead | 80,000 |
| Fixed manufacturing overhead | 200,000 |
| Selling and administrative expenses | 90,000 |

What amount should Panda report as inventory in its December 31, Year 2, balance sheet?

- \$120,000
  > This leaves out fixed manufacturing overhead, as variable costing would. GAAP requires absorption costing, so fixed production overhead is part of inventory cost, allocated at normal capacity.
- [o] \$160,000
  > Each unit costs \$80: \$60 of materials, labor, and variable overhead (\$480,000 ÷ 8,000) plus \$20 of fixed overhead (\$200,000 ÷ 10,000 units of normal capacity). The 2,000 units on hand cost \$160,000.
- \$163,000
  > This includes the \$12,000 of wasted materials in the cost of the units. Abnormal spoilage is expensed in the period, not carried in inventory.
- \$170,000
  > This spreads all \$200,000 of fixed overhead over the 8,000 units produced (\$25 a unit). When production is abnormally low, fixed overhead is allocated at normal capacity, and the \$40,000 not allocated is expensed.

The fixed overhead rate is \$200,000 ÷ 10,000 = \$20 a unit, so \$160,000 is allocated to the 8,000 units produced and \$40,000 is expensed. The abnormal spoilage (\$12,000) and the selling and administrative expenses are expensed too. Unit cost is (\$240,000 + \$160,000 + \$80,000 + \$160,000) ÷ 8,000 = \$80, and the 2,000 units on hand are reported at \$160,000.

</MultipleChoice>

<MultipleChoice>

On June 1, Year 2, Kodiak Partners bought merchandise at an invoice price of \$80,000, terms 2/10, n/30, shipped FOB shipping point, and paid within the discount period. Kodiak also paid \$3,000 of freight and \$1,200 of insurance on the goods while they were in transit to its warehouse. When it later sold the goods, Kodiak paid \$4,500 of freight to deliver them to customers and \$2,000 of sales commissions. What amount should Kodiak record as the cost of the merchandise in inventory?

- [o] \$82,600
  > The invoice price net of the 2% discount (\$78,400), plus the \$3,000 of freight and \$1,200 of insurance that brought the goods to Kodiak's warehouse.
- \$84,200
  > This ignores the purchase discount. A discount taken reduces the cost of the goods by \$1,600 (\$80,000 × 2%).
- \$84,600
  > This adds the \$2,000 of sales commissions. Commissions are a selling cost, expensed as incurred.
- \$87,100
  > This adds the \$4,500 of freight to customers. Freight-out is a selling cost, not a cost of bringing the goods to a saleable location.

Inventory cost is the purchase price, net of purchase discounts, plus the costs of bringing the goods to a saleable condition and location: \$80,000 × 98% + \$3,000 + \$1,200 = \$82,600. Under FOB shipping point terms, Kodiak owned the goods in transit, so the freight and insurance to its warehouse are part of their cost. Freight-out and sales commissions are selling costs, expensed as incurred.

</MultipleChoice>

## Ownership of Goods {/* #ownership-of-goods */}

The first step in many inventory problems is deciding who owns the goods at year-end, because goods belong in the inventory of whoever holds title, wherever the goods happen to be.

For goods in transit, the shipping terms decide. Under free on board (FOB) terms, title passes at the named point:

| Shipping term | When title passes | Goods in transit at year-end belong to |
| --- | --- | --- |
| FOB shipping point | When the seller hands the goods to the carrier | The buyer |
| FOB destination | When the buyer receives the goods | The seller |

In a **consignment**, the consignor ships goods to a consignee (often a retailer) who sells them on the consignor's behalf. The consignor keeps title until the consignee sells the goods to a third party. If Panda Industries sends goods costing \$18,000 to a retailer on consignment, Panda records no sale when it ships them and continues to report the \$18,000 as inventory, even though the goods sit on the retailer's shelves. The retailer never includes them in its own inventory.

<MultipleChoice>

Bear Co.'s physical count at December 31, Year 2, found goods costing \$500,000 in its warehouse, including \$30,000 of goods that Bear holds on consignment for another company. The count did not include the following:

| Item | Cost |
|---|---:|
| Goods bought from a supplier, shipped FOB shipping point on December 29, Year 2, and received January 4, Year 3 | \$40,000 |
| Goods bought from a supplier, shipped FOB destination on December 30, Year 2, and received January 3, Year 3 | 25,000 |
| Goods sold to a customer, shipped FOB destination on December 30, Year 2, and delivered January 2, Year 3 | 18,000 |
| Goods Bear sent to a retailer on consignment in December, Year 2, still unsold at year-end | 12,000 |

What amount should Bear report as inventory in its December 31, Year 2, balance sheet?

- \$500,000
  > This leaves out the \$40,000 of goods bought FOB shipping point. Title passed to Bear when the supplier shipped them on December 29, so they are Bear's inventory while in transit.
- \$522,000
  > This leaves out the \$18,000 of goods shipped to a customer FOB destination. Title does not pass until the customer receives them, so they are still Bear's at year-end.
- \$528,000
  > This leaves out the \$12,000 of goods on consignment at the retailer. A consignor keeps title, and the goods stay in its inventory, until the consignee sells them.
- [o] \$540,000
  > The \$500,000 count, less the \$30,000 of goods Bear holds on consignment, plus \$40,000 in transit to Bear FOB shipping point, \$18,000 in transit to a customer FOB destination, and \$12,000 out on consignment.

Goods belong to whoever holds title: \$500,000 - \$30,000 + \$40,000 + \$18,000 + \$12,000 = \$540,000. The \$30,000 of consigned goods in Bear's warehouse belong to the consignor, and the \$25,000 shipped FOB destination still belongs to the supplier until Bear receives it in January.

</MultipleChoice>

## Cost Flow Assumptions {/* #cost-flow-assumptions */}

When identical units are bought at different prices, the company needs a rule for which costs go to cost of goods sold and which stay in ending inventory. U.S. generally accepted accounting principles (GAAP) permit several:

| Method | Basic idea |
| --- | --- |
| Specific identification | Tracks the actual cost of each specific item |
| First-in, first-out (FIFO) | Oldest costs move to cost of goods sold first |
| Last-in, first-out (LIFO) | Newest costs move to cost of goods sold first |
| Weighted average | One average unit cost for the period (periodic system) |
| Moving average | A new average after each purchase (perpetual system) |

A **periodic** system determines ending inventory by physical count and computes cost of goods sold at period-end. A **perpetual** system updates inventory with each purchase and sale and keeps a running balance. FIFO gives the same answer under either system. LIFO and the average methods can give different answers, because the perpetual versions apply the method at each sale date using only the units on hand at that point.

<MultipleChoice>

Kodiak Partners uses a perpetual inventory system and LIFO. Its records for March, Year 2, show:

| Date | Transaction | Units | Unit cost |
|---|---|---:|---:|
| Mar. 1 | Beginning inventory | 100 | \$20 |
| Mar. 9 | Sale | 60 | |
| Mar. 18 | Purchase | 160 | 25 |
| Mar. 26 | Sale | 150 | |

Kodiak sold the units for \$40 each. What amount should Kodiak report as cost of goods sold for March, Year 2?

- \$4,750
  > This is FIFO, which sends the oldest costs to cost of goods sold first: 100 units at \$20 and 110 at \$25.
- \$4,800
  > This is the moving-average method, which costs the March 26 sale at the \$24 average on hand after the March 18 purchase.
- [o] \$4,950
  > Each sale takes the newest units on hand that day: the March 9 sale takes 60 units at \$20 (\$1,200), and the March 26 sale takes 150 of the units bought March 18 at \$25 (\$3,750).
- \$5,000
  > This is periodic LIFO, which applies the method once, at month-end, so the March 9 sale draws on units bought on March 18. A perpetual system applies LIFO at each sale date, using only the units on hand then.

Perpetual LIFO costs each sale from the most recent purchases on hand at the date of the sale. On March 9 only the beginning units are on hand, so the sale costs 60 × \$20 = \$1,200, leaving 40 units at \$20. On March 26 the sale takes 150 of the 160 units bought at \$25, \$3,750, leaving 10 units at \$25 and 40 at \$20. Cost of goods sold is \$4,950. Periodic LIFO would charge the 210 units sold with the 160 newest units at \$25 and 50 at \$20, \$5,000.

</MultipleChoice>

### Comparing the Methods {/* #comparing-the-methods */}

Bear Co. purchases the following units during a period of rising prices:

| Date | Units | Cost per unit |
| --- | ---: | ---: |
| Jan. 3 | 100 | \$10 |
| Mar. 8 | 100 | \$12 |
| Oct. 2 | 100 | \$14 |

Goods available for sale are 300 units costing \$3,600. Bear sells 220 units, so 80 units remain. Using a periodic system:

| Method | Ending inventory (80 units) | Cost of goods sold (220 units) |
| --- | ---: | ---: |
| FIFO | 80 × \$14 = \$1,120 | \$2,480 |
| LIFO | 80 × \$10 = \$800 | \$2,800 |
| Weighted average (\$3,600 ÷ 300 = \$12) | 80 × \$12 = \$960 | \$2,640 |

FIFO leaves the newest costs in ending inventory, and LIFO leaves the oldest. So when prices are rising, FIFO produces the highest ending inventory and the highest net income, LIFO produces the lowest of both, and weighted average falls in between. A simple memory aid: when prices rise, LIFO means lowest. The exam often asks which method gives the highest income or the highest ending inventory rather than for every journal entry.

<MultipleChoice>

Bear Co. uses a perpetual inventory system and the moving-average method. Its records for January, Year 2, show:

| Date | Transaction | Units | Unit cost |
|---|---|---:|---:|
| Jan. 1 | Beginning inventory | 200 | \$10 |
| Jan. 10 | Purchase | 300 | 12 |
| Jan. 15 | Sale | 400 | |
| Jan. 20 | Purchase | 300 | 14 |

What amount should Bear report as inventory at January 31, Year 2?

- \$4,800
  > This prices the 400 units at a simple average of the three unit costs (\$12). An average weights each cost by its units, and a moving average is recomputed after each purchase.
- \$4,900
  > This is the periodic weighted average: \$9,800 of goods available ÷ 800 units = \$12.25 a unit. Under the moving-average method, the January 15 sale is costed at the average on that date, before the January 20 purchase.
- \$5,200
  > This is perpetual LIFO: the sale takes the 300 units at \$12 and 100 at \$10, leaving 100 at \$10 plus the 300 bought at \$14. Bear uses the moving-average method.
- [o] \$5,320
  > After the January 10 purchase, 500 units cost \$5,600 (\$11.20 a unit). The sale removes 400 at \$11.20, leaving 100 units at \$1,120, and the January 20 purchase adds \$4,200.

A moving average is recomputed after each purchase, and each sale is costed at the average on the date of the sale. On January 15, the average is \$5,600 ÷ 500 = \$11.20, so cost of goods sold is \$4,480. The 100 units left (\$1,120) plus the 300 units bought January 20 (\$4,200) give ending inventory of \$5,320, or \$13.30 a unit.

</MultipleChoice>

### LIFO Layers and Dollar-Value LIFO {/* #lifo-layers-and-dollar-value-lifo */}

Under LIFO, each year in which a company buys more than it sells adds a new **layer** to inventory, priced at that year's costs, on top of the older layers. If the company later sells more than it buys, it dips into the old layers, a **LIFO liquidation**. When prices have been rising, those old, low costs flow into cost of goods sold and inflate income. A company that uses LIFO on its federal income tax return must also use it in its financial statements (the **LIFO conformity rule**), and LIFO companies commonly disclose the **LIFO reserve**, the difference between inventory at FIFO (or current cost) and at LIFO.

Tracking layers unit by unit is impractical for a company with thousands of products, so most LIFO companies use **dollar-value LIFO**, which measures layers in dollars with a price index. Grizzly Inc. adopted dollar-value LIFO when its inventory was \$100,000 (a base-year index of 1.00). At the end of Year 1, inventory at year-end prices is \$132,000, and the price index is 1.10:

1. Convert ending inventory to base-year prices: \$132,000 ÷ 1.10 = \$120,000.
2. Find the new layer at base-year prices: \$120,000 - \$100,000 = \$20,000.
3. Price each layer at the index for the year it was added: (\$100,000 × 1.00) + (\$20,000 × 1.10) = \$122,000.

Ending inventory under dollar-value LIFO is \$122,000. In a later year when inventory at base-year prices falls, no layer is added, and the decrease comes out of the most recent layer first, then older ones.

<MultipleChoice>

Grizzly Inc. adopted dollar-value LIFO on January 1, Year 1, when its inventory was \$200,000 (a base-year price index of 1.00). Its inventory at year-end prices and its price indexes were:

| Date | Inventory at year-end prices | Price index |
|---|---:|---:|
| December 31, Year 1 | \$231,000 | 1.05 |
| December 31, Year 2 | 225,500 | 1.10 |

What amount should Grizzly report as inventory in its December 31, Year 2, balance sheet?

- [o] \$205,250
  > At base-year prices, inventory fell from \$220,000 to \$205,000, so \$15,000 of the Year 1 layer is gone. Left are the \$200,000 base layer and \$5,000 of the Year 1 layer at 1.05 (\$5,250).
- \$205,500
  > This prices the remaining \$5,000 layer at the Year 2 index of 1.10. Each layer keeps the index of the year it was added, and this one came from Year 1.
- \$221,000
  > This is the Year 1 balance. Inventory at base-year prices fell in Year 2, so no layer was added, and the decrease comes out of the Year 1 layer.
- \$225,500
  > This is inventory at current year-end prices. Dollar-value LIFO restates inventory to base-year prices to measure the change in quantity, then prices each layer at its own year's index.

Convert each year-end inventory to base-year prices: \$231,000 ÷ 1.05 = \$220,000 for Year 1 (a \$20,000 layer, priced at \$21,000), and \$225,500 ÷ 1.10 = \$205,000 for Year 2. The \$15,000 decrease comes out of the most recent layer, leaving \$5,000 of it: \$200,000 + \$5,000 × 1.05 = \$205,250.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners uses a periodic inventory system and LIFO. Its inventory at January 1, Year 2, consisted of two layers: a base layer of 600 units at \$10 and a Year 1 layer of 400 units at \$14. During Year 2, Kodiak bought 5,000 units at \$20 each and sold 5,300 units at \$35 each. What amount should Kodiak report as cost of goods sold for Year 2?

- \$97,600
  > This is FIFO, which sends the beginning layers to cost of goods sold first: 600 units at \$10, 400 at \$14, and 4,300 at \$20. Kodiak uses LIFO.
- \$100,000
  > This charges only the 5,000 units bought in Year 2. Kodiak sold 300 more units than it bought, and their cost comes out of the beginning layers.
- \$103,000
  > This takes the 300 extra units from the base layer at \$10. A liquidation comes out of the most recent layer first, here the Year 1 layer at \$14.
- [o] \$104,200
  > The 5,000 units bought at \$20 are sold first (\$100,000), and the other 300 come out of the most recent layer, the Year 1 layer at \$14 (\$4,200).

Under LIFO, the newest costs go to cost of goods sold first. Kodiak sold 300 units more than it bought, so it dipped into its old layers, a LIFO liquidation, starting with the most recent: 5,000 × \$20 + 300 × \$14 = \$104,200. Ending inventory is the base layer and 100 units of the Year 1 layer, \$7,400. Had Kodiak bought 300 more units at \$20, cost of goods sold would have been \$106,000, so the liquidation raised Year 2 gross profit by \$1,800.

</MultipleChoice>

## Subsequent Measurement {/* #subsequent-measurement */}

Inventory is recorded at cost, but it may not stay there. ASC 330 requires a departure from cost when the goods' utility falls below their cost, through damage, obsolescence, or falling prices, because inventory should not be carried above what the company can recover by selling it. Which test applies depends on the cost flow method:

| Cost flow method | Measurement rule |
| --- | --- |
| FIFO, average cost, and every other method except LIFO and the retail method | Lower of cost and net realizable value |
| LIFO or the retail inventory method | Lower of cost or market |

<MultipleChoice>

Panda Industries uses LIFO for its camping stoves and the weighted-average method for its tents. Which measurement rule should Panda apply to the stoves and to the tents, respectively?

- Lower of cost and NRV; lower of cost and NRV
  > This applies the newer test to all inventory. ASC 330 kept lower of cost or market for inventory measured using LIFO or the retail inventory method.
- Lower of cost and NRV; lower of cost or market
  > This reverses the rule. Lower of cost or market survives only for LIFO and the retail inventory method, and weighted average uses lower of cost and NRV.
- [o] Lower of cost or market; lower of cost and NRV
  > LIFO inventory is carried at the lower of cost or market. Every other method except the retail inventory method, including weighted average, uses lower of cost and NRV.
- Lower of cost or market; lower of cost or market
  > This applies the older test to all inventory. Only LIFO and the retail inventory method use lower of cost or market; the tents' cost is compared with NRV.

Which test applies depends on the cost flow method. Inventory measured using LIFO or the retail inventory method is carried at the lower of cost or market, where market is replacement cost limited by a ceiling (NRV) and a floor (NRV less a normal profit margin). Inventory measured using any other method, including FIFO and average cost, is carried at the lower of cost and NRV.

</MultipleChoice>

### Lower of Cost and Net Realizable Value {/* #lower-of-cost-and-net-realizable-value */}

**Net realizable value (NRV)** is the estimated selling price in the ordinary course of business, less reasonably predictable costs of completion, disposal, and transportation:

$$
\text{NRV} = \text{Estimated selling price} - \text{Costs to complete and sell}
$$

Bear Co. has inventory with a cost of \$48,000 and an estimated selling price of \$45,000. It expects \$2,000 of completion costs and \$1,500 of selling costs:

$$
\text{NRV} = \$45{,}000 - \$2{,}000 - \$1{,}500 = \$41{,}500
$$

Because NRV is below cost, Bear writes the inventory down by \$6,500:

```journal
Dr. Loss on inventory write-down[lo]    6,500
    Cr. Inventory[a]                   6,500
```

The written-down amount becomes the new cost basis. GAAP does not allow the write-down to be reversed if prices later recover (other than a recovery within the same fiscal year in interim reports).

<MultipleChoice>

Panda Industries uses FIFO and applies the lower of cost and net realizable value to each product separately. At December 31, Year 2, its inventory consisted of the following:

| Product | Cost | Estimated selling price | Costs to complete and sell | Normal profit margin |
|---|---:|---:|---:|---:|
| Tents | \$40,000 | \$46,000 | \$4,000 | \$5,000 |
| Sleeping bags | 30,000 | 32,000 | 5,000 | 3,000 |
| Stoves | 25,000 | 24,000 | 2,000 | 2,500 |

What amount should Panda report as inventory in its December 31, Year 2, balance sheet?

- \$80,500
  > This subtracts the normal profit margin from each NRV. That is the floor in the lower of cost or market rule, which applies only to inventory measured under LIFO or the retail method. Lower of cost and NRV has no floor.
- [o] \$89,000
  > Each product is carried at the lower of its cost and its NRV: Tents at cost of \$40,000 (NRV \$42,000), Sleeping bags at NRV of \$27,000, and Stoves at NRV of \$22,000.
- \$91,000
  > This compares total cost (\$95,000) with total NRV (\$91,000). Panda applies the test to each product, so the gain on Tents cannot offset the losses on the other two.
- \$95,000
  > This is total cost, with no write-down. Sleeping bags and Stoves both have an NRV below cost.

NRV is the estimated selling price less the costs to complete and sell: \$42,000 for Tents, \$27,000 for Sleeping bags, and \$22,000 for Stoves. Comparing each product's NRV with its cost gives \$40,000 + \$27,000 + \$22,000 = \$89,000. The normal profit margin is a distractor: it matters only under lower of cost or market.

</MultipleChoice>

<MultipleChoice>

Panda Industries uses FIFO. At December 31, Year 1, it wrote a batch of solar lanterns down from their \$60,000 cost to their \$52,000 net realizable value. The lanterns were still on hand at December 31, Year 2, when their net realizable value had recovered to \$58,000 and their replacement cost was \$50,000. At what amount should Panda report the lanterns in its December 31, Year 2, balance sheet?

- \$50,000
  > This uses replacement cost, which matters only under the lower of cost or market rule for LIFO and the retail method. Panda uses FIFO, so it compares cost with NRV.
- [o] \$52,000
  > The write-down made \$52,000 the lanterns' new cost basis. Their \$58,000 NRV is above that cost, so they stay at \$52,000.
- \$58,000
  > This writes the lanterns back up to their recovered NRV. GAAP does not allow a write-down to be reversed in annual financial statements.
- \$60,000
  > This restores the original cost. The write-down replaced \$60,000 as the lanterns' cost basis, and it is not reversed when prices recover.

A write-down to NRV creates a new cost basis. Each later year compares that basis with the current NRV: \$52,000 against \$58,000, so no further write-down is needed, and the \$6,000 recovery is not recognized. Only a recovery within the same fiscal year, in interim reports, may be reversed.

</MultipleChoice>

### Lower of Cost or Market {/* #lower-of-cost-or-market */}

Inventory measured using LIFO or the retail inventory method is carried at the **lower of cost or market (LCM)**. Here "market" means replacement cost, limited by a ceiling and a floor:

- The **ceiling** is NRV.
- The **floor** is NRV minus a normal profit margin.
- **Market** is replacement cost if it falls between the two. If replacement cost is above the ceiling, market is the ceiling; if it is below the floor, market is the floor. (Equivalently, market is the middle value of the three.)

Then compare market with cost and report the lower amount.

Grizzly Inc. uses LIFO. One item has a cost of \$100, a replacement cost of \$70, an expected selling price of \$110, costs to sell of \$20, and a normal profit margin of \$15. The ceiling is \$90 (\$110 - \$20) and the floor is \$75 (\$90 - \$15). Replacement cost of \$70 is below the floor, so market is \$75. Because market is below cost, the item is written down by \$25 to \$75.

<MultipleChoice>

Kodiak Partners uses LIFO and applies the lower of cost or market to each item separately. At December 31, Year 2, its inventory included:

| Item | Units | Unit cost | Replacement cost | Selling price | Costs to sell | Normal profit |
|---|---:|---:|---:|---:|---:|---:|
| Lanterns | 1,000 | \$60 | \$58 | \$64 | \$8 | \$10 |
| Stoves | 500 | 40 | 30 | 50 | 5 | 9 |

All amounts except units are per unit. What amount should Kodiak report as inventory in its December 31, Year 2, balance sheet?

- \$64,000
  > This uses the floor as market for both items. The floor applies only when replacement cost is below it, as it is for stoves; the lanterns' replacement cost is above the ceiling, so their market is the ceiling.
- \$73,000
  > This uses replacement cost as market without the ceiling and floor. Market cannot exceed NRV (\$56 for lanterns) or fall below NRV less the normal profit (\$36 for stoves).
- [o] \$74,000
  > Lanterns: replacement cost of \$58 is above the \$56 ceiling, so market is \$56. Stoves: replacement cost of \$30 is below the \$36 floor, so market is \$36. Both are below cost: 1,000 × \$56 + 500 × \$36.
- \$76,000
  > This applies the lower of cost and NRV, which leaves stoves at their \$40 cost (NRV \$45). Kodiak uses LIFO, so it applies the lower of cost or market, and the stoves' market is the \$36 floor.

For each item, market is the middle value of replacement cost, the ceiling (NRV), and the floor (NRV less a normal profit). Lanterns: ceiling \$56, floor \$46, replacement cost \$58, so market is \$56. Stoves: ceiling \$45, floor \$36, replacement cost \$30, so market is \$36. Each market is below cost, so inventory is \$56,000 + \$18,000 = \$74,000.

</MultipleChoice>

## Firm Purchase Commitments {/* #firm-purchase-commitments */}

A company may sign a noncancelable contract to buy inventory at a fixed price in the future. If the market price falls below the contract price before delivery, the company has a loss on a contract it cannot escape, and it recognizes that loss in the period of the decline rather than waiting for the goods to arrive.

Polar Co. commits to buy materials for \$90,000. Before delivery, the market value drops to \$74,000:

```journal
Dr. Estimated loss on purchase commitment[lo]    16,000
    Cr. Estimated liability on purchase commitment[l]   16,000
```

When the materials arrive and Polar pays the contract price, the liability absorbs the loss already recognized, and the inventory goes on the books at \$74,000:

```journal
Dr. Inventory[a]    74,000
Dr. Estimated liability on purchase commitment[l]   16,000
    Cr. Cash[a]   90,000
```

<MultipleChoice>

On October 1, Year 2, Polar Co. signed a noncancelable contract to buy 20,000 pounds of resin at \$6.00 a pound, for delivery on March 1, Year 3. At December 31, Year 2, the market price of resin had fallen to \$5.10 a pound. By February 15, Year 3, when Polar issued its Year 2 financial statements, the price had fallen further, to \$4.80 a pound. What amount should Polar report as a liability for the purchase commitment in its December 31, Year 2, balance sheet?

- \$0
  > This waits until the resin is delivered. Polar cannot escape the contract, so it recognizes the loss, and a liability for it, in the period the price declines.
- [o] \$18,000
  > The contract price exceeds the year-end market price by \$0.90 a pound: 20,000 × \$0.90.
- \$24,000
  > This uses the February 15 price. The loss is measured with the market price at the balance sheet date; the further decline after year-end is a Year 3 loss.
- \$120,000
  > This records the whole contract price as a liability, as if Polar had already bought the resin. Until delivery, Polar records only the loss on the commitment.

A loss on a noncancelable purchase commitment is recognized in the period the market price falls below the contract price: 20,000 × (\$6.00 - \$5.10) = \$18,000.

```journal
Dec 31, Year 2
Dr. Estimated loss on purchase commitment[lo] 18,000
    Cr. Estimated liability on purchase commitment[l] 18,000
```

The further decline to \$4.80 happened after the balance sheet date, so it belongs to Year 3. If the price is still \$4.80 when the resin arrives, Polar records the resin at \$96,000, debits the \$18,000 liability, and recognizes the remaining \$6,000 as a Year 3 loss.

</MultipleChoice>

## Estimating Ending Inventory {/* #estimating-ending-inventory */}

When a physical count is not practical, for example at an interim date or after a fire destroys the warehouse, companies estimate ending inventory from historical relationships. The gross profit method is only an estimate. The retail inventory method goes further: many retailers use it as their costing method in annual financial statements, applying it to a physical count taken at retail prices.

### Gross Profit Method {/* #gross-profit-method */}

The gross profit method works backward from an assumed gross profit percentage:

$$
\text{Estimated COGS} = \text{Net sales} \times (1 - \text{Gross profit \%})
$$

$$
\text{Estimated ending inventory} = \text{Goods available for sale} - \text{Estimated COGS}
$$

Bear Co. has beginning inventory of \$50,000 and purchases of \$200,000, so goods available for sale are \$250,000. Net sales for the period are \$275,000, and the historical gross profit percentage is 40%. Estimated cost of goods sold is \$165,000 (\$275,000 × 60%), so estimated ending inventory is \$85,000 (\$250,000 - \$165,000).

The gross profit method is **not** acceptable for annual financial statements under GAAP. It is used for interim reporting, insurance claims, and reasonableness checks.

:::tip[Markup on cost versus gross profit on sales]

Read carefully how the percentage is expressed. A markup on cost and a gross profit percentage on sales give different answers. To convert, gross profit on sales = markup on cost ÷ (1 + markup on cost). A 25% markup on cost equals a 20% gross profit on sales.

:::

<MultipleChoice>

A fire on June 30, Year 2, destroyed most of Polar Co.'s inventory. Goods costing \$8,000 were salvaged undamaged. Polar's records for the first half of Year 2 show:

| Item | Amount |
|---|---:|
| Inventory, January 1, Year 2 | \$80,000 |
| Purchases | 320,000 |
| Purchase returns | 6,000 |
| Freight-in | 10,000 |
| Net sales | 450,000 |

Polar has consistently priced its goods at a markup of 25% on cost. Using the gross profit method, what is the estimated cost of the inventory destroyed by the fire?

- [o] \$36,000
  > Goods available of \$404,000 less estimated cost of goods sold of \$360,000 (\$450,000 ÷ 1.25) leaves \$44,000 on hand at June 30, of which \$8,000 was salvaged.
- \$42,000
  > This does not deduct the \$6,000 of purchase returns. Goods sent back to suppliers are no longer available for sale.
- \$44,000
  > This is the estimated inventory on hand before the fire. The \$8,000 of salvaged goods was not lost.
- \$58,500
  > This treats the 25% markup on cost as a 25% gross profit on sales, giving cost of goods sold of \$337,500. A 25% markup on cost is a 20% gross profit on sales, so cost of goods sold is 80% of sales.

Goods available for sale are \$80,000 + \$320,000 - \$6,000 + \$10,000 = \$404,000, with freight-in included as part of the cost of purchases. With a 25% markup on cost, sales are 125% of cost, so estimated cost of goods sold is \$450,000 ÷ 1.25 = \$360,000, and estimated inventory at June 30 is \$44,000. Subtracting the \$8,000 salvaged leaves a loss of \$36,000.

</MultipleChoice>

### Retail Inventory Method {/* #retail-inventory-method */}

The retail inventory method keeps track of inventory at both cost and retail prices and converts ending inventory at retail to cost using a **cost-to-retail ratio**:

$$
\text{Ending inventory at cost} = \text{Ending inventory at retail} \times \frac{\text{Goods available at cost}}{\text{Goods available at retail}}
$$

The **conventional retail method** approximates lower of cost or market by including net markups but excluding net markdowns from the ratio's denominator. A larger denominator gives a lower ratio and a lower, more conservative ending inventory. Including both markups and markdowns gives an average cost result instead.

Polar Co. has the following data:

| | At Cost | At Retail |
|---|---:|---:|
| Beginning inventory | \$30,000 | \$50,000 |
| Purchases | 120,000 | 180,000 |
| Net markups | | 20,000 |
| **Goods available before markdowns** | **\$150,000** | **\$250,000** |
| Net markdowns | | (10,000) |
| Net sales | | (210,000) |
| **Ending inventory at retail** | | **\$30,000** |

Under the conventional method, the ratio is 60% (\$150,000 ÷ \$250,000), and ending inventory at cost is \$18,000 (\$30,000 × 60%). Under the average cost version, the markdowns are also included, so the ratio is 62.5% (\$150,000 ÷ \$240,000) and ending inventory is \$18,750.

<MultipleChoice>

Polar Co. uses the conventional retail inventory method, which approximates lower of cost or market. Its records for Year 2 show:

| | Cost | Retail |
|---|---:|---:|
| Beginning inventory | \$36,000 | \$60,000 |
| Purchases | 154,000 | 240,000 |
| Freight-in | 2,000 | |
| Net markups | | 20,000 |
| Net markdowns | | 12,000 |
| Net sales | | 248,000 |

What amount should Polar report as inventory at cost in its December 31, Year 2, balance sheet?

- [o] \$36,000
  > The cost-to-retail ratio is 60% (\$192,000 ÷ \$320,000, with markups but not markdowns), and ending inventory at retail is \$60,000 (\$320,000 - \$12,000 - \$248,000).
- \$37,403
  > This includes the markdowns in the ratio's denominator (\$192,000 ÷ \$308,000), which gives the average cost version. The conventional method leaves markdowns out of the ratio so that it approximates lower of cost or market.
- \$38,400
  > This leaves the net markups out of the ratio's denominator (\$192,000 ÷ \$300,000 = 64%). The conventional method includes markups, which lowers the ratio.
- \$43,200
  > This does not subtract the markdowns in computing ending inventory at retail (\$72,000). Markdowns are left out of the ratio, but they still reduce the retail value of the goods on hand.

Goods available at cost are \$192,000, including freight-in. At retail, before markdowns, they are \$320,000, so the conventional ratio is 60%. Ending inventory at retail is \$320,000 - \$12,000 - \$248,000 = \$60,000, and at cost it is \$60,000 × 60% = \$36,000.

</MultipleChoice>

---

## Rollforwards and Count Reconciliations {/* #rollforwards-and-count-reconciliations */}

Every inventory balance must satisfy one identity:

$$
\text{Beginning inventory} + \text{Net purchases} - \text{Cost of goods sold} = \text{Ending inventory}
$$

A simulation may give you any three of the amounts and ask for the fourth, or give you all four and ask you to find the error. Because this year's ending inventory is next year's beginning inventory, an error in ending inventory misstates income in both years; [Accounting Changes and Error Corrections](../special-topics-and-transactions/accounting-changes-and-error-corrections.md) shows how to correct one.

Under a perpetual system, the general ledger balance should agree with the inventory subledger, and both should agree with the physical count. Differences point to specific problems: goods received but not yet recorded, cutoff errors at year-end (often involving FOB terms or consigned goods), pricing errors, or **shrinkage** from theft, breakage, or spoilage. Correct recording errors where they occurred. Shrinkage that is confirmed by the count is written off, usually to cost of goods sold. If Kodiak Partners' perpetual records show \$52,000 of inventory but the count supports only \$50,500, and the difference is shrinkage, Kodiak records:

```journal
Dr. Cost of goods sold[x]    1,500
    Cr. Inventory[a]         1,500
```

For reference, the basic perpetual entries are a purchase (debit Inventory, credit Accounts Payable) and, for each sale, two entries: one recording the revenue and receivable at the selling price, and one moving the cost of the goods from Inventory to Cost of Goods Sold.

[Exercise 3 in Reconciliations and Rollforwards](../accounting-basics/reconciliations-and-rollforwards.md#exercise-3-kodiak-partners-inventory) works a full year-end reconciliation of the general ledger, the perpetual records, and the physical count, with goods in transit, consigned goods, a cutoff error, and shrinkage, and ends with the corrected rollforward and adjusting entries.

<MultipleChoice>

Bear Co. uses a periodic inventory system. Its December 31, Year 1, physical count left out goods costing \$15,000 that were stored in a separate room, and the error was never discovered. The December 31, Year 2, count was correct. Ignore income taxes. What was the effect of the error on Bear's net income for Year 1 and for Year 2, respectively?

- Overstated; understated
  > This runs both effects the wrong way, as if goods had been counted twice. Leaving goods out of the count understates ending inventory, which overstates cost of goods sold.
- Understated; no effect
  > This misses that Year 1's ending inventory is Year 2's beginning inventory. The understated beginning inventory understates Year 2 cost of goods sold.
- Understated; understated
  > This carries the Year 1 effect forward in the same direction. In Year 2 the error sits in beginning inventory, where it lowers cost of goods sold and raises net income.
- [o] Understated; overstated
  > Year 1 cost of goods sold is \$15,000 too high, so Year 1 net income is too low. The same \$15,000 makes Year 2 beginning inventory, and so Year 2 cost of goods sold, too low, so Year 2 net income is too high.

Cost of goods sold is beginning inventory plus purchases less ending inventory. Leaving \$15,000 out of the Year 1 count understates ending inventory, overstates Year 1 cost of goods sold, and understates Year 1 net income by \$15,000. In Year 2 the same \$15,000 understates beginning inventory and cost of goods sold, so Year 2 net income is overstated by \$15,000. The error counterbalances: retained earnings are correct at December 31, Year 2.

</MultipleChoice>
