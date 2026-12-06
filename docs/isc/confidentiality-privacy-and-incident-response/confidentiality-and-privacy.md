---
uid: isc-confidentiality-and-privacy
---

# Confidentiality and Privacy

Every organization holds information it must not let out: merger plans, pricing, source code, and personal data about customers and employees. **Confidentiality** is about keeping sensitive information away from people who should not see it. **Privacy** is about respecting the rights of the people the information describes. The two overlap heavily, and both are Trust Services categories, which is why they sit together in the blueprint and in many SOC 2® reports.

This chapter begins with encryption, the main technical tool for keeping data confidential, and then draws the line between confidentiality and privacy. It covers ways to protect confidential data while applications are built and tested, data loss prevention, and what a breach costs. It then sets out controls for each stage of handling confidential data, the SOC 2® confidentiality and privacy criteria, and walkthroughs of confidentiality and privacy procedures.

---

## Encryption Fundamentals {/* #encryption-fundamentals */}

**Encryption** turns readable data (**plaintext**) into unreadable data (**ciphertext**) using an algorithm and a **key**. Only someone with the right key can turn it back (**decryption**). The strength of encryption depends on the algorithm and on keeping the keys secret, so key management is as important as the encryption itself.

### Symmetric and Asymmetric Encryption {/* #symmetric-and-asymmetric-encryption */}

| Feature | Symmetric Encryption | Asymmetric Encryption |
|---|---|---|
| **Keys** | One shared secret key encrypts and decrypts | A key pair: what one key encrypts, only the other can decrypt |
| **Speed** | Fast; suited to large volumes of data | Slower; computationally heavy |
| **Key distribution** | Hard: the secret key must reach the other party safely | Easier: the public key can be shared openly; the private key never leaves its owner |
| **Common algorithms** | AES (current standard); DES and 3DES are obsolete | RSA, elliptic curve cryptography (ECC) |
| **Typical uses** | Encrypting stored data and bulk transfers | Exchanging keys, digital signatures, encrypted email |

With asymmetric encryption, the direction matters. To send someone a confidential message, encrypt it with the **recipient's public key**, so only the recipient's private key can open it. To sign a message, the sender uses the **sender's private key**, and anyone can verify the signature with the sender's public key.

:::tip[Exam Tip]

**Symmetric = same key** shared by both parties. **Asymmetric = a pair** of public and private keys. Real systems combine them: asymmetric encryption is used to exchange a symmetric key safely, and the fast symmetric key then encrypts the data.

:::

<MultipleChoice>

Bear Co. wants to email a confidential price list to Polar Inc. so that only Polar can read it. Each company has its own public and private key pair, and each has the other's public key. Which key should Bear use to encrypt the price list?

- Bear's private key
  > Encrypting with the sender's private key creates a digital signature. Anyone with Bear's public key, which is public, could decrypt it, so it proves who sent the list but keeps it from no one.
- Bear's public key
  > Only Bear's private key could decrypt a message encrypted with Bear's public key, so Polar could not read the price list.
- Polar's private key
  > Bear does not have Polar's private key, and should never have it: a private key never leaves its owner.
- [o] Polar's public key
  > What Polar's public key encrypts, only Polar's private key can decrypt, and only Polar holds that key.

In asymmetric encryption, what one key of a pair encrypts, only the other key of that pair can decrypt. To keep a message confidential to the recipient, the sender encrypts it with the recipient's public key, which anyone may have; only the recipient's private key can open it. The sender's private key is used for the opposite purpose: signing, which proves origin and integrity but not confidentiality.

</MultipleChoice>

<MultipleChoice>

Polar Inc. receives a purchase order by email that Bear Co. has digitally signed. Polar wants to confirm that the order came from Bear and was not changed after Bear signed it. Each company has its own public and private key pair, and each has the other's public key. Which key does Polar use to verify the signature?

- Bear's private key
  > Bear used its private key to create the signature, and that key never leaves Bear. Polar does not have it and should not.
- [o] Bear's public key
  > What Bear's private key signs, only Bear's public key verifies. A signature that checks out with Bear's public key shows that the holder of Bear's private key signed the order and that it has not changed since.
- Polar's private key
  > Polar's private key decrypts messages encrypted with Polar's public key, which keeps them confidential. It plays no part in checking a signature that Bear created.
- Polar's public key
  > Polar's public key is the one Bear would use to encrypt a message that only Polar can read. It cannot verify a signature made with Bear's key.

A digital signature runs in the opposite direction from encryption for confidentiality. The sender signs with the sender's own private key, and anyone with the sender's public key can verify the signature. A signature that verifies shows that the message came from the holder of the private key and was not altered after signing. It does not keep the message secret: a signed message is not encrypted unless Bear also encrypts it with Polar's public key.

</MultipleChoice>

### Hashing {/* #hashing */}

**Hashing** is a one-way function: it turns any input into a fixed-length output (a **hash** or digest), and the input cannot be recovered from the hash. Changing even one character of the input produces a completely different hash. Hashing therefore checks **integrity** (has the data changed?) rather than providing confidentiality.

