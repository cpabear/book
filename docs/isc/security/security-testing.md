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

### Design Deficiencies and Operating Deviations {/* #design-deficiencies-and-operating-deviations */}

Each finding against these criteria is either a **design deficiency**, where a needed control is missing or would not meet the criterion even if performed perfectly (a password policy that allows 4-character passwords, or no test environment, so changes reach production untested under CC8.1), or an **operating deviation**, where a suitably designed control was not performed as designed during the period (a quarterly access review skipped during staff turnover, or a monitoring tool left offline for three weeks under CC7.2). [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains how to tell them apart, how a deviation is investigated, and how the result reaches the report, and its [security case](../soc-engagements/evaluating-soc-2-controls.md#case-3-security) follows late removals of access under CC6.2 from the sample to a qualified opinion.

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Security awareness training | Evaluate content, frequency, role-specific coverage, tracking, simulations, and metrics |
| Security assessment reports | Write each finding as condition, criteria, cause, effect, and recommendation, with a risk rating |
| Walkthroughs | Compare observed practice with documented policy; a walkthrough alone does not prove operating effectiveness |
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
