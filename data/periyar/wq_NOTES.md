# Periyar — water quality notes

River: Periyar, Kerala's longest river (244 km published), Mullaperiyar /
Periyar Tiger Reserve → Idukki reservoir → Bhoothathankettu → Kalady →
Aluva → Arabian Sea (two mouths: the Edayar branch into the Vembanad
backwaters near Kochi, and the Muttar branch at Azhikode / Kodungallur).
Dataset: **14 stations — 7 on the main stem (PER-01…PER-07), 5 on the
Eloor / southern (Edayar) branch (PER-08…PER-12), 2 on tributaries
(PER-13…PER-14)**, in downstream order within each group. Anchor year:
**2024** (CPCB NWMP). Station codes PER-01… follow the river downstream;
see "Ordering — the Aluva bifurcation" below for why the Eloor-branch
stations sit after the Azhikode mouth station.

Files: `water_quality.csv`, `water_quality.geojson` (14 point features, same
properties as the CSV), built by `work/build_wq_periyar.py` from
`work/nwmp2024_periyar_parsed.json` (CPCB NWMP 2024, parsed + verified)
and `work/station_order.json` (OSM river-km / offsets).

## Headlines

- **Worst station by BOD, 2024 annual mean: PER-07, Periyar at Azhikode
  Ferry, Kodungallur — 2.2 mg/l** (n=12, range 1.0–3.5). Next:
  PER-06 Purappallikadavu and PER-10 Pathalam, both 2.0 mg/l. **All 14
  annual means are at or below 2.2 mg/l** — i.e. within the bathing-water
  BOD limit (3 mg/l) on annual means alone. The pollution story of this
  river is in the **maxima, the faecal counts and the events**, not in the
  2024 means. The highest single 2024 BOD reading is 4.3 mg/l (PER-04
  Kalady); next 4.2 mg/l at PER-05 KWA Intake, Aluva and PER-06
  Purappallikadavu.
- **Worst station by FC, 2024 median: PER-08, Periyar at Sewage Discharge
  Point, Aluva — 1,400 MPN/100 ml** (n=12, range 490–3,900). Next:
  PER-11 Kalamassery and PER-05 KWA Intake, Aluva, both 1,200; PER-12
  Aluva-Eloor 880; PER-04 Kalady 810. **6 of 14 stations have 2024 FC
  medians above 500 MPN/100 ml** (the outdoor-bathing faecal-coliform
  criterion); none exceeds 2,500 as a median. The highest single 2024 FC
  reading is 20,000 MPN/100 ml (PER-04 Kalady). The cleanest FC median
  is PER-13 Edamalayar Reservoir, 26 MPN/100 ml.
- **Lowest DO annual minimum: PER-11, Kalamassery — 3.8 mg/l.** Next:
  PER-07 Azhikode 4.0, PER-09 Muppathadam 4.1, PER-12 Aluva-Eloor 4.3,
  PER-08 Sewage Discharge Point 4.5, PER-14 Kooror Thodu 4.5, PER-03
  Bhoothathankettu 4.6. **7 of 14 stations have a DO annual minimum
  below 5 mg/l** (the bathing-water DO criterion) — but these are annual
  minima, i.e. the worst single reading of the year, not typical levels.
  The upstream reservoirs are well oxygenated (PER-01 Panamkutty DO min
  7.0, PER-02 Kulamavu 6.4, PER-13 Edamalayar 6.3).
- **Worst stretch: Periyar from Pathalam to Kodungallur, Priority IV**
  (CPCB PRS 2025, max BOD 6.4 mg/l in 2022–23, recorded at
  Kodungallur / Azhikode). In PRS 2022 the same river was listed as
  three Priority V stretches — Alwaye-Eloor, Purappallikavu and
  Kalamassery (max BOD 3.9 mg/l). The class rose from V to IV because
  the recorded maximum rose (3.9 → 6.4), not because the river got
  cleaner; the 2025 assessment merges the three into one stretch.
  Priority bands (CPCB): IV = max BOD 6.1–10.0 mg/l, V = 3.1–6.0 mg/l.
