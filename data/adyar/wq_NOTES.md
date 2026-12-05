# Adyar water quality — notes

## What this file is

`water_quality.csv` / `water_quality.geojson` hold 5 NWMP stations on the
Adyar (CPCB codes 10034–10036, 10038–10039), ordered downstream from
Ekkattuthangal to Boat Club. Schema is the exact Cooum/Ghaggar header. Every
row has `source` + `as_of` (2024). All 5 stations have CPCB-published
coordinates — none prints 0, 0, so no station is geocoded (contrast Cooum's
Central Jail).

| Code | Station (CPCB name) | NWMP | BOD annual mean 2024 (mg/l) | DO min 2024 (mg/l) | FC median 2024 (MPN/100 ml) |
|---|---|---|---|---|---|
| ADY-01 | Adyar at Ekkattuthangal | 10034 | 9.5 | 0.3 | 335 |
| ADY-02 | Adyar at Jaferkhanpet | 10035 | 15.2 | 0.3 | 481 |
| ADY-03 | Adyar at Maraimalai Bridge | 10036 | 17.4 | 0.3 | 705 |
| ADY-04 | Adyar at Kotturpuram Bridge | 10038 | 16.2 | 1.2 | 690 |
| ADY-05 | Adyar near Boat Club | 10039 | 17.8 | 0.3 | 744 |

Bathing criteria for reference (CPCB Primary Water Quality Criteria for
outdoor bathing): BOD ≤ 3 mg/l, DO ≥ 5 mg/l, FC ≤ 500 MPN/100 ml
(desirable; 2,500 maximum permissible), pH 6.5–8.5. Every station fails BOD
on 2024 annual figures (3.2–5.9× the criterion); 3 of 5 fail FC on the median
(Ekkattuthangal 335 and Jaferkhanpet 481 sit below the 500 desirable limit);
every station's DO minimum is at or near zero except Kotturpuram Bridge
(1.2). pH at all stations sits inside 6.5–8.5 except Ekkattuthangal, whose
minimum (6.49) is marginally below the lower bound.

## The BOD 62 verdict — VERIFIED, with qualifications

**BOD 62 mg/l is the CPCB PRS 2025 stretch maximum for the Adyar (2022–23
data), recorded at Kotturpuram Bridge station — and the headline maximum ROSE
between editions, 40 → 62, the only one of the two Chennai rivers to get
worse on that number.** It traces to:

- CPCB, *Polluted River Stretches for Restoration of Water Quality – 2025*
  (Oct 2025): Table 3.27 (Adyar, Ekkattuthangal to near Boat Club,
  Priority I), Annexure II (station row: Kotturpuram Bridge 62), Annexure IV
  (Priority I list, Adyar 62).
- CPCB PRS 2022 (Nov 2022): Table 27 (Tamil Nadu) — Adyar, Tambaram to
  Nandanam, 40.0 mg/l, Priority I; corroborated by the Lok Sabha Starred Q.15
  reply table, 22.07.2024 (Adyar "Tambaram to Nandanam 40.0 I").

Qualifications — all three matter for any script:

1. **Both numbers are maxima, not means and not current readings.** The 2024
   per-station maxima are lower (20/46/52/50/44; worst 52 at Maraimalai
   Bridge), and the 2024 annual means are lower still (9.5–17.8).
2. **The 2022 stretch maximum (40.0) was recorded at Nandambakkam (NWMP
   10033), a station that is NOT among the current 5.** The current stations'
   2019+2021 maxima were 23.0–30.0 (worst 30.0 at Boat Club). The 40 → 62
   comparison is stretch-maximum to stretch-maximum, not same-station to
   same-station.
3. **Script only as a dated headline**: "CPCB 2025 max, ~21× the 3 mg/l
   bathing standard" / "Adyar's worst reading rose from 40 (2022) to 62
   (2025)". Never as today's level. The multiples are 62/3 ≈ 21×, 40/3 ≈ 13×.

## Per-station BOD maxima by vintage (MAXIMA, not means)

| Station | 2019+2021 (PRS 2022 Ann. I) | 2022–23 (PRS 2025 Ann. II) | 2024 (PRS 2025 Ann. XIV) | 2024 annual mean (NWMP) |
|---|---|---|---|---|
| Ekkattuthangal (10034) | 28.0 | 37 | 20 | 9.5 |
| Jaferkhanpet (10035) | 23.0 | 36 | 46 | 15.2 |
| Maraimalai Bridge (10036) | 24.0 | 32 | 52 | 17.4 |
| Kotturpuram Bridge (10038) | 27.0 | 62 | 50 | 16.2 |
| Boat Club (10039) | 30.0 | 38 | 44 | 17.8 |
| Nandambakkam (10033) — NOT a current station | 40.0 | — | — | — |
| Before Golf Course (10037) — NOT a current station | 25.0 | — | — | — |

