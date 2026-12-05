# Betwa — `water_quality.csv` — notes

## What this file is

13 CPCB NWMP stations in the Betwa basin (Madhya Pradesh + Uttar
Pradesh), coded BET-01…BET-13 in downstream order: **12 main-stem
stations (BET-01, BET-03…BET-13)** and **1 tributary station
(BET-02, the Kaliasot at Mandideep)**. By state: 11 Madhya Pradesh,
2 Uttar Pradesh (Sukma-Dukma dam and Hamirpur). The Betwa is a
Yamuna tributary; it joins the Yamuna at Hamirpur (BET-13 is the
downstream-most station, just before the confluence).

- Main stem (BET-01…13): Nayapur D/S Mandideep Indl. Area No.1 →
  Bhojpur road bridge → Raisen W/S intake → Vidisha intake well →
  Charantirghat, Vidisha → D/S after mixing of the Bais at Vidisha →
  J.P. Thermal Power, Bina → Kanjia road bridge, Ashoknagar →
  Sukma-Dukma dam, Jhansi → Orchha road bridge → Mahuta Ghat,
  Agasod → before confluence with the Yamuna at Hamirpur.
  No station exists at the origin (Jhirri/Jheri village, Raisen
  district), in the Bhopal reach, or in the estuary-like Yamuna
  confluence zone below Hamirpur.
- Tributary (BET-02): the Kaliasot near road bridge, Mandideep,
  which joins the Betwa near Bhojpur. Marked "(tributary)" in the
  station name.

**Anchor year is 2024, and every row is a snapshot, not a series**
(see "Snapshots vs series" below). `bod_earliest` = `bod_latest` =
the 2024 annual mean BOD; `do_latest` = the 2024 annual **minimum**
DO; `ph_latest` is blank on every row because NWMP 2024 publishes
only a pH min–max range, no annual mean; `fc_latest` / `fs_latest`
= the 2024 **median** faecal coliform / faecal streptococci where
published. `bod_trend` and `bod_change_pct` are blank on every row.
Only the 2024 yearly cells are filled (`bod_2024`, `do_2024`,
`fc_2024`, `fs_2024`); all other year columns are blank.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bectological tables** (the deciding
   source for every cell). Local copies used for parsing are the
   same bulletin the Tapi file used:
   `../tapi/work/wq/raw/wq_cpcb_nwmp2024_physicochemical.pdf`
   (+ `.txt`) and `wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`).
   Parsed twice, independently, with identical results:
   `parse_nwmp2024_bet.py` (bbox-anchored parse, adapted from the
   Tapi parser) → `nwmp2024_betwa_parsed.json` (13 rows), and a
   direct read of the `-layout` text. Programme home: cpcb.nic.in
   (NWMP). Every row's `source` names the NWMP station code and the
   year.
2. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2022"** — local copy
   `../tapi/work/wq/raw/wq_cpcb_prs_2022.pdf` (+ `.txt`): state
   chapters (stretch priority + max BOD) and Annexure I (station max
   BOD, 2019 & 2021).
3. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2025" (September 2025, Version I)** — local copy
   `../tapi/work/wq/raw/wq_cpcb_prs_2025.pdf` (+ `.txt`): state
   tables (current stretches), Annexure II (station max BOD,
   2022–23), Annexure X (improvement vs 2018), Annexure IX (2018
   stretches not identified in 2025), Annexure XIV (station max BOD,
   2024).
4. **Madhya Pradesh MPR March 2024** (NGT OA 673/2018, NMCG) —
   local copy `raw/mp_mpr_mar2024.pdf` (+ `.txt`): Annexure-8,
   "Water Quality Status of 19 Polluted Rivers Stretches in M.P. –
   March-2024", single-month spot readings for 2119, 2121, 2124,
   2125 (and 30080 listed with `*`, no value). URL:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/30_Madhya%20Pradesh%20-%20MPR%20March%202024.pdf
5. **Madhya Pradesh MPR July 2026** (NGT OA 673/2018, NMCG) —
   local copy `raw/mp_mpr_jul2026.pdf` (+ `.txt`): Annexure-VIII,
   "Water Quality Status of 18 Polluted Rivers Stretches in M.P. –
   July-2026", single-month spot readings for 2119, 2121, 2124,
   2125, 2120 (and 30080 listed with `*`, no value). URL:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_Madhya%20Pradesh%20-%20MPR%20July%202026.pdf
6. **Madhya Pradesh MPR January 2024** (NGT OA 673/2018, NMCG) —
   single-month spot readings for 2119 and 2121, read from the
   NMCG-hosted MPR text as indexed by web search; **no local copy
   was retained** in this session, so these two values are recorded
   in the per-row `source` strings and in "Cross-checks" only, and
   are flagged there as indexed-text readings.