- **Greater Kochi is a Critically Polluted Area: CEPI 75.08, rank 24 of
  43** (CPCB 2009–10 assessment; sub-indices Air 57.00, Water 64.00,
  Land 54.00). KSPCB's Action Plan for Greater Kochi Area (24 Jul 2010)
  records the same rank and score. A later interim CEPI reassessment
  (CPCB, 2011 monitoring) gave Greater Kochi 57.39 overall — recorded
  here as the alternate; the 75.08 / rank-24 figure is the one the
  action plan and the NGT record use.

## Series or snapshots? Snapshots only

- **No station has a genuine multi-year series.** The file's only
  comparable year is **2024** (CPCB NWMP annual means/medians, all 14
  stations). `bod_change_pct` and `bod_trend` are therefore **blank for
  every row** — a single trend label would mislead (Brahmaputra
  precedent).
- **No 2014 snapshot.** CPCB's "Water Quality Status of Indian Rivers
  2014" table as retrieved (`raw/cpcb_riverwater_2014.html`) contains no
  Kerala stations at all, so no `bod_2014` exists for any Periyar
  station.
- **No annual values for 2021–2023 were retrievable.** KSPCB annual
  reports / year-wise tables (e.g. Indiastat's Kerala water-quality
  series) could not be retrieved in usable form. This is the biggest
  data gap in the file (see Gaps).
- **Two single months, not a series.** KSPCB's polluted-stretch monthly
  monitoring gives single grab samples for 5 stations in Feb and Mar
  2026 (KSPCB MPR, Feb 2026 report — the file contains both months'
  tables). They are in the per-row `source` text only: they are single
  samples, not annual means, and there is no 2026 column. They show how
  volatile single samples are — e.g. PER-10 Pathalam BOD 5.4 mg/l on
  10 Feb 2026 but 1.4 mg/l on 3 Mar 2026; PER-12 Aluva-Eloor BOD 3.9
  (Feb) vs 5.1 (Mar); PER-08 Sewage Discharge Point FC 1,200 (Feb) vs
  4,900 (Mar). Do not read them as trends.
- **PRS maxima are not yearly cells.** CPCB PRS 2025 maxima (2022–23)
  and PRS 2022 maxima go in the per-row `source` text and in the notes,
  never in `bod_2022`/`bod_2023` — a maximum is not a mean.

### Per-station table (NWMP 2024)

| Code | Station | BOD mean (range) | DO min | FC median | FS median |
|---|---|---|---|---|---|
| PER-01 | Panamkutty Bridge, Idukki | 1.8 (1.5–2.1) | 7.0 | 200 | 205 |
| PER-02 | Kulamavu Reservoir, Idukki | 1.6 (1.1–2.0) | 6.4 | 200 | 100 |
| PER-03 | Bhoothathankettu Reservoir | 1.8 (1.0–3.9) | 4.6 | 145 | 29 |
| PER-04 | Kalady | 1.8 (1.0–4.3) | 6.1 | 810 | 205 |
| PER-05 | KWA Intake, Aluva | 1.7 (1.0–4.2) | 5.1 | 1,200 | 120 |
| PER-06 | Purappallikadavu | 2.0 (1.0–4.2) | 5.2 | 285 | 92 |
| PER-07 | Azhikode Ferry, Kodungallur | **2.2 (1.0–3.5)** | 4.0 | 265 | — |
| PER-08 | Sewage Discharge Point, Aluva | 1.3 (1.0–2.7) | 4.5 | **1,400** | 240 |
| PER-09 | Muppathadam | 1.3 (1.0–2.1) | 4.1 | 295 | 105 |
| PER-10 | Pathalam | 2.0 (1.0–3.5) | 5.5 | 630 | 110 |
| PER-11 | Kalamassery | 1.5 (1.0–3.0) | **3.8** | 1,200 | 132 |
| PER-12 | Aluva-Eloor | 1.9 (1.0–3.4) | 4.3 | 880 | 110 |
| PER-13 | Edamalayar Reservoir (trib.) | 1.2 (1.0–1.9) | 6.3 | 26 | 17 |
| PER-14 | Kooror Thodu (trib.) | 1.0 (1.0–1.4) | 4.5 | 53 | 172 |

BOD/DO in mg/l; FC/FS in MPN/100 ml. DO is the annual minimum; FC/FS
are medians. Full ranges (BOD/DO/pH/FC/TC/FS/COD/conductivity/TDS/
turbidity) are in each row's `source` text.

