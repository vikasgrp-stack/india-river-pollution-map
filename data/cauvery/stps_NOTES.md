# Cauvery STPs — notes

## What this file is

68 sewage treatment plants in the Cauvery basin, from the two newest
government sources: the Karnataka MPR Nov 2025 Annexure-1 (full Karnataka STP
list) and the Tamil Nadu MPR Aug 2026 STP table. Every plant is plotted at
its town centroid — no public source gives plant-site coordinates, and none
are invented.

## Coverage

- **68 plants: 41 Karnataka, 27 Tamil Nadu.**
- **Capacity 1,464.19 MLD total** (operational 1,303.19 MLD; under
  construction 161.00 MLD).
- **Utilised 907.87 MLD — 69.7% of the 1,303.19 MLD assessed capacity**
  (65 plants with a utilisation figure; the 3 under-construction plants have
  none).
- **Operational status:** 64 operational, 1 under trial run (Tiruchirappalli
  STP2, 37.0 MLD, utilised 3.50), 3 under construction.
- **Compliance:** 65 meet MoEFCC, 0 fail MoEFCC, **0 shown meeting NGT**,
  3 unassessed. This is a DATA LIMIT, not a finding — see below.

## How compliance is mapped

Both MPRs give a single "Complied / Complying" flag per plant. The mapping
follows the Sabarmati precedent:

- "Complied / Complying" → `moefcc_compliant` = "True" (the consent standard
  is BOD 20 mg/l, i.e. the MoEFCC 2017 norm), `ngt_compliant` = "" (null —
  NGT 2019 norms require BOD 10 mg/l, which cannot be inferred from a
  consent flag).
- "Non-Complying" → both "False".
- Under construction → both "" (unassessed).

**No Cauvery plant in any source used has a published per-plant effluent BOD
value.** That is why 0 plants are shown meeting NGT norms. It means the
question "does this plant meet NGT norms?" cannot be answered from the
published record — not that all plants fail.

## Karnataka (41 plants, 830.19 MLD)

Source: Karnataka MPR Nov 2025, Annexure-1 (existing STPs). All listed
"Complying".

- **Bengaluru (BWSSB), Vrishabhavathi Valley / Arkavathi PRS catchment —
  8 plants, 390 MLD:** V Valley 150 MLD ASP (utilised 150.36); Chikkabanavara
  5 SBR (4.88); Doddabele 40 SBR (39.95); Doddabele 20 SBR (**25.66 — exceeds
  its 20 MLD capacity, as published**); Kengeri 60 ASP (59.94); Mailsandra
  75 EA (67.85); Nagasandra 20 SBR (18.81); Nagasandra 20 Extended Aeration
  (14.57). All Complying, operator/maintainer BWSSB.
  - The full Bengaluru list is 34 plants. **The other 26 — K&C Valley,
    Hebbal, Bellandur, etc. — drain to the Dakshina Pinakini / Ponnaiyar
    basin, NOT the Cauvery, and are excluded.** Only the 8 plants flagged
    "Yes — under PRS" (Arkavathi PRS) are included.
- **Mysuru (KUWS&DB / concerned ULB) — 4 plants, 165.5 MLD:** Rayanakere
  60 (51); Vidyaranyapuram 67.5 (54); Hebbal 8 SBR (7.8); Kesare 30 (27).
