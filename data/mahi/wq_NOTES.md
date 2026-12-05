# Mahi — `water_quality.csv` — notes

## What this file is

25 rows, coded MHI-01…MHI-25 in downstream order: **17 main-stem NWMP
stations (MHI-01…MHI-17)**, **J-Point (MHI-18, the VECL effluent-channel
outfall in the estuary — EFFLUENT readings, not river water, all numeric
cells blank)**, and **7 tributary NWMP stations (MHI-19…MHI-25)**. By
state: 11 Gujarat, 9 Madhya Pradesh, 3 Rajasthan (Mahi Dam, Gammon
Bridge, D/S conf. with Chap), plus J-Point in Gujarat (Bharuch
district). The Mahi rises in Madhya Pradesh, flows through Rajasthan
(Banswara) and Gujarat, and meets the Gulf of Khambhat; MHI-17 (Mujpur)
is the downstream-most NWMP river station and MHI-18 (J-Point) is the
outfall in the estuarine zone below it.

- Main stem (MHI-01…17): Badnawar → Ranisingh → Rajapur Mataji
  Shivgarh → Bajna → Mahi Dam (Bhor Khera) → Gammon Bridge → D/S conf.
  with Chap → after conf. with Anas at Pardi → Kadana Dam → 500 m D/S
  Kadana Dam → Virpur → Sevalia → Dodka → Vasad → Umeta Bridge →
  Sherkhi / Sindhrot Bridge → Mujpur.
- Outfall (MHI-18): J-Point, downstream of Sarod village, Jambusar,
  Bharuch — where the 55 km Vadodara Enviro Channel (VECL) discharges
  into the Mahi estuary.
- Tributaries (MHI-19…25): Shivna at Ramghat, Jammer at Dholabad,
  Malei at Jaora, Chillar at Shajapur, Anas near Jhabua, Anas at Dahod
  (Kushalgarh), Panam at Lunawada.

**Anchor year is 2024, and every NWMP row is a snapshot, not a series**
(see "Snapshots vs series" below). `bod_earliest` = `bod_latest` = the
2024 annual mean BOD; `do_latest` = the 2024 annual **minimum** DO;
`ph_latest` is blank on every row because NWMP 2024 publishes only a
pH min–max range, no annual mean; `fc_latest` / `fs_latest` = the 2024
**median** faecal coliform / faecal streptococci where published.
`bod_trend` and `bod_change_pct` are blank on every row. Only the 2024
yearly cells are filled (`bod_2024`, `do_2024`, `fc_2024`, `fs_2024`);
all other year columns are blank.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bectological tables** (the deciding
   source for every NWMP cell). Local copies:
   `raw/wq_cpcb_nwmp2024_physicochemical.pdf` (+ `.txt`) and
   `raw/wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`). Parsed with
   `parse_nwmp2024_mah.py` (bbox-anchored parse, adapted from the
   Betwa/Tapi parser) → `nwmp2024_mahi_parsed.json` (24 rows), and
   cross-checked against a direct read of the `-layout` text. Programme
   home: cpcb.nic.in (NWMP). Every row's `source` names the NWMP
   station code and the year.
2. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2022"** — local copy `raw/wq_cpcb_prs_2022.pdf` (+
   `.txt`): state chapters (stretch priority + max BOD) and Annexure I
   (station max BOD, 2019 & 2021).
3. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2025" (September 2025, Version I)** — local copy
   `raw/wq_cpcb_prs_2025.pdf` (+ `.txt`): state tables (current
   stretches), Annexure II (station max BOD, 2022–23), Annexure XIV
   (station max BOD, 2024).
4. **Gujarat MPR November 2025** (NGT OA 673/2018, NMCG) — local
   copies `raw/gujarat_mpr_nov2025.pdf` (+ `.txt`), reused from the
   Tapi worker's raw files (same MPR series): section 12, Mahi
   — the 54-month Sevalia series (see "The Sevalia monthly series")
   and the Priority IV listing. The NMCG-hosted URL of this edition
   was not recorded when the file was obtained; the May 2022 edition
   of the same series is at
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/51_Gujarat%20MPR%20May%202022.pdf
   and carries the identical Sevalia table for its period.
5. **CPCB letter to the GPCB chairman, 17 December 2019**
   (CPCB member-secretary) — the 2015–18 J-Point non-compliance
   record and the 10 September 2019 monitoring, as reported by
   Counterview, "Central Gujarat industrial units discharge polluted
   wastewater, harming farms: CPCB" (January 2020),
   https://www.counterview.net/2020/01/central-gujarat-industrial-units.html?hl=en_IN
   — the letter itself was not retrieved; the figures are quoted from
   the article's verbatim excerpts and flagged as such in the J-Point
   source string.
