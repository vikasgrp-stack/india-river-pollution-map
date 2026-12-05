# Subarnarekha — water quality notes

River: Subarnarekha, Ranchi (Nagri) → Hatia → Getalsud → Muri →
Chandil → Jamshedpur → Ghatshila → Baharagora → Bay of Bengal
(Jharkhand → West Bengal → Odisha). Dataset: **28 stations — 25 on the
main stem (SUB-01…SUB-25), 3 on tributaries (SUB-26…SUB-28)**, in
downstream order. Anchor year: **2024** (CPCB NWMP). Station codes
SUB-01… follow the river downstream; tributary stations sit after the
main-stem mouth station.

Files: `water_quality.csv`, `water_quality.geojson` (28 point features,
same properties as the CSV), built by `work/build_wq_subarnarekha.py`
from `work/nwmp2024_subarnarekha_parsed.json` (CPCB NWMP 2024, parsed +
verified with the Periyar bbox parser, `work/parse_nwmp2024_sub.py`).

## Headlines

- **Worst station by BOD, 2024 annual mean (main stem): SUB-01,
  Subarnarekha at Ring Road Bridge, Sembo, Nagri, Ranchi — 2.6 mg/l**
  (n=12, range 2.0–3.2). Next: SUB-09 Rucca Dam 2.5; SUB-02 Hatia Dam,
  SUB-03 Hatia Road Bridge, SUB-04 Oberia Road Bridge, SUB-10 U/S
  Hindalco and SUB-11 Muri Road Bridge, all 2.4. **Every main-stem
  2024 annual mean is ≤2.6 mg/l** — i.e. within the bathing-water BOD
  limit (3 mg/l) on annual means alone. The pollution story of this
  river in 2024 is in the **maxima, the tributaries, the dissolved
  oxygen and the faecal counts**, not in the main-stem means.
- **Worst station by BOD, 2024 annual mean (whole file): SUB-28,
  Harmu River before meeting Subarnarekha (tributary) — 9.3 mg/l**
  (n=12, range 8.6–9.6). Next: SUB-27, Harmu near Harmu Bridge —
  7.6 mg/l (n=12, range 6.8–8.4). The Harmu is a small Ranchi
  tributary carrying the city's sewage; its two stations are the only
  ones in the file whose annual means exceed the 3 mg/l bathing limit,
  by 2.5× and 3.1×. Next-worst tributary: SUB-26 Kharkai before
  meeting Subarnarekha, 2.9 mg/l (n=10, range 2.2–4.2).
- **Worst station by FC, 2024 median: SUB-24, Subarnarekha at
  Lakhannath, Odisha — 9,200 MPN/100 ml** (n=3 only, range
  140–920,000). Next: SUB-22 Behragora 1,100 (n=3, range 45–2,200);
  SUB-25 Rajghat 340 (n=9, range 170–1,700); SUB-23 Gopiballavpur 45
  (n=3, range 45–4,900). **Only 4 of 28 stations have any FC value at
  all** (see "The bacteriological gap"). The Lakhannath median rests
  on 3 samples and its maximum single reading, 920,000 MPN/100 ml,
  is 1,840× the 500 bathing criterion — but with n=3 the median is
  the middle of three readings, so treat 9,200 as "very high, thinly
  sampled", not as a precise level. Do not compare it silently
  against Rajghat's n=9 median of 340.
- **Lowest DO annual minimum: SUB-03, Subarnarekha at Hatia Road
  Bridge, Ranchi — 2.9 mg/l.** Worse, its whole 2024 DO range was
  2.9–3.4 mg/l: the station never once reached the 4 mg/l bathing
  criterion in 2024. Next: SUB-27 Harmu near Harmu Bridge 3.2,
  SUB-04 Oberia Road Bridge 3.0, SUB-05 Intake Well Hatia Railway
  3.5, SUB-28 Harmu before meeting Subarnarekha 4.0, SUB-01 Nagri
  4.2, SUB-26 Kharkai 4.4. **7 of 28 stations have a DO annual
  minimum below 5 mg/l**; the four Ranchi urban-reach stations
  (SUB-03, SUB-04, SUB-05, SUB-27) plus the Harmu mouth (SUB-28)
  are the oxygen-poor core. Upstream dams are well oxygenated
  (SUB-02 Hatia Dam DO min 7.8, SUB-08 Getalsud 7.8, SUB-09 Rucca
  7.8, SUB-10 Hindalco 7.7).
- **Worst stretch: Subarnarekha from Hatia Road Bridge, Ranchi to
  Ghatshila Bridge, Priority IV** (CPCB PRS 2025; max BOD 6.1 mg/l
  in 2022–23, recorded at Namkum Road Bridge). Same Priority IV in
  PRS 2022 (max BOD 10.0 mg/l in 2019 & 2021, at D/S Jamshedpur)
  and in PRS 2018 (Hatia Dam to Jamshedpur, 3.4–10 mg/l). The class
  has stayed IV across all three assessments; the recorded maximum
  fell (10.0 → 6.1 → 3.0 at D/S Jamshedpur in 2024), but the stretch
  is still listed because Namkum's 2022–23 maximum (6.1) sits just
  inside the Priority IV band (6.1–10.0 mg/l). Priority bands (CPCB):
  IV = max BOD 6.1–10.0 mg/l, V = 3.1–6.0 mg/l.