| Algorithm | Output Length | Status |
|---|---|---|
| **MD5** | 128 bits | Broken: attackers can create collisions (two inputs with the same hash) |
| **SHA-1** | 160 bits | Broken for the same reason; no longer acceptable |
| **SHA-256** (part of SHA-2) | 256 bits | Current standard |
| **SHA-3** | 224 to 512 bits | Newer standard, built on a different design |

<MultipleChoice>

Polar Inc. stores each customer's bank account number so that it can send refunds to that account later. It wants the stored numbers to be unreadable to anyone who steals a copy of the customer database. Which method should Polar apply to the account numbers it stores?

- [o] Encrypt them with AES and store the keys separately
  > Encryption makes the numbers unreadable without the key, and Polar, which holds the key, can decrypt a number when it sends a refund. Keeping the keys apart from the database means a stolen copy stays unreadable.
- Hash them with MD5 and keep only the hash value
  > MD5 is broken, but the deeper problem is that hashing is one-way. Polar could never get the account number back to send a refund.
- Hash them with SHA-256 and keep only the hash value
  > SHA-256 is the current hashing standard, but a hash cannot be turned back into the account number, so Polar could not send refunds.
- Mask all but the last four digits of each stored number
  > Static masking permanently replaces the hidden digits. It suits screens, reports, and test data, but Polar would lose the full number it needs.

A hash turns any input into a fixed-length output, and the input cannot be recovered from it. That makes hashing the right tool for checking integrity but the wrong one for data the entity must read again. Polar needs the full account number each time it pays a refund, so it needs a reversible method: encryption with AES, the current symmetric standard, with the keys managed and stored apart from the encrypted data. Choosing SHA-256 over MD5 fixes the algorithm but not the one-way problem, and static masking discards the hidden digits for good.

</MultipleChoice>

### Public Key Infrastructure (PKI) {/* #public-key-infrastructure-pki */}

Asymmetric encryption only works if you can trust that a public key really belongs to the person or website it claims to. **Public key infrastructure (PKI)** provides that trust through **digital certificates**, electronic documents that bind a public key to an identity. A **certificate authority (CA)** verifies the identity and signs the certificate, sometimes relying on a **registration authority (RA)** to do the verification. Certificates that are compromised or no longer valid are revoked and listed on a **certificate revocation list (CRL)**.

<MultipleChoice>

An attacker steals the private key for Bear Co.'s customer website. The site's digital certificate, which a certificate authority issued and signed, does not expire for another 14 months. Bear creates a new key pair at once. What else must happen to keep the attacker from passing off a fake site as Bear's?

- Bear keeps the old certificate, which holds only the public key
  > The certificate binds Bear's name to the old public key. With the matching private key, the attacker can present that certificate and pass a fake site off as Bear's until it expires.
- A registration authority verifies Bear's identity once again
  > A registration authority checks identity before a certificate is issued. Verifying Bear again does nothing about the old certificate, which stays valid.
- Bear publishes its new public key on its own website
  > A key posted on a website proves nothing about who owns it, which is why certificates exist. Browsers would go on trusting the old certificate.
- [o] The certificate authority revokes the old certificate
  > Revocation puts the certificate on the certificate revocation list, so browsers and other relying parties reject it even though it has not expired.

PKI lets others trust that a public key belongs to Bear because a certificate authority has signed a certificate that binds the two. Once the matching private key is stolen, that certificate vouches for whoever holds the key, the attacker included. Bear must ask the certificate authority to revoke it, which lists it on the certificate revocation list, and obtain a new certificate for its new key pair. New keys alone leave the old certificate valid for 14 more months.

</MultipleChoice>

### Data at Rest and Data in Transit {/* #data-at-rest-and-data-in-transit */}

| State | Description | Common Controls |
|---|---|---|
| **At rest** | Data stored on disks, in databases, or on backup media | Full-disk encryption, database encryption, encrypted backups |
| **In transit** | Data moving across a network | TLS (as in HTTPS), VPNs, secure file transfer |

**Transport Layer Security (TLS)** replaced the older, insecure SSL protocol. It uses asymmetric cryptography to authenticate the server and agree on a session key, then symmetric encryption for the data itself, and it also protects the data's integrity in transit.

<MultipleChoice>

Bear Co. sends payroll files to its payroll provider through a web portal protected by TLS 1.3. The provider keeps the files on its file servers for seven years. In Bear's vendor review, the provider says that because its portal uses TLS, the stored files are encrypted too. How should Bear's reviewer respond?

- Accept the statement, because TLS encrypts each file before it is stored
  > TLS encrypts data only while it crosses the network. The provider's server decrypts each file on arrival, and the file is then stored however the provider chooses.
- Accept the statement, because TLS also protects each file's integrity
  > TLS does protect integrity, but only in transit. Neither its encryption nor its integrity check follows the file onto the provider's disks.
- [o] Ask how the files are encrypted at rest, since TLS covers only transit
  > TLS protects data in transit. Stored files need their own controls, such as full-disk or database encryption and encrypted backups, so the reviewer should ask for evidence of them.
