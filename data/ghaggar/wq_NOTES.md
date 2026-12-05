# Ghaggar — `water_quality.csv` — notes

## What this file is

28 CPCB NWMP stations on the Ghaggar main stem, coded GHA-01…GHA-28 in
downstream order, from Parwanoo D/S (Haryana, at the Himachal border) to
Sirsa–Hanumangarh Road (Rajasthan). 9 Haryana + 18 Punjab + 1 Rajasthan —
the same 28 stations the verification pass counted
(`../second_wave_verification/ghaggar.md` §4).

- Main stem only. The **Markanda** is a separate tributary with its own
  NWMP stations and its own PRS entry — its figures are never merged into
  Ghaggar rows (see "The Markanda is a separate river").
- **Anchor year is 2024** (NWMP 2024 annual statistics) for every row.
  15 rows additionally carry a 2013 annual-mean BOD as `bod_earliest`
  (see "The 2013–2024 two-point comparison"); the other 13 rows are
  2024 snapshots (`bod_earliest` = `bod_latest` = the 2024 annual mean,
  no trend). Only the 2024 yearly cells are filled (`bod_2024`,
  `do_2024`, `fc_2024`, `fs_2024`); all other year columns are blank.
  `ph_latest` is blank on every row because NWMP 2024 publishes only a
  pH min–max range, no annual mean.
- `do_latest` = the 2024 annual **minimum** DO; `fc_latest` /
  `fs_latest` = the 2024 **median** faecal coliform / faecal
  streptococci. `bod_trend` / `bod_change_pct` are filled only for the
  15 rows with a 2013 match.

**The headline finding is that the worst point on the river is not a
town outfall but a choe confluence.** At GHA-04, the Sukhana Choe
confluence at Mubarakpur (NWMP 4162), the 2024 annual mean BOD is
**109.1 mg/l** (n=12, range 84–142) — 36× the 3 mg/l bathing criterion
— with DO at 0.3 mg/l, COD mean 321.3 mg/l and FC median 120,000
MPN/100 ml. Every one of the 28 stations exceeds the 3 mg/l BOD
criterion on its 2024 annual mean (lowest: 6.5 mg/l at GHA-25,
Sirsa–Dabwali Road), and 19 of the 26 stations with a usable FC median
exceed the 2,500 MPN/100 ml criterion. The river is Priority I on two
separate state stretches in both PRS 2022 and PRS 2025 (see "Worst
stretch").

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bacteriological tables** (the deciding
   source for every cell). Local copies
   `work/wq/raw/wq_cpcb_nwmp2024_physicochemical.pdf` (+ `.txt`) and
   `wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`) — copied from the
   Tapi worker's raw files (same bulletin the Tapi/Betwa/Son/Gandak/
   Kosi files used). Parsed with the bbox-anchored parser adapted from
   the Gandak parse (`parse_nwmp2024_ghaggar.py`) →
   `nwmp2024_ghaggar_parsed.json` (28 rows), and cross-checked cell by
   cell against the `-layout` text lines (excerpts in
   `raw/nwmp2024_ghaggar_phys_excerpt.txt` and
   `raw/nwmp2024_ghaggar_bect_excerpt.txt`). Programme home:
   cpcb.nic.in (NWMP). Every row's `source` names the NWMP station
   code and the year.