- **The 2019–21 "among the highest-BOD rivers" claim — verified, and
  it is about maxima, not means.** CPCB PRS 2022 Annexure I gives
  station maximum BOD over 2019 & 2021: D/S Jamshedpur (Tata Nagar)
  **10.0 mg/l**, after Kharkai confluence 9.5, Namkum 6.8, Tatisilwai
  5.8, Jamshedpur 4.8, Hatia Road Bridge 3.5, Muri 3.4; Kharkai
  (tributary) 8.0. A 10.0 maximum is what put the river in the
  "most polluted on BOD" lists for 2019–21. It is NOT a 2024 value:
  the same station's 2024 maximum was 3.0 mg/l and its 2024 mean
  2.4 mg/l. Do not quote 10.0 as the river's current BOD.

## Series or snapshots? Snapshots only

- **No station has a genuine multi-year series.** The file's only
  comparable year is **2024** (CPCB NWMP annual means/medians, all
  28 stations). `bod_change_pct` and `bod_trend` are therefore
  **blank for every row** — a single trend label would mislead
  (Periyar/Brahmaputra precedent).
- **No 2014 values.** CPCB's "Water Quality Status of Indian Rivers
  2014" table as retrieved (`../periyar/raw/cpcb_riverwater_2014.html`)
  contains no Subarnarekha stations, so no `bod_2014` exists for any
  station in this file.
- **2012 annual means exist but have no column.** CPCB's 2012 river
  page (`raw/wq_cpcb_2012_subarnarekha.html`, fetched 28 Nov 2026)
  gives 2012 annual means for 11 of these stations. The schema has
  no 2012 column, so they are NOT in the CSV; they are recorded here
  as a snapshot-to-snapshot comparison only (same statistic — annual
  mean — both years, so the comparison is legitimate, but it is two
  snapshots 12 years apart, not a trend):

  | Station | BOD mean 2012 → 2024 | DO mean 2012 | FC mean 2012 |
  |---|---|---|---|
  | Rajghat (1641) | 1.3 → 1.3 | 7.7 | 8,100 |
  | Chandil Dam (2399) | 0.6 → 1.1 | 7.9 | — |
  | Chandil Bridge (48) | 0.8 → 1.1 | 8.0 | — |
  | Jamshedpur (24) | 2.3 → 2.2 | 7.4 | — |
  | D/S Jamshedpur (49) | 2.8 → 2.4 | 7.0 | — |
  | Ghatshila Rd Bridge (2387) | 0.7 → 1.4 | 8.0 | — |
  | Tatisilwai (23) | 3.1 → 2.0 | 7.6 | 223 |
  | Namkum (2385) | 5.4 → 2.2 | 7.0 | 223 |
  | Muri (2386) | 1.5 → 2.4 | 7.2 | — |
  | Hatia Dam (2395) | 1.2 → 2.4 | 7.2 | 133 |
  | Getalsud (2397) | 1.0 → 2.2 | 7.0 | 169 |

  FC means in 2012 are means, not medians — do not compare them
  against the 2024 medians (Rajghat FC mean 8,100 in 2012 vs median
  340 in 2024 is a mean-vs-median contrast as well as a 12-year gap).
- **PRS maxima are not yearly cells.** CPCB PRS maxima (2019 & 2021,
  2022–23, 2024) go in the per-row `source` text and in the notes,
  never in `bod_2019`/`bod_2021`/`bod_2022`/`bod_2023` — a maximum
  is not a mean. Cross-check: the PRS 2025 Annexure XIV (2024) maxima
  match the NWMP 2024 maxima exactly for all 8 stations listed
  (Hatia Rd 2.8, Namkum 2.4, Tatisilwai 2.4, Rucca 2.8, Before
  Kharkai 2.2, After Kharkai 3.0, D/S Jamshedpur 3.0, Ghatshila 1.8).
- **2026 Ranchi-reach study is a single-season snapshot.** The Acta
  Biology Forum paper (Apr–May 2026, 8 Ranchi stations, one grab
  sample each) is NOTES-only: it confirms the same degraded corridor
  (Namkum–Chutia–Tatisilwai, Chutia the hotspot, DO down to 3 mg/l)
  but its values are single grabs at low flow, not annual means, and
  Chutia has no NWMP station to attach them to.

### Per-station table (NWMP 2024)

