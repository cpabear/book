---
uid: isc-threats-and-attacks
---

# Threats and Attacks

A control makes sense only against a threat. A firewall answers outsiders probing the network, security training answers phishing, and segregation of duties answers the insider who might misuse access. Before a CPA can judge whether an organization's security controls are adequate, the CPA has to know who might attack, how they attack, and what they are after.

This chapter starts with the attackers themselves (threat agents), then the main types of attacks and the specific techniques they use, then the stages a cyber-attack typically moves through. It then looks at the risks specific to cloud, Internet of Things, and mobile environments, at threat modeling and the changing threat landscape (including AI-enabled attacks), and at how to determine the threats facing a particular organization. Most of this is tested at the Remembering and Understanding level, but expect scenario questions that ask you to identify the threat in a set of facts.

---

## Types of Threat Agents {/* #types-of-threat-agents */}

A **threat agent**, also called a **threat actor**, is any person, group, or organization that could harm an organization's information systems. The blueprint classifies threat agents two ways: by their relationship to the organization (internal or external) and by their backing (nation-state sponsored or not).

**Internal threats** come from people who have, or had, authorized access: employees, contractors, temporary workers, and business partners with system access. They are dangerous because they already hold credentials, know the systems, and can often walk into the building, so their activity looks normal. Not every insider means harm; a careless employee who emails the wrong file is an internal threat too. **External threats** come from people with no authorized access who try to get past the organization's defenses.

The blueprint also uses **adversary**, **attacker**, and **hacker**. All three mean someone who tries to compromise a system; "adversary" is common in NIST publications. Hackers are sometimes sorted by intent: a **black-hat** hacker breaks in for gain or harm, a **white-hat** (ethical) hacker tests systems with the owner's permission, as a penetration tester does, and a **gray-hat** hacker probes without permission but without malicious intent. Permission is what separates a white hat from the rest.

| Threat Actor | Description | Typical Motivation | Sophistication |
|---|---|---|---|
| **Script kiddies** | Inexperienced attackers using ready-made tools | Curiosity, bragging rights | Low |
| **Hacktivists** | Attackers promoting a political or social cause | Ideology | Low to moderate |
| **Organized crime** | Criminal groups attacking for money | Fraud, extortion, data theft | Moderate to high |
| **Competitors** | Rivals seeking proprietary information | Trade secrets, competitive advantage | Moderate |
| **Insiders** | Employees or contractors who cause harm intentionally or by accident | Money, revenge, or simple negligence | Varies |
| **Nation-state actors** | Groups working for or sponsored by a government | Espionage, sabotage, political advantage | Very high |
| **Advanced persistent threats (APTs)** | Highly skilled groups, often state-sponsored, that gain access and stay hidden for long periods | Long-term intelligence gathering and theft of intellectual property | Very high |

:::tip[Exam Tip]

When asked to classify a threat agent, answer two questions: is the actor **internal or external**, and is it **nation-state sponsored or not**? A disgruntled employee is internal and not state-sponsored. A government cyber unit is external and state-sponsored.

:::

**Example:** **Bear Co.** discovers that a former contractor kept working VPN credentials after the engagement ended and used them to view financial data. Most security frameworks treat this as an **internal (insider) threat**, because the person's access came from an authorized relationship with Bear Co. The root cause is a failure to revoke access when the engagement ended.

<MultipleChoice>

A database administrator who works for the contractor that maintains Bear Co.'s ERP system uses the VPN access Bear gave the contractor to copy Bear's customer list, which he plans to sell to a criminal group. How should this threat agent be classified: internal or external, and nation-state sponsored or not, respectively?

- External; nation-state sponsored
  > Nothing suggests government backing; the administrator acts for his own gain. And his access came from an authorized relationship with Bear, which makes him an insider.
- External; not nation-state sponsored
  > The administrator is not a Bear employee, but he holds access that Bear authorized through its contractor. Internal threats include contractors and business partners with system access, not just employees.
- Internal; nation-state sponsored
  > The administrator is an insider, but he is acting for money, not for a government. Selling data to criminals is not state sponsorship.
- [o] Internal; not nation-state sponsored
  > A contractor's employee with authorized access to Bear's systems is an internal threat, and an individual stealing data to sell is not state-sponsored.

Classify a threat agent by answering two questions. Internal threats come from people who have or had authorized access, including employees, contractors, temporary workers, and business partners with system access; external threats come from people with none. Nation-state sponsored actors work for or with the backing of a government. The administrator used access that Bear authorized and is acting for personal gain, so he is an internal threat that is not nation-state sponsored. The case also shows why vendor access should be limited to what the work requires and monitored.

</MultipleChoice>

<MultipleChoice>

A security researcher with no connection to Polar Inc. probes Polar's customer portal without asking Polar's permission and finds that it is open to SQL injection. She copies no data, asks for no payment, and promotes no cause. She emails Polar's security team a description of the flaw so that it can be fixed. How is this researcher best described?

- Black-hat hacker
  > A black-hat hacker breaks in for gain or to cause harm. The researcher took nothing, asked for nothing, and reported the flaw.
- [o] Gray-hat hacker
  > A gray-hat hacker probes without permission but without malicious intent. Reporting the flaw does not cure the lack of permission.
- Hacktivist
  > A hacktivist attacks to promote a political or social cause. The researcher promoted no cause.
- White-hat hacker
  > A white-hat hacker tests systems with the owner's permission, as a penetration tester does. Polar never gave permission.

Hackers are sorted by intent and by permission. A black hat breaks in for gain or harm, a white hat tests with the owner's permission, and a gray hat probes without permission but without malicious intent. The researcher's intent was good, since she took nothing and reported the flaw, but she never had Polar's permission, and permission is what separates a white hat from the rest. That makes her a gray-hat hacker.

