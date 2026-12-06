---
uid: isc-security-testing
---

# Security Testing

A security policy on paper proves little. The question for a CPA is whether the controls it describes are suitably designed and actually work. **Security testing**, in the blueprint's sense, is the work a CPA does to answer that question: understanding how an entity builds security awareness, walking through its security procedures, documenting what testing finds, and detecting deficiencies against the Trust Services Criteria in a SOC 2® engagement.

This chapter takes those tasks in turn: evaluating a security awareness training program, writing up findings for a security assessment report, and performing walkthroughs of IT security procedures. It then shows how a CPA uses the entity's own vulnerability scans and penetration tests as evidence, and ends with evaluating security controls in a SOC 2® engagement. The tasks are tested at the Application and Analysis levels, so expect scenarios that ask what procedure to perform or how to classify a finding.

---

## Security Awareness Training Programs {/* #security-awareness-training-programs */}

People are the target of most social engineering attacks, so a **security awareness training program** is one of the main ways an entity reduces human risk. It teaches personnel about threats, explains the entity's policies, and models the behavior expected of them. In SOC 2® terms, it is part of how the entity communicates information to support internal control.

### What an Effective Program Includes {/* #what-an-effective-program-includes */}

| Element | Description |
|---|---|
| **Content** | Phishing recognition, password practices, data handling, physical security, incident reporting, acceptable use |
| **Delivery** | Online courses, live sessions, videos, short refreshers, newsletters |
| **Frequency** | Training at onboarding plus regular refreshers (at least annually, more often for high-risk roles) |
| **Role-specific content** | Extra training for higher-risk roles, such as finance staff who can send wire transfers |
| **Participation tracking** | Records of who completed which training and when, and test scores |
| **Phishing simulations** | Fake phishing emails that test whether people recognize and report them |
| **Metrics** | Completion rates, simulation click rates, reporting rates, and trends over time |

<MultipleChoice>

Panda Industries' security awareness program has every new hire complete an online course in the first week. Accounts payable staff, who can change vendor bank details, also take a module on payment fraud. Panda records who completed each course and their quiz scores, and each quarter it sends all staff a simulated phishing email and reports the click rate to management. Employees who joined three years ago have had no security training since their first week. Which element of an effective program is Panda missing?

- Participation tracking of who completed which training
  > Panda records each person's completions and quiz scores, so participation is tracked.
- [o] Regular refresher training after onboarding
  > Training at onboarding should be followed by refreshers at least annually, and more often for high-risk roles. Employees hired three years ago have had none since their first week.
- Role-specific content for higher-risk roles
  > Accounts payable staff, the role that can change vendor bank details, get an extra module on payment fraud.
- Phishing simulations with metrics reported to management
  > Panda runs a simulation every quarter and reports the click rate, so it has both.

An effective program trains people at onboarding and then regularly, at least annually and more often for high-risk roles, because threats change and people forget. Panda has the other elements: role-specific content for accounts payable, records of completions and scores, and quarterly simulations with a metric reported to management. What it lacks is frequency. Once the first-week course is done, nothing brings employees back, so long-serving staff never see current tactics. Panda should add an annual refresher for everyone.

</MultipleChoice>

### Procedures to Understand and Evaluate the Program {/* #procedures-to-understand-and-evaluate-the-program */}

To understand how the entity communicates security knowledge, and whether the program works, the CPA can:

1. **Inspect the training materials** to see whether they match the entity's policies and address current threats.
2. **Inspect completion records** to see whether everyone required (including contractors) finished on time.
3. **Analyze phishing simulation results** and their trend; falling click rates and rising reporting rates suggest the program is working.
4. **Interview personnel** to gauge what they actually know.
5. **Observe behavior**, such as locked screens, badge use, and clean desks, to see whether practice matches training.

<MultipleChoice>

Illini Entertainment requires every employee to complete security awareness training each year and runs a phishing simulation every quarter. Management asks a CPA whether the program is actually changing how employees respond to phishing emails. Which procedure would provide the most relevant evidence?

- Inspecting the training materials for coverage of current phishing tactics
  > The materials show whether the content is relevant and current, which matters, but not whether employees act differently after taking the training.
- Inspecting completion records for the most recent annual training cycle
  > Completion records show participation. Employees can finish every module and still click on a phishing link.