| Code | Station | BOD mean (range) | DO min–max | pH range | FC median | FS median |
|---|---|---|---|---|---|---|
| SUB-01 | Ring Road Bridge, Sembo, Nagri | 2.6 (2.0–3.2) | 4.2–7.8 | 6.6–7.5 | — | — |
| SUB-02 | Hatia Dam | 2.4 (2.0–2.8) | 7.8–8.2 | 7.2–7.4 | — | — |
| SUB-03 | Hatia Road Bridge, Ranchi | 2.4 (2.0–2.8) | **2.9–3.4** | 6.5–6.6 | — | — |
| SUB-04 | Oberia Road Bridge, Hatia | 2.4 (2.0–2.8) | 3.0–4.1 | 6.5–7.6 | — | — |
| SUB-05 | Intake Well, Hatia Railway | 2.3 (2.0–2.6) | 3.5–4.5 | 6.3–7.6 | — | — |
| SUB-06 | Namkum Road Bridge | 2.2 (2.0–2.4) | 5.4–7.7 | 6.6–7.6 | — | — |
| SUB-07 | Ranchi (Tatisilwai) | 2.0 (1.4–2.4) | 5.0–7.4 | 6.5–6.7 | — | — |
| SUB-08 | Getalsud Dam | 2.2 (2.0–2.6) | 7.8–8.0 | 6.6–7.9 | — | — |
| SUB-09 | Rucca Dam | 2.5 (2.1–2.8) | 7.8–8.0 | 7.3–7.4 | — | — |
| SUB-10 | U/S Hindalco, Chhotamuri | 2.4 (2.0–2.6) | 7.7–8.0 | 6.5–7.5 | — | — |
| SUB-11 | Muri Road Bridge | 2.4 (1.4–3.2) | 6.6–7.8 | 6.5–7.6 | — | — |
| SUB-12 | Chandil Dam | 1.1 (1.0–1.8) | 7.2–8.2 | 7.2–7.7 | — | — |
| SUB-13 | Chandil Bridge | 1.1 (1.0–1.8) | 7.4–8.0 | 7.2–7.6 | — | — |
| SUB-14 | Before meeting Kharkai | 1.4 (1.0–2.2) | 6.8–8.1 | 7.3–7.9 | — | — |
| SUB-15 | After confluence of Kharkai | 2.2 (1.0–3.0) | 6.2–8.0 | 7.1–7.7 | — | — |
| SUB-16 | D/S Jamshedpur (Tata Nagar) | 2.4 (2.0–3.0) | 5.1–7.5 | 6.5–7.8 | — | — |
| SUB-17 | Jamshedpur | 2.2 (1.3–4.0) | 6.0–7.7 | 6.8–7.6 | — | — |
| SUB-18 | Galudih Barrage | 1.4 (1.0–2.2) | 7.0–7.9 | 7.0–7.9 | — | — |
| SUB-19 | Ghatshila Road Bridge | 1.4 (1.0–1.8) | 7.2–8.3 | 7.2–7.7 | — | — |
| SUB-20 | U/S HCL, Ghatshila | 1.4 (1.0–2.4) | 7.2–8.2 | 7.2–7.6 | — | — |
| SUB-21 | Baharagora Road Bridge | 1.0 (1.0–1.4) | 7.4–8.0 | 7.4–7.8 | — | — |
| SUB-22 | Behragora, Odisha–Jharkhand border | 1.0 (1.0–1.0) | 6.4–8.5 | 7.13–8.7 | 1,100 | 110 |
| SUB-23 | Gopiballavpur, West Bengal | 1.7 (1.0–3.0) | 6.4–9.5 | 7.14–7.94 | 45 | 2 |
| SUB-24 | Lakhannath, Odisha | 1.0 (1.0–1.0) | 6.3–8.5 | 7.0–7.82 | **9,200** | 68 |
| SUB-25 | Rajghat (Thengudia), Odisha | 1.3 (1.1–1.4) | 6.0–9.1 | 7.3–8.5 | 340 | — |
| SUB-26 | Kharkai before meeting Subarnarekha (trib.) | 2.9 (2.2–4.2) | 4.4–7.2 | 6.6–7.7 | — | — |
| SUB-27 | Harmu near Harmu Bridge (trib.) | 7.6 (6.8–8.4) | 3.2–4.3 | 6.5–6.6 | — | — |
| SUB-28 | Harmu before meeting Subarnarekha (trib.) | **9.3 (8.6–9.6)** | 4.0–4.6 | 6.5–6.7 | — | — |

BOD/DO in mg/l; FC/FS in MPN/100 ml. DO is the annual minimum;
FC/FS are medians. n=12 for SUB-01…SUB-11, SUB-27, SUB-28 (except
SUB-09 n=11); n=9–11 for SUB-12…SUB-20 and SUB-26; n=9 for SUB-25;
n=3 for SUB-22, SUB-23, SUB-24. Full ranges (BOD/DO/pH/COD/
conductivity/TDS/turbidity, FC/TC/FS where published) are in each
row's `source` text.

## The bacteriological gap (biggest data gap)

- **The NWMP 2024 bectological table contains no Jharkhand
  Subarnarekha station at all.** The 24 Jharkhand stations
  (SUB-01…SUB-21, SUB-26…SUB-28) appear in the physicochemical
  table only; their latitudes do not occur anywhere in the
  bectological PDF/text. Only the 4 Odisha/West Bengal stations
  (SUB-22…SUB-25) have FC/TC/FS rows. This was verified by direct
  grep of the bectological text for the Jharkhand station
  coordinates, not by a parser failure — the parser's bbox pass
  found the same 4 rows. Consequence: **no faecal reading exists in
  this file for Ranchi, Jamshedpur or Ghatshila**, the three places
  where the faecal load is most in question (the NGT case turns on
  exactly this). The 4 FC medians that do exist are thinly sampled
  (n=3 except Rajghat n=9) and cannot be extrapolated upstream.
- **SUB-23 Gopiballavpur FS median is 2** (n=3, range 2–490) — 2 is
  the NWMP reporting floor, so at least 2 of its 3 FS readings sat
  on the floor; the median carries almost no signal.
- **SUB-25 Rajghat has FC + TC but no FS** (NWMP 2024 publishes FC
  and TC only there).
