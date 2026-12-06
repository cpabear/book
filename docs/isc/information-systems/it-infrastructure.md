---
uid: isc-it-infrastructure
---

# IT Infrastructure

Every financial transaction a company records passes through hardware, software, and networks before it reaches the general ledger. That technology is the entity's **IT infrastructure**, and a CPA cannot judge a control without first knowing where it sits in that infrastructure. More and more of it now lives in the cloud, which changes who runs each layer and who is responsible for its controls.

This chapter starts with the basic building blocks of IT architecture, then turns to cloud computing: the service models, the deployment models, the shared responsibility between a cloud provider and its customer, and the provider's own responsibilities. It ends with COSO's guidance on governing the use of cloud services. The exam tests this material mostly at the Remembering and Understanding level, so focus on what each component does and why it matters for controls.

---

## Key Components of IT Architecture {/* #key-components-of-it-architecture */}

**IT architecture** is the overall design of an organization's technology environment: what components exist, how they connect, and how information moves among them. The blueprint highlights four components: operating systems, servers, network infrastructure, and end-user devices.

### Operating Systems {/* #operating-systems */}

An **operating system (OS)** is the software that manages a computer's hardware and provides services to the applications running on it. Windows, macOS, and Linux run most desktops and servers; iOS and Android run most mobile devices.

The operating system matters to an auditor because so many controls live there. It authenticates users, enforces file permissions and security settings, and produces the logs that show who did what. It is also a common point of attack: an unpatched OS or one left with default settings can expose every application running on it.

**Example:** **Bear Co.** runs its accounting software on a Windows server. In evaluating that environment, the auditor would ask whether the server is patched, whether user accounts follow least privilege, and whether audit logging is turned on.

<MultipleChoice>

Polar Inc.'s general ledger application requires 14-character passwords, limits each user to the screens his or her job needs, and logs every journal entry posted through those screens. The auditor finds that the Windows server the application runs on still has the vendor's default administrator password and that audit logging at the operating system level is turned off. Why does the server finding matter to the integrity of the general ledger?

- The operating system performs the application's posting calculations
  > The application, not the operating system, posts journal entries and computes balances. The operating system manages the hardware and the files the application uses.
- [o] Access at the operating system level can bypass the application's controls
  > Someone who signs in to the server as administrator can read or change the ledger's files directly, outside the application's screens, so its password rules and entry log never see the change.
- Operating system weaknesses threaten only the server's availability
  > A weak administrator password and missing logs threaten confidentiality and integrity as well, because they let someone change data without being traced.
- The application's strong password rules also protect the server's accounts
  > Application passwords protect the application only. The server's own accounts have their own settings, and here the administrator password is the vendor default.

The operating system sits beneath every application on the server. It authenticates users, enforces file permissions, and produces the logs that show who did what. If it can be entered with a default password and keeps no logs, the application's controls can be bypassed by going around the application, and the change leaves no trace. That is why an auditor evaluates the operating system's settings, not just the application's.

</MultipleChoice>

### Servers {/* #servers */}

A **server** is a computer, or a program, that provides data or services to other computers (clients) over a network. A server can be a physical machine in the company's own data center or a **virtual machine**: software that behaves like a separate computer, many of which can run on one physical host under a layer of software called a **hypervisor**.

| Server Type | Purpose | Example |
|---|---|---|
| **Application server** | Runs business applications such as ERP or CRM software | Processes journal entries in the accounting module |
| **Database server** | Stores and manages the data that applications use | Holds the general ledger database |
| **Web server** | Delivers web pages and web applications to users | Hosts the customer-facing ordering portal |
| **File server** | Provides central storage for documents | Stores financial reports and workpapers |
| **Mail server** | Sends, receives, and stores email | Handles company email, including sensitive correspondence |

Virtualization saves hardware and makes new servers quick to create, but it concentrates risk. A failure or compromise of the physical host or the hypervisor reaches every virtual machine on it, so the host and the hypervisor need tight access control and patching of their own. Each virtual machine still runs its own operating system, which must be patched, hardened, and logged like the operating system of a physical server.

<MultipleChoice>

