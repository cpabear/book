---
uid: isc-availability
---

# Availability

A system that is accurate and secure but down during month-end close is not much use. **Availability** is the ability of an information system to be up and usable when it is needed. For a company that bills customers, pays suppliers, and closes its books through its systems, even a few hours of downtime can mean lost revenue, missed deadlines, and broken promises to customers.

This chapter covers how organizations plan for disruptions (business resiliency, continuity plans, disaster recovery plans, and recovery sites), how they keep copies of data and systems (mirroring, replication, and backups), how they decide what to protect first (business impact analysis), and how availability is measured. It ends with how a service auditor evaluates availability controls in a SOC 2® engagement. Expect both recall questions and scenarios that ask whether a backup strategy meets the organization's recovery objectives.

---

## Business Resiliency, Continuity, and Disaster Recovery {/* #business-resiliency-continuity-and-disaster-recovery */}

**Business resiliency** is an organization's ability to anticipate, absorb, respond to, and recover from disruptions, whether the cause is a cyberattack, a storm, an equipment failure, or a pandemic. It is the broad goal. Two plans put it into practice:

| Plan | Scope | Focus | Example Question It Answers |
|---|---|---|---|
| **Business continuity plan (BCP)** | The whole organization | Keeping critical business functions running during and after a disruption: people, processes, facilities | How does **Bear Co.** keep paying employees if its main office floods? |
| **Disaster recovery plan (DRP)** | IT systems and data | Restoring technology (servers, networks, databases, applications) after a disruption | How does **Bear Co.** restore its ERP system and database after a server failure? |

The DRP is usually a component of the BCP: the continuity plan says which business functions must keep going, and the recovery plan says how the technology behind them comes back.

When evaluating either plan, ask whether it covers all critical functions and systems, assigns specific people to specific recovery tasks, includes a communication protocol for employees, customers, and regulators, and is updated when systems or personnel change. Above all, ask whether it has been **tested**. Tests range from a tabletop exercise (walking through a scenario in a meeting) to a simulation, to a parallel test (bringing up the recovery site while production keeps running), to a full interruption test (actually switching over). A plan that has never been tested gives false comfort, and exam scenarios often feature a well-written plan that fails the first time it is used.

<MultipleChoice>

Bear Co. plans to test the disaster recovery plan for its order processing system this quarter. Management wants evidence that the recovery site can actually run the system with current data, but customer orders must keep flowing through the production system throughout the test. Which type of test best meets both goals?

- A tabletop exercise
  > A tabletop exercise walks through a scenario in a meeting. No system is brought up, so it gives no evidence that the recovery site can run the system.
- A simulation
  > A simulation rehearses the response to a staged scenario, but it stops short of processing current data at the recovery site.
- [o] A parallel test
  > A parallel test brings up the system at the recovery site with current data and runs it alongside production, so it shows that the site works without interrupting orders.
- A full interruption test
  > A full interruption test actually switches processing to the recovery site. It is the most realistic test, but it stops production processing, which management has ruled out.

Disaster recovery tests trade realism against disruption. A tabletop exercise and a simulation check that people know the plan; a parallel test shows that the technology works, because the recovery site actually processes current data while production carries on; and a full interruption test shows that the organization can run on the recovery site alone, at the risk of an outage if the switch fails. Bear's goals, real evidence with no interruption, point to the parallel test.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. is preparing a business continuity plan and a disaster recovery plan for its sales operations. Which item belongs in the business continuity plan rather than in the disaster recovery plan?

- Steps to restore the ERP database from the latest backup
  > Restoring a database is restoring technology, which is the subject of the disaster recovery plan.
- [o] Where staff will take customer orders if the office is closed
  > Keeping a critical business function running, with people, processes, and facilities, is the job of the business continuity plan. The DRP covers bringing back the systems the function uses.
- The recovery site where replacement servers will be started
  > The disaster recovery plan says where processing will resume if the primary site is lost, as part of restoring IT systems and data.
- The order in which network devices and servers are brought back
  > The sequence for restoring network devices and servers is technology recovery, which the disaster recovery plan covers.