- **BOD readings are floored at 1.0.** BOD minima are exactly 1.0 at
  most stations — the NWMP table records sub-1.0 readings as 1.0
  (same flooring as the Periyar/Narmada files). Treat a 1.0 minimum
  as "≤1.0", and the 1.0 means at SUB-21, SUB-22 and SUB-24
  likewise (all three have BOD range 1.0–1.0 or 1.0–1.4 on n=10/3).

## Heavy metals — recorded, not columnised

There is no heavy-metal column in the schema, so the findings live
here (and, for the Jamshedpur stations, in the `source` text of the
nearest rows only where a study names a site — see below):

- **Kumari, Singh & Goswami (2016), Journal of Metallurgy and
  Materials Science 58(3):159–166 — the CSIR-NML study.**
  "Seasonal variation of heavy metals in Subarnarekha River at
  Jamshedpur" (CSIR-National Metallurgical Laboratory, Jamshedpur;
  sampling Jan–Dec 2015, monthly, 3 sites: S1 Domohani, S2 near
  Mango Bridge, S3 near Baridih; ICP-MS). Surface-water averages
  (µg/l, each an average of 5 samples; A=Apr 2015, B=Jul 2015,
  C=Oct 2015):

  | Site | Cu | Pb | Ni | Zn | Cr | Co | Sr |
  |---|---|---|---|---|---|---|---|
  | S1 Domohani | 18.0 / 17.4 / 17.2 | ND | 2.2 / 2.8 / 2.02 | 18.2 / 14.2 / 12.8 | 1.90 / 1.84 / 1.78 | 0.96 / 0.88 / 0.76 | 35 / 34 / 33.8 |
  | S2 Mango Bridge | 18.8 / 17.8 / 17.4 | ND | 1.98 / 1.81 / 1.46 | 18.8 / 17.0 / 16.0 | 2.10 / 1.92 / 1.88 | 1.08 / 0.90 / 0.82 | 36.2 / 34 / 32 |
  | S3 Baridih | 18.0 / 18.0 / 17.8 | ND | 3.82 / 2.98 / 2.46 | 20.6 / 18.6 / 14.8 | 2.04 / 2.00 / 1.80 | 1.02 / 0.92 / 0.80 | 37.8 / 34.6 / 29.8 |

  **Pb was Not Detected in surface water at all 3 sites, all
  seasons.** Sediment at the same sites carried Pb 70–88 µg/g, Cd
  0.72–1.08 µg/g and Fe ~20,000–24,000 µg/g. Heavy-metal pollution
  index (HPI): S1 21.47 / 8.83 / 9.60, S2 22.93 / 9.96 / 5.93, S3
  26.37 / 9.51 / 11.21 (three seasonal values per site; HPI
  critical value 100 — all well below it). The paper's conclusion:
  "poor water quality of Subarnarekha River near Baridih is due to
  the improper treatment of the effluents from Jamshedpur steel
  plant." Full PDF: `raw/wq_csir_nml_heavy_metals_kumari_2016.pdf`
  (Table 7 = water, Table 8 = sediment, Table 9 = HPI).
- **Banerjee et al. (2016), Environmental Earth Sciences 75:265**
  — "Seasonal variation in heavy metal contaminations in water and
  sediments of Jamshedpur stretch of Subarnarekha river, India"
  (Subhabrata Banerjee, Adarsh Kumar [CSIR-NML], S. K. Maiti,
  Abhiroop Chowdhury). Zn, Pb, Cr, Cd, Ni, Cu by ICP-MS.
  **Concentrations of Pb, Ni and Cd were "quite higher than Indian
  drinking water standards"**; sediment contamination factors Cf > 6
  for Cd and Pb at all sites in pre-monsoon, degree of contamination
  Cd > 24; pollution load index > 1; sediments "moderately to very
  strongly polluted" (geoaccumulation index). PCA: anthropogenic
  origin, Zn/Pb/Ni/Cr loading. **The paper itself was not retrieved
  in full, so no numeric water concentrations from it are recorded
  here** — only the qualitative exceedance as published in the
  abstract. Note the contrast with Kumari et al. (Pb ND in water at
  Domohani/Mango/Baridih in 2015): different sampling designs and
  years — do not average the two studies, and do not quote a Pb
  number for the river from either file.
- **Giri & Singh (2014), Journal of Hazardous Materials 265:305–314**
  — "Risk assessment, statistical source identification and seasonal
  fluctuation of dissolved metals in the Subarnarekha River, India"
  (21 sites, pre-monsoon/monsoon/post-monsoon, ICP-MS). Seasonal
  means (µg/l, as tabulated in the paper's Tables 2–4; post-monsoon
  means were cut off in the retrieved snippet and are NOT recorded):
  pre-monsoon — Al 64.3, As 5.41, Ba 39.8, Cr 0.89, Co 0.57, Cu 16.6,
  Fe 133.8, Mn 12.0, Ni 25.2, Se 4.66, Sr 405.6, V 14.1; monsoon —
  Al 60.1, As 2.13, Ba 24.5, Cr 0.47, Co 0.24, Cu 3.35, Fe 98.8,
  Mn 1.48, Ni 2.39, Se 1.78, Sr 218.4, V 3.55. Paper conclusions:
  As had HQ(ingestion) > 1 (the most important pollutant for
  non-carcinogenic concern); largest contributors to chronic risk
  were As, V and Co in all seasons; against WHO/India/US EPA
  drinking-water guidelines, "much greater attention should be paid
  to Al, As, Cu, Fe, Ni and Se". Companion paper: Giri & Singh
  (2014), "Assessment of surface water quality using heavy metal
  pollution index in Subarnarekha River, India", Water Quality
  Exposure and Health 5:173–182 (not retrieved).
