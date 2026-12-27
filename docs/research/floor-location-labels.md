# Floor location labels for floor stacked pallets

Research date: December 2026. Topic: how to mark floor spots (no racking) so the label survives
forklift and pallet jack traffic, and whether the label can be scanned.

**Important note on sources.** Most vendor sites (camcode.com, idlabelinc.com, expresscorp.com,
mmh.com, racklify.com) and web.archive.org were blocked from this session. Everything below
comes from search result snippets of those pages, not from reading the full pages. Almost all
sources are label sellers, so durability and scan distance numbers are vendor claims. No
independent test or industry standard (IWLA, WERC, MHI, GS1 US) was found on this topic.

## What Shiply has already decided (docs/requirements.md, section 4)
* Location name is Aisle-Position-Level, for example A-14-A. Level A is the floor.
* Most spots are floor spots with no racking. "The location label goes on the pallet. When the
  pallet ships, the spot shows empty and a new location label is offered for the next pallet."
* Locations tab has "Print barcode" and multi-select printing.
* The owner now asks for marked floor spots that do not get rubbed out, and whether the mark
  can be a barcode and not only a number.

## Common practice

1. **For bulk floor storage, overhead hanging signs are the first choice; floor labels are the
   fallback.** Trade articles call overhead signs "highly recommended" for bulk storage, and
   describe floor labels as the option "where overhead signs aren't a viable option."
   [MMH, bulk location sign options](https://www.mmh.com/article/other_voices_understanding_your_options_for_bulk_location_warehouse_signs),
   [ID Label, floor label kits as alternative to overhead signs](https://www.idlabelinc.com/warehouse-floor-label-kits-are-alternative-to-overhead-signs/)
2. **Overhead signs are often bent down or made in a "Z" shape** so they can be scanned from
   either side of the lane. They hang from chain, wire or conduit, which keeps them away from
   forklifts. [MMH, bulk location sign options](https://www.mmh.com/article/other_voices_understanding_your_options_for_bulk_location_warehouse_signs),
   [Camcode labelling checklist (PDF)](https://www.camcode.com/wp-content/uploads/2023/10/Warehouse-Labelling-Checklist.pdf)
3. **Floor labels do carry barcodes.** They are usually Code 128 or Code 39 linear barcodes,
   covered by tape, plastic film or a metal frame. Operators scan them during putaway and picking.
   [Camcode, barcode scanning distance](https://www.camcode.com/blog/bar-code-scanning-distance/)
4. **Main floor label types, from cheapest to toughest:**
   * Adhesive barcode label with a clear protective overlay. One vendor kit is a 3.4 mil
     barcode label under an 8 mil slip resistant vinyl overlay. Steps: clean the floor, apply the
     label, add the overlay, wait 24 hours before traffic.
     [Camcode, adhesive floor labels](https://www.camcode.com/adhesive-floor-labels)
   * Adhesive aluminum frame holding a barcode plate or insert. Camcode says it installs in half
     the time of screw down frames. Minimum floor and frame temperature 50°F, and it is hard to
     move once it touches the floor.
     [Camcode adhesive mounting instructions (PDF)](https://www.camcode.com/wp-content/uploads/2018/09/floor-label-adhesive-backed-mounting-instructions.pdf)
   * Screw down beveled aluminum frame with a removable polycarbonate (Lexan) cover, held by
     concrete anchors. The cover can be removed to clean or replace the label. Anchors leave
     permanent holes in the floor.
     [ID Label floor label kit (PDF)](https://www.idlabelinc.com/hubfs/Floor-Label-Kit-2021.pdf?hsLang=en),
     [Camcode, screw down floor labels](https://camcode.com/screw-down-floor-labels/)
   * Metal tags set in 2 part epoxy, or embedded plates lying flush with or below the floor
     surface, for spots that loads drive over directly.
     [Express, floor labels](https://expresscorp.com/?p=1775)
5. **How long they last.** No vendor gives a guaranteed life. Camcode's instructions show a
   framed aluminum label "after six months of extensive lift truck and pallet traffic" as a
   photo caption only. One guide says to expect 1 to 3 years for adhesive or painted marks in high
   traffic zones, and "significantly longer" for mechanically fastened plates.
   [Camcode screw down instructions (PDF)](https://www.camcode.com/wp-content/uploads/2021/09/warehouse-floor-label-instructions-screw-down.pdf),
   [Racklify, install and maintain floor location labels](https://racklify.com/encyclopedia/how-to-install-and-maintain-floor-location-labels-for-pallet-positions/)
6. **What they cost (list prices seen in snippets, not quotes).**
   * Custom adhesive floor label, 3 x 5 in: about $1.86 each in a pack of 100. 4 x 6 in floor
     sign: about $2.79 each. [SmartSign, warehouse barcode labels](https://www.smartsign.com/warehouse-barcode-labels)
   * Floor label kit (frame plus label) or long range sign: Camcode says "as low as $6 or $7"
     each at higher volumes. [Camcode, warehouse labels](https://camcode.com/warehouse/labels/)
   * Screw down and embedded plates: no price found.
7. **Paint and stencils are cheap and durable for marking the outline of a spot, but poor for
   scanning and for layouts that change.** Changing painted marks needs grinding or stripping.
   Tape suits layouts that may change.
   [Racklify, floor label vs rack label](https://racklify.com/encyclopedia/floor-location-label-vs-rack-label-choosing-the-right-warehouse-marking/),
   [Racklify, floor tape vs painted lines](https://racklify.com/encyclopedia/warehouse-floor-tape-versus-painted-lines-pros-cons-and-when-to-use-each/)
8. **Corner markers (L, T or cross shapes) keep pallets lined up in rows** and are easier to
   replace one at a time than full stripes. Without lane marks, pallets drift until a whole spot
   is lost. [Stop Painting, pallet corner markings (PDF)](https://stop-painting.com/content/SM-Floor-Markers/How%20to%20Organize%20Your%20Pallets%20With%20Floor%20Corner%20Markings.pdf),
   [Cisco-Eagle, why floor marking is essential](https://www.cisco-eagle.com/blog/2021/01/07/spot-the-mark-why-floor-marking-is-essential)
9. **Every location label should show the location in large human readable text plus a
   barcode or 2D code,** and the label and the system record should be changed together.
   [Racklify, floor location label](https://racklify.com/encyclopedia/floor-location-label-what-warehouse-managers-need-to-know/)

### Scanning: barcode type and distance
* **Floor labels are read at close range.** One source says floor labels "can be easily scanned
  by operators at close range." Older linear floor labels forced the driver to get off the
  forklift to scan. Bigger bars (larger "x dimension") let a driver scan from the seat.
  [Camcode, barcode scanning distance](https://www.camcode.com/blog/bar-code-scanning-distance/),
  [Express, FloorTag frames](https://expresscorp.com/?p=428)
* **Long range retroreflective signs** use glass bead film that bounces the scanner light back.
  Vendor claims: fixed signs over 30 feet, hanging and 2 sided signs over 50 feet, one project
  up to 70 feet. These need a long range scanner, not a phone or tablet camera.
  [Camcode, hanging labels](https://camcode.com/warehouse/labels/hanging-labels/),
  [Camcode, fixed retroreflective labels](https://www.camcode.com/fixed-retro-reflective-labels),
  [SC247, long range labels and signs](https://www.supplychain247.com/article/how_long_range_warehouse_labels_and_signs_boost_operational_efficiency)
* **Code 128 vs QR.** Linear codes (Code 128) are recommended for short location numbers and
  work with older laser scanners. QR and other 2D codes need an imager (camera) scanner but fit
  in a smaller space. [Barcodes Inc, long range and 2D](https://barcodesinc.com/news/the-next-generation-warehouse-long-range-scanning-and-the-emergence-of-2d-barcodes),
  [Zebra, barcode symbology](https://www.zebra.com/ap/en/resource-library/faq/barcode-scanning/what-is-barcode-symbology.html)

### Practical tips found
* **Placement:** Camcode's guide puts floor labels between open bays, close to the bay entrance,
  and away from the main aisle traffic, so the driver scans when entering or leaving the spot.
  [Camcode adhesive mounting instructions (PDF)](https://www.camcode.com/wp-content/uploads/2018/09/floor-label-adhesive-backed-mounting-instructions.pdf)
* **Floor prep:** stiff bristle brush, an alkaline degreaser, dry paper towels; wipe off all
  moisture; floor and label at least 50°F; wait 24 hours before traffic for the overlay type.
  [Camcode adhesive mounting instructions (PDF)](https://www.camcode.com/wp-content/uploads/2018/09/floor-label-adhesive-backed-mounting-instructions.pdf),
  [Camcode, adhesive floor labels](https://www.camcode.com/adhesive-floor-labels)
* **Low profile:** in narrow lanes use low profile or recessed markers so pallet skids do not
  catch the edge. [Racklify, install and maintain](https://racklify.com/encyclopedia/how-to-install-and-maintain-floor-location-labels-for-pallet-positions/)
* **Replacing:** frames with a removable cover let you swap only the paper or plate insert; a
  screw down cover comes off with a flat head screwdriver.
  [ID Label floor label kit (PDF)](https://www.idlabelinc.com/hubfs/Floor-Label-Kit-2021.pdf?hsLang=en),
  [Camcode screw down instructions (PDF)](https://www.camcode.com/wp-content/uploads/2021/09/warehouse-floor-label-instructions-screw-down.pdf)
* **Inspect on a schedule** that labels are intact, readable and correct.
  [Camcode labelling checklist (PDF)](https://www.camcode.com/wp-content/uploads/2023/10/Warehouse-Labelling-Checklist.pdf)

## How the main products do it
* **ShipHero:** has bulk location create and update by CSV, and pallets are tracked as LPNs with
  printable LPN label PDFs. I could not confirm how it prints location barcode labels or whether
  it has anything special for floor spots.
  [ShipHero help center](https://software-help.shiphero.com/)
* Other WMS products: not checked. The physical label is a hardware choice; WMS products just
  print or import a location barcode.

## Compared with Shiply's plan

| Topic | Shiply plan | Common practice | Fine or risky |
|---|---|---|---|
| Location barcode | Location barcode printed from Locations tab | Location has a barcode plus large readable text | Matches |
| Where the location ID lives on a floor spot | On a label stuck to the pallet; new label for the next pallet | Fixed to the spot: overhead sign, floor label or nearby post; the pallet carries its own LPN | **Risky.** See below |
| Pallet ID | LPN label on each pallet | Same (ShipHero also uses LPNs) | Matches |
| Name format A-14-A | Aisle-Position-Level | Normal | Matches |

Why the "location label on the pallet" plan is risky:
* An empty spot has no mark, so staff cannot find or confirm "A-14-A" on the floor.
* If someone moves a pallet without scanning, the pallet carries the old location label with it,
  and the label now lies. A fixed spot mark cannot move.
* A new label for every pallet is ongoing printing and labour; a fixed mark is done once.
* This also matches what the owner now asks for (marked floor spots). The LPN already identifies
  the pallet, so the pallet does not need a second location label.

One known problem with floor labels in floor stacking: a label in the middle of the spot is
covered by the pallet when the spot is full. That is why vendors put them at the bay entrance
edge, and why overhead or wall signs are preferred for bulk storage.

## Recommendations
1. **Mark each spot permanently instead of putting the location label on the pallet.** Keep the
   LPN label on the pallet. Putaway becomes "scan LPN, scan spot," which the plan already
   describes. Update section 4 of requirements.md if the owner agrees.
2. **Put the label at the aisle edge of each spot, not in the middle,** so it stays visible when
   a pallet sits there. Add corner markers or tape to outline each spot so pallets do not drift.
3. **Run a cheap trial first:** about 10 adhesive polyester labels with a clear anti slip
   overlay on the busiest driveway spots (around positions 14 and 15). Check them after 4 to 8
   weeks. If they wear out, move up to aluminum frames with a removable polycarbonate cover for
   those high traffic spots only.
4. **Use Code 128 plus very large readable text (for example "A-14-A").** Test that the iPads
   and any scanner can read it standing up, before buying in bulk. Add a QR code only if the test
   shows it reads better on the iPads.
5. **For aisles where floor labels keep failing, use a sign on the nearest wall, column, or a
   hanging sign** at each aisle and position group. Long range retroreflective signs are only
   worth it if Shiply buys long range scanners.
6. **Make replacement easy in the portal:** "Print barcode" on the Locations tab (already planned)
   is enough to reprint one worn label. Choose frames with swappable inserts if frames are used.
7. **Budget roughly:** around $2 per adhesive label or $6 to $7 per framed kit at volume (vendor
   list prices, not quotes). Get real quotes before ordering.

## Not verified
* Full vendor pages could not be loaded (sites blocked); all claims are from search snippets.
* No independent lifespan data for any floor label type. The 1 to 3 year figure is from one
  practitioner guide. The "6 months" figure is a vendor photo caption.
* No price found for screw down or flush embedded plates, or for epoxy set tags.
* No reliable source on how far an iPad or phone camera can read a floor barcode. Must be tested.
* No source found that compares wall or column placards with floor labels for floor stacking.
* How ShipHero prints location labels for floor spots was not confirmed.
* No IWLA, WERC, MHI or GS1 US guidance on floor location labels was found.