Business resiliency is the broad goal, and two plans put it into practice. The business continuity plan covers the whole organization and keeps critical business functions running during and after a disruption, so it deals with people, processes, and facilities, such as where staff will work. The disaster recovery plan, usually a component of the BCP, restores the IT systems and data behind those functions: the backups, the recovery site, and the order in which servers and networks come back.

</MultipleChoice>

### Alternate Processing Sites {/* #alternate-processing-sites */}

A DRP also says **where** processing will resume if the primary site is lost. The choice of recovery site is a trade-off between cost and recovery speed:

| Site | What It Has | Time to Resume | Cost |
|---|---|---|---|
| **Hot site** | A fully equipped facility with current systems and data, ready to take over | Minutes to hours | Highest |
| **Warm site** | Hardware and connections in place, but systems and data must be loaded and brought up to date | Hours to days | Moderate |
| **Cold site** | Space, power, and cooling only; equipment must be delivered and installed | Days to weeks | Lowest |
| **Cloud-based recovery** | Systems and data replicated to a cloud provider and started there on demand (sometimes sold as disaster recovery as a service) | Minutes to hours, depending on the setup | Pay mainly for storage until it is used |

The site must match the recovery objectives set in the business impact analysis, covered below: a system that must be back within 4 hours cannot rely on a cold site.

<MultipleChoice>

Kodiak Corp.'s business impact analysis sets a recovery time objective of 4 hours for its billing system, which runs on virtual servers that can be copied to another location. Management wants the lowest-cost recovery arrangement that still meets the objective. Which arrangement best fits?

- A hot site leased for Kodiak's exclusive use
  > A hot site would meet the 4-hour objective, but a fully equipped facility with current systems and data is the most expensive option, so it is not the lowest-cost one.
- A warm site with servers and connections in place
  > At a warm site, systems and data must be loaded and brought up to date, which takes hours to days. It cannot be counted on to meet a 4-hour objective.
- A cold site with space, power, and cooling
  > Equipment must be delivered and installed at a cold site, which takes days to weeks, far longer than 4 hours.
- [o] Cloud-based recovery started on demand
  > Replicated virtual servers can be started at a cloud provider in minutes to hours, and until then Kodiak pays mainly for storage. It meets the objective at the lowest cost.

The recovery site must meet the recovery time objective first, and the cheapest option that does is the best fit. Only a hot site and cloud-based recovery can bring a system back within hours. Of the two, a hot site carries the full cost of a second facility all the time, while cloud-based recovery, sometimes sold as disaster recovery as a service, costs mainly storage until a disaster starts the servers. Kodiak should still test it, because a recovery that has never been started cannot be counted on to finish in 4 hours.

</MultipleChoice>

---

## Mirroring and Replication {/* #mirroring-and-replication */}

**Mirroring** and **replication** keep extra copies of data or systems so that operations can continue, or resume quickly, if the primary fails.

| Technique | How It Works | Effect on Recovery |
|---|---|---|
| **Mirroring** | Maintains an exact, real-time copy on a separate disk or system; every write goes to both copies at once | Near-instant failover with essentially no data loss |
| **Synchronous replication** | Copies each change to a secondary system and confirms it there before the transaction completes | No data loss, but adds delay, so it suits shorter distances |
| **Asynchronous replication** | Copies changes to a secondary system shortly after they occur, often to a distant site | Fast and suits long distances, but the most recent changes can be lost if the primary fails |

The objectives are to minimize downtime through quick failover, to protect against data loss by keeping copies in a separate location, and to support systems that must be highly available. Copies can also share the load of read requests.

**Example:** **Kingfisher Industries** replicates its financial database to a second data center 200 miles away. When the primary data center loses power during month-end close, the secondary site takes over within minutes and the close continues.

Mirroring and replication are not substitutes for backups. They copy everything, including mistakes: if a user deletes a table or ransomware encrypts files, the damage is copied to the mirror too. Only a backup taken before the event lets the organization go back in time.

<MultipleChoice>

Grizzly Inc. mirrors its accounting database to a second data center in real time and takes a full backup every night at 11 p.m. At 3 p.m. on Tuesday, an administrator's script mistakenly deletes the accounts payable invoice table. What is the best way for Grizzly to recover the deleted data?

- Fail over to the mirror in the second data center
  > Every write goes to both copies at once, so the deletion reached the mirror at the same moment. The mirror has no table either.
