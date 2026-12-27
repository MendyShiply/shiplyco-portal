# Rules check: receiving, labels, storage, billing, disposal

Checked: December 2026, by the rules-checker helper.
Scope: receiving and LPN labels (docs/requirements.md section 3), pallet and carton labels,
storage records, storage billing, disposal and sale of stored goods, and the customer
"Disposal Authorization Agreement" in the disposeModal in `index.html`
(sent by `submitDisposalRequest()` in `features/inventory/inventory.js`).

**This is not legal advice.** It is a list of rules found in public sources and questions to
bring to a lawyer.

**How the sources were read.** Web search worked. Opening pages directly did not: the session's
network blocked statutes.capitol.texas.gov, capitol.texas.gov, texas.public.law,
law.cornell.edu and web.archive.org. So the Texas Chapter 7 points below come from search
result summaries of the Texas sections and from the uniform UCC Article 7 text, which Texas
follows closely. **Before relying on any day count or notice rule, read the current Texas text
at the official link.** To let a later check read the pages, allow those hosts in the
session's network settings.

Official Texas text, Chapter 7: https://statutes.capitol.texas.gov/Docs/BC/htm/BC.7.htm

---

## Must do

### Texas warehouse law (Business and Commerce Code Chapter 7)

1. **Know that Chapter 7 applies to you.** Storing goods for a fee makes Shiply a "warehouse"
   under Chapter 7. The sections that matter most here are 7.202 (receipt terms), 7.204 (duty
   of care and liability limits), 7.206 (ending storage), 7.209 (warehouse lien) and 7.210
   (enforcing the lien by sale).
   Source: https://statutes.capitol.texas.gov/Docs/BC/htm/BC.7.htm

2. **Your terms cannot cut below the statute.** Under 7.202, a warehouse may add its own terms
   to a receipt or storage agreement, but a term that conflicts with the chapter, or weakens
   the duty to deliver (7.403) or the duty of care (7.204), is void.
   Source: https://texas.public.law/statutes/tex._bus._&_com._code_section_7.202

3. **You owe reasonable care for stored goods.** Section 7.204 makes a warehouse liable for
   loss or damage caused by its failure to use the care a reasonably careful person would use.
   A liability cap is allowed if it is written in the receipt or storage agreement, but in the
   uniform text a cap does not protect against conversion (using or disposing of the goods
   wrongly). A storer may ask in writing for higher coverage at a higher rate.
   Sources: https://texas.public.law/statutes/tex._bus._&_com._code_section_7.204 ,
   uniform text https://www.nysenate.gov/legislation/laws/UCC/7-204

4. **You have a lien, but only for the listed charges.** Section 7.209 gives a warehouse a lien
   on the stored goods for storage, handling and related charges. This is what lets you hold
   or eventually sell goods for an unpaid bill.
   Source: https://texas.public.law/statutes/tex._bus._&_com._code_section_7.209

5. **Ending storage needs written notice first.** Under 7.206 a warehouse can end storage by
   notice to the customer. A 2005 Texas Senate bill analysis and the uniform text both say that
   if no storage period is fixed, the notice must give **at least 30 days** to pay and remove
   the goods. Only if the goods are not removed may the warehouse sell them under 7.210. There
   are faster paths for goods that are about to spoil or lose value, and for goods that turn
   out to be a hazard you were not told about.
   Sources: https://capitol.texas.gov/tlodocs/79R/analysis/pdf/SB01593F.pdf ,
   uniform text https://www.law.cornell.edu/ucc/7/7-206

6. **Selling goods for an unpaid bill has strict steps.** Under 7.210:
   * Goods stored by a **merchant in the course of its business** (most of your ecommerce and
     FBA customers) may be sold in a "commercially reasonable" way after notice to everyone
     known to claim an interest.
   * For other storers, the uniform text requires: notice to everyone known to claim an
     interest; an itemized statement of the claim and a description of the goods; a demand
     to pay within **at least 10 days** of receipt of the notice; a newspaper ad **once a week
     for two weeks in a row**; and a sale **at least 15 days** after the first ad.
   * Extra money from the sale beyond your charges belongs to the owner, not to you.
   * Failing the steps makes the warehouse liable for damages, and a willful failure is
     treated as conversion.
   Sources: https://texas.public.law/statutes/tex._bus._&_com._code_section_7.210 ,
   uniform text https://nysenate.gov/legislation/laws/UCC/7-210
   **Portal note:** the portal has no flow for this today. The only disposal flow is the
   customer's own request. Unpaid or abandoned goods must not go through that flow.

### Amazon FBA labels and prep

7. **Each pallet needs four FBA Pallet ID labels**, one at the top center of each side, and
   **each box on the pallet still needs its own FBA Box ID label**. Labels must stay uncovered
   and scannable. A box holds one shipment ID only, and every box on a pallet must belong to
   the same shipment ID. Missing box labels can lead Amazon to block future shipments.
   Sources: https://sellercentral.amazon.com/gp/help/external/G200141510 ,
   https://sellercentral.amazon.com/gp/help/external/G200178470