- [o] Analyzing the trend in simulation click rates and reporting rates
  > The simulations measure what employees actually do with a phishing email. Click rates that fall and reporting rates that rise over successive quarters are direct evidence that behavior is changing.
- Reading the security awareness policy and the annual training schedule
  > The policy and schedule show how the program is designed to work. They say nothing about how employees behave.

Each procedure answers a different question. Inspecting materials tests content, completion records test participation, and the policy shows design. Only the simulation results measure behavior, and the trend matters more than any single result: a program that works shows fewer clicks and more reports over time. A flat or rising click rate would point to stale content, missing role-specific training, or no follow-up with repeat clickers.

</MultipleChoice>

### Common Deficiencies {/* #common-deficiencies */}

| Deficiency | Why It Matters |
|---|---|
| Not all personnel complete training | Untrained people are easier targets for social engineering |
| Content is not updated | People do not recognize new tactics, such as convincing AI-generated phishing |
| One-size-fits-all content | Role-specific risks, such as payment fraud aimed at finance staff, go unaddressed |
| No follow-up on repeated simulation failures | Repeat clickers keep putting the entity at risk |
| No tracking of completion or results | The entity cannot show that the program operates |

**Example:** **Bear Co.** holds annual security training but runs no phishing simulations. During a SOC 2® examination, the service auditor finds that 15% of employees did not complete the most recent training cycle. The incomplete training is an operating deviation from Bear Co.'s own training requirement. The absence of any way to test whether employees can spot phishing is a weakness in the program's design that the auditor would evaluate as well.

<MultipleChoice>

All of Grizzly Inc.'s employees take the same annual online security course, and this year every employee finished it. Grizzly's quarterly phishing simulations, sent to all staff, show the click rate falling from 18% to 4% during the year. In the same year, two accounts payable clerks paid fake invoices after receiving emails that appeared to come from a long-time supplier announcing new bank details. Which deficiency in the training program do these facts most likely point to?

- [o] No role-specific content for staff who make payments
  > The general course and simulations are working for staff overall, but the loss came from payment fraud aimed at finance staff, a role-specific risk that one-size-fits-all content leaves unaddressed.
- Not all personnel complete the required training
  > Every employee finished the course this year, so incomplete training does not explain the loss.
- Phishing simulation results are not tracked over time
  > Grizzly can report its click rate for each quarter, so results are tracked, and the trend is improving.
- Repeat clickers in simulations get no follow-up
  > Nothing suggests the clerks clicked on simulations, and the fraud did not rely on a link or attachment. It asked them to change payment details, which needs a different defense.

A training program can look healthy on its overall metrics and still miss the risks of particular roles. Finance staff who can change vendor bank details or send payments face business email compromise and fake invoice schemes that a general course covers only briefly. Effective programs add role-specific training for higher-risk roles, here including the procedure of calling the vendor back at a number already on file before changing payment details.

</MultipleChoice>

<MultipleChoice>

In Kodiak Corp.'s SOC 2® Type 2 examination, the service auditor evaluates Kodiak's security awareness program. Kodiak's policy requires every employee to complete security training each year, and the auditor finds that 9 of 60 sampled employees did not complete the Year 2 training. The auditor also finds that Kodiak runs no phishing simulations and has no other way to test whether employees can recognize phishing. How should the auditor classify the incomplete training and the lack of any test of employees, respectively?

- Design deficiency; design deficiency
  > The annual training requirement is suitably designed. Employees who skipped it failed to follow the rule; the rule itself is not the problem.
- Design deficiency; operating deviation
  > This reverses the two. A requirement that some employees skipped is a failure in operation, and a program with no means of testing employees has a gap in its design.
- Operating deviation; operating deviation
  > No simulation control exists that could have failed to operate. When a needed element is missing altogether, the problem is design.
- [o] Operating deviation; design deficiency
  > The training requirement is suitable but was not followed for 9 employees, an operating deviation. Having no way to test whether employees recognize phishing is a weakness in the program's design.

Ask of each finding whether the program would work if everyone did what it requires. Kodiak's annual training requirement would, so the 9 employees who missed it (15% of the sample) are operating deviations from a suitable design. No amount of faithful training, though, tells Kodiak whether employees can actually spot a phishing email, so a program without simulations or another test cannot measure behavior. That missing element is a design weakness the auditor evaluates along with the deviations.

</MultipleChoice>

---

## Security Assessment Reports {/* #security-assessment-reports */}

