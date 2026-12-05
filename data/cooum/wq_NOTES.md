# Cooum water quality — notes

## What this file is

`water_quality.csv` / `water_quality.geojson` hold 7 NWMP stations on the
Cooum (CPCB codes 10040–10046), ordered downstream from Poonamalle to Napier
Bridge. Schema is the exact Ghaggar header. Every row has `source` + `as_of`
(2024).

| Code | Station (CPCB name) | NWMP | BOD annual mean 2024 (mg/l) | DO min 2024 (mg/l) | FC median 2024 (MPN/100 ml) |
|---|---|---|---|---|---|
| COO-01 | Cooum at Poonamalle | 10043 | 14.5 | 0.3 | 1,038 |
| COO-02 | Cooum at Anna Nagar | 10040 | 19.1 | 0.3 | 1,173 |
| COO-03 | Cooum at Arumbakkam | 10041 | 19.8 | 0.3 | 1,021 |
| COO-04 | Cooum at Amanjikarai | 10042 | 16.7 | 1.3 | 1,124 |
| COO-05 | Cooum at College Road | 10044 | 22.3 | 0.3 | 1,251 |
| COO-06 | Cooum near Central Jail | 10045 | 26.8 | 0.3 | 1,270 |
| COO-07 | Cooum at Napier Bridge | 10046 | 21.8 | 0.3 | 1,516 |

Bathing criteria for reference (CPCB Primary Water Quality Criteria for
outdoor bathing): BOD ≤ 3 mg/l, DO ≥ 5 mg/l, FC ≤ 500 MPN/100 ml
(desirable; 2,500 maximum permissible), pH 6.5–8.5. Every station fails BOD and FC on
2024 annual figures; every station's DO minimum is at or near zero except
Amanjikarai (1.3). pH at all stations (ranges 6.59–7.38) sits inside 6.5–8.5.

## The BOD 345 verdict — VERIFIED, with qualifications

**BOD 345 mg/l is the CPCB PRS 2022 stretch maximum for the Cooum
(2019 + 2021 data), stretch Avadi to Sathya Nagar, Priority I — and it was
the highest BOD among all 603 rivers assessed in 2022.** It traces to:

- CPCB, *Polluted River Stretches for Restoration of Water Quality – 2022*
  (Nov 2022): stretch table, "5. COOUM — AVADI TO SATHYA NAGAR — 345.0 — I",
  and Annexure I (state-wise & location-wise maximum BOD observed during
  2019 & 2021), station row 607: NWMP 10042, RIVER COOUM AT AMANJIKARAI,
  345.0 mg/l. The assessment uses 2019 & 2021 data, excluding 2020
  (pandemic year).
- Corroborated by the Lok Sabha Starred Q.15 reply table, 22.07.2024
  (Cooum "Avadi to Sathya Nagar 345.0 I") and by the per-station maxima
  in the same Annexure I (Arumbakkam 320.0, Anna Nagar 192.0).

Qualifications — all three matter for any script:

1. **It is a maximum single-station reading, not an annual mean and not a
   current reading.** The same CPCB programme's next maxima are 180 mg/l
   (Arumbakkam, 2022–23) and 54 mg/l (Central Jail, 2024). The river is
   still Priority I, but 345 is 2019–21 vintage.
2. **The worst station moves between vintages** — Amanjikarai (345) →
   Arumbakkam (180) → Central Jail (54). The three maxima are three
   snapshots of the worst single reading, at different places; they are
   not a trend line.
3. **Script only as a dated headline**: "CPCB 2022 max, 115× the 3 mg/l
   bathing standard" / "India's worst river stretch in 2022". Never as
   today's level. The multiples are exact: 345/3 = 115×, 180/3 = 60×,
   54/3 = 18×.

## Per-station BOD maxima by vintage (MAXIMA, not means)