- Reject the portal, because TLS 1.3 uses only slow asymmetric encryption
  > TLS uses asymmetric cryptography only to authenticate the server and agree on a session key; fast symmetric encryption protects the data. The portal is a sound control for transit.

Data has two states, each with its own controls. In transit, TLS authenticates the server with asymmetric cryptography, agrees on a symmetric session key, encrypts the data with that key, and protects its integrity, but its protection ends when the file reaches the provider. At rest, the files need full-disk or database encryption, encrypted backups, and access controls. The provider's statement confuses the two states, so Bear should ask how the stored files are protected, for example by reading the provider's SOC 2® report.

</MultipleChoice>

---

## Confidentiality and Privacy Compared {/* #confidentiality-and-privacy-compared */}

| Dimension | Confidentiality | Privacy |
|---|---|---|
| **Concern** | Keeping sensitive information from unauthorized access or disclosure | Collecting, using, keeping, sharing, and disposing of **personal information** in line with the entity's commitments and the law |
| **What is protected** | Any sensitive information: trade secrets, financial data, plans, and personal data | Information about identifiable people: customers, employees, patients |
| **Typical source of the obligation** | Contracts, nondisclosure agreements, and the entity's own policies | Laws and regulations (such as HIPAA and the GDPR) and the entity's privacy notice |
| **Trust Services category** | Confidentiality (C1) | Privacy (P1-P8) |
| **Example** | Keeping **Bear Co.**'s merger plans from leaking | Making sure **Bear Co.** tells customers how it will use their email addresses, and uses them only that way |

Privacy depends on confidentiality, since personal data that leaks has obviously been mishandled. But privacy goes further. It also covers notice, consent, limits on use, and individuals' rights to see and correct their data, none of which encryption addresses. And much confidential information, such as a proprietary formula, has nothing to do with privacy at all.

<MultipleChoice>

Bear Co.'s checkout page tells customers that their email addresses will be used only to send order confirmations. Bear's marketing team later uses the stored addresses to email customers promotions for a partner's products. The addresses never leave Bear's encrypted customer database, and only authorized marketing staff can query it. Which of the following best describes the situation?

- A confidentiality failure, because marketing staff could read the addresses
  > Confidentiality means keeping information from unauthorized people. The marketing staff are authorized, and the addresses stayed in Bear's encrypted database.
- [o] A privacy failure, because Bear used the addresses for an unstated purpose
  > Privacy covers how personal information is used, not only who can see it. Bear's notice limited the addresses to order confirmations, and Bear used them for marketing without consent.
- A confidentiality failure, because the addresses were never anonymized
  > Anonymization is one way to protect data shared for analysis. Its absence is not a confidentiality failure when only authorized staff inside Bear use the data.
- No failure, because the addresses stayed in an encrypted database
  > Encryption keeps data from outsiders, but it says nothing about whether the entity's own use of personal data matches what it told people.

Confidentiality is about keeping sensitive information from unauthorized access or disclosure, and nothing here was disclosed: the addresses stayed in an encrypted database open only to authorized staff. Privacy goes further. It covers notice, consent, and limits on how personal information is used. Bear told customers it would use their addresses only for order confirmations, so using them for promotions without consent breaks its privacy commitments, a matter for the choice and consent (P2) and use (P4) criteria. Encryption cannot cure a privacy failure of this kind.

</MultipleChoice>

---

## Protecting Confidential Data in Applications {/* #protecting-confidential-data-in-applications */}

The blueprint asks how confidential data is protected during the design, development, testing, and implementation of applications that use it. The main concern is that developers and testers need realistic data, but they should not see real Social Security numbers or card numbers. Several techniques help:

| Method | What It Does | Reversible? | Typical Use |
|---|---|---|---|
| **Data obfuscation** | The general term for disguising data so that it is useless to unauthorized viewers; masking and scrambling are forms of it | Depends on the technique | Any non-production use |
| **Masking** | Replaces some or all characters with substitutes, such as showing only XXX-XX-1234 | Static masking: no. Dynamic masking hides data on screen but leaves the stored value intact | Screens, reports, and test data |
| **Scrambling (shuffling)** | Mixes up characters or swaps values among records | Generally no | Test environments |
| **Tokenization** | Replaces the sensitive value with a random token; the real value is kept in a secured token vault | Yes, but only through the vault | Payment card data (reduces PCI DSS scope) |
| **Encryption** | Transforms data with a key | Yes, with the key | Stored and transmitted data |
| **Pseudonymization** | Replaces identifiers with artificial ones; the link back is kept separately | Yes, with the separately held information | Analytics on personal data (still personal data under the GDPR) |
| **Anonymization** | Removes identifying information permanently | No | Research and aggregate analysis |

Each stage of the development life cycle has its own job:

| Stage | Protection Step |
|---|---|
| **Design** | Classify the data the application will use and define how each class must be protected |
| **Development** | Build tokenization, masking, and encryption into the application |
| **Testing** | Use masked, tokenized, or synthetic test data instead of real production data |
| **Implementation** | Turn on dynamic masking and access controls in production, and extend data loss prevention monitoring to the new application |