- [o] Restore Monday's backup and redo Tuesday's work
  > Only a copy made before the error still holds the table. Restoring Monday night's backup brings it back, and the invoices entered on Tuesday before 3 p.m. must be re-entered or recovered from the database's transaction log.
- Activate the warm site named in the recovery plan
  > A recovery site replaces lost facilities and equipment. Nothing is wrong with Grizzly's equipment, and the data at a warm site would come from the same backups.
- Copy the invoice table back from the mirror
  > The mirror is an exact, real-time copy, so it lost the table when the primary did. There is nothing to copy.

Mirroring and replication protect against the loss of a disk, a server, or a whole site, because a current copy is ready to take over. They do not protect against a bad change: a deletion, a corrupting program, or ransomware is copied to the mirror as faithfully as a good transaction. Only a backup taken before the event lets the organization go back in time, which is why mirroring supplements backups and never replaces them. The day's work lost between the last backup and the error is also why the backup frequency must meet the recovery point objective.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp. copies its order database to a secondary data center 1,500 miles away. To keep order entry fast, each change is sent to the secondary site shortly after it is saved at the primary, and transactions do not wait for the secondary to confirm it. Which technique is Kodiak using, and what is its main drawback, respectively?

- Synchronous replication; each transaction waits for the distant site
  > Synchronous replication confirms each change at the secondary before the transaction completes. Kodiak's transactions do not wait for confirmation, which makes its replication asynchronous.
- [o] Asynchronous replication; the latest changes can be lost
  > Copying changes shortly after they occur, without waiting for confirmation, is asynchronous replication. It suits long distances, but changes not yet copied when the primary fails are lost.
- Asynchronous replication; each transaction waits for the distant site
  > The technique is right, but waiting for the distant site is the drawback of synchronous replication. Asynchronous replication avoids that delay.
- Mirroring; a mistaken deletion is copied to the second site
  > Mirroring writes every change to both copies at the same moment. Kodiak's copies are made shortly after each change, so this is replication, not mirroring.

Mirroring keeps an exact, real-time copy. Synchronous replication confirms each change at the secondary before the transaction completes, so no data is lost, but every transaction waits, which suits shorter distances. Asynchronous replication copies changes shortly after they occur, which keeps transactions fast and suits long distances, at the cost of losing the most recent changes if the primary fails. If Kodiak's primary site loses power, the secondary can take over within minutes, missing only the orders saved in the moments before the outage. All three techniques copy mistakes too, which is why none replaces backups.

</MultipleChoice>

---

## Business Impact Analysis (BIA) {/* #business-impact-analysis-bia */}

A **business impact analysis (BIA)** identifies an organization's critical business functions and estimates what a disruption to each would cost. The BIA drives the rest of availability planning: what to protect, how fast it must come back, and how much to spend.

The steps are:

1. **Identify critical business functions** and the systems they depend on.
2. **Assess the impact of disruption** on each function: financial, operational, legal, and reputational, and how that impact grows over time.
3. **Set recovery objectives** for each function, including how long it can be down and how much data it can afford to lose.
4. **Identify the resources** (technology, people, facilities) needed to recover within those objectives.
5. **Prioritize recovery** so the most critical functions come back first.

Three metrics come out of the BIA:

| Metric | Definition | Example |
|---|---|---|
| **Recovery time objective (RTO)** | The longest acceptable time to restore a function after a disruption | Bear Co.'s payroll system has an RTO of 24 hours |
| **Recovery point objective (RPO)** | The largest acceptable amount of data loss, measured in time | Bear Co.'s financial database has an RPO of 1 hour, so it must be backed up or replicated at least hourly |
| **Maximum tolerable downtime (MTD)** | The total time a function can be unavailable before the damage becomes severe or irreversible | Bear Co.'s online sales system has an MTD of 72 hours |

The RTO can be no longer than the MTD, and is usually set shorter, since recovery has to finish before the damage becomes intolerable.

:::tip[Exam Tip]

Recovery objectives drive the backup and recovery design. With an RPO of 1 hour, a nightly backup is not enough. With an RTO of 4 hours, the recovery process must be able to restore the system within 4 hours. A mismatch between the stated objectives and the actual practice is the most common availability deficiency on the exam.

:::

<MultipleChoice>