## Ordering — the Aluva bifurcation

Just west of Aluva the Periyar splits into two branches — the southern
**Edayar** branch (through Eloor to the Vembanad backwaters near Kochi)
and the northern **Muttar** branch (via Purappallikadavu to Azhikode /
Kodungallur), per Chandni et al. 2026 ("close to Edamula, the Periyar
splits into two tributaries, the Edayar and Muttar rivers"). The OSM
relation's 24-way continuous main chain (relation 11778217, members
2–25) runs origin → Azhikode along the northern branch (261.1 km along
the mapped line, vs 244 km published — the mapped line includes
reservoir arms and meanders; the 17 km difference is flagged, not
reconciled). The southern branch is a single 29.4 km member way
(204216861, Aluva → backwaters). The station order follows that
structure: PER-01…PER-07 on the main chain, PER-08…PER-12 downstream
along the branch way, PER-13…PER-14 tributaries. The Eloor branch is
the pollution core, so its stations sitting after the Azhikode mouth
station is a quirk of the bifurcation, not a claim that Pathalam is
downstream of Azhikode — the NOTES and the `group` field in
`work/station_order.json` say so explicitly.

| Code | Station | Line | River-km | Off-line |
|---|---|---|---|---|
| PER-01 | Panamkutty Bridge | main chain | 142.8 | 0.00 km |
| PER-02 | Kulamavu Reservoir | main chain | — (see below) | 10.45 km |
| PER-03 | Bhoothathankettu Reservoir | main chain | 185.7 | 0.01 km |
| PER-04 | Kalady | main chain | 215.1 | 0.00 km |
| PER-05 | KWA Intake, Aluva | main chain | 233.5 | 0.01 km |
| PER-06 | Purappallikadavu | main chain | 245.7 | 0.01 km |
| PER-07 | Azhikode Ferry | main chain | 259.3 | 0.14 km |
| PER-08 | Sewage Discharge Point, Aluva | Edayar branch | 2.6 | 0.00 km |
| PER-09 | Muppathadam | Edayar branch | 7.2 | 0.09 km |
| PER-10 | Pathalam | Edayar branch | 7.6 | 0.08 km |
| PER-11 | Kalamassery | Edayar branch | 8.6 | 1.46 km |
| PER-12 | Aluva-Eloor | Edayar branch | 15.6 | 0.06 km |
| PER-13 | Edamalayar Reservoir | tributary | 188.4* | 10.04 km |
| PER-14 | Kooror Thodu | tributary | 185.6* | 9.92 km |

\* Tributary river-km is the nearest main-stem point, not a position on
the tributary. Branch-way km is measured from the Aluva bifurcation.

## Heavy metals — recorded, not columnised

There is no heavy-metal column in the schema, so the findings live in
the `source` text of the Eloor-branch stations and here:

- **Kerala University, Dept of Geology (Sabu & Shaji), Journal of
  Geointerface, 2025** — post-monsoon sampling in the Aluva–Kochi
  industrial belt (Eloor, Ambalamughal, Brahmapuram, plus Edappally,
  Palarivattom, Thrikkakara downstream): heavy metals **titanium, gallium,
  barium, strontium and silver above permissible limits** in industrial
  areas; sodium/chloride/bicarbonate dominance; water **unfit even for
  irrigation** (sodium hazard — excess sodium degrades soil and cuts
  crop yields); chemical industries discharge **~17.35 MLD of highly
  polluted effluent daily**; downstream urban pockets comparatively less
  polluted. Reported by The Times of India, 25 Sep 2025. **The paper
  itself was not retrieved, so no numeric metal concentrations are
  recorded anywhere in this dataset** — only the qualitative exceedance
  as reported. Do not quote numbers for Ti/Ga/Ba/Sr/Ag from this file.
- **Chandni et al., Water Science (Springer), 2026** — "Trace metal and
  health risk analysis of water and soil of Periyar River basin, Kerala":
  14 surface-water + 14 riverbank-soil samples (Manjummel, Uliyannoor,
  Kuttikkattukara, Kalamassery, Muthirapadam, Eloor North and others);
  **lead and zinc in surface water above aquatic-life standards**; high
  Zn and Ni in soils; Cd contamination factors up to 86.7 in soil. Cited
  by cPeriyar (2026) as well.