6. **NGT Joint Committee 2nd report, OA 276/2022 (Rakesh Patel vs
   State of Gujarat)** — local copy
   `raw/ngt_joint_committee_2nd_report_oa276_2022.pdf`: GPCB monthly
   J-Point samples January–September 2022 (Table 2), the joint-team
   sample of 1 September 2022 (Table 1), VECL flow/pipeline facts.
   URL: https://www.greentribunal.gov.in/sites/default/files/news_updates/2nd%20Report%20of%20Joint%20committee%20in%20OA%20No.%20276%20of%202022%20(Rakesh%20Patel%20Vs%20State%20of%20Gujarat).pdf
7. **Paryavaran Suraksha Samiti (PSS) letters / Counterview reports**
   — J-Point spot samples 13 Aug 2019 (COD 1,078), 6 Sep 2019 (COD
   1,976), 28 May 2020 (COD 1,065; chloride 7,497; sulfate 1,473;
   NH3-N 232.96), and the December 2020 letter with Mahi river-water
   spot samples at Kareli/Dabka/Mujpur/Umaraya (COD 170, DO 2.93) and
   the tidal-backflow warning. All are private-lab single grab
   samples, recorded as spot readings, never as annual means:
   https://www.counterview.net/2019/08/central-gujarat-effluent-channel.html?m=0 ,
   https://www.counterview.net/2020/06/vadodara-effluent-channel-dumping.html ,
   https://magazine.watertoday.org/news/national/no-respite-from-industrial-effluents-dumped-in-guj-probe-sought
8. **CPCB water quality data 2012 and 2013 (ENVIS yearbooks)** —
   annual min/max/mean tables for Mahi stations. 2012 local copy
   `raw/cpcb_wqm_2012_mahi.htm`;
   https://cpcb.gov.in/wqm/2012/RIVER%20MAHI%20AND%20ITS%20TRIBUTARY.htm
   2013 read via browser fetch (the direct download failed twice in
   this session, so no local copy was retained; values are recorded in
   the per-row `source` strings and in "The 2012/2013 yearbooks"
   below):
   https://cpcb.nic.in/wqm/2013/RIVERWATER%20DATA%202013_13.htm
   Sample sizes (n) are NOT stated in either yearbook.
9. **WQI studies (Kadana–Sevalia stretch)** — see "WQI studies"
   below. WQI values are recorded as published; they are NOT
   converted into BOD and no WQI value sits in any cell.
10. **GPCB annual report 2022–23** (GEMS/MINARS yearly averages) —
    read via search-indexed text; Sevalia/Vasad GEMS averages and the
    conflicting MINARS Umeta DO figure are recorded in the per-row
    `source` strings and in "Discrepancies and quirks". No local copy
    retained.

## The Priority II claim — NOT verified

The brief for this file described the Mahi as "CPCB Priority II
(Vadodara–Anand)". **That could not be verified in any CPCB source
checked, and the published record contradicts it:**

| Source | Gujarat Mahi stretch | Max BOD | Priority |
|---|---|---|---|
| CPCB PRS 2022 | Kotna to Mujpur | 12.0 mg/l | **III** |
| CPCB PRS 2025 (Sep 2025) | Sevalia to Bahadarpur | 4.5–7 mg/l | **IV** |
| Gujarat MPR Nov 2025 | Mahi | — | **IV** |
| Lok Sabha answers (Feb 2023; Jul 2025) | Kotna to Mujpur | 12.0 mg/l | **III** |

Priority classes are defined by BOD: I >30, II 20–30, III 10–20, IV
6–10, V 3–6 mg/l. A Priority II listing would need a max BOD of
20–30 mg/l; the Mahi's highest published station maximum is 12.0
mg/l (Umeta, PRS 2022), which sits squarely in Priority III. The
"Priority II (Vadodara–Anand)" wording matches no CPCB PRS 2022 or
PRS 2025 stretch name or class found in this session — do not use it.
The other Mahi stretches: MP "Bajna village to D/S Kadana Dam", max
BOD 6 mg/l (2022–23), Priority V (PRS 2025); MP "along Bajna" and
Rajasthan "along Banswara", max BOD 5.0 mg/l, Priority V (PRS 2022).

## Worst stretch + Priority (verified)

- **Gujarat, worst stretch: Kotna to Mujpur (PRS 2022), max BOD
  12.0 mg/l, Priority III** — driven by Umeta Bridge (station max
  12.0 mg/l, 2019 & 2021). In PRS 2025 the same reach is redefined
  as **Sevalia to Bahadarpur, BOD 4.5–7 mg/l, Priority IV** — an
  improvement in class, not a worsening. Bahadarpur is the PRS 2025
  downstream endpoint; no NWMP station exists at Bahadarpur or
  Kotna, so neither endpoint has a row in this file.