Bear Co. moves its database server, which holds the general ledger, and its public web server from two physical machines onto one physical host in its own data center. Each now runs as a virtual machine under a hypervisor, and Bear's IT staff run the host, the hypervisor, and both virtual machines. Which statement about the new arrangement is correct?

- The virtual servers no longer need operating system patches of their own
  > Each virtual machine runs its own operating system, which must still be patched and hardened like a physical server's.
- Responsibility for the servers' security passes to the hypervisor's vendor
  > Bear runs the host, the hypervisor, and the virtual machines in its own data center. Buying hypervisor software does not move responsibility to the vendor, as it might in some cloud arrangements.
- [o] A compromise of the host or hypervisor could reach both servers at once
  > Both virtual machines depend on the same host and hypervisor, so an attacker or failure there affects the web server and the general ledger database together.
- Access controls on each server can be dropped because the hypervisor isolates them
  > The hypervisor separates the virtual machines from each other, but each server still needs its own access controls against users and attackers who reach it.

Virtualization runs several virtual servers on one physical host under a hypervisor. It saves hardware, but it concentrates risk: whoever controls, compromises, or crashes the host or the hypervisor reaches every virtual machine on it. Here that puts the internet-facing web server and the general ledger database on the same foundation, so Bear needs strong access control and patching for the host and hypervisor, while still patching, hardening, and logging each virtual server.

</MultipleChoice>

### Network Infrastructure {/* #network-infrastructure */}

**Network infrastructure** is the hardware and software that lets devices communicate. The main pieces are:

- **Routers**, which direct traffic between networks, such as between the company's internal network and the internet.
- **Switches**, which connect devices within the same network.
- **Firewalls**, which allow or block traffic according to predefined rules.
- **Load balancers**, which spread traffic across several servers so that no single server is overwhelmed.
- **Wireless access points**, which connect wireless devices to the network.

You will not be asked to configure any of these, but you should know what each one does for control purposes. A firewall, for example, is a key preventive control: if **Polar Inc.**'s firewall is misconfigured, outsiders may reach its financial systems directly.

<MultipleChoice>

Bear Co.'s customer ordering portal runs on a single web server, which slows to a crawl every holiday season. Bear adds two identical web servers and wants incoming customer requests shared among all three, so that no one server is overwhelmed. Which network component should Bear add?

- Firewall
  > A firewall allows or blocks traffic according to predefined rules. It decides whether a request may pass, not which server should handle it.
- Router
  > A router directs traffic between networks, such as between the internet and Bear's internal network. It does not spread requests across several servers that do the same job.
- Network switch
  > A switch connects devices within the same network so they can communicate. It does not decide how requests are shared among servers.
- [o] Load balancer
  > A load balancer spreads incoming traffic across several servers so that none is overwhelmed, which is the problem Bear needs to solve.

Each piece of network infrastructure has one main job: routers move traffic between networks, switches connect devices within a network, firewalls filter traffic by rule, wireless access points connect wireless devices, and load balancers distribute traffic across servers. Bear's problem is the capacity of one server, so it needs a load balancer in front of the three web servers. The load balancer also helps availability: if one server fails, the other two keep taking orders.

</MultipleChoice>

### End-User Devices {/* #end-user-devices */}

**End-user devices** are the desktops, laptops, tablets, and phones that employees use to reach the organization's systems. They are a frequent **entry point** for attacks (a phishing email opened on a laptop) and a frequent **exit point** for data (a lost phone, files copied to a personal account). Typical controls include device encryption, mobile device management (MDM) software, endpoint detection and response (EDR) tools, automatic screen locking, remote wipe, and an acceptable use policy. The [Mitigation](../security/mitigation.md) chapter covers these controls in more depth.

<MultipleChoice>

A Kodiak Corp. sales manager's laptop, which holds spreadsheets of customer names and credit limits, is stolen from her car. Kodiak is reviewing which control would best keep a thief from reading the files on a stolen laptop, whether or not the thief ever connects it to a network. Which control should Kodiak rely on most?

- [o] Encrypting the laptop's entire drive
  > Full-disk encryption leaves the files unreadable without the key, even if the thief keeps the laptop offline or removes the drive and reads it on another computer.
- Remote wipe through mobile device management
  > A remote wipe works only when the laptop connects to a network and receives the command. A thief who keeps it offline can read the files.