2. **CPCB, "Water Quality data of Medium & Minor River Monitored
   Under NWMP-2024"** — the compact min/max summary PDF, downloaded
   2026-11-29 from
   https://cpcb.gov.in/wqm/2024/Water_Quality_data_of_Med_Min_River_2024.pdf
   (local copy `raw/nwmp2024_med_min_river.pdf` + `.txt`; Ghaggar rows
   in `raw/nwmp2024_med_min_ghaggar_excerpt.txt`). Columns are min/max
   only (Temp, DO, pH, Conductivity, BOD, Nitrate-N + Nitrite-N, FC,
   TC, FS). Used as the independent cross-check for every 2024 BOD/DO/
   FC range in the file — all 28 stations' BOD maxima and DO minima
   agree between this PDF and the NWMP bulletin. It also independently
   prints the absurd FC/TC figures for stations 30015/30016 (see "The
   30015/30016 coliform figures are withheld"), proving the corruption
   sits in CPCB's source tables, not in one file's text extraction.
3. **CPCB, "Polluted River Stretches for Restoration of Water Quality
   – 2025" (September 2025, Version I)** — local copy
   `raw/wq_cpcb_prs_2025.pdf` (+ `.txt`), copied from the Tapi
   worker's raw files; Ghaggar excerpts in
   `raw/prs2025_ghaggar_excerpt.txt`. **This is the PRS 2025 pull the
   verification pass could not retrieve** — the full report was already
   in the project (Tapi raw), and this file reads the Ghaggar entries
   directly from it: state chapters (Tables 3.10 Haryana, 3.24
   Punjab), Annexure I (master list, 2022–23 max BOD), Annexure IV
   (Priority I list), Annexure IX (2018 vs 2025), Annexure II (station
   max BOD, 2022–23) and Annexure XIV (station max BOD, 2024 — 807
   locations). See "PRS 2025 — retrieved" below. Note on dating: the
   brief called this the "Oct 2025" report; the document's own title
   page says **September 2025, Version I**, and that is the date cited
   here.
4. **CPCB, "Polluted River Stretches for Restoration of Water Quality
   – 2022" (Nov 2022)** — local copy `raw/wq_cpcb_prs_2022.pdf`
   (+ `.txt`); Ghaggar excerpts in `raw/prs2022_ghaggar_excerpt.txt`:
   Table 11 (Haryana) and Table 25 (Punjab), plus Annexure I station
   maxima (2019 & 2021 data).
5. **CPCB ENVIS, "Water Quality Data 2013 — Medium & Minor Rivers in
   Haryana, Himachal Pradesh, Punjab, Rajasthan & Madhya Pradesh"** —
   fetched 2026-11-29 from
   https://cpcb.gov.in/wqm/2013/MEDIUM AND MINOR RIVER DATA 2013_36.htm;
   Ghaggar rows transcribed in `raw/cpcb2013_ghaggar_excerpt.txt`.
   Columns per station: temperature / DO / pH / conductivity / BOD /
   nitrate-N + nitrite-N / FC / TC, each min/max/mean. The 2013 BOD
   annual means are used as `bod_earliest` for the 15 stations that
   match by code AND name (see "The 2013–2024 two-point comparison").
6. **Haryana MPR, February 2025** — "Monthly Progress Report by State
   of Haryana regarding Ghaggar and Yamuna Action Plan for the month
   of February, 2025" (HSPCB letter I/271997/2025 dated 27-05-2025),
   downloaded 2026-11-29 from NMCG
   (https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/42_Haryana - MPR Feb 2025.pdf);
   local copy `raw/haryana_mpr_feb2025.pdf` (+ `.txt`), §XIII excerpt
   in `raw/haryana_mpr_feb2025_section13_excerpt.txt`. §XIII(a) is the
   12-drain flow/BOD/FC table; §XIII(b) is the 23-point river gradient
   (BOD + flow, FC from point 15 on). NOTES context only — never in a
   cell. The direct read confirms the verification pass's reading of
   both tables, including the two rows it flagged as scrambled
   (STP Sec-28: 12 MLD at BOD 8.5; Markanda: 60.15 MLD at BOD 23,
   FC 45,000).
7. **NGT order 11.04.2019, OA 138/2016 + 139/2016 ("Stench Grips
   Mansa's Sacred Ghaggar River")** — joint inspection of 14 sampling
   locations (via the verification pass, §1): DO 0.3–7.6 mg/l (11 of
   14 not complying with bathing criteria), BOD 2–94 mg/l (13 of 14
   not complying; highest 94 mg/l after the Patiala drain/nadi
   confluence), FC 200–340,000 MPN/100 ml (9 of 13 not complying).
   A dated event, recorded in NOTES only — not station rows.
8. **Central Monitoring Committee minutes, 21st meeting Part-I,
   02.03.2026 (NMCG); Punjab River Rejuvenation Committee proceedings
   28.10.2025 (filed in NGT OA 413/2025); Ministry of Jal Shakti,
   Rajya Sabha Starred Q. 253, answered 16.03.2026** — retention of
   Priority I for both Ghaggar stretches in PRS 2025, and the national
   PRS 2025 totals (296 stretches on 271 rivers, 37 Priority I).
   Via the verification pass, §1; consistent with the PRS 2025
   document read directly for this file.

## PRS 2025 — retrieved (the verification pass's gap is closed)

The full CPCB October-2025 PRS report the verification pass could not
locate **was already in the project** (Tapi worker's raw copy), and the
Ghaggar entries were read directly from it. The 2025 max-BOD figures
below are CPCB's, not the 2022 figures carried forward.

| Stretch (PRS 2025) | Max BOD, 2022–23 (Annexure I) | Priority | Driving station (Annexure II max) |
|---|---|---|---|
| Haryana: "RIVER GHAGGAR FROM PARWANOO D/S, AMRAVATI TO OTTU WEIR" (Annexure I #21) | **108 mg/l** | **I** | 1884 Kala Amb D/S Markanda — 108 mg/l |
| Punjab: "RIVER GHAGGAR FROM D/S PARWANOO TO D/S SARDULGARH" (Annexure I #118) | **115 mg/l** | **I** | 4162 Sukhana Choe confluence, Mubarakpur — 115 mg/l |

- State chapters agree: Table 3.10 (Haryana) lists the Ghaggar
  stretch at Priority I ("Water Quality of 02 rivers … monitored at
  23 locations during 2022 and 2023, out of which 19 locations on 02
  rivers were found non-complying"); Table 3.24 (Punjab) lists the
  Ghaggar stretch at Priority I (7 rivers monitored at 62 locations,
  29 locations on 02 rivers non-complying). Annexure IV (Priority I
  list, BOD > 30 mg/l) lists both stretches.
- Annexure IX (2018 vs 2025) confirms neither stretch was delisted
  and neither dropped a class: Haryana 2018 "RORKI TO SIRSA" (I) →
  2025 "PARWANOO D/S, AMRAVATI TO OTTU WEIR" (I); Punjab 2018
  "SARDULGARH TO MUBARAKPUR" (I) → 2025 "D/S PARWANOO TO D/S
  SARDULGARH" (I).
- National context (PRS 2025 preface + Rajya Sabha Q. 253): 296
  polluted stretches on 271 rivers in 32 States/UTs, of which **37
  are Priority I**; Punjab's PRS count fell 5 (2022) → 2 (2025) and
  Haryana's rose 3 → 4 — the Ghaggar survived in both states. (The
  preface also says in one sentence that stretches "decreased from
  351 in 2018 to 279 in 2025" — that 279 contradicts its own 296 and
  the Rajya Sabha figure; 296 is used here, matching the Annexure I
  list.)
- **Quirk, recorded not smoothed over:** Annexure II lists the 108
  mg/l Kala Amb station (1884, a Haryana station) inside the *Punjab*
  station block (#228), while Annexure I attributes the 108 to the
  Haryana stretch. The attribution in this file follows Annexure I
  and the station's state (Haryana).

### PRS 2022 (for the record — labelled as 2022, never as 2025)

| Stretch (PRS 2022) | Max BOD | Priority | Driving station (Annexure I max) |
|---|---|---|---|
| Haryana, Table 11: "BHAGWANPUR TO SURAJPUR; ALONG KALA AMB, ALONG CHANDRAPURA, ALONG SIRSA" | **206.0 mg/l** | **I** | 30018 Chandrapur Siphon — 206.0 mg/l |
| Punjab, Table 25: "MUBARAKPUR TO SARDULGARH" | **210.0 mg/l** | **I** | 4162 Sukhana Choe confluence — 210.0 mg/l |

So the stretch maxima fell from 2022 to 2025 (Haryana 206 → 108;
Punjab 210 → 115) while the class stayed Priority I — but maxima are
single-reading values and swing wildly year to year (see "PRS station
maxima are volatile"), so that fall is not read here as a trend. The
2024 station maxima (Annexure XIV) already exceed the 2025 stretch
maxima at the worst point: 4162 hit **142 mg/l in 2024**, above its
115 mg/l 2022–23 maximum.

### PRS station maxima per station (BOD mg/l)

2022 = PRS 2022 Annexure I (2019 + 2021 data); 2022–23 = PRS 2025
Annexure II; 2024 = PRS 2025 Annexure XIV. Every 2024 value below
matches the NWMP 2024 BOD maximum for the same station exactly — a
clean cross-check of the bulletin parse. "—" = station not listed in
that annexure.

| GHA | NWMP | 2022 | 2022–23 | 2024 |
|---|---|---|---|---|
| GHA-01 | 30014 | 13.0 | 17 | 18 |
| GHA-02 | 1885 | 7.5 | 6 | 34 |
| GHA-03 | 1023 | 24.0 | 13 | 11 |
| GHA-04 | 4162 | 210.0 | 115 | 142 |
| GHA-05 | 30015 | 25.0 | 31 | 87 |
| GHA-06 | 1295 | 50.0 | 32 | 19 |
| GHA-07 | 1698 | 43.0 | 29 | 19 |
| GHA-08 | 1702 | 33.0 | 20 | 14 |
| GHA-09 | 1701 | 38.0 | 22 | 18 |
| GHA-10 | 30016 | 25.0 | 34 | 34 |
| GHA-11 | 1699 | 22.0 | 20 | 15 |
| GHA-12 | 1700 | 27.0 | 24 | 22 |
| GHA-13 | 1473 | 42.0 | 25 | 24 |
| GHA-14 | 4159 | 59.0 | 22 | 21 |
| GHA-15 | 4160 | 66.0 | 29 | 24 |
| GHA-16 | 1884 | 60.0 | 108 | 72 |
| GHA-17 | 1024 | 46.0 | 25 | 25 |
| GHA-18 | 1703 | 41.0 | 32 | 27 |
| GHA-19 | 1026 | 60.0 | 32 | 36 |
| GHA-20 | 30018 | 206.0 | 7 | 19 |
| GHA-21 | 1705 | 60.0 | 14 | 11 |
| GHA-22 | 1704 | 64.0 | 15 | 14 |
| GHA-23 | 30019 | 21.0 | 14 | 11 |
| GHA-24 | 1025 | 56.0 | 59 | 47 |
| GHA-25 | 30017 | 19.0 | 10 | 11 |
| GHA-26 | 1887 | 70.0 | 30 | 16 |
| GHA-27 | 30020 | 94.0 | 22 | 10 |
| GHA-28 | 30021 | — | — | — |

GHA-28 (30021, Rajasthan) appears in **no** PRS annexure in either
edition — the only station in the file with no PRS maximum at all.

## Headline numbers (NWMP 2024 unless stated)

- **Worst by BOD (2024 annual mean): GHA-04 Sukhana Choe confluence,
  Mubarakpur — 109.1 mg/l** (n=12, range 84–142). Next: GHA-05
  Mubarakpur 36.8 (n=4, 16–87); GHA-16 Kala Amb D/S Markanda 34.3
  (n=7, 14–72); GHA-10 Tiwana 25.0 (n=4, 18–34); GHA-18 Moonak 21.3
  (n=12, 10–27); GHA-15 D/S Sagarpara 20.7 (n=12, 17–24); GHA-17
  D/S Saraswati 19.8 (n=12, 15–25); GHA-13 Ratanheri 19.2 (n=11,
  16–24). **All 28 stations exceed the 3 mg/l bathing criterion on
  annual mean** (lowest: GHA-25 Sirsa–Dabwali Road, 6.5 mg/l, n=4).
  The 109.1 mean alone is 36× the criterion; the 142 maximum is 47×.
- **Worst by BOD maximum (2024): GHA-04 — 142 mg/l**; then GHA-05
  87; GHA-16 72; GHA-24 Gh-1 Sirsa 47; GHA-19 Gh-2 Chandarpur 36;
  GHA-02 D/S Surajpur and GHA-10 Tiwana 34 each.
- **Worst by FC (2024 median, defensible readings): GHA-04 —
  120,000 MPN/100 ml** (n=12, range 94,000–170,000; 48× the 2,500
  criterion). Next: GHA-27 Ottu Weir 33,000 (n=4); GHA-01 Parwanoo
  D/S 31,000 (n=4); GHA-26 before Ottu Weir 8,800 (n=10); GHA-24
  Gh-1 Sirsa 7,900 (n=10); GHA-18 Moonak 5,800 (n=12); GHA-19 Gh-2
  Chandarpur 5,000 (n=12). **19 of the 26 stations with a usable FC
  median exceed 2,500**; the 7 that meet it are GHA-02 (500),
  GHA-16 (1,000), GHA-25 (945), GHA-03 (1,700), GHA-21 (1,700),
  GHA-22 (2,150) and GHA-23 (2,300). GHA-05/GHA-10 medians are
  withheld (see below) and are NOT counted in either group.
- **Worst by FC maximum (2024, defensible): GHA-01 Parwanoo D/S —
  210,000 MPN/100 ml** (n=4; 84× the criterion). Next: GHA-04
  170,000; GHA-25 54,000; GHA-20 43,000; GHA-27 36,000.
- **Lowest DO (2024 annual minimum): 0.3 mg/l at GHA-16 Kala Amb
  D/S Markanda, GHA-02 D/S Surajpur and GHA-04 Sukhana Choe
  confluence** — near-anoxic at the worst points. Next: 0.5 at
  GHA-10 Tiwana; 1.8 at GHA-05 Mubarakpur; 2.0 at GHA-14/GHA-15
  (Rasouli); 2.1 at GHA-13 Ratanheri and GHA-18 Moonak. **17 of 28
  stations fall below the 4 mg/l DO criterion on their annual
  minimum.** The 11 that stay at or above 4.0 are GHA-01 (6.0),
  GHA-03 (5.1), GHA-19 (5.5), GHA-21 (5.0), GHA-22 (4.0), GHA-23
  (4.0), GHA-24 (5.4), GHA-25 (4.0), GHA-26 (5.5), GHA-27 (4.0) and
  GHA-28 (4.8).
- **pH:** every station stays within the 6.5–8.5 bathing range all
  year. Lowest pH minimum: GHA-02, 6.58. Highest pH maximum: GHA-27,
  8.5 (exactly at the limit); GHA-28, 8.45.
- **COD (2024 annual mean, the industrial-effluent signal):**
  GHA-04 321.3 mg/l (n=12, range 126–395); GHA-16 160.0 (n=7,
  80–296); GHA-18 99.2; GHA-05 97.8 (n=4); GHA-15 94.5; GHA-17 90.1;
  GHA-13 87.5; GHA-07 86.6; GHA-12 85.8. The COD peak sits at the
  same station as the BOD/FC peaks — the Sukhana Choe confluence —
  not at the Kala Amb industrial belt (whose station, GHA-16, is
  second).
- **Conductivity / TDS:** highest at GHA-04 (conductivity
  2,583–3,448 umho/cm; TDS 1,681–2,243 mg/l), then GHA-28
  (2,640 / 1,650 — single sample) and GHA-16 (408–3,430 / 232–1,878).
- Sample sizes (BOD n): n=12 for 17 stations; n=11 for GHA-13;
  n=10 for GHA-21; n=7 for GHA-16; n=4 for the seven 30xxx stations
  (GHA-01, GHA-05, GHA-10, GHA-20, GHA-23, GHA-25, GHA-27); n=1 for
  GHA-28.

## Worst station

- **By BOD (2024 annual mean and maximum): GHA-04, Sukhana Choe
  confluence, Mubarakpur** — mean 109.1 mg/l (n=12, 84–142), DO
  minimum 0.3, COD mean 321.3, FC median 120,000, TC median 350,000.
  It is the worst station in the file on BOD, COD, conductivity, TDS
  and FC median simultaneously, and the driver of the Punjab PRS
  stretch maximum in both 2022 (210.0) and 2025 (115).
- **By FC maximum: GHA-01, Parwanoo D/S, Amravati** — 210,000
  MPN/100 ml (n=4, median 31,000), at the upstream end of the river.
  Its BOD is comparatively modest (mean 7.1, max 18) — a faecal
  hotspot, not an organic-load hotspot.
- **By DO: GHA-16, GHA-02 and GHA-04 tied** — annual minimum 0.3
  mg/l.

## Worst stretch — two state stretches, both Priority I

| Stretch | PRS 2022 | PRS 2025 (current) |
|---|---|---|
| **Haryana: Parwanoo D/S, Amravati to Ottu Weir** (2022 name: "Bhagwanpur to Surajpur; along Kala Amb, along Chandrapura, along Sirsa") | **I**, max BOD 206.0 mg/l (stn 30018) | **I**, max BOD **108 mg/l** (2022–23; stn 1884) |
| **Punjab: D/S Parwanoo to D/S Sardulgarh** (2022 name: "Mubarakpur to Sardulgarh") | **I**, max BOD 210.0 mg/l (stn 4162) | **I**, max BOD **115 mg/l** (2022–23; stn 4162) |

Both stretches are Priority I in both editions — the highest CPCB
tier, BOD > 30 mg/l — and both survived the PRS 2025 cut that left
only 37 Priority I stretches nationally. State the two stretches
separately: they have different names, different driving stations and
different maxima. The 2024 NWMP data adds a live footnote: the worst
2024 reading anywhere on the river (142 mg/l at GHA-04) already
exceeds the Punjab stretch's 2025 maximum (115 mg/l).

## The 2013–2024 two-point comparison (mean vs mean only)

15 stations match between CPCB's 2013 Medium & Minor River data and
NWMP 2024 by BOTH station code and station name. Both publications
report annual means, so the comparison is mean-vs-mean — but the 2013
page states no sample size and no sampling frequency, and the two
figures come from different publications 11 years apart, so this is a
two-point comparison with a caveat, not a monitored trend. `bod_trend`
uses the file-wide vocabulary (improving / worsening / stable, with
|change| < 5% = stable). DO and FC are NOT compared across the two
years: 2013 reports DO and FC *means* while 2024 reports DO *minimum*
and FC *median* — different statistics, not comparable.

| GHA | NWMP | BOD mean 2013 | BOD mean 2024 | Change | Trend |
|---|---|---|---|---|---|
| GHA-03 | 1023 | 9.7 | 8.0 | −17.5% | improving |
| GHA-06 | 1295 | 11.3 | 14.5 | +28.3% | worsening |
| GHA-07 | 1698 | 13.0 | 16.8 | +29.2% | worsening |
| GHA-08 | 1702 | 14.8 | 11.6 | −21.6% | improving |
| GHA-09 | 1701 | 20.3 | 16.0 | −21.2% | improving |
| GHA-11 | 1699 | 16.5 | 12.8 | −22.4% | improving |
| GHA-12 | 1700 | 24.8 | 17.4 | −29.8% | improving |
| GHA-13 | 1473 | 23.5 | 19.2 | −18.3% | improving |
| GHA-17 | 1024 | 23.8 | 19.8 | −16.8% | improving |
| GHA-18 | 1703 | 24.3 | 21.3 | −12.3% | improving |
| GHA-19 | 1026 | 15.0 | 10.3 | −31.3% | improving |
| GHA-21 | 1705 | 21.5 | 8.5 | −60.5% | improving |
| GHA-22 | 1704 | 26.0 | 10.3 | −60.4% | improving |
| GHA-24 | 1025 | 13.0 | 12.1 | −6.9% | improving |
| GHA-26 | 1887 | 18.0 | 8.7 | −51.7% | improving |

13 of 15 improving, 2 worsening (Bankarpur and Chhatbir, both in the
Derabassi reach). The largest falls are at the two Sardulgarh stations
(−60%) and before Ottu Weir (−52%) — but read with the caveat above,
and note that even the "most improved" stations still sit 2–3× above
the 3 mg/l criterion on their 2024 means (GHA-21 8.5, GHA-22 10.3,
GHA-26 8.7). Two 2013 values carry extra weakness: GHA-26's 2013 mean
is a single value (min = max = 18, i.e. effectively one sample), and
the 2013 rows for GHA-24/GHA-19 publish BOD only (DO/pH/FC/TC blank
on the page). The 2013 FC *means* (e.g. 31,750 at GHA-22, 28,250 at
GHA-17, 25,250 at GHA-12) are recorded in
`raw/cpcb2013_ghaggar_excerpt.txt` but never compared with the 2024
FC *medians*.

**Max-vs-mean is not a trend, and is never presented as one here.**
The 2024 maxima (e.g. 142 at GHA-04) are compared only with other
maxima (PRS Annexures I/II/XIV); the 2013 comparison uses means only.

### The 2013 station 1884 — code/name conflict, no value used

The 2013 page lists code **1884** as "RIVER GHAGGAR AT D/S OF
SURAJPUR" with BOD min 5.8 / max 62 / **mean 33.9 mg/l**. But NWMP
2024 names 1884 "Kala Amb D/S Markanda" (mean 34.3, max 72) and 1885
"D/S of Surajpur" (mean 7.1, max 34) — and the 2012 data names 1885
"D/S of Surajpur" (BOD 3.1). So the 2013 row's *code* matches the 2024
Kala Amb station while its *name* matches the 2024 Surajpur station,
and its numbers (mean 33.9, max 62) resemble the Kala Amb profile far
more than Surajpur's. The conflict cannot be resolved from the page
alone, so **no 2013 value is used for either GHA-16 (1884) or GHA-02
(1885)**; both are 2024 snapshots. The row is preserved verbatim in
`raw/cpcb2013_ghaggar_excerpt.txt`.

Consequence for the record: the verification pass's "2013 BOD annual
means up to 26.0 mg/l (D/S Sardulgarh)" misses this row — among all 18
2013 Ghaggar rows the highest mean is the disputed 33.9; among the 15
cleanly matched stations the highest is 26.0 at GHA-22 (D/S
Sardulgarh), as the pass said.

### Which 2013 stations have no 2024 match (and vice versa)

2013 Ghaggar stations with no 2024 counterpart: 1718 (entering
Rajasthan near RD 629, BOD mean 0.8) and 1719 (D/S Hanumangarh, BOD
mean 1.7) — replaced in 2024 by the single-sample GHA-28 (30021).
2024 stations with no 2013 counterpart (hence 2024 snapshots): the
seven 30xxx stations (GHA-01, GHA-05, GHA-10, GHA-20, GHA-23, GHA-25,
GHA-27) and the five 41xx stations (GHA-04, GHA-14, GHA-15) plus
GHA-16/GHA-02 (1884/1885, excluded per above) — 13 rows in all.

## The 30015/30016 coliform figures are withheld

Stations GHA-05 (NWMP 30015, Mubarakpur) and GHA-10 (NWMP 30016,
Tiwana village) have **blank `fc_latest` / `fs_latest` / `fc_2024` /
`fs_2024`** in the CSV. This is deliberate, per the task instruction
to re-read both rows directly in the PDF before using any FC figure
for them. Both rows were re-read in three places — the NWMP 2024
bulletin physicochemical/bacteriological tables (bbox parse +
`-layout` text) and the CPCB Medium & Minor River NWMP-2024 summary
PDF — and all three agree on the printed figures:

| Station | FC (n=4): min / max / median / std | TC (n=4): min / max / median / std | FS (n=2): min / max / median / std |
|---|---|---|---|
| 30015 Mubarakpur | 1,700,000 / 110,000,000 / **38,500,000** / 46,137,358 | 4,600,000 / 350,000,000 / **53,500,000** / 159,454,821 | 54,000 / 130,000 / **92,000** / 53,740 |
| 30016 Tiwana | 48,000 / 1,600,000,000 / **18,350,000** / 794,038,599 | 1,600,000 / 1,600,000,000 / **18,350,000** / 793,772,370 | 17,000 / 24,000 / **20,500** / 4,950 |

These are **not used** — not as medians, not as maxima, not
"corrected" — for five reasons:

1. **30016's FC and TC are identical** — same median (18,350,000)
   and same maximum (1,600,000,000). Two independently measured
   coliform groups do not return identical medians and maxima; that
   is a copy error signature in the source table.
2. **FC/FS ratios are impossible**: ~400:1 at 30015 (38.5M vs
   92,000) and ~900:1 at 30016 (18.35M vs 20,500). Typical FC/FS
   ratios in this file are under 10:1 (e.g. GHA-01: 31,000 vs 2,000;
   GHA-24: 7,900 vs 3,650).
3. **The maxima (1.1 and 1.6 billion MPN/100 ml) exceed any
   plausible MPN dilution series** and sit 3–4 orders of magnitude
   above every other station's maximum in the same table (next
   highest defensible FC max: 210,000 at GHA-01).
4. **n=4 with a 33,000× min–max spread** at 30016 (48,000 to
   1.6 billion) — not a sampling distribution, a data fault.
5. **Neighbouring stations' FC medians are 1,700–3,800** (GHA-03,
   GHA-06, GHA-07, GHA-08, GHA-09, GHA-11, GHA-12, GHA-13) — the
   withheld medians are roughly 5,000–10,000× higher with no corresponding BOD
   signal (BOD means 36.8 and 25.0, high but not 10,000× anything).

The figures appear **identically in both CPCB publications** (the
NWMP 2024 bulletin and the Med/Min summary PDF), so this is
corruption in CPCB's source table, not a text-extraction artefact of
one file — the verification pass's "apparent extraction artefacts"
wording is corrected here. The bbox-anchored parse independently
assigned the same numbers (it missed only 30016's two 1.6-billion
maxima, which fall outside its anchor window; the `-layout` text has
them). A ÷1,000 "correction" would make 30015's FC/TC plausible
(38,500 / 53,500) but does **not** fix 30016 (FC ≡ TC persists), so
no corrected values are used either. The FS medians on the same two
rows (92,000 and 20,500, n=2) are withheld on the same reasoning —
they sit on demonstrably corrupt rows and the 92,000 is 46× the next
highest FS median in the file (GHA-26, 4,300).

What IS used for GHA-05/GHA-10: their BOD means (36.8 / 25.0),
ranges (16–87 / 18–34), DO minima (1.8 / 0.5), pH ranges, COD means
(97.8 / 75.8), conductivity, turbidity and TDS — all of which parse
consistently across both PDFs and whose BOD maxima (87 / 34) match
PRS 2025 Annexure XIV exactly.

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH =
published range only (no annual mean). FC / FS / TC = median
MPN/100 ml (n). "—" = not published. "W" = withheld (see above).
BOD minima of exactly 1.0 are a reporting floor — read as "≤1.0".
Temp is blank for the five old Haryana stations (1025/1026/1884/1885/
1887 — the bulletin publishes no temperature for them in 2024);
turbidity is blank for GHA-24/GHA-19/GHA-26 and GHA-28.

| Code | Station (short) | BOD mean (range, n) | DO min–max | pH range | FC median (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| GHA-01 | Parwanoo D/S | 7.1 (1.6–18, n=4) | 6.0–6.8 | 7.9–8.2 | 31000 (n=4) | 2000 (n=2) | 190000 (n=4) |
| GHA-02 | D/S Surajpur | 7.1 (2–34, n=12) | 0.3–7.6 | 6.58–8.08 | 500 (n=5) | 100 (n=5) | 1500 (n=5) |
| GHA-03 | Mubarakpur Rest House | 8.0 (7–11, n=12) | 5.1–8.4 | 7.1–7.8 | 1700 (n=12) | — | 21000 (n=12) |
| GHA-04 | Sukhana Choe confl. | 109.1 (84–142, n=12) | 0.3–2.3 | 7.1–7.9 | 120000 (n=12) | — | 350000 (n=12) |
| GHA-05 | Mubarakpur | 36.8 (16–87, n=4) | 1.8–3.9 | 7.7–8.2 | W | W | W |
| GHA-06 | Bankarpur | 14.5 (12–19, n=12) | 3.1–4.9 | 7.2–8.0 | 3400 (n=12) | — | 24000 (n=12) |
| GHA-07 | D/S Chhatbir | 16.8 (13–19, n=12) | 2.8–4.2 | 7.2–7.9 | 3400 (n=12) | — | 24000 (n=12) |
| GHA-08 | U/S Jharmal | 11.6 (8–14, n=12) | 3.8–4.8 | 7.3–7.7 | 2600 (n=12) | — | 22000 (n=12) |
| GHA-09 | D/S Jharmal | 16.0 (13–18, n=12) | 2.8–3.9 | 7.2–7.7 | 3400 (n=12) | — | 24000 (n=12) |
| GHA-10 | Tiwana | 25.0 (18–34, n=4) | 0.5–2.5 | 7.6–7.99 | W | W | W |
| GHA-11 | U/S Dhakansu | 12.8 (12–15, n=12) | 3.6–4.2 | 7.3–7.8 | 2600 (n=12) | — | 22000 (n=12) |
| GHA-12 | D/S Dhakansu | 17.4 (14–22, n=12) | 2.7–4.0 | 7.2–7.7 | 3400 (n=12) | — | 28000 (n=12) |
| GHA-13 | Ratanheri | 19.2 (16–24, n=11) | 2.1–3.5 | 7.4–7.9 | 3800 (n=11) | — | 28000 (n=11) |
| GHA-14 | U/S Sagarpara | 17.3 (13–21, n=12) | 2.0–3.5 | 7.4–8.0 | 3800 (n=12) | — | 28000 (n=12) |
| GHA-15 | D/S Sagarpara | 20.7 (17–24, n=12) | 2.0–3.1 | 7.3–7.9 | 4600 (n=12) | — | 31500 (n=12) |
| GHA-16 | Kala Amb D/S Markanda | 34.3 (14–72, n=7) | 0.3–2.8 | 6.74–7.94 | 1000 (n=5) | 200 (n=5) | 3300 (n=5) |
| GHA-17 | D/S Saraswati | 19.8 (15–25, n=12) | 2.8–3.6 | 7.4–7.8 | 3900 (n=12) | — | 31500 (n=12) |
| GHA-18 | Moonak | 21.3 (10–27, n=12) | 2.1–3.3 | 7.4–8.0 | 5800 (n=12) | — | 35000 (n=12) |
| GHA-19 | Gh-2 Chandarpur | 10.3 (7–36, n=12) | 5.5–5.9 | 7.5–8.2 | 5000 (n=12) | 2650 (n=12) | 10300 (n=12) |
| GHA-20 | Chandrapur Siphon | 8.3 (1–19, n=4) | 3.5–6.7 | 7.5–7.9 | 2600 (n=4) | 345 (n=2) | 27000 (n=4) |
| GHA-21 | U/S Sardulgarh | 8.5 (7–11, n=10) | 5.0–6.9 | 7.3–8.0 | 1700 (n=10) | — | 21000 (n=10) |
| GHA-22 | D/S Sardulgarh | 10.3 (8–14, n=12) | 4.0–6.7 | 7.3–8.0 | 2150 (n=12) | — | 21000 (n=12) |
| GHA-23 | Sardulgarh | 6.8 (3–11, n=4) | 4.0–6.0 | 7.6–7.8 | 2300 (n=4) | 34 (n=2) | 8650 (n=4) |
| GHA-24 | Gh-1 Sirsa–Dabwali Rd | 12.1 (7–47, n=12) | 5.4–5.8 | 7.5–8.3 | 7900 (n=10) | 3650 (n=10) | 19500 (n=10) |
| GHA-25 | Sirsa–Dabwali Rd | 6.5 (3–11, n=4) | 4.0–6.1 | 7.18–8.0 | 945 (n=4) | 1220 (n=2) | 48450 (n=4) |
| GHA-26 | Before Ottu Weir | 8.7 (7–16, n=12) | 5.5–5.8 | 7.5–8.0 | 8800 (n=10) | 4300 (n=10) | 21000 (n=10) |
| GHA-27 | Ottu Weir | 7.0 (4–10, n=4) | 4.0–6.8 | 7.6–8.5 | 33000 (n=4) | 405 (n=2) | 52500 (n=4) |
| GHA-28 | Sirsa–Hanumangarh Rd | 9.0 (9–9, n=1) | 4.8–4.8 | 8.45–8.45 | 9300 (n=1) | 920 (n=1) | 49000 (n=1) |

COD (annual mean mg/l, n, range) — in the per-row `source` strings;
summarised here because COD is the best industrial-effluent signal:

| Code | COD mean (range, n) | Conductivity min–max umho/cm | Turbidity min–max mg/l | TDS min–max mg/l |
|---|---|---|---|---|
| GHA-01 | 27.5 (5–75, n=4) | 400–564 | 7–214 | 264–330 |
| GHA-02 | 42.3 (16–180, n=12) | 210–584 | 1–16.48 | 118–334 |
| GHA-03 | 38.8 (34–44, n=12) | 465–531 | 410–540 | 298–347 |
| GHA-04 | 321.3 (126–395, n=12) | 2583–3448 | 310–470 | 1681–2243 |
| GHA-05 | 97.8 (57–171, n=4) | 662–965 | 2–43 | 360–532 |
| GHA-06 | 82.7 (62–96, n=12) | 797–914 | 430–490 | 518–597 |
| GHA-07 | 86.6 (68–99, n=12) | 827–947 | 400–530 | 538–617 |
| GHA-08 | 61.8 (49–75, n=12) | 610–910 | 350–460 | 396–514 |
| GHA-09 | 83.8 (71–99, n=12) | 751–880 | 370–470 | 491–571 |
| GHA-10 | 75.8 (59–83, n=4) | 799–1107 | 3.47–167 | 456–634 |
| GHA-11 | 62.5 (54–84, n=12) | 635–740 | 210–400 | 413–481 |
| GHA-12 | 85.8 (73–102, n=12) | 832–974 | 310–450 | 543–635 |
| GHA-13 | 87.5 (78–106, n=11) | 915–1029 | 300–410 | 597–669 |
| GHA-14 | 81.4 (65–98, n=12) | 831–991 | 290–380 | 65–647* |
| GHA-15 | 94.5 (84–107, n=12) | 951–1131 | 330–410 | 621–738 |
| GHA-16 | 160.0 (80–296, n=7) | 408–3430 | 4.29–21.46 | 232–1878 |
| GHA-17 | 90.1 (69–111, n=12) | 914–1081 | 310–410 | 597–704 |
| GHA-18 | 99.2 (89–116, n=12) | 991–1191 | 330–460 | 645–773 |
| GHA-19 | 58.5 (36–71, n=12) | 468–704 | — | 302–456 |
| GHA-20 | 28.8 (5–50, n=4) | 598–1020 | 1–9 | 364–610 |
| GHA-21 | 44.9 (37–54, n=10) | 403–523 | 30–70 | 263–338 |
| GHA-22 | 54.8 (45–67, n=12) | 493–710 | 40–110 | 321–460 |
| GHA-23 | 26.0 (16–32, n=4) | 555–1109 | 2–80 | 262–600 |
| GHA-24 | 52.3 (47–68, n=12) | 704–1310 | — | 456–854 |
| GHA-25 | 27.0 (16–43, n=4) | 542–993 | 2–74 | 316–540 |
| GHA-26 | 55.5 (47–62, n=12) | 636–820 | — | 412–532 |
| GHA-27 | 28.8 (16–47, n=4) | 481–946 | 3–169 | 304–602 |
| GHA-28 | 27.0 (27–27, n=1) | 2640–2640 | — | 1650–1650 |

\* GHA-14's TDS minimum of 65 mg/l is as printed in the bulletin
(layout text confirms "65 647"); it is almost certainly a misprint
(neighbours 597–738), so the range is carried as printed with this
flag and is not relied on for anything.

## Cross-checks

- **Parser vs layout text.** The bbox-anchored parse
  (`parse_nwmp2024_ghaggar.py`, adapted from the Gandak parser, run
  29 Nov 2026: 2,066 phys txt rows / 2,054 bbox phys rows; 1,904 bect
  txt rows / 1,904 bbox bect rows; kept 28 Ghaggar rows) was checked
  cell by cell against the `-layout` text lines for all 28 stations
  (excerpts in `raw/`). Every number in the CSV matches the layout
  line, e.g. GHA-04's phys line reads "12 41 0.3 2.3 7.1 7.9 12 84
  142 109.1 18.7 1.8 12 126 395 321.3 69.9 2583 3448 310 470 1681
  2243" — temp 12/41, DO 0.3/2.3, pH 7.1/7.9, BOD n=12 min 84 max
  142 mean 109.1 std 18.7 Z-score 1.8, COD n=12 126/395 mean 321.3
  std 69.9, conductivity 2583/3448, turbidity 310/470, TDS 1681/2243.
  Two parser artefacts were caught and handled by hand: (i) the
  parser's `name_raw` for several stations prepends the previous
  station's trailing words (e.g. 1025: "GUJARAT (RAJASTHAN AND
  GUJARAT) RIVER GHAGGAR GH-1 AT ROAD BRDG. SIRSA") — the CSV uses
  clean names from the layout text; (ii) the bbox parse missed
  30016's two 1,600,000,000 maxima (see the 30015/30016 section) —
  those values are recorded in NOTES from the layout text, not used.
- **Med/Min summary PDF vs bulletin.** All 28 stations' BOD maxima
  and DO minima agree exactly between the two CPCB documents (e.g.
  4162: BOD 84–142, DO 0.3–2.3 in both; 30015: BOD 16–87, DO 1.8–3.9
  in both; 1884: BOD 14–72, DO 0.3–2.8 in both). The Med/Min PDF
  also confirms the 30015/30016 FC/TC figures are printed in CPCB's
  own summary table, not an extraction artefact.
- **PRS Annexure XIV vs bulletin.** All 27 Ghaggar stations listed
  in PRS 2025 Annexure XIV carry 2024 BOD maxima identical to the
  NWMP 2024 bulletin maxima (see the PRS station-maxima table above).
  GHA-28 is absent from Annexure XIV, as from every PRS annexure.
- **Bect-code match.** The parser matches bacteriological rows to
  physicochemical rows by (lat, lon); for all 28 stations the bect
  table's own station code equals the phys code — including the two
  stations that share one published point (1026 / 30018), whose
  values are nonetheless distinct (BOD means 10.3 vs 8.3; FC medians
  5,000 vs 2,600).
- **PRS 2022 Annexure I vs Table 11/25.** The stretch maxima (206.0
  Haryana, 210.0 Punjab) equal the highest station maxima in the
  annexure (30018: 206.0; 4162: 210.0) — internally consistent.

## The Markanda is a separate river (trap — do not merge)

- PRS 2022, Table 11: Markanda "ALONG NARAINGARH", max BOD **29.0
  mg/l, Priority II** — a separate entry from the Ghaggar's 206.0.
- PRS 2025: Markanda "FROM U/S KALA AMB TO NARAINGARH", max BOD
  **99 mg/l (2022–23), Priority I** (Annexure I; station maxima:
  30008 Kala Amb U/S 8, 30007 Naraingarh 99). It rose a class between
  editions; it is still not the Ghaggar.
- The historic extremes — Markanda at Kala Amb D/S **590 mg/l** (CPCB
  PRS criteria/status document, Jan 2010) and **1,025 mg/l** (CPCB
  "Status of Water Quality in India 2010/2011"; 535 mg/l in 2011) —
  are for the **Markanda tributary at Kala Amb**, NOT the Ghaggar main
  stem, and must never be quoted as Ghaggar BOD. (Current Markanda
  sampling, HPSPCB ATR, NGT OA 515/2022, Jan 2026: BOD 16.0 mg/l at
  Kala Amb entry into Haryana; Jattanwala Nallah BOD 135 mg/l; Markanda
  BOD 18 after the confluence, 25 re-entering Haryana at Kurukshetra,
  28 before the Ghaggar confluence at Kaithal — via the verification
  pass.)
- The Markanda joins the Ghaggar at Kaithal (Haryana). GHA-16 (NWMP
  1884, "Kala Amb D/S Markanda") is a Ghaggar main-stem station
  *downstream* of that confluence — its values belong to the Ghaggar
  file; the Markanda's own stations (1871, 2624, 2625, 30007, 30008…)
  do not.
- The Haryana MPR Feb 2025 §XIII(a) lists the Markanda as a
  tributary row (60.15 MLD, BOD 23 mg/l, FC 45,000 at Bhagal Bridge),
  not a drain — same treatment here.

## Haryana MPR Feb 2025 §XIII(b) — the 23-point river gradient (NOTES only)

HSPCB monthly sampling, before/after each drain confluence (flow in
MLD, BOD in mg/l; FC published only from point 15 on). Read directly
from the MPR PDF for this file; the verification pass's summary is
confirmed and extended. The river enters Haryana nearly clean and
degrades stepwise at each drain:

| # | Point | Flow (MLD) | BOD | FC |
|---|---|---|---|---|
| 1 | HP border (Morni) | 110 | 4.8 | — |
| 2 | Before Kaushalya River | 400.00 | 5.8 | — |
| 3 | After Kaushalya (NWMP 1885) | 470.00 | 5.0 | — |
| 4 | U/S STP Sec-28 discharge, Kakrali | 520.50 | 8.0 | — |
| 5 | D/S STP Sec-28 discharge | 529.00 | 7.0 | — |
| 6 | Before Ambala Drain | 122.50 | 13.0 | — |
| 7 | After Ambala Drain | 154.03 | 20 | — |
| 8 | Before Ghail Drain, Samaspur | 154.03 | 9.2 | — |
| 9 | After Ghail Drain | 171.98 | 16.0 | — |
| 10 | Before Markanda (Chiali) | 39.00 | 18 | — |
| 11 | After Markanda (Dhandota) | 99.15 | 21 | — |
| 12 | Before Cheeka Drain | 99.15 | 19 | — |
| 13 | After Cheeka Drain | 113.65 | 20 | — |
| 14 | Before Sagarpara Drain (Rasoli) | 0.00 | 18 | — |
| 15 | After Sagarpara Drain | 0.00 | 20 | 65,000 |
| 16 | Before Kaithal Drain (Khanauri) | 0.00 | 22 | 65,000 |
| 17 | After Kaithal Drain | 39.25 | 23 | 58,000 |
| 18 | Before Ratia discharge | 711.00 | 22 | 28,000 |
| 19 | After Ratia discharge | 715.00 | 23 | 12,000 |
| 20 | Before Jakhal discharge | 725.00 | 20 | 25,000 |
| 21 | After Jakhal discharge | 728.00 | 21 | 12,000 |
| 22 | Before Ellenabad STP discharge | 0.00 | 18 | 22,000 |
| 23 | After Ellenabad STP discharge | 2.00 | 21 | 18,000 |

Notes on this table: the flow column is erratic (110 → 529 → 122.5 →
154 → 39 → 99 → 0.00 → 711…) — flows are point-in-time gaugings at
different dates/reaches, not a conserved downstream series, so only
the BOD steps are quoted as a gradient story (4.8 at the border → 20
after Ambala Drain → 21 after Markanda → 23 after Kaithal Drain).
The 0.00 flows at points 14–16 and 22 are as printed (the Sagarpara
drain itself is listed at 0.00 MLD in §XIII(a) too). These are HSPCB
snapshot readings, not NWMP annual statistics — they never enter a
cell.

§XIII(a) drain table (same MPR, read directly): 12 drains — STP
Sec-28 Panchkula 12 MLD / BOD 8.5; MDC Drain 45 / 92; Singh Nallah
Choe 60 / 102; Ambala Drain 31.53 / 110; Ghail Drain 17.95 / 80;
Markanda River 60.15 / 23 / FC 45,000; Cheeka Drain 14.5 / 20 /
42,000; Sagarpara Drain 0.00 / 22 / 58,000; Kaithal Drain 39.25 / 22 /
42,000; Ratia 4.00 / 23 / 25,000; Jakhal 3.00 / 10 / 2,200; Ellenabad
STP 2.00 / 18 / 18,000. (Rows 1 and 6 were flagged as scrambled in
the verification pass; the direct read gives the same numbers — STP
Sec-28's "12" and "8.50" sit on adjacent wrapped lines, and
Markanda's "60.15 / 23 / 45000" reads cleanly. FC values for rows 1–5
were not legibly extracted in the verification pass and are not used
here either — the direct read confirms rows 2–5 carry no FC figure in
the table.)

## Coordinate caveats (used as published — Kosi/Gandak precedent)

- **GHA-17 (NWMP 1024), 100m D/S Saraswati confluence:** published
  (29.847462, 75.1056852) sits ~110 km south-west of the Saraswati
  confluence near Patiala (expected ~30.3N, 76.1E), in the Sardulgarh
  area. Either a digit error in the published longitude (75.106 vs
  76.106) or a misassigned point. Used as published; the downstream
  order follows the station's name/geography, not the plotted point.
- **GHA-07 (NWMP 1698), D/S Chhatbir:** published (30.04228,
  76.802188) sits ~65 km south of Chhatbir near Zirakpur (~30.60N,
  76.79E). The published latitude looks misassigned. Used as
  published; ordered by name (upper Derabassi reach).
- **GHA-18 (NWMP 1703), Moonak:** published (29.8125, 76.8902) puts
  the station ~90 km east of Moonak town (~29.82N, 75.89E) — the
  published longitude looks like a digit swap (76.89 vs 75.89). Used
  as published.
- **GHA-19 / GHA-20 (NWMP 1026 / 30018)** share identical published
  coordinates (29.766164, 75.743274) and will plot on the same point.
  Their values are distinct per station; this is a CPCB coordinate
  duplication, not a file error.
- The remaining 23 stations' published coordinates are consistent
  with their names (spot-checked against town locations; e.g. GHA-28
  at 29.60094, 74.321751 sits on Hanumangarh town).

## Downstream order — how GHA-01…28 was fixed

By river geography (station names and known confluence sequence),
not by plotted points (three of which are suspect — see above).
Upstream → downstream: Parwanoo D/S → D/S Surajpur → Mubarakpur
Rest House → Sukhana Choe confluence → Mubarakpur → Bankarpur →
D/S Chhatbir → U/S Jharmal → D/S Jharmal → Tiwana → U/S Dhakansu →
D/S Dhakansu → Ratanheri (D/S Patiala Nadi) → Rasouli U/S Sagarpara
→ Rasouli D/S Sagarpara → Kala Amb D/S Markanda → D/S Saraswati
confluence → Moonak → Gh-2 Chandarpur Syphon → Chandrapur Siphon →
U/S Sardulgarh → D/S Sardulgarh → Sardulgarh → Gh-1 Sirsa–Dabwali
Road → Sirsa–Dabwali Road → Before Ottu Weir → Ottu Weir →
Sirsa–Hanumangarh Road. Two clusters are ordered by confluence
sequence where the sources give no finer resolution: the Derabassi
cluster (GHA-03…GHA-10, within ~15 km) and the Kaithal reach
(GHA-13…GHA-17, Ratanheri → Rasouli → Markanda confluence →
Saraswati confluence, within ~10 km). A coordinator checking the map
should expect GHA-17, GHA-07 and GHA-18 to plot away from their
named places (see "Coordinate caveats") and GHA-19/GHA-20 to plot on
one point — all flagged anomalies, not plotting bugs.

## Snapshots vs series

- 13 rows are **2024 annual snapshots** (no 2013 match): GHA-01,
  GHA-02, GHA-04, GHA-05, GHA-10, GHA-14, GHA-15, GHA-16, GHA-20,
  GHA-23, GHA-25, GHA-27, GHA-28. `bod_trend` and `bod_change_pct`
  are blank on these rows.
- 15 rows carry the **2013–2024 two-point comparison** (see above) —
  the only "trend" in the file, with its caveats attached. No
  per-year cells exist for 2013 (the schema's year columns start at
  2014) or for 2014–2023 (no data retrieved); `bod_2014`…`bod_2023`,
  `do_2014`…`do_2023`, `ph_*`, `fc_2021`…`fc_2023`, `fc_2025`,
  `fs_2025` are blank on every row.
- **PRS station maxima** (2022 Annexure I, 2025 Annexures II and XIV)
  are *maxima*, not annual means, and live in the `source` string
  only — never in a per-year cell. A maximum cannot be compared with
  an annual mean.
- **Haryana MPR gradient readings** (§XIII(b)) are single-date
  snapshot BODs, recorded in NOTES only — never in a cell.
- **NGT 2019 inspection values** (BOD 2–94, DO 0.3–7.6, FC
  200–340,000) are a dated event, recorded in NOTES only.

## Gaps

1. **No NWMP station in Himachal Pradesh.** The river rises in the
   Shivalik Hills near Dagshai/Parwanoo; the upstream-most station
   (GHA-01, Parwanoo D/S) sits at the HP–Haryana border. Water
   quality as the river leaves HP is monitored only from the border
   point on.
2. **GHA-28 is a single sample.** NWMP 30021 (Sirsa–Hanumangarh
   Road, Rajasthan) rests on n=1 for every 2024 statistic, and it
   appears in no PRS annexure in either edition. It is the weakest
   row in the file.
3. **No E. coli anywhere.** The NWMP 2024 bulletin publishes no
   E. coli column values for any Ghaggar station (all blank).
4. **No FS for 17 Punjab stations.** FS medians exist for all 9
   Haryana stations plus GHA-23 (34) and GHA-28 (920). Of the 18
   Punjab stations, 15 publish FC and TC only (GHA-03, GHA-04,
   GHA-06, GHA-07, GHA-08, GHA-09, GHA-11, GHA-12, GHA-13, GHA-14,
   GHA-15, GHA-17, GHA-18, GHA-21, GHA-22) and 2 more (GHA-05,
   GHA-10) have their FS withheld with their FC/TC (see above).
5. **No multi-year NWMP series in the file.** The 2013 means exist
   for 15 stations only; monthly NWMP data for 2014–2023 was not
   retrieved, so no genuine trend can be computed. The 2013 page
   itself states no sample sizes.
6. **The 2013 code 1884 conflict is unresolved** (see above) — no
   2013 value for GHA-16 or GHA-02.
7. **Three published coordinates are suspect** (GHA-17, GHA-07,
   GHA-18) and two stations share one published point (GHA-19/GHA-20)
   — see "Coordinate caveats". If CPCB corrects them, only those
   rows' lat/lon change; their values do not.
8. **No tributary WQ rows.** The Markanda, Kaushalya, Sukhna Choe,
   Saraswati and other tributaries/choes have NWMP stations, but they
   belong to their own river datasets (or, for the choes, to the
   drains layer), not this file; this file rows Ghaggar main-stem
   stations only.
9. **pH has no annual mean anywhere.** NWMP 2024 publishes only a
   min–max range for pH at all 28 stations; `ph_latest` is blank on
   every row by design, not by omission.
10. **BOD minima of 1.0 are a reporting floor.** Read as "≤1.0"
    (GHA-20's BOD minimum).
11. **GHA-14's TDS minimum (65 mg/l) is as printed and likely a
    misprint** (neighbours 597–738) — flagged, not relied on.
12. **PRS 2025 preface contradicts itself** (296 vs 279 stretches);
    296 is used, matching Annexure I and Rajya Sabha Q. 253.