</MultipleChoice>

---

## Types of Attacks {/* #types-of-attacks */}

Attacks are grouped by the method used to compromise systems, data, or people. The blueprint names physical attacks, distributed denial of service, malware, social engineering, web application attacks, and mobile device attacks.

### Physical Attacks {/* #physical-attacks */}

Physical attacks exploit the physical environment rather than software:

| Attack | Description |
|---|---|
| **Tailgating (piggybacking)** | Following an authorized person through a secured door |
| **Dumpster diving** | Searching discarded paper and equipment for sensitive information |
| **Shoulder surfing** | Watching someone's screen or keyboard to capture passwords or data |
| **Device theft** | Stealing laptops, drives, or phones to get at the data on them |
| **Sabotage** | Physically damaging equipment, cables, or facilities |

The defenses are physical and procedural: badge readers, guards, and mantraps (an entry with two interlocking doors that admits one person at a time) against tailgating; cross-cut shredding of paper and wiping or destroying old drives before disposal against dumpster diving; privacy screens and clean-desk rules against shoulder surfing; and device encryption against theft.

<MultipleChoice>

Over several weeks, a person working for a competitor takes printed vendor price lists, draft contracts, and an old laptop hard drive from the recycling bins behind Grizzly Inc.'s office. Which type of attack is this, and which control would best prevent it, respectively?

- Dumpster diving; cameras watching the recycling bins
  > The attack is dumpster diving, but cameras are a detective control. They may record the theft without stopping it, and they do nothing about material taken after it leaves the site.
- [o] Dumpster diving; shredding paper and wiping drives
  > Searching discarded paper and equipment is dumpster diving. Destroying the information before disposal leaves nothing useful to find, wherever the trash ends up.
- Tailgating; a guard checking badges at the entrance
  > Tailgating is following an authorized person through a secured door. This person never entered the building; the information was taken from the trash outside.
- Shoulder surfing; privacy screens on all monitors
  > Shoulder surfing is watching someone's screen or keyboard. Here the information came from discarded documents and equipment, not from watching anyone.

Dumpster diving exploits what an organization throws away: printed reports, contracts, and old drives that still hold data. The control that prevents it is to destroy the information before disposal, by cross-cut shredding paper and wiping or physically destroying storage media, so that whatever leaves the building is useless to an attacker.

</MultipleChoice>

### Distributed Denial of Service (DDoS) {/* #distributed-denial-of-service-ddos */}

A **distributed denial of service (DDoS)** attack floods a server, application, or network with traffic from many sources at once, so legitimate users cannot reach it. The traffic usually comes from a **botnet**, a network of compromised computers and devices controlled by the attacker. A DDoS attack targets **availability** rather than stealing data, though attackers sometimes use one as a distraction while they attempt something else.

<MultipleChoice>

On the busiest shopping day of the year, Panda Industries' online store is unreachable for six hours. Its servers receive millions of requests a minute from tens of thousands of home routers and cameras around the world, all infected with the same malware. No data is changed or taken. Which type of attack is this, and which security objective does it primarily target, respectively?

- [o] Distributed denial of service; availability
  > A flood of traffic from many compromised devices, a botnet, that keeps legitimate users from reaching the store is a distributed denial of service attack. It targets availability.
- Distributed denial of service; confidentiality
  > The type of attack is right, but no data was exposed. A DDoS attack makes a system unusable; it does not disclose information.
- Ransomware; availability
  > Ransomware also denies access, but by encrypting the victim's data and demanding payment. Panda's data was not encrypted; its servers were overwhelmed by traffic.
- Worm; integrity
  > The home devices may have been infected by self-spreading malware, but the attack on Panda is a flood of traffic, and no data was changed, so integrity was not affected.

A distributed denial of service attack floods a server, application, or network with traffic from many sources at once, usually a botnet of compromised computers and devices, so legitimate users cannot reach it. It targets availability rather than stealing or changing data. Because attackers sometimes use a DDoS attack as a distraction, the security team should still watch for other activity while one is under way.

</MultipleChoice>

### Malware {/* #malware */}

**Malware** (malicious software) is software designed to damage, disrupt, or gain unauthorized access to systems:

| Malware Type | Description | How It Spreads |
|---|---|---|
| **Virus** | Code that attaches to a legitimate program or file and runs when it runs | Needs a user action, such as opening a file |
| **Worm** | Self-replicating malware that spreads across networks by itself | Automatically, through network vulnerabilities |
| **Trojan horse** | Malware disguised as legitimate software | The user installs what looks like a useful program |
| **Ransomware** | Encrypts the victim's data and demands payment for the key; many groups also steal the data and threaten to publish it | Phishing or exploited vulnerabilities |
| **Spyware** | Secretly monitors activity and collects information | Bundled with downloads or installed through exploits |
| **Rootkit** | Hides deep in the operating system to give the attacker persistent, hidden access | Installed after an initial compromise |
| **Keylogger** | Records keystrokes to capture passwords and card numbers | Through a Trojan or physical access |

<MultipleChoice>

Over two hours one night, malware spreads from one of Polar Inc.'s file servers to 140 others. No employee opened an attachment, clicked a link, or installed a program; the malware copied itself from server to server by exploiting an unpatched flaw in a file-sharing service. Which type of malware is this?

- Rootkit
  > A rootkit hides in the operating system to give an attacker persistent, hidden access after a compromise. It does not spread itself across a network.
- Trojan horse
  > A Trojan horse is disguised as legitimate software, and a user installs it. No one installed anything here.