- **Unverified lead figure — NOT used.** The Acta Biology Forum
  paper (2026, see below) states that "a 2023 JSPCB survey near
  Jamshedpur recorded lead concentrations of 0.61–2.85 mg/L against
  a prescribed limit of 0.05 mg/L". That is the paper's citation of
  JSPCB; the JSPCB survey itself was not retrieved, so the figure
  is recorded here as unverified only and appears nowhere in the
  CSV. (Note also that 0.05 mg/l is the older IS 10500 lead limit;
  the current acceptable limit is 0.01 mg/l.)

## The NGT record and the 2026 fish kill

- **OA 129 of 2026, Pratik Sharma vs State of Jharkhand & Ors.**
  (NGT Eastern Zone Bench, Kolkata), filed under Sections 14, 15
  and 20 of the NGT Act, 2010, on widespread pollution of the
  Subarnarekha. The Original Application itself was not retrieved;
  the filing in hand is the applicant's **Interlocutory Application
  dated 15 May 2026** seeking to place additional documents on
  record (`raw/wq_ngt_oa_pratik_sharma_2026_ia.pdf` + `.txt`,
  188-page PDF as posted on greentribunal.gov.in; IA text at internal
  pp. 103–106, annexed orders to internal p. 289). The OA is reported
  to cite CPCB 2024 water-quality data; the station values used in
  this file come directly from CPCB NWMP 2024 (the same underlying
  data), not from the OA.
- **1 April 2026 (Wednesday) — mass fish kill at Babudih Lal Bhatta,
  Jamshedpur.** Per the IA: local community members reaching the
  banks near Babudih Lal Bhatta found "huge number of fishes dead
  in the Subarnarekha river and there was foul smell everywhere",
  a public-health concern. Dainik Bhaskar, 1 Apr 2026: **more than
  4 quintals of fish died** (Annexure A-8). Dainik Bhaskar, 4 Apr
  2026: **more than 6 quintals**, covering the reasons for the
  deaths (Annexure A-9). Prabhat Khabar, 11 Apr 2026: the
  Subarnarekha and its tributary Kharkai are "highly polluted and
  even not fit for bathing purpose", based on a detailed
  investigation by JSPCB, Jharkhand (Annexure A-10). The fish kill
  is a dated event, recorded here only — press descriptions are not
  turned into station readings, and no DO/BOD value for 1 Apr 2026
  is in hand (the nearest NWMP stations, SUB-16/SUB-17, have no
  2026 readings in this file).
- **Earlier NGT orders annexed to the same IA:** order 10 Dec 2015
  and order 13 Jul 2017 in OA 200 of 2014 (water quality and e-flow
  directions), and order 20 Sep 2018 in OA 673 of 2018. The 2018
  PRS table reproduced in Annexure A-11 lists Subarnarekha "Hatia
  Dam to Jamshedpur, 3.4–10, Priority IV" — the 2018 assessment.