8. **Pallet build:** Amazon's forum and freight forwarder guides give 40 x 48 inch wood pallets
   (GMA Grade B or better, four way entry), at most 72 inches tall for a single pallet, at most
   1,500 lb. Confirm on Amazon's own page before coding limits into the portal.
   Sources: https://sellercentral.amazon.com/gp/help/external/G200141510 ,
   https://www.flexport.com/help/80-what-are-the-palletization-requirements-for-amazon-shipments

9. **Amazon stopped doing US prep and FNSKU labeling on January 1, 2026.** Shipments created
   after that date that arrive without proper prep and item labels are not eligible for
   reimbursement if damaged or untraceable. So prep and FNSKU labeling done by Shiply must be
   right, and the portal should record who did it.
   Source: https://developer-docs.amazon.com/sp-api/changelog/us-fba-prep-and-labeling-services-to-end-january-1-2026

### FDA (only if food, supplements, pet food or similar are stored)

10. **A warehouse that holds food for US consumption must register with FDA** unless an
    exemption in 21 CFR 1.226 applies. Registration is free and must be **renewed between
    October 1 and December 31 of every even year**. The 2026 window closes **December 31, 2026**;
    a registration not renewed by then is treated as expired.
    Sources: https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-1/subpart-H ,
    https://www.fda.gov/food/hfp-constituent-updates/fda-reminds-food-facilities-biennial-renewal-requirements

### Hazmat and lithium batteries (only if you ship them)

11. **Staff who prepare or ship hazmat, including many lithium battery shipments, need DOT
    hazmat training under 49 CFR 172.704**, with training records kept. Whether storage alone,
    with no shipping, triggers this was not confirmed.
    Source: https://www.phmsa.dot.gov/regulations/title49/interp/21-0037

### Customer data privacy

12. **Texas data breach law applies to any business holding personal data of Texans.** If a
    breach affects 250 or more Texans, the Texas Attorney General says you must report it to
    them no later than 30 days after you determine it happened, using their online form, and
    notify affected people within 60 days.
    Source: https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/enforcing-privacy-and-data-security-laws-protect-texans/identity-theft-enforcement-and-protection-act

---

## Should do

### Labels: LPN vs SSCC

* **Keep the LPN as your internal pallet ID.** Nothing found requires a 3PL to use GS1 numbers
  on its own internal pallet labels. An LPN (number plus barcode) is normal practice.
* **SSCC is the global standard pallet ID**, encoded in a GS1-128 barcode with Application
  Identifier (00), 18 digits. It is assigned by whoever builds the pallet, using that
  company's **GS1 Company Prefix**. Shiply would need its own prefix from GS1 US to issue
  SSCCs. Only do this if a retailer routing guide or a customer requires SSCC labels.
  Sources: https://www.gs1.org/standards/gs1-logistic-label-guideline ,
  https://GS1.org/docs/idkeys/GS1_SSCC_Executive_Summary.pdf
* **Design the LPN field so it can also hold an SSCC later** (18 digit numeric), so one pallet
  can carry both. Do not use your LPN number format in a way that could be mistaken for a GS1
  barcode.
* **Amazon pallet and box labels are Amazon's own labels**, printed from Seller Central. The
  portal should store and print them, not make its own version.

### Receiving and storage records

* Keep what requirements.md already plans: door open photo, seal photo, pallet photos, signed
  BOL photo, counts per LPN, change log after confirm. This is your evidence if a customer
  claims loss under 7.204. Keep it at least as long as your contracts let claims be made.
* Record over, short and damaged per PO line at receipt and send it in the received report.
  This is common 3PL practice and limits later disputes.
* Store the date and time each LPN went into storage. "Days in storage" feeds billing and any
  7.206 or 7.210 notice, which needs an itemized statement of charges.
* Mixed pallet billed per SKU: put this rule in the written customer agreement so the invoice
  matches the contract.

### Storage billing

* Put rates, billing cycle (for example the 1st of the month), minimums, and the per SKU rule
  for mixed pallets in a signed storage agreement. Chapter 7 lien and sale rights work best
  when the charges are clearly agreed in writing.
* Put a liability cap and a claims deadline in the storage agreement (7.204 allows both if
  reasonable), and offer higher coverage at a higher rate.
* Keep an itemized charge history per customer so you can produce the itemized statement 7.210
  requires.

### Disposal flow in the portal

* **Record who agreed, not just when.** `submitDisposalRequest()` saves `consent_at` only. Also
  save the user ID, user email, the exact agreement text or a version number, and the list of
  pallets and SKUs shown. Without this it is hard to prove a specific person agreed to specific
  terms.
* **Make the screen match the agreement.** The agreement says "irrevocably" and "without further
  notice", but the success message says "ShiplyCo will confirm within 24 hours". Pick one
  process and say it the same way in both places.