| Station | 2019+2021 (PRS 2022 Ann. I) | 2022–23 (PRS 2025 Ann. II) | 2024 (PRS 2025 Ann. XIV) | 2024 annual mean (NWMP) |
|---|---|---|---|---|
| Poonamalle (10043) | 84.0 | 45 | 24 | 14.5 |
| Anna Nagar (10040) | 192.0 | 121 | 33 | 19.1 |
| Arumbakkam (10041) | 320.0 | 180 | 39 | 19.8 |
| Amanjikarai (10042) | 345.0 | 156 | 26 | 16.7 |
| College Road (10044) | 112.0 | 74 | 42 | 22.3 |
| Central Jail (10045) | 128.0 | 110 | 54 | 26.8 |
| Napier Bridge (10046) | 180.0 | 91 | 38 | 21.8 |

Cross-check that closes the loop: the NWMP 2024 BOD maximum published per
station in the CPCB NWMP 2024 physicochemical table equals the PRS 2025
Annexure XIV maximum for all 7 stations (24/33/39/26/42/54/38). The two
CPCB documents agree exactly; the verify script asserts this per station.

Note the mean-vs-max gap at the worst station: Central Jail's 2024 annual
mean is 26.8 mg/l (8.9× the bathing criterion) while its 2024 maximum is
54 mg/l (18×). Quoting 54 as "the BOD" would overstate the year's typical
level by 2×; quoting 26.8 as "the maximum" would understate the worst
reading by 2×. The numeric columns hold the means; the maxima live in the
`source` text and in the table above.

## Comparability statement — snapshots, not a series

**The years do NOT form a comparable series.** There is no multi-year
annual-mean series for any Cooum station in any source retrieved:

- Annual means (BOD), annual minima (DO), medians (FC) exist for **2024
  only** (CPCB NWMP 2024). That is why only `bod_2024`, `do_2024` and
  `fc_2024` are filled, and `bod_earliest` = `bod_latest` = the 2024 mean
  with no change percentage and no trend (the Ghaggar snapshot pattern).
- For 2019+2021 and 2022–23 the only published per-station figures are
  PRS **maxima** — a different statistic from a mean, from a different
  (multi-year) window. They are recorded in `source` and above, never in
  the per-year columns, because putting a maximum in a mean column would
  fabricate a series.
- The TN MPR monthly ranges (Jun 2026: 7–69; Jul 2026: 16.2–51; Aug 2026:
  9–30, each across the same 7 stations) are ranges, not station-split
  values, and are recorded in each row's `source`, not rowed.

## Worst stretch — both CPCB editions

- **PRS 2022:** Avadi to Sathya Nagar, 31.70 km, **Priority I**,
  max BOD 345.0 mg/l.
- **PRS 2025:** Poonamalle to near Central Jail, **Priority I**,
  max BOD 180 mg/l (Arumbakkam station).
- Class unchanged (I in both editions); the stretch was redefined —
  start moved upstream to Poonamallee, end to Central Jail — and the
  maximum fell 345 → 180.
- Note: the TN MPR July 2026 still carries the PRS 2022 stretch
  definition ("Cooum — Avadi to Sathya Nagar (31.70 Kms) — I") in its
  PRS list; the MPR's stretch list lags the PRS 2025 redefinition.

## Worst FC / DO — with attribution

Primary (CPCB NWMP 2024, bacteriological + physicochemical tables):

- **Worst FC median 2024: Napier Bridge, 1,516 MPN/100 ml** (3.0× the
  500 bathing criterion; n=12, range 330–3,430). Highest FC maximum is
  also Napier Bridge (3,430). Every station's FC median exceeds 500:
  1,021–1,516 (2.0–3.0×).
- **Worst DO 2024: Central Jail — minimum 0.3 mg/l and maximum 0.3 mg/l.**
  Every 2024 sample at that station sat at the 0.3 floor: effectively
  anoxic all year. All other stations except Amanjikarai also bottom out
  at 0.3; Amanjikarai's minimum is 1.3, the least-bad on the river.
  Even the best DO maximum on the river (Anna Nagar 3.8) never reaches
  the 5 mg/l bathing criterion.
- TC medians (context, not rowed as a headline): 6,570–12,723 MPN/100 ml.

Secondary (Neer Vazhvu, open-source compilation of CPCB NWMP data —
attribution only, never as primary figures):

