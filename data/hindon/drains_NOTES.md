# Hindon drains — notes

## What this file is

76 drains that discharge into the Hindon or its tributaries (Dhamola,
Paondhoi, Kali (West), Krishni), built from two published sources that
complement each other:

- **CPCB, "Pollution Source Mapping of River Hindon & its Tributaries and
  Restoration Plan for Polluted Stretches"** (monitoring Nov 2022–Mar 2023;
  report forwarded 11 Aug 2023; filed as CPCB's response in NGT OA 569/2023
  and as Annexure-III to the CPCB report dated 09.07.2024 in OA 512/2024) —
  measured flow + BOD + COD per drain, and the authoritative drain→river
  mapping (Annexure-VII hotspot list). File:
  `raw/cpcb_response_oa569_2023.pdf` (+ `.txt`).
- **Additional submissions by the Secretary, Environment, Forest & Climate
  Change, UP, in NGT OA 593/2017** (state-wide 1,385-drain table, 2025
  status, filed 2026) — per-drain flow (MLD), tapped/untapped status and
  discharge point for every ULB drain in UP. File:
  `raw/up_oa593_1385drains_2026.pdf` (+ `.txt`).

Supporting sources: NGT order 15 Dec 2023, OA 859/2022 (UPPCB drain
monitoring, Oct 2022 — BOD/COD per drain, flow recorded as 0 m³/hr, so no
flow published); NGT order 11 Jul 2024, OA 859/2022 & OA 512/2024 (UPPCB
report 09 Jul 2024 — district sewage/STP/gap table, 55 drains identified:
3 tapped, 52 untapped; 358 industries, 70,818.9 KLD effluent);
`raw/ngt_oa859_order_20240711.pdf`. UPPCB affidavit 31 Oct 2026, OA
859/2022 (Water Act s.43 complaints re Dasna, Lakhnawali and Hawaliya
drains, GNIDA); `raw/uppcb_affidavit_oa859_20261031.pdf`.

## Coverage

- **76 drains total**: 29 measured, 19 estimated, 28 unmeasured.
- **Measured (29 rows, of which 25 discharge directly to the river or a
  tributary)**: published flow AND published BOD. Direct measured total:
  **1,030.94 MLD / 203.61 TPD**. Biggest: Dhandera drain — 130.16 MLD ×
  757.5 mg/l = **98.60 TPD** (paper-mill effluent, Muzaffarnagar); Dasna
  drain — 412.06 MLD × 73 mg/l = **30.08 TPD**; Kishanpur drain — 95 MLD ×
  206 mg/l = **19.57 TPD**; Laddawala drain (overflow) — 79.11 MLD ×
  211 mg/l = **16.69 TPD**; Sheela drain — 20.04 MLD × 365 mg/l =
  **7.31 TPD**.
- **Subsidiary drains (4 of the 29 measured) are EXCLUDED from the direct
  measured total** because their flow joins another drain, not the river:
  Nai Basti Khalapar → Suzroo village drain; Jatt Mujheda (17.97 TPD),
  Kukra (1.64 TPD) and Begrajpur Industrial (1.71 TPD) → Dhandera drain;
  Bhoorgarhi–Kalugarhi, B.S. Road and Gaur City → Dasna drain; Kot Escape
  Canal → Hawaliya drain. Subsidiary measured subtotal: **53.95 MLD /
  21.95 TPD** (kept separate; adding it to the direct total would
  double-count). Each subsidiary row says so in `flow_raw`.
- **Estimated (19)**: published flow × 250 mg/l raw-sewage BOD (the Ganga
  v1.1 estimation method) = **119.56 MLD / 29.88 TPD**. Biggest: Nandgram
  27.24 MLD → 6.81 TPD; Chilkana Nalla 17.41 → 4.35 TPD; Taj Nalla 14.36 →
  3.59 TPD.