Cross-check that closes the loop: the NWMP 2024 BOD maximum published per
station in the CPCB NWMP 2024 physicochemical table equals the PRS 2025
Annexure XIV maximum for all 5 stations (20/46/52/50/44). The two CPCB
documents agree exactly; the verify script asserts this per station.

Note the mean-vs-max gap at the worst station: Boat Club's 2024 annual mean
is 17.8 mg/l (5.9× the bathing criterion) while its 2024 maximum is 44 mg/l
(14.7×). Quoting 44 as "the BOD" would overstate the year's typical level by
~2.5×; quoting 17.8 as "the maximum" would understate the worst reading by
~2.5×. The numeric columns hold the means; the maxima live in the `source`
text and in the table above.

## Comparability statement — snapshots, not a series

**The years do NOT form a comparable series.** There is no multi-year
annual-mean series for any Adyar station in any source retrieved:

- Annual means (BOD), annual minima (DO), medians (FC) exist for **2024
  only** (CPCB NWMP 2024). That is why only `bod_2024`, `do_2024` and
  `fc_2024` are filled, and `bod_earliest` = `bod_latest` = the 2024 mean
  with no change percentage and no trend (the Cooum/Ghaggar snapshot pattern).
- For 2019+2021 and 2022–23 the only published per-station figures are PRS
  **maxima** — a different statistic from a mean, from a different
  (multi-year) window. They are recorded in `source` and above, never in the
  per-year columns, because putting a maximum in a mean column would
  fabricate a series.
- The TN MPR monthly ranges (Jun 2026: 5–13; Jul 2026: 9–15.6; Aug 2026:
  6–10, each across the same 5 stations) are ranges, not station-split
  values, and are recorded in each row's `source`, not rowed.
- **The 2023 series was NOT pulled** (see "What was NOT found"). The CPCB
  reply in NGT OA 250/2024 (SZ) carries the 2023 Adyar data as Annexure-1,
  and the OA 46/2025 CPCB reply carries the same table as Annexure-2 — but
  neither table's values could be retrieved in this pass, so no `bod_2023` /
  `do_2023` / `fc_2023` column is filled. Do NOT fill them from the PRS
  2022–23 maxima: maxima are not means.

## Worst stretch — both CPCB editions

- **PRS 2022:** Tambaram to Nandanam, 30.10 km, **Priority I**,
  max BOD 40.0 mg/l (recorded at Nandambakkam, NWMP 10033).
- **PRS 2025:** Ekkattuthangal to near Boat Club, **Priority I**,
  max BOD 62 mg/l (Kotturpuram Bridge station).
- Class unchanged (I in both editions); the stretch was redefined — now the
  urban reach only, Ekkattuthangal → Boat Club — and the maximum ROSE 40 → 62.

## Worst FC / DO — with attribution

Primary (CPCB NWMP 2024, bacteriological + physicochemical tables):

- **Worst FC median 2024: Boat Club, 744 MPN/100 ml** (1.5× the 500 bathing
  criterion; n=11, range 106–1,020). Highest FC maximum is Jaferkhanpet
  (1,116). Ekkattuthangal (335) and Jaferkhanpet (481) are below 500 on the
  median; Maraimalai Bridge (705) and Kotturpuram Bridge (690) exceed it.
  All FC medians are far below the 2,500 maximum permissible limit.
- **Worst DO 2024: 0.3 mg/l minimum at four of five stations**
  (Ekkattuthangal, Jaferkhanpet, Maraimalai Bridge, Boat Club). Kotturpuram
  Bridge is the least-bad on the minimum (1.2). Unlike the Cooum, two Adyar
  stations' DO maxima DO reach the 5 mg/l criterion (Ekkattuthangal 5.5,
  Maraimalai Bridge 5.8); the other three top out at 3.6–4.8.
- TC medians (context, not rowed as a headline): 5,838–7,000 MPN/100 ml.

Secondary (Neer Vazhvu, open-source compilation of CPCB NWMP data —
attribution only, never as primary figures):