A **security assessment report** documents the issues, findings, and recommendations that come out of testing security controls. The blueprint asks you to provide input into one, so know its structure and how to write up a finding.

| Section | Purpose |
|---|---|
| **Executive summary** | A short overview of scope, approach, and key findings for management |
| **Scope and objectives** | The systems, controls, and criteria evaluated |
| **Findings** | Each issue observed, linked to the control or criterion it relates to |
| **Risk rating** | The severity of each finding, based on impact and likelihood |
| **Recommendations** | Suggested actions to fix each issue |

Each finding should answer five questions, a structure that will be familiar from internal audit:

| Element | Question | Example |
|---|---|---|
| **Condition** | What did we find? | "3 of 25 sampled quarterly access reviews were not completed on time" |
| **Criteria** | What should have happened? | "Policy requires each access review to be completed within 30 days after quarter-end" |
| **Cause** | Why did it happen? | "The review tool sends no reminders to department managers" |
| **Effect** | What is the risk? | "Inappropriate access may go unnoticed, increasing the risk of unauthorized activity" |
| **Recommendation** | What should be done? | "Add automated reminders and escalate overdue reviews to the CISO" |

Organizations rate severity with their own scales. A typical scheme rates a finding **critical** when a key control is missing or wholly ineffective and the risk is immediate, **high** when a significant weakness could lead to serious harm if exploited, **medium** when a control works only partly, and **low** for minor improvements. Each rating usually carries an expected remediation timeline.

**Example:** Testing at **Polar Inc.** finds that its intrusion detection system has not received new threat signatures in six months. The write-up reads: *Condition:* IDS signatures are six months out of date. *Criteria:* Policy requires monthly signature updates. *Cause:* The administrator responsible left the company and the task was never reassigned. *Effect:* The IDS may miss attacks that use recently discovered techniques. *Rating:* High. *Recommendation:* Assign the task to a role rather than a person, and automate signature updates with alerts on failure.

<MultipleChoice>

A CPA testing Bear Co.'s access controls drafts a finding for a security assessment report. The finding states that 4 of 25 sampled employees who left Bear during the year kept access to its customer database for more than 30 days, that Bear's policy requires access to be removed within one business day, and that HR does not notify IT when employees leave. The next sentence reads: "Former employees could read or export customer data after they leave, increasing the risk of data theft." Which element of the finding does this sentence state?

- Cause
  > The cause explains why the problem happened. In this finding, that is HR's failure to notify IT when employees leave.
- Condition
  > The condition is what the CPA found: 4 of 25 former employees kept access for more than 30 days.
- Criteria
  > The criteria are what should have happened: policy requires access to be removed within one business day.
- [o] Effect
  > The sentence describes the risk that results from the condition, what could go wrong because access stayed open, so it states the effect.

A finding in a security assessment report answers five questions: what was found (condition), what should have happened (criteria), why it happened (cause), what the risk is (effect), and what should be done (recommendation). The quoted sentence states the risk, so it is the effect. The finding would go on to a recommendation, such as an automated workflow that sends each departure from HR to IT, and a risk rating.

</MultipleChoice>

### Writing Recommendations {/* #writing-recommendations */}

A recommendation should fix the **cause** of a finding, not just its condition. Correcting the instances found, such as removing four former employees' access, clears the condition for now, but if the cause is left in place, the same finding turns up at the next test. A useful recommendation names a specific action, suggests who should own it, fits the risk rating, and, where possible, replaces a step that depends on someone remembering with one the system enforces or monitors. In the Polar Inc. example above, "update the signatures" fixes the condition; "assign the task to a role and automate updates with alerts on failure" fixes the cause.

Management decides what to do. Its response to each finding (the action it will take, who owns it, and a target date) is usually recorded beside the finding, and open items are tracked until they are fixed or the risk is formally accepted.

<MultipleChoice>

A CPA testing Panda Industries' network controls finds that 6 of 25 sampled firewall rule changes were made without the security manager's approval that policy requires. Every network engineer can change firewall rules directly, and the ticketing system where approvals are recorded is not connected to the firewall, so approval is a step the engineers must remember to seek. Which recommendation best addresses the cause of the finding?

- Have the security manager review and approve the six changes after the fact
  > Reviewing the six changes deals with the condition, the changes already made. Engineers could still skip approval on the next change.