- Virus
  > A virus attaches to a program or file and needs a user action, such as opening the file, to run and spread. This malware needed no one.
- [o] Worm
  > A worm replicates itself and spreads across networks automatically by exploiting vulnerabilities, without any user action, as this malware did.

Malware types differ in how they spread. A virus needs a user to run the infected file, and a Trojan horse needs a user to install it, but a worm spreads by itself through network vulnerabilities, which is how one can reach 140 servers overnight. Prompt patching of the vulnerable service, and segmentation that limits which servers can reach each other, are the main defenses.

</MultipleChoice>

### Social Engineering {/* #social-engineering */}

**Social engineering** manipulates people instead of exploiting technology:

| Attack | Description | Medium |
|---|---|---|
| **Phishing** | Mass messages impersonating a trusted party to steal credentials or deliver malware | Email |
| **Spear phishing** | Phishing aimed at a particular person or organization, using personal details | Email |
| **Whaling** | Spear phishing aimed at senior executives | Email |
| **Business email compromise** | Impersonating an executive or vendor to trick staff into sending money or changing payment details | Email |
| **Vishing** | Voice phishing by phone | Phone |
| **Smishing** | Phishing by text message | Text message |
| **Pretexting** | Inventing a believable scenario to win trust and extract information | Any |
| **Baiting** | Leaving infected media, such as USB drives, where someone will plug them in | Physical |
| **Deepfake impersonation** | AI-generated audio or video of a trusted person, such as the CFO, used to approve a payment or reset a password | Phone or video call |

Social engineering is one of the most common ways attackers get in, and technical controls cannot fully stop it because it targets people. **Security awareness training**, together with procedures such as calling a vendor back at a known number before changing its bank details, is the key control.

<MultipleChoice>

A payroll clerk at Kingfisher Industries gets a telephone call from a man who says he works in the fraud department of Kingfisher's bank. He says a fraudulent transfer is under way and asks the clerk to read him the company's online banking password so that he can stop it. The caller does not work for the bank. Which type of social engineering attack is this?

- Business email compromise
  > Business email compromise uses email, often from a hijacked or spoofed executive or vendor account, to redirect payments. This attack came by phone.
- Smishing
  > Smishing is phishing by text message. This attacker used a voice call.
- [o] Vishing
  > Vishing is voice phishing: the attacker impersonates a trusted party, here the bank, over the phone to extract information.
- Whaling
  > Whaling is phishing aimed at senior executives. The target here is a payroll clerk, and the attack came by phone rather than email.

Social engineering attacks are told apart mainly by their medium and their target. Phishing, spear phishing, whaling, and business email compromise arrive by email; smishing arrives by text message; vishing arrives by voice call. A caller who poses as the bank to get a password is vishing. The defense is training plus a procedure: hang up and call the bank back at a number already on file.

</MultipleChoice>

<MultipleChoice>

One morning, several USB drives labeled "Executive Bonuses - Confidential" are found in the parking lot of Grizzly Inc.'s headquarters. An accounts payable clerk picks one up and plugs it into her office computer to see what is on it. The drive installs malware that gives an outside attacker remote access to her computer. No one contacted the clerk beforehand. Which type of social engineering attack is this?

- [o] Baiting
  > Baiting leaves infected media, such as USB drives, where someone will find them and plug them in. The tempting label is the bait.
- Pretexting
  > Pretexting invents a believable scenario to win a person's trust and extract information. No one spoke to or contacted the clerk.
- Spear phishing
  > Spear phishing is a targeted email that uses personal details. Here the malware arrived on a drive left in the parking lot.
- Tailgating
  > Tailgating is following an authorized person through a secured door. The attacker never entered the building; the clerk carried the drive in herself.

Social engineering attacks are told apart by their medium. Baiting is the physical one: the attacker leaves infected media where people will find it and relies on curiosity, often helped by a label like "bonuses" or "layoffs", to get it plugged in. Pretexting needs a conversation, phishing needs a message, and tailgating is a physical attack on a door. The defenses are training employees never to plug in found media and technical controls that block unknown USB storage devices.

</MultipleChoice>

### Web Application and Mobile Device Attacks {/* #web-application-and-mobile-device-attacks */}

**Web application attacks** exploit weaknesses in web-based software. The main examples, SQL injection and cross-site scripting, are techniques covered in the next section. Two others are **cross-site request forgery**, which tricks a logged-in user's browser into performing an action the user did not intend, and **session hijacking**, which steals or predicts a session token to impersonate a logged-in user.

**Mobile device attacks** include malicious apps (often from unofficial app stores), interception of traffic on unsecured Wi-Fi, SMS-based attacks such as smishing, and **SIM swapping**, in which an attacker persuades a mobile carrier to move the victim's phone number to a new SIM card and then receives the victim's text-message login codes. Mobile risks are covered more fully below.

The usual sign of a SIM swap is a phone that suddenly loses mobile service while it is still in the owner's hand. The defense is to send login codes through an authenticator app or a hardware security key, which are not tied to the phone number, rather than by text message, and to ask the carrier to require a PIN before moving the number.

<MultipleChoice>

Bear Co.'s controller receives the login codes for Bear's online banking by text message. Her password was exposed earlier in a data breach at an unrelated website. One afternoon, her phone, which never leaves her possession, suddenly loses its mobile service. Within the hour, someone signs in to Bear's bank account with her password and a login code sent by text to her phone number, and initiates a wire. Which attack most likely let the attacker receive the login code?

- Session hijacking
  > Session hijacking steals or predicts the token of a session already under way. The attacker here signed in from scratch with a new login code.
- [o] SIM swapping
  > The sudden loss of service while the phone stayed with her is the sign: the attacker had her phone number moved to a SIM card the attacker controls, so the text with the code went to the attacker.
