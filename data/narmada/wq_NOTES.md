# Narmada — water quality notes

River: Narmada, Amarkantak (Madhya Pradesh) → Gulf of Khambhat (Gujarat).
Dataset: **63 stations — 56 on the main stem (NAR-01…NAR-56) + 7 on tributaries
(NAR-57…NAR-63)**, in downstream order. Anchor year: **2024** (CPCB NWMP).
Station codes NAR-01… follow the river downstream; tributary rows come after
the main stem. Main-stem length along the OSM centreline (relation 5405552,
35 main_stream ways): **1,384.0 km** including the estuary reach.

Files: `water_quality.csv`, `water_quality.geojson` (63 point features, same
properties as the CSV), built by `work/build_wq_narmada.py` from
`work/nwmp2024_narmada_parsed.json` (CPCB NWMP 2024, parsed + verified) and
`work/guj_mpr_monthly.json` (GPCB monthly series, 168 rows).

## Headlines

- **Worst station by BOD, 2024 annual mean: NAR-62, Hiran river after mixing
  the Pariyat river near Ganiyari (Jabalpur) — 3.1 mg/l** (n=11, range
  1.3–12.0). It is a tributary station. **Worst on the main stem: 1.9 mg/l**,
  at three stations — NAR-06 Dindori downstream of Jogotikaria Ghat, NAR-33
  before village Nemawar, NAR-34 500 m downstream near Jain Mandir, Nemawar.
  No main-stem station exceeds 2 mg/l as a 2024 annual mean; the highest
  single 2024 BOD reading on the main stem is 2.9 mg/l (NAR-29, near
  Shahganj guest house, Hoshangabad).
- **Worst station by FC, 2024 median: NAR-55, Narmada at Bharuch, Zadeshwar —
  53 MPN/100 ml** (n=12, range 40–120). Next: NAR-31 Holipura 25, NAR-30
  Hoshangabad SPM nalla 22, NAR-25 Ramnagar (downstream of Tawa confluence)
  22. NAR-51 Navagam shows FC 110 but rests on a **single sample (n=1)** —
  flagged in the file, not ranked first.
- **Worst stretch: Narmada at Hanuwantia, Priority IV** (CPCB PRS 2025, max
  BOD 7.4 mg/l in 2022–23). On tributaries: **Hiran after mixing Pariyat,
  Priority III** (max BOD 14 mg/l in 2022–23 — the worst stretch in the
  dataset); Kunda at Khargone Priority IV (max 10); Gour at Jabalpur
  Priority V (max 3.5). The former Garudeshwar–Bharuch stretch (Priority V,
  max 5.0 in PRS 2018) was **delisted by 2022** and is absent from PRS 2025.
- **DO-nil stations: none.** No station has a DO annual minimum of 0/nil in
  NWMP 2024. Lowest DO annual minima (spot minima, see caveat below):
  NAR-09 Shastradhara, Mandla **0.4**; NAR-27 Sethanighat **1.2**; NAR-03
  Puskar Dam, Amarkantak **1.7**; NAR-11 Jamtara **2.6**; NAR-58 Kunda
  (tributary) **3.0**. The 0.4 at Shastradhara is a single spot minimum not
  corroborated by its BOD (mean 1.6) — do not read it as a dead reach.
- **BOD picture, 2024 main stem:** 29 of 56 stations at 1.0–1.4 mg/l, 16 at
  1.5–1.6, 6 at 1.7, 3 at 1.9. All 56 main-stem annual means are at or below
  1.9 mg/l — i.e. within the bathing-water BOD limit (3 mg/l) and mostly
  within the drinking-water-source limit (2 mg/l) on annual means alone.
  The pollution story of this river is in the **maxima and the tributaries**,
  not in the 2024 main-stem means.

## Series or snapshots? Snapshots — with one real series