- **Unmeasured (28)**: named drains with no computable load — no flow
  published (BOD recorded where measured, e.g. Sardhana BOD 361.5 mg/l,
  Dhobi Ghat Budhana BOD 377 mg/l, Shamli Road BOD 159.5 mg/l), or tapped /
  partially tapped with the intercepted share unquantified (Sahawali 21 MLD
  tapped; Chawala Property Dealer–Hathi Gate 12.6 MLD partially tapped;
  Opposite Janak Hotel 1.17 MLD partially tapped; Dhamola Nadi ka Pul 1.31
  MLD tapped). No load is assigned to a tapped drain.
- **Tapped**: 2 fully tapped (Sahawali drain; Dhamola Nadi ka Pul drain),
  7 partially tapped (Laddawala, Suzroo village, Krishnapuri, Khadarwala,
  Nai Basti Khalapar, Opposite Janak Hotel, Chawala Property Dealer–Hathi
  Gate), 67 untapped. Note the July 2024 NGT order counts only 3 tapped of
  55 identified drains basin-wide; the OA 593 table (2025 status) shows more
  tapping since — the two counts are different vintages, not an error.
- **Measured and estimated totals are kept separate and are never summed
  into a single "total pollution" figure.**

## Estimation method (in full)

Where CPCB publishes a RANGE for flow and/or BOD, the midpoint of the range
is used for both, and the range is recorded in `flow_raw` and in the
per-drain trace below. Load = flow (MLD) × BOD (mg/l) ÷ 1000 (TPD),
rounded to 2 decimals, computed in `work/build_drains_hindon.py`, never
hand-typed. Estimated loads use the Ganga v1.1 method: published flow ×
250 mg/l raw-sewage BOD. The 250 mg/l figure is a standard raw-sewage
value, not a measurement for that drain. Tapped drains get no load even
when a flow is published, because the flow does not reach the river (the
intercepted share is not published).

## Per-drain source trace

### Main stem (32)

