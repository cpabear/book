---
uid: isc-change-management
---

# Change Management

Information systems change constantly. Vendors release patches, developers fix bugs and add features, and administrators adjust configurations as the business grows. Each change is a chance to introduce an error, open a security hole, or knock a critical system offline. **Change management** is the set of processes and controls that govern how changes to systems are requested, approved, tested, put into production, and monitored afterward.

Change management failures are among the deficiencies the exam tests most often, because one weak spot (a developer who can push code straight to production) breaks several control principles at once. This chapter covers the purpose of change management, the tools and documentation it relies on, the separate environments changes move through, the types of testing, approaches to converting to a new system, patch management, emergency changes, and configuration settings. It closes with how to test change control policies, including in organizations that deploy code continuously.

---

## Purpose of Change Management {/* #purpose-of-change-management */}

A sound change management process makes sure that every change to a system is:

- **Authorized**, so that only approved changes are made.
- **Tested**, so that it works and does not break anything else before it reaches users.
- **Documented**, so that there is a record of what changed, who changed it, and when.
- **Segregated**, so that the person who writes a change is not the one who approves it and moves it into production.
- **Reversible**, so that a failed change can be rolled back.

Without these, an unauthorized change can slip in malicious code or errors, an untested change can corrupt data, and an undocumented change makes problems impossible to trace. The risks apply to hardware as much as to software: replacing a server or reconfiguring a firewall needs the same discipline as changing application code.

Change management carries on the discipline of the **system development life cycle (SDLC)**, the sequence of phases through which a new system is planned, analyzed (requirements gathered), designed, developed or acquired, tested, implemented, and then maintained. Once a system is in production, each change to it makes a small trip through the same phases: someone requests and justifies it, it is designed and built, it is tested, it is approved, and it is deployed. In a SOC 2® engagement, these controls are evaluated against common criterion **CC8.1**, under which the entity "authorizes, designs, develops or acquires, configures, documents, tests, approves, and implements changes to infrastructure, data, software, and procedures to meet its objectives."

<MultipleChoice>

Bear Co.'s change management policy covers the systems that support financial reporting and requires each change to be requested in a ticket, approved, tested, and documented. Last month a network administrator changed a rule on the firewall that protects the accounting servers, with no ticket. Asked about it, he said that the policy is meant for program code and that a firewall rule is a network setting, not a system change. Which statement about the firewall change is correct?

- It falls outside change management, because it changed no program code
  > This is the administrator's mistake. Change management covers changes to infrastructure, data, software, and procedures, and a firewall rule can open the accounting servers to outsiders as surely as bad code can corrupt them.
- It needed approval but no testing, because no software was modified
  > A firewall change can block legitimate traffic or let the wrong traffic through, so it needs to be tested or validated like any other change, not just approved.
- [o] It needed to go through the same change process as a code change
  > Change management applies to hardware, network, and configuration changes as much as to code: each needs a request, approval, testing, documentation, and a way to roll it back.
- It needed only to be logged, because network staff are independent of developers
  > Independence from developers does not authorize or test a change. Logging records the change after the fact but does not replace approval and testing.

A sound process makes every change authorized, tested, documented, segregated, and reversible, and the risks it addresses apply to infrastructure as much as to software. SOC 2® criterion CC8.1 says the same thing in its scope: changes "to infrastructure, data, software, and procedures." A firewall rule changed with no ticket is an unauthorized, untested, undocumented change to a control that protects the financial systems, whoever made it.

</MultipleChoice>

---

## Tools and Documentation {/* #tools-and-documentation */}

The blueprint names several kinds of tools that support change management:

| Tool | Purpose |
|---|---|
| **Change tracking and ticketing systems** | Record each change request, its approvals, and its status (for example, Jira or ServiceNow) |
| **Version control systems** | Keep every version of the source code so changes can be compared and reversed (for example, Git) |
| **Test libraries** | Store test cases, scripts, and results for regression and acceptance testing |
| **Build automation tools** | Compile, package, and deploy code changes automatically |
| **Monitoring and logging tools** | Watch system behavior before and after a change to catch unexpected effects |

It also names the documentation that keeps the process accountable:

| Document | Purpose |
|---|---|
| **System component inventory** | A complete list of the hardware, software, and configuration items in the environment |
| **Baseline configuration** | The approved configuration of a system at a point in time; later changes are measured against it |
| **Change requests** | Formal requests describing a proposed change, its reason, its risk, and the approvals needed |
| **Ticketing records** | The history of each change from request through approval, testing, deployment, and closure |
| **Rollback procedures** | The steps for reversing a change that causes problems after deployment |

These records are also the auditor's evidence, and the direction of a test matters. Ticketing records show the changes someone asked for; version control history and the production system's own change logs show the changes that were actually made. Selecting tickets and tracing each one to production shows whether ticketed changes were approved and tested, but it can never find a change that skipped the ticketing system. To find those, start from the system's record of changes and trace each one back to an approved ticket.

<MultipleChoice>

An IT auditor at Kodiak Corp. suspects that some changes to the general ledger application reach production without going through Kodiak's ticketing system. Kodiak keeps its source code in a version control system, and the production server logs every change deployed to it. Which procedure would best detect changes that bypassed the ticketing system?

- [o] Trace changes in the production change log back to approved tickets
  > A change that skipped the ticketing system still shows up in the production server's own log. Starting there and looking for a matching approved ticket is the direction that can find it.
- Trace a sample of approved tickets forward to changes in production
  > Starting from tickets tests whether ticketed changes were deployed as approved. A change with no ticket can never be selected, so this direction cannot find one.
- Inspect the rollback procedures documented for each ticketed change
  > Rollback procedures matter when a change fails. Reviewing them for ticketed changes says nothing about changes that never had a ticket.
- Ask the developers whether any change has been deployed without a ticket
  > Inquiry alone is weak evidence, and a developer who bypassed the process has little reason to say so.

The population a test starts from decides what it can find. Tickets list the changes that went through the process, so tracing tickets to production tests the authorization and testing of those changes. The production log lists every change that was actually made, so tracing it back to tickets tests completeness: any change with no approved ticket is an exception. To detect changes that bypassed the process, the auditor starts from the production log or the version control history.

</MultipleChoice>

<MultipleChoice>

A new release of Panda Industries' billing application introduced an error in its discount calculation. Panda's developers need to see exactly which lines of source code changed between the last two releases and to restore the earlier version of that code. Which tool supports this most directly?

- [o] A version control system
  > Version control keeps every version of the source code, so developers can compare two versions line by line and reverse a change.
- A change tracking and ticketing system
  > A ticketing system records each change request, its approvals, and its status. It shows that the discount change was requested and approved, not which lines of code changed.
- A test library
  > A test library stores test cases, scripts, and results. It helps confirm that a fix works, but it holds no history of the code.
- A build automation tool
  > Build automation compiles, packages, and deploys code. It deploys whichever version it is given; keeping and comparing versions is the job of version control.

Each change management tool has its own job. Ticketing systems track requests and approvals, version control keeps every version of the source code, test libraries store the tests used for regression and acceptance testing, build automation compiles and deploys, and monitoring tools watch the system after a change. Comparing two releases and reversing a change is what version control is for, and the release's rollback procedure sets out how the restored version goes back into production.

</MultipleChoice>

---

## Environments {/* #environments */}

A controlled process keeps changes in **separate environments** until they are ready:

| Environment | Purpose | Who Has Access |
|---|---|---|
| **Development** | Where developers write and change code | Developers |
| **Staging (test or QA)** | Where changes are tested in conditions that mirror production as closely as possible | Testers and QA staff |
| **Production** | The live system the business uses | End users and authorized operations staff; developers should have **no direct access** |

```mermaid
graph LR
    A["Development"] -->|"Code complete"| B["Staging"]
    B -->|"Tested and<br/>approved"| C["Production"]
```

Keeping these environments separate is a control in its own right. Developers should not be able to change production directly; changes should move from development to staging to production through a controlled promotion step performed by someone other than the developer. Production data should not be copied into development or test environments unless it has been masked or anonymized.

**Example:** At **Polar Inc.**, a developer fixes a billing calculation error in the development environment. The fix is promoted to staging, where the QA team runs it against a set of test cases. Only after the tests pass and the change is approved does the release manager promote it to production. The developer never touches the production system.