- Send the network engineers a reminder of the approval requirement
  > A reminder still leaves approval to memory, which is the cause. It may help for a while, but nothing would stop the next unapproved change.
- [o] Allow rule changes only through a workflow that requires prior approval
  > The cause is that engineers can change rules with no check that approval was obtained. A workflow that will not apply a change until it is approved removes that cause.
- Raise the finding's risk rating from high to critical
  > The risk rating tells management how urgent the finding is. Changing it does nothing about why changes go unapproved.

A finding's recommendation should address its cause. Here the condition (unapproved changes) arises because the firewall lets engineers change rules freely and approval depends on memory. Approving the six changes after the fact clears the condition only for now, and a reminder or a higher rating leaves the cause in place. Restricting changes to an approval workflow, ideally with the engineers' direct access removed, turns a step people must remember into one the system enforces.

</MultipleChoice>

<MultipleChoice>

A CPA's security assessment report for Grizzly Inc. includes a finding, rated medium, that the laptops Grizzly's sales staff carry are not encrypted, and recommends encrypting them. Management responds that it will not encrypt the laptops this year because the sales team will switch to company tablets next year, and the CIO formally accepts the risk in writing. How should the finding be handled?

- [o] Record management's response and treat the risk as accepted
  > Management decides what to do. Its response is recorded beside the finding, and once management formally accepts the risk, the finding no longer needs to be tracked as an open item.
- Remove it from the report, since management will not act on it
  > The finding stays in the report. Management's decision is recorded beside it, not in place of it.
- Keep it open until the laptops have been encrypted
  > Open items are tracked until they are fixed or the risk is formally accepted. The CIO's written acceptance resolves the finding without the fix.
- Lower its rating to low to match management's decision not to act
  > The rating reflects the finding's impact and likelihood. Deciding not to act does not make the risk any smaller.

A recommendation is the CPA's advice, and management decides what to do with it. Management's response to each finding (the action it will take, who owns it, and a target date, or a decision to accept the risk) is usually recorded beside the finding, and open items are tracked until they are fixed or the risk is formally accepted. Grizzly's CIO accepted the risk in writing, so the finding stays in the report with that response and is no longer tracked as open. Its medium rating still describes the risk.

</MultipleChoice>

---

## Walkthroughs of IT Security Procedures {/* #walkthroughs-of-it-security-procedures */}

A **walkthrough** follows a procedure from start to finish to see how the entity actually performs it, then compares what was observed with what the documented policy requires. The steps are:

1. **Select the procedure** to evaluate, such as terminating a user's access.
2. **Read the documentation**: the written policy, procedure, or standard.
3. **Observe or trace** the procedure being performed, or inspect evidence that it was performed for a specific instance.
4. **Ask questions** of the people who perform it.
5. **Compare** the observed practice with the documented requirement.
6. **Document** any differences.

The blueprint names IT risk management, human resources, and training and education as examples of procedures to walk through. Access reviews and incident response are common choices as well:

| Area | Procedure | What to Look For |
|---|---|---|
| **IT risk management** | Risk assessments and the risk register | Assessments performed as often as required; a register that reflects current threats |
| **Human resources** | Background checks, onboarding, termination | Checks completed before access is granted; access removed on time when people leave |
| **Access reviews** | Periodic review of user access | Managers actually reviewing and acting on the lists, not just signing them |
| **Training and education** | Security awareness training | Training content and frequency matching the policy |
| **Incident response** | Detection, escalation, communication | Team members describing their roles the way the plan does |

A difference between practice and policy can mean that people are not following the procedure, that the policy is out of date, or that training is inadequate. Each possibility leads to a different recommendation, so ask why the difference exists.

**Example:** **Bear Co.**'s policy says no new hire may receive system access until the background check is complete. In a walkthrough, the auditor finds that three recent hires were given ERP access before their checks came back. The observed practice does not match the policy, so the auditor documents a deviation.

:::warning

A walkthrough shows how a procedure works and whether a control has been implemented, and it can reveal design problems. It does not show that a control operated effectively throughout a period. That takes testing a sample of instances across the period.

:::

<MultipleChoice>

In a SOC 2® Type 2 examination covering January 1 through December 31, Year 1, the service auditor walks through Kingfisher Industries' procedure for removing the system access of employees who leave. For one employee who left in March, the auditor traces HR's notice to the IT ticket and confirms that access was removed the same day, as the policy requires. What additional evidence does the auditor need to conclude that the control operated effectively throughout Year 1?

