# Portal requirements (gathered from Mendy, Dec 2026)

The single source of truth for what the portal must do. Both agents (Claude Code and Codex)
build from this file. Update it when Mendy decides something new; don't rely on chat history.

## Goal and deadline
The portal must fully replace ShipHero before the ShipHero contract ends (around June 2027).
Today stock records are split across ShipHero (3 customers), Google Sheets (most other
customers) and the portal. Step one is getting every customer's inventory into the portal.

ShipHero features to replace: inventory by location, orders and customer labels, customer
logins, store connections (Shopify first), barcode scanning, shipping labels, and data export
(products, locations, stock, order history).

### Rough timeline
* January: list what the portal does and what is missing; move every customer's inventory in.
* February to March: orders and labels in the portal; run alongside ShipHero for 1 or 2
  customers and compare counts daily.
* April: store connections (Shopify) and customer logins.
* May: move the remaining customers, ShipHero as backup, full count. June: ShipHero off.

## Screens
* **Today** (home): "Today's inbound" (POs expected today: customer, arrival type, counts);
  later "Today's outbound".
* **POs**: all POs, filter by status (open, received, short) and date (this month, next month, past).
* **Products**, **Receiving**, **Locations**.
* **Labels to print**: a print queue used on the computer (iPads can't print).

## 1. Inbound PO
* Every shipment needs a PO before it arrives. The customer creates it; staff only as the exception.
* Arrival type: small parcel (UPS, FedEx, USPS, with box count and tracking), truck, or
  container (20 or 40 ft).
* Loaded: on pallets (how many) or floor loaded (how many cartons).
* Pallet size: one free text box.
* Contents: SKU, quantity, cartons, units per carton. Attachments: packing list, BOL, photos.
* No trucking company or driver fields on inbound (those belong on outbound).
* Arrives with no PO: the team takes it in, a PO gets made, and they check against it.
* No email alerts to the team; they check Today's inbound daily.

## 2. Products
* Per customer. Required: SKU and name. Optional: barcode/UPC, units per case, case and unit
  size and weight, photo.
* Customers and staff can add and edit.
* Inside a PO: search by SKU, name or barcode; if not found, "Add it now?" opens a short form;
  saves to the product list and the PO in one step.
* Products tab to add and edit without a PO.

## 3. Receiving (LPN system: one LPN per pallet)
* The team starts a receipt in the Receiving tab and picks the PO. Can be finished later.
* Step 0: required photo of the truck/container with doors open before unloading; optional
  photo of the seal number.
* Step 1 unload: photo of each pallet; LPN label (number plus barcode) on each pallet; place it
  in a receiving location or an open regular location. Location barcode shown on screen with
  "Print location label" (goes to Labels to print if the iPad can't print). LPNs are NOT
  pickable until fully received. Customer sees "truck received, X pallets".
* Step 2 detailed receiving per LPN: scan an item barcode or tap the PO line (several SKUs per
  pallet allowed); count: cases across x deep x high x units per case, plus loose cases;
  optional size, weight, photo. Screen always shows each PO line as expected, counted,
  missing, over. LPN becomes pickable when done.
* Mixed pallet: one physical pallet in one location, but storage is charged per SKU
  (2 SKUs = 2 pallets billed).
* Hourly detailed check jobs: start/stop timer per employee, billed at $40/hour.
* Step 3 putaway (if it went to receiving first): scan LPN, portal suggests a spot, scan
  location; the move is saved to the LPN history.
* Step 4: photo of the signed BOL.
* Step 5: review screen, then Confirm. Only then the customer gets the received report in the
  portal AND by email.
* Editable after confirm, with a change log (who, what, when) and a "Send updated report to
  customer" button the employee chooses to press.
* LPN history: received, every move, picks, splits and combines into new LPNs; closes at 0
  but history stays.
* Customer setting (off by default; ANG wants it on): customer sees their LPNs, units per LPN
  and days in storage, but NOT locations.
* LPN labels are Shiply's cost, not billed.

## 4. Locations
* Name = Aisle-Position-Level, e.g. A-14-A. Aisles A (closest to docks) to R (farthest).
  Positions 01 to 32; 14 and 15 are at the middle driveway and closest; distance goes outward
  (14, 15, 13, 16 ... 01 and 32). Level A = floor, then B and up.
* One LPN per pallet location. An oversized (wide) pallet takes two adjacent locations.
* Most spots are floor spots with no racking: the location label goes on the pallet. When the
  pallet ships, the spot shows empty and a new location label is offered for the next pallet.
* Bins: own barcode label, one SKU only, $5/month per bin.
* Suggested putaway, in order: empty only (oversized only where it fits); next to the same
  product (wins even if farther); then near the same customer's products; floor level first;
  then closest.
* Locations tab: every location with type, oversized fit, contents or empty, "Print barcode",
  and multi-select to print several.

## Decisions, Dec 27
* **Damaged and on hold** at every level: unit, case, LPN (pallet), SKU (all stock of it) and
  whole customer. Not pickable while set. Keeps reason, photo, who and when.
* **Disposal button** must always store who clicked it (user) and when.
* **Floor spots**: Mendy wants permanent floor location labels (barcode + large text) instead
  of a new label on each pallet. See docs/research/floor-location-labels.md. Trial on the
  busiest spots first.
* **Mixed SKU pallets**: how Shiply stacks is its own business. Billing unit stays "one pallet
  per SKU as received". Note: customers with LPN visibility on would see one LPN with 2 SKUs.
* **Retailer labels** (Amazon, Walmart, big box: item, box, pallet labels) are handled in the
  order fulfillment step, not receiving.
* No FDA permits; food storage rules not needed now. Disposal agreement wording parked.

## Not discussed yet
* Inventory: views by product, customer, LPN; adjustments and who can make them; cycle
  counts; customer notifications; low stock alerts.
* Outbound: include trucking company, driver name and phone.

## Automation (decided)
* Start with one daily morning brief email, not many agents. Then a weekly collections
  chaser (drafts only) and a storage counter for the 1st.
* Anything sent to a customer or vendor, and any QuickBooks change, needs Mendy's yes.
* The owner "Needs you" list belongs in the portal long term, not the read-only dashboard.