:::tip[Exam Tip]

If a scenario says developers have direct access to production, that is a **segregation of duties** deficiency. The fix is to remove that access and have a separate person or team promote approved changes.

:::

<MultipleChoice>

At Kodiak Corp., every change to the billing system starts with a ticket that records the request, the approvals, and the test results. Programmers write each change in the development environment, and the quality assurance team tests it in staging. After the IT manager approves the change, the programmer who wrote it copies it into production. Which weakness does this process show?

- Inadequate authorization of changes
  > The IT manager approves every change before it reaches production. The weakness lies in who moves the change, not in whether it was approved.
- [o] Inadequate segregation of duties
  > The programmer who wrote the change also deploys it, so programmers must have access to production and could deploy code other than the version that was tested and approved.
- Inadequate testing of changes
  > Each change is tested by an independent quality assurance team in staging, the environment meant to mirror production.
- Inadequate change documentation
  > Each ticket records the request, the approvals, and the test results, so the change is documented.

A controlled process separates writing a change from approving it and from moving it into production. Kodiak authorizes, tests, and documents its changes, but the programmer who wrote each change also promotes it, which means programmers can reach the production environment. Nothing then stops a programmer from promoting untested code or changing production directly. The fix is to remove programmers' access to production and have a release manager or operations team, independent of the programmers, promote approved changes.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s developers want realistic data for testing changes to its payroll system. The database administrator copies the full production payroll database, including employees' Social Security numbers and bank account numbers, into the staging environment, where testers and several developers have access. Which control should Polar apply?

- Restrict the staging copy to the testers and remove developers' access
  > Fewer people would see the data, but the testers would still have Social Security and bank account numbers that testing does not need.
- Refresh the staging copy every night so that it matches production
  > A nightly refresh keeps the copy current but exposes even more real data. It does nothing to protect the sensitive fields.
- Log every query that is run against the staging copy
  > Logging records who looked at the data after the fact. It does not keep the numbers out of an environment that does not need them.
- [o] Mask or anonymize the sensitive fields before the data is copied
  > Production data should not be copied into a test environment unless it has been masked or anonymized. Masked records keep testing realistic while the real numbers stay in production.

Keeping development, staging, and production separate is a control in its own right, and it extends to data. A staging environment is built for testing, and more people can reach it than can reach production, so production data should not be copied into it unless it has been masked or anonymized. Polar can still test with realistic data: masked records keep the format and volume of the real ones, with fictitious values in place of the Social Security and bank account numbers.

</MultipleChoice>

---

## Types of Testing {/* #types-of-testing */}

Before a change reaches production, it is tested at increasing levels of scope:

| Test Type | Scope | Purpose |
|---|---|---|
| **Unit testing** | One component or module | Confirms each piece works on its own |
| **Integration testing** | Components working together | Confirms the pieces work correctly when combined |
| **System testing** | The entire system | Confirms the complete system meets its specifications |
| **Acceptance testing** | The business requirements | Confirms the system meets users' needs; usually the last step before deployment |

**Regression testing** reruns earlier tests after a change to confirm that the change did not break something that used to work.

<MultipleChoice>

Polar Inc. changes the sales tax calculation in its billing system. Before the change is released, the quality assurance team reruns the full set of billing test cases the system passed last quarter, including invoice numbering, discounts, and credit memos, to confirm that features unrelated to the tax change still work. Which type of testing is this?

- Unit testing
  > Unit testing checks one component on its own, such as the new tax calculation. Rerunning the whole set of earlier test cases goes well beyond one unit.
- Acceptance testing
  > Acceptance testing confirms that the system meets users' business requirements, usually as the last step before deployment. Its purpose is not to look for features the change broke.
- [o] Regression testing
  > Regression testing reruns earlier tests after a change to confirm that the change did not break something that used to work.
- Integration testing
  > Integration testing checks that components work correctly when combined. The purpose here is to confirm that existing features still work after a change.