- **Cauvery main-stem towns:** Ramanagara 7.56 Aerated Lagoon (6.5);
  Kanakapura 6.29 WSP (6.29); Srirangapatna 5 SBR (1.44 — the upgraded
  5 MLD plant; supersedes the Jan 2025 MPR's 3.6 MLD / 2.7 MLD — see
  conflicts below); Bannur 5 plants (Chamanahalli 3.8 WSP, 2.0;
  Chamnahalli Gudda 0.65 SBT, 0.2; Bismilla Nagar 0.65 SBT, 0.4; Ashraya
  Badavane 0.23 SBT, 0.23; Near Kaveri Circle 0.15 SBT, 0.1);
  T Narasipura 5.5 SBR (3.67); Kollegala 9 Extended Aeration (6);
  Mandya 9.62 OP (9.62) + 8.9 WSP (8.9); Malavalli 5.65 WSP (4.5);
  Maddur 6 WSP (1.5) + Channegowdanadoddi 0.5 MBBR (0.165);
  Hunsur 8 SBR (7); KR Nagar 1.44 WSP (1.44) + 1.45 (1.45) + 2.5 (0.9);
  Periyapatna 4.2 SBR (2.7); Nanjangud 8 SBT (3.5) + 0.3 SBT (0.3).
- **Hemavathy tributary:** Hassan 10 WSP (10); Holenarasipura 3 WSP (3);
  Belur 5 SBR (2) + 0.3 WSP (0.3) — Belur is on the Yagachi, which joins
  the Hemavathy.
- **Under construction:** V Valley new 150 MLD (SBR with ASP), 98% complete,
  due 15 Feb 2026; Kushalnagar 6.5 SBT, 94–98% complete; Madikeri 4.5 SBT,
  28% complete (land issues — see `stp_budgets_NOTES.md`). These three are
  coded `operational_status` = "under construction" (a deviation from the
  Sabarmati file, which coded due plants "operational"), for honesty.
  Proposed-only plants are excluded.

## Tamil Nadu (27 plants, 634.00 MLD)

Source: TN MPR Aug 2026, STP table. All listed "Complied".

- **Main stem:** Thanjavur 28.05 (19.50); Karur 15.0 (7.50); Namakkal 7.00
  (5.70); Tiruchirappalli 58.0 (58.00); Tiruchirappalli STP2 37.0 (3.50,
  under trial run); Mettur STP-1 0.82 (0.42), STP-2 1.92 (0.90), STP-3 5.45
  (3.00); Kumbakonam 17.0 (13.00); Mayiladuthurai 5.85 (4.00); Erode 50.55
  (30.00); Sathyamangalam 4.08 (2.00, Bhavani river).
- **Tributaries:** Salem Vellakuttai 13.0 (4.00), Anaimedu 6.0 (2.00),
  Mankuttai 35.0 (4.00), Vandipettai 44.0 (1.50) — via Thirumanimutharu /
  Sarabanga; Rasipuram 6.96 (4.60, Thirumanimutharu); Mettupalayam 8.65
  (4.20, Bhavani); Coimbatore Ukkadam 70.0 (33.32), Ondiputhur 60.0 (27.50),
  Nanjundapuram 40.0 (23.00), Kuruchi & Kuniyamuthur 30.53 (11.00) — Noyyal;
  Tiruppur 15.0 (8.20), 15.0 (5.60, expansion), 36.00 (17.50,
  Sarkarperiyapalayam), 20.0 (6.50, Chinnandipalayam) — Noyyal; Perundurai
  3.14 (1.50).
- **No operator is named per plant in the TN MPR.** The operator column is
  therefore blank for all 27 TN plants — a gap, not an omission.
- Feb 2021 figures (Erode 50.55/27.00; Trichy 58.00/58.00) are superseded by
  the Aug 2026 table and are not used.

## Plotting overrides

Two plant groups have no town row in `people.csv`, so they are plotted at
the nearest town row and the override is recorded here and in `notes`:

- **KR Nagar plants** (1.44, 1.45, 2.5 MLD) plotted at the **T Narasipura**
  centroid.
- **Madikeri 4.5 MLD** (under construction) plotted at the **Kushalnagar**
  centroid.

## Coordinates