- [o] Tests of a sample of departures from across the year
  > Operating effectiveness over a period requires evidence about instances spread across the period. A sample of departures from January through December supplies it.
- A second walkthrough of the same March departure
  > Tracing the same instance again adds nothing about how the control worked in the other eleven months.
- A written representation from management that the control operated
  > Management's representations support other evidence but cannot replace it. They do not show that the control actually operated.
- Inquiry of the IT staff who remove access for employees who leave
  > Inquiry alone is not enough to conclude on operating effectiveness. It has to be combined with procedures such as inspection of evidence across the period.

A walkthrough confirms the auditor's understanding of a procedure, shows that the control has been implemented, and can reveal design problems. But it covers one instance. To conclude that a control operated effectively throughout a Type 2 period, the auditor tests a sample of instances drawn from across the whole period and evaluates any deviations it finds.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s change management policy, last updated four years ago, requires a change advisory board to approve every production change at its weekly meeting. In a walkthrough, a CPA traces a recent change and finds that a second engineer approved it in the code repository instead. The engineers explain that the board was replaced by peer approval in the repository two years ago, and the CIO shows the CPA her written approval of the new process at the time. What does the difference between practice and policy most likely indicate, and what should the CPA recommend, respectively?

- Staff are not following the procedure; require board approval again
  > Skipping a procedure that is still required would point to enforcement. Here management approved the new process, so the engineers are following the current one.
- [o] The policy is out of date; update it to the approved process
  > The CIO approved the switch to peer approval two years ago, but no one updated the written policy. The practice is authorized; the document is stale.
- Training is inadequate; retrain the engineers on the written policy
  > Retraining would teach the engineers a process that management has replaced. Inadequate training fits people who do not know a requirement that still applies.
- The difference is immaterial; document nothing about it
  > A walkthrough documents every difference between practice and policy. An out-of-date policy misleads anyone who relies on it, so the difference is worth reporting.

A difference between practice and policy has three usual explanations: people are not following the procedure, the policy is out of date, or training is inadequate. Each leads to a different recommendation, so the CPA asks why the difference exists. Here management authorized the new process in writing and the engineers follow it, so the written policy is what is wrong. The CPA documents the difference and recommends updating the policy to describe approval in the repository, and can then evaluate whether that process is adequate in its own right.

</MultipleChoice>

### Walking Through IT Risk Management {/* #walking-through-it-risk-management */}

An IT risk management policy usually requires four things: a risk assessment on a set schedule (often annually) and also whenever a significant change occurs, such as a new system, a major new vendor, or an acquisition; a rating of each risk for likelihood and impact; an owner and a response for each risk (mitigate, transfer, avoid, or accept), with acceptance of the most serious risks approved at a stated level of management; and a risk register kept current and reported to management or the board.

A walkthrough of this process starts from something that should have set it in motion. The CPA picks a recent significant change and traces it: was it assessed, rated, given an owner and a response, approved at the right level, and recorded in the register? An annual assessment completed on schedule can still miss the point if a major system that went live since then never reached the register. The same approach works for the other areas the blueprint names: trace one new hire from offer to first system access for human resources, and one person's training record against the policy's deadline for training and education.

<MultipleChoice>

Bear Co.'s IT risk management policy requires an annual risk assessment, a separate assessment before any new system that processes customer data goes live, and the CIO's approval to accept any risk rated high. In a walkthrough of the process, a CPA makes the following observations. Which observation should the CPA document as a difference between practice and policy?

- The annual risk assessment was completed in January, as scheduled
  > The policy requires an annual assessment, and it was done on schedule.
- [o] A new customer portal went live in June without a separate risk assessment
  > The portal processes customer data, so the policy required an assessment before it went live. None was done, so practice differs from policy.
- A risk rated medium was accepted by its system owner without the CIO's approval
  > The policy requires the CIO's approval only for risks rated high. Acceptance of a medium risk by the system owner is consistent with it.
- Each of the three high risks accepted during the year has the CIO's approval
  > The CIO approved every accepted high risk, as the policy requires.