- **Madhya Pradesh / Rajasthan, worst stretch: Bajna village to D/S
  Kadana Dam, max BOD 6 mg/l (2022–23), Priority V** (PRS 2025).
- The disaster on the Mahi is **the estuary, not the whole river**:
  the 2024 NWMP annual-mean BOD at every Gujarat main-stem station
  is 1.0–1.1 mg/l (at the reporting floor — see below), while the
  VECL effluent at J-Point ran 3–8× the COD discharge standard in
  2022 and up to 11.39× in 2015–18. Do not present the estuary
  figures as river-water quality.

## Snapshots vs series

Only the 2024 yearly cells are filled, for one reason: the NWMP 2024
annual means are the only like-for-like annual means available for
all 24 NWMP stations. `bod_trend` and `bod_change_pct` are blank on
every row, including Sevalia, because:

- The only genuine multi-year series in this file is the **GPCB
  monthly Sevalia series, June 2021–November 2025 (54 months)** —
  one station, one programme (see next section). Its computed annual
  means (2022: 0.74; 2023: 0.53; 2024: 0.65 mg/l) sit at or below
  the 1 mg/l reporting floor, so any computed change is within
  measurement noise; no trend is claimed.
- The 2012/2013 ENVIS yearbook annual means exist for the same
  stations but come from a different programme vintage with no stated
  sample sizes, so they are recorded as context only (see "The
  2012/2013 yearbooks") and no 2012→2024 change is computed. The
  Betwa file's 20.4 → 4.2 max-to-max trap applies here too: PRS
  maxima (12.0 at Umeta in 2019 & 2021) must never be compared
  against NWMP annual means as if they were the same statistic.

## The Sevalia monthly series — the one genuine multi-year series

Gujarat MPR Nov 2025, section 12, tabulates single monthly spot
readings at Sevalia from June 2021 to November 2025 (54 rows, no
missing month). Full table saved as `sevalia_monthly_gpcb_mpr.json`.
Computed annual statistics (arithmetic mean of the monthly spot
readings; medians for FC; minima for DO — the same statistics NWMP
uses):

| Year | n | BOD mean (mg/l) | BOD range | DO min (mg/l) | FC median (MPN/100 ml) | COD mean |
|---|---|---|---|---|---|---|
| 2021 (Jun–Dec, partial) | 7 | 0.62 | 0.5–0.7 | 7.7 | 2 | 5.3 |
| 2022 | 12 | 0.74 | 0.5–0.8 | **3.8 (Mar 2022)** | 4 | 6.36 |
| 2023 | 12 | 0.53 | 0.5–0.6 | 7.5 | 32 (31.5) | 6.5 |
| 2024 | 12 | 0.65* | 0.57–0.8* | 7.2 | 8 | 8.0 |
| 2025 (Jan–Nov, partial) | 11 | censored | <1 / BDL, except 1.6 in Nov | 5.1 (Nov 2025) | 12 | 7.4 |

\* Dec 2024 BOD is reported as "<1" (censored); the 2024 mean of
0.65 is over the 11 numeric readings. June 2022 FC is reported as
"<1.8" (censored); the 2022 FC median of 4 is unaffected by it.
Partial years (2021, 2025) are not used for annual means.

Cross-check (why the computed means are trusted): the GPCB 2024
annual-minimum DO (7.2 mg/l) and FC median (8 MPN/100 ml) **exactly
match** the NWMP 2024 values at Sevalia. The BOD means differ only
because NWMP 2024 reports every Gujarat reading at the 1.0 mg/l
floor (see below). These computed means are recorded in the Sevalia
source string and here — they are **not** placed in the per-year
cells, to keep the CSV to one published method (NWMP 2024 annual
means) and to avoid a false 0.74 → 1.0 "rise" that would be a
reporting-floor artefact.

Notable single months: **March 2022 DO 3.8 mg/l** — the lowest
single-month DO on the Mahi in this file, below the 5 mg/l bathing
criterion, at a station whose NWMP 2024 DO range is 7.2–8.3 mg/l;
**March 2023 FC 240 MPN/100 ml** (TC 500), the highest monthly FC
at Sevalia in the series; **November 2025 BOD 1.6 mg/l with DO
5.1 mg/l**, the only 2025 reading above the 1 mg/l floor and the
lowest DO since March 2022.

## The 1.0 mg/l reporting floor — read the Gujarat BOD values as "≤1"

NWMP 2024 reports BOD min = max = mean = **1.0 mg/l, std 0.0**, for
11 of the 12 Gujarat main-stem/tributary stations (every Gujarat
station except Mujpur, 1.1, and 500 m D/S Kadana, 1.4 on n=1). That
is not 11 stations measuring exactly 1.0 mg/l twelve times each; it
is a reporting floor — values below the limit are recorded as 1.0.
Evidence: the GPCB monthly series at Sevalia measures 0.5–0.8 mg/l
through 2022–2024 while NWMP 2024 reports 1.0 for the same station
and year, and the GPCB annual report 2022–23 gives yearly-average
BOD 0.7 mg/l at both Sevalia and Vasad. So the honest reading of the
2024 Gujarat BOD column is "≤1 mg/l, below the reporting floor",
not "exactly 1.0". The upstream MP/Rajasthan stations, where NWMP
reports real variation (BOD means 1.2–2.9, std 0.1–0.9), are not
affected. The worst-by-BOD ranking below must be read with this in
mind: the Gujarat reach cannot be ranked on BOD at all from NWMP
2024 — the ranking there comes from the PRS maxima (Umeta 12.0) and
the 2013 yearbook means (Umeta 6.3, Mujpur 6.2).

## Worst by BOD / FC / lowest DO (2024, NWMP annual statistics)

- **Worst by BOD, annual mean 2024: Mahi Dam, Bhor Khera (MHI-05),
  2.9 mg/l (n=2, range 2.8–2.9)** — thin basis (n=2), flagged in
  its source string. Next: D/S conf. with Chap (MHI-07) 2.5 mg/l
  (n=12), Gammon Bridge (MHI-06) 2.3 mg/l (n=3), Bajna (MHI-04)
  2.1 mg/l (n=3). All four are in the MP/Rajasthan reach, all below
  the 3 mg/l bathing criterion on annual means.
- **Worst by BOD, station maximum on record: Umeta Bridge (MHI-15),
  12.0 mg/l (PRS 2022 Annexure I, 2019 & 2021)** — a maximum, not
  an annual mean. Next maxima: Gammon 6.0 (2022–23), Bajna 5.6
  (2022–23), Sherkhi 4.3 and Mujpur 4.2 (2019 & 2021).
- **Worst by BOD, historical annual mean: Umeta Bridge (MHI-15),
  6.3 mg/l in 2013** (ENVIS yearbook); Mujpur (MHI-17) 6.2 mg/l in
  2013. Both are far above their 2024 NWMP means (1.0 / 1.1) — a
  real-looking decline, but across programme vintages with no stated
  2013 sample sizes, so no trend is computed.
- **Worst by FC, median 2024: Mahi Dam (MHI-05), 77 MPN/100 ml
  (n=2, range 63–90)** — again n=2. Next: D/S conf. with Chap
  (MHI-07) 74 (n=12, range 58–150), 500 m D/S Kadana (MHI-10) 49
  (n=1), Mujpur (MHI-17) 22 (n=11). Every 2024 FC median is far
  below the 500 MPN/100 ml bathing criterion. The highest FC median
  on thin data: Bajna's median of 2 rests on n=3 spanning 2–79.
- **Lowest DO, annual minimum 2024: 5.1 mg/l, tied at Mahi Dam
  (MHI-05) and Shivna at Ramghat (MHI-19, tributary)**. Next lowest:
  D/S conf. with Chap (MHI-07) 5.3 mg/l. All 2024 annual-minimum DO
  values are ≥5.1 mg/l, i.e. at or above the 5 mg/l bathing
  criterion — on annual minima. The lowest single-month DO anywhere
  in this file is 3.8 mg/l at Sevalia in March 2022 (GPCB series).
- **pH:** no annual mean is published for any station (range only).
  The highest pH maximum is 8.61 at Sherkhi/Sindhrot (MHI-16);
  all stations sit inside the 6.5–8.5 criterion except that 8.61
  maximum and the 8.49–8.6 maxima at several Gujarat stations.

## J-Point and the VECL channel — the estuary record

J-Point (MHI-18) is the final discharge point of the Vadodara Enviro
Channel (VECL), a 55 km channel carrying treated effluent from 37
member industries including 2 CETPs (serving 300+ MSME units) from
the Vadodara industrial area to the Mahi estuary. It is **not** an
NWMP station and its figures are **effluent** readings, governed by
discharge standards (COD 250, BOD 100, NH3-N 50 mg/l) — note the BOD
discharge standard of 100 mg/l is NOT the river-water BOD criterion
of 3 mg/l, so J-Point BOD values must never be compared against
river stations.

Dated record (all in the MHI-18 source string):

- **2015–18 (CPCB monitoring, per CPCB letter to GPCB, 17 Dec
  2019):** VECL "consistently found non-complied at J-Point" —
  COD 1.36–11.39×, BOD 2.44–5.56×, NH3-N 1.61–7.74×, TSS
  1.06–4.43×, TDS 1.58–3.42× the prescribed discharge standards.
- **10 Sep 2019 (CPCB monitoring, same letter):** TSS 4.24×, COD
  3.51×, TDS 6.49×, BOD 1.75× the standards, "despite drastic
  dilution of effluent in the conveyance system due to heavy rain".
- **5 Sep 2013 (CPCB data):** COD 879 (norm 250), TDS 7,902 (norm
  5,000) mg/l at the estuary discharge.
- **13 Aug 2019 (PSS, private lab):** COD 1,078 mg/l; PSS: average
  COD at J-Point over the previous six months 800–1,000 mg/l.
- **6 Sep 2019, 1:26 pm (PSS, private lab):** COD 1,976 mg/l.
- **28 May 2020, 9:29 am (PSS, private lab):** COD 1,065 (norm
  250), chloride 7,497 (norm 600), sulfate 1,473 (norm 100),
  NH3-N 232.96 (norm 50) mg/l.
- **Jan–Sep 2022 (GPCB monthly samples, NGT Joint Committee 2nd
  report, OA 276/2022, Table 2):** COD/BOD/NH3-N — Jan 1,096/240/26;
  Feb 882/195/87; Mar 1,981/420/33; Apr 1,146/157/12; May 309/66/31;
  Jun 184/33/14; Jul 142/30/22.4; Aug 322/70/11.7; Sep 401/78/8.7
  mg/l. "Significantly violating the prescribed discharge standards
  till April 2022, however the concentration reduced significantly
  from May 2022 onwards and further reduced in June 2022."
- **1 Sep 2022 (joint-team sample, same report, Table 1):** J-Point
  COD 314, BOD 52.2, NH3-N 12.2 mg/l (COD still above the 250
  standard); old open channel after Vedach pumping station COD 385,
  BOD 59.3, NH3-N 12.9 mg/l.
- **Why it improved (same report):** RTOM + flow meter installed at
  J-Point June 2022; auto-samplers in Zone 3; most industries
  operating below capacity. **Why it did not fully comply:** VECL
  receives 50–55 MLD but the closed pipeline from Vedach to J-Point
  (800 mm dia, 15 km) carries only 46 MLD, so the rest still goes
  through the old open channel; the channel sidewall was breached
  after Vedach pumping station (CPCB letter). A parallel 1,400 mm
  pipeline was laid inside the old channel for 19.9 km, with the
  remaining 9 km after Vedach due by July 2023 (per VECL's
  submission in the report — completion not verified in this
  session).
- **River-water spot readings near the estuary (PSS, Nov 2020,
  private lab, single grabs):** Mahi at Kareli, Dabka, Mujpur and
  Umaraya (Padra taluka): COD 170 mg/l, DO 2.93 mg/l. Recorded on
  the Mujpur row; not annual means.

### The tidal mechanism

PSS letter, December 2020 (Counterview / Water Today): "This
confluence area pollution is particularly alarming and worrisome as
we fear that the tidal activities in the Gulf of Khambhat drive the
highly toxic and polluted waters inland at the estuaries of the Mahi
and Sabarmati rivers, hence causing tremendous risk to the
settlements, villages and towns in that region." The same letter:
three decades of continuous discharge "might form toxic sediments in
the stretches along Gulf of Khambhat, particularly near the mouths of
the river estuaries which may get agitated and flow inwards, up the
river with the bore, during high tides." The NWMP data corroborate
the tidal reach: at Mujpur (MHI-17), the downstream-most river
station, conductivity hit 9,950 umho/cm and TDS 7,686 mg/l in 2024
— brackish water, not freshwater — while upstream stations stay
below ~1,000 umho/cm. The J-Point outfall sits downstream of Sarod
village (Jambusar taluka, Bharuch district, on the estuary's south
bank), and the VECL channel's own effluent is what the tide pushes
back up the Mahi. No NWMP station exists between Mujpur and the
gulf, so the river-water quality of the tidal reach itself is
unmeasured (see "Gap list").

### A scope trap in the Gujarat MPR

The Gujarat MPR Nov 2025 states for the Mahi (Priority IV): "No any
industrial effluent is being discharged into the stretch of River
Mahi." That sentence is about the **PRS stretch Sevalia–Bahadarpur
only** — it does not cover the estuary, where the VECL discharge at
J-Point is the whole story. Do not quote it as a clean bill of
health for the Mahi.

## WQI studies (Kadana–Sevalia stretch)

Recorded as published; **no WQI value is converted into BOD** and
none sits in any cell. WQI here is the weighted arithmetic index
(WAWQI); "good" is the study's own classification.

1. **Springer, 2026** (https://link.springer.com/article/10.1007/s43832-026-00370-x):
   "Assessment of anthropogenic impacts on the water quality of Mahi
   River by using water quality index and CPCB India framework".
   Month-wise sampling **January–December 2023** (36 samples) at
   Kadana Dam (S1), Virpur (S2) and Sevalia (S3), analysed at the
   GPCB Central Laboratory, Gandhinagar. WQI: **Kadana 31.59,
   Virpur 30.36, Sevalia 46.3 — all "good"**; DO above 6 mg/l and
   average BOD ≤3 mg/l throughout the year ("low organic pollution");
   **TC counts exceeded CPCB Class A limits at the midstream stations
   (Virpur and Sevalia)**; Kadana water "fit for direct consumption
   following disinfection" (Class A). The study notes a GIS finding
   that the area southeast of Anand and northwest of Vadodara is a
   highly polluted zone (Srivastava et al. 2011, monsoon season) and
   that a 2015 benthic-macroinvertebrate study near Galteshwar found
   the water "slightly polluted".
2. **Nihalani & Meeruty, 2020** (Springer; CPCB 2016 data):
   "Water quality index evaluation for major rivers in Gujarat" —
   Mahi WQI **between 30 and 50, average 43** ("good" band).

Both studies agree the **Kadana–Sevalia reach itself is "good" on
WQI** — which is precisely why the estuary must not be conflated
with the river: the WQI stations stop at Sevalia, 60+ km upstream
of J-Point, and neither study samples the estuary.

## The 2012/2013 yearbooks (context only)

CPCB ENVIS annual min/max/mean tables (n not stated). Annual-mean
BOD, mg/l:

| Station | 2012 mean | 2013 mean | 2024 NWMP mean |
|---|---|---|---|
| Sevalia (MHI-12) | 2.3 (0.3–6) | 2.57 (2.2–3.1) | 1.0 (floor) |
| Kadana (MHI-09) | — | 3.3 (2.1–5) | 1.0 (floor) |
| Virpur (MHI-11) | — | 2.4 (0.9–3.6) | 1.0 (floor) |
| Pardi (MHI-08) | — | 2.0 (0.5–3.2) | 1.0 (floor) |
| Umeta (MHI-15) | — | **6.3 (4.5–8)** | 1.0 (floor) |
| Mujpur (MHI-17) | 1.8 (1.8–1.8) | **6.2 (4.5–9)** | 1.1 |
| Chap conf. (MHI-07) | 1.5 (0.5–2.7) | 1.1 (0.6–2.4) | 2.5 |
| Badnawar (MHI-01) | 1.6 (1.6–1.6) | — | 1.2 |
| Anas Dahod (MHI-24) | — | 4.1 (3.2–5) | 1.0 (floor) |
| Shivna (MHI-19) | 2.3 (1.6–3.2) | 2.3 (1.9–3) | 1.9 |
| Jammer (MHI-20) | 1.3 (1–1.8) | 1.8 (1.4–2.1) | 1.5 |
| Malei (MHI-21) | 2.1 (1–4.2) | 2.4 (2–3) | 1.9 |
| Chillar (MHI-22) | 2.0 (1–3) | 2.6 (2–3) | 1.9 |

2013 DO means: Sevalia 8.03, Kadana 7.5, Virpur 7.2, Pardi 7.3,
Umeta 7.2, Mujpur 6.7, Chap conf. 5.2 mg/l. 2013 FC means: Kadana
171, Mujpur 110, Umeta 63 MPN/100 ml — far above the 2024 medians
(4, 22, 6), which is consistent with the BOD decline but, again,
across programme vintages with unstated n, so no trend is computed.
The 2012 Mujpur row (BOD 1.8, range 1.8–1.8; conductivity 1,276)
rests on what looks like a single reading.

## Cross-checks (values that agree across independent sources)

- PRS 2025 Annexure XIV 2024 station maxima **exactly match** the
  NWMP 2024 BOD maxima: Bajna 3.0, Gammon 2.6, 500 m D/S Kadana 1.4
  mg/l. Two independent CPCB publications, same numbers.
- GPCB monthly Sevalia 2024: DO minimum 7.2 and FC median 8
  **exactly match** NWMP 2024 (see "The Sevalia monthly series").
- GPCB annual report 2022–23 GEMS yearly averages at Sevalia (BOD
  0.7, DO 8.15) and Vasad (BOD 0.7, DO 7.78) are consistent with the
  NWMP 2024 floor reading of 1.0 and with the GPCB monthly series.
- PRS 2022 station maxima (Umeta 12.0, Mujpur 4.2, Sherkhi 4.3,
  Bajna 5.0, Gammon 5.0) are all above the corresponding NWMP 2024
  maxima (1.0, 1.6, 1.0, 3.0, 2.6) — as expected for maxima from
  earlier, worse years (2019 & 2021), not a contradiction.

## Discrepancies and quirks

- **MINARS Umeta DO 3.8 mg/l (GPCB annual report 2022–23, yearly
  average)** conflicts with NWMP 2024 at the same station (DO range
  6.8–7.8 mg/l, annual minimum 6.8). Recorded on the Umeta row as a
  reported figure only; not in any cell. Possible causes (different
  sampling point, different averaging, or a genuinely bad year) could
  not be resolved in this session.
- **Jammer COD range 9–100 mg/l, mean 27.8 (std 40.4)** and
  **Sherkhi COD range 6–24 mg/l, mean 9.3 (std 5.0)** — each driven
  by one very high 2024 COD reading; the underlying readings are not
  dated in the NWMP bulletin.
- **Mujpur conductivity/TDS maxima (9,950 umho/cm; 7,686 mg/l)**
  are the tidal signal (see above), not freshwater pollution.
- **Bajna FC median 2 (n=3, range 2–79) and TC median 120 (n=3,
  range 2–1,600)** — medians on n=3 are fragile; the ranges are in
  the source string.
- **Mahi Dam BOD mean 2.9 and FC median 77 rest on n=2.** The
  station is the "worst" on three 2024 rankings only because n=2.
- **500 m D/S Kadana (MHI-10) rests on a single 2024 reading
  (n=1)** for every parameter.
- **FS is not published for 10 of the 24 NWMP stations** (Vasad,
  Kadana, Virpur, Dodka, Umeta, Sherkhi, Mujpur, Badnawar, Anas
  Jhabua, 500 m D/S Kadana). Where FS is published it is almost
  always the floor value 2 MPN/100 ml — except Panam (7, n=1),
  Mahi Dam (11, n=2) and Chap conf. (21, n=12).
- **FC is the floor value 2 MPN/100 ml at 13 of 24 stations** —
  the same reporting-floor behaviour as BOD. The FC medians of 2
  should be read as "≤2", not exact.
- **Station-name bleed in the NWMP text:** the `-layout` text wraps
  station names across rows (e.g. "AHMEDABAD AT V.N. BRIDGE" bleeds
  into the Sevalia row; the Panam/Anas names bleed into each other).
  Names in this file were cleaned against the raw table lines and
  the CPCB yearbook station lists; the NWMP codes, coordinates and
  numbers come from the bbox parse, which is unaffected by the name
  wrapping.
- **Anas at Dahod vs Anas near Jhabua:** two distinct Anas stations
  (NWMP 1228 Gujarat, NWMP 3848 Madhya Pradesh); the 2013 yearbook
  mean BOD 4.1 belongs to Dahod (1228).
- **Ordering note:** "Mahi after conf. with Anas at Pardi" (MHI-08)
  is placed upstream of Kadana Dam (MHI-09) on coordinates
  (73.9021°E vs 73.8317°E — the river flows west here); the Anas
  joins the Mahi upstream of Kadana Dam.
- **Umeta vs Sherkhi/Sindhrot:** the two bridges are ~200 m apart
  (22.342035, 73.052323 vs 22.342339, 73.054185); both are kept as
  separate NWMP stations, as published.

## Coordinate decisions

- All 24 NWMP rows use **CPCB NWMP 2024 published station
  coordinates** verbatim (including the 500 m D/S Kadana station,
  whose coordinates sit ~2 km downstream of the dam wall, and the
  Mahi Dam station, whose coordinates sit at the dam).
- **J-Point (MHI-18):** no CPCB coordinate exists. Placed at the
  geocoded coordinate of **Sarod village, Jambusar, Bharuch
  (22.16879, 72.74117)** — the NGT report locates J-Point "in the
  estuarine zone of River Mahi at the J Point downstream of Village
  Sarod, Taluka Jambusar, Dist: Bharuch", and the PSS/Counterview
  reporting consistently calls it "J Point, Sarod village". The
  coordinate is approximate to village level and is labelled as such
  in `coord_source`; the outfall itself is in the estuary
  immediately downstream of the village. (Note: there is a second
  Sarod village in Padra taluka, Vadodara district, on the Mahi's
  north bank — the NGT report's "Taluka Jambusar, Dist: Bharuch"
  pins this one to the south bank. Do not move the point to Padra.)
- **Bajna (MHI-04):** NWMP lists it under Madhya Pradesh; the PRS
  2025 Annexure II lists it under Madhya Pradesh as well, though the
  station name notes "(MP & Rajasthan)". State kept as Madhya
  Pradesh.
- All coordinates verified inside India (build script asserts
  8–37°N, 68–97°E).

## Gap list (what is NOT in this file, and why)

1. **No river-water station exists between Mujpur (MHI-17) and the
   Gulf of Khambhat.** The entire tidal reach — including the water
   around J-Point itself — has no NWMP river station. The estuary's
   river-water BOD/DO/FC are unmeasured in every source checked.
2. **No NWMP station at Khambhat, Bahadarpur or Kotna** — the PRS
   stretch endpoints. Bahadarpur (PRS 2025 downstream endpoint) and
   Kotna (PRS 2022 upstream endpoint) have no water-quality rows.
3. **No NWMP station at Galteshwar** (the 2015 benthic study site,
   "slightly polluted") or at **Kamboi** (the downstream end of the
   Gujarat Mahi in the benthic study).
4. **J-Point has no river-water values at all** — only effluent
   readings, and no FC/FS/DO river-water data at the outfall. The
   GPCB monthly J-Point series ends September 2022 in the sources
   retrieved; no 2023–2025 J-Point effluent series was located.
5. **No published annual mean exists for any station for 2014–2023
   in NWMP form** in this session. The 2012/2013 yearbook means are
   recorded as context only (unstated n). NWMP bulletins for other
   years were not parsed.
6. **No station at the Mahi's origin** (Minda village, Dhar, MP)
   and none in the upper MP reach above Badnawar.
7. **The 9 km of open channel after Vedach** (due for replacement
   by a closed pipeline by July 2023 per VECL's submission to the
   NGT Joint Committee) — completion was not verified; the July 2023
   date is a submission, not a confirmed fact.
8. **The 2013 yearbook page has no local copy** (direct download
   failed twice; values verified by browser fetch and recorded here).
   The CPCB letter of 17 Dec 2019 was not retrieved directly; its
   figures come from Counterview's verbatim excerpts.
9. **No discharge (flow) figure for the VECL channel at J-Point in
   MLD beyond "50–55 MLD received"** (NGT report) — the actual
   discharge at the outfall, and the split between closed pipeline
   (46 MLD capacity) and open channel, are not published as measured
   flows.
10. **Groundwater contamination around the channel** (Nodhana/Uber/
    Valipur/Samoj/Sarod villages; effluent in ponds and farmland,
    2019) is documented in the PSS letters but is not water-quality
    data for the river and has no row here.

## How this file was built (reproducibility)

1. `parse_nwmp2024_mah.py` — bbox-anchored parse of the NWMP 2024
   PDFs (adapted from the Betwa parser `parse_nwmp2024_bet.py`),
   filtered to the 24 Mahi-basin NWMP codes
   {4, 5, 1227, 1228, 1229, 1230, 1231, 1232, 1233, 1863, 1864,
   2102, 2103, 2104, 2105, 30050, 30058, 30061, 3206, 3318, 3848,
   4415, 4608, 5476} → `nwmp2024_mahi_parsed.json`. Parse log:
   `parse_mah.log` (txt phys rows 2,066; bbox phys rows 2,054; txt
   bect rows 1,904; bbox bect rows 1,904; kept 24).
2. `sevalia_monthly_gpcb_mpr.json` — the 54-month Sevalia table
   extracted from `raw/gujarat_mpr_nov2025.txt` (section 12) by
   serial number, with computed annual statistics.
3. `build_wq.py` — assembles `water_quality.csv` and
   `water_quality.geojson` from the parsed JSON plus the per-station
   extras; asserts the header is byte-identical to the Betwa file,
   25 rows, coordinates inside India, and GeoJSON/CSV agreement.
   Re-run: `python3 build_wq.py` in this directory.

## Files

- `water_quality.csv` — 25 rows, MHI-01…MHI-25.
- `water_quality.geojson` — same 25 rows as points.
- `wq_NOTES.md` — this file.
- `build_wq.py` — reproducible builder.
- `parse_nwmp2024_mah.py`, `nwmp2024_mahi_parsed.json`,
  `parse_mah.log` — NWMP parse.
- `sevalia_monthly_gpcb_mpr.json` — Sevalia monthly series + computed
  annuals.
- `raw/` — NWMP 2024 PDFs + text, PRS 2022/2025 PDFs + text,
  Gujarat MPR Nov 2025 PDF + text, NGT Joint Committee 2nd report
  (OA 276/2022) PDF, CPCB 2012 Mahi yearbook page (.htm). The 2013
  yearbook page has no local copy (see gap 8).