| Drain | Flow (MLD) | BOD (mg/l) | COD (mg/l) | Status | Source |
|---|---|---|---|---|---|
| Nagdehi drain, Saharanpur | 0.74 | 135.5 (34–237) | 226 (103–349) | measured | CPCB |
| Star Paper Mill drain, Saharanpur | 22.26 (20.75–23.76) | 129.5 (61–198) | 259.5 (181–338) | measured | CPCB |
| Bajaj Sugar Mill drain, Maheshpur | 0.00005 (0.05 KLD) | 47 (20–74) | 146.5 (82–211) | measured | CPCB |
| Daya Sugar Mill drain, Saharanpur | dry | — | — | unmeasured | CPCB |
| Titawi drain, Muzaffarnagar | 3.64 (2.34–4.93) | 193.5 (190–197) | 386 (373–399) | measured | CPCB |
| Dhobi Ghat drain, Budhana | no flow | 377 (180–574) | 945 (455–1435) | unmeasured | CPCB |
| Sabzi Mandi drain, Budhana | no flow | 191 (115–267) | 536.5 (273–800) | unmeasured | CPCB |
| Shamshan Ghat drain, Budhana | no flow | 144.5 (130–159) | 356 (344–368) | unmeasured | CPCB |
| Sardhana drain, Sardhana | no flow | 361.5 (263–460) | 1162.5 (770–1555) | unmeasured | CPCB (UPPCB Oct 2022 sampled BOD 512–524 — see caveats) |
| Nanu Culvert drain, Sardhana | 8.26 | — | — | estimated | OA 593 row 964 |
| Kinauni drain, Kinauni | no flow (intermittent) | 32.5 (30–36) | 166 (164–198) | unmeasured | UPPCB Oct 2022 (NGT 15 Dec 2023); CPCB collected no sample |
| Jawli drain, Ghaziabad | no flow | 44 (33–55) | 164 (107–221) | unmeasured | CPCB |
| Raj Nagar Extension drain, Ghaziabad | no flow | 36 | 117 | unmeasured | CPCB |
| Karedha (Karhera) drain, Ghaziabad | 4.72 | 153 (139–167) | 533.5 (529–538) | measured | flow OA 593 row 521 ("karhera"); BOD/COD CPCB (UPPCB Oct 2022 BOD 36 — see caveats) |
| Hindon Vihar Left drain, Ghaziabad | 14.01 (11.41–16.6) | 241.5 (181–302) | 688.5 (574–803) | measured | CPCB |
| Hindon Vihar Right drain, Ghaziabad | 11.75 (7.85–15.65) | 403.5 (168–639) | 1337 (656–2018) | measured | CPCB |
| Kaila Bhatta drain, Ghaziabad | 33.97 | 71 | 278 | measured | CPCB |
| Arthala drain, Ghaziabad | 5.41 | 52 | 208 | measured | flow OA 593 row 522; BOD/COD CPCB (UPPCB Oct 2022 BOD 28) |
| Indirapuram drain, Ghaziabad | no flow | 88 | 285 | unmeasured | CPCB |
| Pratap Vihar drain, Ghaziabad | 27.91 | 102 | 422 | measured | CPCB |
| Rahul Vihar drain, Ghaziabad | 5.46 | 191 (176–206) | 739.5 (736–743) | measured | flow OA 593 row 527; BOD/COD CPCB |
| Nandgram drain, Ghaziabad | 27.24 | — | — | estimated | OA 593 row 524 |
| City Forest drain, Ghaziabad | 2.24 | — | — | estimated | OA 593 row 523 |
| Dasna drain, Greater Noida (Yusufpur) | 412.06 | 73 | 356 | measured | CPCB (OA 593 lists 40.17 MLD — see caveats) |
| Bhoorgarhi–Kalugarhi drain, Dasna | no flow/BOD | — | — | unmeasured | CPCB (subsidiary of Dasna) |
| B.S. Road drain, Dasna | no flow/BOD | — | — | unmeasured | CPCB (subsidiary of Dasna) |
| Gaur City drain, Greater Noida | no flow | 90 | 280 | unmeasured | CPCB (subsidiary of Dasna) |
| Hawaliya drain, Greater Noida (Gharbara) | no flow | 19 | 97 | unmeasured | CPCB |
| Kot Escape Canal drain, Greater Noida (Kasna) | no flow | 5 | 57 | unmeasured | CPCB (subsidiary of Hawaliya) |
| Lakhnawali drain, Greater Noida | no flow/BOD | — | — | unmeasured | UPPCB affidavit 31 Oct 2026 (named in s.43 complaints only) |
| Muradnagar I&D Nallah-1 | 10 | — | — | estimated | OA 593 row 534 |
| Meetli Rajwaha drain, Khekada (Baghpat) | 4.23 | — | — | estimated | OA 593 row 515 |

### Dhamola (11) and Paondhoi (3)