A walkthrough compares what the entity actually does with what its documented policy requires. Here the annual cycle ran on time and acceptances followed the approval rule, but the trigger for a separate assessment, a new system that processes customer data, was missed. The CPA documents the difference and asks why it happened: the project team may not have known the requirement, the policy may be out of date, or no step in the launch process may call for the assessment. Each cause leads to a different recommendation.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s IT risk management policy requires an annual risk assessment and a separate assessment whenever Polar adds a major vendor or acquires a business. A CPA plans a walkthrough to learn whether the process actually responds to significant changes. Polar completed its annual assessment in March and acquired Kodiak Corp. in August. Which procedure best serves that purpose?

- Inspect the March annual assessment for the CIO's sign-off
  > The annual assessment shows that the scheduled cycle ran. It was finished before the acquisition, so it says nothing about how the process responds to change.
- Ask the CIO how the policy's triggers for reassessment work
  > Inquiry describes how the process is supposed to work but does not show that it operated for an actual change.
- [o] Trace the acquisition through assessment to the register
  > A walkthrough of risk management starts from an event that should have set the process in motion. Tracing the acquisition shows whether it was assessed, rated, given owners and responses, approved, and recorded in the risk register.
- Read the policy to confirm it names acquisitions as a trigger
  > The policy shows what should happen. A walkthrough compares that with what actually happened for a specific instance.

To walk through IT risk management, the CPA picks a recent significant change and traces it: was it assessed, rated for likelihood and impact, given an owner and a response, approved at the right level, and recorded in the register? An annual assessment completed on schedule can still miss the point if a major change since then never reached the register. The Kodiak acquisition is exactly the kind of event the policy says should start a new assessment, so it is the instance to trace.

</MultipleChoice>

---

## Using Vulnerability Scans and Penetration Tests {/* #using-vulnerability-scans-and-penetration-tests */}

The entity's own technical testing is evidence too. As the [Mitigation](./mitigation.md) chapter explains, a **vulnerability scan** is an automated, frequent check for known weaknesses, and a **penetration test** is a periodic attempt by skilled testers to exploit weaknesses the way a real attacker would. Penetration tests are described by how much the testers know at the start:

| Type | What the Testers Know | What It Simulates |
|---|---|---|
| **Black-box** | Nothing beyond what is public | An outside attacker starting from scratch |
| **Gray-box** | Some information, such as a user account or a network diagram | An attacker with a foothold, or an insider with limited access |
| **White-box** | Full information, including system designs and source code | A thorough review of the design and code |

The Trust Services Criteria point to both kinds of testing. A point of focus for CC7.1 has the entity run vulnerability scans periodically and after significant changes and fix what they find on a timely basis, and a point of focus for CC4.1 names penetration testing as one kind of separate evaluation. A CPA usually does not run these tests. Instead, the CPA inspects the scan and test reports and asks four questions. Did the tests cover the systems within the scope of the engagement? Were they performed as often as policy requires? Were the testers qualified and, for penetration tests, independent of the people who run the systems? Were the findings tracked and fixed, or formally accepted as a risk, within the deadlines the policy sets?

**Example:** **Polar Inc.**'s policy requires monthly vulnerability scans and remediation of critical findings within 15 days. The service auditor inspects the scan reports and finds that two monthly scans were skipped during a tool migration and that one critical finding stayed open for 60 days with no documented risk acceptance. Both are operating deviations: the policy is suitably designed, but it did not operate as described.

<MultipleChoice>

Polar Inc.'s policy requires an annual penetration test of the systems within the scope of its SOC 2® examination, with high-risk findings fixed within 30 days. The service auditor inspects the latest test report. Which of the following facts about the test should most concern the auditor?

- [o] It was performed by the network engineers who administer the systems tested
  > Penetration testers should be independent of the people who run the systems. Engineers testing their own work have a conflict of interest and the same blind spots that let weaknesses in, so the test is weak evidence.
- It was performed by an outside firm that received a network diagram in advance
  > Giving testers some information is a gray-box test, a legitimate approach that simulates an attacker with a foothold. It does not undermine the test.
- It found two high-risk weaknesses, both fixed within the 30 days the policy allows
  > Finding weaknesses is the point of a penetration test. Fixing them within the policy's deadline shows the remediation process working.
- It was performed in November, eleven months after the prior year's test
  > Eleven months after the prior test is within the annual frequency the policy requires.

When a CPA uses an entity's penetration test as evidence, the CPA asks four questions: did the test cover the in-scope systems, was it performed as often as policy requires, were the testers qualified and independent of the people who run the systems, and were the findings tracked and fixed, or formally accepted, on time? Only the use of the systems' own engineers fails one of those questions.