**Example:** **Polar Inc.** is building a new payroll application. Developers and testers never see real employee Social Security numbers: the security team supplies test data in which every number has been replaced with a token, so the application's logic can be tested without exposing actual values.

<MultipleChoice>

Kingfisher Industries wants to give university researchers data about its customers' purchases. Its privacy officer requires that no one, including Kingfisher itself, be able to link the shared records back to individual customers. Which method should Kingfisher apply to the data before sharing it?

- [o] Anonymization
  > Anonymization removes identifying information permanently, so no one, Kingfisher included, can link the records back to customers.
- Encryption
  > Encryption is reversible by anyone with the key. Kingfisher holds the key, so it could still decrypt and identify the customers.
- Pseudonymization
  > Pseudonymization replaces identifiers with artificial ones but keeps the link back in a separate place. Whoever holds that information, here Kingfisher, can reidentify the customers.
- Tokenization
  > Tokenization replaces values with tokens while the real values stay in a token vault, where they can be retrieved. The link back still exists.

The methods differ in whether the data can be traced back to a person. Encryption, tokenization, and pseudonymization are all reversible by whoever holds the key, the vault, or the separately kept link, which is why pseudonymized data is still personal data under the GDPR. Only anonymization removes identifying information permanently, which is what the privacy officer requires.

</MultipleChoice>

<MultipleChoice>

Kingfisher Industries' call center agents need to see the last four digits of a customer's card number to confirm the customer's identity, but they should never see the full number. Kingfisher's billing system reads the same customer database and must still read the full stored number to charge each card every month. Which method should Kingfisher apply to the card numbers on the agents' screens?

- [o] Dynamic masking
  > Dynamic masking hides all but the last four digits on the agents' screens while leaving the stored number intact, so the billing system can still read it.
- Pseudonymization
  > Pseudonymization replaces identifiers with artificial ones and keeps the link back elsewhere. The agents would see an artificial value, not the last four digits they need.
- Scrambling
  > Scrambling mixes up characters or swaps values among records, which suits test environments. Here the agents would see digits that are not the customer's.
- Static masking
  > Static masking permanently replaces the hidden digits in the stored data. It would hide them from the agents, but the billing system would lose the full number it needs.

The methods differ in where they act and whether they can be reversed. Dynamic masking hides data on the screen, showing a viewer only what the viewer needs, such as XXXX-XXXX-XXXX-1234, while the stored value stays intact for the systems that need all of it. Static masking and scrambling change the data itself, which suits test data and reports where the full value is never needed, and pseudonymization replaces the number altogether. In production, dynamic masking goes with access controls that decide which roles, if any, may see the full number.

</MultipleChoice>

---

## Data Loss Prevention (DLP) {/* #data-loss-prevention-dlp */}

**Data loss prevention (DLP)** is the set of tools, policies, and processes that detect and stop sensitive data from leaving the organization without authorization.

| Type | Where It Works | What It Watches |
|---|---|---|
| **Network DLP** | At the points where traffic leaves the network | Email, web uploads, file transfers |
| **Endpoint DLP** | On laptops and workstations | Copying to USB drives, printing, uploads from the device |
| **Cloud DLP** | Inside SaaS and cloud platforms | File sharing links, data moving between cloud services |

DLP tools work in three steps. They **inspect content** for patterns such as card numbers, Social Security numbers, or document labels; they **consider context**, such as who is sending, to whom, and where; and they **enforce policy** by blocking, quarantining, encrypting, or alerting.

**Example:** **Illini Security** sets its network DLP to flag any outbound email containing more than 10 numbers in Social Security number format. When an employee tries to email a spreadsheet of 500 customer SSNs to a personal address, the DLP tool blocks the email and alerts the security team.

DLP is only as good as its rules. It can protect only the kinds of data it has been configured to recognize, so its rules must track the organization's data classification scheme and be updated as new kinds of sensitive data appear.

<MultipleChoice>

Kingfisher Industries' network DLP blocks outbound email and web uploads that contain customer account numbers. A review finds that sales staff often copy customer lists to USB drives from their company laptops while working at home, off the corporate network, and nothing records it. Which addition best addresses this gap?

- Network DLP rules that cover more kinds of sensitive customer data
  > Network DLP watches traffic where it leaves the corporate network. Copying a file to a USB drive at home never crosses that network, so new rules there would not see it.
- [o] Endpoint DLP on the laptops, with rules for removable media
  > Endpoint DLP runs on the device itself, so it can see, block, or log copies to USB drives wherever the laptop is.
- Cloud DLP inside the company's file-sharing service
  > Cloud DLP watches data in SaaS and cloud platforms, such as sharing links. The copying here happens on the laptop, not in a cloud service.
- Full-disk encryption on each laptop's internal drive
  > Full-disk encryption protects the data if a laptop is lost or stolen. It does nothing to stop an authorized user from copying files to a USB drive.