- Older sediment work (KSCSTE environmental monitoring programme,
  post-monsoon 2007) found Periyar/estuary sediments the most
  heavy-metal contaminated of the study units — context only, no rows.

## The NGT record

Three clubbed cases on Periyar pollution, all before the NGT:

- **OA 395/2013 (SZ)** — suo motu, on a representation from Justice
  R. Bhaskaran (former judge) vs State of Kerala.
- **OA 396/2013 (SZ)** — **Shibu Manuel**, Secretary, Green Action
  Force vs Govt of India & Ors. (earlier OA 560/2018 before the
  Principal Bench).
- **OA 242/2016 (SZ)** — K. Muhammed Iqbal vs KSPCB.
- Joint order **27 May 2022** (OA 395 + 396/2013 + 242/2016): "the
  pollution of Periyar River is still continuing, to the detriment of
  public health and environment" after 15 years of litigation; Eloor
  holds **247+ chemical industries** with **30+ effluent pipes**
  discharging into the river. A five-member committee (CPCB, NEERI,
  SPCB, SEIAA, District Magistrate Ernakulam) was constituted 21 Jan
  2019 to survey the stretch and prepare a remediation action plan.
- **KSPCB status report, 16 Aug 2021** (OA 395/2013,
  `raw/ngt_oa395_status_report_kspcb_2021-08-16.pdf`): the combined
  committee found several drains "highly contaminated"; the worsening
  of water quality was attributed mostly to **sewage intrusion**
  (city/town discharges), with the Eloor–Edayar stretch the industrial
  exception; all industrial units with effluent treatment plants were
  found complying, but unauthorised discharges from small/medium units
  without ETPs were suspected; a common effluent treatment plant (CETP)
  at Edayar was under study (KWA entrusted). The report's own summary:
  main-stream BOD was below 3 mg/l and coliform near 500 cfu/100 ml
  "in almost all time of the year" — i.e. the main stem met bathing
  norms on average while the drains did not.
- **KSPCB Action Plan for Rejuvenation of River Periyar
  (Alwaye-Eloor to Kalamassery Stretch, Priority-V), 2019** — the
  Priority-V action plan for the Eloor stretch. Cited by the cPeriyar
  pollution-load-mapping report (2026) and in the Springer reference
  list; the plan document itself was not retrieved, so its internal
  figures are not used here.
- **May 2024 fish kill — fresh NGT cases:** OA 184/2024, 233/2024,
  234/2024 and 287/2024 (SZ), suo motu on press reports of the
  20–21 May 2024 kill (see Events). NGT order 20 Aug 2024 notes the
  KUFOS/CMFRI findings contradict KSPCB's and directs CPCB to produce
  both study reports.

## Dated events (incidents, not data rows)

Fish kills and colour changes are recorded here with dates and sources,
never as water-quality rows:

- **1971** — first major fish kill recorded in the Periyar near Eloor
  (The News Minute, 2020 feature).
- **April 1990** — toluene discharged into the Kuzhikandam canal caught
  fire; KSPCB inquiry found Hindustan Insecticides effluent not
  properly treated (The News Minute, 2020).
- **January 2020** — major fish kill in the Muttar, a Periyar branch
  (The News Minute, 28 Jan 2020). KSPCB in-depth sampling at Pathalam
  and Manjummel around this period recorded DO **as low as 0.19 mg/l
  downstream of Pathalam** and attributed river decolouration and
  sediment settlement primarily to sewage intrusion, not industrial
  effluent (New Indian Express, 2020, via cPeriyar 2026).
