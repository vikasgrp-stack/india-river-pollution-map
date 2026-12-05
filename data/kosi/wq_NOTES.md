# Kosi — `water_quality.csv` — notes

## What this file is

3 CPCB NWMP stations on the Bihar Kosi (Koshi), coded KOS-01…KOS-03 in
downstream order, from Beerpur (the upstream-most station) to Kurshela
at the Ganga confluence. All three are in Bihar; there is **no NWMP
station on the Kosi in Nepal** and none at the entry point
(Bhimnagar barrage) — see "Gaps".

- Main stem (KOS-01…03): Beerpur, Supaul → Madhepura (Gumti pul) →
  Kurshela, Katihar. Beerpur is the upstream station by name (Birpur
  town sits by the Kosi Barrage at Bhimnagar); Kurshela sits at the
  mouth, where the Kosi joins the Ganga. See "The Beerpur coordinate
  problem" — the published coordinates for KOS-01 do not sit at Birpur
  town, and the file flags that rather than resolving it.
- Tributaries excluded (NWMP stations on other rivers in the basin):
  the **Bagmati** at Darbhanga/Samastipur road bridge (3135) and the
  **Kamala** at Benipatti (2567), Gausaghat (Darbhanga) and other
  stations — both are Kosi tributaries, but they are different rivers
  with their own NWMP stations, and this file rows Kosi main-stem
  stations only. The **western Kosi (KOSHI (UK))** stations at Kashipur
  Bajpur Road Bridge (2731) and Dadiyal Bridge (30002) are a different
  river (Uttarakhand/UP, joins the Ramganga) and are excluded — see
  "Two rivers named Kosi".

**Anchor year is 2024, and every row is a snapshot, not a series**
(see "Snapshots vs series" below). `bod_earliest` = `bod_latest` =
the 2024 annual mean BOD; `do_latest` = the 2024 annual **minimum**
DO; `ph_latest` is blank on every row because NWMP 2024 publishes
only a pH min–max range, no annual mean; `fc_latest` / `fs_latest`
= the 2024 **median** faecal coliform / faecal streptococci.
`bod_trend` and `bod_change_pct` are blank on every row. Only the
2024 yearly cells are filled (`bod_2024`, `do_2024`, `fc_2024`,
`fs_2024`); all other year columns are blank.

**The headline finding is the split between BOD and FC — and where
the split falls.** On BOD and DO the river is clean: every 2024 annual
mean BOD is 1.5–1.6 mg/l, and the lowest annual DO minimum anywhere
is 6.0 mg/l. On faecal coliform the river fails at the two downstream
stations and passes at the upstream one: **Kurshela (KOS-03) FC
median 15,950 MPN/100 ml (6.4× the 2,500 bathing criterion) and
Madhepura (KOS-02) 7,900 (3.2×), while Beerpur (KOS-01) is 2,250 —
below the criterion, the only station in the file that meets it.**
The Kosi's problem, where it has one, is faecal contamination that
builds downstream — not organic load.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bectological tables** (the deciding
   source for every cell). Local copies used for parsing are the
   same bulletin the Tapi/Betwa/Son/Gandak files used:
   `../tapi/work/wq/raw/wq_cpcb_nwmp2024_physicochemical.pdf`
   (+ `.txt`) and `wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`).
   Parsed with the bbox-anchored parser adapted from the Gandak parse
   (`parse_nwmp2024_kosi.py`) → `nwmp2024_kosi_parsed.json`
   (3 rows), and cross-checked against the `-layout` text lines
   directly (see "Cross-checks"; excerpts in
   `raw/nwmp2024_kosi_phys_excerpt.txt` and
   `raw/nwmp2024_kosi_bect_excerpt.txt`). Programme home: cpcb.nic.in
   (NWMP). Every row's `source` names the NWMP station code and the
   year.
2. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2022"** — local copy
   `../tapi/work/wq/raw/wq_cpcb_prs_2022.pdf` (+ `.txt`): Bihar
   chapter (18 stretches, 2019 & 2021 data) and Annexure I (station
   max BOD, 2019 & 2021). **No Kosi stretch and no Bihar Koshi
   station appears.** The only "Koshi" is the western Kosi at
   Kashipur (Priority III, max BOD 12.0 mg/l).
3. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2025" (September 2025, Version I)** — local copy
   `../tapi/work/wq/raw/wq_cpcb_prs_2025.pdf` (+ `.txt`): Bihar
   chapter (12 stretches on 2022–23 data — **no Kosi stretch**),
   Annexure II (station max BOD, 2022–23) and Annexure XIV (station
   max BOD, 2024 — 807 locations). **No Bihar Koshi station appears
   in Annexure II or Annexure XIV, and no Kosi stretch is listed
   anywhere in PRS 2025.** The only "KOSI" is again the western Kosi
   (Bajpur–Dadiyal, Priority III, max BOD 11.7 mg/l).
   The PRS checks are transcribed in `raw/prs_kosi_excerpt.txt`.
4. **Bihar MPR July 2025** (NGT OA 673/2018, NMCG) — local copy in
   `../son/work/drains/raw/bihar_mpr_jul2025.pdf` (+ `.txt`): a
   whole-text search for "Kosi" and "Koshi" returns **zero hits** —
   the Kosi appears nowhere in the MPR, in no priority table and no
   Annexure-9 delisting letter. Recorded as a gap, not as a
   classification.
5. **Bihar revised action plan (NGT OA 200/2014, Dec 2019)** — local
   copy in `../son/work/drains/raw/bihar_action_plan_oa200_2014.pdf`
   (+ `.txt`): BSPCB NWMP annual tables for 2013-14 through 2017-18
   (min/max/average per station; see "The 2013–18 tables" and the
   transcription in `raw/bihar_action_plan_koshi_wq_2013_2018.txt`).
   NOTES context only — never in a cell.
6. **Bihar State Pollution Control Board, "Water Quality Status
   under NWMP — July 2025"** — single-month spot readings for all
   3 Kosi stations (sampling date 24/07/2025), read from the board's
   published sheet as indexed text:
   https://bspcb.bihar.gov.in/NWMP_July_2025.pdf — **no local copy
   could be downloaded in this session** (direct fetch timed out,
   curl exit 28, as in the Gandak session), so these three values are
   recorded in the per-row `source` strings and in "Cross-checks"
   only, flagged there as indexed-text readings, and the transcribed
   station blocks are saved at
   `raw/bspcb_nwmp_jul2025_kosi_excerpt.txt`. All three are
   single-month (monsoon) spot readings — NOT annual means/medians.