- Ekkattuthangal 2024 profile: DO 2.9, BOD 12, FC 439. Jaferkhanpet 2024:
  DO 2.6, BOD 26, FC 595. **Finding: these are (min + max) / 2 midpoints,
  not CPCB means/medians.** Verified against the primary tables:
  Ekkattuthangal BOD (4.2+20)/2 = 12.1 ≈ 12; FC (72+805)/2 = 438.5 ≈ 439;
  DO (0.3+5.5)/2 = 2.9. Jaferkhanpet BOD (5+46)/2 = 25.5 ≈ 26;
  FC (73+1116)/2 = 594.5 ≈ 595; DO (0.3+4.8)/2 = 2.55 ≈ 2.6. The dataset
  rows the primary values (BOD mean 9.5 / FC median 335 at Ekkattuthangal;
  15.2 / 481 at Jaferkhanpet) instead. The same midpoint method was proved
  at all 7 Cooum stations.
- Neer Vazhvu also reports 2023 midpoint conductivity spikes at Kotturpuram
  (10,489 umho/cm; "CPCB max: 20,600") and Boat Club (8,418; max 16,410).
  Those maxima are 2023 vintage; the NWMP 2024 maxima rowed here are 9,840
  and 5,660. Do not mix vintages.
- The Neer Vazhvu pages are JavaScript-rendered; the figures above were
  read from the search index of the pages (crawled 28–29 Nov 2026), not from
  a direct page read. See `work/wq/raw/neer_vazhvu_adyar_notes.md`.

## Dated event — the June 2024 fish kill (OA 250/2024)

- **16 June 2024:** a resident noticed dying fish near the Adyar Eco-Park;
  on The Hindu's visit (18.06.2024) dead tilapia had washed up by the
  eco-park compound wall. Sewage outfalls were spotted at several places near
  Kotturpuram; a feeder channel through the Kotturpuram urban forest on River
  View Road was filled with sewage; a constant stream of sewage entered from a
  channel at the southern end of Lock Street. The article suggested an
  obstruction at the river mouth or sewage overload as the likely cause, via
  falling oxygen.
- **15 July 2024:** NGT Principal Bench took suo motu cognizance (OA 821/2024
  (PB)), impleading TNPCB, CPCB, CMWSSB, MoEFCC, CRRT and the District
  Magistrate, Chennai; transferred to the Southern Zone Bench as
  **OA 250/2024 (SZ)**.
- **05 March 2025:** CPCB reply filed, carrying Annexure-1 — "Water quality
  data of Adyar River for the year 2023". **That annexure is the primary
  2023 series and it was NOT pulled in this build** (fetch failed; see gaps).
- The fish kill is recorded here as a dated event only. No water-quality
  numbers from the event are rowed: the only numbers attached to it in any
  source found are the untraceable exam-site figures (see below).

## Live docket — OA 46/2025 (SZ)

- Suo motu on DT Next, **06.01.2025**: "Adyar has 10X fecal coliform than
  normal and nil dissolved O2". NGT (PB) OA 12/2025, order 21.01.2025;
  transferred to SZ as OA 46/2025.
- CPCB reply filed **11.06.2025** quotes the news item / TNPCB October report:
  FC 1,026 MPN/100 ml (against a 100 MPN/100 ml standard — hence "10X"), up
  from 241 MPN/100 ml in June; TC 7,500 MPN/100 ml (up from 1,011 in June);
  DO zero; BOD 30 mg/l; COD 136 mg/l.
- These are single monthly TNPCB readings at an unspecified Adyar location
  (near the Eco-Park), as reported in press and quoted in a filing — NOT
  annual station means/medians. Context only; NOT rowed. The same reply's
  Annexure-2 is the 2023 Adyar NWMP table (alternate copy of OA 250/2024
  Annexure-1).

## Why the exam-site numbers are EXCLUDED

An exam-preparation article (Usthadian Academy) claims, for the June 2024
fish kill at Adyar Eco-Park: FC 1,026 MPN/100 ml, BOD 133 mg/l, COD 136,
total nitrogen 57.74 mg/l. No source document is cited. Cross-check against
the CPCB reply in OA 46/2025 (above):

- FC 1,026 and COD 136 **do** match the TNPCB October report as quoted by
  CPCB — but as single monthly readings, not as annual station values, and
  from October, not from the June fish kill.
- The same CPCB filing quotes BOD as **30 mg/l, not 133 mg/l**. The article's
  BOD 133 and total nitrogen 57.74 have no traceable source anywhere found,
  and the article mixes a June event with an October report without saying so.

Verdict: FC 1,026 / COD 136 are real only as *quoted single monthly readings*
(via the CPCB filing, with that attribution and caveat, in the OA 46/2025
section above); BOD 133 and TN 57.74 are UNTRACEABLE and are excluded from
the dataset entirely. Do not use the four numbers as a set.