- **Snapshots.** The file's years are two snapshots 10 years apart, not a
  comparable series: CPCB 2014 annual means (18 stations) and CPCB NWMP
  2024 annual means (all 63). Same programme family, but different station
  sets, different n, different reporting (2014 gives means; 2024 gives
  min/max/mean/std). `bod_change_pct` and `bod_trend` are therefore **blank
  for every row** — a 2014→2024 comparison is shown in the table below as a
  snapshot comparison only, never as a trend.
- **One genuine series.** The 3 Gujarat stations (NAR-52 Garudeshwar, NAR-55
  Zadeshwar, NAR-56 Zanor) have a comparable monthly series from the Gujarat
  MPR, Jun 2021–Jan 2026 (168 monthly rows). Their `bod_2021`–`bod_2025` and
  `fc_2021`–`fc_2025` cells are annual means/medians computed from those
  months. BOD is flat across 2021–2024 (Garudeshwar 0.80/0.82/0.75/0.74;
  Zadeshwar 1.11/0.90/0.88/0.93; Zanor 1.04/0.85/0.81/0.82) and the 2025
  means tick up (0.96/0.98/0.94) — but 2025 is **censored**: 7–9 of 12
  months are reported as <1/BDL and counted as 1.0, which inflates the
  mean. FC medians at Zadeshwar fall sharply in 2025 (53 in 2024 → 12 in
  2025; monthly values 3–33 vs 40–120 in 2024). Recorded as published;
  whether the river got cleaner or the lab/method changed is **not
  established** — do not explain it away.
- **PRS maxima are not yearly cells.** CPCB PRS 2025 maxima (2022–23) go in
  the per-row `source` text and in the notes, never in `bod_2022`/`bod_2023`
  — a maximum is not a mean. GPCB Annual Report 2022-23 FY averages go in
  source text only (financial year ≠ calendar year).

### 2014 → 2024 snapshot comparison (stations with both)

| Station | 2014 BOD mean | 2024 BOD mean |
|---|---|---|
| NAR-07 Mandla near road bridge | 4.1 (max 14.0) | 1.7 |
| NAR-08 Mandla near Shamshanghat | 3.8 (max 12.0) | 1.6 |
| NAR-57 Gour, Jabalpur (trib.) | 3.0 (max 9.0) | 1.6 |
| NAR-12 Tilwaraghat, Jabalpur | 2.5 | 1.4 |
| NAR-14 Panchwatighat, Jabalpur | 2.5 | 1.4 |
| NAR-13 Lalpur, Jabalpur | 2.3 | 1.3 |
| NAR-15 Sarswatighat, Jabalpur | 2.3 | 1.5 |
| NAR-17 Barmanghat, Narsinghpur | 2.0 | 1.5 |
| NAR-32 Nemawar | 1.6 | 1.7 |
| NAR-55 Bharuch, Zadeshwar | 1.6 | 1.0 |
| NAR-38 D/S Omkareshwar | 1.2 | 1.1 |
| NAR-43 Maheshwar | 1.2 | 1.1 |
| NAR-39 Mortakka bridge | 1.1 | 1.1 |
| NAR-42 Mandleshwar | 1.1 | 1.1 |
| NAR-48 Badwani | 1.1 | 1.1 |
| NAR-36 Punasa dam | 0.9 | 1.0 |
| NAR-63 Chota Tawa (trib.) | 0.6 | 1.2 |

The Mandla/Jabalpur reach looks much cleaner in 2024 than in 2014 — but the
2014 means rest on 2014 sampling (n unknown, maxima up to 14) and the 2024
means on NWMP 2024 sampling; treat this as "two snapshots differ", not as a
measured improvement. The older CPCB picture (see below) says the same
reach was declared polluted in 2021.

## The older picture — recorded, not conflated

CPCB's polluted-stretch work and the NGT record describe a worse river than
the 2024 annual means suggest, and both pictures are kept in this file:

- **NGT OA 71/2023** (Kirtikumar Sadashiv Bhatt vs Narmada Water Resources
  Dept, transferred from Gujarat HC WP 274/2017; order 31 Oct 2023, CZ
  Bhopal): the CPCB material before the Tribunal identified a **160-km
  Mandla–Bhedaghat stretch** and an **80-km Sethani Ghat–Nemawar stretch**
  as highly polluted, and the **entire Jabalpur-district stretch** as
  declared polluted (CPCB 2021). The 2024 NWMP annual means for those
  reaches are 1.3–1.9 mg/l — the Tribunal's concern was driven by maxima,
  untreated sewage loads and faecal indicators, not by 2024 annual means.
- **Jabalpur sewage:** a 2026 MP High Court PIL (Vinita Ahuja v State of MP,
  WP 1040/2026) cites ~98 MLD of untreated sewage at Jabalpur. No
  station-level load figure is in this dataset — the drains/STP data for the
  Narmada is a separate workstream.
- **PRS 2025 maxima** (2022–23) are the sharpest warning in the file:
  Hiran-after-Pariyat 14, Kunda 10, Hanuwantia 7.4 mg/l. A river whose annual
  means are all ≤1.9 can still throw 14 mg/l readings.

## Tributary stations (NAR-57…NAR-63)

| Code | Tributary / station | 2024 BOD mean (range) | DO min | FC median | PRS 2025 |
|---|---|---|---|---|---|
| NAR-57 | Gour near Bhogdwar WSS intake, Jabalpur | 1.6 (1.2–1.9) | 6.6 | 2 | V (max 3.5) |
| NAR-58 | Kunda at Khargone | 1.8 (1.1–3.4) | 3.0 | 6 | IV (max 10) |
| NAR-59 | Banjar at Malanjkhand | 1.4 (1.0–1.9) | 6.8 | 2 | — |
| NAR-60 | Hiran, NH 7 bridge, Sihora | 1.6 (1.0–2.8) | 6.2 | 7 | — |
| NAR-61 | Hiran, NH-12 bridge, Vikrampur | 1.6 (1.0–2.0) | 6.8 | 3 | — |
| NAR-62 | Hiran after mixing Pariyat, Ganiyari | **3.1 (1.3–12.0)** | 5.0 | 10 | **III (max 14)** |
| NAR-63 | Chota Tawa before confluence | 1.2 (1.1–1.2, n=4) | 6.9 | 2 | — |

Excluded after checking: Damanganga (NWMP 1246) and Tapi–Rander (NWMP 1982)
appeared in the first parser run but are not Narmada stations; Gambhir
(NWMP 4611, Ujjain) is not in the Narmada basin. Katni (NWMP 2101) appears
in the CPCB 2014 table (BOD mean 2.1) but has **no NWMP 2024 station**, so it
is notes-only, not a row.

## Reading the numbers — caveats

- **NWMP BOD means are floored at 1.0.** For the Gujarat stations the NWMP
  2024 mean is 1.0 while the GPCB monthly values for the same year run
  0.65–1.34 (annual means 0.74–0.93). The NWMP table records values below 1
  as 1.0. All main-stem means of exactly 1.0 should be read as "≤1.0", not
  as a measured 1.0.
- **FC median 2 is the reporting floor, not a measured 2.** 33 of 63
  stations have FC median exactly 2 MPN/100 ml — the NWMP floor
  (below/at detection). Their true FC is somewhere ≤2, not 2. Only stations
  above the floor carry real faecal signal.
- **DO "latest" is the annual minimum** (Brahmaputra convention), i.e. the
  worst single reading of the year, not the typical level. A low DO minimum
  with a low BOD mean (e.g. Shastradhara 0.4 / BOD 1.6) is a spot event,
  not a dead reach.
- **pH has no annual mean.** NWMP 2024 publishes only pH min/max, so
  `ph_latest` and all `ph_YYYY` cells are blank; ranges are in the source
  text. Gujarat pH annual means (2021–2025) are in the source text too.
- **FS is patchy.** Faecal streptococci medians are published for only 20 of
  63 stations (mostly the Gujarat stations and a few MP ones); the rest are
  blank because NWMP 2024 did not publish them.
- **n=1 at Navagam.** NAR-51 (NWMP 30048, Kevadia colony) has a single 2024
  sample: BOD 1.0, DO 6.5, FC 110, TC 220. The FC 110 is real as published
  but rests on one sample; it is excluded from the "worst by FC" ranking.