- **20–21 May 2024 — mass fish kill, Eloor** (the best-documented
  event). At 3 p.m. on 20 May the Irrigation Department opened three
  shutters of the Pathalam regulator-cum-bridge after heavy rain;
  stagnant, high-organic-load, DO-depleted water plus settled sludge
  gushed downstream into saline water at high tide. At Vettukadavu DO
  fell from **6.8 mg/l in the morning to 3.2 mg/l at night**. Dead fish
  were found by dawn on 21 May at Vettukadavu, Eloor Ferry,
  Cheranalloor, Varapuzha, Kadamakudy and Kothad; the river turned
  black near the bund. KSPCB blamed the DO crash from the shutter
  opening and found no unauthorised discharge from the five industries
  permitted to discharge treated effluent (but closed a chicken-waste
  rendering unit, Alliance Marine Products, on 22 May 2024). KUFOS
  (Kerala University of Fisheries and Ocean Studies) reported toxic
  hydrogen sulphide and ammonia in the water — contradicting KSPCB.
  2024 alone saw **eight fish kills in the Periyar** (The Hindu,
  21 May 2024); activists reported the river turning black 15+ times
  in four months. Kerala High Court committee final report 28 Oct 2024.
  Sources: KSPCB report in NGT OA 287/2024
  (`raw/ngt_oa287_2024_kspcb_fishkill_report.pdf`); Mongabay India,
  11 Jul 2024; The Hindu, 21 May 2024; NGT order 20 Aug 2024
  (OA 184/233/234 of 2024).
- **22 Aug 2026** — river discolouration/foam near Pathalam reported by
  local activists (press-reported; not lab-verified).
- **2 Sep 2026** — white froth/foam on the Periyar at the Pathalam
  regulator-cum-bridge; KSPCB collected samples; on 3 Sep 2026 KSPCB
  issued a notice to FACT (Fertilisers and Chemicals Travancore) after
  initial tests showed elevated oil and grease but were inconclusive;
  FACT said the foam may have come from an old leachate deposit.
  Sources: The New Indian Express, 2 Sep 2026; The Hindu, 3 Sep 2026
  (as summarised in social-media posts of the articles — the articles
  themselves were not retrieved).

## Drain water quality (supporting evidence, not river rows)

KSPCB drain monitoring reproduced in the cPeriyar pollution-load-mapping
report (2026) shows how bad the inflows are: **Pathalam Bridge sewerage
pipe — BOD 305 mg/l, TC 800 MPN/100 ml**; **Edayattu Chaal (Muttar) —
BOD 120 mg/l, TC 300 MPN/100 ml**. The reproduced table's column
alignment is unclear for the minor parameters, so only BOD and TC are
quoted here. These are drain readings, not river stations — they
explain the river's faecal load, they are not rows.

## Reading the numbers — caveats

- **NWMP BOD readings are floored at 1.0.** BOD minima are exactly 1.0
  at 12 of 14 stations (exceptions: Kulamavu 1.1, Panamkutty 1.5) — the
  NWMP table records sub-1.0 readings as 1.0 (same flooring as the
  Narmada file, where GPCB monthly data confirmed it). Treat a 1.0
  minimum as "≤1.0", and Kooror Thodu's 2024 mean of exactly 1.0
  likewise.
- **FC minimum 2 is the reporting floor, not a measured 2.** Five
  stations have FC minima of exactly 2 MPN/100 ml (Edamalayar,
  Azhikode, Kulamavu, Panamkutty, Kooror Thodu). No station has an FC
  *median* of 2 — unlike Narmada, where 33 of 63 medians sat on the
  floor — so every Periyar FC median carries real faecal signal.
- **DO "latest" is the annual minimum** (Narmada/Brahmaputra
  convention), i.e. the worst single reading of the year, not the
  typical level. A low DO minimum with a low BOD mean (e.g. Kalamassery
  3.8 / BOD 1.5) is a spot event, not a dead reach — but the May 2024
  fish kill shows such spot events do kill fish.
- **pH has no annual mean.** NWMP 2024 publishes only pH min/max, so
  `ph_latest` and all `ph_YYYY` cells are blank; ranges are in the
  source text. Widest pH range: KWA Intake, Aluva 6.3–9.44.
- **FS is published for 13 of 14 stations**; only Azhikode Ferry lacks
  an FS median (NWMP 2024 publishes FC only there — TC is blank too).
- **Azhikode Ferry is the thinnest row.** Temperature not monitored
  (blank in the NWMP table), COD entirely blank, TDS blank, TC/FS
  blank; conductivity is published as 5–5 µmho/cm (as printed — very
  low for an estuary mouth station, recorded as published, not
  corrected). Its DO maximum of 11.0 mg/l is the highest in the file
  (supersaturated; estuarine/algal, as published).