- Automatic screen locking after 5 minutes idle
  > A screen lock protects a running session, but a thief can restart the laptop or remove the drive and read an unencrypted disk directly.
- Endpoint detection and response software
  > EDR software detects and responds to malicious activity on a running device. It does not stop someone who has the device from reading the data stored on it.

End-user devices are a frequent exit point for data, and a lost or stolen laptop is the classic case. Several controls help: mobile device management can wipe the device remotely, screen locking protects an unattended session, and EDR tools catch malware. Only encryption protects the data itself when the thief has full physical control of the device and never lets it reach the network, which is why full-disk encryption is the first control for laptops that hold sensitive data.

</MultipleChoice>

---

## Cloud Computing {/* #cloud-computing */}

**Cloud computing** delivers computing resources (processing power, storage, databases, networking, and software) over the internet, on demand, with the customer typically paying for what it uses. Instead of buying and running its own data center, an organization rents these resources from a **cloud service provider (CSP)** such as Amazon Web Services, Microsoft Azure, or Google Cloud. Resources are pooled across many customers and can be scaled up or down quickly. NIST's widely used definition sums these features up as five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service (pay for what you use).

| Characteristic | What It Means |
|---|---|
| **On-demand self-service** | The customer sets up computing resources itself, as needed, without asking anyone at the provider |
| **Broad network access** | The service is reached over the network from many kinds of devices, such as laptops, tablets, and phones |
| **Resource pooling** | The provider serves many customers from a shared pool of resources, assigning and reassigning them as demand changes |
| **Rapid elasticity** | Capacity scales out and back in quickly, often automatically, to match demand |
| **Measured service** | Use is metered, so it can be monitored, controlled, reported, and billed |

For a CPA, the key consequence is that some controls move from the organization to the provider. Which controls move depends on the service model the organization buys.

<MultipleChoice>

Polar Inc.'s online ordering system runs on a public cloud. Polar's IT staff set it up through the provider's web portal without contacting anyone at the provider. During the holiday season, the provider's platform adds virtual servers automatically as order traffic rises and removes them when traffic falls in January, and Polar's monthly invoice charges only for the server hours it actually used. Which NIST essential characteristics do the automatic adding and removing of servers and the billing for hours used show, respectively?

- On-demand self-service; measured service
  > On-demand self-service describes Polar's staff setting up the system through the portal without the provider's help. Capacity that grows and shrinks with demand is rapid elasticity.
- Resource pooling; measured service
  > Resource pooling means the provider serves many customers from a shared pool. The capacity serving Polar growing and shrinking with Polar's traffic is rapid elasticity.
- Rapid elasticity; resource pooling
  > The servers scaling with demand is rapid elasticity, but billing for the hours used comes from metering, which is measured service, not resource pooling.
- [o] Rapid elasticity; measured service
  > Capacity that scales out and back in automatically with demand is rapid elasticity, and metering use so that Polar pays only for what it used is measured service.

NIST describes cloud computing by five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service. Scaling out for the holidays and back in afterward is rapid elasticity. Paying only for the server hours used depends on the provider metering use, which is measured service. Setting the system up through the portal is on-demand self-service, a fact the question does not ask about, and the shared infrastructure behind the public cloud is resource pooling.

</MultipleChoice>

### Cloud Service Models {/* #cloud-service-models */}

The three service models differ in how much of the technology stack the provider runs. Think of them as steps away from running everything yourself on premises:

| Model | Full Name | What the CSP Provides | What the Customer Manages | Example |
|---|---|---|---|---|
| **IaaS** | Infrastructure as a Service | Virtualized servers, storage, and networking | Operating systems, middleware, applications, and data | Renting virtual servers and installing your own software |
| **PaaS** | Platform as a Service | IaaS plus operating systems, middleware, and development tools | The applications it builds and its data | Building a custom app on a provider's development platform |
| **SaaS** | Software as a Service | A complete application, used through a browser or app | Configuration, user access, and data | Subscribing to a hosted accounting or CRM application |

:::tip[Exam Tip]

Scenario questions often ask which model is being used. Ask **who manages what**. If **Illini Entertainment** rents virtual servers and installs its own operating system and software, that is IaaS. If it builds an app on a ready-made development platform, that is PaaS. If it simply subscribes to a hosted accounting application, that is SaaS.

