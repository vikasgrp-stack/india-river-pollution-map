# Vaigai STPs — notes

## What this file is

`stps.csv` / `stps.geojson`: **7 rows, all operational, 212.48 MLD
total capacity, 52.6 MLD utilised (24.8%)**, all from a single
source — the **CPCB National Inventory of Sewage Treatment Plants
2021 (Tamil Nadu annexure)**. Transcription in
`work/raw/cpcb_inventory_2021_vaigai_rows.txt`.

| id | Plant | Town | Tech | Cap (MLD) | Utilised (MLD) | Commissioned |
|----|-------|------|------|-----------|----------------|--------------|
| STP-VAI-001 | Avaniyapuram | Madurai | SBR | 125 | 20 | 01.01.2010 |
| STP-VAI-002 | Sakkimangalam | Madurai | SBR | 45.7 | 12 | 01.01.2010 |
| STP-VAI-003 | Theni Allinagaram | Theni | ASP | 12.05 | 5.5 | 01.09.2014 |
| STP-VAI-004 | Chinnamanur | Chinnamanur | ASP | 3.99 | 3.6 | 21.06.2011 |
| STP-VAI-005 | Bodinayakkanur | Bodinayakkanur | ASP | 12.08 | 2.5 | 29.01.2018 |
| STP-VAI-006 | Periyakulam | Periyakulam | ASP | 5.47 | 4 | 01.07.2017 |
| STP-VAI-007 | Ramanathapuram | Ramanathapuram | ASP | 8.19 | 5 | 06.11.2013 |

