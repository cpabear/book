---
uid: isc-evaluating-soc-2-controls
---

# Evaluating SOC 2® Controls

A SOC 2® report is only as good as the service auditor's judgment about each control in it. For every control the service auditor asks two questions: would the control, working as described, meet the Trust Services criterion it addresses, and did it actually work that way all period? A wrong answer misleads every customer who reads the report. Calling a missing control a "deviation" understates the problem, and treating one late ticket as a failed control overstates it.

The blueprint tests this at the **Analysis** level, in one task written four times: "Detect deficiencies in the suitability of the design and deviations in the operation of controls related to" each of the following "in a SOC 2® engagement using the Trust Services Criteria":

- "an information system's processing integrity"
- "a service organization's availability service commitments and system requirements"
- "a service organization's security service commitments and system requirements"
- "a service organization's confidentiality and privacy service commitments and system requirements"

A related **Application** task asks you to "Prepare results of testing of controls to be included in the SOC 2® report of the test of a control, including when there was an exception identified by the test."

This chapter sets out the framework once: design versus operation, investigating deviations, tolerable rates and sample sizes, and how a test result reaches the report. It then works four cases at one service organization, one for each category above. Each case starts from the evidence and ends with a classification, a conclusion on the criterion, and the effect on the report. A decision table, common traps, and practice questions close the chapter. [Planning and Performing SOC Engagements](./planning-and-performing-soc-engagements.md) introduces the criteria, and [Reporting on SOC Engagements](./reporting-on-soc-engagements.md) gives the report wording.

---

## The Engagement: Polar Inc. {/* #the-engagement-polar-inc */}

**Polar Inc.** sells Polar Ledger, a cloud accounting platform that 1,850 small and midsize businesses use to keep their books, import bank activity, run payroll, and produce financial reports, so it holds confidential business data and personal information about its customers' employees. Its SOC 2® Type 2 report from **Honeycomb & Hollow LLP** for calendar year 2025 covered all five categories. The platform runs in two data centers operated by **Kingfisher Industries**, which Polar Inc. presents under the carve-out method. ([The System Description](./the-system-description.md#case-polar-incs-draft-soc-2-description) follows Polar Inc.'s next examination, for 2026, which covers only security and availability.)

Each case tests one of Polar Inc.'s service commitments or system requirements:

| Case | Category | Commitment or Requirement | Main Criterion |
|---|---|---|---|
| 1 | Processing integrity | Bank transactions appear in customers' ledgers by 6:00 a.m. the day after the bank sends them | PI1.2 |
| 2 | Availability | The platform can be recovered from backup within 4 hours after a failure | A1.3 |
| 3 | Security | A departing user's access is disabled within 24 hours of termination | CC6.2 |
| 4 | Confidentiality and privacy | Customer data is deleted within 90 days after a contract ends, unless it is on legal hold | C1.2 and P4.3 |