Testing moves from unit to integration to system to acceptance testing as its scope widens. Regression testing is different in kind: it can be run at any of those levels, and it reruns tests the system has already passed to confirm that a change did not break existing features. Rerunning the full billing test set after a tax change is regression testing. Test libraries keep these test cases so they can be rerun after every change.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s developers have rewritten the sales tax module of its billing system and tested the module on its own. Next, the quality assurance team checks whether the module passes each invoice's tax amount correctly to the accounts receivable and general ledger modules. Which type of testing is the quality assurance team performing?

- Unit testing
  > Unit testing checks one component on its own, which the developers have already done. The team is now checking how components work together.
- [o] Integration testing
  > Integration testing confirms that components work correctly when combined, such as a tax amount passing from one module to the next.
- System testing
  > System testing checks the entire system against its specifications. This test focuses on the connections between three modules.
- User acceptance testing
  > Acceptance testing confirms that the system meets users' business requirements, usually as the last step before deployment. This test checks how modules pass data to each other.

Testing widens in scope as a change moves toward production: unit testing checks one component, integration testing checks components working together, system testing checks the entire system against its specifications, and acceptance testing confirms that the system meets users' needs. A tax amount handed from the billing module to receivables and the ledger is a question of integration, because each module can work correctly alone and still pass the wrong figure to the next.

</MultipleChoice>

---

## System Conversion Approaches {/* #system-conversion-approaches */}

When an organization replaces a system, it must decide how to move from the old one to the new one. The approaches trade risk against cost:

| Approach | How It Works | Risk | Cost |
|---|---|---|---|
| **Direct (cutover)** | The old system is turned off and the new one goes live at once | **Highest**: nothing to fall back on if the new system fails | Lowest |
| **Parallel** | Both systems run side by side for a period, and their results are compared | **Lowest**: the old system remains as a fallback | Highest: two systems and duplicate work |
| **Pilot** | The new system goes live for one group or location first, then everywhere | **Moderate**: problems are contained, though some may surface only at full rollout | Moderate |
| **Phased** | The new system is introduced in stages, such as one module at a time | **Moderate**: each stage limits exposure | Moderate |

**Example:** **Kingfisher Industries** is replacing its legacy accounting system with a new ERP platform. Because the financial statements depend on it, management runs the two systems in **parallel** for three months, comparing outputs, before retiring the old system.

<MultipleChoice>

Panda Industries is replacing the inventory system at its five plants. It installs the new system, with all of its modules, at one plant, where the old system is shut down, and runs it there for two months. Once the problems found there are fixed, Panda rolls the new system out to the other four plants and retires the old one. Which conversion approach is Panda using?

- Direct cutover
  > A direct cutover switches every location from the old system to the new one at once. Panda limited the first rollout to one plant.
- Parallel conversion
  > In a parallel conversion, the old and new systems run side by side on the same work and their results are compared. At the first plant, Panda shut the old system down.
- Phased conversion
  > A phased conversion introduces the new system in stages by function, such as one module at a time. Panda installed every module at once, at one location.
- [o] Pilot conversion
  > A pilot conversion puts the new system into use for one group or location first, then everywhere. The first plant was Panda's pilot.

The four approaches differ in how much is exposed at once. A direct cutover switches everything at once, the riskiest approach. A parallel conversion runs both systems side by side, the safest and most expensive. A phased conversion introduces the system in stages, such as one module at a time, and a pilot conversion introduces it for one group or location first. Panda's approach is a pilot: problems surface at one plant, where they can be fixed before the other four depend on the system. The distinction to remember is that a pilot limits where the new system goes live, and a phased conversion limits which parts of it go live.

</MultipleChoice>

---

## Patch Management {/* #patch-management */}

**Patch management** is the process of finding, testing, and applying patches: vendor updates that fix bugs, close security vulnerabilities, or add features. Unpatched systems are a favorite target of attackers, so patch management sits at the intersection of change management and security. The process typically runs:

1. **Monitoring** vendor releases and security advisories for new patches.
2. **Prioritizing** each patch by the severity of the vulnerability and the importance of the affected systems.
3. **Testing** the patch in a non-production environment to make sure it does not break anything.
4. **Scheduling** deployment for a window that limits disruption.
5. **Deploying** the patch to production.
6. **Validating** that the patch installed correctly and the system works, and monitoring the system afterward for unexpected effects.
7. **Documenting** what was patched, where, and with what result.