## Coordinates — decisions

- **One coordinate rejected: NAR-04 (NWMP 2118, D/S of Kapildhara).** NWMP
  2024 publishes 23.08306, 81.567668, which plots **30.5 km north of the
  OSM centreline** and ~48 km from Amarkantak — impossible for a station
  "downstream of Kapildhara Falls". Kapildhara Falls sit ~6–7 km NW of
  Narmada Kund, Amarkantak; the falls place coordinate is 22.700877,
  81.70556 (Instagram place data, corroborated by a second listing at
  22.700894, 81.705524). The file uses **22.700877, 81.70556** — the falls
  point itself, ~0.9 km from the OSM centreline point at river-km ~7.6.
  The rejected value is recorded in the row's `coord_source`.
- **Three offsets kept as published** (documented, not "fixed"): NAR-48
  Badwani plots 4.8 km south of the centreline (at Badwani town); NAR-35
  Hanuwantia plots 9.7 km off (Indira Sagar reservoir bank); NAR-11
  Jamtara plots 2.1 km off. Tributary stations are off-stem by design
  (NAR-63 Chota Tawa is 26.8 km from the main-stem centreline).
- **Order** was fixed by projecting every station onto the OSM centreline
  (work/station_order.json); ties at the same projected kilometre were
  broken by longitude, east (upstream) first — e.g. NAR-37 U/S Omkareshwar
  dam before NAR-38 D/S, NAR-32 Nemawar before NAR-33 before-village
  Nemawar, NAR-12 Tilwaraghat before NAR-13 Lalpur.
- **Duplicates at the origin:** NAR-01 (3321, "from origin point") and
  NAR-02 (1242, "near origin point") are two distinct NWMP stations ~700 m
  apart at Amarkantak; both are kept. NAR-12's station was "Lalpur near
  water supply intake point" under code 3323 in the 2014 table and is
  "Tilwaraghat" in 2024 — same code, renamed.

## Gaps (biggest first)

1. **No MPPCB annual data for 2021–2023 — the biggest gap.** The MPPCB
   reports "River Narmada – Water Quality Report 2021-22" and the 2023-24
   comparative report could not be retrieved: the MPPCB server drops/blocks
   the download (two attempts, including via its PdfView.aspx URL) and the
   web fetch also failed with an upstream error. Consequence: no MP-station
   annual values exist for 2021–2023 in this file. The MP MPR text files in
   raw/ (Dec 2021, Dec 2022, Nov 2025) contain no Narmada water-quality
   tables, only mentions.
2. **No estuary station.** GPCB also monitors Bhadbhut (Bharuch estuary;
   2022-23: pH 8.20, DO 7.11, BOD 0.92) but there is no NWMP 2024 station
   there, so the river's last ~20 km to the Gulf of Khambhat have no row.
   The dataset ends at Zanor (river-km ~1,331 of 1,384).
3. **No Katni station in 2024** (see above) — the Katni tributary town has a
   2014 reading only.
4. **No monthly data for MP stations.** Only the 3 Gujarat stations have a
   monthly series; every MP station is a single 2024 annual summary plus a
   2014 snapshot where one exists.
5. **FS unpublished for 43 of 63 stations**; TC medians are published for
   all stations and are in the source text.
6. **No drain/STP load data in this file** — that is the companion
   workstream (drains, STPs, towns); this file is water quality only.

## Sources

- **CPCB NWMP 2024, detailed tables** — physicochemical (96 pp) and
  bectological (70 pp) PDFs, downloaded from cpcb.gov.in (NWMP annual
  data). Saved as `raw/cpcb_nwmp2024_rivers_physicochemical.pdf` (+ `.txt`)
  and `raw/cpcb_nwmp2024_rivers_bectological.pdf` (+ `.txt`). All 2024
  values in the CSV come from these two tables. Parser:
  `work/parse_nwmp2024.py` → `work/nwmp2024_narmada_parsed.json`.
  Verification: an independent re-parse (different method, no block logic)
  reproduced every BOD mean, DO minimum, FC median and FS median with
  **0 diffs across 59 main-stem rows**; the 7 tributary rows were verified
  the same way. One parser blind spot was caught and fixed in the process:
  single-sample bect rows omit the std column (8 numbers, not 10) — NWMP
  30048 Navagam's FC 110 / TC 220 were missing until the parser was
  patched; the fix is in `parse_nwmp2024.py` and the JSON.