</MultipleChoice>

<MultipleChoice>

Panda Industries hires an outside firm to learn whether an employee with ordinary access could reach payroll data the employee is not authorized to see. Panda gives the testers a standard user account and a network diagram, but not the source code or system designs, and asks them to try to exploit any weaknesses they find. Which type of test is this?

- Black-box penetration test
  > In a black-box test, the testers start with nothing beyond public information, simulating an outsider. These testers received an account and a diagram.
- [o] Gray-box penetration test
  > Testers who receive some information, such as a user account or a network diagram, run a gray-box test, which simulates an insider with limited access or an attacker with a foothold.
- Vulnerability scan
  > A vulnerability scan is an automated check that lists known weaknesses without trying to exploit them. These testers are trying to exploit weaknesses as an attacker would.
- White-box penetration test
  > A white-box test gives testers full information, including source code and system designs. Panda withheld both.

Penetration tests are classified by what the testers know at the start. Black-box testers know only what is public, gray-box testers get some information, and white-box testers get everything, including designs and source code. Because Panda wants to know what an employee with ordinary access could do, giving the testers a standard account is the point: the gray-box test simulates exactly that insider.

</MultipleChoice>

---

## Evaluating Security Controls in a SOC 2® Engagement {/* #evaluating-security-controls-in-a-soc-2-engagement */}

In a SOC 2® engagement, the service auditor evaluates whether the service organization's controls achieve its **service commitments and system requirements** related to security, using the **Trust Services Criteria**. The criteria for security are the **common criteria**, numbered CC1 through CC9, which apply in every SOC 2® engagement whatever other categories are included.

| Series | Topic | What It Covers |
|---|---|---|
| **CC1** | Control environment | Integrity and ethics, board oversight, structure and authority, competence, accountability |
| **CC2** | Communication and information | Quality information, internal communication (including how to report problems), external communication |
| **CC3** | Risk assessment | Objectives, risk identification and analysis, fraud risk, assessing changes |
| **CC4** | Monitoring activities | Ongoing and separate evaluations, communicating deficiencies |
| **CC5** | Control activities | Selecting control activities, general controls over technology, policies and procedures |
| **CC6** | Logical and physical access | Access security, granting and removing access, physical access, disposal of data, protection against outside threats, encryption in transit, malware prevention |
| **CC7** | System operations | Detecting vulnerabilities and anomalies, evaluating security events, responding to and recovering from incidents |
| **CC8** | Change management | Authorizing, designing, testing, approving, and implementing changes |
| **CC9** | Risk mitigation | Mitigating business disruption risk, managing vendors and business partners |

CC1 through CC5 restate COSO's 17 internal control principles. CC6 through CC9 are **supplemental criteria** that add security-specific detail; the [Planning and Performing SOC Engagements](../soc-engagements/planning-and-performing-soc-engagements.md) chapter explains this structure.

<MultipleChoice>

Polar Inc.'s SOC 2® examination addresses only the security category. The service auditor learns that when Polar retires laptops and server drives that held customer data, it puts them in the office's ordinary trash without wiping or destroying them. Under which series of the common criteria should the service auditor evaluate this finding?

- CC2, communication and information
  > CC2 covers the quality of information and how it is communicated inside and outside the entity. Discarding readable drives is not a communication failure.
- CC5, control activities and policies
  > CC5 restates COSO's principles on selecting control activities and setting policies in general. The disposal of data is addressed specifically in the supplemental access criteria.
- [o] CC6, logical and physical access
  > CC6 covers access security, including the disposal of data: protections over physical assets may end only after the data on them can no longer be read or recovered.
- CC7, system operations and incident response
  > CC7 covers detecting vulnerabilities and anomalies and responding to security incidents. Discarding unwiped drives is a failure to protect data at disposal, not a failure to detect.

The common criteria apply in every SOC 2® engagement. CC1 through CC5 restate COSO's 17 principles, and CC6 through CC9 add security-specific detail. CC6 covers logical and physical access, including granting and removing access, physical access, and the disposal of data (CC6.5). Throwing away drives that can still be read leaves customer data open to anyone who searches the trash.

</MultipleChoice>

### Design Deficiencies and Operating Deviations {/* #design-deficiencies-and-operating-deviations */}

