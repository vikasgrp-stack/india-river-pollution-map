# Brahmaputra drains — notes

## What this file is

27 drains/channels that discharge into the Brahmaputra or its Guwahati
tributary system, built from government sources. **There is no published
per-drain inventory for the Brahmaputra.** No government source — not
CPCB, not the Assam Action Plan for the Brahmaputra, not any Assam MPR —
publishes a table of drains with flows along the Assam stretch, the way
the MPCB action plan does for the Krishna or the CPCB inventory does for
the Ganga/Yamuna. This file is therefore built from what the sources
actually name: the CPCB priority-listed Guwahati channels and beels, the
named drains PCBA analyses month by month in the Assam MPRs, the seven
named secondary drains in the PCBA Bharalu DPR, and the one named drain
outside Guwahati that any source gives — the Dibrugarh Town Protection
Drain. Everything else in the Assam stretch is a gap, stated below, not
a row.

The headline finding is therefore the opposite of the Krishna file's:
**0 measured, 0 estimated, 27 unmeasured.** Not one named drain in the
Brahmaputra dataset has both a published flow and a published BOD, so no
BOD load can be computed for any drain. 17 of the 27 rows do carry a
published BOD (and COD) from a single month of PCBA analysis; the other
10 are name-only. Guwahati's sewage is real and large — ~134.53 MLD in
2021 per the Assam MPR, ~154 MLD per PCB reports — but it cannot be
split across drains from any published source, so this file does not
try. The loads the map needs for Guwahati will have to come from a
future source that publishes per-drain flows, or from the STPs/worker
side, not from invented apportionment here.

Sources:

- **Central Pollution Control Board, "Polluted River Stretches for
  Restoration of Water Quality" (September 2018), Table 3** — the
  deciding source for the four Guwahati channel/beel BODs: Bharalu
  (Guwahati to Chilarai Nagar) BOD max 52 mg/l, Priority I; Borsola
  (along Sarabbhatti) 34 mg/l, Priority I; Silsako (along Chachal)
  34 mg/l, Priority I; Sorusola (along Paltan Bazar) 30 mg/l,
  Priority II. Monitoring 2016–2017. No flows published. Also: the
  Brahmaputra itself, Kherghat to Dhubri, Priority IV, BOD 3.2–6.4
  mg/l. (CPCB 2022 update, via the NGT Central Monitoring Committee
  record: Bharalu still Priority I along Ulubari in 2022; Borsola and
  Silsako no longer listed as separate stretches in 2022 — see
  judgement calls.)
- **Government of Assam / Assam State Pollution Control Board, Monthly
  Progress Report, April–May 2021 (NGT OA 673/2018), Annexure C** —
  the core per-drain source. PCBA single-month (April 2021) BOD/COD
  analyses for: 6 Bharalu drains, 2 Borsola drains, 2 Silsako drains,
  2 Sorusola drains, the Mora Bharalu rivulet, 2 Kacharighat drains
  direct to the Brahmaputra, plus river/beel water readings. No flows
  published for any drain. File: `raw/assam_mpr_apr_may2021.pdf`
  (+ `.txt`).
- **Government of Assam, Monthly Progress Report, September 2020 (NGT
  OA 673/2018)** — corroborates the same drain lists (6 Bharalu, 2
  Borsola, 2 Silsako) as the drains PCBA monitors, and records the
  Bharalu 75 MLD disposal figure. File: `raw/assam_mpr_sep2020.pdf`
  (+ `.txt`). July 2020 MPR consulted for the same figure and the
  Borsola/Silsako STP proposals. File: `raw/assam_mpr_jul2020.pdf`
  (+ `.txt`).