- Central Jail 2024 profile: DO 0.3, BOD 35, FC 1,139. Poonamalle 2024:
  DO 1.4, BOD 16, FC 1,040. **Finding: these are (min + max) / 2
  midpoints, not CPCB means/medians.** Verified against the primary
  tables: Central Jail BOD (15+54)/2 = 34.5 ≈ 35; FC (390+1,887)/2 =
  1,138.5 ≈ 1,139; Poonamalle BOD (8+24)/2 = 16; FC (200+1,880)/2 =
  1,040; DO (0.3+2.5)/2 = 1.4. The dataset rows the primary values
  (BOD mean 26.8 / FC median 1,270 at Central Jail) instead. Neer
  Vazhvu's 2021 midpoint BODs (Amanjikarai 177, Arumbakkam 166, Anna
  Nagar 100) are likewise midpoints; only the CPCB-published 2021
  maxima (345 / 320 / 192) are recorded here.
- The Neer Vazhvu pages are JavaScript-rendered; the figures above were
  read from the search index of the pages (crawled 28–29 Nov 2026), not
  from a direct page read. See `work/wq/raw/neer_vazhvu_cooum_notes.md`.

## Caveats and data-quality flags

1. **Central Jail has no published coordinates.** CPCB NWMP 2024 prints
   latitude/longitude **0, 0** for station 10045 in both the
   physicochemical and bacteriological tables (bbox-verified: no
   coordinate words exist in the phys row). The row's coordinates are a
   geocoded place point: the Cooum at the Central Jail longitude
   (13.07011, 80.27708 — Swami Sivananda Salai, Park Town, nearest the
   old Central Jail site at 13.0817, 80.27697), between the bracketing
   NWMP stations College Road (13.070824, 80.249921) and Napier Bridge
   (13.069423, 80.284355). `coord_source` is "geocoded" and the method
   is stated in the row's `source`. Treat this point as approximate —
   it marks the reach, not a surveyed sampling point.
2. **Amanjikarai DO maximum 26.0 mg/l is as published and implausible.**
   CPCB NWMP 2024 prints DO range 1.3–26.0 mg/l for station 10042
   (bbox-verified: the "26" is really in the PDF, and it coincides with
   the station's BOD maximum, 26 — suggesting a column slip or
   data-entry error). Dissolved oxygen of 26 mg/l is far above
   saturation (~8 mg/l). Only the annual minimum (1.3 mg/l) is rowed,
   and the suspect maximum is flagged in the row's `source`. Do not
   quote "DO 26" as a real reading.
3. **CPCB spelling.** The Board prints "COLLAGE ROAD" (stations 10044)
   in PRS 2022 Annexure I, PRS 2025 Annexures II/XIV and the NWMP 2024
   tables. The station is College Road, Chennai; the file uses the
   correct spelling and notes the CPCB misspelling here. Likewise
   "POONAMALLE" is CPCB's spelling of Poonamallee, and "AMANJIKARAI"
   is also written Aminjikarai elsewhere.
4. **FS and E.coli are not published** for any Cooum station in NWMP
   2024 — the FS and E.coli columns are blank in the bacteriological
   PDF, so `fs_2024`/`fs_2025` are blank (not zero).
5. **pH has no annual mean** in NWMP 2024 (range only), so all `ph_*`
   columns are blank; ranges are in each row's `source`.
6. **Napier Bridge conductivity (900–15,820 umho/cm) and TDS
   (680–13,286 mg/l)** reflect tidal mixing at the mouth, not sewage
   alone; the same tidal signal appears in Neer Vazhvu's 2021 note
   (midpoint conductivity 20,718, max 40,600).
7. **Station-code mapping is not sequential.** CPCB codes run
   10040 = Anna Nagar, 10041 = Arumbakkam, 10042 = Amanjikarai,
   10043 = Poonamalle, 10044 = College Road, 10045 = Central Jail,
   10046 = Napier Bridge. Do not assume code order = river order.
   (This was confirmed in PRS 2025 Annexure XIV, which prints codes
   beside names.)

## Context only — NOT rowed