- Shoulder surfing
  > Watching the controller type might reveal her password, but it would not deliver a new login code to the attacker or cut off her phone's service.
- Smishing
  > Smishing is phishing by text message, which tricks the victim into giving something up. The controller did not reply to or act on any text.

In a SIM swapping attack, the attacker persuades the mobile carrier to move the victim's phone number to a new SIM card, often using personal details gathered beforehand. The victim's phone loses service, and the attacker receives the victim's calls and text messages, including login codes. A stolen password combined with text-message codes is therefore weaker protection than it looks; codes from an authenticator app or a hardware security key do not travel with the phone number.

</MultipleChoice>

---

## Cyber-Attack Techniques {/* #cyber-attack-techniques */}

The blueprint lists specific **techniques** used to carry out cyber-attacks:

| Technique | How It Works | Typical Impact |
|---|---|---|
| **Buffer overflow** | Sends more data to a memory buffer than it can hold, overwriting adjacent memory, sometimes with code the attacker supplies | Crashes or execution of the attacker's code |
| **Mobile code** | Code downloaded from a remote source and run on the user's device, such as scripts in a web page or email | Unauthorized actions on the user's device |
| **Cross-site scripting (XSS)** | Injects malicious script into a web page that other users' browsers then run | Stolen sessions or credentials, defaced pages |
| **SQL injection** | Inserts SQL commands into an input field so that the application's database query does something unintended | Reading, changing, or deleting data; bypassing login |
| **Race condition** | Exploits the gap between when a system checks a condition and when it acts on it | Unauthorized transactions, privilege escalation |
| **Covert channel** | Moves information through a path not intended for communication, such as timing patterns, in violation of security policy | Undetected data exfiltration |
| **Replay attack** | Captures valid authentication data or messages and resends them later | Impersonation, unauthorized access |
| **Return-oriented programming** | Chains together short pieces of code already in memory ("gadgets") to perform malicious actions without injecting new code | Gets around defenses that block injected code |