- **Edamalayar COD max is blank** in the NWMP table (COD mean 12.0
  rests on min 5, mean 12.0 — recorded as published).
- **Sewage Discharge Point, Aluva (NWMP 1338) is listed with district
  "ERODE" in the NWMP table** — a CPCB typo (Erode is in Tamil Nadu);
  the station is at Aluva, Ernakulam, Kerala. The file uses Ernakulam.
- **KSPCB Feb/Mar 2026 values are single samples.** See "Series or
  snapshots?" — do not annualise them.
- **cPeriyar vs NWMP/PRS on Pathalam 2024 max BOD.** cPeriyar (2026)
  quotes 3.4 mg/l for Pathalam in 2024; NWMP 2024 gives a 2024 maximum
  of 3.5 mg/l and PRS 2025 Annexure XIV agrees (3.5). The file uses
  3.5 and records 3.4 as the alternate in PER-10's source text.

## Coordinates — decisions

- **One river-km left blank: PER-02 (NWMP 5208, Kulamavu).** The
  station sits on the Idukki reservoir at the dam; the OSM river line
  skirts the reservoir's eastern edge, ~10.45 km away, and its nearest
  main-chain point (125.1 km) lies *upstream* of Panamkutty (142.8 km)
  — an artefact of the reservoir geometry. The dam is downstream of
  the Panamkutty inflow reach, so PER-02's position is assigned by
  geography (between PER-01 and PER-03) and its river-km is blank in
  `work/station_order.json` rather than recorded as 125.1. The
  published coordinate itself is kept.
- **Kalamassery (PER-11) plots 1.46 km off the main chain** — it is on
  the Eloor branch; kept as published.
- **Tributary stations are off-stem by design:** Edamalayar Reservoir
  10.04 km and Kooror Thodu 9.92 km from the nearest main-stem point.
- **All other stations plot within 0.15 km of their line** (main chain
  or branch way). Coordinates are CPCB NWMP 2024 published station
  coordinates throughout; nothing was guessed.

## Gaps (biggest first)