## Caveats and data-quality flags

1. **Two stations dropped from the network.** NWMP 10033 (Adyar at
   Nandambakkam) and 10037 (Adyar Before Golf Course) appear in PRS 2022
   Annexure I (maxima 40.0 and 25.0) but have NO row in NWMP 2024 and are
   not among the 5 current stations (Neer Vazhvu confirms the current set is
   "10034–10039, skipping 10037"). The PRS 2022 stretch maximum (40.0) was
   recorded at Nandambakkam — it belongs to a station the network no longer
   reports. Any "40 → 62" comparison must carry that caveat.
2. **Ekkattuthangal pH minimum 6.49** is marginally below the 6.5
   bathing-criterion lower bound — the only pH excursion on the river. It is
   flagged in that row's `source`; no annual pH mean is published for any
   station, so all `ph_*` columns are blank.
3. **FS and E.coli are not published** for any Adyar station in NWMP 2024 —
   the FS and E.coli columns are blank in the bacteriological PDF, so
   `fs_2024`/`fs_2025` are blank (not zero).
4. **Kotturpuram Bridge conductivity (525–9,840 umho/cm) and Boat Club
   (566–5,660 umho/cm), and TDS up to 6,884 / 3,712 mg/l**, reflect tidal
   mixing near the mouth, not sewage alone. The 2023 conductivity maxima
   (20,600 / 16,410, per Neer Vazhvu) are higher still — a different vintage.
5. **CPCB spelling.** The Board prints "EKKATTUTHANGAL", "JAFERKHANPET",
   "MARAIMALAI BRIDGE", "KOTTURPURAM BRIDGE", "NEAR BOAT CLUB". The file
   uses these names as printed.
6. **Station-code mapping is not sequential.** CPCB codes run 10034 =
   Ekkattuthangal, 10035 = Jaferkhanpet, 10036 = Maraimalai Bridge,
   10038 = Kotturpuram Bridge, 10039 = Boat Club, with 10037 skipped and
   10033 retired. Do not assume code order = river order (here it happens to
   match downstream order, but that is coincidence, not a rule).

## Context only — NOT rowed

- **TNPCB study reported Jan 2023** (IANS via WebIndia123): DO not found at
  41 locations across Cooum, Adyar and Buckingham Canal; "faecal matter
  70–300 mg/l in every sample" (units as reported are suspect — faecal matter
  is not measured in mg/l, and no MPN figure was given); BOD "much above 56"
  near Nesapakkam and Perungudi STPs. Secondary press reporting; no
  station-split table retrievable. Context only.
- **TN MPR July 2026 §X:** 369 outfalls into the Adyar (count only — no names
  or flows). §IV: 6 Adyar STPs, 158.6 MLD capacity, 152.48 MLD utilised.
  These belong to the drains/STP files, not this one.
- **CRRT Adyar feasibility survey** (status report filed 16 Apr 2026):
  76 identified wet outfalls; BOD 30–140 mg/l and DO 0 mg/l in the survey
  (project-survey ranges, not NWMP station values — do not row). Adyar PPP
  scope: interception/diversion of 605 wet outfalls, 89 km trunk sewer,
  14 STPs of 110 MLD; concessionaire P&C Adyar Water Projects Pvt Ltd.
  Adyar restoration admin sanction ₹744.60 cr.
- **NGT OA 41/2020 (SZ)** Joint Committee material names Adyar feeder drains
  — Manapakkam Channel (20 outfalls identified by WAPCOS; 16 wet, 4 dry),
  Manickam Odai, Karima Nagar odai, Nattu Kalvoi — but gives no per-drain
  flows. Belongs to the drains file.

## What was NOT found (gaps)