- **JSPCB Action Plan for Rejuvenation of Subarnarekha River**
  (JSPCB, Dhurwa, Ranchi) exists (readkong copy in the sibling
  drains worker's raw files); its internal water-quality tables
  were not mined for this file. JSPCB's Nov–Dec 2021 and Feb–Mar
  2022 MPRs (NMCG) contain single-month NWMP lab reports for the
  Jamshedpur stations (e.g. March 2022 grabs at Chandil Bridge,
  before/after Kharkai, Kharkai) — single samples, not annual
  means, and too garbled in extraction to quote reliably; they are
  a source for a future worker, not values in this file.

## The Ranchi corridor — independent 2026 snapshot

Acta Biology Forum (2026), DOI 10.51470/ABF.2026.5.3.01 —
"Spatial variability of physicochemical characteristics and
ecological health status of the Subarnarekha River, eastern India":
8 stations in Ranchi district, pre-monsoon Apr–May 2026, one grab
sample each, 14 parameters. Nagri (S1) and Dhurwa (S2) low-risk;
Getalsud (S6), Hundru (S7), Muri (S8) moderate; Namkum (S3) and
Tatisilwai (S5) high-risk; **Chutia (S4) critical — the principal
pollution hotspot**, highest value for almost every parameter and
the lowest DO (3 mg/l). DO ranged 3–8 mg/l across the eight
stations; S3/S4/S5 below 6 mg/l; BOD at S3/S4/S5 exceeded the
0–2 mg/l range and their incubated samples went anoxic before day
5, so those BOD values are minimum estimates. Downstream recovery
at Getalsud (sedimentation) and Hundru Falls (re-aeration). Chutia
has no NWMP station, so none of this paper's values can be attached
to a CSV row; the pattern corroborates the NWMP 2024 picture (Ranchi
urban reach oxygen-poor, recovery downstream) without adding a
number to it. Extract: `raw/wq_acta_biol_forum_2026_ranchi.txt`.

## Polluted River Stretches — 2018 vs 2022 vs 2025

PRS maxima are **maximum BOD over a two-year window**, not yearly
values, so they do not go in any `bod_20xx` cell. They are recorded
in each row's source string and in the tables below.

**PRS 2018** (reproduced in NGT Annexure A-11): Subarnarekha, Hatia
Dam to Jamshedpur, **3.4–10 mg/l, Priority IV**.

**PRS 2022 (Nov 2022), Annexure I, maxima over 2019 & 2021:**

| Station | NWMP | Max BOD 2019 & 2021 |
|---|---|---|
| D/S Jamshedpur (Tata Nagar) | 49 | **10.0** |
| After confluence of Kharkai | 4746 | 9.5 |
| Kharkai before meeting Subarnarekha | 4745 | 8.0 |
| Namkum Road Bridge | 2385 | 6.8 |
| Tatisilwai | 23 | 5.8 |
| Jamshedpur | 24 | 4.8 |
| Hatia Road Bridge | 4084 | 3.5 |
| Muri Road Bridge | 2386 | 3.4 |

Stretch, 2022: "Along Ranchi, Along Muri, Along Jamshedpur", max
10.0, Priority IV. Jharkhand had 19 non-complying locations on 9
rivers in 2019 & 2021, Subarnarekha among them.

**PRS 2025 (Sep 2025), Annexure II, maxima over 2022 & 2023:**

| Station | NWMP | Max BOD 2022 & 2023 |
|---|---|---|
| Namkum Road Bridge | 2385 | **6.1** |
| D/S Jamshedpur (Tata Nagar) | 49 | 5.0 |
| After confluence of Kharkai | 4746 | 4.1 |
| Tatisilwai | 23 | 3.8 |
| Hatia Road Bridge | 4084 | 3.6 |
| Ghatshila Road Bridge | 2387 | 3.4 |
| Before meeting Kharkai | 4744 | 3.3 |
| Rucca Dam | 4756 | 3.1 |

Stretch, 2025: **Hatia Road Bridge, Ranchi to Ghatshila Bridge,
Priority IV**. Overall PRS count 311 (2022) → 296 (2025).

**PRS 2025, Annexure XIV, maxima over 2024** (all 8 match the NWMP
2024 maxima exactly — see "Series or snapshots?"): Hatia Rd 2.8,
Namkum 2.4, Tatisilwai 2.4, Rucca 2.8, Before Kharkai 2.2, After
Kharkai 3.0, D/S Jamshedpur 3.0, Ghatshila 1.8.

## Coordinates — decisions

- **All coordinates are the published CPCB NWMP 2024 station
  coordinates; nothing was guessed.** `coord_source` says so per
  row.
- **One source-table misclassification, kept as published for the
  station but flagged here: SUB-03 Hatia Road Bridge (NWMP 4084)**
  is listed in the NWMP 2024 physicochemical table with
  River=Damodar, Basin=Ganga, Sub-basin=Damodar. The station name,
  its coordinates (23.283318, 85.308705, on the Subarnarekha at
  Hatia Road Bridge, Ranchi) and the PRS annexures (which list
  4084 as a Subarnarekha station) all agree it is a Subarnarekha
  station; the River/Basin columns are a CPCB table error of the
  same kind as Periyar's "ERODE" district typo. The file uses
  Subarnarekha.
- **Hatia-cluster ordering (SUB-02…SUB-05) is by geography, not by
  a surveyed chainage.** The four stations sit within ~6 km around
  Hatia/Nagri; their published coordinates order them Nagri →
  Hatia Dam → Hatia Road Bridge → Oberia Road Bridge → Intake
  Well → Namkum along the river's bend north-east out of Hatia.
  No centreline exists yet for this river to snap against; if the
  centreline worker's line disagrees, the order of SUB-03/SUB-04/
  SUB-05 may need revisiting. The same applies to SUB-10 (U/S
  Hindalco, Chhotamuri) vs SUB-11 (Muri Road Bridge): their
  longitudes differ by 0.0006° and the Hindalco station is placed
  first on longitude; the two are effectively at the same reach.
- **Lowest two stations (SUB-24 Lakhannath → SUB-25 Rajghat)
  ordered by latitude.** The river meanders in its lower course
  and the published coordinates do not by themselves settle which
  is downstream; Lakhannath (21.856°N, near Jaleswar) is placed
  before Rajghat/Thengudia (21.765°N, near Basta), which matches
  the river's southward course to the sea. Flag for the centreline
  worker to confirm.
- **SUB-22 Behragora state is Jharkhand** per the NWMP table
  (district East Singhbhum); the station name records the
  Odisha–Jharkhand border location.
- **No coordinate was rejected.** Unlike the Brahmaputra build (9 of
  14 Assam stations had scrambled longitudes), every Subarnarekha
  coordinate plots in its named place and state, and the
  downstream sequence is geographically coherent. The one
  coordinate that looks odd on first sight — SUB-05 Intake Well
  (23.331539, 85.309964), well north of the Hatia Road Bridge —
  sits on the river's northward bend towards Namkum and is kept
  as published.

## Reading the numbers — caveats

- **NWMP BOD readings are floored at 1.0** (see "The
  bacteriological gap" section above).
- **DO "latest" is the annual minimum** (Periyar/Narmada/
  Brahmaputra convention), i.e. the worst single reading of the
  year, not the typical level. At SUB-03 the whole year's DO range
  was 2.9–3.4 mg/l, so there the minimum is also close to typical;
  at most other stations the range is wide (e.g. SUB-01 4.2–7.8)
  and the minimum is a spot event.
- **pH has no annual mean.** NWMP 2024 publishes only pH min/max,
  so `ph_latest` and all `ph_YYYY` cells are blank; ranges are in
  the source text. Narrowest pH range: SUB-03 Hatia Road Bridge
  6.5–6.6 (with the lowest DO — the Ranchi urban reach is acidic
  and oxygen-poor together). Widest: SUB-22 Behragora 7.13–8.7.
- **Conductivity is blank for the 12 Ranchi-area stations**
  (SUB-01…SUB-11, SUB-27, SUB-28). For those rows the NWMP table
  prints only two post-COD numbers; the bbox parse assigns them to
  the TDS sub-columns (verified by x-position against the page
  header anchors for SUB-07 Tatisilwai and SUB-03 Hatia Road
  Bridge: the numbers sit at x≈748/768 against TDS anchors
  750.5/769.4, far from the conductivity anchors 673.2/692.1).
  They are recorded as TDS in the source text. SUB-03's TDS range
  40–442 mg/l is as printed — wide, but it is the table's value.
- **Turbidity is published for one station only** (SUB-25 Rajghat,
  3.9–120 mg/l); all other rows have it blank in the source table.
- **n=3 stations (SUB-22, SUB-23, SUB-24)** were monitored only 3
  times in 2024 (vs 9–12 elsewhere). Their means/medians are
  thin: SUB-22 and SUB-24 BOD means of exactly 1.0 rest on three
  readings of 1.0, and SUB-24's FC median of 9,200 rests on three
  readings spanning 140–920,000.
- **Station-name spellings in the source vary** (Subarnarekha /
  Subarnrekha / Swarnrekha / Surbarnrekha; Kharkai / Kharkhai).
  The file uses "Subarnarekha" and "Kharkai" throughout; the NWMP
  table spells the tributary "KHARKHAI" and the river
  "SUBARNAREKHA" (once "SURBARNREKHA" at Hatia Road Bridge).

## Gaps (biggest first)

1. **No bacteriological data for any Jharkhand station — the
   biggest gap.** 24 of 28 stations have no FC/FS/TC in NWMP 2024
   (see "The bacteriological gap"). The NGT case's bathing-fitness
   question cannot be answered from this file for Ranchi or
   Jamshedpur. JSPCB's own investigation (cited in Prabhat Khabar,
   11 Apr 2026) reportedly found the river "not fit for bathing",
   but its numbers are not in hand.
2. **No annual values for 2021–2023 and no 2014 values.** Only
   PRS maxima (NOTES only) and the 2012 snapshot (NOTES only)
   exist outside 2024. No trend can be stated for any station.
3. **No numeric heavy-metal concentrations from Banerjee et al.
   2016** (abstract only) and no post-monsoon means from Giri &
   Singh 2014 (snippet cut off). The Kumari et al. 2016 CSIR-NML
   water table is the only numeric metals in hand.
4. **No station on the ~55 km Chandil–Jamshedpur reach between
   Chandil Bridge and Before-Kharkai** except the two Chandil
   stations themselves, and none between Ghatshila and Baharagora
   (~30 km), nor on the West Bengal reach between Behragora and
   Gopiballavpur. The NWMP network has no station in those reaches.
5. **No station on any tributary except Kharkai and Harmu.**
   Kanchi, Karkari/Raru, Garu and Dulang have no NWMP 2024 rows in
   this file (not checked exhaustively — a future worker should
   confirm whether NWMP monitors them at all).
6. **No 2025 or 2026 NWMP annual values.** The Acta 2026 paper is
   a single-season snapshot; JSPCB MPRs may hold 2025–26 monthly
   tables (the sibling industries worker's
   `industries_jharkhand_mpr_jul-aug2026.pdf` in shared `raw/` is
   a candidate) — not mined here.
7. **No drain/STP load data in this file** — that is the companion
   workstream (drains, STPs, towns); this file is water quality
   only.

## Sources

- **CPCB NWMP 2024, "Water Quality Data of River for
  PhysicoChemical Parameters" (96 pp) and "… for Bectological
  Parameters" (70 pp)** — `raw/wq_cpcb_nwmp2024_physicochemical.pdf`
  (+ `.txt`) and `raw/wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`).
  All 2024 values in the CSV come from these two tables. Parser:
  `work/parse_nwmp2024_sub.py` (adapted from the Periyar parser;
  bbox anchors per page) →
  `work/nwmp2024_subarnarekha_parsed.json`. Verification: every BOD
  mean, DO minimum, FC median and FS median was cross-checked
  against the raw `-layout` text lines for all 28 stations (0
  diffs on the values re-read by hand), the 8 PRS 2025 Annexure XIV
  (2024) maxima match the NWMP 2024 maxima exactly, and the TDS
  column assignment for the Ranchi stations was verified by
  x-position against the page header anchors (see above). Two
  parser fixes vs the Periyar original: (a) the station-code set
  initially lost 4754 to an implicit string concatenation
  (missing comma) and kept 5 Periyar codes — fixed, re-run, 28
  rows; (b) the temp sanity floor was Kerala-specific (15 °C) and
  wrongly flagged Jharkhand winter minima of 8–12 °C — lowered
  to 5 °C.