1. **No annual values for 2021–2023 — the biggest gap.** No KSPCB
   annual means for any Periyar station were retrievable (see "Series
   or snapshots?"). Consequence: the file is a single-year snapshot;
   no trend can be stated for any station.
2. **No monthly series for any station.** Only two single months
   (Feb/Mar 2026, 5 stations) exist in hand. KSPCB monitors these
   stations monthly — the monthly tables for other months/years were
   not retrieved.
3. **No numeric heavy-metal concentrations.** Both metal studies are
   recorded qualitatively (exceedance reported, no numbers in hand);
   the Kerala University paper itself was not retrieved.
4. **No station on the ~30 km Bhoothathankettu–Kalady reach**
   (Malayattoor reach) and none on the Edayar branch downstream of
   Aluva-Eloor to the backwaters, nor on the Muttar branch between
   Purappallikadavu and Azhikode. The NWMP network has no station in
   those reaches.
5. **No 2014 snapshot** (see above) and no pre-2024 CPCB annual means
   in hand.
6. **No drain/STP load data in this file** — that is the companion
   workstream (drains, STPs, towns); this file is water quality only.

## Sources

- **CPCB NWMP 2024, detailed tables** — physicochemical (96 pp) and
  bectological (70 pp) PDFs, downloaded from cpcb.gov.in (NWMP annual
  data). Saved as `raw/cpcb_nwmp2024_rivers_physicochemical.pdf`
  (+ `.txt`) and `raw/cpcb_nwmp2024_rivers_bectological.pdf` (+ `.txt`).
  All 2024 values in the CSV come from these two tables. Parser:
  `work/parse_nwmp2024.py` → `work/nwmp2024_periyar_parsed.json`.
  Verification: every BOD mean, DO minimum, FC median and FS median
  was cross-checked against the raw `-layout` text lines for all 14
  stations (0 diffs), and the three BOD maxima checkable against CPCB
  PRS 2025 Annexure XIV match exactly (Pathalam 3.5, Aluva-Eloor 3.4,
  Azhikode 3.5). Two parser blind spots were caught and fixed in the
  process: (a) the `-layout` text columns drift up to ~6 characters
  between pages, so absolute text-column windows misassigned fields on
  6 of 14 rows (e.g. Pathalam BOD mean read as 1.0 instead of 2.0) —
  the parser now anchors numbers to each PDF page's own header
  sub-columns via `pdftotext -bbox`; (b) Kerala latitudes are 1-digit
  (9.8–10.2° N), so the Narmada parser's 2-digit latitude pattern
  silently dropped Kulamavu and Panamkutty.
- **CPCB, "Polluted River Stretches for Restoration of Water Quality,
  2025"** (assessment based on 2022 & 2023 data) — Table 3.15 (Kerala:
  Periyar Pathalam–Kodungallur, Priority IV), Annexure II (max BOD
  2022–23: Azhikode/Kodungallur 6.4, Pathalam 3.9, Aluva-Eloor 3.2),
  Annexure XIV (max BOD 2024: Pathalam 3.5, Aluva-Eloor 3.4, Azhikode
  3.5). Read from `raw/cpcb_prs_2025.txt` (same source document as the
  other rivers' copies).
- **CPCB, "Polluted River Stretches … 2022"** — Periyar Priority V
  stretches Alwaye-Eloor (max BOD 3.3), Kalamassery (3.6),
  Purappallikavu (3.9). Read from
  `../brahmaputra/raw/cpcb_prs_2022.txt` (same source document).
- **CPCB, "Water Quality Status of Indian Rivers 2014"** —
  `raw/cpcb_riverwater_2014.html` — contains no Kerala stations; no
  2014 values exist in this file (see above).
- **KSPCB MPR, February 2026 report** (contains Feb + Mar 2026
  polluted-stretch tables) — single-sample values for NWMP 17, 1338,
  2334, 2335, 3468. `raw/kerala_mpr_feb2026.pdf` (+ `.txt`). The
  March 2026 MPR (`raw/kerala_mpr_mar2026.pdf` + `.txt`) contains no
  Periyar polluted-stretch table.
- **KSPCB, Action Plan for Greater Kochi Area (24 Jul 2010)** — CEPI
  75.08, rank 24 of 43 CPAs. Via Docslib copy of the plan; the CEPI
  score is corroborated by CPCB's own CEPI table (PIB release 8 Mar
  2010: Cochin 75.08) and the NGT order in OA 1038/2018 (Greater
  Kochin 75.08). Sub-indices (Air 57.00, Water 64.00, Land 54.00)
  from CPCB's "Comprehensive Environmental Assessment of Industrial
  Clusters" table. The 2011 interim reassessment (57.39) is from
  CPCB's "Interim assessment of CEPI-2011" (cpcb.nic.in).
- **NGT OA 395/2013 + OA 396/2013 (Shibu Manuel) + OA 242/2016
  (Iqbal), joint order 27 May 2022** (indiankanoon.org/doc/181689435/)
  — "pollution still continuing", 247+ industries, 30+ effluent pipes.
  **KSPCB status report 16 Aug 2021** in OA 395/2013:
  `raw/ngt_oa395_status_report_kspcb_2021-08-16.pdf` (the `.txt` is a
  pdftotext extraction of the same PDF).
- **NGT OA 287/2024 — KSPCB report on the 20–21 May 2024 fish kill**
  (greentribunal.gov.in): `raw/ngt_oa287_2024_kspcb_fishkill_report.pdf`
  (+ `.txt`). DO 6.8 → 3.2 mg/l at Vettukadavu; five industries
  permitted to discharge treated effluent; Alliance Marine Products
  closure 22 May 2024; High Court committee final report 28 Oct 2024.
- **KUFOS findings on the May 2024 kill** (H2S + ammonia, contradicting
  KSPCB): Mongabay India, 11 Jul 2024; Mathrubhumi, 25 May 2024; The
  New Indian Express, 26 May 2024 — secondary reporting, flagged as
  such; the KUFOS report itself was not retrieved.
- **Kerala University heavy-metals study (Sabu & Shaji, Journal of
  Geointerface, 2025)**: as reported by The Times of India, 25 Sep
  2025 ("Eloor industrial region study shows critical water changes").
  The paper itself was not retrieved — no numeric concentrations.
