---
uid: bar-financial-reporting-entity
---

# Financial Reporting Entity

A city government rarely acts alone. It may have a transit authority, a housing authority, a building authority that issues its bonds, and a foundation that raises money for its parks. Each is a legally separate organization, yet a reader of the city's annual report would be misled if the report ignored the ones the city effectively controls or stands behind. The **financial reporting entity** solves this problem: it is the **primary government** plus its **component units**, the legally separate organizations for which the primary government is financially accountable or whose exclusion would be misleading.

The BAR section tests two decisions: whether an organization is a component unit, and if so, whether it is **blended** into the primary government's own statements or **discretely presented** beside them. The rules come from GASB Statement No. 14, as amended by later statements. This chapter defines the primary government, walks through the component unit criteria, explains the two presentation methods (including the GASB 103 change for major component units), and finishes with an example.

---

## The Primary Government {/* #the-primary-government */}

A **primary government** is a state government, a general-purpose local government (such as a city, county, town, or village), or a special-purpose government (such as a school district) that meets **all three** of these criteria:

| Criterion | Description |
|---|---|
| Separately elected governing body | Its governing body is elected by the citizens in a general, popular election |
| Legally separate | It has corporate powers, such as the right to sue and be sued in its own name |
| Fiscally independent | It can adopt its budget, levy taxes or set rates, and issue debt without another government's approval |

A special-purpose government that fails one of these tests, for example a school district whose budget must be approved by the city, is not a primary government. It is likely a component unit of the government it depends on.

<MultipleChoice>

Each of the following special-purpose districts is legally separate, with the right to sue and be sued in its own name. Unless stated otherwise, each can adopt its budget, levy taxes, and issue debt without another government's approval. Which of them is a primary government?

- A park district whose elected board needs the city's approval of its budget
  > The district is not fiscally independent, because another government must approve its budget. It is likely a component unit of the city.
- A water district whose board is appointed by the county commission
  > A primary government's governing body must be elected by the citizens in a general, popular election. An appointed board fails that test.
- [o] A fire district whose board is elected by the district's voters
  > The district has a separately elected governing body, is legally separate, and is fiscally independent, so it meets all three criteria.
- A school district whose elected board needs county approval to issue debt
  > Fiscal independence requires the power to adopt a budget, levy taxes or set rates, and issue debt, all without another government's approval. Needing approval for debt fails the test.

A special-purpose government is a primary government only if it meets all three criteria: a separately elected governing body, legal separation, and fiscal independence. Every district here is legally separate. The water district fails the election test, and the park and school districts fail the fiscal independence test, so each of those three may be a component unit of the government it depends on. Only the fire district meets all three criteria.

</MultipleChoice>

---

## Component Unit Criteria {/* #component-unit-criteria */}

A legally separate organization is a **component unit** of a primary government if any of the following three conditions applies.

**1. Financial accountability through appointment.** The primary government appoints a **voting majority** of the organization's governing board, **and** either:

- it can **impose its will** on the organization (for example, it can remove board members at will, approve or modify the budget, or veto decisions), **or**
- there is a potential **financial benefit or burden** relationship (for example, the primary government is entitled to the organization's resources, is legally obligated to finance its deficits, or is obligated for its debt).

**2. Fiscal dependency.** The organization is **fiscally dependent** on the primary government (it cannot adopt its budget, levy taxes or set rates, or issue debt without the primary government's approval), **and** there is a potential financial benefit or burden relationship.

**3. Misleading to exclude.** The nature and significance of the relationship is such that leaving the organization out would make the reporting entity's statements **misleading**. GASB 39 applies this idea to legally separate, tax-exempt organizations such as foundations. Such an organization is a discretely presented component unit if all three of these are true: its resources are entirely or almost entirely for the direct benefit of the primary government, its component units, or its constituents; the primary government or its component units are entitled to, or can otherwise access, a majority of those resources; and those resources are significant to the primary government.

```mermaid
flowchart TD
    A["Legally separate<br/>organization"] --> B{"Appoints voting majority,<br/>plus impose will or<br/>benefit or burden?"}
    B -->|Yes| CU["Component unit"]
    B -->|No| C{"Fiscally dependent,<br/>plus benefit or burden?"}
    C -->|Yes| CU
    C -->|No| D{"Misleading<br/>to exclude?"}
    D -->|Yes| CU
    D -->|No| N["Not a component unit<br/>(disclose if a related<br/>organization)"]
```

<MultipleChoice>

The Bear City School District is a legally separate entity whose board is elected by the city's voters. The district cannot adopt its budget or levy its property tax without the approval of the Bear City council, and city law obligates Bear City to fund any deficit the district incurs. The district serves the public and repays its bonds from its own property tax levy. How should Bear City report the school district?

- As a related organization, disclosed only in the notes
  > A related organization is one whose board the primary government appoints without being financially accountable for it. Bear City is financially accountable for the district through fiscal dependency and a financial burden.
- [o] As a discretely presented component unit
  > The district is fiscally dependent on the city, and the city bears a financial burden for its deficits, so it is a component unit. It meets none of the blending criteria, so it is presented discretely.
- As a blended component unit, reported as a special revenue fund
  > Blending requires a closer tie, such as the same governing body, services almost entirely to the city, or debt repaid with the city's resources. The district has its own elected board, serves the public, and repays its own debt.
- As a separate primary government, outside Bear City's reporting entity
  > An elected board is not enough to be a primary government. A primary government must also be fiscally independent, and the district needs the council's approval for its budget and tax levy.

Work through the criteria in order. The district is legally separate, but it is not a primary government, because it is fiscally dependent on Bear City. Fiscal dependency plus a financial benefit or burden relationship (the city must fund its deficits) makes it a component unit of Bear City. None of the blending criteria applies: its governing body is separately elected, it serves the public rather than the city, and its debt is repaid from its own tax levy. So it is a discretely presented component unit, reported apart from the primary government in the government-wide statements and left out of the fund statements.

</MultipleChoice>

<MultipleChoice>

Bear City has relationships with four legally separate organizations. Which of them is a component unit of Bear City?

- [o] An authority whose board majority the city appoints and whose budget the city may modify
  > Appointing a voting majority plus the power to impose its will, such as by modifying the budget, makes the city financially accountable, even without a financial benefit or burden.
- An authority whose board majority the city appoints, with no other ties to the city
  > Appointing a majority is not enough on its own. Without the power to impose its will or a financial benefit or burden, the authority is a related organization, disclosed in the notes.
- A district that needs the city's approval to issue debt but has no financial ties to it
  > Fiscal dependency makes an organization a component unit only together with a financial benefit or burden relationship, which this district lacks.
- An agency with two of its seven board members appointed by the city, which guarantees its bonds
  > The guarantee is a financial burden, but a burden counts only together with the appointment of a voting majority or fiscal dependency. Two of seven seats is not a majority.

A legally separate organization is a component unit if the primary government appoints a voting majority of its board and either can impose its will or has a financial benefit or burden relationship; if it is fiscally dependent on the primary government and there is a financial benefit or burden relationship; or if leaving it out would be misleading. The power to approve or modify an organization's budget is one way to impose will, so only the first authority qualifies.

</MultipleChoice>

---

## Blended Component Units {/* #blended-component-units */}

Most component units are presented discretely, apart from the primary government. A component unit is **blended**, reported as though it were part of the primary government, only when it is so closely tied to the primary government that it is, in substance, part of it. That is the case when **any one** of these criteria is met:

| Criterion | Description |
|---|---|
| **Same governing body, plus a link** | The component unit's governing body is substantively the same as the primary government's, **and** there is a financial benefit or burden relationship or the primary government's management has operational responsibility for the component unit |
| **Exclusive benefit** | The component unit provides services entirely or almost entirely to the primary government, or otherwise exclusively or almost exclusively benefits it |
| **Debt repaid by the primary government** | The component unit's total debt outstanding, including leases, is expected to be repaid entirely or almost entirely with the primary government's resources |
| **Sole corporate member** | The component unit is a not-for-profit corporation in which the primary government is the sole corporate member (GASB 80) |

A blended component unit's funds are reported as funds of the primary government, usually as special revenue, debt service, capital projects, or enterprise funds. The primary government's general fund remains the only general fund. If a blended component unit has its own general fund, that fund is reported as a special revenue fund.

**Example:** A city creates a **Building Authority** whose only purpose is to issue bonds to build facilities for the city. The city council serves as the Authority's board, and the city's lease payments will repay all of the Authority's debt. The Authority is blended, because its debt will be repaid entirely with the city's resources (and it exclusively benefits the city).

```mermaid
flowchart TD
    CU["Component unit"] --> Q1{"Same governing body, plus<br/>benefit or burden or<br/>operational responsibility?"}
    Q1 -->|Yes| BL["Blended"]
    Q1 -->|No| Q2{"Exclusively or almost<br/>exclusively benefits<br/>the primary government?"}
    Q2 -->|Yes| BL
    Q2 -->|No| Q3{"Debt repaid almost entirely<br/>by the primary government?"}
    Q3 -->|Yes| BL
    Q3 -->|No| Q4{"Primary government is<br/>sole corporate member<br/>of a nonprofit?"}
    Q4 -->|Yes| BL
    Q4 -->|No| DP["Discretely presented"]
```

<MultipleChoice>

Each of the following legally separate organizations is a component unit of Bear City. Which of them should Bear City report as a blended component unit?

- A housing authority that serves the public and repays its bonds from rents
  > The housing authority serves the public and repays its own debt from its own revenues. It meets no blending criterion, so it is discretely presented.
- [o] A nonprofit corporation of which Bear City is the sole corporate member
  > GASB 80 added this blending criterion: a component unit organized as a not-for-profit corporation in which the primary government is the sole corporate member is blended.
- A transit authority whose board the mayor appoints and whose deficits the city funds
  > Appointing the board and funding deficits make the authority a component unit, but neither is a blending criterion. Its board is not the city council, and it serves the public rather than the city.
- A hospital governed by the city council but run by its own managers, with no financial benefit or burden
  > A governing body that is substantively the same as the city council leads to blending only when there is also a financial benefit or burden relationship or city management has operational responsibility. Neither is present, so the hospital is discretely presented.

A component unit is blended only when it is, in substance, part of the primary government: its governing body is substantively the same as the primary government's and there is a financial benefit or burden relationship or operational responsibility; it serves or benefits the primary government almost exclusively; its debt is expected to be repaid almost entirely with the primary government's resources; or it is a not-for-profit corporation in which the primary government is the sole corporate member. Only the nonprofit corporation meets one of these criteria. The other three are discretely presented: shown in the government-wide statements apart from the primary government, and left out of the fund statements.

</MultipleChoice>

<MultipleChoice>

Grizzly County's Building Authority is a legally separate organization that the county reports as a blended component unit. The Authority's own financial statements include a general fund, a debt service fund, and a capital projects fund. How should Grizzly County report the Authority's general fund in its governmental fund statements?

- Combined with the county's own general fund
  > Blending reports the Authority's funds as funds of the county, but each keeps its own identity. The Authority's general fund is not merged into the county's.
- As a second general fund, beside the county's
  > The primary government's general fund is the only general fund in its statements, so a blended component unit's general fund takes another fund type.
- [o] As a special revenue fund of the county
  > Because the county's general fund remains its only general fund, a blended component unit's general fund is reported as a special revenue fund.
- In a separate column for component units
  > Separate columns are how discretely presented component units appear in the government-wide statements. Blended component units are reported as funds of the primary government.

A blended component unit is reported as though it were part of the primary government: its funds become funds of the primary government, usually special revenue, debt service, capital projects, or enterprise funds. The primary government's general fund remains the only general fund, so a blended component unit's general fund is reported as a special revenue fund. The Authority's debt service and capital projects funds keep their fund types.

</MultipleChoice>

---

## Discretely Presented Component Units {/* #discretely-presented-component-units */}

A component unit that meets none of the blending criteria is **discretely presented**: reported in the government-wide statements, but separately from the primary government, so readers can tell the two apart. Discretely presented component units do **not** appear in the fund financial statements.

GASB Statement No. 103, effective for fiscal years beginning after June 15, 2025, changed how **major** component units are shown. Under GASB 34, a government could present major component unit information in the government-wide statements, in combining statements, or in condensed form in the notes. GASB 103 removed the notes option:

- Each **major** component unit is presented in its own column in the government-wide statement of net position and statement of activities, unless doing so would reduce the readability of those statements.
- If separate columns would reduce readability, **combining statements** of the major component units are presented after the fund financial statements.

Nonmajor component units are aggregated in a single column. Whether a component unit is major is a judgment about the nature and significance of its relationship to the primary government, not a size test like the 10% and 5% tests for major funds. A component unit is generally major if its services to citizens are essential for readers to see separately, if it has significant transactions with the primary government, or if there is a significant financial benefit or burden relationship.

| Statement | Presentation of Discretely Presented Component Units |
|---|---|
| Government-wide statement of net position | Columns to the right of the primary government total, one for each major component unit (or a total column supported by combining statements) |
| Government-wide statement of activities | Separate rows for component unit expenses and program revenues, and separate columns for their net (expense) revenue and changes in net position |
| Fund financial statements | Not included |

**Example:** A city's **Housing Authority** has a board appointed by the mayor, and the city guarantees its bonds (a financial burden). The Authority serves the public, not the city, and repays its bonds from rents. It is a discretely presented component unit.

:::warning[Common Exam Trap]

Discretely presented component units appear **only** in the government-wide statements. Blended component units appear in **both** the fund statements and the government-wide statements, because they are treated as part of the primary government. A **fiduciary component unit**, such as a legally separate pension plan, is the reverse of a discretely presented one: it is reported only in the fiduciary fund statements, alongside the primary government's own fiduciary funds, and never in the government-wide statements.

:::

| Type | Government-Wide Statements | Fund Statements |
|---|---|---|
| **Primary government** | Included | Included |
| **Blended component unit** | Combined with the primary government | Reported as funds of the primary government |
| **Discretely presented component unit** | Separate columns and rows | Not included |
| **Fiduciary component unit** | Not included | Reported in the fiduciary fund statements |

<MultipleChoice>

Grizzly County has three discretely presented component units: a hospital authority and an airport authority, both of which are major, and a library foundation, which is nonmajor. Grizzly determines that separate columns for its major component units would not reduce the readability of its government-wide statements. Under GASB 103, how should Grizzly present the component units in its government-wide statement of net position?

- [o] A column for each major component unit and one column for the nonmajor unit
  > Each major component unit gets its own column when that does not reduce readability, and nonmajor component units are aggregated in a single column.
- A column for each of the three component units, whether major or not
  > Separate presentation is required only for major component units. Nonmajor component units are combined in one column.
- One column for all three units, with condensed statements of the major units in the notes
  > This was an option under GASB 34. GASB 103 removed the notes option for major component unit information.
- One column for all three units, with combining statements after the fund statements
  > Combining statements are used only when separate columns would reduce the readability of the government-wide statements, and Grizzly has determined that they would not.

Under GASB 103, each major component unit is presented separately in the government-wide statement of net position and statement of activities. If separate columns would make those statements hard to read, combining statements of the major component units follow the fund financial statements instead. Condensed information in the notes is no longer an option. Nonmajor component units are aggregated in one column, and discretely presented component units never appear in the fund financial statements.

</MultipleChoice>

<MultipleChoice>

Grizzly County has several discretely presented component units. One is a small water authority whose assets, liabilities, revenues, and expenses are each less than 3% of the totals for all of the county's component units. The county guarantees all of the authority's bonds, which the authority repays from water charges, and the county has concluded that this financial burden is significant. Separate columns for major component units would not reduce the readability of the county's government-wide statements. Under GASB Statement No. 103, how should the county present the water authority in its government-wide statement of net position?

- In the nonmajor column, because it falls below the 10% and 5% thresholds
  > The 10% and 5% tests decide which funds are major. Whether a component unit is major is a judgment about its relationship to the primary government, not a size test.
- In the primary government's column, because the county guarantees its debt
  > The guarantee makes the authority a component unit, but it is not a blending criterion. The authority repays its own bonds from water charges, so it is presented apart from the primary government.
- In condensed statements in the notes, because it is small
  > GASB 103 removed the option to present major component unit information in the notes, and size does not decide whether a unit is major.
- [o] In its own column, as a major component unit
  > A significant financial benefit or burden relationship generally makes a component unit major, whatever its size, and each major component unit gets its own column when that does not reduce readability.

Whether a component unit is major depends on the nature and significance of its relationship to the primary government. A component unit is generally major if its services to citizens are essential for readers to see separately, if it has significant transactions with the primary government, or if there is a significant financial benefit or burden relationship. The county's guarantee is a significant burden, so the small authority is major and, under GASB 103, gets its own column. The county's nonmajor component units share one column.

</MultipleChoice>

---

## Related Organizations, Joint Ventures, and Jointly Governed Organizations {/* #related-organizations-joint-ventures-and-jointly-governed-organizations */}

Not every organization with ties to the government is a component unit:

| Category | Description | Reporting |
|---|---|---|
| **Related organization** | The primary government appoints a voting majority of the board but is not financially accountable | Note disclosure only |
| **Joint venture** | Jointly controlled by two or more participants, each retaining an ongoing financial interest or responsibility | Equity interest reported as an investment, plus note disclosure |
| **Jointly governed organization** | Jointly controlled, but no participant has an ongoing financial interest or responsibility | Note disclosure only |

Related organizations are a favorite distractor. The primary government appoints the board, so the organization looks like a component unit, but the government can neither impose its will nor faces a financial benefit or burden. It is disclosed, not included.

<MultipleChoice>

Bear City and Grizzly County created the Bear Valley Water Authority, a legally separate organization. Each government appoints three of the authority's six board members, and neither can control the authority's decisions alone. Each government must fund half of any operating deficit, and each is entitled to half of the authority's net resources if it is dissolved. How should Bear City report the authority?

- [o] As a joint venture, reporting its equity interest as an investment
  > The authority is jointly controlled, and each participant keeps an ongoing financial responsibility (funding deficits) and an equity interest (a share of the net resources). Bear City reports its equity interest as an asset and describes the joint venture in the notes.
- As a discretely presented component unit, because the city funds deficits
  > A financial burden makes an organization a component unit only together with the appointment of a voting majority or fiscal dependency. Bear City appoints half of the board, not a majority, and shares control with the county.
- As a jointly governed organization, with note disclosure only
  > A jointly governed organization is jointly controlled, but its participants keep no ongoing financial interest or responsibility. Here each government must fund deficits and shares in the net resources.
- As a related organization, with note disclosure only
  > A related organization is one whose board majority the primary government appoints without being financially accountable for it. Bear City appoints only half of the board.

A joint venture is a legally separate organization that two or more participants jointly control, in which each participant keeps an ongoing financial interest or an ongoing financial responsibility. Each government here appoints half of the board, so neither has a voting majority and the authority is not a component unit of either. Because each must cover half of any deficit and shares half of the net resources, the authority is a joint venture rather than a jointly governed organization. Bear City reports its equity interest in the authority as an investment in its government-wide statements and discloses the joint venture in the notes.

</MultipleChoice>

---

## Development of the Standards {/* #development-of-the-standards */}

| GASB Statement | Key Provision |
|---|---|
| **GASB 14** (1991) | Defined the financial reporting entity and the component unit criteria |
| **GASB 39** (2002) | Added criteria for including legally separate, tax-exempt organizations such as foundations |
| **GASB 61** (2010) | Added the benefit or burden requirement for fiscally dependent organizations, tightened the "same governing body" blending criterion, and added blending when the primary government will repay the component unit's debt |
| **GASB 80** (2016) | Added blending for not-for-profit corporations in which the primary government is the sole corporate member |
| **GASB 97** (2020) | Clarified the criteria for defined contribution pension and OPEB plans and Section 457 deferred compensation plans that have no governing board |
| **GASB 103** (2024) | Requires each major component unit to be presented separately in the government-wide statements, or in combining statements; removed the notes option |

---

## Example: Bear City {/* #example-bear-city */}

Bear City has relationships with four organizations:

| Organization | Board Appointed by City? | Impose Will or Benefit or Burden? | Serves | Debt Repaid From |
|---|---|---|---|---|
| Bear City Transit Authority | Yes (7 of 9 members) | City guarantees the Authority's bonds | The public | Fare revenues |
| Bear City Parking Garage Corp. | Yes (city council members serve as the board) | Yes: the board is the city council, and city payments repay its debt | The city only | City payments |
| Bear City Arts Foundation | Yes (4 of 7 members) | Neither | The public | Its own revenues |
| County Library District | No | Not applicable | The public | Its own tax levy |

| Organization | Component Unit? | Presentation |
|---|---|---|
| Bear City Transit Authority | Yes: the city appoints a majority and bears a financial burden (the guarantee) | **Discretely presented**: it serves the public and repays its own debt |
| Bear City Parking Garage Corp. | Yes: the city appoints the entire board, and because the board is the city council, the city can impose its will | **Blended**: it serves the city exclusively, and its debt is repaid with city resources |
| Bear City Arts Foundation | No: the city appoints a majority but is not financially accountable, and the city cannot access the foundation's resources, so leaving it out is not misleading | **Related organization**: note disclosure only |
| County Library District | No: the city does not appoint the board and the district is fiscally independent | Not part of the reporting entity |

:::tip[Exam Tip]

Work through component unit questions in order: (1) Is the organization legally separate? (2) Is the primary government financially accountable, or would exclusion be misleading? (3) If it is a component unit, does it meet any blending criterion? If not, it is discretely presented.

:::

<MultipleChoice>

The Bear City Parks Foundation is a legally separate, tax-exempt organization. Its board is elected by the foundation's own members; Bear City appoints none of them and is not financially accountable for the foundation. The foundation's resources are used almost entirely to improve Bear City's parks, Bear City can access most of those resources, and they are significant to the city. How should Bear City report the foundation?

- Not at all, because Bear City appoints none of its board
  > Appointment is one route to component unit status, but not the only one. A foundation can be a component unit because leaving it out would be misleading, even when the government appoints none of its board.
- As a related organization, with note disclosure only
  > A related organization is one whose board majority the primary government appoints without being financially accountable for it. Bear City appoints no board members, and the foundation meets the GASB 39 criteria for inclusion.
- As a blended component unit, because it exclusively benefits the city
  > GASB 39 requires a legally separate, tax-exempt organization that meets its criteria to be discretely presented, even though it exists to benefit the primary government.
- [o] As a discretely presented component unit
  > The foundation's resources are almost entirely for the direct benefit of Bear City, the city can access a majority of them, and they are significant to the city. Under GASB 39, such an organization is a discretely presented component unit.

GASB 39 applies the "misleading to exclude" test to legally separate, tax-exempt organizations such as foundations. Such an organization is a discretely presented component unit when all three criteria are met: its resources are entirely or almost entirely for the direct benefit of the primary government, its component units, or its constituents; the primary government or its component units are entitled to, or can otherwise access, a majority of those resources; and those resources are significant to the primary government. The parks foundation meets all three, even though Bear City appoints none of its board. Compare the Bear City Arts Foundation in the table above: the city cannot access its resources, so it is only a related organization.

</MultipleChoice>