- **CPCB, "Polluted River Stretches for Restoration of Water
  Quality, 2025"** — `raw/wq_cpcb_prs_2025.pdf` (+ `.txt`):
  stretch table (Subarnarekha, Hatia Road Bridge to Ghatshila
  Bridge, Priority IV), Annexure II (max BOD 2022–23), Annexure
  XIV (max BOD 2024).
- **CPCB, "Polluted River Stretches … 2022"** —
  `raw/wq_cpcb_prs_2022.pdf` (+ `.txt`): Jharkhand chapter
  (Table 14, stretch max 10.0, Priority IV) and Annexure I
  (station max BOD 2019 & 2021).
- **CPCB, "Polluted River Stretches … 2018"** — as reproduced in
  NGT Annexure A-11 (see NGT source below): Hatia Dam to
  Jamshedpur, 3.4–10, Priority IV.
- **CPCB, "Water Quality Status of Indian Rivers 2014"** —
  `../periyar/raw/cpcb_riverwater_2014.html` — contains no
  Subarnarekha stations; no 2014 values exist in this file.
- **CPCB NWMP 2012 river page** — `raw/wq_cpcb_2012_subarnarekha.html`
  (fetched 28 Nov 2026 from cpcb.gov.in/wqm/2012/): 2012 annual
  means for 11 stations, NOTES only (no 2012 column in the schema).