:::

<MultipleChoice>

Kodiak Corp. is building a custom inventory application on a cloud provider's development platform. The provider supplies the servers, storage, operating systems, database software, and development tools. Kodiak's developers write and deploy the application's code and load Kodiak's inventory data into it, and Kodiak's customers will check stock levels through the application from their phones. Under this service model, which of the following is Kodiak's responsibility?

- [o] Managing the application's code and the data it holds
  > Kodiak is using platform as a service (PaaS), where the customer manages the applications it builds and its data.
- Patching the operating systems the application runs on
  > The customer patches the operating system under infrastructure as a service. Under PaaS the provider supplies and maintains it.
- Maintaining the database software and development tools
  > Middleware and development tools are part of the platform the provider supplies under PaaS. Kodiak only uses them.
- Securing the data centers that house the servers
  > Physical security of the data centers belongs to the provider under every cloud service model.

Ask who manages what. Kodiak builds its own application on a ready-made platform that includes the operating systems, database software, and development tools, so the model is PaaS. The provider runs everything up to and including the platform; Kodiak manages the application it builds and its data. Under IaaS, Kodiak would also manage the operating systems and middleware, and under SaaS, the provider would run the application as well. The customers' phone access is a feature of the service, not a factor in who manages what.

</MultipleChoice>

### Cloud Deployment Models {/* #cloud-deployment-models */}

The **deployment model** describes who shares the cloud environment:

| Deployment Model | Description | Typical Use |
|---|---|---|
| **Public cloud** | Infrastructure shared by many unrelated customers and run by a CSP | Cost-effective standard workloads |
| **Private cloud** | Infrastructure dedicated to one organization, on its premises or hosted by a third party | Strict security or regulatory requirements |
| **Community cloud** | Infrastructure shared by organizations with common requirements, such as government agencies | Shared compliance needs |
| **Hybrid cloud** | A combination of public and private clouds, with data and applications moving between them | Sensitive data kept private, other workloads in the public cloud |

**Example:** **Bear Co.** runs its CRM system in the public cloud but keeps its core financial reporting database in a private cloud because the database is subject to stricter regulatory requirements. This hybrid approach balances cost against control.

<MultipleChoice>

Grizzly County and three neighboring counties must all protect their criminal justice records under the same state security policy. Together they contract with a provider to run a cloud environment that only local governments subject to that policy may use, and they share its cost. None of the counties moves any of its other systems to the cloud. Which deployment model is this?

- Public cloud
  > A public cloud is shared by many unrelated customers. This environment is open only to governments subject to one security policy.
- [o] Community cloud
  > A community cloud is shared by organizations with common requirements, such as a shared security policy, and is closed to everyone else.
- Private cloud hosted by a third party
  > A private cloud is dedicated to a single organization, even when a third party hosts it. Four separate counties share this one.
- Hybrid cloud
  > A hybrid cloud combines public and private clouds, with data and applications moving between them. The counties use one cloud and have moved nothing else.

The deployment model describes who shares the cloud. A public cloud is open to many unrelated customers, a private cloud serves one organization, a community cloud serves a group of organizations with common concerns such as security requirements or compliance, and a hybrid cloud combines public and private clouds. The four counties share a cloud limited to governments bound by the same state policy, which is a community cloud.

</MultipleChoice>

### The Shared Responsibility Model {/* #the-shared-responsibility-model */}