A critical vulnerability that attackers are already exploiting may justify the emergency change process described next, which shortens testing. Even then, the change should be documented and reviewed after deployment.

<MultipleChoice>

Grizzly Inc.'s patch procedure requires IT to watch vendor advisories, rank each patch by the severity of the vulnerability and the importance of the systems affected, test it in staging, schedule a deployment window, deploy it to the production servers, and close the ticket. Three weeks after IT deployed a critical security patch to all 40 production servers and closed the ticket, a vulnerability scan shows that the patch failed to install on 6 of them. Which step is missing from Grizzly's procedure?

- Monitoring vendor releases and security advisories
  > Grizzly watches vendor advisories, which is how it found the patch. The failure came after deployment.
- Prioritizing the patch by severity and system importance
  > Grizzly ranks each patch, and it treated this one as critical and deployed it to every production server.
- Testing the patch in a non-production environment
  > Testing in staging checks that a patch does not break anything before it is deployed. It cannot show that the patch later failed to install on 6 servers.
- [o] Validating the installation after deployment
  > Validation confirms that the patch installed correctly and the system works. Closing the ticket with no such check left 6 servers exposed for three weeks.

Patch management runs from monitoring and prioritizing through testing, scheduling, deploying, validating, and documenting. Grizzly's procedure stops at deployment, so nothing confirmed that the patch actually installed. A check after deployment, such as a scan or a report from the patching tool showing the patch level of each server, would have found the 6 failures at once, and documenting what was patched, where, and with what result would have shown that the job was not finished.

</MultipleChoice>

---

## Emergency Changes {/* #emergency-changes */}

Some changes cannot wait for the normal cycle: a production failure in the middle of month-end close, or a flaw that attackers are actively exploiting. A sound policy allows for these without letting "emergency" become a back door around the controls. It defines what qualifies as an emergency and who may authorize one, often a designated manager who can approve by phone. It grants any access needed to fix production through a temporary, logged emergency account (sometimes called a firefighter or break-glass account) rather than standing developer access. And it requires every emergency change to be documented, tested, and formally approved after the fact within a set period, such as the next business day, with a review of whether it was a genuine emergency.

To test the design, the auditor inspects the emergency change policy for these elements. To test operation, the auditor obtains the list of emergency changes for the period and, for a sample, inspects the after-the-fact approval, testing, and review, and compares the emergency account's activity log with the change tickets. A high share of changes labeled "emergency" is a warning sign in itself.

**Example:** At **Panda Industries**, 30 of the year's 120 production changes were logged as emergencies. For 8 of the 30, no one approved the change after the fact, and the emergency account was used for work that had no ticket at all. Its policy contains all of these elements, but it was not followed: these are operating deviations, and the 25% emergency rate suggests the emergency process is being used to skip normal review.

<MultipleChoice>

Bear Co.'s emergency change policy lets an on-call manager approve an urgent production fix by phone, gives the developer a temporary, logged emergency account, and requires documented testing and formal approval of each emergency change by the next business day. An IT auditor wants to test whether the policy operated during the year. Which procedure provides the best evidence?

- [o] Inspect next-day testing and approval for a sample of the year's emergency changes
  > Selecting from the population of emergency changes and inspecting the after-the-fact testing and approval for each shows whether the policy was followed over the period.
- Inspect the policy to confirm that it contains every element a sound emergency policy needs
  > Inspecting the policy tests its design. It shows what should happen, not whether anyone followed it during the year.
- Ask the on-call managers how they decide whether a change qualifies as an emergency
  > Inquiry alone does not show what actually happened, because people describe a process the way it is supposed to work.
- Inspect approvals before deployment for a sample of the year's normal change tickets
  > Normal changes follow a different process. Testing them says nothing about whether emergency changes received their after-the-fact testing and approval.

Testing design asks whether the policy, if followed, would control emergency changes; testing operation asks whether it was followed. For operation, the auditor obtains the complete list of emergency changes for the period, selects a sample, and inspects the testing, approval, and review performed after each one, and compares the emergency account's activity log with the change tickets to find emergency work with no ticket at all. Inspecting the policy tests only design, inquiry alone is not enough evidence, and a sample of normal changes comes from the wrong population.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s emergency change policy defines what counts as an emergency, names the managers who may approve one by phone, and requires documented testing and formal approval of each emergency change by the next business day. So that urgent fixes are never delayed, every developer keeps permanent update access to the production system. Which change would best correct the policy's design?