- **The 2023 annual-mean/median series — the biggest gap.** The CPCB reply
  in NGT OA 250/2024 (SZ), filed 05.03.2025, carries Annexure-1 ("Water
  quality data of Adyar River for the year 2023", p. 8). A direct fetch of
  the reply PDF from greentribunal.gov.in failed in this pass
  (`OA 250 of 2024 Reply by R2.pdf`), and the search index carries the
  reply's text and index but not the Annexure-1 table values. The OA 46/2025
  CPCB reply (11.06.2025) carries the same 2023 table as its Annexure-2
  (p. 11) — try that copy first. Until one of them is pulled, the dataset is
  a 2024-only snapshot, exactly like Cooum. A CPCB NWMP 2023 PDF in the same
  series as the 2024 tables would be an alternate route; no such PDF was
  located in this pass (only a 2020 NWMP compendium and NGT annexures for
  other basins turned up).
- No annual-mean series for any year other than 2024 (no NWMP 2022 station
  table was pulled; the PRS reports publish maxima only).
- No FC maxima anywhere in the CPCB PRS reports (BOD only); FC comes from
  the NWMP 2024 bacteriological table (medians) and the Neer Vazhvu
  secondary compilation (midpoints).
- No published coordinates issue: all 5 stations have CPCB coordinates.
  (Contrast Cooum, where Central Jail printed 0, 0.)
- No per-station split of the TN MPR monthly BOD ranges — the MPR publishes
  only the 5-station range. The July 2026 range (9–15.6) was taken from the
  verification pass / MPR gists, not re-extracted from the July 2026 PDF in
  this pass.
- No FS or E.coli values for any station (see flag 3). No nitrate values in
  the NWMP 2024 tables pulled here (Neer Vazhvu's nitrate figures, 5.35 /
  3.85 mg/l, are not rowed).

## Sources

1. CPCB, *Water Quality Data of River for PhysicoChemical Parameters
   Monitored under NWMP-2024* (physicochemical PDF) — Adyar stations
   10034–10036, 10038–10039: coordinates, temp/DO/pH/BOD/COD/conductivity/
   turbidity/TDS. Extracted 29 Nov 2026
   (`work/wq/raw/nwmp2024_adyar_phys_excerpt.txt`).
2. CPCB, *Water Quality Data of River for Parameters Bectological
   Monitored under NWMP-2024* (bacteriological PDF) — FC/TC per station;
   FS/E.coli blank (`work/wq/raw/nwmp2024_adyar_bect_excerpt.txt`).
3. CPCB, *Polluted River Stretches for Restoration of Water Quality –
   2022* (Nov 2022) — Table 27 (Adyar 40.0, Priority I) and Annexure I
   (per-station maxima, 2019+2021 data)
   (`work/wq/raw/prs2022_adyar_excerpt.txt`).
4. CPCB, *Polluted River Stretches for Restoration of Water Quality –
   2025* (Oct 2025) — Table 3.27 (Adyar, Ekkattuthangal to near Boat Club,
   Priority I), Annexure II (per-station maxima, 2022–23), Annexure IV
   (Priority I list, Adyar 62), Annexure XIV (per-station maxima, 2024)
   (`work/wq/raw/prs2025_adyar_excerpt.txt`).
5. Tamil Nadu Monthly Progress Report, NGT OA 673/2018, July 2026
   (nmcg.nic.in) — §IV (STP list, context), §X (369 outfalls), §XI (Adyar 5
   locations BOD 9–15.6 mg/l). June 2026 gist (5–13) and August 2026 gist
   (6–10) cross-checked via the MPR gists. See
   `work/wq/raw/tn_mpr_jul2026_adyar_notes.md`.
6. Neer Vazhvu (neervazhvu.org), Chennai Rivers / Adyar station profiles —
   secondary compilation of CPCB NWMP data; figures read from the search
   index (JS-rendered pages); midpoint method verified against sources 1–2.
   See `work/wq/raw/neer_vazhvu_adyar_notes.md`.
7. NGT (SZ) OA 250/2024 — CPCB reply filed 05.03.2025 (fish kill, Annexure-1
   2023 data NOT pulled) and OA 46/2025 — CPCB reply filed 11.06.2025
   (TNPCB Oct report figures quoted). See `work/wq/raw/ngt_adyar_notes.md`.
8. The Hindu, 18.06.2024 — fish kill near Adyar Eco-Park (event reporting).
9. CRRT status report filed 16 Apr 2026 (Adyar PPP scope; 76 wet outfalls,
   BOD 30–140, DO 0) — via India Environment Portal.
10. Verification pass: `data/second_wave_verification/cooum_adyar.md`
    (28–29 Nov 2026) — lead source list; every figure in this file was
    re-verified against the primary PDFs above, not copied from it.

## Verification

`work/wq/verify_adyar.py` — 516 checks, all passing: header identical to
Cooum/Ghaggar; 5 rows; PRS maxima re-parsed from the raw excerpts (not from
the build script); NWMP 2024 BOD means / DO minima / lat-lon re-parsed from
the physicochemical excerpt; FC/TC medians re-parsed from the
bacteriological excerpt; NWMP BOD max == PRS 2025 Annexure XIV max per
station; only 2024 per-year columns filled; CSV/GeoJSON parity per field;
worst-station assertions (BOD mean Boat Club 17.8; FC median Boat Club 744;
maxima 30.0 / 62 / 52 for current stations, 40.0 stretch max from retired
station 10033).