- **CPCB, "Water Quality Status of Indian Rivers 2014"** — annual
  min/max/mean per station. `raw/cpcb_riverwater_2014.html`
  (cpcb.gov.in/wqm/2014/RIVERWATER%20DATA%202014_15.htm). Supplies
  `bod_2014` (and DO/pH/FC/TC in source text) for 18 stations.
- **Gujarat MPR, January 2026** — monthly water-quality tables, Jun 2021–
  Jan 2026, for Garudeshwar, Zadeshwar and Zanor. `raw/guj_mpr_jan2026.pdf`
  (+ `.txt`); parsed to `work/guj_mpr_monthly.json` (168 rows). Annual
  stats computed by `work/build_wq_narmada.py`. Cross-check passed: NWMP
  2024 FC medians match the GPCB 2024 monthly medians exactly (Garudeshwar
  20, Zadeshwar 53, Zanor 20).
- **GPCB Annual Report 2022-23** — FY yearly averages for Garudeshwar,
  Zadeshwar, Zanor and Panetha (source text only).
- **CPCB, "Polluted River Stretches for Restoration of Water Quality,
  2025"** (assessment based on 2022 & 2023 data) — Annexure II (max BOD
  2022–23), Annexures VI–VIII (Priority III/IV/V), Annexure IX (2018 PRS),
  Annexure XIV (2024 BOD). Read from
  `../brahmaputra/raw/cpcb_prs_2025.txt` (same source document).
- **NGT OA 71/2023** (Kirtikumar Sadashiv Bhatt vs Narmada Water Resources
  Dept; order 31 Oct 2023, indiankanoon.org/doc/179432269/) — 160-km
  Mandla–Bhedaghat and 80-km Sethani Ghat–Nemawar stretches; entire
  Jabalpur-district stretch declared polluted (CPCB 2021).
- **MP High Court PIL, Vinita Ahuja v State of MP, WP 1040/2026** — ~98 MLD
  untreated sewage at Jabalpur (2026).
- **Kapildhara Falls location** — 22.700877, 81.70556 (Instagram place data;
  second listing 22.700894, 81.705524).
- **OSM centreline** — relation 5405552, 35 main_stream ways;
  `raw/osm_narmada_relation.xml`, path in `work/osm_narmada_path.json`
  (1,384.0 km), station projection in `work/station_order.json`.

## Method notes (for the next worker)

- NWMP 2024 layout: in the text dump each station's data sits on ONE
  lat/lon line; the STN code is printed at the start of a line AFTER the
  data line (physicochemical PDF) — so codes must be matched from following
  lines, and station names wrap across lines before and after. Bectological
  rows must be matched to physicochemical rows by **(lat, lon), not by
  code** (the bect PDF prints the code on the data line itself, so a
  naive code match takes the next station's code).
- NWMP 2024 column meanings: BOD = n, min, max, mean, std; DO = min/max
  only; pH = min/max only (no mean); FC/TC/FS = n, min, max, median, std.
- `bod_latest` = NWMP 2024 annual mean; `do_latest` = NWMP 2024 annual
  minimum; `ph_latest` blank; `fc_latest`/`fs_latest` = NWMP 2024 medians.
  `as_of` = 2024 for all rows. `bod_2024` = NWMP mean for all rows
  (the GPCB 2024 monthly means for the 3 Gujarat stations differ — NWMP
  floors BOD at 1.0 — and are a cross-check in source text, not the cell).
- Nothing in this file is estimated. Where a value is censored, floored, or
  single-sample, the file says so in the row's source text and here.