- Require written approval from two managers before any emergency fix
  > An emergency cannot wait for written sign-offs, which is why approval by phone, documented the next business day, is acceptable. The weakness is the developers' standing access.
- Require approval after the fact on the same day, not the next
  > A shorter deadline tightens the follow-up, but every developer could still change production at any time, emergency or not.
- [o] Use a temporary, logged emergency account for production access
  > A sound policy grants the access an emergency fix needs through a temporary, logged account rather than standing developer access, so the access exists only during an emergency and every use is recorded.
- Review a sample of the year's emergency changes at year-end
  > Reviewing a sample tests whether the policy was followed. It does not change a design that leaves every developer able to change production.

A sound emergency change policy defines what qualifies as an emergency, says who may authorize one, grants access through a temporary, logged emergency account (a firefighter or break-glass account), and requires documentation, testing, and formal approval after the fact. Grizzly's policy has every element but one. Permanent developer access to production is a segregation of duties weakness that lets any developer change production with no emergency at all, and replacing it with an emergency account closes that back door.

</MultipleChoice>

---

## Configuration Parameters {/* #configuration-parameters */}

Much of a system's behavior is controlled not by code but by **configuration parameters**: settings chosen when the software is installed and adjusted afterward. In an ERP system these include the tolerance allowed in a three-way match, the dollar threshold that requires a second approval, password length and lockout rules, and which fields are mandatory. Changing one setting can switch a control on or off for every transaction, whether the software was developed in-house or bought from a vendor.

The blueprint asks you to test controls over how these parameters are **selected, implemented, maintained, and monitored**. A sound design documents the approved settings in a baseline configuration, restricts who can change them, routes every change through the change management process, and periodically compares the live settings with the baseline (often with an automated tool that flags differences). To test the design and implementation, you would inspect the documented baseline, inspect the system's access settings to see who can change parameters, compare a sample of live settings with the baseline, and trace a recent parameter change back to an approved change request.

**Example:** **Bear Co.**'s ERP system is supposed to block payment of any invoice that differs from its purchase order by more than 2%. The auditor finds the tolerance set at 20%, changed six months ago by an administrator with no change ticket. The control over configuration parameters failed, and every payment since then went through a much weaker match than management intended.

<MultipleChoice>

Polar Inc.'s ERP system blocks payment of any invoice that differs from its purchase order by more than 2%. Management records that tolerance in a baseline configuration, allows only two system administrators to change parameters, and requires an approved change request for every parameter change. Polar's controller wants a control that would detect it if the tolerance were changed without approval. Which control best meets that need?

- Requiring an approved change request before any parameter is changed
  > This requirement is preventive and already in place. An administrator who changes the tolerance without a request leaves nothing for it to catch.
- [o] Comparing the live settings with the approved baseline every week
  > A periodic comparison with the baseline is detective: any change to the tolerance, approved or not, shows up as a difference to investigate.
- Limiting the ability to change parameters to two system administrators
  > Restricting access is preventive and already in place. It narrows who could make the change, but it would not reveal one of the two administrators making it.
- Documenting the approved tolerance in a baseline configuration
  > The baseline is the reference point a detective comparison needs, but writing it down does not by itself reveal a change to the live setting.

Controls over configuration parameters combine prevention and detection. Restricting who can change parameters and requiring an approved change request make an unauthorized change less likely, but they cannot reveal one that happens anyway. Comparing the live settings with the documented baseline, often with an automated tool, catches any difference, and tracing each difference to an approved change request separates authorized changes from unauthorized ones.

</MultipleChoice>

---

## Testing Change Control Policies {/* #testing-change-control-policies */}

The blueprint asks you to test the design and implementation of change control policies. These are the policies to look for and the questions to ask about each:

| Policy | What to Test |
|---|---|
| **Acceptance criteria** | Are there defined criteria a change must meet before it is promoted? |
| **Authorization** | Is each change approved by an appropriate person before deployment? |
| **Code review** | Does someone other than the developer review the code? |
| **Testing** | Are the required tests performed and their results documented? |
| **Logging and monitoring** | Are changes logged, and is the system monitored after deployment? |
| **Segregation of duties** | Is the person who writes a change different from the person who approves and deploys it? |
| **Access restrictions** | Is the ability to change production limited to authorized people? |

<MultipleChoice>

Bear Co.'s change control policy requires the application owner to approve each change to the billing application before it is deployed to production. An IT auditor selects 25 changes made during the year. Every ticket carries the owner's approval, and every change passed its tests in staging. For 6 of the 25, however, the approval is dated two to five days after the change was deployed. None of the 6 was logged as an emergency change. How should the auditor evaluate the 6 changes?

- No exceptions, because every sampled change was approved and tested
  > The policy requires approval before deployment. An approval signed after the change is already live did not authorize it; it only acknowledged it.
- No exceptions, because after-the-fact approval is allowed for urgent fixes
  > After-the-fact approval is acceptable only for genuine emergencies under the emergency change process. None of the 6 changes was logged as an emergency.
- Exceptions in testing, because the changes were tested before approval
  > Testing a change before it is approved is the normal order. Each change passed its tests, so testing is not where these changes failed.
- [o] Exceptions in authorization, because approval must precede deployment
  > For 6 changes the approval came after deployment, so they reached production without authorization. Each is an exception in the authorization control.

The authorization policy asks whether each change was approved by an appropriate person before deployment. Comparing the approval date with the deployment date is part of testing that control: an approval dated after deployment means the change went live unauthorized, even though someone signed off later. Only a genuine emergency change, handled under the emergency policy, may be approved after the fact.

</MultipleChoice>

### Continuous Integration and Continuous Deployment (CI/CD) {/* #continuous-integration-and-continuous-deployment-cicd */}

Many organizations now use **continuous integration (CI)**, in which developers merge code into a shared repository frequently and each merge triggers automated builds and tests, and **continuous deployment (CD)**, in which code that passes the automated tests is released to production automatically. Changes may go live many times a day with no person pressing a button.

The control objectives do not change, but the controls move into the pipeline:

- **Authorization moves earlier.** With no manual release step, approval usually happens when the code is merged: the repository is set so that a change cannot be merged until someone other than the author has reviewed and approved it.
- **Automated tests become gates.** The pipeline must stop any change that fails a required test, and no one should be able to skip a gate.
- **The pipeline itself is protected.** Whoever can edit the pipeline's configuration can remove its gates, so changes to the pipeline need the same control as changes to code.
- **The trail is complete.** The pipeline should log every build, test result, approval, and deployment.

**Example:** **Illini Security** runs automated unit and integration tests on every commit and deploys automatically when they pass. That design can be acceptable. The deficiency the auditor finds is that developers can merge their own code into the main branch without anyone else's review, so no independent person authorizes any change before it reaches production.

<MultipleChoice>

Kodiak Corp. deploys its billing application through a CI/CD pipeline. A change cannot be merged into the main branch until a developer other than its author approves it, and the pipeline deploys a change to production only if it passes the automated unit, integration, and regression tests. Deployments happen several times a day. The auditor learns that all 30 developers can edit the pipeline's configuration file and that edits to the file need no review. Which risk does this create most directly?

- [o] A developer could disable a gate and deploy an unreviewed change
  > Whoever can edit the pipeline's configuration can remove its review or test gates. With no review of those edits, any developer could switch off the controls and push code straight to production.
- Changes are approved by other developers rather than by an IT manager
  > Review and approval by someone other than the author is the independent authorization CI/CD relies on. It need not come from a manager.
- Changes reach production with no manual release step by operations staff
  > Automatic deployment of changes that pass the gates is an acceptable design. The controls move into the pipeline rather than a person pressing a button.
- Changes are deployed many times a day, too often to be tested
  > Every change is tested automatically before it can deploy, so frequent deployment is not itself a weakness.

In a CI/CD pipeline the control objectives stay the same, but the controls are built into the pipeline: independent review before merge and automated tests as gates that cannot be skipped. That makes the pipeline's own configuration a control point. If anyone can edit it without review, the gates can be removed, so changes to the pipeline need the same independent review as changes to code.

