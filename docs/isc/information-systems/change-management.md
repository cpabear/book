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

---

## Configuration Parameters {/* #configuration-parameters */}

Much of a system's behavior is controlled not by code but by **configuration parameters**: settings chosen when the software is installed and adjusted afterward. In an ERP system these include the tolerance allowed in a three-way match, the dollar threshold that requires a second approval, password length and lockout rules, and which fields are mandatory. Changing one setting can switch a control on or off for every transaction, whether the software was developed in-house or bought from a vendor.

The blueprint asks you to test controls over how these parameters are **selected, implemented, maintained, and monitored**. A sound design documents the approved settings in a baseline configuration, restricts who can change them, routes every change through the change management process, and periodically compares the live settings with the baseline (often with an automated tool that flags differences). To test the design and implementation, you would inspect the documented baseline, inspect the system's access settings to see who can change parameters, compare a sample of live settings with the baseline, and trace a recent parameter change back to an approved change request.

**Example:** **Bear Co.**'s ERP system is supposed to block payment of any invoice that differs from its purchase order by more than 2%. The auditor finds the tolerance set at 20%, changed six months ago by an administrator with no change ticket. The control over configuration parameters failed, and every payment since then went through a much weaker match than management intended.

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

### Continuous Integration and Continuous Deployment (CI/CD) {/* #continuous-integration-and-continuous-deployment-cicd */}

Many organizations now use **continuous integration (CI)**, in which developers merge code into a shared repository frequently and each merge triggers automated builds and tests, and **continuous deployment (CD)**, in which code that passes the automated tests is released to production automatically. Changes may go live many times a day with no person pressing a button.

The control objectives do not change, but the controls move into the pipeline:

- **Authorization moves earlier.** With no manual release step, approval usually happens when the code is merged: the repository is set so that a change cannot be merged until someone other than the author has reviewed and approved it.
- **Automated tests become gates.** The pipeline must stop any change that fails a required test, and no one should be able to skip a gate.
- **The pipeline itself is protected.** Whoever can edit the pipeline's configuration can remove its gates, so changes to the pipeline need the same control as changes to code.
- **The trail is complete.** The pipeline should log every build, test result, approval, and deployment.

**Example:** **Illini Security** runs automated unit and integration tests on every commit and deploys automatically when they pass. That design can be acceptable. The deficiency the auditor finds is that developers can merge their own code into the main branch without anyone else's review, so no independent person authorizes any change before it reaches production.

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