**Example:** An attacker finds that **Polar Inc.**'s customer portal does not validate input. Typing `' OR 1=1 --` into the username field changes the login query so that it is always true, and the attacker is logged in without a password. That is **SQL injection**.

Buffer overflows, SQL injection, and cross-site scripting all exploit software that trusts its input. **Input validation** and secure coding practices (such as parameterized database queries) prevent them. Other techniques need different defenses: timestamps and one-time tokens defeat replay attacks, and careful design of check-then-act logic prevents race conditions.

<MultipleChoice>

An attacker on Polar Inc.'s network records a user's encrypted login message as it crosses the network. Later, without ever decrypting the message or learning the password, the attacker sends the same message to the server, which accepts it and logs the attacker in as the user. Which technique did the attacker use, and which control would best defend against it, respectively?

- [o] Replay attack; timestamps or one-time tokens in each login message
  > The attacker resent captured authentication data, which is a replay attack. A timestamp or a one-time token makes each message valid only once, so the server rejects the resent copy as stale.
- Replay attack; stronger encryption of the login message
  > The technique is right, but the defense is not. The attacker never needed to read the message, only to resend it as captured, so stronger encryption does not stop the replay.
- Race condition; timestamps or one-time tokens in each login message
  > A race condition exploits the gap between when a system checks a condition and when it acts on it. This attacker resent a captured message instead.
- Covert channel; stronger encryption of the login message
  > A covert channel moves information out through a path not meant for communication, such as timing patterns. This attack gets in by resending a valid login.

In a replay attack, the attacker captures valid authentication data or a valid message and sends it again later to impersonate the user. Because the attacker does not need to understand the message, encrypting it does not help on its own. The defense is to make each message usable only once, with a timestamp, a sequence number, or a one-time token that the server checks.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s customer portal lets customers post comments in a product forum. An attacker posts a comment with a hidden script. Each customer who later opens the forum page runs the script in his or her own browser, and the script sends that customer's session token to the attacker, who uses it to act as the customer. Which technique did the attacker use to plant the script?

- Buffer overflow
  > A buffer overflow sends more data to a memory buffer than it can hold, overwriting adjacent memory in a program. Nothing overflowed here; the script ran as written in other users' browsers.
- [o] Cross-site scripting
  > The attacker injected a script into a web page that other users' browsers then ran. That is cross-site scripting, and stolen session tokens are its typical impact.
- Return-oriented programming
  > Return-oriented programming chains together pieces of code already in a program's memory. This attacker supplied a new script through the forum.
- SQL injection
  > SQL injection inserts commands into an input field so that the application's database query does something unintended. Here the target was other users' browsers, not the database.

Cross-site scripting (XSS) and SQL injection both exploit software that trusts its input, but they hit different targets: SQL injection runs the attacker's commands against the application's database, while XSS delivers the attacker's script to other users' browsers. The defenses are input validation and encoding user-supplied content before displaying it, so that the browser shows a script as text instead of running it. Using the stolen tokens afterward is session hijacking, but the technique that planted the script is XSS.

</MultipleChoice>

---

## Stages of a Cyber-Attack {/* #stages-of-a-cyber-attack */}

A serious cyber-attack is not a single event. It unfolds in stages, and each stage is a chance for the defender to detect and stop it. The blueprint uses these stages:

| Stage | What the Attacker Does |
|---|---|
| **Reconnaissance** | Gathers information about the target: scanning networks, studying websites and social media, collecting employee names |
| **Gaining access** | Gets into a system by exploiting a vulnerability, using stolen credentials, or tricking a user |
| **Escalation of privileges** | Moves from an ordinary account to administrator-level access |
| **Maintaining access** | Installs backdoors, rootkits, or new accounts so the access survives reboots and password changes |
| **Network exploitation** | Moves through the network to reach other systems and the data the attacker wants, then takes or damages it |
| **Covering tracks** | Deletes or alters logs and other evidence of the intrusion |

You may also see the **Lockheed Martin Cyber Kill Chain**, an older model that describes the same progression in seven steps: reconnaissance, weaponization (building the malicious payload), delivery (sending it, for example by email), exploitation (the payload runs), installation (malware is installed to persist), **command and control** (the compromised system contacts the attacker for instructions), and actions on objectives (stealing, changing, or destroying data).

Both models carry the same lesson: the earlier in the chain the defender detects and breaks the attack, the less damage it does. Reconnaissance is hard to detect, but an alert at the gaining-access or privilege-escalation stage can stop an attacker before any data leaves the building.

<MultipleChoice>

An attacker gets into Panda Industries' network with a phished employee's password and then exploits an unpatched flaw to obtain administrator rights. Next, the attacker creates a new administrator account with an ordinary-looking name and installs a hidden remote-access program. When Panda's help desk resets the phished employee's password the next day, the attacker can still get in. Which stage of a cyber-attack do the new account and the hidden program represent?

- Gaining access
  > The attacker gained access earlier, with the phished password. The new account and program are what the attacker set up afterward.
- Escalation of privileges
  > The attacker escalated privileges when the unpatched flaw gave the account administrator rights. Creating a second account and a backdoor with those rights serves a different purpose: keeping access.
- [o] Maintaining access
  > Backdoors, rootkits, and new accounts that let the access survive reboots and password changes are the maintaining access stage, and the password reset failed for exactly that reason.
- Network exploitation
  > Network exploitation is moving through the network to reach other systems and the data the attacker wants. The new account and program reach nothing new; they preserve the foothold.

The blueprint's stages are reconnaissance, gaining access, escalation of privileges, maintaining access, network exploitation, and covering tracks. Here the phished password was gaining access, the unpatched flaw was escalation, and the new account and remote-access program are maintaining access. That is why resetting a compromised password is not enough after an intrusion: responders must also look for new accounts and other ways the attacker has kept a way in.

</MultipleChoice>

<MultipleChoice>

An attacker targeting Panda Industries spends two weeks studying Panda's website, press releases, and employees' social media profiles, and learns that Panda's purchasing staff use an older version of a spreadsheet program. The attacker then builds a spreadsheet, made to look like a supplier's price list, containing code that exploits a flaw in that version. The attacker has not yet sent the file to anyone at Panda. Under the Lockheed Martin Cyber Kill Chain, which step has the attacker most recently completed?

- Delivery
  > Delivery is sending the payload to the target, for example by email. The file has not been sent.
- Exploitation
  > Exploitation is the payload running on the victim's system. That cannot happen until someone at Panda opens the file.
- Reconnaissance
  > The two weeks of studying Panda's website and employees were reconnaissance. Building the malicious file came after it.
- [o] Weaponization
  > Weaponization is building the malicious payload. The attacker has turned what reconnaissance revealed into a booby-trapped spreadsheet but has not sent it.

The Cyber Kill Chain's seven steps are reconnaissance, weaponization, delivery, exploitation, installation, command and control, and actions on objectives. The attacker finished reconnaissance (learning about Panda and its software) and then weaponization (building a spreadsheet that exploits the flaw). Delivery, the next step, would be emailing the file to Panda's purchasing staff. Weaponization happens on the attacker's own systems, so Panda cannot see it; its best chances to break the chain come at delivery (email filtering and trained staff) and exploitation (patching the spreadsheet program).

</MultipleChoice>

---

## Cloud, IoT, and Mobile Risks {/* #cloud-iot-and-mobile-risks */}

### Cloud Environments {/* #cloud-environments */}

Cloud computing brings risks that are absent or smaller on premises:

| Risk | Description |
|---|---|
| **Shared responsibility gaps** | Each side assumes the other secures something, so nobody does |
| **Misconfiguration** | Storage left publicly readable, or security settings left at insecure defaults |
| **Insecure APIs** | The interfaces used to manage cloud services can be exploited |
| **Multi-tenancy** | Many customers share infrastructure, so a failure in the provider's isolation could expose one customer's data to another |
| **Account hijacking** | Stolen cloud administrator credentials can give an attacker control of the whole environment |
| **Provider insiders** | The provider's own staff may have access to customer data |
| **Data location** | Data stored in another country may be subject to different laws |

**Example:** **Illini Security** moves an application to the public cloud and leaves the storage bucket holding customer records readable by anyone on the internet. That is a **misconfiguration**, and it is the customer's responsibility under the shared responsibility model, not the provider's.

<MultipleChoice>

Grizzly Inc. runs its order system on virtual servers it rents from a public cloud provider (infrastructure as a service). Grizzly's IT staff assumed the provider backed up the data on those servers, but the provider's contract makes backing up customer data the customer's job. When an administrator accidentally deleted the order database, no backup existed. Which cloud risk does this illustrate?

- [o] A shared responsibility gap
  > Grizzly assumed the provider handled backups, while the contract left them to Grizzly, so nobody performed them. That is a gap in the shared responsibility model.
- Account hijacking by an outside attacker
  > Account hijacking is an attacker using stolen cloud administrator credentials. The deletion here was an accident by Grizzly's own administrator.
- Insecure application programming interfaces
  > Insecure APIs are management interfaces an attacker can exploit. No interface was exploited; the problem was that no one was taking backups.
- Multi-tenancy in the provider's infrastructure
  > The multi-tenancy risk is that a failure in the provider's isolation exposes one customer's data to another. Nothing crossed between customers here.

Under the shared responsibility model, the provider secures the cloud infrastructure and the customer secures what it puts there. For infrastructure as a service, the customer's part usually includes its own data, configurations, and backups. A gap opens when each side assumes the other has a task. The remedy is to read the contract and the provider's documentation, assign each responsibility to an owner, and confirm that the customer's own tasks, such as backups, are actually performed.

</MultipleChoice>

### Internet of Things (IoT) {/* #internet-of-things-iot */}

The **Internet of Things (IoT)** is the network of physical devices, such as sensors, cameras, thermostats, and industrial equipment, that connect to the internet and exchange data. Each one widens the attack surface.

| Risk | Description |
|---|---|
| **Default credentials** | Devices ship with factory usernames and passwords that are never changed |
| **No patching** | Manufacturers may never release firmware updates, so known flaws stay open |
| **Limited computing power** | Many devices cannot run encryption or security software |
| **Scale** | Thousands of devices mean thousands of entry points |
| **Botnet recruitment** | Compromised devices are drafted into botnets for DDoS attacks |
| **Insecure communication** | Devices may send data unencrypted |
| **Physical exposure** | Devices installed in public places can be tampered with |

The 2016 Mirai botnet showed the danger: it took over large numbers of cameras and routers that still used default passwords and used them to launch some of the largest DDoS attacks seen up to that time.

Because many IoT devices cannot protect themselves, the main controls sit around them: change default credentials before a device goes into service, apply firmware updates when they exist, and put the devices on their own network segment, allowed to reach only the systems they need.

<MultipleChoice>

Kingfisher Industries installs 600 wireless temperature sensors on its factory floor. The sensors send readings to a monitoring server. They have too little memory and processing power to run security software or encrypt their traffic, and their manufacturer seldom releases firmware updates. Which control would best keep a compromised sensor from being used to attack Kingfisher's corporate systems?

- Installing endpoint detection and response software on each sensor
  > The sensors lack the computing power to run security software, so endpoint detection and response cannot be installed on them.
- Requiring each sensor to encrypt the readings it sends
  > The sensors cannot run encryption. And encryption would protect the readings in transit, not stop a compromised sensor from reaching other systems.
- Scanning the sensors for vulnerabilities each month
  > Scans could find weaknesses, but with few firmware updates many could not be fixed, and finding a weakness does not stop a compromised sensor from attacking.
- [o] Placing the sensors on an isolated network segment
  > Isolation limits what a compromised sensor can reach. The sensors can still send readings to the monitoring server, but an attacker who takes one over cannot move from it to the corporate network.

IoT devices often cannot protect themselves: limited computing power rules out security software and encryption, and missing firmware updates leave known flaws open. The control therefore goes around them. Putting the devices on their own network segment, allowed to reach only the systems they need, keeps a compromised device from becoming a path to the organization's data. Changing default credentials before installation closes the most common way in.

</MultipleChoice>

### Mobile Technologies {/* #mobile-technologies */}

Mobile devices carry corporate data outside the organization's physical perimeter:

| Risk | Description |
|---|---|
| **Bring your own device (BYOD)** | Personal devices used for work may lack enterprise security controls |
| **Jailbreaking or rooting** | Removing the manufacturer's restrictions disables built-in protections |
| **Unsecured Wi-Fi** | Public networks expose traffic to interception (man-in-the-middle attacks) |
| **Malicious or flawed apps** | Apps can steal or leak data stored on the device |
| **Loss or theft** | A lost device may expose stored data and logged-in apps |
| **Outdated software** | Users who skip updates miss security patches |
| **Data leakage** | Corporate data drifts into personal cloud storage, messaging apps, or screenshots |

**Example:** A **Kingfisher Industries** employee reads company email on a personal phone over a coffee shop's public Wi-Fi without using a VPN. An attacker on the same network intercepts the traffic and captures the employee's email password: a **man-in-the-middle attack** made possible by unsecured Wi-Fi on an unmanaged device.

<MultipleChoice>

Kodiak Corp. issues company-owned smartphones to its sales staff and installs updates on them automatically. A sales manager uses a tool downloaded from the internet to remove the phone manufacturer's restrictions so that he can install a game that is not offered in the official app store. The phone holds Kodiak's customer contact list and signs in to Kodiak's email. Which mobile risk has the sales manager created?

- Bring your own device (BYOD)
  > BYOD is the risk of personal devices used for work. Kodiak owns this phone.
- Data leakage
  > Data leakage is corporate data drifting into personal storage, messaging apps, or screenshots. Nothing suggests the manager moved any data.
- [o] Jailbreaking or rooting
  > Removing the manufacturer's restrictions is jailbreaking (on iPhones) or rooting (on Android phones). It disables the phone's built-in protections and lets apps from outside the official store run.
- Outdated software
  > Kodiak installs updates automatically, so the phone is not missing patches.

Removing the manufacturer's restrictions on a phone, called jailbreaking or rooting, disables protections such as app review and the separation that keeps one app from reading another's data. A game from outside the official store could then steal the customer list or the email credentials. Because Kodiak owns the phone, the risk is not BYOD, and because updates install automatically, the phone is not out of date. Mobile device management can detect jailbroken or rooted phones and block them from company email and data.

</MultipleChoice>

---

## Threat Modeling and the Threat Landscape {/* #threat-modeling-and-the-threat-landscape */}

**Threat modeling** is a structured way to find and address the threats to a particular system, ideally while it is being designed. It answers four questions: What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job? Common methods include:

| Method | Description |
|---|---|
| **STRIDE** | Sorts threats into six types: **S**poofing, **T**ampering, **R**epudiation, **I**nformation disclosure, **D**enial of service, and **E**levation of privilege |
| **PASTA** | The Process for Attack Simulation and Threat Analysis, a seven-stage method that ties threats to business risk |
| **Attack trees** | Diagrams with the attacker's goal at the root and the ways to reach it as branches |

Each STRIDE category is the opposite of a security property, which makes the categories easier to tell apart. **Spoofing** (pretending to be another user or system) defeats authentication. **Tampering** (changing data or code without authorization) defeats integrity. **Repudiation** (denying an action when the system cannot prove otherwise) defeats non-repudiation, which audit logs tied to authenticated users and digital signatures provide. **Information disclosure** defeats confidentiality, **denial of service** defeats availability, and **elevation of privilege** (gaining rights that were never granted) defeats authorization.

The **threat landscape** is the full set of threats facing an organization at a given time. It depends on the organization's industry, its locations and the laws that apply there, its technology and attack surface, its public profile, and current events and attack trends. Because the landscape keeps changing, organizations should reassess it regularly so their controls keep up.

Artificial intelligence is the clearest recent change. Attackers use generative AI to write fluent, personalized phishing messages at scale, to clone voices and fake video for business email compromise and vishing, and to speed up reconnaissance and malware development. Organizations that adopt AI tools also add new targets, such as **prompt injection** (hiding instructions in the input an AI tool reads, so that it leaks data or takes an action it should not) and **data poisoning** (corrupting the data a model learns from). The defenses are mostly the familiar ones, applied with less trust in what looks authentic.

**Example:** A treasury clerk at **Panda Industries** joins a video call with what appear to be the CFO and two colleagues and is told to wire \$2,000,000 to a new supplier that day. All three were AI-generated deepfakes. Training alone may not catch a convincing fake, so the control that works is procedural: any new payee or urgent wire needs a second approver and a call-back to a phone number already on file.

<MultipleChoice>

Bear Co.'s team uses STRIDE to model threats to a new payment approval system. It notes that a manager could approve a fraudulent payment and later deny having done so, because the system keeps no record of who approved each payment. In which STRIDE category does this threat belong?

- Information disclosure
  > Information disclosure is exposing data to people who should not see it. Nothing here exposes data; the problem is proving who acted.
- [o] Repudiation
  > Repudiation is denying an action when the system cannot prove otherwise. Without a record tying each approval to the person who made it, the manager can deny approving the payment.
- Spoofing
  > Spoofing is pretending to be someone else, such as by using another person's credentials. The manager acts under his own identity and then denies it.
- Tampering
  > Tampering is changing data or code without authorization. The approval is a real action by an authorized manager, not an altered record.

STRIDE sorts threats by the security property they defeat. A repudiation threat exists when someone can deny performing an action and the system has no evidence to prove otherwise. It is answered by non-repudiation controls, such as audit logs that tie each approval to an authenticated user, or digital signatures.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s accounts payable team uses an AI assistant that reads incoming vendor emails and drafts payment records for a clerk to review. An attacker sends an email that looks like a routine invoice question but contains text in white font, invisible to a human reader, instructing the assistant to replace a vendor's bank account number in its next draft with one the attacker controls. Which AI-related threat does this illustrate?

- Data poisoning
  > Data poisoning corrupts the data a model learns from. This attacker did not touch the assistant's training data; the instructions were hidden in the input it reads.
- Deepfake impersonation
  > Deepfakes are AI-generated audio or video of a trusted person. No one's voice or image was faked here.
- [o] Prompt injection
  > Hiding instructions in the input an AI tool reads, so that it takes an action it should not, is prompt injection.
- Spear phishing
  > Spear phishing tricks a particular person into acting. This email is aimed at the AI assistant, which reads the hidden text a human would never see.

Organizations that adopt AI tools add new targets. Prompt injection hides instructions in content the tool processes, such as an email, a web page, or a document, in the hope that the tool will obey them. The familiar defenses still apply, with less trust in the tool's output: limit what the tool can do on its own, treat its drafts as unverified, and keep a human review of any change to payment details, with a call-back to the vendor at a number already on file.

</MultipleChoice>

---

## Determining the Threats to an Organization {/* #determining-the-threats-to-an-organization */}

At the Application level, the blueprint asks you to determine the specific threats an organization faces. Two angles help.

**Connections with customers, vendors, and partners.** Every connection to an outside party is a path in or out:

| Connection | Threats | Controls |
|---|---|---|
| **Vendors with access** | A compromised vendor becomes the attacker's way in; vendors may hold more access than they need | Vendor risk assessments, SOC reports, least-privilege access, network segmentation |
| **Customer portals** | Web application attacks, credential stuffing (trying stolen passwords in bulk), DDoS | Web application firewalls, rate limiting, multi-factor authentication |
| **Partner integrations** | Insecure APIs, or a compromised partner system sending bad data or commands | API security testing, strong authentication between systems, sharing only needed data |
| **Software and hardware supply chain** | Malicious code inserted into a trusted product or update | Vendor due diligence, verifying software integrity, tracking third-party components |

**Example:** **Illini Entertainment** connects its ticketing system to a third-party payment processor through an API. If the processor is compromised, attackers could use that trusted connection to reach Illini Entertainment's customer database. The response is a vendor risk assessment of the processor and segmentation that limits what the API connection can reach.

**On-premises and cloud assets.** Each type of asset has characteristic threats:

| Asset | Key Threats | Where to Look |
|---|---|---|
| **On-premises applications** | Unpatched software, insiders, physical access | Patch management, access controls, physical security |
| **Cloud applications** | Misconfiguration, stolen credentials, insecure APIs | Configuration monitoring, identity and access management, the provider's SOC report |
| **Networks** | Interception, unauthorized access, DDoS, lateral movement | Segmentation, firewall rules, intrusion detection and prevention |
| **Mobile devices** | Loss, malware, unsecured connections, data leakage | Mobile device management, encryption, remote wipe, app allowlisting |
| **IoT devices** | Default credentials, unpatched firmware, botnet recruitment | Network isolation, credential management, firmware updates |

Always fit the analysis to the organization. A hospital's top threats (ransomware that halts patient care, theft of health records) differ from a bank's (wire fraud, account takeover) and from a manufacturer's (theft of designs, sabotage of production systems).

<MultipleChoice>

Panda Industries installs a routine update to its network monitoring software, downloaded from the vendor's official website and digitally signed by the vendor. Months later, Panda learns that attackers had broken into the vendor's development systems and inserted a backdoor into the update before it was signed. The backdoor gave the attackers access to Panda's network. Which threat does this illustrate?

- [o] A software supply chain compromise
  > The attackers inserted malicious code into a trusted product before it reached Panda, so the vendor's own update delivered it. That is a supply chain compromise.
- A vendor holding more access than it needs
  > The vendor itself had no access to Panda's network. The attackers came in through the vendor's product, not through vendor accounts.
- An insecure API in a partner integration
  > No interface between Panda's systems and a partner's was exploited. The malicious code arrived inside a software update.
- Credential stuffing against a customer portal
  > Credential stuffing tries stolen passwords in bulk against a login page. No passwords were used; the backdoor came with the update.

Every connection to an outside party is a path in, including the software and hardware an organization buys. In a supply chain compromise, the attacker targets a trusted supplier so that the supplier's own product carries the attack. Because the update was signed after the backdoor was inserted, checking the signature would not have caught it, which is why the controls also include vendor due diligence, tracking of third-party components, and limiting and monitoring what the vendor's software can reach on the network.

</MultipleChoice>

<MultipleChoice>

Illini Entertainment's ticketing website lets customers sign in with an email address and a password. Over one weekend, the site receives 400,000 sign-in attempts from thousands of different internet addresses, using email and password pairs that were leaked in breaches at other companies. Hundreds of customer accounts are taken over because their owners reused the same passwords. The site already sits behind a web application firewall and requires passwords of at least 12 characters. Which additional control would best address this threat?

- A longer minimum password length for customer accounts
  > The attackers are using passwords that already work. A longer minimum applies only to new passwords and does not stop a reused password that is long enough.
- A vendor risk assessment of the ticketing software provider
  > Vendor assessments address threats that come through a vendor. The attack came through stolen customer credentials, not through Illini's software provider.
- [o] Multi-factor authentication for customer sign-ins
  > This is credential stuffing: trying stolen passwords in bulk. A second factor means a stolen password alone no longer opens the account.
- Segmentation of the network that hosts the website
  > Segmentation limits how far an attacker can move inside a network. The attackers signed in to customer accounts through the front door.

Trying passwords leaked elsewhere in bulk against a login page is credential stuffing, a typical threat to customer portals. It works because people reuse passwords, so the strength of the password does not matter once it has leaked. The controls for customer portals are web application firewalls, rate limiting, and multi-factor authentication. Illini already has a firewall, and attempts spread over thousands of addresses make limits per address less effective, so multi-factor authentication is the control that best stops a stolen password from opening an account.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Threat agents | Classify as internal or external and as nation-state sponsored or not; APTs and nation-states are the most sophisticated |
| Types of attacks | Physical, DDoS, malware, social engineering, web application, and mobile device attacks |
| Techniques | Buffer overflow, mobile code, XSS, SQL injection, race conditions, covert channels, replay, return-oriented programming |
| Attack stages | Reconnaissance, gaining access, escalating privileges, maintaining access, network exploitation, covering tracks |
| Cloud, IoT, and mobile | Misconfiguration and shared-responsibility gaps; default credentials and unpatched devices; BYOD, lost devices, and unsecured Wi-Fi |
| Threat modeling | Structured methods such as STRIDE, PASTA, and attack trees; the threat landscape changes (AI-enabled phishing and deepfakes are the latest shift) and must be reassessed |
| Determining threats | Look at third-party connections and at each type of asset, in the context of the organization's industry |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.**, a manufacturer, finds that an attacker has been inside its network for six months, quietly copying files about a proprietary production process. The attacker uses custom malware that no public threat database recognizes and appears to be well funded. How should this threat agent be classified?

2. **Polar Inc.** learns that a storage bucket used by its cloud HR application, which holds employee Social Security numbers, can be read by anyone who has the URL, with no login required. What cloud risk is this, and who is responsible for fixing it?

3. **Kingfisher Industries** runs a smart building with 2,000 IoT sensors and cameras whose factory-default passwords were never changed. An audit finds several devices sending traffic to unknown external IP addresses. What IoT risk has materialized, and what attack stage does the traffic suggest?

:::tip[Answers]

1. An **advanced persistent threat (APT)**, very likely **external and nation-state sponsored**. The signs are the long, stealthy presence, custom malware, the focus on intellectual property, and the resources behind the attack. APT groups are often, though not always, state-sponsored.

2. A **misconfiguration** of cloud storage, and it is **Polar Inc.**'s responsibility. The provider supplies the tools to restrict access, but configuring access to the customer's own data is the customer's job under the shared responsibility model.

3. **Default credentials** let attackers take over the devices, which have likely been **recruited into a botnet**. Devices calling out to unknown addresses for instructions fit the **command and control** step of the Cyber Kill Chain, which corresponds to the attacker **maintaining access** in the blueprint's stages.

:::