Before the satellite pass below, all 68 points were **town centroids**
(`coord_accuracy: "town-centroid"`), geocoded via Nominatim. No plant-site
coordinates are published for any Cauvery STP; the verified sites below
come from satellite imagery (plus place pins where noted), not a published
coordinate. Plants in the same town share a centroid; the site's
marker-spread logic separates them on the map.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **15 of 68 plants
are now plotted at their actual sites**
(`coord_accuracy: "satellite-verified"`, 849.55 of 1,464.19 MLD total;
13 of 64 operational, 662.55 of 1,266.19 MLD, 52.3% of operational
capacity). All 15 are MEDIUM confidence: the campus is positively
identified on satellite imagery, but co-located units within a campus
are not separately attributable, so each campus's plants share one
campus-centroid point.

- **V Valley campus, Nayandahalli, Bengaluru (12.9349, 77.5223)** — STP-KA-001 (150 MLD, operational) and STP-KA-039 (150 MLD, under construction). Large campus on the west bank of the Vrishabhavathi: new ASP block with rectangular basins + 4 large round clarifiers (north), older trickling-filter block with round digesters (south-west). Press reports the old 180 MLD plant being replaced by a new 150 MLD plant on the 32-hectare site, with another 150 MLD plant in the vicinity complete/commissioning; the two blocks are not separately attributable.
- **Doddabele campus, Bengaluru (12.8975, 77.4775)** — STP-KA-003 (40 MLD) and STP-KA-004 (20 MLD). Dark rectangular SBR basins (2x2) + round clarifiers at Doddabele, south of Kengeri near the river; inaugurated Nov 2019.
- **Kengeri campus, Bengaluru (12.9150, 77.4893)** — STP-KA-005 (60 MLD ASP). Large walled compound on the west bank of the Vrishabhavathi: rectangular ASP basins + 4 large round clarifiers.
- **Mailsandra campus, Bengaluru (12.9195, 77.4947)** — STP-KA-006 (75 MLD EA). Large compound on the east bank of the Vrishabhavathi, near Global Village tech park: dark rectangular basins + 5 round clarifiers.
- **Vidyaranyapuram, Mysuru (12.2719, 76.6533)** — STP-KA-012 (67.5 MLD). Large facultative aerated-lagoon complex at the Sewage Farm, adjacent to the solid-waste landfill at the Chamundi foothills; coordinate is the midpoint of the published plant coordinate range (lat 12.270031–12.273681, lon 76.650737–76.655947).
- **Kesare, Mysuru (12.3516, 76.6647)** — STP-KA-014 (30 MLD). Four large dark-green aerated-lagoon cells (2x2) with aerator spray arms, between the railway and the ring road north of Mysuru.
- **Kollegala (12.1630, 77.0953)** — STP-KA-033 (9 MLD). Five-cell waste stabilisation pond complex beside the Kollegala–Mulluru Road west of town.
- **Ukkadam, Coimbatore (10.9835, 76.9732)** — STP-TN-019 (70 MLD SBR). Walled compound with two large rectangular SBR basins; Google Maps place pin lands on the basins.
- **Nanjundapuram, Coimbatore (10.9872, 77.0023)** — STP-TN-021 (40 MLD). Compact SBR compound on Nanjundapuram Main Rd opposite Parsn Sesh Nestle gate: two dark rectangular tanks; place pin lands on the compound. Caveat: the visible compound is compact for 40 MLD and the 6.24-acre site may extend east.
- **Panjappur, Tiruchirappalli (10.7521, 78.6603)** — STP-TN-004 (58 MLD) and STP-TN-005 (37 MLD, under trial run). Four huge green waste stabilisation lagoons (2x2, ~223x338 m each, matching the documented size), 7 km south of Trichy on the Madurai highway behind the Panjappur bus terminus; the two trains are not separately attributable; new 100 MLD plant under construction adjacent north-west.
- **Thanjavur (10.7866, 79.1574)** — STP-TN-001 (28.05 MLD ASP). Round clarifiers + rectangular basins on the south bank of Samudhram Lake at Sirajudheen Nagar, with the 3 MW solar plant panels adjacent; place pin lands on the basins.
- **Karur (10.9794, 78.0965)** — STP-TN-002 (15 MLD). Three-cell dark lagoon/pond complex at Arasu Colony, north-east Karur; place pin lands on the ponds. The new 35.25 MLD SBR is a separate future build on the same 9-acre land, not yet visible.

