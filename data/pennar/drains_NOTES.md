# Pennar — drains notes

## Result: 0 rows (empty is the honest result)
`drains.csv` / `drains.geojson` contain **zero drains**: 0 measured,
0 estimated, 0 unmeasured, 0 tapped, 0 untapped. No rows were invented to
fill the file.

## Why
No per-drain inventory for the Pennar exists in any source retrieved:

- **AP MPR Feb 2026 (NGT OA 673/2018)**, section X: "A total 32 No`s of
  outfall points of the major disposal drains have been identified which are
  contributing to River Pollution. All the above 32 No`s of outfall points
  are provided with Meshes/Screens" — statewide, for all 8 monitored
  polluted stretches. No drain is named, no town is attached, no flow or
  BOD is given, and the Pennar is not even among the 8 monitored stretches.
  There is nothing here that can be rowed.
- **CPCB PRS 2025** carries no drain table for the Pennar (only the
  Pushpagiri monitoring location, stn 1256).
- **CPCB NWMP 2024** is a monitoring-station table, not a drain inventory.
- **CPCB National Inventory of STPs 2021** lists plants, not drains.
- No APPCB drain list, action-plan drain table, or NGT filing with
  Pennar drain flows was located in this build.

## Why no estimates were modelled
The documented Ganga v1.1 estimation method (population x 185 lpcd x 0.8,
apportioned equally across a town's unmeasured drains) needs (a) named
drains to apportion to and (b) a town sewage total. Neither exists here:
no Pennar drain is named in any source, and no per-town sewage-generation
figure is published for any Pennar town (the MPR gives only the statewide
1957.00 MLD for Jul-Aug 2025, revised to 1663.78 MLD in Feb 2026; the 2021
inventory gives statewide 2,882 MLD). The Kosi precedent applies: where no
town sewage total exists to apportion, nothing is modelled. Modelling a
"town load" with no drain to attach it to would be a number without a
place on the map.

## What the gap means
Nellore (547,621 people, 2011) has 71.00 MLD of municipal STP capacity
(55 + 11 + 5) of which only 20.59 MLD was utilised in Feb 2026 — but the
drains that carry the rest of the city's sewage to the Pennar are
unpublished, so the map cannot show where Nellore's untreated sewage
enters the river. The same holds for Kadapa (344,893), whose 20 MLD plant
is under rehabilitation, and for Proddatur (217,895) and Jammalamadugu
(46,069), which have no STP row at all. The missing drain inventory is
the single biggest gap in this file.

## Overlap check
The Ganga file holds no Pennar drain (grep, 2026-11-29: zero hits for
"pennar"/"penna" across data/ganga/*.csv). Nothing to exclude, nothing
re-rowed.

## Sources checked (raw copies in work/)
- work/stps/raw/ap_mpr_feb2026.pdf (+ .txt)
- work/stps/raw/prs2025.pdf (+ .txt)
- work/stps/raw/cpcb_inventory_2021.pdf (+ .txt)
- work/drains_wq/raw/nwmp2024_physchem.pdf, nwmp2024_bectological.pdf