</MultipleChoice>

### Walking Through the Change Management Process {/* #walking-through-the-change-management-process */}

A walkthrough selects one change and follows it through the whole process to see whether the documented policy was followed:

1. **Select a change** from the change tracking system.
2. **Read the change request.** Was it documented and justified?
3. **Check authorization.** Did an appropriate person approve it before deployment?
4. **Check testing.** Were the required tests performed and their results kept?
5. **Check the environments.** Did the change move from development through staging to production?
6. **Check deployment.** Was it deployed by an authorized person other than the developer?
7. **Check monitoring.** Was the system watched after the change?
8. **Compare** what you observed with the documented policy.

Any difference between the observed procedure and the documented policy is a deviation to report.

Know what a walkthrough can and cannot show. Following one change through the process shows that the controls are implemented as documented. It does not show that they operated throughout the period, which takes a sample of changes drawn from across the period, or that no change bypassed the process, which takes a population drawn from the production system's own log of changes (see [Tools and Documentation](#tools-and-documentation)).

<MultipleChoice>

An IT auditor at Polar Inc. selects one change to the payroll application from the change tracking system. She follows it from the request through the application owner's approval, testing in staging, deployment by the release manager, and monitoring after deployment. Every step agrees with Polar's documented change control policy. What does this walkthrough allow the auditor to conclude?

- Polar's change controls operated effectively throughout the year
  > One change cannot show how the controls operated over a period. That takes a sample of changes drawn from across the year.
- [o] Polar's change controls have been implemented as documented
  > Following one change through every step and finding that each agrees with the policy shows that the documented controls are in place.
- No change reached production during the year without a ticket
  > The change was selected from the tracking system, so the walkthrough looked only at a change that went through it. Finding changes that bypassed the process takes the production system's own log.
- The developer who wrote the change has no access to production
  > Seeing the release manager deploy this change shows who deployed it, not who could. The auditor would need to inspect the access settings for the production environment.

A walkthrough traces one transaction, here one change, through the process and compares what happens with the documentation. It is the usual way to confirm that controls are implemented, and it helps the auditor understand the process and spot design gaps. It is not a test of operating effectiveness, which needs a sample from the whole period, and it says nothing about changes that never entered the tracking system or about who else could reach production.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Purpose | Changes must be authorized, tested, documented, segregated, and reversible |
| Tools and documentation | Ticketing, version control, test libraries, build automation, monitoring, baselines, rollback procedures |
| Environments | Development, staging, and production stay separate; developers do not change production |
| Testing | Unit, integration, system, and acceptance testing, plus regression testing |
| Conversion approaches | Direct (highest risk), parallel (lowest risk), pilot, and phased |
| Patch management | Monitor, prioritize, test, schedule, deploy, validate, document |
| Emergency changes | Defined criteria, temporary logged access, and documented approval and testing after the fact |
| Configuration parameters | Baseline the settings, restrict changes, route them through change management, and monitor for drift |
| CI/CD | Independent review before merge, test gates that cannot be bypassed, a protected pipeline, and a full log |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.** is replacing its payroll system. Because payroll errors would affect every employee, the HR director wants the lowest-risk conversion approach. Which approach should Bear Co. use, and why?

2. **Bear Co.** deploys its accounting application through a CI/CD pipeline that runs automated unit tests only. A developer's change passed the unit tests but contained a calculation error that was not found until month-end close. No one other than the developer reviewed the change. What change control weaknesses does this show?

3. During a walkthrough at **Polar Inc.**, you see that the person who developed a change to the inventory module also approved it and deployed it to production. What control deficiency is this?

:::tip[Answers]

1. **Parallel conversion.** Running the old and new payroll systems side by side lets Bear Co. compare results before retiring the old system, and it keeps a fallback if the new system fails.

2. Two weaknesses. **Testing was inadequate:** unit tests check components in isolation and missed a calculation error that integration, system, or acceptance testing would have been designed to catch. **There was no independent authorization:** no one other than the developer reviewed or approved the change before it reached production.

3. A **segregation of duties** deficiency. Developing, approving, and deploying a change should be split among different people so that no one person can put an unauthorized or untested change into production.

:::