DLP works only where it can see the data. Network DLP sits where traffic leaves the network; endpoint DLP runs on laptops and workstations and watches copying to USB drives, printing, and uploads from the device; and cloud DLP works inside SaaS and cloud platforms. Kingfisher's gap is on the laptops, off the network, so it needs endpoint DLP with rules that block or log copies of customer data to removable media, built on the same data classes as its network rules.

</MultipleChoice>

---

## Financial and Operational Implications of a Data Breach {/* #financial-and-operational-implications-of-a-data-breach */}

A data breach costs far more than the immediate cleanup:

| Category | Examples |
|---|---|
| **Direct financial costs** | Forensic investigation, legal counsel, notifying affected people, credit monitoring, call centers |
| **Regulatory and legal** | Fines and penalties (the GDPR allows fines up to €20 million or 4% of worldwide annual turnover, whichever is higher), lawsuits, settlements, mandated audits |
| **Operational** | Systems taken offline, disrupted operations, staff pulled from regular work |
| **Reputational** | Lost customers, harder sales, negative press, a falling stock price |
| **Insurance** | Higher premiums at renewal, deductibles, and disputes over coverage |

Industry studies put the average total cost of a breach in the millions of dollars. Organizations that encrypt sensitive data, detect breaches quickly, and have a tested response plan generally lose less, because less data is exposed and the incident is contained sooner.

**Example:** **Kingfisher Industries** suffers a breach that exposes 200,000 customer payment records. The direct costs are \$2 million for notification and credit monitoring, \$1.5 million for forensic investigation, and a \$3 million regulatory penalty, a total of \$6.5 million. Lost customers and brand damage cost more than another \$5 million over the next two years.

Encryption also changes what a breach costs, because notification duties generally attach to data an outsider can read. HIPAA requires notice only for unsecured health information, the GDPR does not require telling individuals about a breach of data that was unintelligible to anyone without the key, and most state laws exempt encrypted personal information unless the key was taken too. If a stolen laptop's drive was encrypted and its key kept elsewhere, the organization still investigates and documents the loss, but it may owe no notices, and it avoids the notification, credit monitoring, and call center costs that grow with every person affected. [Incident Response](./incident-response.md#encrypted-data-and-the-duty-to-notify) sets out the rules.

<MultipleChoice>

Polar Inc. is estimating the cost of two possible incidents. In each, a sales laptop holding the names, addresses, and Social Security numbers of 20,000 customers is stolen from a car. In the first, the laptop's drive is unencrypted. In the second, the drive uses full-disk encryption, and the key is held only in Polar's key management system, apart from the laptop. Which cost is the second incident most likely to avoid?

- Investigating what the laptop held and how it was lost
  > Polar must still investigate, if only to confirm what was on the drive and that the key was not taken with it.
- Replacing the laptop and restoring the employee's files
  > The laptop is gone either way. Encryption protects the data, not the hardware or the employee's lost working time.
- Disabling the laptop's accounts and reviewing its access logs
  > Polar should still disable the device's credentials and check them for misuse. Encryption does not remove that work.
- [o] Notifying the customers and paying for credit monitoring
  > Breach notification laws generally do not apply to encrypted data whose key was kept safe, so Polar may owe no notices, and the costs that grow with each affected person fall away.

Breach costs fall into direct, regulatory and legal, operational, reputational, and insurance categories, and encryption changes several of them. Most state laws exempt encrypted personal information from notification when the key was not also compromised, and HIPAA and the GDPR have similar rules. With the key kept elsewhere, the second laptop's data is unreadable to the thief, so Polar likely avoids notifying 20,000 customers, paying for credit monitoring, and staffing a call center, and with them much of the regulatory and reputational fallout. It still investigates, documents the loss, replaces the laptop, and secures its accounts.

</MultipleChoice>

<MultipleChoice>

Kingfisher Industries, which is subject to the GDPR, had worldwide annual turnover of €300 million in its preceding financial year, €100 million of it from customers in the European Union. A supervisory authority is considering a fine at the GDPR's highest level for infringing the regulation's basic principles for processing personal data. What is the most the authority can fine Kingfisher?

- €4 million
  > This takes 4% of Kingfisher's EU turnover. The percentage applies to worldwide annual turnover.
- €12 million
  > This is 4% of worldwide turnover, but the maximum is that amount or €20 million, whichever is higher.
- [o] €20 million
  > The maximum is the higher of €20 million and 4% of worldwide annual turnover. 4% of €300 million is €12 million, so the €20 million figure applies.
- €32 million
  > This adds the two figures together. The GDPR uses whichever of them is higher, not their sum.

At its highest level, the GDPR allows fines of up to €20 million or 4% of the undertaking's worldwide annual turnover for the preceding financial year, whichever is higher. Kingfisher's 4% figure is €300 million × 4% = €12 million, which is lower than €20 million, so the most it can be fined is €20 million. Only a company with worldwide turnover above €500 million faces a maximum above €20 million. Fines are one of the regulatory and legal costs of a breach, alongside lawsuits, settlements, and mandated audits.

</MultipleChoice>

---