What each criterion covers is explained with its category: [processing integrity](../information-systems/enterprise-and-accounting-information-systems.md#processing-integrity-in-a-soc-2-engagement), [availability](../information-systems/availability.md#availability-controls-in-a-soc-2-engagement), [security](../security/security-testing.md#evaluating-security-controls-in-a-soc-2-engagement), and [confidentiality and privacy](../confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md#soc-2-confidentiality-and-privacy-criteria).

---

## Design and Operation {/* #design-and-operation */}

Every control gets the same two questions, in order. The first is about the control as designed and built; the second is about what actually happened during the period.

### Suitability of Design {/* #suitability-of-design */}

Design asks: if the control were performed perfectly, by the right person or system, every time, would that be enough? Precisely, a control is suitably designed if, operating as described, it would provide **reasonable assurance that the service commitments and system requirements are achieved based on the applicable Trust Services Criteria**, assuming that the complementary user entity and subservice organization controls (CUECs and CSOCs) in the description are performed. The service auditor identifies the risks to each commitment, links them to the controls meant to address them, and asks whether those controls would prevent the failure, or detect and correct it, in time. The evidence is inquiry, inspection of policies and settings, and a walkthrough confirming that the control is in place.

A **design deficiency** exists when a control needed to meet a criterion is missing, or when an existing control would not provide that assurance even if it operated exactly as described. If Polar Inc.'s only control over removing access were a monthly review of user lists, no amount of care could remove a departed employee's access within 24 hours: a design deficiency for CC6.2.

<MultipleChoice>

Polar Inc. commits to its customers that critical security patches will be applied within 7 days after a vendor releases them. Its control: on the second Tuesday of each month, the infrastructure team installs every patch released since the prior cycle, and the infrastructure manager signs off. In Polar's SOC 2® Type 2 examination, the service auditor finds that every monthly cycle ran on schedule and was signed off. How should the service auditor classify this matter?

- [o] A design deficiency in the patching control
  > A monthly cycle can leave a critical patch uninstalled for up to a month, so even performed perfectly it could not meet a 7-day commitment. The control is too infrequent for the requirement.
- An operating deviation in the patching control
  > Every cycle ran on schedule with sign-off, so the control operated as designed. The problem is what it was designed to do.
- Neither, since every cycle ran on schedule with sign-off
  > Performing a control faithfully does not make it suitable. The question is whether the control, working as described, would meet the commitment, and a monthly cycle would not.
- A failure of a complementary user entity control
  > Patching Polar's own servers is Polar's responsibility, not something its customers do, so no CUEC is involved.

Ask first whether the control, operating exactly as described, would provide reasonable assurance of meeting the commitment. A patch released the day after a monthly cycle would wait about four weeks to be installed, far beyond 7 days, so the control is not suitably designed. That is a design deficiency even though testing found no deviations. Unless another control closes the gap in time, it affects both the opinion on design and, in this Type 2 report, the opinion on operating effectiveness for the related criterion.

</MultipleChoice>

### Operating Effectiveness {/* #operating-effectiveness */}

Operation asks whether the control actually worked as described, for every instance, throughout the period. The service auditor tests how the control was applied, how consistently, and by whom or by what means, always combining inquiry with inspection, observation, or reperformance. An **operating deviation** (the standards simply say "deviation") is an instance in which a suitably designed control did not operate as designed: it was skipped, performed late or by someone without the required authority, or, for an automated control, turned off or changed. A control with no evidence that it was performed counts as a deviation. If Polar Inc.'s identity system, which disables accounts automatically within 24 hours of a termination, missed 3 accounts during the year, the design is fine and the 3 misses are deviations.

<MultipleChoice>

Polar Inc.'s control requires the security manager to review a weekly report of firewall rule changes and sign it to show the review was done. Testing 5 of the period's 52 weeks, the service auditor finds that the report for one week has no signature and no other record of review. The security manager says she reviewed it but forgot to sign, and the service auditor confirms that no unauthorized rule changes were made that week. How should the service auditor classify that week?

- As neither, since the security manager confirmed the review
  > Inquiry alone is not evidence that a control operated. Without a signature or other record, the service auditor cannot confirm the review happened.
- [o] As an operating deviation, for lack of evidence of review
  > A control with no evidence that it was performed counts as a deviation. The design, a signed weekly review, is suitable; this instance cannot be shown to have operated.
- As a design deficiency, since a signature is easy to forget
  > A review documented by a signature would meet the criterion if done every week. One missing signature is a failure to operate, not a flaw in the design.
- As neither, since no unauthorized changes were made that week
  > Whether harm occurred is not the test. The question is whether the control operated, and nothing shows that it did.

An operating deviation is an instance in which a suitably designed control did not operate as designed, and a control with no evidence that it was performed counts as one. The security manager's statement that she did the review is inquiry, which the service auditor must corroborate with inspection, observation, or reperformance, and here there is nothing to inspect. The service auditor then investigates the cause and evaluates the deviation with the rest of the sample.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s control requires the change manager to approve each production change before it is deployed (CC8.1). The control provides no other approval path. Of 25 changes the service auditor sampled, 23 have the change manager's prior approval. The other 2 were approved before deployment by a senior developer while the change manager was on vacation; the developer had no authority to approve changes. Neither change caused a problem. How should the service auditor classify the 2 changes?

- As neither, since both changes were approved before deployment
  > An approval counts only if it comes from someone the control authorizes. The developer had no such authority, so the control did not operate as designed.
- As neither, since neither change caused a problem
  > Whether harm occurred is not the test. The question is whether the control operated as designed for these changes, and it did not.
- As a design deficiency, since the control has no backup approver
  > Approval by the change manager before every deployment would meet CC8.1 if performed every time. The missing backup explains why these instances failed; it is the cause of the deviations, not a flaw that keeps the control from meeting the criterion.
- [o] As operating deviations, since the approver lacked authority
  > A suitably designed control that is performed by someone without the required authority has not operated as designed. Each change is an operating deviation.

An operating deviation is an instance in which a suitably designed control did not operate as designed: skipped, performed late, or performed by someone without the required authority. Unlike an emergency path that a control itself provides for, approval by someone the control does not authorize is a deviation, whether or not the change caused harm. The cause, an absence with no backup assigned, touched every change made that week, so the service auditor would examine all changes deployed during the vacation and report the deviations with the number of items tested.

</MultipleChoice>

### Type 1 and Type 2 Engagements {/* #type-1-and-type-2-engagements */}

A **Type 1** report covers design and implementation **as of a date**. It has no tests of operation and so no operating deviations, but a design deficiency goes straight to the design opinion. A **Type 2** report covers a **period** and adds operating effectiveness. There, a design deficiency affects both parts of the opinion for its criterion, because a control that could not meet the criterion even when performed perfectly cannot have operated effectively to meet it.

<MultipleChoice>

Panda Industries engages Honeycomb & Hollow LLP for its first SOC 2® examination, a Type 1 report as of June 30, Year 2. One control in Panda's description: the identity system disables a departing employee's accounts within 24 hours after HR records the termination. Which procedure for this control fits the engagement?

- Testing a sample of 25 terminations from January through June
  > Testing a sample across a period gathers evidence of operating effectiveness, which a Type 1 report does not cover.
- Inquiring of the identity manager how the control works
  > Inquiry is a start, but on its own it cannot show that the control is designed as described and actually in place.
- Testing every termination recorded during the year to date
  > Testing every termination since January is a test of operation over a period, even broader than a sample. A Type 1 engagement does not call for it.
- [o] Inspecting the setup and tracing one recent termination
  > A Type 1 report covers design and implementation as of a date. Inspecting the system's configuration and walking one termination through it shows how the control is designed and that it is in place.

A Type 1 report covers whether the description is fairly presented and whether the controls were suitably designed and implemented as of a date. The evidence for design and implementation is inquiry combined with inspection of policies and settings and a walkthrough. A Type 2 report adds operating effectiveness over a period, which is where samples of instances drawn from across the period come in.

</MultipleChoice>

### Telling Them Apart {/* #telling-them-apart */}

:::tip[Exam Tip]

Ask: "If this control worked perfectly every time, would it meet the criterion?" If **no**, it is a **design deficiency**. If **yes**, but it did not always work during the period, it is an **operating deviation**. If it did what it was designed to do every time, it is **neither**, even if the result looks odd at first.

:::

| What You See | Points To |
|---|---|
| No control addresses a risk to the commitment | Design deficiency |
| The control covers only part of the population, such as a new data feed or contractors | Design deficiency |
| The control is too slow or too infrequent for the commitment | Design deficiency |
| The control's rule is too weak, such as a password policy allowing 4-character passwords | Design deficiency |
| The control was skipped, late, or undocumented for some items, or was switched off for a time | Operating deviation |
| The item was handled as the control provides, such as data kept under an approved legal hold, or an emergency change approved through the control's emergency procedure | Neither |

The cause of a finding can move it from one row to another. When several deviations share a cause built into the process, such as contractor terminations that never reach the HR system and so never trigger access removal, the real problem is design: the control would miss every contractor even if it worked perfectly. That is why every deviation is investigated before it is classified.

<MultipleChoice>

Polar Inc.'s description states that the change manager approves each production change before deployment, except that an emergency change may be approved by the on-call engineering lead and must then be ratified by the change manager within 2 business days. Of 25 changes the service auditor sampled, 23 had the change manager's prior approval. The other 2 were emergency changes approved by the on-call lead and ratified by the change manager the next business day. How should the service auditor classify the 2 emergency changes?

- As a design deficiency, since emergency changes skip prior approval
  > The change management criterion (CC8.1) expects a process for changes needed in emergencies, and approval by the on-call lead with prompt ratification is such a process. The control is designed to handle emergencies this way.
- As operating deviations, since the change manager approved them late
  > For an emergency change, the change manager's role is to ratify it within 2 business days, which happened. Judging these changes by the normal path ignores the control as described.
- [o] As neither, since both were handled as the control provides
  > Both changes followed the control's emergency path exactly: approval by the on-call lead and ratification within the 2 business days allowed.
- As operating deviations only if either change caused an incident
  > Whether a deviation exists depends on whether the control operated as designed, not on whether harm followed. These two changes followed the control.

Compare each item with the control as described, including any exceptions the control itself provides for. Polar's control has two paths, and both emergency changes followed the second: approval by the on-call lead and ratification by the change manager within 2 business days. They are not exceptions to report. The service auditor should still corroborate the emergency status and inspect the ratifications rather than rely on management's explanation, and it should watch for heavy use of the emergency path, which could signal a design or operating problem.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s control: when HR records a termination in the HR system, the identity system disables the person's accounts within 24 hours (CC6.2). The service auditor selects 25 of the 230 people whose work for Bear ended during the period, drawn from both HR records and the procurement department's list of contractors. Three accounts were disabled 20 to 40 days late, all belonging to contractors. Contractors are engaged through procurement and are never entered in the HR system, so their departures never reach the identity system. How should the service auditor classify the matter?

- As three operating deviations with an isolated cause
  > The cause is not a one-time slip. Every contractor's departure misses the trigger, so extending the sample would only find more of the same.
- As three operating deviations with a systematic cause
  > The cause is systematic, but it is built into the process: the control would miss every contractor even if it worked perfectly. That makes it a design problem, not a failure to operate.
- As neither, since contractors are not Bear's employees
  > CC6.2 requires access to be removed when it is no longer authorized, whoever holds it. Contractors with system access are part of the population the control must cover.
- [o] As a design deficiency in the access removal control
  > The control is set off only by the HR system, which never contains contractors. It covers only part of the population, so even working perfectly it could not remove contractors' access on time.

The cause of a finding can move it from one classification to another. Three late removals look like deviations, but investigation shows a cause built into the process: contractors never enter the HR system, so the control would miss them every time. A control that covers only part of the population is a design deficiency. The service auditor would identify all contractor departures in the period to measure the effect and evaluate whether CC6.2 was met, considering any other controls that address the risk in time.

</MultipleChoice>

---

## Investigating Deviations {/* #investigating-deviations */}

AT-C section 320 sets out the steps, and the SOC 2® guide applies the same approach. The service auditor investigates the **nature and cause** of every deviation and then decides whether the deviations are within the expected rate and acceptable (the control **operated effectively**), whether **more testing** of the control or of other controls is needed, or whether the control **did not operate effectively**. A deviation caused by fraud by service organization personnel also sends the service auditor back to reassess the risks that the description is misstated and that controls were not suitably designed or did not operate effectively. Four questions guide the investigation.

### Nature and Cause {/* #nature-and-cause */}

What exactly went wrong, and why? A review done two days late differs from one never done. The cause might be human error, an absence with no backup assigned, a system change, or deliberate circumvention. Management's explanation is itself evidence to corroborate: if a manager says a file was kept on purpose, the service auditor inspects the document that authorized it.

<MultipleChoice>

Testing Bear Co.'s control that requires a manager's approval before any account is created in its payroll system (CC6.2), the service auditor finds an administrator account that a system administrator created for himself. The approval ticket attached to the account was created after the account and backdated so that the account would appear approved. Besides evaluating the deviation itself, what should the service auditor do?

- [o] Reassess the risks of a misstated description and failed controls
  > A deviation caused by an intentional act of service organization personnel calls for reassessing the risks that the description is misstated and that controls were not suitably designed or did not operate effectively.
- Accept management's conclusion that the backdating was a one-time lapse
  > Management's explanation is evidence to corroborate, not a conclusion to accept. Deliberate concealment makes unverified explanations even less reliable.
- Extend the sample by 15 accounts and evaluate all 40 together
  > Extending the sample suits a deviation with an isolated, innocent cause. An intentional act raises wider questions about the description and other controls.
- Withdraw from the engagement, since fraud has been discovered
  > Fraud by personnel does not by itself require withdrawal. The service auditor first reassesses the risks and considers the effect on the engagement.

The service auditor investigates the nature and cause of every deviation. When the cause is an intentional act by service organization personnel, such as backdating an approval to hide unauthorized access, the service auditor reassesses the risks that the description is not fairly presented and that controls were not suitably designed or did not operate effectively. Someone willing to falsify one record may have circumvented other controls too, so the evidence planned for the rest of the engagement may need to change.

</MultipleChoice>

### Isolated or Systematic {/* #isolated-or-systematic */}

An **isolated** deviation has a one-time cause, such as a ticket closed by mistake; extending the sample and finding nothing more helps confirm it. A **systematic** deviation has a cause that affects every item it touches, such as a broken interface. More sampling adds little, so the service auditor identifies every affected item instead. Deviations that cluster in one month, location, or employee point to a systematic cause.

<MultipleChoice>

Bear Co.'s control requires a manager's approval before a user account is created in its payroll system (CC6.2). The service auditor tests 25 of the 240 accounts created during the period and finds 3 created without approval. All 3 were created by the same administrator during the two weeks he covered the help desk, when, he explains, he did not know approval was required. What should the service auditor do next?

- Select 15 more accounts at random and evaluate all 40 together
  > Extending a random sample suits a deviation with a one-time cause. This cause touched every account the administrator created in those two weeks, so more random items add little.
- [o] Examine every account created during those two weeks of coverage
  > A cause that affects every item it touches is systematic within its window. Examining all accounts created in the two weeks shows the full extent of the failure.
- Obtain management's written statement that no other accounts lack approval
  > A representation is no substitute for evidence the service auditor can obtain directly by examining the affected accounts.
- Conclude the control was effective, since he no longer covers the help desk
  > Fixing the cause going forward does not change what happened during the period, and 3 deviations in 25 are far more than a sample of that size can support.

Every deviation is investigated for its nature and cause before the service auditor reaches a conclusion. An isolated deviation has a one-time cause, and extending the sample can help confirm it. A systematic deviation has a cause that affects every item it touches, here every account the covering administrator created without knowing the rule. The efficient and persuasive response is to identify the whole affected population, all accounts created during the two weeks, and examine each one. The service auditor then reports the deviations with the number of items tested and evaluates whether CC6.2 was met, considering any other controls that address the risk in time.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s help desk must confirm a caller's identity with a one-time code sent to the employee's registered phone before resetting a password, and record the confirmation in the ticket (CC6.1). Resets happen many times a day. In a sample of 25 tickets, the service auditor finds one with no confirmation recorded. Inquiry, corroborated by the building's evacuation log, shows that a fire drill interrupted the technician partway through the call, and his other tickets in the sample are complete. Before testing, the service auditor set a tolerable deviation rate of 10%. What should the service auditor do next?

- Conclude the control operated effectively, since 1 in 25 is only 4%
  > The sample rate is not the test. One deviation in 25 leaves open a population rate as high as about 14.7% at 90% confidence, above the 10% tolerable rate.
- Conclude the control did not operate effectively
  > The conclusion is premature. A single deviation with an isolated cause can be evaluated further by extending the sample.
- [o] Test 15 more tickets and evaluate all 40 together
  > For one deviation with an isolated cause, the service auditor may extend the sample to 40. If no more deviations turn up, 1 in 40 supports the control.
- Examine every ticket the technician handled during the period
  > Examining a whole group of items suits a systematic cause tied to that technician. The cause here was a one-time interruption, not the technician's practice.

Samples are planned on the expectation of no deviations, so one deviation in 25 is more than the sample can support on its own: the population rate could be as high as about 14.7% at 90% confidence. Because the cause is isolated, the service auditor can test 15 more items. If none deviates, 1 in 40 limits the population rate to about 9.4%, within the 10% tolerable rate, and the control is supported. Either way, the deviation is reported in the results with the number of items tested.

</MultipleChoice>

### Other Controls That Address the Criterion {/* #other-controls-that-address-the-criterion */}

A **redundant** control independently addresses the same risk; a **compensating** control makes up for a weakness in another. Either counts only if it is in the description, was tested and operated effectively, and addresses the risk **in time to meet the commitment**. A quarterly access review does not make up for a failure to remove access within 24 hours.

<MultipleChoice>

Bear Co. commits to disabling a departing employee's access within 24 hours of termination (CC6.2). The service auditor finds that 4 of 25 sampled departures were disabled 3 to 6 days late, more than its methodology tolerates. Management points out that signing in to any Bear system also requires a hardware token, which HR collects from every departing employee on the last day, and HR's checkout records show every token was collected on time. The token collection does not appear in Bear's description of its system. Which of the following keeps the service auditor from relying on the token collection to conclude that CC6.2 was met?

- [o] It is not included in Bear's description of its system
  > A redundant or compensating control counts only if it is in the description, was tested and operated effectively, and addresses the risk in time. The token collection is missing from the description, so the opinion cannot rest on it.
- It is performed by HR rather than by the identity team
  > Who performs a control does not matter, as long as it is in the description, tested, and timely. Many access controls rely on HR's part of the process.
- It is a physical control rather than a logical one
  > CC6 covers both logical and physical access, and a physical control can address a logical access risk. Taking back the token removes a credential needed to sign in.
- It occurs on the employee's last day, not within 24 hours
  > Collecting the token on the last day is sooner than the 24-hour commitment requires, so the timing is not the problem.

Another control can carry a criterion only if it is in the description, was tested and operated effectively, and addresses the same risk in time to meet the commitment. The token collection might meet the last two conditions, but the service auditor's opinion covers the controls stated in the description, so a control left out of it cannot support the conclusion. If the collection was in place throughout the period, management could add it to the description, and the service auditor would then test it. The 4 late removals are reported in the results either way.

</MultipleChoice>

<MultipleChoice>

Bear Co. commits to disabling a departing user's access within 24 hours of termination (CC6.2). Its automated removal control was late for 4 of 25 sampled departures, more than the service auditor's methodology tolerates. Management points to a second control in Bear's description: each evening, the identity team compares the terminations HR recorded that day with the list of active accounts and disables any it finds. The service auditor tested that comparison and found no evidence that it was performed on 3 of 25 days sampled, also more than the methodology tolerates. Can the evening comparison support a conclusion that CC6.2 was met?

- Yes, since it is in the description and runs every day
  > Being in the description is only one of the conditions. The comparison must also have been tested and operated effectively, and the test found too many days without it.
- No, since a manual control cannot back up an automated one
  > Nothing limits redundant controls by type. A manual control can carry a criterion if it is in the description, was tested and operated effectively, and addresses the risk in time.
- No, since an evening check is too late for the commitment
  > A comparison each evening of that day's terminations would disable access the same day, within 24 hours, so timing is not the problem.
- [o] No, since it did not operate effectively
  > Another control can carry the criterion only if it operated effectively. Three missed days in 25 are more than the methodology tolerates, so the comparison cannot fill the gap.

A redundant or compensating control counts only if it is in the description, was tested and operated effectively, and addresses the same risk in time to meet the commitment. Bear's evening comparison is described and would act within 24 hours, but it failed the middle condition. With neither control operating effectively and nothing else in place, CC6.2 is not met, and the deviations in both controls are reported in the results.

</MultipleChoice>

### Is the Criterion Still Met? {/* #is-the-criterion-still-met */}

The conclusion that drives the opinion is reached for the criterion as a whole, considering every control that addresses it. The service auditor weighs the deviation rate against the tolerable rate along with qualitative factors: whether privileged access or sensitive data was involved, how long the failure lasted, whether it was intentional, and whether a commitment actually failed. Whether harm occurred is not the test.

<MultipleChoice>

Bear Co.'s security team is supposed to review a report of failed sign-in attempts each day (CC7.2). The service auditor tested 40 days and found 3 with no evidence of review, more deviations than its methodology tolerates. Which additional finding would most likely support a conclusion that CC7.2 was still met?

- No security breach occurred on any of the 3 days missed
  > Whether harm occurred is not the test. The criterion asks whether controls provided reasonable assurance, and on those days nothing was watching.
- A quarterly review of user access rights found no inappropriate accounts
  > An access review addresses who has access, not attacks in progress, and once a quarter is far too late to catch failed sign-in attempts as they happen.
- Management has since named a backup reviewer for absences
  > A fix made after the deviations does not change what happened during the period. It belongs in management's response, not in the evaluation of the criterion.
- [o] A described SIEM alert on failed sign-ins tested effective all year
  > A redundant control counts when it is in the description, was tested and operated effectively, and addresses the same risk in time. An automated alert on repeated failed sign-ins does all of that.

A control that did not operate effectively does not decide the opinion by itself. The conclusion is reached for the criterion as a whole, considering every control that addresses it. Another control can carry the criterion only if it is in the description, was tested and operated effectively, and addresses the same risk in time to meet the commitment. An automated SIEM alert on repeated failed sign-ins meets all three conditions. The 3 deviations in the daily review are still reported in the results, with the 40 days tested.

</MultipleChoice>

<MultipleChoice>

Bear Co. commits to disabling a departing user's access within 24 hours of termination (CC6.2). After extending its sample, the service auditor finds 1 late removal in 40 departures, within the rate its methodology tolerates. The account was disabled 5 days after the user left. In deciding whether CC6.2 was met, which additional finding would weigh most toward a conclusion that it was not met?

- [o] The account removed late had privileged access to production
  > The conclusion weighs qualitative factors along with the deviation rate, and privileged access is one of them. An administrator account left active for 5 days is a far greater risk than an ordinary one.
- Bear has since automated the removal of departing users' access
  > A fix made after the deviation does not change what happened during the period. It belongs in management's response, not in the evaluation of the criterion.
- The departed user never signed in after leaving Bear
  > Whether harm occurred is not the test. Nothing happening on the account is good fortune, and it does not weigh toward either conclusion.
- The deviation will be described in the results of tests
  > Every deviation is reported, whether or not the criterion is met, so reporting it says nothing about the conclusion.

Whether a criterion is met is decided for the criterion as a whole, weighing the deviation rate against the tolerable rate along with qualitative factors: whether privileged access or sensitive data was involved, how long the failure lasted, whether it was intentional, and whether a commitment actually failed. One late removal in 40 is within the tolerable rate, but a privileged account left active for 5 days could lead the service auditor to conclude that CC6.2 was not met. Remediation, the absence of harm, and the reporting of the deviation do not enter the evaluation.

</MultipleChoice>

---

## Tolerable Deviations and Sample Sizes {/* #tolerable-deviations-and-sample-sizes */}

The **tolerable rate of deviation** is the highest rate at which a control can fail and still be considered effective. The service auditor sets it, and the rate it expects (usually none), before testing; with how often the control operates, those choices set the sample size. A lower tolerable rate, a higher expected rate, or a more frequent control means a larger sample. Firms set sizes in their own methodologies. Honeycomb & Hollow's is typical:

| How Often the Control Operates | Items Tested |
|---|---:|
| Annually | 1 |
| Quarterly | 2 |
| Monthly | 2 |
| Weekly | 5 |
| Daily, or many times a day | 25 |

Samples are planned on the expectation of no deviations. If a sample of 25 finds one deviation with an isolated cause, the service auditor may test 15 more items and evaluate all 40 together; the control is supported only if nothing else turns up. Samples of 1 or 2 cannot absorb a deviation, so one missed instance of an annual, quarterly, or monthly control means the control did not operate effectively. An automated control usually needs one instance tested, provided the general IT controls over changes to it operated effectively all period. Clean results from last year's examination do not shrink this year's sample: evidence from prior engagements does not reduce the testing of operating effectiveness, even when combined with evidence from the current period.

In plain terms, these sizes are built around tolerating about 1 failure in 10. If a control really failed 10% of the time, a random sample of 25 would come back clean only about 7% of the time. At 90% confidence, a clean sample of 25 shows that the population deviation rate is no more than 8.8%, and 1 deviation in 40 shows no more than 9.4%. Two deviations in 40 leave open a rate as high as 12.8%, more than the samples are built to tolerate. [Sampling for Tests of Controls](../../aud/audit-sampling/sampling-for-tests-of-controls.md#tolerable-deviation-rate) in AUD explains tolerable rates and the [upper deviation rate](../../aud/audit-sampling/sampling-for-tests-of-controls.md#step-2-determine-the-upper-deviation-rate). The exam tests the logic, not any firm's table.

<MultipleChoice>

Honeycomb & Hollow LLP is planning its test of Polar Inc.'s daily review of security alerts in a SOC 2® Type 2 examination. Which of the following would allow the service auditor to select a smaller sample?

- Expecting some deviations rather than none
  > The more deviations the service auditor expects, the more items it must test to show that the rate stays below the tolerable rate. A higher expected rate calls for a larger sample.
- [o] Accepting a higher tolerable rate of deviation
  > A higher tolerable rate means the control can fail more often and still be considered effective, so fewer items are needed to support that conclusion.
- Clean results for this control in last year's examination
  > Evidence from prior engagements does not reduce the testing of operating effectiveness in the current period, even when combined with current evidence.
- Learning the review runs several times a day, not once
  > A control that operates more often has a larger population, which calls for at least as many items, not fewer.

Three planning choices drive the sample size for a test of controls: the tolerable rate of deviation, the expected rate of deviation, and how often the control operates. A higher tolerable rate reduces the sample; a higher expected rate increases it, and a more frequent control calls for at least as many items. The service auditor sets the tolerable and expected rates before testing, usually expecting no deviations. Prior years' results do not enter the calculation, because each Type 2 examination must obtain its own evidence that controls operated throughout the current period.

</MultipleChoice>

<MultipleChoice>

Honeycomb & Hollow LLP tests Polar Inc.'s daily review of the backup job report. Its methodology, whose sample sizes are built around tolerating about 1 failure in 10, calls for 25 of the period's 365 days, and the sample comes back with no deviations. The same review had no exceptions in last year's examination. Why does the clean sample support a conclusion that the review operated effectively?

- It proves the review was performed on every day of the period
  > A sample gives reasonable assurance, not proof. The other 340 days were not inspected, and a few of them could have been missed.
- It covers a large share of the period's 365 days
  > Twenty-five days is under 7% of the period. The sample size comes from the tolerable rate, not from the share of the population tested.
- [o] A 10% failure rate would rarely produce 25 clean days
  > If the review failed 1 day in 10, a random sample of 25 would come back clean only about 7% of the time. A clean result makes a rate that high unlikely.
- Combined with last year's results, it covers two full periods
  > Evidence from prior engagements does not reduce or add to the testing of operating effectiveness in the current period.

If the review truly failed 10% of the time, the chance that 25 randomly chosen days would all be clean is $0.9^{25}$, about 7%. So a clean sample is strong evidence that the failure rate is lower: at 90% confidence, a clean sample of 25 shows a population deviation rate of no more than 8.8%, within the roughly 10% the sample sizes are built to tolerate. The size of the sample, not its share of the population, gives this assurance, and last year's results play no part.

</MultipleChoice>

### Testing Automated Controls {/* #testing-automated-controls */}

An automated control, such as a setting that rejects short passwords or a job that disables accounts when HR records a termination, does the same thing every time until someone changes it. So instead of drawing a sample, the service auditor tests it once for each condition it is meant to handle (a password one character too short is rejected; a recorded termination leads to a disabled account), often called a test of one. That single test speaks for the whole period only if the general IT controls around the automated control operated effectively all period: changes to its settings or code were authorized, tested, and approved (CC8.1), and only authorized people could make them (the logical access criteria in CC6).

When those general controls did not operate effectively, a test of one shows only that the control worked on the day it was tested. The service auditor then needs direct evidence about the rest of the period, such as the system's record of changes to the setting, or tests of the control at points spread across the period. Deviations in the general controls are reported under those controls and their criteria, not as deviations in the automated control.

<MultipleChoice>

Polar Inc.'s identity platform is configured to reject any password shorter than 14 characters (CC6.1). The service auditor inspects the setting and observes the platform reject a 13-character password. Separately, its tests of change management (CC8.1) find that administrators can change identity platform settings without approval, and 3 of 25 sampled changes to the platform had none. What should the service auditor do about the password control?

- Conclude that it operated effectively, based on the single test
  > One test shows only that the setting worked on the day tested. Because changes to the platform were not reliably controlled, it cannot speak for the rest of the period.
- Report three deviations in the password control
  > The three unapproved changes are deviations in the change management control and are reported there. Nothing yet shows that the password setting itself failed.
- [o] Check whether the setting changed during the period
  > With the change controls not operating effectively, the single test no longer covers the period. Direct evidence is needed, such as the platform's log of changes to the setting or tests at points across the period.
- Classify the password control as a design deficiency
  > A setting that rejects short passwords is suitably designed for the criterion. The open question is whether it stayed in place all period, which is a matter of operation.

An automated control can usually be tested once, because it does the same thing every time until someone changes it. That reasoning holds only if the general IT controls over changes to it operated effectively all period. When they did not, the service auditor obtains direct evidence that the control stayed as designed throughout the period, or tests it at several points. The change management deviations are reported under the change management control and evaluated against CC8.1.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s identity platform automatically disables a user's accounts when HR records a termination (CC6.2). The service auditor's tests found that the change management controls (CC8.1) and the logical access controls over the platform's configuration (CC6) operated effectively all period. HR recorded 210 terminations during the period. What is the least testing of the automated control's operation that would ordinarily support a conclusion that it operated effectively throughout the period?

- Inquiry of the identity manager about how the control works
  > Inquiry alone never supports a conclusion on operating effectiveness. It must be combined with inspection, observation, or reperformance.
- [o] Tracing one recorded termination to its disabled accounts
  > An automated control does the same thing every time until someone changes it. With the general IT controls over changes and access effective all period, a test of one speaks for the whole period.
- A random sample of 25 terminations drawn across the period
  > A sample of 25 is the size for a manual control performed many times a day. An automated control does not vary from item to item, so sampling adds little.
- Examination of all 210 terminations recorded in the period
  > Testing every termination would support the conclusion, but it is far more than needed. The test of one, backed by effective general IT controls, already does.

An automated control is tested once for each condition it is meant to handle, often called a test of one: here, that a recorded termination leads to disabled accounts. That single test covers the whole period only because the general IT controls around the control operated effectively all period: changes to its settings or code were authorized, tested, and approved (CC8.1), and only authorized people could make them (CC6). Had those controls failed, the service auditor would need direct evidence about the rest of the period.

</MultipleChoice>

---

## From Test Result to Report {/* #from-test-result-to-report */}

A Type 2 SOC 2® report usually presents the service auditor's tests of controls and results in its fourth section, next to the criteria and controls. [Reporting on SOC Engagements](./reporting-on-soc-engagements.md#preparing-test-results-for-a-soc-2-report) shows the layout.

### Writing the Test Result {/* #writing-the-test-result */}

Each entry gives the criterion, the control as stated in the description, the test performed, and the results. The test description says what the service auditor did (inquiry, inspection, observation, or reperformance) and whether it covered all items or a selection, with the number tested. With no deviations, the result reads "No exceptions noted." With deviations, the result must state (AT-C 320 sets this out, and the SOC 2® guide applies it):

- The **extent of testing** that found them, including the **number of items tested**.
- The **number and nature** of the deviations.
- Every deviation, **even if the criterion was still met**. Materiality decides the opinion, not whether a deviation is disclosed, because a deviation that does not change the opinion may still matter to a particular user.

It also helps users to give the **cause**, where the service auditor has identified it. Write facts, in the service auditor's voice. "Minor exception noted" minimizes the deviation and gives no count, "isolated and not significant" puts a conclusion where only facts belong, and "management has since corrected the issue" is management's claim, which does not change what happened during the period. Case 2 shows a result written properly.

<MultipleChoice>

Polar Inc.'s control requires a second engineer to approve each production change before deployment (CC8.1). The service auditor inspected approvals for 25 of the 1,140 changes made during the period and found 2 deployed without a second engineer's approval. It concluded that CC8.1 was still met because another tested control addressed the risk. Which results entry should appear in the report?

- [o] "Exception noted. For 2 of the 25 changes sampled, no approval was recorded before deployment."
  > This gives the number of items tested and the number and nature of the deviations, in factual terms. It is reported even though CC8.1 was met.
- "No exceptions noted. The 2 unapproved changes did not affect the achievement of CC8.1."
  > Every deviation is reported, even when the criterion is still met. The opinion, not the results, reflects the conclusion that CC8.1 was met.
- "Minor exception noted. The 2 unapproved changes were isolated and not significant."
  > "Minor" plays down the deviations, "isolated and not significant" states conclusions rather than facts, and the entry omits the number of items tested.
- "Exception noted. Management has since configured the pipeline to require approval for every change."
  > A fix is management's statement about events after the deviations. It belongs in management's response in the other information section, not in the service auditor's results.

When a test finds deviations, the results state the extent of testing, including the number of items tested, and the number and nature of the deviations, even if the service auditor concludes that the criterion was met. The entry is factual and in the service auditor's voice; adding the cause, where the service auditor has identified it, helps users. Conclusions about significance belong in the opinion, and management's fixes belong in its own response.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s database administrator reviews and signs a daily report of changes to database permissions (CC6.3). The service auditor inspected the signed report for a random selection of 25 of the 365 days in the period and found no deviations. Which test description should appear next to the control in Polar's SOC 2® report?

- "Tested the daily review and determined that it operated effectively."
  > A test description says what the service auditor did, not what it concluded. The conclusion belongs in the opinion, and the entry omits the number of days tested.
- [o] "Inspected the signed report for a sample of 25 of the 365 days."
  > It names the procedure (inspection), shows that it covered a selection rather than all items, and gives the number tested.
- "Inquired of the database administrator about the daily review."
  > Inquiry alone cannot support operating effectiveness, and this leaves out the inspection the service auditor actually performed.
- "Inspected the signed reports and noted that each was reviewed."
  > It names the procedure but not whether it covered all items or a selection, or how many were tested.

Each entry gives the criterion, the control as stated in the description, the test performed, and the results. The test description says what the service auditor did (inquiry, inspection, observation, or reperformance) and whether the test covered all items or a selection, with the number tested. Here the service auditor inspected 25 of 365 days, and with no deviations the results column reads "No exceptions noted." Whether the control operated effectively is a conclusion for the opinion.

</MultipleChoice>

### Management's Response {/* #managements-response */}

Management's explanations and fixes are its own statements, so they do not go in the results. If included in the report, they go in a separate section of other information provided by the service organization, usually the fifth. The service auditor reads it for material inconsistencies with the description and results, and asks management to correct any, but does not cover it in the opinion.

<MultipleChoice>

Polar Inc.'s SOC 2® Type 2 report will include a section of other information containing management's responses to exceptions. The service auditor's results report that the quarterly restore test was not performed in 2 of the 4 quarters. Management's draft response reads: "Restore tests were performed every quarter, as our policy requires." What should the service auditor do?

- Revise its results so that they agree with management's response
  > The results report what the service auditor found. Management's statement, which the evidence contradicts, is no reason to change them.
- [o] Ask management to correct the inconsistency
  > The service auditor reads the other information for material inconsistencies with the description and results. A response that contradicts a reported exception is one, and management should correct it.
- Extend its opinion to cover management's response
  > The opinion does not cover other information. Extending it would put the service auditor's assurance on management's own statements.
- Nothing, since the opinion does not cover other information
  > The opinion does not cover the section, but the service auditor still reads it and acts on material inconsistencies so that the report does not mislead users.

Management's responses are its own statements, so they go in a separate section of other information, not in the service auditor's results, and the opinion does not cover them. The service auditor still reads that section for material inconsistencies with the description and the results. A response saying every test was performed, when the results report two quarters without one, is a material inconsistency, and the service auditor asks management to correct it.

</MultipleChoice>

### When the Opinion Is Modified {/* #when-the-opinion-is-modified */}

Many unmodified Type 2 reports list exceptions. The opinion is modified only when, considering all the controls that address it, a **criterion is not met**:

- A **design deficiency** modifies the opinion on suitability of design and, in a Type 2 report, on operating effectiveness too.
- **Operating deviations** that leave a criterion unmet modify only the opinion on operating effectiveness.
- The opinion is **qualified** when the problem is confined to one or a few criteria, and **adverse** when it is pervasive.

A paragraph before the opinion explains the modification, and the opinion reads "except for" that matter. Separately, if a deficiency or deviation caused a **system incident**, a significant failure to achieve a commitment or requirement, description criterion DC4 requires the description to disclose it; if it does not, the opinion on the description is modified too. [Reporting on SOC Engagements](./reporting-on-soc-engagements.md#types-of-opinions-and-report-modifications) covers opinion types and wording.

<MultipleChoice>

Bear Co. commits to encrypting all client data in transit. In Bear Co.'s SOC 2® Type 2 examination, the service auditor finds that its file transfer service, configured exactly as the description states, accepts unencrypted connections from clients that request them. No other control addresses the risk, so criterion CC6.7 is not met. The problem is confined to that criterion. Which opinions should the service auditor modify?

- The opinion on suitability of design only
  > That would be the effect in a Type 1 report, which has no opinion on operating effectiveness. In a Type 2 report, a control that could not meet the criterion even when performed perfectly cannot have operated effectively to meet it.
- The opinion on operating effectiveness only
  > Operating deviations in a suitably designed control affect only the opinion on operating effectiveness. Here the service works exactly as configured; the design is the problem.
- [o] The opinions on suitability of design and operating effectiveness
  > A design deficiency that leaves a criterion unmet modifies the opinion on design and, in a Type 2 report, the opinion on operating effectiveness too, each qualified for CC6.7.
- The opinions on the description, design, and operating effectiveness
  > The description states the configuration accurately, so it is presented in accordance with the description criteria. Only the controls fall short.

A design deficiency means the control would not meet the criterion even if it operated exactly as described. In a Type 2 report it therefore modifies both the opinion on suitability of design and the opinion on operating effectiveness for the affected criterion. Because the problem is confined to CC6.7, both are qualified rather than adverse, with a paragraph before the opinion explaining the matter. The opinion on the description is unaffected, because the description presents the system as it actually is.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s VPN is configured, as its description states, to require multi-factor authentication, and an alert reporting any change to that setting is reviewed daily (CC6.1). In Bear Co.'s SOC 2® Type 2 examination, the service auditor finds that an upgrade switched multi-factor authentication off for five weeks and that the alerts went unreviewed during that time. Sign-in logs show no unauthorized access during the five weeks. No other control addresses the risk, so CC6.1 is not met, and the problem is confined to that criterion. Which opinion should the service auditor modify?

- [o] The opinion on operating effectiveness only
  > The VPN setting and the daily alert review would meet CC6.1 if they operated as designed. They did not for five weeks, so only the opinion on operating effectiveness is qualified.
- The opinion on suitability of design only
  > The design is suitable: required multi-factor authentication plus a daily review of changes to the setting. The failure was in operation.
- The opinions on suitability of design and operating effectiveness
  > Both opinions are modified when the design is deficient. Here the controls were suitably designed and failed to operate, which affects only operating effectiveness.
- No opinion, since no unauthorized access occurred
  > Whether harm occurred is not the test. For five weeks, no control provided reasonable assurance, so CC6.1 was not met.

Operating deviations that leave a criterion unmet modify only the opinion on operating effectiveness; a design deficiency modifies the opinion on design and, in a Type 2 report, the opinion on operating effectiveness too. Because the problem is confined to CC6.1, the opinion is qualified rather than adverse, with a paragraph before the opinion explaining the matter. The results also report the deviations in both controls.

</MultipleChoice>

---

## Case 1: Processing Integrity {/* #case-1-processing-integrity */}

The bank feed import control addresses PI1.2, which covers the completeness and accuracy of system inputs.

| Evidence | What Honeycomb & Hollow Found |
|---|---|
| **Control as described** | Each night, the import job loads the files received from Polar Inc.'s 40 partner banks and compares each file's record count and dollar total with the control totals in its trailer record. A file that does not agree is rejected to an exceptions queue, and an analyst resolves it within one business day. |
| **Test performed** | Inspected the job's configuration and change history (no changes during the period) and reperformed the comparison for one rejected file; for the analyst's step, inspected the queue tickets for a sample of rejected files. |
| **Population and sample** | One configuration; 120 rejected files, of which 25 were selected at random. |
| **Exceptions** | None. |
| **Inquiry follow-up** | Polar Inc.'s incident log shows that one bank's file never arrived on February 18, 2025 (an outage at the bank), and another's never arrived on July 8, 2025 (the bank changed its transfer address). Both times the import job ran without error, and customers' ledgers were missing a day of transactions until customers complained 4 and 6 days later; 455 customers were affected. Inquiry of the data operations manager confirmed that nothing checks whether every expected file arrives. Management pointed to a CUEC: customers reconcile their ledgers to their bank statements monthly. Polar Inc. added a missing-file alert on October 1, 2025. |

**Classification: design deficiency.** If the import check worked perfectly every night, a file that never arrived would still go unnoticed, because the check runs only on files that do arrive. A control needed for complete inputs is missing. Nothing designed failed to operate: the sample of 25 came back clean, as it should have. Nor does the CUEC rescue the design, because a monthly reconciliation by the customer cannot achieve a commitment that transactions appear the next morning.

**Is the criterion met? No.** For the first 273 days of the period, through September 30, Polar Inc. had no control over missing files, and the gap caused two actual failures of its commitment. The new alert covered only the last three months.

**Report effect.** The import control's result reads "No exceptions noted," since the control did what it was designed to do. The two missing-file incidents are system incidents that DC4 requires the description to disclose, and the new alert is a change the description must also cover. The opinion is qualified, with a paragraph explaining that Polar Inc. had no control to detect bank files that were not received, so controls were not suitably designed to provide reasonable assurance that its commitments were achieved based on PI1.2. In this Type 2 report the "except for" reaches operating effectiveness too. The problem is confined to one criterion, so the opinion is not adverse.

<MultipleChoice>

Bear Co.'s SOC 2® Type 2 examination covers security and processing integrity. Bear's payroll import checks each file's record count and dollar total but has nothing to detect a file received twice. During the period, a duplicate file caused 300 employees of Bear's clients to be paid twice. No other control addresses duplicate files, so PI1.2 is not met, and the problem is confined to that criterion. Bear's description does not mention the duplicate payments. How should the service auditor's opinions on the description and on operating effectiveness be affected, respectively?

- Unmodified; unmodified
  > Testing found no deviations, but clean results cannot reveal a control that does not exist. And the description leaves out a system incident it must disclose.
- Unmodified; qualified
  > Operating effectiveness is qualified because of the design deficiency, but the description is also misstated: DC4 requires it to disclose the duplicate payments.
- Qualified; unmodified
  > The description is qualified for the missing incident, but in a Type 2 report a design deficiency also reaches operating effectiveness, because a control that could not meet the criterion cannot have operated effectively to meet it.
- [o] Qualified; qualified
  > The description omits a system incident that DC4 requires it to disclose, and the missing duplicate check is a design deficiency, which in a Type 2 report qualifies operating effectiveness as well as design.

The missing duplicate check is a design deficiency: no control, however well performed, would have caught the second file. In a Type 2 report it modifies the opinions on design and on operating effectiveness for PI1.2. The duplicate payments are a system incident, a significant failure to achieve a commitment caused by a control that was not suitably designed, so description criterion DC4 requires the description to disclose its nature, timing, extent, and disposition. Because the description omits it, the opinion on the description is qualified too.

</MultipleChoice>

<MultipleChoice>

Panda Industries runs a cloud inventory platform and commits to customers that orders received through its electronic data feed are posted to their inventory records by 7:00 a.m. the next day (PI1.2). Nothing at Panda detects a feed file that never arrives. Management points to a complementary user entity control in its description: each quarter, customers reconcile their inventory records to their own order records. Why does this CUEC not make Panda's controls suitably designed for the commitment?

- CUECs cannot be considered in evaluating the design of controls
  > Design is evaluated assuming the CUECs in the description are performed, so a CUEC can be part of a suitable design.
- The service auditor did not test whether customers performed it
  > The service auditor never tests CUECs. They are outside the examination, and the opinion is conditioned on user entities performing them.
- The reconciliation addresses accuracy, not completeness
  > A reconciliation to customers' own order records would reveal orders missing from the platform, so it does address completeness. Its problem is timing.
- [o] A quarterly check cannot meet a next-morning commitment
  > Even performed perfectly, a reconciliation each quarter would find a missing file weeks or months after the 7:00 a.m. deadline had passed.

A control is suitably designed if, operating as described and assuming the CUECs and CSOCs are performed, it would provide reasonable assurance that the commitment is achieved. A CUEC can therefore help, but only if it acts in time. A quarterly reconciliation by customers cannot get orders posted by the next morning, so the missing control over files that never arrive is a design deficiency at Panda. Panda needs its own control, such as an alert when an expected file has not been received.

</MultipleChoice>

---

## Case 2: Availability {/* #case-2-availability */}

Two of Polar Inc.'s controls address A1.3, which requires the entity to test its recovery plan procedures: a quarterly restore test and an annual disaster recovery exercise.

| Evidence | What Honeycomb & Hollow Found |
|---|---|
| **Controls as described** | Quarterly: a production database is restored from backup and verified, with the director's sign-off (full wording in the report entry below). Annually: the platform is failed over to the second data center and all production databases are restored from backup against the 4-hour objective. |
| **Test performed** | Inspected each selected quarter's test record and sign-off, and the annual exercise report and restore logs. |
| **Population and sample** | Quarterly test: 4 quarters, of which 2 were selected under the methodology (January to March and April to June 2025). Annual exercise: the one performed, on May 17, 2025. |
| **Exceptions** | No restore test for April to June 2025. The other two quarters, then inspected, were done: 1 deviation in 4. The annual exercise had none: all 6 production databases were restored and verified in 3 hours 10 minutes, 50 minutes inside the objective. |
| **Inquiry follow-up** | The director of infrastructure explained that while backups were being moved to a new backup tool, the team treated the May 17 exercise as that quarter's test but never recorded it as one. |

**Classification: operating deviation.** Quarterly restore testing is suitably designed for A1.3; it was not performed one quarter. For a quarterly control, one miss is more than the methodology tolerates, so the control did not operate effectively throughout the period. The cause is isolated: a one-time migration, with the other quarters on schedule.

**Is the criterion met? Yes.** In the very quarter the restore test was skipped, the annual exercise restored all six production databases from the new tool's backups, a broader test than the quarterly one. It is in the description, was tested separately, and operated effectively, so recovery was tested in every quarter.

**Report effect.** The opinion is unmodified, and the exception is reported anyway:

| Report Column | Entry |
|---|---|
| **Criterion** | A1.3 |
| **Control** | Each quarter, the infrastructure team restores a production database from backup to an isolated recovery environment, compares row counts and checksums with the source, and records the results. The director of infrastructure reviews and signs each test record. |
| **Test performed** | Inspected the restore test record, including the row count and checksum comparison, and the director of infrastructure's sign-off for each of the 4 quarters in the period. |
| **Results** | Exception noted. For 1 of the 4 quarters tested (April 1 to June 30, 2025), no restore test was performed. Inquiry of the director of infrastructure indicated that the test was not performed while production backups were being moved to a new backup tool. |

The result gives the number tested (all 4 quarters), the number and nature of the deviation, when it happened, and its cause as learned through inquiry. It does not call the exception minor, say that the annual exercise made up for it, or say the process has been fixed; the conclusion that A1.3 was met appears only in the opinion. Management's response goes in the other information section: "The April to June 2025 restore test was replaced by the May 17, 2025, disaster recovery exercise, which restored all production databases. Quarterly tests are now scheduled as recurring tickets." Honeycomb & Hollow finds it consistent with the results.

<MultipleChoice>

Bear Co.'s backup administrator reviews a report of failed backup jobs each month and reruns any job that failed (A1.2). Following its methodology, the service auditor selects 2 of the 12 months and finds no evidence that the report was reviewed in one of them. Inquiry indicates that the review was overlooked during a busy month-end close. Backup logs show that every job that month succeeded. What should the service auditor conclude about the monthly review?

- It operated effectively, since every backup that month succeeded
  > Whether harm occurred is not the test. The review did not happen, and if a job had failed that month, no one would have rerun it.
- It operated effectively if 2 more months show no deviations
  > Extending the sample suits a sample of 25 with one isolated deviation. A sample of 2 cannot absorb a deviation, so testing more months cannot rescue the control.
- [o] It did not operate effectively during the period
  > For a monthly control, one missed instance in the sample means the control did not operate effectively throughout the period.
- It was not suitably designed, since one month was missed
  > A monthly review of failed backups is a sound design. Missing one month is a failure to operate, not a flaw in the design.

Samples for controls that operate monthly, quarterly, or annually are small, so they cannot absorb a deviation: one missed review means the control did not operate effectively. The deviation is reported in the results with the number of months tested. Whether A1.2 was still met depends, as in Case 2, on whether another described control that was tested and operated effectively addressed the same risk in time.

</MultipleChoice>

---

## Case 3: Security {/* #case-3-security */}

The requirement that departing users lose access within 24 hours is tested against CC6.2, which requires credentials to be removed when access is no longer authorized.

| Evidence | What Honeycomb & Hollow Found |
|---|---|
| **Control as described** | When HR records a termination, an automated connector sends it to the identity management system, which disables the user's accounts within 24 hours. The identity team reviews a daily connector status alert and resolves any failure the same day. |
| **Test performed** | Agreed the count of terminations in the HR system to payroll records; for each selected termination, compared the termination date with the disable dates in the identity system's logs. |
| **Population and sample** | 210 terminations; 25 selected at random. |
| **Exceptions** | 4 of the 25 (16%) were disabled 4, 9, 14, and 17 days after termination, all for people who left between February 11 and February 24, 2025. |
| **Inquiry follow-up** | A February 10, 2025, HR system upgrade changed the format of the termination date, and the connector rejected every termination until IT fixed it on February 28. The daily failure alerts went to a distribution list deleted in a January email migration. |

Because the cause was known and bounded in time, Honeycomb & Hollow obtained all 18 terminations recorded from February 10 through February 26 rather than extend the sample. Every one was disabled on February 28, 2 to 18 days after termination, and 3 of the 18 had privileged access to production. Sign-in logs showed that none of the accounts was used after termination.

**Classification: operating deviation.** Automatic disabling backed by a daily check for failures would meet the 24-hour requirement if it worked. It stopped working for 18 days, and the monitoring meant to catch that failure did not operate either. The cause is systematic within the window: every termination in it failed, 18 of the year's 210 (8.6%). The root cause also raises questions for change management (CC8.1) and monitoring (CC7.2).

**Is the criterion met? No.** Four deviations in 25 far exceed what the sample can tolerate, and no other control would have removed access in time: production sign-in uses an authenticator app on the user's own phone, so collecting a laptop does not cut off access, and the quarterly access review came too late. Three privileged accounts were left active on a platform holding the financial data of 1,850 businesses. That no one used them is good fortune, not a control.

**Report effect.** The result reads:

> Exception noted. For 4 of the 25 terminations sampled, access was disabled between 4 and 17 days after the termination date. Inquiry of the identity manager indicated that, after an HR system upgrade, the connector between the HR system and the identity management system rejected all terminations from February 10 through February 27, 2025, and that failure alerts were sent to a distribution list that had been deleted. The service auditor inspected all 18 terminations recorded from February 10 through February 26, 2025, and noted that access for each was disabled on February 28, 2025, between 2 and 18 days after the termination date.

The opinion on operating effectiveness is qualified for CC6.2; the design opinion is not, because the design was suitable. The paragraph before the opinion might read:

> **Basis for Qualified Opinion.** Polar Inc. states in its description that user access is disabled within 24 hours of termination. However, as noted in section IV, access for the 18 users whose employment ended from February 10 through February 26, 2025, including 3 users with privileged access, was not disabled until 2 to 18 days after termination. As a result, controls were not operating effectively throughout the period to provide reasonable assurance that Polar Inc.'s service commitments and system requirements were achieved based on the applicable trust services criterion CC6.2.

<MultipleChoice>

In Bear Co.'s SOC 2® Type 2 examination, the service auditor finds that Bear's security information and event management (SIEM) system sent no alerts for 16 days (CC7.2). Inquiry shows that an engineer edited the SIEM's alert rules in production without the testing and approval that Bear's change procedures require, and the edit accidentally disabled every alert. Besides CC7.2, which criterion's controls does this cause most directly call into question?

- CC6.2, user access
  > CC6.2 covers registering, authorizing, and removing users. The engineer was an authorized user; the failure was in how the change was made.
- [o] CC8.1, change management
  > The edit reached production without the required testing and approval, so the cause points to the change management controls under CC8.1.
- CC9.1, business disruption
  > CC9.1 covers mitigating the risk of business disruption, such as through insurance and continuity planning. The cause here was an uncontrolled change, not a gap in that planning.
- CC9.2, vendor management
  > CC9.2 covers vendors and business partners. Bear's own engineer made the change, so no vendor was involved.

Investigating a deviation's cause can reveal problems under other criteria. In Case 3, a failed HR system upgrade raised questions for change management (CC8.1) and monitoring (CC7.2). Here a monitoring failure was caused by a change that skipped testing and approval, so the service auditor considers whether the change management controls operated effectively, and whether other unapproved changes reached production.

</MultipleChoice>

---

## Case 4: Confidentiality and Privacy {/* #case-4-confidentiality-and-privacy */}

Polar Inc.'s commitment to delete customer data after a contract ends is tested against two criteria at once: C1.2 (disposing of confidential information) and P4.3 (securely disposing of personal information).

| Evidence | What Honeycomb & Hollow Found |
|---|---|
| **Control as described** | When a contract ends, the billing system opens a deletion ticket due in 90 days. Unless the general counsel has placed the customer's data on legal hold, a data operations engineer runs the deletion script and attaches its log to the ticket before closing it. |
| **Test performed** | For each selected contract, inspected the ticket and script log and searched the production databases and file storage for the customer's identifier; for any legal hold, inspected the hold notice and the legal hold register. |
| **Population and sample** | 180 contracts whose deletion date fell in the period; 25 selected at random. |
| **Exceptions** | Data remained for 3 of the 25 customers. |
| **Inquiry follow-up** | Two of the 3 were on legal hold because of subpoenas in lawsuits involving those customers. For the third, whose contract ended February 3, 2025, the ticket was closed on May 2 with no script log, and the data was still there on August 25, 2025, 113 days after the May 4 deletion date. The engineer had worked two tickets together and ran the script for only one. |

To learn whether the third item was isolated, Honeycomb & Hollow tested 15 more contracts, with no exceptions, and queried all 180 tickets for any closed without a script log, finding only this one.

**Classification: neither for the legal holds; an operating deviation for the third item.** The control provides for legal holds, and the service auditor did not rely on the explanation alone: it inspected hold notices approved by the general counsel, dated before the deletion dates, and recorded in the register. Those two items show the control working as designed. The third is a suitably designed control that was not performed, with an isolated cause: 1 deviation in 40 contracts sampled (2.5%), and 1 ticket in 180 closed without a log.

**Is the criterion met? Yes, for both criteria.** One deviation in 40 is within what the methodology tolerates, the population query supports the isolated cause, and the retained data stayed behind Polar Inc.'s access and encryption controls with no sign of access. Because one control serves both C1.2 and P4.3, the deviation is evaluated against each criterion, but it is still one deviation.

**Report effect.** The opinion is unmodified, and the result reads:

> Exception noted. For 1 of the 40 contracts sampled, the customer's data had not been deleted when inspected on August 25, 2025, 113 days after the deletion due date, and the deletion ticket had been closed without a script log. Inquiry of the data operations manager indicated that the engineer processed two deletion tickets together and ran the deletion script for only one of them.

The legal holds are not exceptions, and the test description already says hold notices were inspected. If Polar Inc. deleted the data after the service auditor raised it, that belongs in management's response.

<MultipleChoice>

Bear Co.'s control deletes a client's data within 90 days after the client's contract ends, unless the general counsel has placed the data on legal hold (C1.2). In a sample of 25 ended contracts, the service auditor finds data still present for 2 clients. The data operations manager says both clients' data is on legal hold because of pending lawsuits. Before treating the 2 items as handled by the control, what should the service auditor do?

- [o] Inspect the hold notices, who approved them, and when
  > Management's explanation is evidence to corroborate. Hold notices approved by the general counsel and dated before the deletion due dates show that the control's exception was applied as designed.
- Obtain the data operations manager's written representation
  > A written representation is still management's word. It supports other evidence but cannot replace inspection of the holds themselves.
- Report both items as exceptions, with the manager's explanation
  > If the holds are valid, the control worked as designed and there is nothing to report. The service auditor must find out before deciding.
- Test 15 more contracts and evaluate all 40 together
  > Extending the sample does not tell the service auditor whether these two items are valid holds. Their status must be settled first.

The control provides for legal holds, so an item kept under a valid hold is handled as the control provides: neither a design deficiency nor an operating deviation. But inquiry alone cannot clear an exception. The service auditor inspects the hold notices, confirms that the general counsel approved them before the deletion due dates, and checks that they are recorded in the legal hold register. Only then are the 2 items treated as the control working; without that evidence, they are deviations.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s control deletes a client's data within 90 days after the client's contract ends, and Bear's description lists it under both C1.2 (disposing of confidential information) and P4.3 (securely disposing of personal information). Testing 40 ended contracts, the service auditor finds one client whose data was not deleted because an engineer skipped the deletion script. The cause is isolated, and 1 deviation in 40 is within what the service auditor's methodology tolerates. How should the service auditor treat the finding?

- As two deviations, one for each criterion the control addresses
  > The control failed once, for one client. Counting it once per criterion would overstate the deviations.
- [o] As one deviation, evaluated against each criterion
  > One control serves both criteria, so its single failure is evaluated against C1.2 and against P4.3, but it remains one deviation.
- As one deviation, evaluated against C1.2 only
  > The client's data included personal information, and the control also addresses P4.3. The deviation must be evaluated against both criteria.
- As a design deficiency, since one control cannot serve two criteria
  > A single control can address more than one criterion. Deleting client data serves both confidentiality and privacy.

When one control addresses two criteria, a failure of the control is still one deviation, but the service auditor evaluates it against each criterion, since each conclusion is reached for the criterion as a whole. Here 1 deviation in 40 with an isolated cause is within the tolerable rate, so both C1.2 and P4.3 can be met, and the deviation is reported in the results with the number of contracts tested.

</MultipleChoice>

---

## Summary Decision Table {/* #summary-decision-table */}

| What the Evidence Shows | Classification | Criterion Met? | Report Effect |
|---|---|---|---|
| A needed control is missing, or would fail even if performed perfectly (Case 1) | Design deficiency | Usually no | Modified opinion on design and, in Type 2, operation; disclose any system incident |
| Deviations with an isolated cause, within the tolerable rate (Case 4) | Operating deviation | Yes | Exception in the results; unmodified opinion |
| Deviations above the tolerable rate, but another tested control meets the criterion in time (Case 2) | Operating deviation | Yes | Exception in the results; unmodified opinion |
| Deviations above the tolerable rate or systematic, with nothing else in place (Case 3) | Operating deviation | No | Exception in the results; modified opinion on operation |
| Item handled as the control provides, such as a documented legal hold (Case 4) | Neither | Yes | No exception |
| A user entity skipped a CUEC, or a carved-out vendor's control failed | Not the service organization's control | Not evaluated | No exception; the opinion is conditioned on CUECs and CSOCs |

---

## Common Traps {/* #common-traps */}

- **"No exceptions noted" does not mean the criterion is met.** Testing the controls that exist cannot reveal one that does not, as Case 1 shows.
- **Fixing a problem does not erase it.** A deviation during the period stays in the results even if fixed before the report date, and a design gap closed in October still leaves the months before it. Remediation belongs in management's response.
- **No harm is not the test.** Case 3's accounts were never used, and CC6.2 was still not met.
- **An exception does not automatically modify the opinion,** and a deviation judged immaterial is still reported.
- **Missing evidence is a deviation; an exception the control allows is not.** Corroborate the explanation either way, since inquiry alone cannot clear an exception.
- **Know whose control failed.** A skipped CUEC, or a failed control at a carved-out subservice organization, is not a deviation in the service organization's controls. The service auditor tests the service organization's own monitoring of the subservice organization instead.
- **A described control that was never put in place is not a deviation.** The description does not present the system as implemented, and the criterion may be left without a suitably designed control.

<MultipleChoice>

Polar Inc. presents Kingfisher Industries, which operates its data centers, using the carve-out method. Polar's description includes a control under which its security team reviews Kingfisher's SOC 2® report each year and follows up on any exceptions. Kingfisher's latest report discloses that for three months, badge access to a server room was not removed for departed Kingfisher staff. How should Polar's service auditor treat Kingfisher's exception?

- As a deviation in Polar's physical access controls
  > The badge control is Kingfisher's, not Polar's. Under the carve-out method, it is a complementary subservice organization control that Polar's examination does not test.
- As a design deficiency in Polar's physical access controls
  > Nothing shows that any of Polar's own controls is missing or too weak. The exception arose in a control the description assumes Kingfisher performs.
- [o] As a matter for testing Polar's monitoring of Kingfisher
  > The service auditor tests Polar's own monitoring control: whether Polar's team noticed the exception, evaluated its effect on Polar's commitments, and followed up with Kingfisher.
- As outside the examination, needing no further procedures
  > Kingfisher's controls are outside the examination, but Polar's monitoring of Kingfisher is inside it, and the exception is evidence for testing that control.

Know whose control failed. Under the carve-out method, the subservice organization's controls are excluded from the examination, and the opinion is conditioned on the complementary subservice organization controls (CSOCs) operating as assumed. A failure at Kingfisher is therefore not a deviation in Polar's controls. What the examination does cover is Polar's own monitoring of Kingfisher, so the service auditor tests whether Polar's annual review caught the exception and responded to it appropriately.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s description states that a data loss prevention tool blocks any email containing a customer's bank account number from leaving the company (CC6.7). During Polar's SOC 2® Type 2 examination, the service auditor learns that Polar bought the tool but never installed it. No other control addresses the risk. How should the service auditor view this matter?

- [o] As a description misstatement and a design deficiency
  > The description presents a control that was never put in place, so it is not fairly presented, and with no other control, CC6.7 is left without a suitably designed control.
- As an operating deviation in the tool for the period
  > A deviation is an instance in which a control in place did not operate as designed. This control never existed, so there was nothing to operate.
- As neither, since the tool was purchased as described
  > Buying a tool does not put a control in place. The description says the tool blocks emails, and it never blocked any.
- As a matter for management's response only
  > Management's response holds management's own explanations and fixes. A control that was never implemented goes to the description and to the design of controls.

A described control that was never put in place is not a deviation. The description does not present the system as it was actually designed and implemented, which affects the opinion on the description, and the criterion may be left without a suitably designed control. Here no other control addresses the risk of account numbers leaving by email, so the missing tool is also a design deficiency for CC6.7, which in a Type 2 report reaches operating effectiveness too.

</MultipleChoice>

---

## Practice Questions {/* #practice-questions */}

1. In Polar Inc.'s Type 2 examination, classify each finding as a design deficiency, an operating deviation, or neither. (a) Polar Inc. requires backups to be encrypted (CC6.1), but encryption was turned off for 6 weeks during a backup tool upgrade. (b) The vulnerability scanning procedure (CC7.1) covers Polar Inc.'s servers but not the container images the platform runs on. (c) A customer never removed its departed bookkeeper's access to the platform; the description lists removing customers' own users as a CUEC.

2. Polar Inc.'s security team reviews a report of failed sign-in attempts every day (CC7.2). Honeycomb & Hollow tests 25 days and finds one with no evidence of review, then tests 15 more and finds another. What is the deviation rate, and what should the service auditor conclude and report?

3. Polar Inc.'s control states that support tickets reporting a suspected security incident are escalated to the security team within 1 hour (CC7.3). The service auditor tests 25 of the 64 such tickets and finds 2 escalated after 3 hours and 5 hours. The support manager explains that both arrived overnight, when the queue is not monitored. Write the results entry, then say what the cause suggests.

4. **Panda Industries** is getting its first SOC 2® report, a Type 1 as of March 31, 2026, covering security and availability. It commits to recovering from the loss of an entire cloud region within 4 hours, but copies its backups only within the same region as production. What is the finding, and how does it affect the report?

:::tip[Answers]

1. (a) An **operating deviation**: the encryption requirement is suitably designed and was switched off for part of the period. (b) A **design deficiency**: the procedure leaves out part of the population, so performing it perfectly would still leave the container images unscanned. (c) **Neither** for Polar Inc.: the CUEC is the customer's control, outside the examination, and the opinion is already conditioned on user entities performing it.

2. Two deviations in 40 days, a **5% sample rate**. The methodology supports at most 1 deviation in 40, and 2 in 40 leave open a population rate as high as 12.8% at 90% confidence, above the tolerable 10%. The **daily review did not operate effectively**. If other tested controls meet CC7.2 in time, such as automated alerts on repeated failed sign-ins, the opinion can be unmodified; if not, it is qualified for CC7.2. Either way, the result reports both: "For 2 of the 40 days sampled, there was no evidence that the failed sign-in report was reviewed."

3. "Exception noted. For 2 of the 25 tickets sampled, the suspected security incident was escalated to the security team 3 hours and 5 hours after the ticket was submitted. Inquiry of the support manager indicated that both tickets were submitted overnight, when the support queue is not monitored." The cause is **systematic**: every overnight ticket would be late. The service auditor should identify all overnight tickets rather than extend the sample, and should consider whether this is really a **design deficiency**, since a control with no overnight coverage cannot meet a 1-hour commitment around the clock however faithfully it is performed by day.

4. A **design deficiency** under A1.2 (backup and recovery infrastructure). A regional outage would take the backups down with production, so even perfectly run backups could not support recovery within 4 hours. A Type 1 report has no tests of operation, but its opinion on suitability of design is modified for the affected criterion, qualified if the problem is confined to it.

:::