Each finding against these criteria is either a **design deficiency**, where a needed control is missing or would not meet the criterion even if performed perfectly (a password policy that allows 4-character passwords, or no test environment, so changes reach production untested under CC8.1), or an **operating deviation**, where a suitably designed control was not performed as designed during the period (a quarterly access review skipped during staff turnover, or a monitoring tool left offline for three weeks under CC7.2). [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains how to tell them apart, how a deviation is investigated, and how the result reaches the report, and its [security case](../soc-engagements/evaluating-soc-2-controls.md#case-3-security) follows late removals of access under CC6.2 from the sample to a qualified opinion.

<MultipleChoice>

In Bear Co.'s SOC 2® Type 2 examination covering security, the service auditor reports four findings. Which one is an operating deviation rather than a design deficiency?

- Vulnerability scans cover Bear's servers but not its network devices
  > The scanning procedure leaves part of the population out. Performed perfectly, it would still never scan the network devices, so the design is deficient.
- No control reviews a user's access when the user changes jobs
  > A needed control is missing altogether, so there is nothing to deviate from. A missing control is a design deficiency.
- Bear's password policy, configured as described, allows 4-character passwords
  > The rule itself is too weak. Enforced perfectly, a 4-character minimum would still not protect accounts, so this is a design deficiency.
- [o] The log monitoring tool was switched off for three weeks during an upgrade
  > Log monitoring is a suitably designed control that simply did not operate for three weeks. A control turned off for part of the period is an operating deviation.

Ask whether the control would meet the criterion if it worked perfectly every time. A procedure that covers only part of the population, a missing control, and a rule too weak to do its job all fail that test: they are design deficiencies. A suitably designed control that was skipped, performed late, or switched off for a time is an operating deviation, and the service auditor investigates its cause and evaluates whether the criterion was still met.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Security awareness training | Evaluate content, frequency, role-specific coverage, tracking, simulations, and metrics |
| Security assessment reports | Write each finding as condition, criteria, cause, effect, and recommendation, with a risk rating; recommend a fix for the cause, not just the condition |
| Walkthroughs | Compare observed practice with documented policy, tracing a recent instance such as a significant change through IT risk management; a walkthrough alone does not prove operating effectiveness |
| Scans and penetration tests | Inspect the entity's reports for scope, frequency, tester qualifications and independence, and timely remediation of findings |
| SOC 2® security | Common criteria CC1-CC9; classify each finding as a design deficiency or an operating deviation (see [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md)) |

---

## Practice Questions {/* #practice-questions */}

1. **Kingfisher Industries** runs quarterly phishing simulations. For a year, the click rate has stayed at 22%, even though employees who click must complete extra training. Management asks the CPA to evaluate the program. What should the CPA look into, and what might the CPA recommend?

2. **Illini Entertainment** is in a SOC 2® Type 2 examination. Its policy says department managers review user access every quarter. Of 25 sampled reviews, 6 were completed 45 days late and 2 have no evidence of being done at all. How should the auditor classify these findings?

3. A new IT security manager at **Bear Co.** walks through the employee termination process. Policy requires system access to be removed within 24 hours of termination. HR notifies IT by ordinary email; there is no workflow, no tracking, and no check that access was actually removed. What kind of deficiency is this, and why?

:::tip[Answers]

1. A flat 22% click rate means the program is **not changing behavior**. The CPA should look at whether the content is relevant and current, whether training matches the kinds of phishing being simulated, whether repeat clickers get escalating follow-up, and whether high-risk roles get targeted training. Recommendations could include role-based content, escalation for repeat clickers, varied simulation difficulty, real examples from the entity's own industry, and measuring the reporting rate as well as the click rate.

2. All 8 are **operating deviations**: the control (quarterly manager reviews) is suitably designed, but it did not operate as designed for these instances. The 2 reviews with no evidence are more serious, since there is no sign the control operated at all. The auditor documents the exceptions (8 of 25, or 32%), investigates their cause, and evaluates whether the deviations mean the related criteria, such as CC6.2 and CC6.3 on granting, changing, and removing access, were not met.

3. A **design deficiency**. Even if HR sent every email and IT read every one, the process has no mechanism to make removal happen within 24 hours, no tracking to keep a notice from being overlooked, and no check that access was actually removed. As designed, it cannot reliably meet the requirement, however faithfully people follow it.

:::