| Drain | Flow (MLD) | BOD (mg/l) | COD (mg/l) | Status | Source |
|---|---|---|---|---|---|
| Madh village drain | 1.71 | 17 | 100 | measured | CPCB |
| Numaish Camp drain | 10 | 69.5 (63–76) | 227.5 (197–258) | measured | CPCB |
| Kamdhenu Complex (KD Complex) industrial drain | no flow | 116 (28–204) | 343.5 (142–545) | unmeasured | CPCB |
| Paondhoi drain | no flow | 64 | 170 | unmeasured | CPCB |
| Kishanpur drain | 95 | 206 | 347 | measured | CPCB |
| Braj Transport Nala | 8.73 | — | — | estimated | OA 593 row 535 |
| Taj Nalla | 14.36 | — | — | estimated | OA 593 row 536 |
| Chilkana Nalla (Dhobi Ghat) | 17.41 | — | — | estimated | OA 593 row 537 (NOT Budhana's Dhobi Ghat drain) |
| Gaddhe Wali Gali drain | 2.71 | — | — | estimated | OA 593 row 584 |
| Paondhoi Right side drain (from Dhobi Ghat IPS) | 3.57 | — | — | estimated | OA 593 row 595 |
| Near Janak Hotel drain (Paondhoi) | 1.0 | — | — | estimated | OA 593 row 561 |
| Dhamola Nadi ka Pul (Sapna Takies) drain | 1.31, tapped | — | — | unmeasured | OA 593 row 217 |
| Opposite Janak Hotel drain | 1.17, partially tapped | — | — | unmeasured | OA 593 row 364 |
| Chawala Property Dealer–Hathi Gate drain (Partial) | 12.6, partially tapped | — | — | unmeasured | OA 593 row 372 |

### Kali (West) (19)

| Drain | Flow (MLD) | BOD (mg/l) | COD (mg/l) | Status | Source |
|---|---|---|---|---|---|
| Deoband drain | 12.51 | 21 | 77 | measured | CPCB (OA 593 splits it: Sugar Mills 5.41 + Kuti 7.79 MLD) |
| Sheela drain (Roorkee, Uttarakhand) | 20.04 | 365 | 702 | measured | CPCB, monitored at Lakhnauta |
| Maleera village drain | no flow | 54 | 187 | unmeasured | CPCB |
| Badhai Khurd drain (Mimlana) | no flow/BOD | — | — | unmeasured | CPCB (named; no values published) |
| Niyazupura drain | 17.3 (17.1–17.5) | 174.5 (119–230) | 475 (398–552) | measured | CPCB |
| Laddawala drain | 79.11 (65.94–92.27 overflow) | 211 (163–259) | 827 (504–1150) | measured | CPCB; partially tapped to 32.5 MLD STP |
| Shamli Road drain | no flow | 159.5 (117–202) | 492.5 (291–694) | unmeasured | CPCB |
| Krishnapuri drain | no flow | 122 | 444 | unmeasured | CPCB; OA 593 lists tapped 16.83 MLD (row 238) and 2 MLD (row 236) |
| Khadarwala drain | no flow | 164 | 568 | unmeasured | CPCB; OA 593 lists "Khadhanwala" tapped 5.41 MLD (row 239) |
| Suzroo village drain | 25.92 | 111 | 571 | measured | CPCB; partially tapped (receives 32.5 MLD STP treated effluent) |
| Nai Basti Khalapar drain | 17.59 | 36 | 135 | measured | CPCB (subsidiary of Suzroo) |
| Dhandera drain | 130.16 (112.13–148.18) | 757.5 (547–968) | 1768 (1322–2214) | measured | CPCB, at confluence with Kali-West |
| Jatt Mujheda drain | 8.06 | 2230 | 4264 | measured | CPCB (subsidiary of Dhandera) |
| Kukra drain (Sandhawali) | 26.47 | 62 | 219 | measured | CPCB (subsidiary of Dhandera) |
| Begrajpur Industrial drain | 1.83 (1.73–1.92) | 936 | 1959 (474–3444) | measured | CPCB (subsidiary of Dhandera); pH <2–2.3 |
| Mansoorpur drain | 1.0 at confluence (3.13 upstream) | 404 at confluence (571–579 upstream) | 870 | measured | CPCB (UPPCB Oct 2022 BOD 90–98 — see caveats) |
| Pur Baliyan drain | 2.25 (1.99–2.51) | 220 (188–252) | 472.5 (425–520) | measured | CPCB |
| Sahawali drain | 21, tapped | — | — | unmeasured | OA 593 row 237 |
| Khatauli drain | 9 | — | — | estimated | OA 593 row 598 |

### Krishni (11)

| Drain | Flow (MLD) | BOD (mg/l) | COD (mg/l) | Status | Source |
|---|---|---|---|---|---|
| Thaska drain (Nanauta) | no flow | 98 | 354 | unmeasured | CPCB |
| Sikka drain, Shamli | no flow | 48 | 256 | unmeasured | CPCB (UPPCB Oct 2022 BOD 104–118) |
| Shamli drain | 93.41 | 48 | 254 | measured | CPCB (OA 593 lists 33.5 MLD — see caveats) |
| Thana Bhawan Drain No. 1 (Near Bada Buda Talab) | 1.4 | — | — | estimated | OA 593 row 600 |
| Thana Bhawan Drain No. 2 (Near Shamli Adda) | 1.4 | — | — | estimated | OA 593 row 601 |
| Thana Bhawan Drain No. 4 (Charthawal Road) | 3.2 | — | — | estimated | OA 593 row 603 |
| Banat Drain No. 1 (Near Muzaffarnagar Road) | 1.01 | — | — | estimated | OA 593 row 605 |
| Banat Drain No. 2 (Near Karaunda Road) | 1.6 | — | — | estimated | OA 593 row 606 |
| Jalalabad Drain No. 1 (Jain Gate to Krishni River) | 1.0 | — | — | estimated | OA 593 row 1153 |
| Jalalabad Drain No. 3 (Behind ITI to Krishni River) | 1.2 | — | — | estimated | OA 593 row 1155 |
| Ramala drain (meets Krishni at Gopalpur Khadana, Baghpat) | 0.6 | 11 | 59 | measured | CPCB |

## Coordinates

No drain has published coordinates. Each drain is plotted at the centroid
of the place named in the source (town/village/locality), via Nominatim
(`work/geocode_drains_results.json`, `work/geocode_queries_drains.json`,
`work/geocode_drains.py`). Where Nominatim has no entry for a village, the
district town centroid is used and the row's `flow_raw` says so:
Titawi, Niyazupura, Suzroo, Dhandhera, Pur Baliyan, Maleera, Mimlana,
Sahawali, Begrajpur, Sandhawali, Mujheda, Madh, Numaish Camp, Shantagarh,
Kinauni, Bhanera Khurd, Lakhnawali, Yusufpur, Gharbara and Nagdehi fall back
to their district town centroid; Hindon Vihar, Kaila Bhatta and Nandgram
fall back to the Ghaziabad centroid; Kasna falls back to Greater Noida.
Two overrides: Kishanpur and Chilkana drains are Saharanpur-city drains per
CPCB, so they use the Saharanpur centroid, not the same-named villages
Nominatim returned. These are approximate discharge locations, not surveyed
outfalls.

## Overlaps and exclusions (read before reusing)

- **Sahibabad Drain — EXCLUDED, flagged overlap.** The OA 593 table lists
  it as 90 MLD, tapped, discharge "Hindon River" (row 205). But the CPCB
  source-mapping report — the dedicated Hindon study, which traced the
  drainage — places Sahibabad Drain under "Ghaziabad District – River
  Yamuna": it discharges to Shahdara drain, which meets the Yamuna near
  Okhla Barrage (flow 111.81 MLD, BOD 155 mg/l, COD 489 mg/l in the CPCB
  annexure). The Yamuna file already holds Shahdara Drain
  (`data/yamuna/drains.csv`, "Shahdara Drain", Delhi). Sahibabad is therefore
  a Yamuna-system drain, not a Hindon drain, and is NOT in this dataset.
  The same applies to Indirapuri drain and Banthala drain (both → Shahdara
  → Yamuna). Note the spelling trap: **Indirapuram** drain (Hindon, in this
  dataset) is a different drain from **Indirapuri** drain (Yamuna).
- **Meerut city drains — excluded.** Odeon Drain (161.73 MLD, partially
  tapped) and Abu Nala-2 (145.73 MLD, untapped) discharge to Kali (East)
  (OA 593 rows 359, 484), which flows to the Ganga, not the Hindon. The
  Feb 2021 NGT order (OA 231/2014) states the same: "drains from Meerut
  meets in Kali-East". Hapur drains (Kali East) are likewise excluded.
- **Baghpat drains to the Yamuna — excluded.** Per the Feb 2021 NGT order,
  "drains from Baghpat meets in River Yamuna" (the district's own sewage
  generation is only 0.10 MLD; its discharge is Ramala sugar mill ZLD).
  The one Baghpat row kept here, Meetli Rajwaha drain (Khekada), is listed
  in the OA 593 table with discharge point "Hindon River".
- **Sheela drain — Uttarakhand.** It originates at Roorkee (Haridwar
  district, Uttarakhand) and meets Kali-West in UP; its `state` is
  "Uttarakhand", the only non-UP row. The July 2024 NGT order lists it the
  same way (Haridwar: 1 drain, untapped).
- **Ramala drain** is listed under Meerut in the Dec 2023 NGT order, but
  CPCB traces it from Kandhla (Shamli) to the Krishni at Gopalpur Khadana
  (Baghpat); town is given as Ramala and the group is Krishni.

## Caveats and conflicts between sources

- **Dasna drain flow: 412.06 vs 40.17 MLD — RESOLVED as a genuine
  two-source disagreement (row kept as-is).** The CPCB annexure was
  produced: CPCB, "Pollution Source Mapping of River Hindon & its
  Tributaries and Restoration Plan for Polluted Stretches" (monitoring
  Nov 2022–Mar 2023; report forwarded 11 Aug 2023; filed in NGT OA
  569/2023 and OA 512/2024), file `raw/cpcb_response_oa569_2023.pdf`,
  prints 412.06 MLD **twice** — in the narrative ("Dasna drain meets
  river Hindon near Yusufpur village. Flow, BOD and COD in Dasna drain
  were 412.06 MLD, 73 mg/l and 356 mg/l, respectively") and in Table 6
  (§4.5, p. 127: "Flow- 412.06 MLD, BOD-73 mg/l, COD-356 mg/l (High
  organic load is contributed by Dasna drain i.e. 30.07 TPD)"). The
  30.07 TPD in the table vs 30.08 in this dataset is rounding
  (412.06 × 73 / 1000 = 30.08). The OA 593 figure is also genuine:
  row 529 of the OA 593 1,385-drain table ("GHAZIABAD (M. Corp), dasna
  drain, 40.17, Untapped, Hindon River", file
  `raw/up_oa593_1385drains_2026.txt` line 2198), corroborated on the
  JJM UP portal's OA 593 drains table, July 2024. The CPCB figure is
  used because it is a direct measurement at the mouth, with BOD/COD,
  taken after the drain has gathered Gaur City domestic sewage and
  Ghaziabad STP/industrial effluent along its course (the CPCB
  narrative says the Gaur City drain merges with it); the OA 593
  figure is the Ghaziabad corporation's drain-discharge figure and is
  recorded here as the alternate. A decimal typo in the CPCB report
  (41.206 printed as 412.06) cannot be ruled out, but cannot be proven
  either — the figure is internally consistent inside the CPCB report,
  so it is kept, with the conflict stated on the record. If the OA 593
  figure were the true mouth flow, the Dasna load would fall from
  30.08 to ~3.0 TPD.
- **Shamli drain flow: 93.41 vs 33.5 MLD.** CPCB measured 93.41 MLD at the
  Krishni confluence; OA 593 lists 33.5 MLD, which equals Shamli district's
  total sewage generation — the OA 593 figure looks like the district
  generation, not a drain measurement. CPCB is used.
- **BOD conflicts (UPPCB Oct 2022 single samples vs CPCB Nov 2022–Mar 2023
  two-round monitoring).** CPCB values are used throughout; UPPCB values
  are recorded as alternates: Sardhana 512–524 (vs CPCB 263–460), Karedha
  36 (vs CPCB 139–167), Mansoorpur 90–98 (vs CPCB 404 at confluence),
  Sikka 104–118 (vs CPCB 48), Kaila Bhatta 46 (vs CPCB 71), Pratap Vihar
  23 (vs CPCB 102), Arthala 28 (vs CPCB 52), Indirapuram 24 (vs CPCB 88),
  Dasna 35 (vs CPCB 73), Jawli 23 (vs CPCB 33–55), Kinauni 30–36 (UPPCB
  only — CPCB collected no sample). Different dates and different points on
  the drain explain much of this; none of it is reconciled here.
- **Hindon Vihar flows.** CPCB measured the left (11.41–16.6 MLD) and right
  (7.85–15.65 MLD) branches separately; the OA 593 table lists a single
  "hindon vihar drain" at 7.46 MLD. The CPCB branch figures are used.
- **Kaila Bhatta flow: 33.97 (CPCB) vs 25.31 MLD (OA 593).** CPCB used.
- **Pratap Vihar flow: 27.91 (CPCB) vs 32.16 MLD (OA 593).** CPCB used.
- **Dhandera drain** was measured at several points along its course
  (0.58 MLD at origin, 19.3 MLD downstream of Bhopa Road, 54.23 MLD before
  Jatt Mujheda, 66.99 MLD after Jatt Mujheda, 112.13–148.18 MLD before the
  Kali-West confluence). Only the mouth figure is used for the load.
- **Laddawala drain** flow is the OVERFLOW (65.94–92.27 MLD) after 32.5 MLD
  is tapped to the STP — that overflow is what reaches the river.
- **OA 593 micro-nalas not rowed individually.** The OA 593 table lists
  139 Hindon-basin rows (single-line parse of the extracted text; total
  512.1 MLD). Of these, 39 are rowed individually here or covered by a CPCB
  row; the remaining 100 rows (140.04 MLD) are Saharanpur Nagar Nigam
  micro-nalas (tapped 28, partially tapped 10, untapped 40 to Dhamola;
  15 untapped to Paondhoi; plus 5 untapped Krishni rows in Shamli and 1
  partially-tapped Kali row in Muzaffarnagar) identified only by a landmark
  ("Near Jai General store – Link Road", "Shanti Nagar-1", …). They are NOT
  individual rows here — one row per landmark nala at a town centroid would
  be noise — but their counts and flows are recorded here so a future worker
  can expand them from OA 593 serials 206–216, 218–234, 361–363, 365–371,
  373, 538–560, 562–583, 585–594, 602, 604, 607, 1154, 1156. The largest
  unrowed flows are row 205 (Sahibabad, 90 MLD tapped — excluded per the
  overlap note above), row 373 (9.5 MLD, partially tapped,
  Laddawala/Ram Tilla/Abkari Mohalla — covered by the CPCB Laddawala row)
  and row 590 (1.1 MLD, Paondhoi, name unrecoverable — "…niwas").
- **Drain counts across orders differ by vintage and scope.** Feb 2021
  (OA 231/2014): 133 drains in Saharanpur, Muzaffarnagar, Shamli and
  Ghaziabad (11 tapped, 5 partially, 1 no tapping needed, 11 in ongoing
  projects, 102 DPR, 3 industrial). July 2024 (OA 859/2022): 55 drains
  identified across 7 districts incl. Haridwar (3 tapped, 52 untapped).
  CPCB source-mapping (2023): 55 adjoining drains — Hindon 26, Kali-West
  17, Dhamola 5, Krishni 4, Yamuna 3. The 2021 count (133) appears to cover
  every nala; the 2024/CPCB counts (55) cover the drains actually
  identified/monitored. This dataset rows 76 named drains — the CPCB
  hotspot set plus named OA 593 drains ≥1 MLD.
- **District sewage context (UPPCB report 09 Jul 2024, NGT 11 Jul 2024).**
  Generation (MLD): Saharanpur 137.89, Ghaziabad 480, Baghpat 0.10, Meerut
  10, Shamli 33.50, Gautam Buddh Nagar 171, Muzaffarnagar 111.14 (incl.
  34.45 industrial) — total 943.63 MLD. Installed STP: 921 MLD (19 plants).
  Gap: 155.58 MLD. Industrial effluent: 70,818.9 KLD from 358 units, 81
  non-compliant. These district figures are context only and are never
  added to drain loads.
- **"Flow 0 m³/hr" in the Dec 2023 UPPCB table** means the flow was not
  measured/reported, not that the drain was dry — except Daya Sugar Mill
  drain (explicitly dry) and Kinauni drain (bed wet, intermittent).
- **No COD values** are published for the estimated drains; no per-drain
  faecal coliform is used here.