Not verified (53 plants — coords left as town centroids, reason in each row's `notes`):

- **Bengaluru:** Nagasandra 20 + 20 (no footprint found in 3 frames at Nellakedaranahalli), Chikkabanavara 5 (no footprint found).
- **Mysuru:** Rayanakere 60 (no lagoon footprint found in 2 frames west of Mysuru on H.D. Kote Road), Hebbal 8 (no footprint found near Hebbal Lake).
- **Small Karnataka towns:** Ramanagara 7.56 (plant at Kumbapura village, outside the town frame), Kanakapura 6.29 (plant at Aralalu village), Hassan 10 (plant at Bittagowdanahalli village; 2 frames), Mandya 9.62 + 8.9, Malavalli 5.65 (plant at Gowdagere village), Maddur 6, Hunsur 8 (plant at Kalkunike village), Periyapatna 4.2 (plant at Keernalli village), KR Nagar 1.44 + 1.45 + 2.5 (plants at Kantenahalli/Madhuvinahalli villages; rows stay at the T Narasipura centroid), Nanjangud 8 (plant at Goluru village; factory ETPs in the industrial area would make identity ambiguous), Bannur 3.8 (plant at Chamanahalli village), T Narasipura 5.5, Srirangapatna 5, Holenarasipura 3 (plant at Tattekere Grama village), Belur 5 (plant at Hole Beedhi, no distinct footprint).
- **Packaged units ≤1 MLD (8):** Maddur 0.5, Nanjangud 0.3, Bannur 0.65 x2 + 0.23 + 0.15, Belur 0.3, Mettur STP-1 0.82 — no distinct footprint identifiable on satellite.
- **Salem (4):** Vellakuttai 13, Anaimedu 6, Mankuttai 35 (EIA places it at Bodinaickenpatti village, south of the searched frames), Vandipettai 44 (Suramangalam) — no footprint found in 2 frames.
- **Erode 50.55** (no footprint found; the one close-frame candidate proved to be a brick kiln).
- **Tiruppur (4):** 15 + 15 expansion, Sarkarperiyapalayam 36, Chinnandipalayam 20 — no footprint found in 2 frames; Tiruppur hosts many textile CETPs, identity would be ambiguous.
- **Coimbatore:** Ondiputhur 60 (no footprint found in 2 frames; 11-acre plot near the Noyyal not located), Kuruchi & Kuniyamuthur 30.53 (no footprint found in 2 frames).
- **Other Tamil Nadu towns:** Namakkal 7, Mettur STP-2 1.92 + STP-3 5.45, Kumbakonam 17 (NRCP plant, no pin or published location), Mayiladuthurai 5.85, Sathyamangalam 4.08, Mettupalayam 8.65, Rasipuram 6.96, Perundurai 3.14 — no footprint found in 1 wide frame each.
- **Under construction (2):** Kushalnagar 6.5 (94–98% complete per MPR, no construction footprint found; plant at Gummankolli village), Madikeri 4.5 (28% complete with land issues per MPR, no construction footprint found; plant at K.Badaga village; row stays at the Kushalnagar centroid).

Flags (data decisions for the user, not fixed in this pass):

- **KR Nagar / Madikeri plotting overrides** (above) are pre-existing and were left as-is per the protocol; the plants are at villages named in the sources, not at the towns they are plotted on.
- **Trichy double-row question:** two rows (58 MLD operational + 37 MLD under trial run) share one Panjappur campus, and a 30 MLD older lagoon train is also documented at the same site; the three trains are not separately attributable from imagery.
- **V Valley double-row question:** two 150 MLD rows (operational + under construction) share one Nayandahalli campus; press reports a 150 MLD rebuild plus a second 150 MLD plant in the vicinity, and the campus visibly has two treatment blocks — the blocks are not separately attributable.
- **Nanjundapuram scale caveat:** the visible tank compound is compact for 40 MLD; the 6.24-acre site may extend east of the compound. Coordinate is at the tank compound.
- **Karur double-build:** the new 35.25 MLD SBR (tendered Jul 2026) is a separate future build on the same Arasu Colony land as the existing 15 MLD lagoon plant; the existing row stays at the lagoon complex.
- **utilityradar.com is AI-generated and is never a verification source** (used once as a weak lead for Salem Vellakuttai; its coordinates land in dense housing with no plant footprint).

## Sources

- Karnataka Monthly Progress Report, Nov 2025 (NGT OA 673/2018), Annexure-1
  — full existing-STP list with capacity, technology, utilisation, compliance
  flag, under-construction status. File: `raw/karnataka_mpr_nov2025.pdf`
  (+ `.txt`).
- Karnataka Monthly Progress Report, Jan 2025 — Arkavathi and Cauvery
  sections (superseded values, kept for the conflict record below).
  File: `raw/karnataka_mpr_jan2025.pdf` (+ `.txt`).
- Tamil Nadu Monthly Progress Report, Aug 2026 — STP table.
  File: `raw/tamilnadu_mpr_aug2026.pdf` (+ `.txt`).
- Tamil Nadu Monthly Progress Report, Feb 2021 — superseded STP figures.
  File: `raw/tamilnadu_mpr_feb2021.pdf` (+ `.txt`).
- CPCB National Inventory of STPs, 2021 — checked; no per-plant effluent
  values for Cauvery plants. File: `raw/cpcb_inventory_2021.pdf` (+ `.txt`).

## Gaps and caveats

- **No per-plant effluent values.** No BOD/COD/DO outlet value is published
  for any of the 68 plants in the sources used. NGT compliance cannot be
  assessed for any plant. This is the dataset's biggest STP gap.
- **No operators in Tamil Nadu.** The TN MPR names no operator per plant.
  Karnataka plants list only the implementing/maintaining agency (BWSSB;
  KUWS&DB / concerned ULB) — no contractor or private operator names.
- **Budgets: 0 of 68 disclosed** — see `stp_budgets_NOTES.md`.
- **Vintage conflicts (Karnataka).** The Jan 2025 MPR flagged Ramanagara and
  Kanakapura **Non-complying** (Ramanagara utilised 6.0 of 7.5 MLD;
  Kanakapura 3.8 of 6.29 MLD); the Nov 2025 annexure lists both **Complying**
  with higher utilisation (6.5 and 6.29 MLD). The Nov 2025 values are used
  and the conflict is recorded here. Similarly the Jan 2025 MPR lists a
  single Bannur STP of 3.31 MLD and a Srirangapatna STP of 3.6 MLD
  (utilised 2.7); the Nov 2025 annexure lists five Bannur plants and an
  upgraded 5 MLD Srirangapatna plant. The Nov 2025 annexure is the newest
  source and governs.
- **Utilisation discrepancies within the Jan 2025 MPR** (detail vs summary
  tables): Bannur 2.36 vs 2.63 MLD; T Narasipura 3.8 vs 3.40 MLD;
  Kollegala 4.5 vs 6.0 MLD. Detail-table values are used in `drains.csv`;
  the STP file uses the Nov 2025 annexure values.
- **Doddabele 20 MLD** is listed with utilisation 25.66 MLD — above its
  capacity, as published. Not corrected.
- **Excluded Karnataka towns** (STPs exist but no link to a named Cauvery
  tributary was found in the sources): Tumkur, Anekal, Magadi, Arasikere,
  Channarayapatna, Krishnarajpet, Nagamangala, Gundlupete. They are not in
  this file; note them here rather than guessing their basin.
- **No STP rows for** the Amaravathy tributary (no plant found in the
  sources) or for the delta towns below Mayiladuthurai (no plants listed in
  the TN MPR for the delta reach).
