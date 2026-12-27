# Receiving, LPNs, locations and pallet storage: how other 3PLs and WMS products do it

Researched Dec 2026 for the Receiving, Locations and storage billing work in `docs/requirements.md`.

**How this was researched.** Web search only. The vendor help sites (help.extensiv.com,
software-help.shiphero.com) and web.archive.org were blocked by this session's network, so
I could not open full pages. Points about vendors come from search result snippets of their
own help articles. Each one is linked so a person can open it and check. Treat vendor
details as "very likely" rather than "confirmed word for word".

---

## Common practice

### 1. Inbound POs, ASNs and receipts
* The usual setup: the customer sends an advance notice (called a PO, ASN or receipt
  depending on the product). Staff receive against it, and the system shows expected versus
  actual. Extensiv calls this comparing "the items that you expect to arrive versus the items
  that actually arrive". ([Extensiv: Receiving against an ASN](https://help.extensiv.com/receiving-against-an-asn))
* A receipt has statuses and a separate **confirm** step. In Extensiv, clicking Confirm
  Receipt closes the receipt, and only users with a "Confirm Receipts" permission can do it.
  ([Extensiv: Receiving movable units](https://help.extensiv.com/receiving-movable-units),
  [Extensiv: Receipt statuses](https://help.extensiv.com/en_US/understanding-receipt-statuses))
* Freight with no paperwork is received "blind" and the paperwork is made afterwards. This
  is a normal fallback in written 3PL SOPs. ([SEKO inbound SOP](https://seko.atlassian.net/wiki/x/AYB9i),
  [Oracle WMS: blind receiving](https://docs.oracle.com/en/cloud/saas/warehouse-management/25d/owmol/receive-by-asn.html))

### 2. LPNs (license plate numbers)
* An LPN is a barcode for a container (box or pallet) so its contents move as one unit.
  ([ShipHero: LPN receiving](https://software-help.shiphero.com/hc/en-us/articles/42830706961549))
* Oracle WMS treats an LPN as a logical container: it "does not need to represent a physical
  entity". That is a useful way to model it in a database.
  ([Oracle WMS appendix](https://docs.oracle.com/en/cloud/saas/warehouse-management/20d/owmsu/appendix.html))
* **Numbering.** Most WMS products generate simple sequential internal numbers. ShipHero
  names them `LPN-[Type][Number]` in date order and does not support custom names.
  ([ShipHero LPN articles](https://software-help.shiphero.com/hc/en-us/articles/42704998139149))
  Extensiv lets you type a pre-printed plate or pick "System Assigned".
  ([Extensiv: Receiving movable units](https://help.extensiv.com/receiving-movable-units))
* **SSCC vs internal number.** An SSCC is the GS1 18 digit pallet number, printed in a
  GS1-128 barcode with AI (00). It is the only required item on a GS1 logistic label.
  ([GS1 Logistic Label Guideline](https://ref.gs1.org/guidelines/logistic-label))
  The company that builds the pallet assigns it, using its own GS1 Company Prefix. You need
  to license a prefix to issue SSCCs. ([GS1 UK](https://www.gs1uk.org/knowledge-hub/barcodes/how-do-i-create-ssccs-and-logistics-labels),
  [GS1 General Specifications via GS1 T&L keys guide](https://GS1.org/docs/tl/T_L_Keys_Implementation_Guideline.pdf))
  GS1 NZ describes the common 3PL pattern: if the pallet is stored as received, use the
  supplier's SSCC as the identifier; if the 3PL rebuilds it, put a new label on it.
  ([GS1 NZ SSCC FAQ](https://support.gs1nz.org/hc/en-us/articles/4402897533849-SSCC-Labels-FAQ))
  Mintsoft lets staff scan an inbound SSCC to book an ASN into a pallet.
  ([Mintsoft: cartons and pallets on ASNs](https://help-mintsoft.theaccessgroup.com/en/articles/11729362-cartons-and-pallets-booking-in-asns))
* **Label contents.** GS1 logistic labels can add content data: AI (02) for the product
  GTIN on the pallet and AI (37) for the count of cases. Content data is optional when the
  data is sent electronically. ([GS1 Sweden: AIs](https://gs1.se/en/guides/how-to-guides/application-identifiers/),
  [GS1 UK how-to guide PDF](https://www.gs1uk.org/sites/default/files/94702_HowToGuideslogistics%20labels%20and%20SSCCs_0315_FV.pdf))
  Internal LPN labels in 3PL software are usually simpler: the number in large text plus a
  barcode. (Common observation, not a single source.)
* **Splitting and combining.** ShipHero supports nesting (cartons under a pallet LPN) and
  lets you scan a pre-built pallet's external barcode and nest all loose cartons under it.
  ([ShipHero: nesting LPNs](https://software-help.shiphero.com/hc/en-us/articles/42704998139149))
  Extensiv has "Split Movable Unit". ([Extensiv: Receiving movable units](https://help.extensiv.com/receiving-movable-units))
  Oracle WMS has a "Split IBLPN" screen for inbound plates.
  ([Oracle: Split IBLPN](https://docs.oracle.com/en/cloud/saas/warehouse-management/25d/owmol/split-iblpn.html))
  Audit guidance says when a 3PL rebuilds or combines pallets it should keep a lineage
  record from old IDs to new IDs. ([Racklify: auditing pallet IDs](https://racklify.com/encyclopedia/how-to-audit-pallet-ids-when-a-3pl-rebuilds-or-combines-pallets/))
* **History.** ShipHero shows location, status, contents and history on each LPN and
  updates inventory logs on every putaway. (Search snippets of
  [ShipHero Putaway V2 with LPNs](https://software-help.shiphero.com/hc/en-us/articles/43436222798733))

### 3. The receiving workflow
* **Count against the ASN or blind.** Both are used. Extensiv suggests adding a blind count
  on top of ASN receiving as extra quality control. Practitioners say a blind count removes
  bias and is used for high value freight.
  ([Extensiv: Receiving against an ASN](https://help.extensiv.com/receiving-against-an-asn),
  [iThink Logistics: receiving process](https://www.ithinklogistics.com/blog/warehouse-receiving-process/))
* **Over receiving.** ShipHero flags over receiving in real time before extra units enter
  stock. ([ShipHero LPN receiving](https://software-help.shiphero.com/hc/en-us/articles/42830706961549))
* **Short, over, damaged (OS&D).** Photograph damage, set it aside in a quarantine area (not
  regular stock), note it on the BOL if the driver is still there, and report quickly because
  claims depend on it. Extensiv lets staff send a variance report to the sender.
  ([SEKO SOP](https://seko.atlassian.net/wiki/x/GYCCi),
  [Extensiv: Receiving against an ASN](https://help.extensiv.com/receiving-against-an-asn))
* **Staging first.** ShipHero recommends receiving into non pickable locations (staging,
  receiving zone or dock door) and its LPN stock sits in non pickable locations by default.
  Mintsoft has a "Goods In" interim location and an "Awaiting Put Away" list. Oracle does
  not add to on hand until putaway is done (with standard routing).
  ([ShipHero](https://software-help.shiphero.com/hc/en-us/articles/42830706961549),
  [Mintsoft app: receiving ASNs to pallets](https://help-mintsoft.theaccessgroup.com/en/articles/11694883-access-mintsoft-app-receiving-asns-to-cartons-and-pallets),
  [Oracle EBS inbound](https://docs.oracle.com/cd/E18727_01/doc.121/e13433/T211976T317912.htm))
* **Partial receipts.** Mintsoft documents full, partial and split PO receipting.
  ([Mintsoft: PO receipting](https://help-mintsoft.theaccessgroup.com/en/articles/11737360-mintsoft-wms-purchase-order-receipting-full-partial-and-splitting))
* **Customer receiving report.** Extensiv has a customer email event "Received: when a
  receipt is confirmed into inventory", with templates per customer, plus receipt documents.
  So the customer is told at confirm, not at unload.
  ([Extensiv: Customer notifies](https://help.extensiv.com/customer-setup/managing-customer-notifies),
  [Extensiv: Receipt documents](https://help.extensiv.com/en_US/generating-receipt-documents))
* **Photos.** Photos of damage are standard advice. I found no vendor page that requires a
  door open photo before unloading; that looks like a Shiply extra, and a good one for claims.

### 4. Location names and labels for floor stacked storage
* No industry standard name format. Vendors only insist on one consistent scheme stored in
  the WMS. Common patterns are Zone-Aisle-Rack-Shelf-Bin, with the floor as "Level A".
  ([MMH: numbering schemes](https://www.mmh.com/article/other_voices_tips_for_effective_warehouse_numbering_schemes),
  [ShipBob labeling guide](https://www.shipbob.com/warehouse-management/warehouse-labeling/))
* Extensiv builds names from a configurable number of fields and picks in alphanumeric order
  of the name unless a pick path is set.
  ([Extensiv: creating locations](https://help.extensiv.com/en_US/creating-locations),
  [Extensiv: pick path](https://help.extensiv.com/settings/pick-path))
* For floor bulk storage the usual labels are overhead hanging signs or durable floor labels,
  both with barcode and large text, because there is no rack beam. Long range scanners can
  read signs from far away.
  ([MMH: bulk location signs](https://www.mmh.com/article/other_voices_understanding_your_options_for_bulk_location_warehouse_signs/Storage),
  [Racklify: floor vs rack labels](https://racklify.com/encyclopedia/floor-location-label-vs-rack-label-choosing-the-right-warehouse-marking/))
* I found no source describing Shiply's method of putting the location label on the pallet
  itself. See the comparison section.

### 5. Putaway suggestions
* Big WMS products use ordered rule lists. Common rules: put with existing stock of the same
  SKU first (consolidate), then empty locations, then by a location sequence number. Oracle
  has "location with the same SKU" first, then search modes like empty location.
  ([Oracle: putaway priorities](https://docs.oracle.com/en/cloud/saas/warehouse-management/24b/owmol/putaway-priorities.html),
  [Infor: putaway strategy](https://docs.infor.com/wms/2026.x/en-us/wmsolh/ime1612894272938.html))
* Distance is usually handled by a **sequence number per location** rather than live
  distance maths. ([Oracle: putaway priorities](https://docs.oracle.com/en/cloud/saas/warehouse-management/24b/owmol/putaway-priorities.html))
* Logiwa advertises "rule based directed putaway". I could not read its rules.
  ([Logiwa inbound](https://www.logiwa.com/products/logistics-software-inbound-operations))

### 6. Per pallet storage billing
* **Count method.** Three common methods: month end snapshot, daily count (daily average),
  or highest point in the period. ([Racklify: pallet storage billing](https://racklify.com/encyclopedia/pallet-storage-3pl-how-pricing-and-billing-work/),
  [Mintsoft: highest point charging](https://help-mintsoft.theaccessgroup.com/en/articles/11736464-highest-point-location-type-charging))
  Mintsoft recommends daily charging for customers with lots of in and out, using the monthly
  price divided into a daily rate.
  ([Mintsoft: location type storage prices](https://help-mintsoft.theaccessgroup.com/en/articles/11748697-location-type-storage-prices))
* **Half month rule.** Extensiv's "storage upon receipt" charges a full month rate for pallets
  received before a set Split Day and a half month rate on or after it (example: the 15th).
  Its own help text is not consistent about which side the split day falls on.
  ([Extensiv: initial storage charges](https://help.extensiv.com/billing-best-practices-for-receiving/initial-storage-charges),
  [Extensiv: split rate by MU](https://help.extensiv.com/2129386-untitled-article))
  CartonCloud uses a percentage discount after a split day instead.
  ([CartonCloud: split month billing](https://help.cartoncloud.com/knowledge/split-month-billing))
* **Recurring storage needs a confirm.** In Extensiv recurring storage is generated each
  billing period (monthly, semi monthly or weekly) and does not reach an invoice until
  someone confirms it. ([Extensiv: recurring storage](https://help.extensiv.com/en_US/understanding-recurring-storage-charges),
  [Extensiv: confirming recurring storage](https://help.extensiv.com/storage-rates/confirming-recurring-storage-and-reviewing-in-billing-manager))
* **What is counted.** Extensiv counts either units of measure or movable units (pallets)
  per item, with rates per MU type; receiving on an MU type with no rate means it is not
  billed. It also has location based billing types.
  ([Extensiv: item level recurring storage](https://help.extensiv.com/en_US/configuring-item-level-recurring-storage-charges))
  Mintsoft "location type" charging raises one charge per location that holds at least one
  unit of that client's stock. ([Mintsoft](https://help-mintsoft.theaccessgroup.com/en/articles/11748697-location-type-storage-prices))
* **Mixed SKU pallets.** No single standard. Some 3PLs allow only one SKU per pallet and bill
  per SKU, so 10 SKUs on 5 pallets bill as 10. Others add a per SKU fee on top of a per
  pallet fee. Guidance says the contract must spell out what counts as a pallet and how mixed
  pallets are billed. ([eFulfillment Service](https://www.efulfillmentservice.com/?p=3255),
  [Racklify: 3PL storage fees](https://racklify.com/encyclopedia/what-are-3pl-storage-fees-and-how-are-they-calculated/))

### 7. Data model
* The common split is a **current balance table** (what is in each location now) plus an
  **append only movement ledger** (every change). JD Edwards has a Location Detail table and
  an Item Ledger "history of all inventory movements". Oracle records on hand before and
  after each change, and a move writes a "from" and a "to" record.
  ([JD Edwards tables](https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoawm/warehouse-management-tables.html),
  [Oracle Retail warehousing](https://docs.oracle.com/en/industries/retail/retail-order-mgmt-cloud/23.1.203.0/romoh/c_warehousing.htm))
* Microsoft Dynamics 365 links license plates to location positions as their own entity and
  separates active and completed warehouse transactions.
  ([D365 LP positions](https://learn.microsoft.com/en-us/common-data-model/schema/core/operationscommon/entities/supplychain/wms/whswarehouselocationlicenseplatepositionentity),
  [D365 warehouse transactions](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/warehouse-transactions))
* For storage billing, one public 3PL module freezes pallets on hand per client per location
  into a nightly snapshot row that is never overwritten.
  ([Odoo 3PL module listing](https://apps.odoo.com/apps/modules/19.0/eh_log_warehouse_3pl))

---

## How the main products do it

* **ShipHero:** LPNs for boxes and pallets, auto named `LPN-[Type][Number]`, no custom names.
  Mobile flow: scan receiving location, scan items, scan LPN, mark complete. Nesting cartons
  under a pallet. LPN stock is non pickable by default; picking straight from LPNs is a beta
  flow. Several LPN articles are marked beta. (Snippets only, site blocked.)
* **Extensiv 3PL Warehouse Manager:** "Movable Units" with typed or system assigned plates,
  MU label PDF from the receipt, Split Movable Unit, Confirm Receipt with its own permission,
  customer "Received" email on confirm, split day full or half month initial storage, and
  recurring storage that must be confirmed before invoicing. (Snippets only, site blocked.)
* **Logiwa:** PO receiving with predefined LP type and number on the PO; mobile receiving
  with "Single SKU" LP (one PO line per LP) or "Mixed LP" (all lines on one LP). Directed
  putaway is advertised. ([Logiwa: receive a PO (mobile)](https://intercom.help/mylogiwa/en/articles/7021348-receive-a-purchase-order-mobile),
  [Logiwa: receive a PO](https://intercom.help/mylogiwa/en/articles/3347661-receive-a-purchase-order))
* **Mintsoft:** ASN must be confirmed before receiving; receive to Goods In, or to a new
  pallet with a pallet type and auto code, label sent to print; "Awaiting Put Away" tab;
  SSCC scan to book in; storage charged per pallet unit, per location type, daily or monthly,
  or highest point. ([Mintsoft help](https://help-mintsoft.theaccessgroup.com/en/collections/15926205-storage-and-goods-in-costs))
* **Packiyo:** could not verify any receiving, LPN or storage billing details.
* **Deposco:** could not verify; only marketing pages were found.

---

## Compared with Shiply's plan

| Shiply decision | Common practice | Verdict |
|---|---|---|
| Customer creates PO before arrival; no PO means receive, then make a PO | Same (ASN first, blind fallback) | Matches |
| One LPN per pallet, internal number plus barcode | Same in ShipHero, Extensiv, Mintsoft | Matches |
| LPN not pickable until fully received | Same idea as ShipHero non pickable staging and Oracle "no on hand until putaway" | Matches |
| Screen shows expected, counted, missing, over per PO line | Extensiv expected vs actual; ShipHero over receipt flag | Matches. Some 3PLs hide expected (blind) for accuracy; fine to show it given a small team |
| Customer report only after Confirm | Extensiv emails on confirm | Matches |
| Editable after confirm with change log and manual "send updated report" | Not found in vendors; most lock the receipt or need an adjustment | Fine, and more transparent. Make sure edits after confirm write ledger rows, not silent overwrites |
| Split and combine into **new** LPNs, history kept | ShipHero nesting, Extensiv split MU, lineage audit advice | Matches. Combining into a brand new LPN is stricter than some products; good for history |
| Location label stuck on the pallet in floor spots | Industry uses floor labels or overhead signs fixed to the spot | **Risky.** If the label leaves with the pallet, a mis-moved pallet carries the wrong location. See rec 2 |
| Location name Aisle-Position-Level, Level A = floor | Same shape as common schemes; floor = Level A is common | Matches |
| Putaway: empty, next to same product, near same customer, floor first, closest | Same as Oracle/Infor rule lists (same SKU first, then empty, then sequence) | Matches. Use a stored distance rank per location rather than computing it |
| Mixed pallet billed per SKU (2 SKUs = 2 pallets) | Known practice, but contracts must say so | Fine if written into the customer agreement. Risky if customers are surprised |
| Storage counter for the 1st | Month end snapshot is common; daily and half month rules also common | Fine. Decide the half month rule and the count day before building |
| No SSCC | Internal numbers are normal; SSCC needs a GS1 prefix | Fine. Store any inbound SSCC as an extra field |

---

## Recommendations

1. **Build the ledger first.** One `lpns` table, one current `lpn_contents` table (LPN, SKU,
   qty), and one append only `inventory_moves` table (who, when, type: receive, move, pick,
   split, combine, adjust, edit after confirm; from and to location; from and to LPN; qty
   change). Storage billing, LPN history and the change log all read from it.
2. **Put a fixed label on the floor spot too.** Keep the label on the pallet if Mendy wants,
   but also mark each floor spot (floor tape label or overhead sign) so a scan can prove the
   pallet is where the system says. If that is not possible, require scanning the LPN and the
   location on every move.
3. **Write down the storage rules in the customer agreement** before coding: count day, half
   month rule (Extensiv style split day, received on or after the 15th pays half), and that a
   mixed pallet bills per SKU. Then make the storage counter save a snapshot row per customer
   per day or per month that is never overwritten.
4. **Add a damaged / hold status** on LPN contents (or a quarantine location type) so
   damaged units are counted on the receipt but not pickable, and show them on the
   customer report with photos.
5. **Store a location sequence number** for distance (14, 15, 13, 16 ...) instead of working
   it out in code. It keeps the putaway rule simple and lets Mendy change the order.
6. **Keep an optional "external ID" field on the LPN** for a supplier SSCC or Amazon label,
   and let staff scan it to find the LPN.
7. **Gate Confirm behind a permission**, as Extensiv does, so only chosen staff can send the
   customer report.

---

## Not verified

* Full text of every Extensiv and ShipHero page. Those sites (and web.archive.org) were blocked
  here, so details come from search snippets. To check, allow `help.extensiv.com` and
  `software-help.shiphero.com` in the session network settings.
* Whether ShipHero makes received stock pickable on "Mark as Complete".
* Whether Extensiv's split day itself bills full or half (its help text conflicts).
* How Extensiv bills a location that holds several items.
* Anything about Packiyo or Deposco receiving, LPNs or storage billing.
* Whether any vendor puts location labels on the pallet instead of the spot.
* Vendor handling of edits after a receipt is confirmed.