## Controls Over Confidential and Personal Data {/* #controls-over-confidential-and-personal-data */}

The blueprint asks you to determine controls and data management practices to securely **collect, process, store, transmit, and delete** confidential data or data subject to privacy rules. Those five verbs map onto the data life cycle described in the [Data Management](../data-management/data-management.md) chapter:

| Activity | Key Controls |
|---|---|
| **Collect** | Notice and consent where required, collecting only the data needed, input validation, classifying data when it enters the system |
| **Process** | Role-based access and least privilege, audit logging, data quality checks |
| **Store** | Encryption, access control lists, classification labels, encrypted backups, retention schedules |
| **Transmit** | TLS, VPNs, encrypted email, secure file transfer |
| **Delete** | Secure deletion or destruction at the end of the retention period, with documentation |

Controls start with **data classification**, because the organization cannot protect data appropriately until it knows how sensitive the data is. A common four-level scheme:

| Level | Harm If Disclosed | Example |
|---|---|---|
| **Public** | None | Marketing materials |
| **Internal** | Minor | Internal memos |
| **Confidential** | Significant | Unreleased financial statements |
| **Restricted** | Severe | Personal data, health information, trade secrets |

A **retention schedule** sets how long each class of data is kept: long enough to meet legal, regulatory, contractual, and business needs, and no longer. Data kept past its purpose adds cost and risk without adding value, since every extra record is one more that can be breached. Privacy rules make the point directly: the GDPR's storage limitation principle and privacy criterion P4 both require personal information to be kept only as long as needed, and the confidentiality criteria expect confidential information to be protected from erasure during its retention period (C1.1) and destroyed when that period ends (C1.2).

Deletion deserves care, because ordinary deletion usually leaves the data recoverable. NIST's guidance on media sanitization (SP 800-88, revised in 2025) describes three levels: **clear** (overwriting data so ordinary tools cannot recover it), **purge** (techniques such as cryptographic erase or degaussing that defeat even laboratory recovery), and **destroy** (shredding, disintegrating, or incinerating the media). **Crypto-shredding**, destroying the encryption keys for data that was always stored encrypted, makes the data unreadable without touching the media. **Degaussing** erases magnetic media with a strong magnetic field; it does nothing to solid-state drives or flash memory, which store data electronically. Overwriting is also unreliable on solid-state drives, which spread data across spare memory blocks that ordinary overwriting cannot reach. Crypto-shredding is often the only practical method in the cloud, where the customer cannot reach the provider's drives and copies of its data may sit in replicas and backups; it works only if the data was encrypted from the start and the keys were kept apart from it. Whatever the method, the organization should document the destruction.

<MultipleChoice>

Polar Inc. keeps a client's data in a cloud database that encrypts everything it stores, using keys that Polar alone controls. When the contract ends, Polar must make the client's data unrecoverable. The data sits on the cloud provider's solid-state drives, which Polar cannot physically reach and which also hold other customers' data, and copies exist in the provider's backups. Which method should Polar use?

- Clearing by overwriting the data
  > Overwriting through the database reaches only the copy the database shows. It cannot reach the backups or the spare blocks of the solid-state drives, and clearing protects only against ordinary recovery tools.
- [o] Crypto-shredding
  > Destroying the keys makes every encrypted copy of the data unreadable, on the drives and in the backups alike, without touching the media.
- Degaussing
  > Degaussing erases magnetic media and does nothing to solid-state drives. Polar cannot reach the provider's drives in any case.
- Physical destruction of the drives
  > Destruction would work for media Polar owns, but Polar cannot reach the provider's drives, and destroying them would also destroy other customers' data.

NIST's media sanitization guidance describes clearing, purging, and destroying media. Crypto-shredding, a form of cryptographic erase, makes data unreadable by destroying the keys rather than the media, so it reaches every copy wherever it is stored. It is the practical choice here because the data was always encrypted, Polar alone holds the keys, and the media are out of Polar's reach. Polar should document the destruction of the keys.

</MultipleChoice>

<MultipleChoice>

Bear Co. is designing controls over how it collects, processes, stores, transmits, and deletes confidential and personal data. Its systems hold customer records, employee files, marketing materials, and unreleased financial statements, and Bear has not yet decided how sensitive each kind of data is. Which step should Bear take first?

- Encrypt all stored data and every backup with AES
  > Encryption is one control for stored data. Until Bear knows how sensitive each kind of data is, it cannot tell what else each needs, such as who may see it and how long to keep it.
- Write DLP rules for each kind of data it holds
  > DLP rules must track the classification scheme, because a tool protects only the kinds of data it is set to recognize. Written first, they leave gaps.
- Set a retention period for each type of record
  > A retention schedule sets how long each class of data is kept, so the classes must exist before the schedule can be written.
- [o] Classify each kind of data by its sensitivity
  > Controls start with classification. Bear cannot protect data appropriately until it knows how sensitive it is, and each later control is set by class.