When an organization moves to the cloud, responsibility for controls is divided between the provider and the customer. A common shorthand is that the CSP is responsible for **security of the cloud** (facilities, hardware, and the virtualization layer), while the customer is responsible for **security in the cloud** (its data, its users' access, and how it configures the services it uses). The dividing line moves with the service model:

| Responsibility | On-Premises | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Physical security of data centers | Customer | CSP | CSP | CSP |
| Physical network and virtualization layer | Customer | CSP | CSP | CSP |
| Operating system patching | Customer | Customer | CSP | CSP |
| Application security | Customer | Customer | Customer | CSP |
| Data classification and protection | Customer | Customer | Customer | Customer |
| Identity and access management | Customer | Customer | Customer | Customer |

Two lessons follow. First, moving to the cloud never transfers all of the responsibility: even under SaaS, the customer decides who gets access and how its data is classified. Second, the customer still needs assurance over the controls the provider runs. It usually gets that assurance from the provider's **SOC reports**: a SOC 1® report for controls relevant to financial reporting, or a SOC 2® report for security, availability, and the other Trust Services categories. Those reports list **complementary user entity controls (CUECs)**, which are controls the provider assumes the customer will perform. When evaluating **Kingfisher Industries**' cloud environment, you would read the provider's SOC report and confirm that Kingfisher actually performs the CUECs and every other control that remains its responsibility.

<MultipleChoice>

Grizzly Inc. rents virtual servers, storage, and networking from a cloud service provider. Grizzly installs its own operating system, database software, and general ledger application on the virtual servers, and it decides which employees may sign in to the application. Which cloud service model is Grizzly using, and who is responsible for patching the operating system, respectively?

- [o] IaaS; Grizzly
  > The provider supplies only virtualized servers, storage, and networking, which is IaaS. Under IaaS the customer installs and runs the operating system, so patching it is Grizzly's job.
- IaaS; the provider
  > The model is right, but under IaaS the provider's responsibility stops at the virtualization layer. The operating system Grizzly installed is Grizzly's to patch.
- PaaS; Grizzly
  > Under PaaS the provider supplies the operating system and middleware. Grizzly installed its own operating system, so this is not PaaS.
- PaaS; the provider
  > The provider would patch the operating system under PaaS, but Grizzly installs its own operating system and database software, which marks the model as IaaS.

Ask who manages what. Grizzly rents only infrastructure (virtual servers, storage, and networking) and installs everything above it, so the model is infrastructure as a service. Under the shared responsibility model the provider secures the facilities, hardware, and virtualization layer, and under IaaS the customer is responsible for everything above that: the operating system, middleware, applications, data, and access. Grizzly therefore patches the operating system. Under PaaS the provider would patch it, and under SaaS the provider would also run the application, but even then Grizzly would still decide who has access.

</MultipleChoice>

<MultipleChoice>

Panda Industries stores customer files in cloud storage that it rents from a provider as part of an infrastructure as a service arrangement. A Panda administrator changed the storage's sharing setting from private to public while testing a new report, and outsiders downloaded the files before anyone noticed. The provider's data centers, hardware, and virtualization layer were never breached, and its latest SOC 2® report has no exceptions. Under the shared responsibility model, who was responsible for preventing this exposure?

- The provider, because it runs the storage hardware
  > The provider is responsible for security of the cloud: facilities, hardware, and the virtualization layer. None of those failed. The setting that exposed the files was Panda's.
- The provider, because data protection passes to it under IaaS
  > Data classification and protection stay with the customer under every service model, including SaaS. IaaS leaves even more with the customer.
- Panda and the provider equally, because responsibility is shared
  > Shared responsibility divides duties between the two parties; it does not make each one half responsible for every duty. This duty sits wholly on Panda's side of the line.
- [o] Panda, because it configures the services it uses
  > Security in the cloud, which includes the customer's data, its users' access, and how it configures the services it uses, is the customer's responsibility.

The shared responsibility model splits the work: the provider secures the cloud itself (facilities, hardware, and the virtualization layer), and the customer secures what it puts in the cloud and how it sets it up. A storage setting changed to public is a configuration of a service Panda uses, and protecting the data in it is a duty that always stays with the customer. The provider's clean SOC 2® report speaks to the provider's controls, not to Panda's configuration.

</MultipleChoice>

### Role and Responsibilities of the Cloud Service Provider {/* #role-and-responsibilities-of-the-cloud-service-provider */}

The CSP's role is to deliver the service it sells, on the terms set out in its contract and service level agreement (SLA). Whatever the model, its responsibilities usually include:

- **Operating and securing the layers it controls:** always the facilities, hardware, network, and virtualization layer, plus the operating system under PaaS and the application under SaaS.
- **Keeping the service available** as the SLA promises, with its own redundancy, backups, and disaster recovery, and patching and changing its components through a controlled change process.
- **Notifying customers promptly** of security incidents and outages that affect them.
- **Handling data lawfully:** storing and processing customer data only where and how the contract and the law allow, and returning or deleting it when the contract ends.
- **Giving customers assurance** over its controls, usually through SOC reports and other certifications.

The customer's job is to confirm that the contract assigns these duties clearly and to monitor that the provider meets them.

<MultipleChoice>

Bear Co. subscribes to a SaaS accounting application under a contract and service level agreement that follow common practice. Bear's controller is listing who is responsible for each control duty under the shared responsibility model. Which of the following duties belongs to the cloud service provider rather than to Bear?

- Deciding which Bear employees get administrator rights
  > Identity and access management stays with the customer even under SaaS. Bear decides who needs administrator rights and sets them up.
- Classifying Bear's data by its sensitivity
  > Data classification and protection always remain the customer's job, whatever the service model.
- [o] Notifying Bear promptly of a security incident affecting its data
  > The provider runs the application and the layers beneath it, so it is the one that detects incidents there and must tell the customers affected.
- Performing the complementary user entity controls in the provider's SOC report
  > Complementary user entity controls are, by definition, the controls the provider assumes its customers will perform.

Under SaaS the provider operates almost the whole stack: facilities, hardware, network, virtualization, operating system, and application. Its responsibilities include securing those layers, keeping the service available as the SLA promises, notifying customers promptly of incidents and outages, handling data lawfully and returning or deleting it when the contract ends, and providing assurance through SOC reports. The customer keeps its data classification, its users' access, its configuration, and the user entity controls the SOC report assumes.

</MultipleChoice>

## COSO Guidance on Cloud Computing Governance {/* #coso-guidance-on-cloud-computing-governance */}

The blueprint asks how the COSO frameworks address cloud computing governance, and the References limit that question to COSO's publication *Enterprise Risk Management for Cloud Computing* (2021). The guidance applies COSO's 2017 enterprise risk management (ERM) framework, *Enterprise Risk Management: Integrating with Strategy and Performance*, to the decision to use cloud services and to the ongoing oversight of those services, working through the framework's five components and 20 principles one by one. It also offers a roadmap for adopting cloud computing and describes the roles and responsibilities involved. Its central message is that outsourcing the technology does not outsource accountability: the board and management remain responsible for governing the entity's use of the cloud, even though the provider operates it.

In practice, cloud governance asks a handful of questions:

- **Strategy and risk appetite.** Does the cloud strategy support the organization's objectives, and do the risks it brings fit within the board's risk appetite?
- **Provider and concentration risk.** What happens if the provider suffers an outage, raises prices, or fails? How hard would it be to move to another provider (vendor lock-in)?
- **Data location and compliance.** Where is the data stored and processed, and does that location satisfy laws such as HIPAA and the GDPR?
- **Contract terms.** Do the agreements cover service levels, incident notification, the right to audit or receive SOC reports, and an exit plan?
- **Unauthorized use.** Can business units sign up for cloud services without IT, legal, or finance knowing (sometimes called "shadow IT")?
- **Ongoing monitoring.** Does management review SOC reports and service-level performance, and reassess cloud risks as the business and the provider change?

COSO's guidance organizes questions like these by the five components of the ERM framework: governance and culture (board oversight of cloud use), strategy and objective-setting (aligning cloud adoption with strategy and appetite), performance (identifying, assessing, and responding to cloud risks), review and revision (monitoring changes), and information, communication, and reporting (keeping decision makers informed). The [Mitigation](../security/mitigation.md) chapter applies the same framework to cyber risk.

<MultipleChoice>

Polar Inc. is moving its financial reporting systems to a public cloud provider that will run the hardware, operating systems, and database software. Polar's board asks how COSO's *Enterprise Risk Management for Cloud Computing* treats the decision. Which of the following statements is consistent with that guidance?

- Accountability for risks in the layers the provider runs passes to the provider
  > This is the misconception the guidance corrects. Outsourcing the technology does not outsource accountability, so Polar remains responsible for the risks of its cloud use.
- The guidance applies the 17 principles of COSO's internal control framework
  > The guidance applies COSO's enterprise risk management framework, with its five components and 20 principles, not the 17 principles of the internal control framework.
- [o] Polar's board and management stay accountable for governing its cloud use
  > COSO's central message is that the board and management remain responsible for governing the entity's use of the cloud, even though the provider operates it.
- A SOC 2® report from the provider ends Polar's need to monitor cloud risks
  > A SOC report is one source of information for monitoring, not a substitute for it. Management still reviews the reports and service levels and reassesses cloud risks as the business and the provider change.

COSO's *Enterprise Risk Management for Cloud Computing* applies the ERM framework, *Enterprise Risk Management: Integrating with Strategy and Performance*, to the decision to use cloud services and to their ongoing oversight. Its central message is that an entity can outsource the technology but not the accountability. Polar's board and management must still decide whether cloud use fits the strategy and risk appetite, oversee provider and concentration risk, data location, and contract terms, and keep monitoring the provider through its SOC reports and service levels.

</MultipleChoice>

<MultipleChoice>

Bear Co. built its order system on its cloud provider's proprietary database and messaging services. The provider has announced a 40% price increase at the next renewal. Bear's IT director estimates that moving to another provider would take 18 months, because the system would have to be rewritten for another provider's services. Bear's data is stored in the provider's U.S. data centers, and the provider's latest SOC 2® report has no exceptions. Which cloud governance question does this situation most directly raise?

- Data location and compliance with laws such as the GDPR
  > Data location matters when a law restricts where data may be stored or processed. Nothing in the facts suggests the U.S. data centers break any such rule.
- [o] Provider and concentration risk, including the cost of leaving
  > Dependence on one provider's proprietary services, a price increase Bear cannot easily escape, and an 18-month exit are the vendor lock-in that provider and concentration risk covers.
- Unauthorized use of cloud services by business units
  > Shadow IT arises when business units sign up for cloud services without IT, legal, or finance knowing. Bear's order system is a known, approved use of the cloud.
- Ongoing monitoring of the provider's SOC reports and service levels
  > Monitoring asks whether management reviews the provider's controls and performance. The clean SOC 2® report shows the provider's controls are not the problem here.

Cloud governance asks whether the organization can live with its dependence on a provider: what happens if the provider has an outage, raises prices, or fails, and how hard it would be to move elsewhere. Building on proprietary services makes leaving slow and costly, so Bear has little choice but to accept the price increase. Under COSO's guidance, the board and management should weigh that lock-in when they set the cloud strategy and respond to it with exit plans and contract terms, rather than discover it at renewal.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| IT architecture | Operating systems, servers, network infrastructure, and end-user devices each host controls and each can be attacked |
| Service models | IaaS supplies infrastructure, PaaS adds the platform, SaaS delivers the whole application |
| Deployment models | Public, private, community, and hybrid; the choice weighs cost against control and compliance |
| Shared responsibility | The CSP secures the cloud; the customer secures its data, access, and configuration; SOC reports give the customer assurance over the provider |
| CSP responsibilities | Run and secure its layers, meet the SLA, notify customers of incidents, respect data location rules, provide assurance, and return data at exit |
| COSO and cloud governance | ERM applies to cloud decisions; the board and management stay accountable for risks the provider operates |

---

## Practice Questions {/* #practice-questions */}

1. **Illini Security** plans to move its financial reporting system to a cloud environment in which the CSP provides the hardware, operating system, and middleware. Illini Security will build and deploy its own application on that platform. Which cloud service model is this?

2. **Polar Inc.** uses a SaaS accounting application. A new employee asks for administrative access to it. Under the shared responsibility model, who decides whether to grant that access: Polar Inc. or the cloud service provider?

3. **Bear Co.** wants assurance over the design and operating effectiveness of its cloud provider's controls related to security, availability, and processing integrity over the past year. What report should Bear Co. request?

:::tip[Answers]

1. **PaaS (Platform as a Service).** The CSP supplies the hardware, operating system, and middleware, and the customer builds its own application on top.

2. **Polar Inc.** Identity and access management stays with the customer even under SaaS. Polar Inc. must decide whether the employee needs administrative rights and set the permissions itself.

3. A **SOC 2® Type 2 report.** It gives an opinion on the design and operating effectiveness of controls relevant to the selected Trust Services categories (here security, availability, and processing integrity) over a period of time.

:::