Polar Inc.'s business impact analysis sets a recovery time objective (RTO) of 8 hours and a maximum tolerable downtime of 72 hours for its order processing system. Its disaster recovery plan relies on a leased facility that has servers and network connections in place, but Polar's staff must install its applications there and restore its latest backups, which takes about two days. What type of recovery site is this, and does it meet the RTO, respectively?

- Hot site; yes
  > A hot site is ready to take over with current systems and data. This facility has hardware but needs about two days of loading and restoring, so it is not a hot site.
- Cold site; no
  > A cold site has only space, power, and cooling, and equipment must be delivered and installed. This facility already has servers and network connections.
- Warm site; yes
  > The site type is right, but about two days of recovery is far longer than the 8-hour RTO. Finishing within the 72-hour maximum tolerable downtime does not meet the RTO.
- [o] Warm site; no
  > Hardware and connections are in place, but systems and data must be loaded, which makes it a warm site. About two days of recovery cannot meet an 8-hour RTO.

A hot site has current systems and data and takes over in minutes to hours; a warm site has hardware and connections, but systems and data must be loaded, which takes hours to days; a cold site has only space, power, and cooling, and takes days to weeks. Polar's facility is a warm site. The RTO set in the business impact analysis is the longest acceptable time to restore the function, and the recovery design must meet it, not merely the maximum tolerable downtime. Recovery in about two days misses the 8-hour RTO, a design deficiency in the plan. Polar needs a hot site or cloud-based recovery that can bring the system back within hours.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s business impact analysis lists these recovery objectives:

| System | Recovery time objective | Recovery point objective | Maximum tolerable downtime |
|---|---|---|---|
| Payroll | 24 hours | 4 hours | 72 hours |
| Accounts payable | 8 hours | 15 minutes | 48 hours |
| General ledger | 48 hours | 1 hour | 24 hours |
| Fixed assets | 72 hours | 168 hours | 240 hours |

Which system's objectives must be revised?

- [o] General ledger
  > Its recovery time objective of 48 hours is longer than its maximum tolerable downtime of 24 hours, so a recovery that meets the objective could still finish after the damage has become severe.
- Payroll
  > A 24-hour recovery time objective fits well within 72 hours of maximum tolerable downtime, and a 4-hour recovery point objective is consistent with both.
- Fixed assets
  > The recovery point objective is longer than the recovery time objective, but the two measure different things, data loss and downtime, so neither limits the other. A week of data loss may be acceptable for a system that changes rarely.
- Accounts payable
  > A short recovery point objective with a longer recovery time objective is consistent: it calls for near-continuous replication, while restoring the system may take 8 hours, well within the 48-hour limit.

The business impact analysis sets objectives for each function, and they must fit together. The maximum tolerable downtime is the outer limit, so the recovery time objective can be no longer and is usually shorter, to leave a margin. The recovery point objective is a separate measure, the data the function can afford to lose, and it sets how often data must be backed up or replicated rather than how fast the system must come back. Only the general ledger breaks the rule: its recovery time objective must come down below 24 hours, or its maximum tolerable downtime must be reconsidered.

</MultipleChoice>

---

## Measures of System Availability {/* #measures-of-system-availability */}

Availability is usually measured against a **service level agreement (SLA)** between the organization and its IT provider, internal or external. Two measures named in the blueprint are the building blocks:

- **Agreed service time** is the period during which the system is supposed to be available, such as 24 hours a day or business hours only.
- **Downtime** is the time the system is unavailable during the agreed service time.

From these, availability is expressed as a percentage:

$$
\text{Availability} = \frac{\text{Agreed service time} - \text{Downtime}}{\text{Agreed service time}} \times 100\%
$$

**Example:** **Bear Co.**'s SLA with its cloud provider promises 99.9% availability, around the clock. A 30-day month has 720 hours, so the provider may be down for no more than 720 × 0.1% = 0.72 hours, about 43 minutes. If the system is down for 2 hours during month-end close, the provider has missed its commitment: actual availability is (720 - 2) ÷ 720 = 99.72%.

Only time inside the agreed service time counts. If an SLA covers business hours only, an outage at 2 a.m. or maintenance scheduled for a Sunday is not downtime under it, and the denominator is the business hours, not every hour of the month.