All seven are marked **"Compiled"** (Complied) in the inventory.
IDs use the fresh **STP-VAI-001…007** prefix — no collision
(STP-UP-### is not reused; STP-VAI is new).

## The utilisation story

The two Madurai plants are 170.7 MLD of the 212.48 MLD total
capacity (80%) but only 32 MLD utilised in 2021 (19% of their
capacity). The inventory's own note for Madurai is that treated
sewage goes "on land for irrigation — fodder craft". The gap
between capacity and utilisation is the plant-level version of the
river's story: treatment exists on paper, sewage still reaches the
river through the 36 outfalls (see `drains_NOTES.md`).

## Routing caveat — read this before presenting any row as "treating the Vaigai"

Only **one** plant's effluent is published as discharged to a
Vaigai course: **Ramanathapuram** — "Discharged into surplus course
of River Vaigai". The other six discharge treated sewage **to land
for irrigation** (Madurai ×2, Theni ×4: "on land for irrigation —
5.5 MLD" etc.). Inclusion of all seven rests on Vaigai-basin-town
grounds (the Kosi routing-caveat precedent): these are the STPs of
the towns on the Vaigai, and their towns' untreated sewage is what
reaches the river. If a future source names a different receiving
water for any of them, the row moves. Do NOT present the 212.48 MLD
as "Vaigai treatment capacity" without this caveat, and do NOT
present the 52.6 MLD utilised as sewage kept out of the river —
most of it goes to land, and the river still receives the towns'
untreated flows.

## Why NGT / MoEFCC are blank

The inventory's "Compiled" is **general compliance**, not an
NGT-specific or MoEFCC-specific grade. The Cauvery file sets the
precedent: its operational, complied plants also carry blank
`ngt_compliant` / `moefcc_compliant`. No per-plant NGT or MoEFCC
grade is published for any Vaigai plant, so none is recorded.
Likewise no per-plant effluent lab values, technology beyond the
inventory's SBR/ASP label, or inspection dates are published.

## Alternate figures (Dasna precedent: recorded, not silently replaced)

A 2021 NGT court compilation (V. Manickam vs Secretary, 27.07.2021,
Indian Kanoon) lists the same plants with different utilisation
figures: Madurai-1 125 MLD operational, utilised **24** (inventory:
20); Madurai-2 45.70, utilised **15** (inventory: 12);
Ramanathapuram 7.00 MLD, utilised **5.80** (inventory: 8.19 / 5).
The CPCB inventory is kept as primary (it is the dedicated STP
inventory; the court list is a compiled table). The TN MPR Sep 2020
gives Madurai combined 170.70 MLD, utilised **38.0**, "Comply" —
against the inventory's combined 32.0 for the same two plants.
All three vintages agree the plants are operational and complying;
they disagree on utilisation by 6–7 MLD. If a newer inventory
appears, re-check utilisation first.

## Coordinates

- Avaniyapuram, Chinnamanur, Bodinayakkanur, Periyakulam: Nominatim
  locality points (`coord_accuracy` "locality").
- Sakkimangalam: Nominatim returned nothing — plotted at the Madurai
  town centroid (`coord_accuracy` "town-centroid"); the plant is a
  Madurai locality south of the city, exact site unlocated.
- Theni Allinagaram, Ramanathapuram: town centroids (Wikipedia town
  coordinates).

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **1 of 7 plants
is now plotted at its actual site** (`coord_accuracy:
"satellite-verified"`, 125.00 of 212.48 MLD, 58.8% of capacity).
MEDIUM confidence: the campus is positively identified on satellite
imagery, but no place pin lands on it, so the identification rests
on footprint + place + scale.

- **Vellakkal campus (9.8715, 78.1034)** — STP-VAI-001 (Avaniyapuram,
  125 MLD SBR). Walled compound at the Vellakkal sewage farm beside
  the irrigation tank: 6 large dark rectangular SBR (C-Tech) basins
  (~180x160 m) + round tank. Matches the documented plant: Madurai
  City Development Plan / IJCIET put the 125 MLD SBR plant at the
  Vellakkal sewage farm with an irrigation tank alongside, and the
  IRJET Vellakkal dump-site study's GPS sampling points cluster
  around the same ground (9.87–9.88, 78.08–78.11). The old
  "locality" point (9.8805, 78.1134) sat ~1.5 km north-east in
  Avaniyapuram town; the plant itself is at Vellakkal.

Not verified (6 plants — coords left as before, reason in each row's
`notes`):
- **Madurai:** Sakkimangalam 45.7 (no footprint found; z15 wide
  frames over east Madurai + z17 close frame over the sewage-farm
  fields; no place pin found).
- **Theni district:** Theni Allinagaram 12.05 (no footprint in
  z15 wide frames over the town or at Koduvilarpatti, the Theni
  corporate plan 2008 STP site at 9.9489, 77.4443; south frames
  partly cloud-obscured over the Koduvilarpatti/Unjampatti area);
  Chinnamanur 3.99 (no footprint; 3.99 MLD ASP plant has no distinct
  footprint identifiable at this scale); Bodinayakkanur 12.08 (no
  footprint); Periyakulam 5.47 (no footprint).
- **Ramanathapuram 8.19:** the Google Maps place pin "Sewage
  Treatment Plant" (9.3641, 78.8550) lands on an institutional
  campus (white-roofed blocks, no basins or ponds) — no treatment
  footprint at the pin, and none in the z15 wide frame over the
  town. The pin is not the plant; the plant's site is still
  unlocated.

Flags (data decisions for the user, not fixed in this pass):
- **Ramanathapuram pin is wrong, not just unhelpful** — a live
  place pin exists for the town's STP but points at a campus with
  no treatment works. If the pin is ever re-checked, do not trust
  it without imagery.
- **Theni imagery is cloud-obscured** over the most likely STP
  ground (Koduvilarpatti/Unjampatti, south of Theni town). The
  Theni plant may be findable on a clearer imagery vintage.
- **Sakkimangalam's old note** (above) calls the plant "a Madurai
  locality south of the city"; the sewage farm and the searched
  ground are east/south-east of the city. The exact site is still
  unlocated either way.

## Excluded / not rowed

- **Madurai north-of-Vaigai scheme** (308 km network, 3 pumping
  stations, 44,857 connections, 17% progress per a July 2026
  social-media briefing; ₹440 crore rehabilitation proposal): no
  STP capacity figure is attached to it in any citable source, and
  the briefing is not a government publication — not rowed.
- **Madurai ₹3,500 crore sewer renewal** (16th Finance Commission
  Special Infrastructure Component, July 2026 reports): a proposal,
  no sanction published — not rowed.
- No under-construction or proposed Vaigai-basin STP with a
  published capacity was found in the TN MPR Aug 2026 Annexure-1
  (under-construction list) — the listed plants there (Trichy 100
  MLD, Villupuram 4.56, Coimbatore 9.95, etc.) are other rivers'
  towns. If the WRD rejuvenation plan adds Vaigai STPs, they belong
  here as future rows.