Data classification comes first because every other control depends on it. A four-level scheme ranks data by the harm disclosure would cause: marketing materials are public, unreleased financial statements confidential, and customer and employee personal data restricted. Once each kind of data has a level, Bear can set controls for each activity by class: notice and consent at collection, least privilege at processing, encryption and retention periods at storage, TLS in transit, and secure deletion at the end of the retention period. DLP rules are then written for the classes that must not leave.

</MultipleChoice>

---

## SOC 2® Confidentiality and Privacy Criteria {/* #soc-2-confidentiality-and-privacy-criteria */}

In a SOC 2® engagement that includes these categories, the service auditor evaluates the service organization's controls against additional criteria, on top of the common criteria.

### Confidentiality (C1) {/* #confidentiality-c1 */}

| Criterion | Focus |
|---|---|
| **C1.1** | The entity identifies and maintains confidential information to meet its confidentiality objectives, including setting how long it is retained and protecting it until then |
| **C1.2** | The entity disposes of confidential information to meet its confidentiality objectives, once its retention period ends |

### Privacy (P1-P8) {/* #privacy-p1-p8 */}

| Criteria | Topic | Focus |
|---|---|---|
| **P1** | Notice | The entity tells people about its privacy practices |
| **P2** | Choice and consent | The entity offers choices and obtains consent where required |
| **P3** | Collection | Personal information is collected only for the purposes identified |
| **P4** | Use, retention, and disposal | Personal information is used only for the stated purposes, kept only as long as needed, and disposed of securely |
| **P5** | Access | People can see and correct their personal information |
| **P6** | Disclosure and notification | Personal information is disclosed to third parties only as permitted, and breaches are reported to the people affected |
| **P7** | Quality | Personal information is kept accurate, complete, and relevant |
| **P8** | Monitoring and enforcement | The entity monitors compliance and handles privacy inquiries and complaints |