- **TNPCB study reported Jan 2023** (IANS via WebIndia123): DO not found
  at 41 locations across Cooum, Adyar and Buckingham Canal; "faecal
  matter 70–300 mg/l in every sample" (units as reported are suspect —
  faecal matter is not measured in mg/l, and no MPN figure was given);
  BOD "much above 56" near Nesapakkam and Perungudi STPs. Secondary
  press reporting; no station-split table retrievable. Context only.
- **TN MPR July 2026 §X:** 325 outfalls into the Cooum (count only —
  no names or flows). §IV: 6 Cooum STPs, 226.2 MLD capacity, 181.35 MLD
  utilised. These belong to the drains/STP files, not this one.
- **Groundwater in the Cooum catchment** (TN MPR July 2026 §XI): TDS
  601–944 mg/l — above the 500 mg/l BIS acceptable limit, within the
  2,000 mg/l permissible limit; "moderate in condition".

## What was NOT found (gaps)

- No annual-mean series for any year other than 2024 (no NWMP 2022 or
  2023 station tables were pulled; the PRS reports publish maxima only).
- No FC maxima anywhere in the CPCB PRS reports (BOD only); FC comes
  from the NWMP 2024 bacteriological table (medians) and the Neer
  Vazhvu secondary compilation (midpoints).
- No published coordinates for Central Jail (see flag 1); no FS or
  E.coli values for any station (see flag 4).
- No per-station split of the TN MPR monthly BOD ranges — the MPR
  publishes only the 7-station range.
- No NWMP 2021 station table was pulled, so Neer Vazhvu's 2021
  midpoints (177 / 166 / 100) could not be checked against primary
  minima; only the CPCB maxima were verifiable and they match.

## Sources

1. CPCB, *Water Quality Data of River for PhysicoChemical Parameters
   Monitored under NWMP-2024* (physicochemical PDF), p.82 — Cooum
   stations 10040–10046: coordinates, temp/DO/pH/BOD/COD/conductivity/
   turbidity/TDS. Bbox-verified 29 Nov 2026
   (`work/wq/verify_nwmp2024_cooum_bbox.py`, `.log`).
2. CPCB, *Water Quality Data of River for Parameters Bectological
   Monitored under NWMP-2024* (bacteriological PDF), pp.58–59 — FC/TC
   per station; FS/E.coli blank.
3. CPCB, *Polluted River Stretches for Restoration of Water Quality –
   2022* (Nov 2022) — stretch table (Cooum 345.0, Priority I) and
   Annexure I (per-station maxima, 2019+2021 data).
4. CPCB, *Polluted River Stretches for Restoration of Water Quality –
   2025* (Sep 2025) — Table 3.27 (Cooum, Poonamalle to near Central
   Jail, Priority I), Annexure II (per-station maxima, 2022–23),
   Annexure IV (Priority I list, Cooum 180), Annexure XIV (per-station
   maxima, 2024).
5. Tamil Nadu Monthly Progress Report, NGT OA 673/2018, July 2026
   (nmcg.nic.in) — §IV (STP list, context), §X (325 outfalls), §XI
   (Cooum 7 locations, BOD 16.2–51 mg/l). June 2026 gist (7–69) and
   August 2026 gist (9–30) cross-checked via the MPR gists.
6. Neer Vazhvu (neervazhvu.org), Chennai Rivers / Cooum station
   profiles — secondary compilation of CPCB NWMP data; figures read
   from the search index (JS-rendered pages); midpoint method verified
   against sources 1–2 (see above).
7. Verification pass: `data/second_wave_verification/cooum_adyar.md`
   (28–29 Nov 2026) — lead source list; every figure in this file was
   re-verified against the primary PDFs above, not copied from it.

## Verification

`work/wq/verify_cooum.py` — 695 checks, all passing: header identical to
Ghaggar; 7 rows; PRS maxima re-parsed from the raw excerpts (not from the
build script); NWMP 2024 BOD means / DO minima / lat-lon re-parsed from
the bbox word log; FC/TC medians re-parsed from the bacteriological
excerpt; NWMP BOD max == PRS 2025 Annexure XIV max per station; only
2024 per-year columns filled; CSV/GeoJSON parity per field; worst-station
assertions (BOD mean Central Jail 26.8; FC median Napier Bridge 1,516;
maxima 345 / 180 / 54).