Two related measures describe reliability. **Mean time between failures (MTBF)** is the average time a system runs between failures (higher is better). **Mean time to repair (MTTR)** is the average time to restore it after a failure (lower is better).

<MultipleChoice>

Grizzly Inc.'s service level agreement with its payroll software provider sets the agreed service time as 8 a.m. to 6 p.m., Monday through Friday. During a four-week period with 20 business days, the system was unavailable for a total of 5 hours, in two outages, during those hours. It was also unavailable for 15 hours on a Sunday for scheduled maintenance. What was the system's availability for the period?

- 90.00%
  > This counts the 15 hours of Sunday maintenance as downtime: (200 - 20) ÷ 200. Sunday is outside the agreed service time, so those hours are not downtime under the SLA.
- 97.02%
  > This measures against every hour of the four weeks (672 hours) and counts all 20 hours of outage. The SLA promises availability only during business hours, so the agreed service time is 200 hours.
- [o] 97.50%
  > Agreed service time is 10 hours × 20 days = 200 hours, and downtime within it is 5 hours, so availability is (200 - 5) ÷ 200 = 97.50%.
- 99.26%
  > This divides by all 672 hours of the four weeks: (672 - 5) ÷ 672. The agreed service time is only the 200 business hours, so the denominator is too large.

Availability is (agreed service time - downtime) ÷ agreed service time. The SLA sets the agreed service time at 10 hours a day for 20 business days, or 200 hours. Downtime is the time the system is unavailable during the agreed service time, so the 5 hours of weekday outages count and the Sunday maintenance does not: (200 - 5) ÷ 200 = 97.50%. The two outages averaging 2.5 hours each describe the mean time to repair, a reliability measure, not the availability percentage.

</MultipleChoice>

---

## Data Backup Types {/* #data-backup-types */}

A **backup** is a copy of data kept so it can be restored after loss or corruption. The type of backup determines how long the backup takes, how much storage it uses, and how long a restore takes.

| Backup Type | What It Copies | Backup Time | Restore Process | Storage |
|---|---|---|---|---|
| **Full** | All data | Longest | Fastest: restore one backup set | Most |
| **Incremental** | Data changed since the **last backup of any type** | Shortest | Slowest: restore the last full backup, then every incremental since, in order | Least |
| **Differential** | Data changed since the **last full backup** | Moderate, and grows each day | Moderate: restore the last full backup, then only the latest differential | Moderate |

The difference is easiest to see over a week. Suppose **Polar Inc.** takes a full backup on Sunday night and a partial backup every other night:

| Night | If the Partial Backups Are Incremental | If the Partial Backups Are Differential |
|---|---|---|
| Sunday | Full backup of everything | Full backup of everything |
| Monday | Changes since Sunday | Changes since Sunday |
| Tuesday | Changes since Monday | Changes since Sunday |
| Wednesday | Changes since Tuesday | Changes since Sunday |

If the system fails on Thursday morning, the incremental approach requires restoring Sunday's full backup and then Monday's, Tuesday's, and Wednesday's incrementals, in order. The differential approach requires only Sunday's full backup and Wednesday's differential.

<MultipleChoice>

Bear Co. takes a full backup of its general ledger database every Saturday night and an incremental backup every other night. The database is corrupted on Wednesday afternoon. Which backups must Bear restore to recover the data as of Tuesday night?

- [o] Saturday's full backup and all three incrementals, in order
  > Each incremental holds only the changes since the previous backup of any type, so Bear needs the full backup and then the Sunday, Monday, and Tuesday incrementals, applied in order.
- Saturday's full backup and only Tuesday's incremental
  > The full backup plus only the latest partial backup works for differential backups, which hold every change since the last full backup. Tuesday's incremental holds only Tuesday's changes.
- The Sunday, Monday, and Tuesday incrementals, without Saturday's full backup
  > Incrementals hold only changes. Without the full backup underneath them, all the data that did not change during the week would be missing.
- Saturday's full backup alone
  > Restoring only the full backup loses every change made from Sunday through Tuesday, which the incrementals hold.