- **NGT OA 129/2026, Pratik Sharma vs State of Jharkhand —
  Interlocutory Application dated 15 May 2026** —
  `raw/wq_ngt_oa_pratik_sharma_2026_ia.pdf` (+ `.txt`): fish kill
  1 Apr 2026 at Babudih Lal Bhatta (>4 quintals; >6 quintals per
  4 Apr), Prabhat Khabar 11 Apr 2026 (JSPCB: river + Kharkai not
  fit for bathing), annexed orders in OA 200/2014 and OA 673/2018.
  The Original Application itself was not retrieved.
- **JSPCB, Action Plan for Rejuvenation of Subarnarekha River in
  Jharkhand** (JSPCB, Dhurwa, Ranchi) — cited via the readkong copy
  in shared `raw/`; internal tables not mined. **JSPCB MPRs
  Nov–Dec 2021 and Feb–Mar 2022** (NMCG, NGT OA 673/2018) — contain
  single-month NWMP lab reports for Jamshedpur stations; not mined
  (single samples, garbled extraction).
- **Kumari, Singh & Goswami (2016), J Metallurgy and Materials
  Science 58(3):159–166** — CSIR-NML heavy metals, Jamshedpur,
  2015 sampling; `raw/wq_csir_nml_heavy_metals_kumari_2016.pdf`
  (copy of the sibling industries worker's file).
- **Banerjee, Kumar, Maiti & Chowdhury (2016), Environmental Earth
  Sciences 75:265** — abstract only (ResearchGate/Springer);
  Pb/Ni/Cd above Indian drinking-water standards, qualitative.
- **Giri & Singh (2014), Journal of Hazardous Materials 265:305–314**
  — abstract + section snippets via ScienceDirect/PubMed;
  `raw/wq_giri_singh_2014_metals.txt`. Post-monsoon means not
  retrieved.
- **Acta Biology Forum (2026), DOI 10.51470/ABF.2026.5.3.01** —
  Ranchi-reach pre-monsoon 2026 snapshot; retrieved via browser
  28 Nov 2026; `raw/wq_acta_biol_forum_2026_ranchi.txt`.

## Method notes (for the next worker)

- NWMP 2024 layout: in the text dump each station's data sits on ONE
  lat/lon line; the STN code is printed at the start of a line AFTER
  the data line (physicochemical PDF) — so codes must be matched from
  following lines, and station names wrap across lines before and
  after. Bectological rows print the code on the data line itself.
  Bect rows must be matched to phys rows by **(lat, lon), not by
  code**.
- **Do not parse the -layout text columns positionally for the phys
  table.** The columns drift between pages; use
  `work/parse_nwmp2024_sub.py` (bbox anchors per page). The bect
  table has no interior blanks for the 4 Subarnarekha rows, but the
  same parser was used for both.
- NWMP 2024 column meanings: BOD = n, min, max, mean, std (+ Z-score);
  DO = min/max only; pH = min/max only (no mean); FC/TC/FS = n, min,
  max, median, std.
- `bod_latest` = NWMP 2024 annual mean; `do_latest` = NWMP 2024 annual
  MINIMUM; `ph_latest` blank; `fc_latest`/`fs_latest` = NWMP 2024
  medians. `as_of` = 2024 for all rows. `bod_2024` = NWMP mean for
  all rows.
- The sibling workers share `data/subarnarekha/raw/` and the
  `data/subarnarekha/` directory (drains, industries, STPs, river
  layers). Do not touch their files; the WQ layer's files are
  `water_quality.csv`, `water_quality.geojson`, `wq_NOTES.md`,
  `work/parse_nwmp2024_sub.py`,
  `work/nwmp2024_subarnarekha_parsed.json`,
  `work/build_wq_subarnarekha.py`. Files in `raw/` with
  `drains_`/`industries_` prefixes belong to siblings (read-only
  here; the NML metals PDF was copied to a `wq_` name for citation).
  The shared NWMP 2024 / PRS 2022 / PRS 2025 PDFs were copied from
  `data/krishna/raw/` (same source documents) under `wq_` names.
- Nothing in this file is estimated. Where a value is censored,
  floored, single-sample, or blank in the source table, the file
  says so in the row's source text and here.
- GeoJSON properties carry full-precision latitude/longitude (the
  Periyar builder truncated them to integers in properties — fixed
  here; geometry always had full precision).