7. **Ground Report, "Pollution Rising in the Betwa River, People
   Fear: 'This Poison May Make Us Sick'" (6 Feb 2026)** —
   https://www.groundreport.in/water/pollution-rising-in-the-betwa-river-people-fear-this-poison-may-make-us-sick/
   — the secondary source for the WQ contest (see "The water
   quality contest"): it reports the MPPCB 2023–24 Category B
   claim, the NGT inspection of August 2024, the CPCB 2025 Priority
   II listing, and the 20.4 / 4.2 figures. NOTE: the article
   presents the 20.4 → 4.2 change without the word "maximum" (see
   "The 20.4 and the 4.2"); this file corrects that — both are
   maxima.
8. **"Action Plan for Rejuvenation of River Betwa (Mandideep to
   Vidisha)" (MPPCB, Bhopal)** — prepared under the NGT order of
   20/09/2018 in OA 673/2018; stretch Mandideep to Vidisha, ~100 km
   from the origin at Jhirri village to Vidisha; Annexure 1 carries
   water-quality analysis reports. **The PDF itself could NOT be
   retrieved in this session** (mppcb.mp.gov.in unreachable from
   this machine by direct download, and the browser fetch also
   failed), so no action-plan figure is in any cell. The two
   analysis figures visible in the search-indexed text of the
   document are quoted in "Discrepancies and quirks" as
   indexed-text readings only, with no sampling point attached —
   NOTES context only.
9. **CPCB report of March 2021 (via PIB press release)** — state-wise
   polluted stretches annexure: Betwa, Mandideep to Vidisha, BOD
   range/max 3.3–20.2 mg/l, Priority II. Used only for the
   worst-stretch history table.

## The water quality contest — READ THIS FIRST

**The Betwa's water quality is CONTESTED, and this file does not
pick a winner. The two sides are:**

**Side A — MPPCB (the state board).** MPPCB's 2023–24 report
placed the Betwa in **Category B** (outdoor bathing: BOD ≤ 3 mg/l,
DO ≥ 5 mg/l, FC ≤ 500 MPN/100 ml), declaring an **average BOD of
~3 mg/l at Charnteerth Ghat, Vidisha** (as reported by Ground
Report, 6 Feb 2026). The board's own monthly progress reports
point the same way: at Charantirghat (NWMP 2124) the single-month
spot BOD was 2.1 mg/l in March 2024 and 2.6 mg/l in July 2026,
both labelled SATISFACTORY against the bathing criteria — and the
NWMP 2024 annual mean at the same station is 2.1 mg/l (n=10,
range 1.3–4.2), which is also below the 3 mg/l bathing criterion.

**Side B — the NGT inspection, August 2024.** Taking suo motu
cognizance of a news report in 2024, the NGT directed that the
polluted drains (Chorghat, Gaushala) be intercepted and diverted
to STPs under AMRUT 2.0, with sludge removed from the riverbed,
depth restored and ghats repaired, to bathing-quality water
(BOD < 3 mg/l). The NGT's inspection in **August 2024 challenged
the board's claims**: inspectors found that only **12.2 MLD of
sewage was reaching the 22.25 MLD-capacity STP at Jatrapura**,
while **~10 MLD of untreated wastewater was directly entering
the river**, with the Chorghat, Gaushala and cemetery drains named
as major pollution sources (Ground Report, 6 Feb 2026, reporting
the inspection). The inspection's case is about loads reaching the
river, not about a rival BOD reading at the ghat — it does not
publish a competing annual mean, and neither side's BOD figure is
a measurement of the same thing in the same way: an annual mean
at a monitoring station is not the same evidence as a
snapshot inspection of drains and STP inflows.

**How the contest is recorded in this file:**

- The per-row `source` string on **BET-06 (Charantirghat,
  Vidisha, NWMP 2124)** carries the full contest text: the MPPCB
  Category B / ~3 mg/l average claim with its provenance, the NGT
  August 2024 inspection findings with their provenance, and the
  NWMP 2024 annual mean (2.1 mg/l, n=10) as a third,
  independently measured figure.
- The headline 20.4 mg/l (2022–23) and 4.2 mg/l (2024) figures
  are recorded on BET-06 as **maxima** (see the next section) —
  they are CPCB figures, not either side of the contest, and they
  must not be quoted as the MPPCB average or as the NGT figure.
- No `bod_trend`, no verdict, no "improving/worsening" label is
  attached to the contest anywhere in this file. The CPCB 2025
  report keeps the Kanjia–Vidisha stretch at **Priority II**,
  which is the standing official classification.
- The sewage figures (12.2 MLD reaching the 22.25 MLD STP;
  ~10 MLD untreated) are drain/STP facts, not river-station
  readings; they belong to the drains/STP layers and are recorded
  here only as the substance of the inspection's challenge.

## The 20.4 and the 4.2 — what they actually are

The brief's headline — BOD 20.4 mg/l at Charnteerth Ghat, Vidisha
(2022–23), improving to 4.2 mg/l by 2024 — **verifies against the
sources, with one essential correction: both numbers are MAXIMA,
not annual means.**