An incremental backup copies only what changed since the last backup of any type, so it is the fastest to take and uses the least storage, but the restore is the slowest: the last full backup, then every incremental since, in order. Bear restores Saturday's full backup and then the Sunday, Monday, and Tuesday incrementals. Under a differential scheme it would need only Saturday's full backup and Tuesday's differential. Either way, the work entered on Wednesday before the corruption is lost unless Bear also backs up during the day, which is why the backup frequency must meet the recovery point objective.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s accounting database holds 400 GB of data. Polar takes a full backup every Sunday night and a differential backup every other night. Users change 10 GB of data on Monday, 6 GB on Tuesday, and 8 GB on Wednesday, each day in records not changed earlier in the week, and the database stays at 400 GB. How much data does Wednesday night's differential backup copy?

- 8 GB
  > This is what an incremental backup would copy: the changes since the last backup of any type, Tuesday night's. A differential copies everything changed since the last full backup.
- 16 GB
  > This is Tuesday night's differential, the changes through Tuesday. Wednesday night's also includes Wednesday's 8 GB.
- [o] 24 GB
  > A differential copies all data changed since the last full backup, Sunday's: 10 GB + 6 GB + 8 GB = 24 GB.
- 400 GB
  > This is the size of a full backup. A differential copies only the data changed since the last full backup.

A differential backup copies everything changed since the last full backup, so it grows each night until the next full backup: 10 GB on Monday, 16 GB on Tuesday, and 24 GB on Wednesday. An incremental backup copies only the changes since the previous backup of any type, 8 GB on Wednesday, which is quicker to take but means restoring every incremental in order. To restore the database on Thursday morning, Polar needs only Sunday's full backup and Wednesday's 24 GB differential.

</MultipleChoice>

### Recovery Considerations {/* #recovery-considerations */}

Choosing a backup type is only part of the design. When evaluating a backup strategy, ask:

- **Does the backup frequency meet the RPO?** With a 4-hour RPO, nightly backups leave a gap.
- **Are backups stored in a separate location?** A backup on the same server, or in the same building, does not survive a site-level disaster. Keeping at least one copy offline or unchangeable also protects it from ransomware.
- **Are restores tested?** An untested backup may be incomplete, corrupted, or impossible to restore.
- **Are backups encrypted?** Backup media holding sensitive data need the same protection as the original.
- **Is the restore procedure documented?** Staff must know how to recover, and the procedure itself should be tested.

**Example:** **Illini Security** states an RPO of 1 hour for its billing system but backs it up once a day. The backup strategy is not designed to meet the objective, so this is a design deficiency, however reliably the daily backup runs.

<MultipleChoice>

Panda Industries' business impact analysis sets a recovery point objective of 4 hours and a recovery time objective of 12 hours for its billing system. IT takes a full backup every night at midnight, encrypts it, and copies it to cloud storage in another region. A test restore last quarter took 6 hours. Which change is needed for the backup strategy to meet the objectives?

- [o] Back up the changes at least every 4 hours
  > A nightly backup can leave up to 24 hours of billing data unprotected, six times the 4-hour objective. Incremental backups or replication at least every 4 hours close the gap.
- Switch the nightly backup from full to differential
  > A differential backup changes what each backup copies, not how often backups run. Backups once a night would still miss the 4-hour objective.
- Keep a second copy of each backup in the main office
  > The encrypted copy in another region already survives a site-level disaster. A second local copy does not change how much data could be lost.
- Test restores monthly rather than once a quarter
  > Regular testing matters, but the last test restored the system in 6 hours, within the 12-hour objective. More frequent tests do not shorten the gap between backups.

Evaluate a backup strategy against each recovery objective in turn. The recovery point objective is the most data the business can afford to lose, measured in time, so backups must run at least that often: nightly backups miss a 4-hour objective, however well they are protected. The rest of Panda's strategy is sound: the backups are encrypted, kept off site in another region, and tested, and the tested restore time of 6 hours meets the 12-hour recovery time objective.

</MultipleChoice>

---

## Availability Controls in a SOC 2® Engagement {/* #availability-controls-in-a-soc-2-engagement */}

When a SOC 2® engagement includes the availability category, the service auditor evaluates the service organization's controls over its **availability service commitments and system requirements**: in the Trust Services Criteria's words, whether information and systems are available for operation and use to meet the entity's objectives. Three criteria apply in addition to the common criteria:

| Criterion | In Plain English |
|---|---|
| **A1.1** | The entity monitors and manages processing capacity so it can meet demand, adding capacity when needed |
| **A1.2** | The entity puts in place and maintains environmental protections, software, data backup processes, and recovery infrastructure, including offsite backups and alternate processing sites |
| **A1.3** | The entity tests its recovery plan procedures, including whether backup data is complete and can be restored |

Most of the controls in this chapter map to A1.2 (backups, replication, and recovery sites) and A1.3 (recovery testing); A1.1 adds the monitoring of capacity. As in every SOC 2® category, a DRP that ignores the failure of the primary cloud provider, or backups kept in the same location as production, is a **design deficiency**, while a required quarterly recovery test that was not performed is an **operating deviation**. [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains the distinction and how a finding reaches the report, and its [availability case](../soc-engagements/evaluating-soc-2-controls.md#case-2-availability) works through a skipped restore test.

<MultipleChoice>

A service auditor is performing a SOC 2® Type 2 examination of Kodiak Corp.'s hosting service that includes the availability category. Kodiak's system description commits to restoring customer data with no more than 24 hours of loss. Which finding is a deviation in the operation of a control rather than a deficiency in its design?

- Backups are scheduled weekly, so up to seven days of data could be lost.
  > A weekly schedule cannot meet a 24-hour commitment even when every backup runs on time, so the control is not suitably designed.
- Backups are written to storage in the same data center as production.
  > Backup and recovery infrastructure (A1.2) must survive the loss of the production site. A control that keeps the only backups there would fail in a site-level disaster even when it operates exactly as designed.
- No control monitors processing capacity against expected demand.
  > A missing control is a design deficiency. Criterion A1.1 calls for processing capacity to be monitored and managed.
- [o] Nightly backups failed on 3 of 40 days sampled and were not rerun.
  > The nightly backup is suitably designed for a 24-hour commitment, but on 3 days it did not run as designed and the failures were not followed up. That is a deviation in operation.

In a SOC 2® engagement, a design deficiency means a control is missing or would not meet the criteria even if it operated exactly as described, as with weekly backups for a 24-hour commitment, backups kept on site, or no capacity monitoring. An operating deviation means a suitably designed control did not operate as designed during the period, as with backups that failed and were not rerun. Only a Type 2 report tests how controls operated over a period, so only a Type 2 engagement can find the deviation.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Business resiliency | The broad goal; the BCP keeps the business running and the DRP restores the technology; hot, warm, and cold sites trade cost against recovery speed |
| Mirroring and replication | Keep live copies for fast failover; they copy errors too, so they do not replace backups |
| Business impact analysis | Identifies critical functions and sets RTOs and RPOs; the RTO cannot exceed the MTD |
| Availability measures | Agreed service time and downtime give the availability percentage; MTBF and MTTR describe reliability |
| Backup types | Full, incremental, and differential trade backup time and storage against restore time |
| SOC 2® availability | Criteria A1.1-A1.3 cover capacity, backup and recovery infrastructure, and recovery testing |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.** takes a full backup every Sunday and differential backups Monday through Saturday. The system crashes on Friday morning. Which backups are needed to restore it?

2. **Bear Co.**'s financial reporting system has an RPO of 2 hours and an RTO of 8 hours. IT takes a full backup every night at midnight and stores it on a separate server in the same building. The DRP has not been tested in two years. Identify **two** deficiencies.

3. **Illini Entertainment** receives a SOC 2® Type 2 report from its cloud hosting provider. The provider's DRP requires a recovery test every quarter, but the report shows that only one test was performed during the 12-month period. Is this a design deficiency or an operating deviation?

:::tip[Answers]

1. Sunday's **full backup** and Thursday's **differential backup**. Each differential captures everything changed since the last full backup, so only the most recent one is needed.

2. Any two of these: **(1)** Backups run once a day, so up to 24 hours of data could be lost, far beyond the 2-hour RPO. **(2)** The DRP has not been tested in two years, so there is no evidence the system can be restored within the 8-hour RTO. **(3)** The backups are kept in the same building, so a fire or flood could destroy both the system and its backups.

3. An **operating deviation**. The control (quarterly recovery testing) is suitably designed, but it was performed only once instead of four times. If the plan had never required testing at all, that would be a design deficiency.

:::