7. **CPCB Real-Time Water Quality Monitoring Stations** — the
   40-station RTWQM network under Namami Gange (Lok Sabha Unstarred
   Q.2626, answered 16.03.2026: "CPCB ... has set up a network of 40
   RealTime Water Quality Monitoring (RTWQM) Stations on River Ganga
   and its tributaries", dashboard https://rtwqmsdb1.cpcb.gov.in/#/);
   **Hawapani Foundation, "Reading the River"**
   (https://www.hawapani.org/reading-the-river/) — the same ~40-station
   automatic network "includes ... Kosi (Uttar Pradesh and Bihar)".
   But the Hawapani page's map is JavaScript-rendered and exposes no
   Kosi station name, location or vintage in fetched text, and the
   Lok Sabha answer lists no station sites. A real-time station on
   the Bihar Kosi is therefore **attested to exist but not located**
   — see "Gaps". It is NOT a row in this file.
8. **Bihar WRD FMIS, "Bihar Basins"** (Second Bihar State Irrigation
   Commission 1994 table): Kosi basin — catchment 74,030 sq km total,
   11,410 sq km in Bihar; main river length in Bihar 260 km;
   tributaries Bagmati, Kamla Balan, Bhutahi Balan, Trijuga (right
   bank), Fariani Dhar, Dhemana Dhar (left bank); flood-prone area
   10,150 sq km. Context only.
9. **cGanga / NMCG, "Bihar River Atlas", Version 1, November 2023** —
   Koshi Basin 20,064.40 sq km (Bihar portion), 149 rivers; Kosi
   Barrage at Bhimnagar completed 1963, 1,149 m. Context only; the
   routing notes are in `raw/cganga_atlas_koshi_notes.txt`.

## Headline numbers (NWMP 2024 unless stated)

- **Worst by BOD (2024 annual mean): Madhepura (KOS-02) and Kurshela
  (KOS-03) tied — 1.6 mg/l** (n=11 and n=12). Beerpur (KOS-01) 1.5
  (n=12). **No station's 2024 annual mean exceeds the 3 mg/l bathing
  criterion.** There is no n=1 station in this file — every station
  rests on 11 or 12 samples.
- **Worst by BOD maximum (2024): Beerpur (KOS-01) and Kurshela
  (KOS-03) tied — 2.7 mg/l**, then Madhepura (KOS-02) 1.9. No 2024
  reading anywhere on the Kosi exceeds 3 mg/l.
- **Worst by FC (2024 median): Kurshela (KOS-03) — 15,950 MPN/100 ml**
  (n=12, range 79–35,000). Next: Madhepura (KOS-02) 7,900 (n=11,
  range 2–22,000); Beerpur (KOS-01) 2,250 (n=12, range 2–13,000).
  **Kurshela exceeds the 2,500 MPN/100 ml bathing criterion 6.4× and
  Madhepura 3.2×; Beerpur, at 2,250, meets it.** Unlike the Son's
  Chopan/Deora medians, the two failing figures are solid: both rest
  on n=11–12 with ranges that stay in the thousands.
- **Lowest DO minima:** Madhepura (KOS-02) **6.0 mg/l**; Kurshela
  (KOS-03) 7.0; Beerpur (KOS-01) 7.5. **No station falls below the
  4 mg/l DO criterion on its annual minimum** — the lowest in the
  file, 6.0, is 2.0 mg/l above it.
- **pH:** every station keeps pH within the 6.5–8.5 bathing range all
  year (maxima 7.56–7.95; minima 7.02–7.23). Lowest pH minimum:
  Madhepura 7.02.
- **BOD above the 3 mg/l criterion (annual mean): 0 of 3 stations.**
  FC above the 2,500 criterion (median): 2 of 3.
- Sample sizes (BOD n): n=12 for 2 stations (2565, 3137); n=11 for 1
  (2566 Madhepura). FC n matches BOD n at every station. FS n=5 at
  all 3 stations; E. coli n=5 at all 3.

## Snapshots vs series

All 3 rows are **2024 annual snapshots**. There is no multi-year
annual-mean series for any station in this file, so `bod_trend` and
`bod_change_pct` are blank on every row and no trend was computed.

What looks like a time series, and is not:

- **BSPCB annual tables, 2013-14 to 2017-18** (Bihar action plan,
  Dec 2019) give a min/max/**average** per station per fiscal year
  for the same three stations (Kurshela, Gumtipul/Madhepura,
  Beerpur). They are recorded in "The 2013–18 tables" below and
  transcribed in `raw/bihar_action_plan_koshi_wq_2013_2018.txt` —
  but they are **not** put into the `bod_YYYY` cells, for three
  reasons: (i) they are **fiscal-year** averages, and the schema's
  year columns carry calendar-year NWMP annual means — the mapping
  (FY2013-14 → 2013? 2014?) is ambiguous; (ii) the 2017-18 table
  **excludes the rainy season (August to October)**, so its averages
  are not like-for-like with the other years; (iii) an average of
  monthly values is not the NWMP annual-mean statistic, and the
  Gandak/Son/Mahi files all hold the same line (2024 snapshot only).
  A coordinator who wants the series can build it from the
  transcription — the values are there, with their caveats attached.
- **PRS station maxima** (2019 & 2021 in PRS 2022; 2022–23 in PRS
  2025 Annexure II; 2024 in PRS 2025 Annexure XIV) are *maxima*,
  not annual means, and are recorded in the `source` string only —
  never in a per-year cell. A maximum cannot be compared with an
  annual mean. (For the Bihar Kosi, no PRS maximum exists at all:
  no station appears in any PRS annexure.)
- **BSPCB single-month readings** (July 2025) are monthly spot
  values, recorded in the `source` string only — never in a per-year
  cell. A single month is not an annual mean and a single-month FC is
  not an annual median.

## The 2013–18 tables (BSPCB, via the 2019 Bihar action plan)

Fiscal-year min/max/average summaries for the same three stations.
Column order in these tables is **pH, DO, BOD, TC, FC** — TC before
FC (the headers read "T.C. MPN/100 mL, F,C MPN/100 mL"). Getting
that order wrong swaps the two coliform figures; the transcription
file carries the correction explicitly. BOD averages only, mg/l
(full min/max/average + TC/FC in the transcription file):

| Fiscal year | Kurshela BOD avg | Madhepura (Gumtipul) BOD avg | Beerpur BOD avg |
|---|---|---|---|
| 2013–14 | 2.3 | 2.2 | 2.3 |
| 2014–15 | 1.8 | 1.8 | 1.8 |
| 2015–16 | 2.25 | 2.6 | 2.27 |
| 2016–17 | 2.4 | 2.4 | 2.4 |
| 2017–18* | 1.7 | 2.0 | 1.8 |

\* 2017–18 excludes the rainy season (August–October).

FC averages (MPN/100 ml) for the same years — the more interesting
column, and the reason the tables are kept:

| Fiscal year | Kurshela FC avg | Madhepura FC avg | Beerpur FC avg |
|---|---|---|---|
| 2013–14 | 820 | 830 | 833 |
| 2014–15 | 643 | 750 | 698 |
| 2015–16 | 1,100 | 1,016 | 1,077 |
| 2016–17 | 1,750 | 1,525 | 1,682 |
| 2017–18* | 15,500 | 10,375 | 11,637 |

The 2017–18 FC averages are an order of magnitude above the four
earlier years at all three stations (Kurshela max 110,000, TC max
170,000). That jump is **not** read here as a trend: the 2017–18
table excludes the monsoon months, when dilution is highest, so its
averages run higher by construction — and an average is not a median.
For scale only: the 2017–18 FC *averages* (15,500 / 10,375 / 11,637)
sit close to the NWMP 2024 FC *medians* at Kurshela (15,950) but far
above them at Madhepura (7,900) and Beerpur (2,250). No conclusion is
drawn; the numbers are preserved for a future worker with the monthly
data.

## Worst station

- **By BOD (2024 annual mean): Madhepura (KOS-02) and Kurshela
  (KOS-03) tied** — 1.6 mg/l (n=11 and n=12).
- **By BOD maximum (2024): Beerpur (KOS-01) and Kurshela (KOS-03)
  tied** — 2.7 mg/l.
- **By FC (2024 median): Kurshela (KOS-03)** — 15,950 MPN/100 ml;
  TC median 24,500 at the same station.
- **By DO: Madhepura (KOS-02)** — annual minimum 6.0 mg/l (2024);
  BOD mean 1.6 (max 1.9).

## Worst stretch — there is none (a correction, not a gap)

| Stretch | PRS 2022 | PRS 2025 (current) | Bihar MPR Jul 2025 (2024 data) |
|---|---|---|---|
| **Kosi (Bihar), any stretch** | — (not listed; the 18 Bihar stretches are Bagmati, Burhi Gandak/Sikrahna, Daha, Dhous, Gandak, Ganga, Gangi, Ghaghara, Harbora, Kamala, Kohra, Lakhandei, Manusmar, Parmar, Punpun, Ramrekha, Sirsiya, Sone) | — (not listed; the 12 Bihar stretches are Harbora, Kohra, Ramrekha, Sirsiya, Gangi, Ganga, Sikrahna, Dhos, Kamala, Daha, Lakhandei, Punpun) | — (the Kosi is not mentioned in the MPR at all) |

**The Bihar Kosi has no Priority class in any CPCB edition — not
even Priority V.** The brief's "CPCB Priority V at most" is therefore
corrected: the river is **unlisted**, because it never met the listing
criterion (BOD above 3 mg/l). Do not label it Priority V anywhere —
Priority V is a class for rivers that *are* polluted (BOD 3–6 mg/l),
and no Kosi reading in any source retrieved exceeds 3 mg/l on an
annual mean, or 2.7 mg/l on any single 2024 reading. The nearest thing
to a Kosi classification in CPCB's documents belongs to the other
river:

| River | Stretch | PRS 2022 | PRS 2025 |
|---|---|---|---|
| Western Kosi (Uttarakhand/UP) | Kashipur / Bajpur Road Bridge to Dadiyal Bridge | **III** (max BOD 12.0 mg/l) | **III** (max BOD 11.7 mg/l, 2022–23) |

That Priority III is the western Kosi's. It must never be attached to
the Bihar Kosi. (The PIB press release's "KOSI | SULTANPUR TO
PATTIKALAN | 6.4 | IV" is the same western river.)

## The Beerpur coordinate problem

KOS-01's published coordinates deserve a paragraph of their own,
because they are the one place where this file's numbers and its
geography disagree. CPCB NWMP 2024 publishes stn 3137 "RIVER KOSHI
AT BEERPUR, SUPAUL" at **25.386081, 87.092419** — and the same
coordinates appear in the BSPCB July 2025 sheet for the Beerpur
station, so the figure is consistent across sources. But Birpur town
(the only Beerpur in Supaul district, on the Kosi's western embankment
by the barrage) sits at **26.5151843, 87.0084605** (OSM node
1437729453, Nominatim, 28 Nov 2026) — **125.8 km north** of the
published station coordinates. The published point sits instead in the
confluence reach, ~15 km west of Kurshela (KOS-03, 25.42082,
87.236262), in open farmland between the Kosi and the Ganga.

Two readings are possible, and the file does not choose between them:

1. The station is at a *different* Beerpur — a village of that name
   near the confluence reach (there are several Beerpur/Birpur
   villages in Katihar/Supaul) — and the name is right while the
   town association is wrong.
2. CPCB's published coordinates for stn 3137 are misassigned (a
   copy or digitisation error), and the station really is at Birpur
   by the barrage.

Either way, the coordinates are used **as published** (Gandak
precedent: published station coordinates are the coord_source), and
the caveat is carried in the row's `source` string and here. The
consequence for the map: KOS-01 will plot near the mouth, next to
KOS-03, not upstream at Birpur — so the downstream ordering
(KOS-01 → KOS-02 → KOS-03) is an ordering by station name and river
geography, not by the plotted points. A coordinator checking the map
should expect KOS-01 and KOS-03 to sit close together, and should
treat that as this flagged anomaly, not as a plotting bug. If CPCB
corrects the coordinates, only KOS-01's lat/lon changes; its values
do not.

Note the same pattern does **not** affect the other two stations:
Madhepura (25.930352, 86.801274) sits on the Kosi's course through
Madhepura district, and Kurshela (25.42082, 87.236262) sits at the
confluence town. Their coordinates are consistent with their names.

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH =
published range only (no annual mean). FC / FS / TC = median
MPN/100 ml (n). "—" = not published. BOD minima of exactly 1.0
are a reporting floor — read as "≤1.0".

| Code | Station | BOD mean mg/l (range, n) | DO min–max mg/l | pH range | FC median MPN/100 ml (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| KOS-01 | Koshi at Beerpur, Supaul | 1.5 (1.0–2.7, n=12) | 7.5–8.5 | 7.14–7.56 | 2250 (n=12) | 2 (n=5) | 2950 (n=12) |
| KOS-02 | Koshi at Madhepura | 1.6 (1.3–1.9, n=11) | 6.0–8.2 | 7.02–7.95 | 7900 (n=11) | 2 (n=5) | 14000 (n=11) |
| KOS-03 | Koshi at Kurshela, Katihar | 1.6 (1.0–2.7, n=12) | 7.0–8.4 | 7.23–7.83 | 15950 (n=12) | 2 (n=5) | 24500 (n=12) |

COD (annual mean mg/l, n, range) and other parameters, from NWMP
2024 physicochemical table — in the per-row `source` strings;
summarised here because COD is the best industrial-effluent signal
in the file:

| Code | COD mean (range, n) | Conductivity min–max umho/cm | Turbidity min–max mg/l | TDS min–max mg/l |
|---|---|---|---|---|
| KOS-01 | 14.1 (5–28, n=12) | 193–281 | 3.3–17.9 | 134–184 |
| KOS-02 | 17.8 (12–28, n=11) | 168–295 | 3.9–112.4 | 124–200 |
| KOS-03 | 16.3 (8–32, n=12) | 137–291 | 7.2–310 | 50–194 |

The COD signal is flat and low everywhere (means 14.1–17.8 mg/l)
— there is no industrial hotspot in this basin on 2024 data.
Turbidity maxima rise downstream (17.9 at Beerpur → 112.4 at
Madhepura → 310 at Kurshela) — a monsoon-sediment signal toward
the confluence, not an effluent one. Note Beerpur's turbidity range
is strikingly narrow (3.3–17.9) against 112–310 downstream; that is
consistent with its published coordinates sitting in the slow
confluence reach rather than in the main channel at Birpur — weak
support for reading (1) of the coordinate problem above, recorded
here as a hint only, not as evidence.

## Cross-checks

- **Parser vs layout text.** The bbox-anchored parse
  (`parse_nwmp2024_kosi.py`, adapted from the Gandak parser, run
  28 Nov 2026: 2,066 phys txt rows / 2,054 bbox phys rows; 1,904
  bect txt rows / 1,904 bbox bect rows; kept 3 Kosi rows) was
  checked cell by cell against the `-layout` text lines for all
  three stations (excerpts in `raw/`). Every number in the CSV
  matches the layout line: e.g. Kurshela's layout line reads
  "14 31 7 8.4 7.23 7.83 12 1 2.7 1.6 0.5 2.2 12 8 32 16.3 8.4
  137 291 7.2 310 50 194" — temp 14/31, DO 7/8.4, pH
  7.23/7.83, BOD n=12 min 1 max 2.7 mean 1.6 std 0.5, COD n=12
  8/32 mean 16.3 std 8.4, conductivity 137/291, turbidity 7.2/310,
  TDS 50/194. One parser artefact was caught and fixed by hand:
  the parser's `name_raw` for stn 2565 prepended the previous
  station's name ("BALUGHAT, DORIGANJ, SARAN RIVER KOSHI AT
  KURSHELA AT KATIHAR") — the layout text shows the name is
  "RIVER KOSHI AT KURSHELA AT KATIHAR" and the CSV uses the clean
  name. The same wrap affected 2566 ("KATIHAR RIVER KOSHI AT
  MADHEPURA") and 3137 ("CHAMPARAN RIVER KOSHI AT BEERPUR,
  SUPAUL"); all three were cleaned from the layout text, not from
  the parser output.
- **BSPCB July 2025 spot readings** (24/07/2025, monsoon;
  transcribed in `raw/bspcb_nwmp_jul2025_kosi_excerpt.txt`):
  Beerpur DO 7.9, pH 7.34, BOD 1.4, FC 2200, TC 2800, E. coli
  1300; Madhepura DO 7.2, pH 7.37, BOD 1.2, FC 5400, TC 9200,
  E. coli 1300; Kurshela DO 7.3, pH 7.52, BOD 1.5, FC 5400, TC
  9200, E. coli 1300. Column order decoded as in the Gandak
  excerpt (first numbers Temp/DO/pH/BOD; trailing FC/TC/E.coli).
  At all three Kosi stations the FC/TC/E.coli triple is
  consecutive in the extraction, so E. coli IS recorded here
  (unlike four of the five Gandak stations, where it was
  displaced). These July values sit close to the 2024 annual
  statistics at every station (BOD 1.2–1.5 vs annual means
  1.5–1.6; FC 2,200–5,400 vs medians 2,250–15,950 — Kurshela's
  July FC 5,400 is well below its annual median 15,950, a
  monsoon-dilution reading, not a contradiction).
- **BSPCB January 2022 sheet** (indexed text, not transcribed):
  Kurshela's January 2022 spot reading shows FC 35,000 / TC
  54,000 — the same figures as the NWMP 2024 annual maxima at
  that station. Single-month values; noted only as a consistency
  hint, not used.
- **Station identity across sources.** The same three stations
  appear under the same names in the 2019 action plan's tables
  (Kurshela Bridge, Gumti pul, Beerpur), in NWMP 2024 (2565, 2566,
  3137) and in BSPCB July 2025 — the station set is stable across
  2013–2025. "Gumti pul" (action plan) = "Madhepura" (NWMP); the
  CSV uses the NWMP name and records the alias in the source
  string's context (this note).

## Gaps

1. **No station at the entry point.** No NWMP station at Bhimnagar
   barrage, Birpur town, or anywhere on the upper Kosi in Bihar;
   the upstream-most station (Beerpur, by name) is the one whose
   coordinates are in doubt (see "The Beerpur coordinate problem").
   The river's water quality as it enters India is unmonitored in
   Indian public data.
2. **No station in Nepal.** The Kosi's Himalayan stretch (Tribeni,
   Chatra) has no Indian NWMP station; the file starts at the
   border.
3. **The real-time station is attested but not located.** The
   ~40-station CPCB automatic (RTWQM) network includes "Kosi
   (Uttar Pradesh and Bihar)" (Hawapani Foundation, "Reading the
   River"; Lok Sabha Q.2626, 16.03.2026, dashboard
   https://rtwqmsdb1.cpcb.gov.in/#/), but no site name, coordinates
   or vintage for the Bihar Kosi station is published in any source
   retrieved — the Hawapani map is JavaScript-rendered and the
   Lok Sabha answer lists no sites. It is recorded here as a gap,
   NOT as a row. A live-browser check of the RTWQM dashboard is the
   one step that could close it.
4. **No PRS data at all.** The Bihar Kosi appears in no CPCB
   polluted-stretches annexure (2022 Annexure I, 2025 Annexures II
   and XIV) — so there is no PRS station maximum to cross-check the
   NWMP means against, and no named polluted stretch. That is good
   news about the river and a thin evidence base at the same time.
5. **No multi-year NWMP series in the file.** The 2013–18 BSPCB
   averages exist (see above) but are fiscal-year summaries from a
   2019 plan document, not calendar-year NWMP annual means; they
   are transcribed, not filed as a series. Monthly NWMP data for
   2019–2023 would be needed for a genuine trend, and it was not
   retrieved in this session.
6. **The Kosi is absent from the Bihar MPR.** Zero hits for
   "Kosi"/"Koshi" in the whole July 2025 MPR — the state board's
   own progress report does not discuss the river at all. The
   monitoring exists (NWMP, BSPCB monthly sheets) but the
   river-level reporting does not.
7. **No tributary WQ rows.** The Bagmati and Kamala (Kosi
   tributaries) have NWMP stations, but they belong to their own
   river datasets, not this one; the Kosi file rows main-stem
   stations only.
8. **pH has no annual mean anywhere.** NWMP 2024 publishes only a
   min–max range for pH at all three stations; `ph_latest` is blank
   on every row by design, not by omission.
9. **BOD minima of 1.0 are a reporting floor.** Read as "≤1.0", as
   in the Gandak file.