| Figure | Value | What it is | Source |
|---|---|---|---|
| 20.4 mg/l, Charnteerth Ghat | 2022–23 | **Station maximum BOD** at NWMP 2124 (Charantirghat, Vidisha) observed during 2022 and 2023 | CPCB PRS 2025, Annexure II (station list, read in reading order — see "Discrepancies"); repeated as the stretch maximum in PRS 2025 Annexure X |
| 4.2 mg/l, Charnteerth Ghat | 2024 | **Station maximum BOD** at NWMP 2124 observed during 2024 | CPCB PRS 2025, Annexure XIV; identical to the NWMP 2024 BOD range maximum at 2124 (range 1.3–4.2) |
| 2.1 mg/l, Charnteerth Ghat | 2024 | **Annual mean BOD** at NWMP 2124 (n=10) | CPCB NWMP 2024 (this file's `bod_latest` for BET-06) |

So the legitimate comparison is **maximum to maximum: 20.4 → 4.2
mg/l (−79%)** between the 2022–23 window and 2024. The 2024
annual mean is 2.1 mg/l — below the 3 mg/l bathing criterion —
but **no 2022–23 annual mean is published for this station**, so
there is no mean-to-mean trend and none is computed. The Ground
Report article (6 Feb 2026) reports the same two numbers as "the
BOD level … recorded at 20.4 mg/l … dropped to 4.2 mg/l, an
improvement of nearly 80 percent" without saying "maximum";
any reuse of this file's numbers must say "maximum" both times.
The other 2024 maxima the article quotes (4.7 at Kanjia road
bridge, 2.9 near the Raisen industrial area, 2.9 near the intake
well, 3.2 at the Betwa–Bais confluence) are likewise PRS 2025
Annexure XIV maxima, and match the NWMP 2024 range maxima
exactly — see "Cross-checks".

## Headline numbers (NWMP 2024 unless stated)

- **Worst by BOD (2024 annual mean): Betwa before conf. Yamuna at
  Hamirpur (BET-13) — 3.4 mg/l** (n=11, range 2.8–3.9). It is the
  ONLY station whose 2024 annual mean exceeds the 3 mg/l bathing
  criterion. Next: Nayapur D/S Mandideep (BET-01) 2.7 (n=10, max
  2.9); Kanjia road bridge (BET-09) 2.5 (n=4, max 4.7); Kaliasot
  (BET-02) 2.5 (n=11, max 2.9); Charantirghat (BET-06) 2.1 (n=10,
  max 4.2). The whole Mandideep–Vidisha reach sits at 1.5–2.7 mg/l
  on annual means — below the bathing criterion — which is exactly
  why the 2022–23 maximum of 20.4 mg/l at Charantirghat matters:
  the annual means hide the spikes.
- **Worst by BOD maximum (2024): Kanjia road bridge (BET-09) —
  4.7 mg/l**, then Charantirghat (BET-06) 4.2, Hamirpur (BET-13)
  3.9. Worst by BOD maximum ever recorded in the sources used:
  Charantirghat 20.4 mg/l (2022–23), then Bais D/S 16.8 (2022–23).
- **Worst by FC (2024 median): Betwa at Kanjia road bridge
  (BET-09) — 6,400 MPN/100 ml** (n=4, range 2–350,000). Next:
  Hamirpur (BET-13) 3,550 (n=2, range 1,700–5,400); Sukma-Dukma
  dam (BET-10) 1,001 (n=4, range 2–2,000); Nayapur (BET-01) 125
  (n=10, range 24–170). **Both top figures are thin medians and
  must be read with their n= and ranges** (see "Bacteriological
  gaps"): the Kanjia median rests on 4 readings including a
  350,000 reading, and the Hamirpur median on 2 readings. Against
  the 2,500 MPN/100 ml bathing criterion, the Kanjia and Hamirpur
  medians fail it; every other station median passes it, most by a
  wide margin (the Mandideep–Vidisha reach medians are 16–30).
- **Lowest DO minima:** Vidisha intake well (BET-05) **4.3 mg/l**;
  Bais D/S (BET-07) 4.8; Charantirghat (BET-06) 5.0. **No station
  falls below the 4 mg/l DO criterion on its annual minimum.**
  Every other station keeps DO ≥ 5.9 mg/l; the Bina–Kanjia reach
  keeps DO ≥ 7.1 mg/l.
- **pH:** annual maxima exceed the 8.5 bathing upper limit at 2 of
  13 stations (Kanjia 8.6, Sukma-Dukma 8.52). No station falls
  below pH 6.5 (lowest minimum 6.76, Nayapur).
- **BOD above the 3 mg/l criterion (annual mean): 1 of 13
  stations** (Hamirpur only); 12 of 13 at or below 3.
- Sample sizes (BOD n): n=12 for 1 station (3832 Orchha); n=11 for
  4 (1614, 2120, 2121, 1356); n=10 for 3 (2119, 2124, 2125); n=9 for
  1 (2122); n=8 for 2 (2107, 2108); n=4 for 2 (30080, 30079). FC n
  matches BOD n at 11 stations; exceptions: 2122 FC n=10 (BOD
  n=9), 2121 FS n=10 (BOD n=11), 2107/2108 FS n=6 (BOD n=8),
  30079 FS n=1 (BOD n=4), 1356 FC/TC n=2 (BOD n=11), 30080 FC/TC
  n=4 with FS unpublished.

## Snapshots vs series

All 13 rows are **2024 annual snapshots**. There is no multi-year
annual-mean series for any station in this file, so `bod_trend`
and `bod_change_pct` are blank on every row and no trend was
computed.

What looks like a time series, and is not:

- **PRS station maxima** (2019 & 2021 in PRS 2022; 2022–23 in PRS
  2025 Annexure II; 2024 in PRS 2025 Annexure XIV) are *maxima*,
  not annual means, and are recorded in the `source` string only —
  never in a per-year cell. A maximum cannot be compared with an
  annual mean. The 20.4 → 4.2 change is a max-to-max comparison
  only (see above).
- **MPR single-month readings** (MP MPR Jan/Mar 2024, Jul 2026)
  are monthly spot values, recorded in the `source` string only —
  never in a per-year cell. A single month is not an annual mean
  and a single-month FC is not an annual median.
- **MPPCB 2023–24 "average BOD ~3 mg/l"** at Charnteerth Ghat is
  a board-reported average whose sampling window and n= are not
  stated in the reporting seen; it is recorded in the BET-06
  `source` string and in "The water quality contest" only — never
  in a cell.

## Worst station

- **By BOD (2024 annual mean): Hamirpur (BET-13)** — 3.4 mg/l
  (n=11, range 2.8–3.9); PRS 2022 station max 6.1 (2019 & 2021);
  PRS 2025 station max 4.6 (2022–23); PRS 2025 Annexure XIV max
  3.9 (2024).
- **By BOD maximum (2022–23): Charantirghat, Vidisha (BET-06)**
  — 20.4 mg/l; PRS 2022 station max 6.7 (2019 & 2021); 2024
  annual mean 2.1 (n=10), 2024 max 4.2.
- **By FC (2024 median): Kanjia road bridge (BET-09)** — 6,400
  MPN/100 ml (n=4, range 2–350,000); TC median 17,000 (n=4,
  range 2,000–1,300,000). Thin median — see "Bacteriological
  gaps".
- **By DO: Vidisha intake well (BET-05)** — annual minimum 4.3
  mg/l (2024), BOD mean 1.5 (max 2.9).

## Worst stretch (year by year)

CPCB PRS is the current classification throughout; the MP MPRs'
own "SATISFACTORY" labels are single-month judgements, not
stretch priorities.

| Stretch | CPCB Mar 2021 (PIB annexure) | PRS 2018 | PRS 2022 | PRS 2025 (current) |
|---|---|---|---|---|
| **Betwa, Kanjia road bridge → D/S after mixing of Bais at Vidisha (MP)** | II, BOD 3.3–20.2 (as "Mandideep to Vidisha") | **II** (Mandideep to Vidisha) | **IV** (Mandideep to Vidisha and along Kanjiya, max 7.3) | **II** (Kanjia to D/S after mixing of Bais at Vidisha, max 20.4 at Charantirghat, 2022–23) |
| **Betwa, Hamirpur → downstream at Sukma-Dukma dam (UP)** | — | — | **IV** (Govind Sagar to Hamirpur, max 6.1) | **V** (Hamirpur to downstream at Sukma-Dukma dam, max 4.6 at Hamirpur, 2022–23; Annexure IX lists the 2018-era form as "Hamirpur to Wagpura", V) |
| **Kaliasot, along Mandideep** | — | — | **V** (max 3.9) | **V** (near road bridge, Mandideep, max 3.4, 2022–23) |

**The worst stretch in the basin by current CPCB priority is the
Betwa Kanjia → Vidisha stretch (Priority II)** — the only
Priority II stretch in the basin in PRS 2025, and the stretch
that carries the 20.4 mg/l maximum. Its priority history is
II (2018) → IV (2022) → II (2025): the return to II is driven
by the 2022–23 maximum at Charantirghat, not by the 2024 annual
means, which are all below 3 mg/l in the stretch. The UP stretch
improved from IV (2022) to V (2025). The single worst
station-maximum in 2024 is Kanjia road bridge, 4.7 mg/l.

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH =
published range only (no annual mean). FC / FS / TC = median
MPN/100 ml (n). "—" = not published. BOD minima of exactly 1.0
are a reporting floor — read as "≤1.0". FS medians of exactly 2
are the reporting floor — read as "≤2".

| Code | Station | BOD mean mg/l (range, n) | DO min–max mg/l | pH range | FC median MPN/100 ml (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| BET-01 | Betwa at Nayapur D/S Mandideep Indl. Area No.1 | 2.7 (2.3–2.9, n=10) | 6.0–7.9 | 6.76–7.87 | 125 (n=10) | 2 (n=10) | 1600 (n=10) |
| BET-02 | Kaliasot near road bridge, Mandideep (tributary) | 2.5 (1.9–2.9, n=11) | 6.9–8.1 | 6.83–7.8 | 27 (n=11) | 2 (n=11) | 240 (n=11) |
| BET-03 | Betwa near road bridge, Bhojpur | 1.9 (1.5–2.6, n=11) | 7.2–8.3 | 6.83–8.22 | 20 (n=11) | 2 (n=10) | 170 (n=11) |
| BET-04 | Betwa near W/S intake well point, Raisen | 1.6 (1.4–1.8, n=9) | 7.3–8.2 | 6.91–8.17 | 16 (n=10) | 2 (n=10) | 135 (n=10) |
| BET-05 | Betwa near water supply intake well, Vidisha | 1.5 (1.0–2.9, n=11) | 4.3–8.5 | 7.29–8.29 | 21 (n=11) | 2 (n=11) | 220 (n=11) |
| BET-06 | Betwa at Charantirghat, Vidisha | 2.1 (1.3–4.2, n=10) | 5.0–7.4 | 7.22–8.13 | 30 (n=10) | 2 (n=10) | 315 (n=10) |
| BET-07 | Betwa D/S after mixing of river Bais at Vidisha | 2.0 (1.1–3.2, n=10) | 4.8–9.5 | 7.38–8.19 | 28 (n=10) | 2 (n=10) | 315 (n=10) |
| BET-08 | Betwa at M/S J.P. Thermal Power, Bina | 1.4 (1.3–1.5, n=8) | 7.1–7.5 | 7.52–8.06 | 2 (n=8) | 2 (n=6) | 40 (n=8) |
| BET-09 | Betwa at Kanjia road bridge, Kanjia | 2.5 (1.6–4.7, n=4) | 7.6–8.3 | 7.57–8.6 | 6400 (n=4) | — | 17000 (n=4) |
| BET-10 | Betwa downstream at Sukma-Dukma dam, Jhansi | 1.8 (1.0–2.8, n=4) | 6.5–8.6 | 7.6–8.52 | 1001 (n=4) | 2 (n=1) | 3250 (n=4) |
| BET-11 | Betwa at U/S near road bridge, Orchha | 1.4 (1.2–1.7, n=12) | 6.5–7.7 | 6.87–8.19 | 2 (n=12) | 2 (n=10) | 41 (n=12) |
| BET-12 | Betwa at U/S at Mahuta Ghat, Agasod, Bina | 1.4 (1.2–1.5, n=8) | 7.2–7.3 | 7.19–8.26 | 2 (n=8) | 2 (n=6) | 45 (n=8) |
| BET-13 | Betwa before conf. Yamuna at Hamirpur | 3.4 (2.8–3.9, n=11) | 5.9–8.1 | 7.25–8.5 | 3550 (n=2) | — | 5900 (n=2) |

COD (annual mean mg/l, n, range) and other parameters, from NWMP
2024 physicochemical table — in the per-row `source` strings;
summarised here because COD is the best industrial-effluent signal
in the file:

| Code | COD mean (range, n) | Conductivity min–max umho/cm | Turbidity min–max mg/l | TDS min–max mg/l |
|---|---|---|---|---|
| BET-01 | 40.2 (28.8–50, n=10) | 357–1380 | 3.7–16.7 | 244–908 |
| BET-02 | 30.9 (19.6–40, n=11) | 277–622 | 6.3–18.4 | 192–416 |
| BET-03 | 21.9 (19.2–28.8, n=11) | 246–677 | 3.7–10 | 172–452 |
| BET-04 | 18.0 (10–22, n=10) | 192–537 | 3.7–8.6 | 136–354 |
| BET-05 | 10.6 (9.4–20, n=11) | 216–588 | 1.1–106.4 | 148–406 |
| BET-06 | 21.5 (9.68–50, n=10) | 221–4248 | 2–121.5 | 152–720 |
| BET-07 | 15.6 (9.4–29.4, n=10) | 230–792 | 1.6–120 | 164–512 |
| BET-08 | 5.0 (5–5, n=6; std not published) | 354–5464 | 2.3–5.1 | 236–364 |
| BET-09 | 12.7 (7.5–15.9, n=4) | 135–554 | 1.1–1.1 | 188–241 |
| BET-10 | 6.4 (5–7.54, n=4) | 228–336 | 1.4–1.4 | 143–173 |
| BET-11 | 5.3 (5–7.84, n=10) | 243–452 | 1.9–49.1 | 162–288 |
| BET-12 | 5.0 (5–5, n=6; std not published) | 333–477 | 2–4.4 | 222–318 |
| BET-13 | 12.9 (9.2–15.6, n=11) | 293–1829 | 10–14 | 150–398 |

The COD signal is concentrated at the top of the file: Nayapur
(BET-01) 40.2 mg/l and the Kaliasot (BET-02) 30.9 mg/l are the
highest means — the Mandideep industrial-area signature — falling
to 5.0–6.4 mg/l at Bina, Sukma-Dukma and Orchha. Charantirghat
(BET-06) has the widest COD range (9.68–50).

## Cross-checks

### PRS 2025 Annexure XIV (2024 max BOD) vs NWMP 2024 maxima

Annexure XIV equals the NWMP 2024 maximum in every case read
(all 8 stations it lists for this basin): Hamirpur 3.9, Sukma-Dukma
2.8, Kanjia 4.7, Nayapur 2.9, Charantirghat 4.2, Vidisha intake
2.9, Bais D/S 3.2, Kaliasot 2.9. The build script asserts this
equality for every station that has an Annexure XIV value.

### PRS 2025 Annexure II (2022–23 max BOD) — station attribution

The Annexure II table is column-shifted in the text extraction;
the five MP Betwa maxima (3.6, 5, 20.4, 5, 16.8) are attributed
to stations in reading order (30080 Kanjia → 3.6; 2119 Nayapur →
5; 2124 Charantirghat → 20.4; 1614 Vidisha intake → 5; 2125 Bais
D/S → 16.8). The 20.4 → Charantirghat attribution is
corroborated independently: PRS 2025 Annexure X repeats 20.4 as
the stretch maximum for the Kanjia–Vidisha stretch, and the
Ground Report article (6 Feb 2026) also places the 20.4 mg/l at
Charnteerth Ghat in 2022–23. The UP Annexure II values are
unambiguous in layout: Hamirpur 4.6, Sukma-Dukma 3.1 (2022–23).

### MP MPR single-month readings vs NWMP 2024

Single-month spot values (NOT annual means) for the four Vidisha–
Mandideep stations, all labelled SATISFACTORY by MPPCB:

| Station | Jan 2024 (DO/BOD/FC/TC) | Mar 2024 (DO/BOD/FC/TC) | Jul 2026 (DO/BOD/FC/TC) | NWMP 2024 annual (DO min / BOD mean / FC median) |
|---|---|---|---|---|
| 2119 Nayapur | 6.2 / 2.9 / 130 / 1600 | 6.2 / 2.8 / 110 / 1600 | 6.8 / 1.8 / 27 / 350 | 6.0 / 2.7 / 125 |
| 2121 Bhojpur | 7.4 / 2.2 / 34 / 220 | 8.1 / 1.5 / 2 / 140 | 4.9 / 1.8 / 14 / 210 | 7.2 / 1.9 / 20 |
| 2124 Charantirghat | — | 5.5 / 2.1 / 33 / 280 | 5.8 / 2.6 / 22 / 220 | 5.0 / 2.1 / 30 |
| 2125 Bais D/S | — | 4.8 / 2.5 / 11 / 170 | 5.2 / 2.0 / 26 / 250 | 4.8 / 2.0 / 28 |
| 2120 Kaliasot | — | — | 5.7 / 1.1 / 21 / 280 | 6.9 / 2.5 / 27 |
| 30080 Kanjia | — | CPCB, `*` (no value) | CPCB, `*` (no value) | 7.6 / 2.5 / 6400 |

The single-month spot BODs (1.5–2.9) sit close to the 2024 annual
means (1.6–2.7) at the same stations — consistent, but a single
month is not an annual mean and is never used as one. Note the
July 2026 Bhojpur DO of 4.9 mg/l: the lowest single-month DO in
the MPRs, against a 2024 annual DO minimum of 7.2 at the same
station — a reminder that spot months and annual minima measure
different things. Jan 2024 values are indexed-text readings (no
local copy retained — see "Sources" item 6).

## Coordinate decisions

- **No coordinate substitutions were made.** All 13 coordinates
  are kept as published by CPCB NWMP 2024 (`coord_source` =
  "CPCB NWMP 2024 published station coordinates"), including the
  two tensions below.
- **NWMP 2107 (BET-12, Mahuta Ghat, Agasod, Bina) — district /
  state.** NWMP 2024 prints District=SAGAR and State=MADHYA
  PRADESH, but the published coordinates (25.767472, 79.331309)
  fall in the Orchha–Hamirpur reach on the MP–UP border, ~150 km
  north of Bina town — not in Sagar district. Kept as printed;
  the station name is also kept as printed ("Mahuta Ghat, Agasod,
  Bina"). The order (after Orchha, before Hamirpur) follows the
  coordinates, not the NWMP district.
- **NWMP 30079 (BET-10, Sukma-Dukma dam) — longitude.** NWMP
  2024 prints longitude 78.942306, while the dam's published
  location is ~78.49–78.54E near Babina, ~31 km south of Jhansi
  (Wikidata Point(78.542777777, 25.189722222); Hidden Routes
  25.2014N, 78.4872E). The station is described as DOWNSTREAM of
  the dam, so its coordinates are the monitoring point, not the
  dam — kept as published. Latitude (25.192122) agrees with the
  dam's latitude (~25.19–25.20) either way.
- **NWMP 1614 / 2124 (BET-05 / BET-06, Vidisha) — paired
  stations ~70 m apart.** Intake well (23.541173, 77.801938) and
  Charantirghat (23.540606, 77.802246). Both are kept: the two
  rows carry different readings (BOD means 1.5 vs 2.1; DO minima
  4.3 vs 5.0; FC medians 21 vs 30). Order between them is
  effectively arbitrary at this separation; 1614 is listed first
  (marginally further north).
- **NWMP 2108 / 30080 (BET-08 / BET-09, Bina / Kanjia) — order.**
  J.P. Thermal Power, Bina (24.317042, 78.127198) is listed before
  Kanjia road bridge (24.399306, 78.178167) by latitude; the order
  between these two is approximate — the river's course through
  the Bina–Ashoknagar reach is not resolved to better than this
  by the sources used.
- **Downstream ordering, general:** follows the river's
  south-west to north-east course (Mandideep 23.07N → Hamirpur
  25.94N). Sukma-Dukma dam (BET-10) is upstream of Orchha
  (BET-11): the dam sits ~31 km south of Jhansi near Babina, and
  the SANDRP upstream walk from Orchha (Dec 2019) passes
  Sukma-Dukma going south. PRS stretch names that read
  downstream-to-upstream ("Hamirpur to downstream at Sukma-Dukma
  dam") are endpoint lists, not flow order.
- **State assignments** follow NWMP 2024 as printed: Madhya
  Pradesh for BET-01…09, BET-11, BET-12; Uttar Pradesh for
  BET-10 (Jhansi) and BET-13 (Hamirpur). The NWMP sub-basin
  column prints BETWA for the MP stations and YAMUNA for 3832
  (Orchha) and 2107 — an administrative grouping, not a
  different river; both are on the Betwa main stem.

## Bacteriological gaps

- **FS sits at the reporting floor almost everywhere.** FS median
  is 2 MPN/100 ml at all 11 stations where FS is published, and
  its full range is 2–2 at all 11 — read as "≤2", not as a measured
  concentration. FS is effectively uninformative in this basin in
  2024. FS is not published at all for Kanjia (30080) and
  Hamirpur (1356).
- **FC floor:** the lowest published FC value is 2 MPN/100 ml
  (Bina thermal plant, Orchha, Mahuta Ghat — FC median 2, range
  2–2). Read as "≤2".
- **Thin-n medians — the two worst FC figures:** Kanjia (30080,
  BET-09) FC 6,400 rests on n=4 readings spanning 2–350,000
  MPN/100 ml — the median is dominated by an extreme reading and
  must not be read as a typical value; TC median 17,000 (n=4,
  range 2,000–1,300,000) tells the same story. Hamirpur (1356,
  BET-13) FC 3,550 rests on n=2 (1,700–5,400); TC 5,900 (n=2,
  2,600–9,200). Sukma-Dukma (30079, BET-10) FC 1,001 rests on
  n=4 (2–2,000) and its FS median on n=1. These are thin medians,
  flagged in the `source` strings and here.
- **E. coli:** published for only 1 station (Sukma-Dukma, 30079,
  n=1, median 2 MPN/100 ml). Noted in the per-row `source`
  string; there is no E. coli column in the schema.
- **No FC gap of the Mahanadi kind:** every Betwa station has an
  FC median published (13/13), unlike the Mahanadi file's TC-only
  stations.

## Discrepancies and quirks (all flagged in the per-row `source` strings)

- **PRS 2025 Annexure II column shift:** see "Cross-checks" — the
  five MP Betwa 2022–23 maxima are attributed in reading order;
  the 20.4 → Charantirghat attribution is corroborated by
  Annexure X and by Ground Report.
- **PRS 2022 "Kanjiya" spelling:** PRS 2022 calls the stretch
  "Mandideep to Vidisha and along Kanjiya"; PRS 2025 and NWMP
  2024 spell it Kanjia. Same place.
- **PRS 2022 Govind Sagar station (1735):** Annexure I lists
  "River Betwa at Govind Sagar, U.P." with max BOD 3.9 (2019 &
  2021), and the UP stretch was "Govind Sagar to Hamirpur" (IV,
  max 6.1). There is NO Govind Sagar station in NWMP 2024, so it
  has no row in this file; the UP stretch in PRS 2025 is
  redefined as Hamirpur → Sukma-Dukma (V). See "Gaps".
- **Conductivity anomalies (published as printed):** J.P. Thermal
  Power, Bina (2108) max 5,464 umho/cm; Charantirghat (2124) max
  4,248 umho/cm; Hamirpur (1356) max 1,829 umho/cm — all far
  above the neighbouring stations (all <1,400 except Nayapur
  1,380). No explanation is published in the bulletin.
- **Turbidity maxima (published as printed):** Charantirghat
  (2124) 121.5 mg/l; Bais D/S (2125) 120 mg/l; Vidisha intake
  (1614) 106.4 mg/l — the three Vidisha stations share the
  highest turbidity in the file, an order above the Bina–Orchha
  reach (≤49.1).
- **COD standard deviation blank:** NWMP 2024 publishes no COD
  std for 2107 and 2108 (both COD mean 5.0, n=6, range 5–5);
  recorded as "std not published" in the `source` strings.
- **BOD floored at 1.0:** minima of exactly 1.0 mg/l at Vidisha
  intake (1614) and Sukma-Dukma (30079) — read as "≤1.0", per the
  Subarnarekha / Periyar / Mahanadi precedent.
- **Ground Report's presentation:** the article reports the 20.4
  → 4.2 change and the other 2024 figures (4.7, 2.9, 2.9, 3.2)
  without the word "maximum". All six are maxima (PRS 2025
  Annexure II / XIV); this file labels them as such everywhere.
- **MPPCB Action Plan figures (indexed text only):** the
  search-indexed text of the action plan shows a sampling result
  of pH 8.62, BOD 16 mg/l, COD 128.4 mg/l, TS 541 mg/l, TDS
  (truncated in the excerpt), and an "Av. Results" line of pH
  7.42, BOD 9.0 mg/l, COD 67.2 mg/l, TS 1,796 mg/l, TDS 1,548
  mg/l, TSS 248 mg/l, chloride 137.3 mg/l. **No sampling point,
  date or n= is attached to either line in the excerpts seen, and
  the PDF itself could not be retrieved** — so these figures are
  NOTES context only, never in a cell, and must not be quoted as
  station readings. The action plan's stretch is Mandideep to
  Vidisha (~100 km from Jhirri village), prepared under the NGT
  order of 20/09/2018 in OA 673/2018, with a bathing target of
  BOD < 3 mg/l and FC < 500 MPN/100 ml.
- **NWMP 2107/2108 name wrap:** the parser's raw name strings
  for these two stations carry fragments of neighbouring rows (a
  known `-layout` artefact also seen in the Tapi parse); station
  names in the CSV are the cleaned NWMP names, and the numbers
  were verified against the `-layout` text lines directly.

## Gaps — what is not in this file

- No multi-year annual-mean series for any station; no trend for
  any station (see "Snapshots vs series").
- **No NWMP 2023 bulletin was parsed: it was NOT retrievable in
  this session.** CPCB's NWMP Data 2023 page
  (https://cpcb.gov.in/nwmp-data-2023/) lists "Water Quality of
  Rivers – 2023" for download at
  https://cpcb.gov.in/wqm/2023/WQuality_River-Data-2023.pdf, but
  the fetch of that PDF timed out and was not retried. A NWMP
  2023 parse would (a) verify the 20.4 mg/l maximum at
  Charantirghat against the underlying annual data, (b) supply
  2023 annual means — the missing half of a genuine two-year
  series — and (c) pin the 2022–23 maxima to 2022 or 2023. This
  is the single most valuable follow-up for this layer.
- No NWMP 2024 station at the origin (Jhirri/Jheri village), in
  the Bhopal reach, at Ganj Basoda, at Rajghat/Parichha dam, at
  Govind Sagar (1735 — in PRS 2022 Annexure I only), or on the
  Bina river (which joins the Betwa in the Sagar reach). The
  Betwa–Bina confluence reach is therefore unmonitored in this
  file between Kanjia (BET-09) and Sukma-Dukma (BET-10).
- No MPPCB Action Plan Annexure-1 analysis reports read in full
  (PDF not retrievable — see "Sources" item 8); the two indexed
  figures quoted above are unattributed to a sampling point.
- No NGT order text or inspection report read in full: the
  August 2024 inspection findings and the suo motu directions
  are recorded as reported by Ground Report (6 Feb 2026), not
  from the NGT order itself. The OA number of the suo motu
  matter is not stated in the reporting seen and is not recorded
  here.
- No drain-load figures in this file — the ~10 MLD untreated
  inflow and the Chorghat/Gaushala/cemetery drains are drains,
  not river stations, per the programme's rule; they belong to
  the drains layer.
- No E. coli column in the schema; the single published E. coli
  median (Sukma-Dukma, n=1, 2 MPN/100 ml) is noted in the
  per-row `source` string only.
- FS is unpublished for 2 stations and at the reporting floor (2)
  at all 11 others — FS is effectively uninformative in this
  basin in 2024.

## Files

- `water_quality.csv` — 13 rows, BET-01…BET-13 (this directory).
- `water_quality.geojson` — same 13 rows as points; properties
  mirror the CSV row, no JSON booleans.
- `wq_NOTES.md` — this file.
- `work/wq/build_wq_betwa.py` — build script (ORDER list, PRS/MPR
  dicts, contest text, `source_text`, validation asserts
  including the Annexure XIV = NWMP 2024 max check).
  Re-running it regenerates the CSV and the GeoJSON.
- `work/wq/parse_nwmp2024_bet.py`, `work/wq/nwmp2024_betwa_parsed.json`,
  `work/wq/parse_bet.log` — NWMP 2024 parsing inputs/outputs. The
  parsed values were additionally cross-checked against the
  `-layout` text of the same bulletin, with identical results.
- `work/wq/raw/` — source files used: MP MPR March 2024 PDF +
  txt; MP MPR July 2026 PDF + txt. The NWMP 2024 and PRS 2022 /
  PRS 2025 PDFs and txts live in `../tapi/work/wq/raw/` and are
  NOT duplicated here. No local copy of the MP MPR January 2024
  or of the MPPCB Betwa Action Plan PDF was obtained (see
  "Sources" items 6 and 8).
