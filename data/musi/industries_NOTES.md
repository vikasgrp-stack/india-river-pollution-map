# Musi — Industries: notes

Build: `work/build_industries_musi.py` → `industries.csv` + `industries.geojson`
(5 rows; 520 units; effluent total 9.65 MLD generation).
Date: 27 Nov 2026.

## Method and source

Single primary source for all five rows: the Telangana State Pollution
Control Board (TSPCB) report dated 15.09.2020, reproduced in the NGT
order of 22.02.2021 in OA 426/2018 (Mohammed Nayeem Pasha vs State of
Telangana), section (c)/(d). That order is the Musi action-plan record:
the Musi is contaminated by industrial effluent plus domestic sewage, and
the catchment industries are predominantly bulk drug / pharmaceutical units.

Key figures (TSPCB 15.09.2020, via the NGT order):
- 520 industries in the Musi watershed; effluent generation 9.65 MLD.
- Captive ETP: 194 industries / 5.65 MLD. Common ETP: 326 industries /
  4.0 MLD. (194 + 326 = 520; 5.65 + 4.0 = 9.65 — internally consistent.)
- 84 industries zero liquid discharge (ZLD); 191 industries connected
  with online continuous effluent monitoring systems (OCEMS).
- Treated CETP wastewater is discharged into the Musi through Amberpet STP.
- Four CETPs in the Musi watershed (section (d)):
  1. JETL, Jeedimetla — LTDS 1500 KLD + HTDS 200 KLD (MEE) = 1.7 MLD,
     300 members, in operation meeting standards.
  2. IDPL, Balanagar — 700 KLD, 83 members (food processing, formulation
     and oil extraction units in Hyderabad and Mahaboobnagar districts,
     plus IDPL hostel/township sewage).
  3. MANA Treatment Plant Ltd (M/s Indwa Technologies), Mallapuram (V),
     Uppal (M), Medchal district — 2000 KLD, 137 members (48 IDA
     Mallapur + 37 IDA Nacharam + 48 other areas), low-TDS industrial +
     domestic effluents.
  4. PETL, Patancheru — LTDS 3000 KLD, 135 members, chemical + membrane
     bio-reactor.
- Total CETP capacity 7.4 MLD, matching the Telangana monthly progress
  report (Jul 2020, NGT OA 673/2018): "4 CETPs with 7.4 MLD, 5.4 MLD
  discharged into River Musi after treatment through STP Amberpet Outlet;
  2 MLD discharge into Nalla Cheruvu".

## Why the rows look the way they do

- **One effluent figure only.** Only the aggregate row carries
  `effluent_mld` (9.65). The four CETP rows carry capacity in their notes
  and NO effluent figure, so the catchment total sums once (Hindon
  precedent). Effluent is GENERATION as reported, never a measured
  discharge, and must never be added to any drain load.
- **CETP geography caveat.** JETL (Jeedimetla) and PETL (Patancheru) sit
  geographically in Nakkavagu/Manjira drainage, but TSPCB counts them in
  the Musi-watershed CETP set because treated effluent is tankered ~18 km
  to Amberpet STP and discharged to the Musi (confirmed by the NGT order
  in Kasala Venkata Reddy, 20 April 2022). This is stated in both rows'
  notes.
- **Coordinates.** No plant-gate coordinates are published for any CETP,
  so each is plotted at its locality/IDA centroid from Nominatim (JETL at
  Jeedimetla IDA 17.5197, 78.4469; IDPL at IDPL, Balanagar 17.4806,
  78.4518; MANA at Mallapur 17.4456, 78.5786; PETL at Patancheru 17.5286,
  78.2674). `coord_status` says this on every row. The aggregate row is
  plotted at the Hyderabad centroid (17.3617, 78.4747).
- **`source_url` is blank.** The NGT order was read via IndianKanoon
  (doc 176323230) and the TSPCB report via the order text; no stable
  canonical URL was verified for either, so no URL is asserted. The
  `source_name` names the exact document and date instead.

## Conflicting / excluded figures

- Lok Sabha Unstarred Q.4026 (answered 19.03.2021, MoEFCC) repeats the
  same 9.65 / 5.65 MLD figures but says "three CETPs with 4.56 MLD
  capacity" — the itemised TSPCB account (four CETPs, 7.4 MLD) is used
  and Q.4026 is recorded here as the conflicting variant. Q.4026 also
  gives 1,960 MLD sewage generated in the Musi catchment and 772.5 MLD
  of STPs existing (context only, not a Musi industry row).
- Telangana monthly progress reports (NGT OA 673/2018; Feb 2026, Jul–Aug
  2024, Jul 2020 in `raw/`) give state-wide figures only — 10,655
  industries; 2,193 water-polluting; 603 MLD effluent; 1,519 with ETPs
  (172 ZLD); 674 connected to CETP; 7–8 CETPs state-wide; polluted-river-
  stretch total 773 water-polluting industries, 356.48 MLD. These are NOT
  Musi-specific and are NOT used as Musi rows.
- Patancheru–Bollaram critically polluted area (~130 industries, CEPI
  70.07) is on the Nakkavagu, not the Musi — excluded as a separate row.
- Uppal IDA cluster ("more than 25 industries", Nagole/Uppal IDA to
  Pratapasingaram, 2016 study citing IOSR-JESTFT 2012) — NOT added as a
  separate row; it would double-count MANA members. Mentioned in the MANA
  context here instead.

## Gaps / open items

- No unit-level inventory is published for the 520 Musi-watershed
  industries (no per-unit names, locations or effluents) — hence the
  single aggregate row. A TGPCB/CPCB unit list, if one is published,
  would let the aggregate be broken down by cluster.
- No plant-gate coordinates for any CETP (locality centroids used).
- No measured discharge figure exists for any row; 9.65 MLD is reported
  generation. The 5.4 MLD actually reaching the Musi via Amberpet STP
  (Jul 2020 MPR) is a treated-effluent discharge, not generation, and is
  not entered as an effluent figure.
- `source_url` blank on all rows (see above).