- **Chandni et al., "Trace metal and health risk analysis of water and
  soil of Periyar River basin, Kerala", Water Science (Springer), 2026**
  (link.springer.com/article/10.1007/s44533-025-00009-1) — 14 water +
  14 soil samples; Pb/Zn above aquatic-life standards; Edayar/Muttar
  bifurcation description.
- **cPeriyar / cGanga / NRCD, "Pollution Load Mapping of the Periyar
  River Basin", 2026** — `raw/cperiyar_pollution_load_mapping_periyar_2026.pdf`
  (+ `.txt`): PRS history (Pathalam–Aluva-Eloor Priority V,
  Aluva-Eloor–Kalamassery Priority V, Kodungallur Priority IV;
  2022–23 maxima 3.2–3.9 and 6.4; 2024 maxima 3.4/3.4/3.5 — Pathalam
  3.4 recorded as the alternate, see above); DO as low as 0.19 mg/l
  downstream of Pathalam (KSPCB sampling, via New Indian Express
  2020); drain water-quality table (Pathalam Bridge sewerage pipe BOD
  305, Edayattu Chaal BOD 120); citation of the KSPCB 2019 Action Plan
  for the Alwaye-Eloor to Kalamassery stretch.
- **KSPCB (2019), "Action plan for rejuvenation of stretch of River
  Periyar–Alwaye-Eloor to Kalamassery (Priority-V)"** — cited via the
  cPeriyar report and the Springer reference list; document not
  retrieved.
- **OSM centreline** — relation 11778217 (Periyar);
  `raw/osm_periyar_relation.xml`. Main chain (members 2–25) 261.1 km,
  1,804 points; Edayar branch way (member 1, 204216861) 29.4 km, 125
  points. Station projection in `work/station_order.json`.
- **Fish-kill / colour-change press**: The News Minute (2020 feature —
  1971 first kill, 1990 toluene fire, Jan 2020 Muttar kill); The Hindu,
  21 May 2024 (May 2024 kill, eight kills in 2024); SANDRP, 21 Nov 2024
  (compilation); The New Indian Express, 2 Sep 2026 and The Hindu,
  3 Sep 2026 (white froth at Pathalam; as summarised in social-media
  posts of the articles — flagged as press-reported).

## Method notes (for the next worker)

- NWMP 2024 layout: in the text dump each station's data sits on ONE
  lat/lon line; the STN code is printed at the start of a line AFTER
  the data line (physicochemical PDF) — so codes must be matched from
  following lines, and station names wrap across lines before and after.
  Bectological rows print the code on the data line itself. Bect rows
  must be matched to phys rows by **(lat, lon), not by code**.
- **Do not parse the -layout text columns positionally for the phys
  table.** The columns drift up to ~6 characters between pages; a
  fixed-window parse silently misreads 6 of 14 Periyar rows. Use
  `work/parse_nwmp2024.py` (bbox anchors per page). The bect table has
  no interior blanks (all Periyar rows carry 15 numbers except
  Azhikode with 5 = FC only), so positional parsing is safe there.
- NWMP 2024 column meanings: BOD = n, min, max, mean, std (+ Z-score);
  DO = min/max only; pH = min/max only (no mean); FC/TC/FS = n, min,
  max, median, std.
- `bod_latest` = NWMP 2024 annual mean; `do_latest` = NWMP 2024 annual
  MINIMUM; `ph_latest` blank; `fc_latest`/`fs_latest` = NWMP 2024
  medians. `as_of` = 2024 for all rows. `bod_2024` = NWMP mean for all
  rows.
- The sibling worker shares `data/periyar/raw/` and `work/` (drains,
  industries, STPs, river layers). Do not touch their files; the WQ
  layer's files are `water_quality.csv`, `water_quality.geojson`,
  `wq_NOTES.md`, `work/parse_nwmp2024.py`,
  `work/nwmp2024_periyar_parsed.json`, `work/build_wq_periyar.py`,
  `work/station_order.json`. Note: some `.txt` extractions in `raw/`
  were removed by the sibling during this build (cPeriyar industrial
  profile `.txt`, NGT OA395 `.txt`); the PDFs remain the citable
  source — cite PDFs, not the volatile `.txt` derivatives, for
  documents you did not extract yourself.
- Nothing in this file is estimated. Where a value is censored, floored,
  single-sample, or blank in the source table, the file says so in the
  row's source text and here.