- **Pollution Control Board, Assam, "Conservation of River Bharalu,
  Guwahati — Preparation of Detailed Project Report" (December 2013),
  Louis Berger Group / DHI India** — section 2.3.1 names 7 secondary
  drains into the Bharalu/Borsola (lengths, catchments, outfalls), no
  flow or BOD; Table 2-6 gives single-day (8 Aug 2011) spot BODs at
  four localities (not named drains — not rowed, see exclusions).
  Full PDF not downloadable from Scribd; verbatim extracts in
  `raw/bharalu_dpr_2013_extract.txt`.
- **Pollution Control Board, Assam, "Action Plan for Borsola Beel —
  Priority I" (Environment & Forest Dept, Govt. of Assam)** — beel
  coordinates (published DMS), length 1.5 km, catchment population
  122,000 (Census 2011), sewage generation 13.176 MLD, existing
  treatment NIL, 1.5 MLD STP defunct, ~10 inlets, outflow via
  lock/sluice gates to the Bharalu. File:
  `raw/borsola_actionplan.pdf` (+ `.txt`).
- **Government of Assam, "Action Plan for Brahmaputra River
  Priority-IV" (Environment & Forest Dept)** — the Action Plan the
  brief names. 45 pp. It names NO drains at all: it gives town-wise
  sewage generation for the six polluted-stretch catchments only
  (Bogibeel 385.14 KLD, Nimatighat 216 KLD, Dhenukhana Pahar/Tezpur
  30,460 KLD, Chandrapur 255.3 KLD, Kacharighat 1,479.6 KLD,
  Sualkuchi 1,500.96 KLD; total 34,297 KLD) and states Tezpur's sewage
  "discharges through the Mora bharali river to the river". Used for
  gaps only. File (sibling worker's copy):
  `raw/assam_actionplan_brahmaputra.pdf` (+ `.txt`).
- **Phukon & Bora, "Water Characteristics of Dibrugarh Town Protection
  Drain", IJSRST 2(3), 2016** — DTP Drain 22.40 km, Paltan Bazar to
  Larua-Jamirah; six sampling sites Jun 2012–Aug 2013; no single
  BOD/flow quoted in the material retrieved. Plus **ADB / Govt. of
  Assam, Initial Environmental Examination, DTP Drain Outfall package
  AUIIP/PR-2/DIB/DR/02 (August 2017)** — outfall + secondary drains
  construction.
- **IIT Guwahati, "Sewage Contamination in a Rapidly Urbanizing River:
  A Comprehensive Study of River Brahmaputra in Guwahati",
  Environmental Forensics (2026)** — pooled mean BOD5 83.62 ± 36.40
  mg/l at sewage discharge points (18 sites), river BOD 13.08 ± 5.16
  mg/l, max sewage BOD 159 ± 8.65 mg/l. A mean, not per-drain values,
  so no row is built from it. Abstract record:
  `raw/iit_guwahati_brahmaputra_abstract.txt`.
- **Guwahati drainage context (not row sources):** GMDA / Govt. of
  Assam, Mission Flood Free Guwahati (five primary drainage channels:
  Bharalu, Mora Bharalu, Basistha, Bahini, Lakhimijan; 277 feeder
  drains in 30 packages); GMDA–AUIDFC Guwahati city drainage profile
  (2024) — Silsako outflows via Bondajan to the Brahmaputra, all
  channels discharge through Bondajan / Bharalu / Khanajan sluice
  gates; SFD Lite Report Guwahati (RSTPL / UNICEF Assam, 2025) —
  Guwahati population 957,352 (Census 2011), Bharalu drains directly
  to the Brahmaputra, Basistha flows to Deepor Beel via Mora Bharalu.

Supporting sources consulted and NOT used for rows: PCBA Action Plan
for Bharalu River near Pragjyotish College — Priority I (the Bharalu
action plan the Brahmaputra plan refers to as "already submitted and
approved by CPCB") — its text could not be retrieved in full (the
PCBA PDF fetch failed; search excerpts confirm the Bahini description
and catchment figures used in the Bahini row's `flow_raw`); CPCB NWMP
2014 Brahmaputra river-station data (river water, not drains); CPCB
2021 STP inventory (zero operational STPs in Assam — STP-side, not
drains); NGT OA 533/2024 CPCB reply (NWMP basin water quality, no
drains); the Bahini–Bharalu self-purification study (Das et al., Royal
School of Engineering & Technology — its BOD table reads 0.4–2.4
mg/l for raw sewage, which contradicts every PCBA reading by an order
of magnitude and is not used).

## Coverage

- **27 drains total: 0 measured, 0 estimated, 27 unmeasured.**
- **Measured (0):** no named drain has a published flow AND a
  published BOD. Measured total: **0 MLD / 0 TPD**. Two figures that
  look like flows were deliberately NOT used as flows (see judgement
  calls): the Bharalu 75 MLD disposal figure and the Borsola 13.176
  MLD computed sewage generation.
- **Estimated (0):** the Ganga v1.1 estimation method (population ×
  185 lpcd × 0.8, apportioned equally across a town's unmeasured
  drains, BOD 250 mg/l) was not applied to any row. Its trigger is a
  drain with neither flow nor BOD; every named drain in this file
  either has a BOD or is a channel/beel whose catchment sewage is
  already published at catchment level (Borsola 13.176 MLD,
  Kacharighat 1.48 MLD). Apportioning Guwahati's ~134–154 MLD across
  the 26 Guwahati rows would double-count — the feeder drains flow
  INTO the Bharalu/Borsola/Silsako, so the same sewage would be
  counted twice (once as a feeder, once as the channel) — and would
  invent a split no source publishes. The 10 name-only rows therefore
  stay name-only. If a future source publishes a per-drain flow for
  any of them, that row becomes measured; until then the honest total
  is zero, and the city-level sewage figures live in this note, not in
  the CSV.
- **Unmeasured (27):** 17 rows carry a published BOD (and COD) with
  no flow; 10 rows carry neither. BOD-bearing rows: the 4
  CPCB-listed channels/beels (52/34/34/30) plus Mora Bharalu (16.8)
  plus 12 feeder/main-stem drains from PCBA April 2021 (BOD 14.2–
  52.8). Name-only rows: Bahini, Basistha, the 5 DPR secondary drains
  with no values, the 2 Borsola-bound DPR drains, and the DTP Drain.
- **Tapped:** 0 tapped, 0 partially tapped, **27 untapped**. Guwahati
  has no sewerage network and no operational STP (CPCB 2021
  inventory: nil in Assam; Assam MPR Apr–May 2021: "Existing no of
  STPs … Nil … Gap in Treatment Capacity: 100%"). The Borsola 1.5
  MLD STP is defunct since 2014. Interceptor drains and STPs are all
  proposed (Bharalu 85.5 MLD SBR at Ulubari in the Smart City plan;
  Silsako 65 MLD, Borsola 62 MLD, Paschim Boragaon 60 MLD in the
  MPRs) — none built, so nothing is tapped. The Bharalu's sluice gate
  at Bharalumukh only stops Brahmaputra backflow; it does not treat
  or divert sewage.
- **Groups:** Bharalu 10, Borsola 5, Silsako 3, Sorusola 3, main stem
  3, Bahini 1, Mora Bharalu 1, Basistha 1. "Main stem" is used only
  for the two Kacharighat drains and the DTP Drain, which discharge
  directly to the Brahmaputra. Everything else is grouped under the
  tributary channel/beel it discharges into.
- **Towns:** Guwahati 26, Dibrugarh 1. No other town on the Assam
  stretch has a named drain in any source found (see gaps).

## Per-drain source trace

### Channels / beels (7) — the watercourses themselves, plotted at outfall

| Drain | BOD (mg/l) | COD (mg/l) | Status | Source |
|---|---|---|---|---|
| Bharalu River, Guwahati | 52 | — | unmeasured | CPCB 2018 Table 3 (max) |
| Bahini River, Guwahati | — | — | unmeasured | PCBA Bharalu action plan; DPR 2013 |
| Mora Bharalu, Guwahati | 16.8 | 60.2 | unmeasured | MPR Apr–May 2021, Annexure C |
| Basistha Channel, Guwahati | — | — | unmeasured | GMC Mission Flood Free; SFD 2025 |
| Borsola Beel, Guwahati | 34 | — | unmeasured | CPCB 2018 Table 3 (max) |
| Silsako Beel, Guwahati | 34 | — | unmeasured | CPCB 2018 Table 3 (max) |
| Sorusola Beel, Guwahati | 30 | — | unmeasured | CPCB 2018 Table 3 (max) |

### Bharalu feeder drains — PCBA April 2021 (4)

| Drain | BOD | COD | Status |
|---|---|---|---|
| Refinery Locoshed Area Drain (Jonali) | 44.2 | 144 | unmeasured |
| Jonali Drain | 52.8 | 160 | unmeasured |
| Ulubari Mazar Drain | 52.2 | 150 | unmeasured |
| Sarabbhati Drain | 50.4 | 152 | unmeasured |

### Bharalu feeder drains — DPR 2013 §2.3.1, name-only (5)

Pub-Sarania–Rajgarh Area Secondary Drain (3.7 km); Lachit Nagar Area
Storm Drain (~1 km); R.G. Baruah Road Drain (~1 km, Zoo Narengi
Tiniali → Jonali); Chandmari–Bharalu Secondary Drain (~5 km);
Nabin Nagar–Anil Nagar Underground Drain (1.4 km).

### Borsola feeders (4)

Chandmari Drain BOD 34.4 / COD 140.2; Rehabari Drain BOD 48.8 /
COD 152.6 (both PCBA Apr 2021); Railway Open Drain (~1.3 km, Voltas
Point → Borsola via Solapara) and Ambari Underground Drain (Lamb
Road/Ambari/Uzan Bazar → Borsola), both DPR 2013, name-only.

### Silsako feeders (2, PCBA Apr 2021)

Chachal Drain BOD 44.4 / COD 142.6; Panjabari Drain BOD 42.2 /
COD 154.4.

### Sorusola feeders (2, PCBA Apr 2021)

Chatribari Drain BOD 34.2 / COD 140.6; K.C. Das Commerce College
Drain BOD 35.2 / COD 143.7.

### Direct main-stem outfalls (3)

Sukleswar Temple Drain (Kacharighat) BOD 14.2 / COD 40.4; Fancy Bazar
Drain (behind MMCH, Kacharighat) BOD 15.2 / COD 50.8 (both PCBA Apr
2021); Dibrugarh Town Protection (DTP) Drain, 22.4 km, no values.

## Judgement calls

1. **No measured rows.** The rule is strict: measured needs a
   published flow AND a published BOD for that drain. The two
   near-misses were rejected. (a) Bharalu 75 MLD: the July 2020 MPR
   says "For disposal of 75 MLD Sewage … there is no suitable land
   available" in the context of siting a Bharalu STP — a sewage
   quantity to be disposed of, not a measured flow in the channel.
   Using it with BOD 52 would manufacture a 3.90 TPD load from a
   planning figure. (b) Borsola 13.176 MLD: the Borsola action plan's
   Table I computes it from catchment population (122,000 × 135 lpcd
   × 0.8) — a generation estimate, not a measurement. Both figures
   are recorded in `flow_raw` with the reason stated.
2. **No estimated rows.** See Coverage: the Ganga v1.1 method's
   trigger never fires cleanly, and apportioning city sewage across
   nested feeder→channel rows would double-count. The method's
   250 mg/l BOD would also be indefensible here because real measured
   feeder BODs (14.2–52.8 mg/l) are published and are far below 250.
3. **Channel/beel rows as "drains".** The Bharalu, Bahini, Mora
   Bharalu, Basistha and the three beels are watercourses/wetlands,
   not municipal drains — but in Guwahati they function as the city's
   drains (the Bharalu DPR calls the Bharalu "the master drainage
   channel"; the Borsola action plan treats the beel as the receiving
   drain system). The brief explicitly directs folding Bharalu,
   Borsola and Silsako in as groups. Each channel row is plotted at
   its outfall/confluence (Bharalumukh for the Bharalu; Jonali for
   the Bahini; the published beel coordinates for Borsola) so the map
   shows where the load enters the next waterbody.
4. **CPCB max BOD as the channel BOD.** For the four CPCB-listed
   channels the `bod_mg_l` is the CPCB 2018 maximum (52/34/34/30),
   not the latest PCBA reading — because the maximum is the basis of
   the Priority I/II listing and is the only figure comparable across
   all four. The latest PCBA readings are lower and are recorded in
   `flow_raw` as alternates: Bharalu river Apr 2021 BOD 29.2
   (COD 100.4); Borsola beel Apr 2021 BOD 26.2 (COD 90.8); Silsako
   beel at Chachal Apr 2021 BOD 16.8 (COD 42.2). A later PCBA report
   (cited in the Guwahati case-study literature) puts Bharalu BOD "as
   high as 65 mg/l" — recorded here as an alternate, not adopted,
   because the underlying PCBA annual-report table was not retrieved.
   The IJRASET case study's "Bharalu BOD 12 mg/l" is not adopted
   either; it contradicts CPCB, PCBA April 2021, and the IIT mean
   alike and no method is given.
5. **Two "after confluence" samples excluded.** The MPR's Bharalu
   table has six rows; two are river water, not drains: "Water from
   drain after confluence with Bharalui River at Jonali" (BOD 54.3)
   and "Water from Bishnupur drain after confluence with Bharalu
   river at Bishnupur" (BOD 52.2). Both sample the Bharalu after a
   drain joins it, so they are not drain outfalls and are not rowed.
   The Sept 2020 MPR lists the same six labels, confirming the
   reading.
6. **Two Chandmari drains kept distinct.** "Chandmari Drain" (into
   Borsola Beel, BOD 34.4, MPR 2021) and "Chandmari–Bharalu
   Secondary Drain" (into the Bharalu, ~5 km, DPR 2013) are different
   drains sharing a locality name. They are separate rows with the
   distinction stated in each `flow_raw`.
7. **Sorusola spelling.** CPCB lists "SORUSOLA", the MPR writes
   "Sorusola Beel" in one annexure and "Sarusola" in the July 2020
   MPR; the geocoder returns "Xorusola Jheel". One row, group
   "Sorusola" (CPCB spelling), variants noted.
8. **DTP Drain plotted at its outfall end.** The drain runs 22.4 km
   from Paltan Bazar (NE) to Larua-Jamirah (SW); the row is plotted
   at Larua-Jamirah (27.38969, 94.90732), the downstream end, with
   the Paltan Bazar end named in `flow_raw`.
9. **Mora Bharali (Tezpur) NOT rowed.** The Brahmaputra Action Plan
   says Tezpur's sewage (30.46 MLD) "discharges through the Mora
   bharali river to the river", and the MPR's Apr 2021 analysis of
   the Mora Bharali at Dhenukhana Pahar gives BOD 2.2 mg/l — i.e.
   river water meeting the bathing standard at the sampling point,
   not a drain. It is a tributary river, not a CPCB polluted stretch,
   and no drain into it is named. Recorded here as a gap.
10. **Guwahati sewage-generation conflicts recorded, not resolved.**
    154 MLD (PCB reports via The Third Pole / Eco-Business, ~2021);
    134.53 MLD in 2021 (Assam MPR Apr–May 2021); 809 MLD for all
    Assam ULBs (CPCB, March 2021); 437.23 MLD untreated gap for
    Assam (NGT EA 35/2023 order, Oct 2023, citing the Central
    Monitoring Committee). Earth5R's "10.14 MLD" for Guwahati is an
    outlier contradicted by every government figure and is not used.
    The 154 vs 134.53 difference is a vintage/coverage difference
    (PCB reports vs the MPR's 2021 estimate), not an error to pick
    between; neither figure is per-drain, so neither enters the CSV.

## Coordinates

Geocoded November 2026 with the map geocoder (HERE). Town centroid
used only where the exact outfall is unpublished — every such case is
flagged in `flow_raw`.

| Place | lat, lon | Note |
|---|---|---|
| Bharalumukh | 26.17762, 91.73401 | geocoder, Bharalumukh locality |
| Jonali | 26.17648, 91.80345 | geocoder, Zoo Road near Jonali |
| Ulubari | 26.17572, 91.75635 | geocoder |
| Sarabbhati | 26.16871, 91.74677 | geocoder (as "Sarabhati Chariali") |
| Chandmari | 26.18504, 91.77564 | geocoder |
| Rehabari | 26.17770, 91.75323 | geocoder |
| Borsola Beel | 26.173028, 91.746056 | PUBLISHED 26°10'22.9"N, 91°44'45.8"E |
| Chatribari | 26.17986, 91.74458 | geocoder |
| K.C. Das Commerce College | 26.17348, 91.74222 | geocoder |
| Sorusola Beel | 26.17540, 91.74227 | geocoder ("Xorusola Jheel") |
| Sukleswar Temple / Kacharighat | 26.18693, 91.74066 | geocoder (Sukreswar Restaurant, same block) |
| Fancy Bazar | 26.18615, 91.73699 | geocoder |
| Narengi (fallback) | 26.17951, 91.83199 | geocoder; anchor for Silsako rows |
| Lachit Nagar | 26.17190, 91.76685 | geocoder |
| Basistha Chariali | 26.11446, 91.72637 | geocoder |
| Guwahati centroid | 26.16551, 91.73054 | geocoder ("Guwahati"); Mora Bharalu only |
| Larua-Jamirah, Dibrugarh | 27.38969, 94.90732 | geocoder (Jamirah T.E.) |

Rejected geocoder hits (NOT used): "Jonali" → a "Jonaki" lane in
Maligaon (26.12807, 91.69711); "Chachal" / "Panjabari" / "Khanapara" /
"Deepor Beel" / "Satgaon" → a generic Jalukbari road point
(26.16871, 91.66387) returned identically for all of them; "Silsako
Beel" → "Silsako Park" in North Guwahati across the river (26.19821,
91.72520); "Ambari" → North Guwahati district point. Chachal,
Panjabari and Silsako Beel are therefore plotted at Narengi, in the
eastern-Guwahati belt where the Silsako catchment actually lies, with
the fallback stated in each row.

## Exclusions (deliberately NOT rowed)

- The two "after confluence" Bharalu samples (Jonali BOD 54.3,
  Bishnupur BOD 52.2) — river water, not drains (see call 5).
- The DPR Table 2-6 localities (Ganeshguri Chariali BOD 20–25,
  Japorigog near Bihu Field 44–48, Solapara Road Paltanbazar 72–96,
  Ambikagiri Nagar 49–90; single day, 8 Aug 2011) — sampling points
  near drains, not named drains. Recorded here as the only evidence
  of feeder-drain BOD range in Guwahati.
- Mora Bharali river at Tezpur (BOD 2.2, Apr 2021) — tributary river
  water, not a drain (see call 9). Likewise the Digboi river drains
  (Borbil No. 3, BOD 15.2/18.2) and Kamalpur Beel (BOD 44.2) in the
  same MPR annexure — they belong to other rivers (Digboi, Pagladia
  system), not the Brahmaputra.
- The IIT Guwahati pooled mean BOD 83.62 mg/l — no per-point table,
  no flows (see sources).
- Guwahati's 277 unnamed feeder drains (GMC, Mission Flood Free
  Guwahati — "277 numbers of drains in 30 packages") — counted but
  unnamed; no row can be built from a count.
- Lakhimijan Channel and Pamohi Channel / N.H. Drain — named among
  the five primary channels / Deepor Beel works, but no outfall,
  BOD or flow is published for them in the sources retrieved, and
  their exact courses are not pinned down well enough to plot
  honestly. Named here so a later worker can pick them up.

## Biggest gaps

1. **No per-drain flows anywhere.** The single largest gap: without
   flows, no load can be computed for Guwahati, the one city that
   dominates Brahmaputra sewage. The next useful source would be the
   Guwahati Jal Board / JICA sewerage DPRs (which sized the 85.5 MLD
   Bharalu STP and the 65/62/60 MLD beel STPs) — if they publish
   catchment or interceptor flows, several rows here become measured.
2. **No named drain for any town except Guwahati and Dibrugarh.**
   Major towns with NO named drain in any source found: **Jorhat**
   (nearest town to the Nimatighat stretch, 15 km away), **Tezpur**
   (30.46 MLD via the Mora Bharali, no drain named), **Dhubri**,
   **Goalpara**, **Nagaon**, **Sualkuchi** (1.50 MLD, no drain named),
   **North Guwahati** (Rajaduar/Madhyam Khanda in the Kacharighat
   catchment, 1.48 MLD combined with Fancy Bazar/Panbazar/Kachari).
   The Brahmaputra Action Plan's own position is that sewage from
   these catchments is "minimal" except Tezpur — but 30.46 MLD at
   Tezpur is not minimal, and it has no drain-level data at all.
3. **Sorusola outflow path unpublished.** The beel and its two feeder
   drains are rowed, but where Sorusola water goes (presumably the
   Bharalu system) is not stated in any source retrieved.
4. **Bharalu action plan not fully retrieved.** The PCBA Bharalu
   Priority-I action plan (the one the Brahmaputra plan says CPCB
   already approved) could not be fetched in full; its drain inventory
   — if it has one beyond the DPR's seven — is unchecked. A later
   worker with PCBA access should re-check it and the Guwahati
   Sewerage Project Zone 1 DPR (2013) Appendices A/B (test reports
   at specific drain locations).
5. **Single-month BODs.** All 12 MPR feeder-drain BODs are one month
   (April 2021) of PCBA analysis. No seasonal series is published in
   the MPRs retrieved; later MPRs (e.g. Nov 2025, in raw/ from a
   sibling worker) may carry newer months and should be checked
   before the map's "as of" is advanced.
6. **DTP Drain water quality.** The 2016 study sampled six sites but
   no usable BOD/flow table was retrieved; the ADB IEE may carry
   design flows for the outfall — unchecked.

## Files

- `drains.csv` / `drains.geojson` — 27 rows, generated by
  `work/build_drains_brahmaputra.py` from the single `D` list in
  that script (counts always match; CSV header copied exactly from
  `data/krishna/drains.csv`).
- `work/build_drains_brahmaputra.py` — build script.
- `drains_NOTES.md` — this file.
- `raw/assam_mpr_apr_may2021.pdf` (+ `.txt`) — core per-drain source.
- `raw/assam_mpr_sep2020.pdf` (+ `.txt`) — corroborating drain lists.
- `raw/assam_mpr_jul2020.pdf` (+ `.txt`) — 75 MLD figure; STP plans.
- `raw/borsola_actionplan.pdf` (+ `.txt`) — Borsola coords + sewage.
- `raw/bharalu_dpr_2013_extract.txt` — DPR §2.3.1 / Table 2-6 extracts.
- `raw/iit_guwahati_brahmaputra_abstract.txt` — IIT study abstract record.
- `raw/assam_mpr_feb2020.pdf` — downloaded, consulted (Feb 2020 MPR).
- Other files in `raw/` (Nov 2025 / Sep 2023 MPRs, CPCB 2021
  inventory, Dibrugarh DCHB, OSM relation, Brahmaputra action plan)
  belong to sibling workers; not touched.