* **Show the fee in the modal.** The agreement refers to "disposal fees set forth above", but
  the modal shows only the pallet list. The fee is computed later in code. Show the per pallet
  fee and total before the customer agrees.
* **Keep a disposal record** after the job: date, method (trash, recycle, donate, sold), who did
  it, photos, and any certificate of destruction. Brands often ask for proof.
* **Block the button for flagged goods.** Food, hazmat, batteries, chemicals and recalled items
  may need special disposal methods. Let staff review those before work starts.
* Only the customer's admin users should see the disposal button. That is a UI rule; Row Level
  Security must still stop a customer from inserting a disposal for another customer's
  pallets.

### FDA, hazmat, privacy

* Add a product flag for "food or supplement", "hazmat" and "lithium battery" at the product or
  PO level, so receiving and storage can follow the right rules.
* For food: FDA facility registration only if you hold food. Common practice is also lot and
  expiry tracking and first expired first out.
* For privacy: collect only what you need from customer users. Keep keys out of browser code
  (already a repo rule). The Texas Data Privacy and Security Act exempts most small businesses
  as defined by the SBA, but even exempt businesses must get consent before selling sensitive
  data. Source: https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/enforcing-privacy-and-data-security-laws-protect-texans/texas-data-privacy-and-security-act
* Write a short breach plan: who checks, who calls the lawyer, how to file the Attorney General
  form within 30 days.

---

## Ask a lawyer

### The Disposal Authorization Agreement (yes, it raises questions)

1. **Legal entity name.** The text names "ShiplyCo Fulfillment Company, LLC". Is that the exact
   name registered with the Texas Secretary of State, and the same name used in the customer
   service agreement?
2. **"Sole discretion" to sell, and who keeps the money.** The agreement lets Shiply "liquidate
   or sell" the items and says the customer gives up all title. Does that mean Shiply keeps the
   sale money? Is that enforceable, and is it what you want? Should sale proceeds be credited
   to the customer instead, minus fees?
3. **Third party owners.** The customer may not be the only owner. A lender may have a security
   interest, or the goods may be on consignment. Can a customer's click waive rights of others?
   Under 7.210, a lien sale requires notice to everyone known to claim an interest. Should the
   customer be asked to confirm they own the goods free of other claims, and to indemnify
   Shiply?
4. **Waiver of all claims.** The waiver of "any and all claims arising from or related to the
   disposal" may be read to cover Shiply's own mistakes, for example disposing of the wrong
   pallet. Under 7.202 and 7.204, terms that reduce the duty of care are void, and caps do not
   cover conversion. Should the waiver be limited to disposing of the items exactly as listed?
5. **"Irrevocably" and "without further notice".** Should there be a short cancel window, given
   the 24 hour confirmation message?
6. **Authority of the person clicking.** Is a checkbox from any logged in customer user enough to
   bind the customer company, or should disposal be limited to named authorized users?
7. **Click agreement validity.** Is the click through checkbox, with the records listed under
   "Should do", enough to be binding in Texas? Sentence (5) of the agreement says it is
   "legally binding". Does saying that add anything?
8. **Venue clause.** Is the Harris County courts clause consistent with the main service
   agreement, which may have its own dispute clause?
9. **Donation.** If Shiply donates food or other goods, what liability rules apply, and does the
   customer's brand or trademark need to be removed first?
10. **Regulated goods.** Who is responsible if disposed items turn out to be hazmat, batteries or
    food that need special disposal?

### Other storage questions

11. **Storage agreement terms.** Is there a signed storage agreement with each customer? Does it
    set rates, a liability cap per pallet or per pound, a claims deadline, and the right to end
    storage on 30 days notice?
12. **Unpaid or abandoned goods.** What exact steps should Shiply follow under Texas 7.206 and
    7.210 to end storage and sell goods for unpaid bills? Are most customers "merchants" so the
    commercially reasonable sale route applies? How should notices be sent and recorded?
13. **Warehouse receipts.** Does the portal's received report count as a warehouse receipt under
    Chapter 7? If so, which terms must it include, and should it say "non negotiable"?
14. **Insurance.** Does Shiply's warehouse legal liability insurance match the liability cap in
    the contracts?

---

## Does not apply (checked and ruled out for this topic)

* **Carrier labels (UPS, FedEx, USPS) and LTL BOL rules:** apply to outbound shipping, not to
  receiving, storage or disposal. Check them when outbound is built.
* **Texas self storage lien law (Property Code Chapter 59):** covers self storage landlords, not
  warehouses storing goods for a fee. Chapter 7 is the right law for Shiply.
* **GTIN or UPC assignment:** belongs to the brand owner (the customer). Shiply only scans and
  stores them.
* **SSCC as a must:** not required for internal LPNs. Only applies if a retailer or customer
  demands it.
* **FDA:** does not apply if no food, supplements, pet food or cosmetics are stored. Confirm with
  the customer list.
* **Hazmat training:** does not apply if Shiply never prepares or ships hazmat. Lithium battery
  products in FBA prep likely change that.