The controls over classification, retention, and disposal described above are the ones a service auditor maps to these criteria. As in every SOC 2® category, a finding is either a **design deficiency** (**Bear Co.** has no requirement at all to encrypt confidential client data at rest) or an **operating deviation** (Bear Co. requires encryption, but an administrator turned it off for three months during a system migration). [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains the distinction and how a finding reaches the report, and its [confidentiality and privacy case](../soc-engagements/evaluating-soc-2-controls.md#case-4-confidentiality-and-privacy) tests the deletion of customer data under C1.2 and P4.3.

<MultipleChoice>

Bear Co.'s SOC 2® examination includes the confidentiality category. Bear's policy sets a retention period for each type of confidential client data, and the data is encrypted and protected throughout that period. But Bear has no procedure to identify or dispose of client data once its retention period ends, and files from engagements that closed years ago remain on its servers. Which confidentiality criterion does this finding relate to, and how should the finding be classified, respectively?

- C1.1; design deficiency
  > C1.1 covers identifying and maintaining confidential information, including setting its retention period and protecting it until then, which Bear does. The gap is disposal, which is C1.2.
- C1.1; operating deviation
  > Bear's retention periods and protection work, so C1.1 is not the problem. And no disposal control failed to operate; none exists.
- [o] C1.2; design deficiency
  > C1.2 covers disposing of confidential information once its retention period ends. Bear has no procedure for it, so a needed control is missing, which is a design deficiency.
- C1.2; operating deviation
  > The criterion is right, but an operating deviation is a suitably designed control that was not performed as designed. Here there is no disposal control to perform.

The confidentiality category has two criteria: C1.1, identifying and maintaining confidential information, including its retention period and protection, and C1.2, disposing of it to meet the entity's objectives. Old client files that were never disposed of relate to C1.2. Because Bear has no disposal procedure at all, the finding is a design deficiency; had Bear's procedure existed but been skipped, it would be an operating deviation.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s SOC 2® examination includes the privacy category. Polar's privacy notice clearly describes how it collects and uses personal information, and its commitments include telling customers within 30 days when their personal information is breached. After an intrusion exposed the records of 8,000 customers, Polar notified its regulator on time but never notified the customers. To which group of privacy criteria does this finding relate?

- Notice (P1)
  > P1 covers the privacy notice, which tells people about the entity's privacy practices. Polar's notice is adequate; what is missing is a breach notification, which is a different thing.
- Use, retention, and disposal (P4)
  > P4 covers using personal information only for the stated purposes, keeping it only as long as needed, and disposing of it securely. Nothing here shows misuse or over-retention.
- [o] Disclosure and notification (P6)
  > P6 includes notifying affected people of breaches as the entity has committed to do. Polar told the regulator but not the 8,000 customers.
- Monitoring and enforcement (P8)
  > P8 covers monitoring compliance and handling privacy inquiries and complaints. The finding is about a notice that was never sent, which falls under P6.

The privacy criteria follow personal information through its life. P1 deals with the privacy notice, the statement of the entity's practices, while P6 deals with disclosing personal information to third parties and notifying people when it is breached. The two words are easy to confuse. Polar's privacy notice was fine, but Polar broke its commitment to tell affected customers about the breach, so the finding relates to P6.

</MultipleChoice>

---

## Walkthroughs of Confidentiality and Privacy Procedures {/* #walkthroughs-of-confidentiality-and-privacy-procedures */}

The blueprint asks you to walk through an organization's procedures relevant to confidentiality and privacy and compare what you observe with the documented policy. The method is the same as for security walkthroughs (see [Security Testing](../security/security-testing.md)): select a procedure, read the policy, trace an instance through the process, ask the people involved, and compare. For confidentiality and privacy, good procedures to choose include how personal data is collected and consent recorded, how access to confidential data is granted and removed, how data is disposed of, and how breaches are escalated and reported.

| Area | What to Look For |
|---|---|
| **IT risk management** | Risk assessments that include confidentiality and privacy risks |
| **Human resources** | Confidentiality agreements signed at hiring; access to confidential data removed promptly at termination |
| **Training and education** | Privacy and data handling training delivered as often as the policy requires |
| **Incident response** | Breach notification procedures that meet regulatory deadlines |
| **Vendor management** | Contracts with confidentiality and data protection terms for vendors that handle the data |

**Example:** **Illini Entertainment**'s policy requires access to customer personal data to be removed within 24 hours of an employee's termination. In a walkthrough, the auditor finds that two terminated employees kept access for 15 days. The policy is suitably designed but was not followed, so this is an **operating deviation**.

<MultipleChoice>

Kingfisher Industries' privacy policy requires every employee with access to customer personal data to complete privacy training each year. In a walkthrough, the auditor learns that the training system assigns the course only to customer service staff. All 140 customer service employees completed it, but 35 finance and IT employees who can also reach customer data were never assigned the course. How should the auditor classify this finding?

- [o] A design deficiency, as the procedure misses staff the policy covers
  > The training procedure, as built, never reaches the finance and IT staff who have access, so it cannot meet the policy even when it runs perfectly.
- An operating deviation, as 35 employees with access went untrained
  > A deviation is a suitably designed procedure that was not followed. Here the procedure was followed exactly; it was never designed to include these employees.
- No finding, since every employee assigned the course completed it
  > Completion by everyone assigned shows that the procedure ran as built. The policy covers everyone with access, so the assignment rule itself falls short.
- No finding, since finance and IT staff do not deal with customers directly
  > The policy turns on access to customer personal data, not on dealing with customers. Finance and IT staff with access are covered.

A walkthrough compares the observed procedure with the documented requirement. Kingfisher's policy covers every employee with access to customer personal data, but its training system assigns the course by department, so 35 employees with access are left out by design. The finding is a design deficiency, not an operating deviation, because the procedure did exactly what it was built to do. Kingfisher should assign training from its access lists rather than by department, and then train the 35 employees.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Encryption | Symmetric is fast for bulk data; asymmetric solves key exchange and enables signatures; hashing checks integrity |
| Confidentiality vs. privacy | Confidentiality protects sensitive information; privacy governs personal information and individuals' rights |
| Protecting data in applications | Masking, scrambling, tokenization, encryption, pseudonymization, and anonymization; never test with real sensitive data |
| DLP | Inspects content and context on networks, endpoints, and cloud services; only as good as its rules |
| Breach costs | Direct, regulatory, operational, reputational, and insurance costs; encryption with a safely kept key can remove notification costs |
| Data handling controls | Classify first, then control collection, processing, storage, transmission, and deletion |
| SOC 2® criteria | Confidentiality C1.1-C1.2; privacy P1-P8 |
| Walkthroughs | Compare observed procedures with documented policies |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.** stores customer payment data in a cloud database encrypted with AES-256 and sends it to its payment processor over TLS 1.3. A new developer proposes adding MD5 hashes to check that files are not altered in transfer. Should the security team approve?

2. In a SOC 2® engagement at **Polar Inc.**, the auditor tests confidentiality controls. Polar Inc.'s retention policy requires client files to be securely deleted 90 days after an engagement ends, and a scheduled deletion procedure exists. The auditor finds client files from engagements that ended eight months ago still on the file server. Is this a design deficiency or an operating deviation?

3. **Illini Security** installs a DLP tool with rules that block outbound email containing credit card numbers, but it creates no rules for Social Security numbers, health records, or source code. Six months later an employee emails 1,000 patient health records to an outside address and no alert fires. What went wrong, and what should the team have done?

:::tip[Answers]

1. **No.** MD5 is broken: attackers can create two different files with the same MD5 hash, so it cannot be trusted to show that a file is unchanged. Any integrity check should use **SHA-256** or stronger. TLS already protects the integrity of data in transit, so an additional check is useful mainly for files at rest or end-to-end verification, and it must use a current algorithm.

2. An **operating deviation**. The control (a 90-day retention rule with a scheduled deletion procedure) is suitably designed; it was not performed. The auditor would report a deviation and evaluate its effect on criterion C1.2, which covers disposal of confidential information.

3. The DLP **rules were incomplete**: the tool can block only the kinds of data it is set to recognize. Illini Security should have classified all of its sensitive data (card data, personal data, health information, intellectual property) first, written DLP rules for each class, and tested that each rule actually detects its data type.

:::
