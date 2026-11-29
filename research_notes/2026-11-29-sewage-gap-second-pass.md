# Sewage treatment gap per town — research, second pass

**Researcher:** vikas.singh.76 · **Date:** 29 November 2026
**Base:** repo `main` at `60f6f0b` (read 29 Nov 2026)
**For:** india-river-pollution-map (vikasgrp-stack/india-river-pollution-map) — approved theme: sewage treatment gap per town

**What this is:** a follow-up to s.advitya's research note `research_notes/2026-11-28-treatment-gap.md` (28 Nov 2026), which did the first pass on this theme. That note stands — this pass does **not** redo it. It adds: (1) the full per-town table the note did not publish (all 221 towns with plants, computed from `main` today, plus 7 towns with a generation figure but no plants); (2) 20 more generation figures mined from the repo's own Godavari drains file (Maharashtra MPR, Aug 2020); (3) the full 2019 town-wise table re-read and matched to repo towns (16 towns, including Meerut and Sambhajinagar, which the first pass did not use); (4) Patna treated flows, which the first pass listed as unfindable — now found in the Bihar MPR (Nov 2025); (5) Faridabad and Gurugram cross-checked against the Haryana MPR (Dec 2024); (6) Mysuru generation found (two figures, conflicting); (7) the 2026 updates to the national/Ganga figures (Lok Sabha USQ 3443, Mar 2026; PIB Dec 2025); (8) a correction to the "Urban Wastewater Scenario" attribution; (9) new repo gaps found while matching (Bihar plants missing, Radaur conflict, Kankarbagh capacity conflict, Sonepur status stale). No number here is guessed. Where a figure is not published, the table says so.

## Coverage summary

| | Count |
|---|---|
| Towns in the repo (`people.csv`, all five rivers) | 678 |
| Towns with at least one STP in the repo plant files | 221 (Ganga 67, Yamuna 51, Sabarmati 5, Cauvery 35, Godavari 63) |
| Towns with a **published sewage-generation figure** | 39 (see table) |
| …of which the figure is from the 2019 town-wise table | 16 |
| …of which the figure is from the Maharashtra MPR (Aug 2020) | 20 (all Godavari-basin) |
| …of which from other published sources | 3 (Haridwar, Rishikesh — PIB 2018; Mysuru — SFD/CPCB 2014) |
| Towns with generation **and** a real treated-flow figure (gap computable) | 18 |
| Towns with generation but treated flow is placeholder-suspect (treated == capacity for every reporting plant) | 3 (Nagpur, Nashik, Trimbakeshwar) |
| Towns with generation but no treated flow reported at all | 18 (incl. 7 with no plants in the repo) |
| Towns with generation but no plants in the repo | 7 (Meerut + 6 Godavari-basin villages) |
| Towns with plants but **no published generation figure** | 183 of 221 (83%) |
| Towns in the repo with neither plants nor generation | 455 |

**The honest headline:** for 83% of the towns that have treatment plants, and for nearly all towns without plants, no government source publishes how much sewage the town generates. The gap layer can show a real gap for 18 towns today; for the other 203 towns with plants it can show capacity only, with "sewage generated: not published". That blank is itself the story, and it must not be filled with estimates.

**National/state context (updated since the first pass):** India generates **72,368 MLD** (CPCB National Inventory, Mar 2021 — still the latest national inventory); installed **31,841 MLD**; operational **26,869 MLD**; actually treated **20,235 MLD (28%)**. The often-cited **61,754 / 22,963 MLD** figures are from the **CPCB 2015** assessment, quoted in the NITI Aayog whitepaper *"Urban Wastewater Scenario in India"* (Sept 2022) — the first pass attributed them to "CPCB 2022-23"; that attribution is corrected here (primary whitepaper PDF now located: NITI Aayog / nitiforstates.gov.in). Ganga-front towns (CPCB monitoring Apr–Jul 2025, via Rajya Sabha USQ 226, Feb 2026): 77 towns generate **3,558.5 MLD**, installed **2,913.5 MLD**, treated **2,042.6 MLD** — gap **1,515.9 MLD (43%)**. A newer reply (Lok Sabha USQ 3443, 23 Mar 2026) repeats the same generation figures but updates installed capacity: Bihar **400.0 MLD** (was 333.0) and West Bengal **716.3 MLD** (was 719.2); NMCG totals as of Dec 2025: 218 sewerage projects, **6,610 MLD** sanctioned; **138 STPs, 3,977 MLD** completed and operational; 25 STPs / 530 MLD commissioned during 2025. The CPCB Namami Gange annual report for 2025-26 (PROBES/151/2026-27) itself was not located in this pass — the Parliament replies above are the freshest citable source.

## How to read the per-town table

- **Generated** = sewage the town produces (MLD), only from a published source, with source + year. Blank = not published. Never estimated.
- **Installed / Operational** = summed from the repo's own plant files on `main` today (see §5 of the first pass for method). "Installed" counts every plant in the file, including non-operational ones; Godavari installed includes 80 "proposed" plants — use the **Operational** column for the honest capacity picture.
- **Treated (repo)** = sum of `utilised_mld` where the repo reports a flow. Many plants report no flow, so this understates treatment. Where every reporting plant's treated flow exactly equals its capacity, the figure is flagged **PLACEHOLDER?** — almost certainly a copied capacity, not a measurement; the gap for those towns is not computed from it.
- **Gap** = generated − treated (repo), only where both exist and treated is not placeholder-only. A negative gap means the repo's treated figure exceeds the (old) generation figure — a flag, not a success story.
- **Delhi and Kolkata** are metro aggregates, not town rows: Delhi's plants are filed under 21 locality names, and Kolkata's generation figure covers the whole urban agglomeration while the repo's "Kolkata" row is KMC-area only. Both are shown as separate aggregate rows below the table, not as town gaps.

## Per-town table

All 221 towns with plants, plus 7 towns with a generation figure but no plants. Sorted by river, then by gap (largest first), then alphabetically. MLD throughout.
| Town | River | Generated (MLD) | Gen. source / year | Installed | Operational | Treated (repo) | Gap (gen − treated) | Flag |
|---|---|---|---|---|---|---|---|---|
| Kolkata | ganga | 3461 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 174.5 | 174.5 | 42.04 (4/5 plants report) | — (see Kolkata metro aggregate below) |  |
| Kanpur | ganga | 628 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 460 | 455 | 186.56 (3/6 plants report) | 441.44 |  |
| Patna | ganga | 400 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 410 | 200 | 0 (0/8 plants report) | 400 (repo) / 191.87 (MPR treated) | treated 208.13 MLD per Bihar MPR Nov 2025 (external) → gap 191.87 |
| Meerut | ganga | 309 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 0 | 0 | 0 (0/0 plants report) | 309 | no plants in repo |
| Varanasi | ganga | 266 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 466.8 | 411.8 | 187.8 (5/7 plants report) | 78.2 |  |
| Haridwar | ganga | 114 | PIB / NMCG, 2018 | 145 | 145 | 114.56 (3/5 plants report) | -0.56 |  |
| Rishikesh | ganga | 15 | PIB / NMCG, 2018 | 43 | 43 | 17.39 (2/3 plants report) | -2.39 |  |
| Prayagraj | ganga | 273 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 340 | 340 | 358.03 (8/10 plants report) | -85.03 |  |
| Anupshahr | ganga | — | not published | 5.06 | 5.06 | 2.4 (2/4 plants report) | — |  |
| Badrinath | ganga | — | not published | 1.27 | 1.27 | 0.71 (2/3 plants report) | — | PLACEHOLDER? 1 of 2 reporting plants have treated==capacity |
| Baghajatin | ganga | — | not published | 15 | 15 | 6.26 (1/1 plants report) | — |  |
| Baidyabati | ganga | — | not published | 6 | 6 | 2.5 (1/1 plants report) | — |  |
| Bandipur | ganga | — | not published | 14.1 | 14.1 | 4.53 (1/1 plants report) | — |  |
| Bansberia | ganga | — | not published | 0.3 | 0.3 | 0 (0/1 plants report) | — |  |
| Barrackpore | ganga | — | not published | 24 | 24 | 8.53 (2/2 plants report) | — |  |
| Berhampore | ganga | — | not published | 3.7 | 0 | 0 (0/1 plants report) | — |  |
| Bhadreshwar | ganga | — | not published | 7.6 | 7.6 | 4.3 (1/1 plants report) | — |  |
| Bhatpara | ganga | — | not published | 50.5 | 50.5 | 28 (3/3 plants report) | — |  |
| Bijnor | ganga | — | not published | 24 | 24 | 0 (0/1 plants report) | — |  |
| Bithoor | ganga | — | not published | 0.08 | 0.08 | 0.06 (1/1 plants report) | — |  |
| Budge Budge | ganga | — | not published | 9.3 | 9.3 | 0 (0/1 plants report) | — |  |
| Chakdah | ganga | — | not published | 15 | 0 | 0 (0/1 plants report) | — |  |
| Chamoli-Gopeshwar | ganga | — | not published | 4.37 | 4.32 | 1 (3/5 plants report) | — |  |
| Champdani | ganga | — | not published | 1 | 0 | 0 (0/1 plants report) | — |  |
| Chandannagar | ganga | — | not published | 23.14 | 23.14 | 13 (2/2 plants report) | — |  |
| Chunar | ganga | — | not published | 0.01 | 0.01 | 0 (1/1 plants report) | — |  |
| Dehradun | ganga | — | not published | 115.13 | 115.13 | 59.72 (5/7 plants report) | — |  |
| Devprayag | ganga | — | not published | 1.62 | 1.62 | 0.17 (3/3 plants report) | — |  |
| Diamond Harbour | ganga | — | not published | 2.03 | 0 | 0 (0/1 plants report) | — |  |
| Farrukhabad | ganga | — | not published | 2.73 | 2.7 | 2.95 (1/2 plants report) | — |  |
| Gangotri | ganga | — | not published | 1 | 1 | 0.3 (1/1 plants report) | — |  |
| Garhmukteshwar | ganga | — | not published | 9 | 9 | 0.05 (2/2 plants report) | — |  |
| Garulia | ganga | — | not published | 4.1 | 4.1 | 2.5 (1/1 plants report) | — |  |
| Halisahar | ganga | — | not published | 16 | 16 | 5.12 (1/1 plants report) | — |  |
| Howrah | ganga | — | not published | 127 | 0 | 0 (0/2 plants report) | — |  |
| Jiaganj-Azimganj | ganga | — | not published | 1.39 | 0 | 0 (0/1 plants report) | — |  |
| Joshimath | ganga | — | not published | 1.08 | 1.08 | 0.6 (1/1 plants report) | — |  |
| Kalyani | ganga | — | not published | 21 | 21 | 0 (0/2 plants report) | — |  |
| Kamarhati | ganga | — | not published | 60 | 0 | 0 (0/1 plants report) | — |  |
| Kanchrapara | ganga | — | not published | 26.33 | 26.33 | 14.96 (2/2 plants report) | — |  |
| Kannauj | ganga | — | not published | 13 | 13 | 5.57 (1/1 plants report) | — |  |
| Karanprayag | ganga | — | not published | 0.35 | 0.35 | 0.09 (3/5 plants report) | — |  |
| Katwa | ganga | — | not published | 5.49 | 0 | 0 (0/1 plants report) | — |  |
| Kirti Nagar | ganga | — | not published | 0.06 | 0.06 | 0.04 (2/2 plants report) | — | PLACEHOLDER? 1 of 2 reporting plants have treated==capacity |
| Konnagar | ganga | — | not published | 22 | 22 | 8.2 (1/1 plants report) | — |  |
| Mirzapur | ganga | — | not published | 21 | 21 | 16.08 (2/2 plants report) | — |  |
| Muni Ki Reti | ganga | — | not published | 12.5 | 12.5 | 0 (0/2 plants report) | — |  |
| Murshidabad | ganga | — | not published | 1.96 | 0 | 0 (0/1 plants report) | — |  |
| Nabadwip | ganga | — | not published | 20 | 9.5 | 4.1 (1/2 plants report) | — |  |
| Naihati | ganga | — | not published | 18.06 | 11.56 | 6.4 (1/2 plants report) | — |  |
| Nandprayag | ganga | — | not published | 0.15 | 0.05 | 0.01 (1/2 plants report) | — |  |
| Narora | ganga | — | not published | 6.25 | 6.25 | 2.69 (2/2 plants report) | — |  |
| North Barrackpore | ganga | — | not published | 30 | 0 | 0 (0/1 plants report) | — |  |
| Panihati | ganga | — | not published | 12 | 12 | 3 (1/1 plants report) | — |  |
| Rajmahal | ganga | — | not published | 3.5 | 3.5 | 1.15 (1/1 plants report) | — |  |
| Ramnagar, Varanasi | ganga | — | not published | 10 | 10 | 0 (0/1 plants report) | — |  |
| Rudraprayag | ganga | — | not published | 0.53 | 0.45 | 0.2 (5/6 plants report) | — |  |
| Sahebganj | ganga | — | not published | 12 | 12 | 6.34 (2/2 plants report) | — |  |
| Serampore | ganga | — | not published | 18 | 0 | 0 (0/1 plants report) | — |  |
| Shuklaganj | ganga | — | not published | 5 | 0 | 0 (0/1 plants report) | — |  |
| Sonepur | ganga | — | not published | 3.5 | 0 | 0 (0/1 plants report) | — |  |
| Srikot | ganga | — | not published | 0.12 | 0.12 | 0.14 (2/2 plants report) | — |  |
| Srinagar | ganga | — | not published | 4.5 | 4.5 | 3.1 (2/2 plants report) | — |  |
| Tapovan | ganga | — | not published | 3.5 | 3.5 | 1.7 (1/1 plants report) | — |  |
| Tehri | ganga | — | not published | 5 | 5 | 2.5 (1/1 plants report) | — |  |
| Titagarh | ganga | — | not published | 9.08 | 9.08 | 0 (0/2 plants report) | — |  |
| Unnao | ganga | — | not published | 0.03 | 0 | 0 (0/1 plants report) | — |  |
| Uttarkashi | ganga | — | not published | 2.03 | 2 | 0 (0/2 plants report) | — |  |
| Delhi | yamuna | 4399 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 — ALSO: 3637 MLD (DPCC Monthly Progress Report, 2026); 3596 MLD (Parliament reply, 2025) | 182.6 | 182.6 | 189.41 (2/2 plants report) | — (see Delhi metro aggregate below) | PLACEHOLDER? 1 of 2 reporting plants have treated==capacity |
| Faridabad | yamuna | 348 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 75 | 75 | 14 (1/2 plants report) | 334 |  |
| Agra | yamuna | 381 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 220.75 | 220.75 | 175.35 (9/9 plants report) | 205.65 | PLACEHOLDER? 3 of 9 reporting plants have treated==capacity |
| Ghaziabad | yamuna | 446 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 480 | 480 | 364.38 (9/9 plants report) | 81.62 | PLACEHOLDER? 4 of 9 reporting plants have treated==capacity |
| Akshardham | yamuna | — | not published | 4.54 | 4.54 | 0.6 (1/1 plants report) | — |  |
| Asandh | yamuna | — | not published | 5 | 5 | 3.84 (1/1 plants report) | — |  |
| Behrampur | yamuna | — | not published | 170 | 170 | 155 (2/2 plants report) | — |  |
| Chhachhrauli | yamuna | — | not published | 3 | 3 | 2.68 (1/1 plants report) | — |  |
| Chilla | yamuna | — | not published | 40.86 | 40.86 | 0 (0/1 plants report) | — |  |
| Coronation Pillar | yamuna | — | not published | 408.6 | 408.6 | 276.94 (2/2 plants report) | — |  |
| Delhi Gate | yamuna | — | not published | 10 | 10 | 11 (1/1 plants report) | — |  |
| Etawah | yamuna | — | not published | 10.45 | 10.45 | 10.45 (1/1 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Farrukhnagar | yamuna | — | not published | 3 | 3 | 2.8 (1/1 plants report) | — |  |
| Firozabad | yamuna | — | not published | 70 | 3 | 3 (1/2 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Gannaur | yamuna | — | not published | 7 | 7 | 5.5 (1/1 plants report) | — |  |
| Gharaunda | yamuna | — | not published | 7 | 7 | 4.25 (1/1 plants report) | — |  |
| Ghitorni | yamuna | — | not published | 22.7 | 22.7 | 9.08 (1/1 plants report) | — |  |
| Gohana | yamuna | — | not published | 11.3 | 11.3 | 8.89 (2/2 plants report) | — |  |
| Gurugram | yamuna | — | not published | 223.5 | 223.5 | 219.85 (4/4 plants report) | — | PLACEHOLDER? 3 of 4 reporting plants have treated==capacity |
| Hassanpur | yamuna | — | not published | 3 | 3 | 1.5 (1/1 plants report) | — |  |
| Kapashera | yamuna | — | not published | 23 | 23 | 23 (1/1 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Karnal | yamuna | — | not published | 72 | 72 | 57.85 (4/4 plants report) | — |  |
| Keshopur | yamuna | — | not published | 326.88 | 326.88 | 326.88 (3/3 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Kharkhoda | yamuna | — | not published | 4.5 | 4.5 | 3 (1/1 plants report) | — |  |
| Kondli | yamuna | — | not published | 295.1 | 295.1 | 192.8 (3/3 plants report) | — | PLACEHOLDER? 2 of 3 reporting plants have treated==capacity |
| Loni | yamuna | — | not published | 5 | 5 | 3.5 (1/1 plants report) | — |  |
| Mathura | yamuna | — | not published | 60.76 | 60.76 | 59.5 (5/5 plants report) | — | PLACEHOLDER? 4 of 5 reporting plants have treated==capacity |
| Mehrauli | yamuna | — | not published | 22.73 | 22.73 | 22.73 (1/1 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Molarband | yamuna | — | not published | 3 | 3 | 2.45 (1/1 plants report) | — |  |
| Najafgarh | yamuna | — | not published | 22.7 | 22.7 | 22.7 (1/1 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Narela | yamuna | — | not published | 45.4 | 45.4 | 31.78 (1/1 plants report) | — |  |
| Nilokheri | yamuna | — | not published | 6 | 6 | 3.75 (1/1 plants report) | — |  |
| Nilothi | yamuna | — | not published | 272.4 | 272.4 | 272.4 (2/2 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Nissing | yamuna | — | not published | 4 | 4 | 3.25 (1/1 plants report) | — |  |
| Noida | yamuna | — | not published | 411 | 411 | 184.5 (7/8 plants report) | — |  |
| Okhla | yamuna | — | not published | 635.6 | 635.6 | 459.24 (5/5 plants report) | — |  |
| Palwal | yamuna | — | not published | 15 | 15 | 5 (1/1 plants report) | — |  |
| Panipat | yamuna | — | not published | 120.8 | 120.8 | 58.7 (6/6 plants report) | — |  |
| Paonta Sahib | yamuna | — | not published | 1.44 | 1.44 | 0.53 (2/2 plants report) | — |  |
| Pappankalan | yamuna | — | not published | 182 | 182 | 182 (2/2 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Pataudi | yamuna | — | not published | 4.5 | 4.5 | 3 (1/1 plants report) | — |  |
| Radaur | yamuna | — | not published | 25 | 25 | 20 (1/1 plants report) | — |  |
| Rithala | yamuna | — | not published | 272.92 | 182 | 190 (1/2 plants report) | — |  |
| Rohini | yamuna | — | not published | 68.1 | 68.1 | 45.4 (1/1 plants report) | — |  |
| Samalkha | yamuna | — | not published | 5 | 5 | 4.25 (1/1 plants report) | — |  |
| Sen Nursing Home | yamuna | — | not published | 10 | 10 | 11 (1/1 plants report) | — |  |
| Sonepat | yamuna | — | not published | 62.5 | 62.5 | 31 (3/3 plants report) | — |  |
| Taraori | yamuna | — | not published | 5.5 | 5.5 | 4.17 (1/1 plants report) | — |  |
| Vasant Kunj | yamuna | — | not published | 23.64 | 23.64 | 15.7 (2/2 plants report) | — |  |
| Yamuna Nagar | yamuna | — | not published | 57.5 | 57.5 | 45 (4/4 plants report) | — |  |
| Yamuna Vihar | yamuna | — | not published | 204.3 | 204.3 | 236.08 (3/3 plants report) | — | PLACEHOLDER? 1 of 3 reporting plants have treated==capacity |
| Ahmedabad | sabarmati | 1599 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 — ALSO: 1300 MLD (Ahmedabad Municipal Corporation (Central Monitoring Committee minutes), 2023) | 1263 | 1262 | 974 (18/20 plants report) | 625 | PLACEHOLDER? 13 of 18 reporting plants have treated==capacity |
| Dholka | sabarmati | — | not published | 13.6 | 13.6 | 8 (1/1 plants report) | — |  |
| Gandhinagar | sabarmati | — | not published | 10 | 10 | 3 (1/1 plants report) | — |  |
| Himmatnagar | sabarmati | — | not published | 17.51 | 17.51 | 6 (1/1 plants report) | — |  |
| Sanand | sabarmati | — | not published | 20.5 | 20.5 | 0 (1/1 plants report) | — |  |
| Bengaluru | cauvery | 2182 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 — ALSO: 1500 MLD (cCauvery Nirmal Dhara (NITI Aayog 2022; CPCB 2023), 2024) | 540 | 390 | 382.02 (8/9 plants report) | 1799.98 |  |
| Coimbatore | cauvery | 242 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 200.53 | 200.53 | 94.82 (4/4 plants report) | 147.18 |  |
| Mysuru | cauvery | 146 | SFD report (CPCB 2014 data), via SuSanA, 2014 — ALSO: 204 MLD (IISc estimate (80% of 255 MLD water supply), 2011) | 165.5 | 165.5 | 139.8 (4/4 plants report) | 6.2 |  |
| Bannur | cauvery | — | not published | 5.48 | 5.48 | 2.93 (5/5 plants report) | — | PLACEHOLDER? 1 of 5 reporting plants have treated==capacity |
| Belur | cauvery | — | not published | 5.3 | 5.3 | 2.3 (2/2 plants report) | — | PLACEHOLDER? 1 of 2 reporting plants have treated==capacity |
| Erode | cauvery | — | not published | 50.55 | 50.55 | 30 (1/1 plants report) | — |  |
| Hassan | cauvery | — | not published | 10 | 10 | 10 (1/1 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Holenarasipura | cauvery | — | not published | 3 | 3 | 3 (1/1 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Hunsur | cauvery | — | not published | 8 | 8 | 7 (1/1 plants report) | — |  |
| KR Nagar | cauvery | — | not published | 5.39 | 5.39 | 3.79 (3/3 plants report) | — | PLACEHOLDER? 2 of 3 reporting plants have treated==capacity |
| Kanakapura | cauvery | — | not published | 6.29 | 6.29 | 6.29 (1/1 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Karur | cauvery | — | not published | 15 | 15 | 7.5 (1/1 plants report) | — |  |
| Kollegala | cauvery | — | not published | 9 | 9 | 6 (1/1 plants report) | — |  |
| Kumbakonam | cauvery | — | not published | 17 | 17 | 13 (1/1 plants report) | — |  |
| Kushalnagar | cauvery | — | not published | 6.5 | 0 | 0 (0/1 plants report) | — |  |
| Maddur | cauvery | — | not published | 6.5 | 6.5 | 1.67 (2/2 plants report) | — |  |
| Madikeri | cauvery | — | not published | 4.5 | 0 | 0 (0/1 plants report) | — |  |
| Malavalli | cauvery | — | not published | 5.65 | 5.65 | 4.5 (1/1 plants report) | — |  |
| Mandya | cauvery | — | not published | 18.52 | 18.52 | 18.52 (2/2 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Mayiladuthurai | cauvery | — | not published | 5.85 | 5.85 | 4 (1/1 plants report) | — |  |
| Mettupalayam | cauvery | — | not published | 8.65 | 8.65 | 4.2 (1/1 plants report) | — |  |
| Mettur | cauvery | — | not published | 8.19 | 8.19 | 4.32 (3/3 plants report) | — |  |
| Namakkal | cauvery | — | not published | 7 | 7 | 5.7 (1/1 plants report) | — |  |
| Nanjangud | cauvery | — | not published | 8.3 | 8.3 | 3.8 (2/2 plants report) | — | PLACEHOLDER? 1 of 2 reporting plants have treated==capacity |
| Periyapatna | cauvery | — | not published | 4.2 | 4.2 | 2.7 (1/1 plants report) | — |  |
| Perundurai | cauvery | — | not published | 3.14 | 3.14 | 1.5 (1/1 plants report) | — |  |
| Ramanagara | cauvery | — | not published | 7.56 | 7.56 | 6.5 (1/1 plants report) | — |  |
| Rasipuram | cauvery | — | not published | 6.96 | 6.96 | 4.6 (1/1 plants report) | — |  |
| Salem | cauvery | — | not published | 98 | 98 | 11.5 (4/4 plants report) | — |  |
| Sathyamangalam | cauvery | — | not published | 4.08 | 4.08 | 2 (1/1 plants report) | — |  |
| Srirangapatna | cauvery | — | not published | 5 | 5 | 1.44 (1/1 plants report) | — |  |
| T Narasipura | cauvery | — | not published | 5.5 | 5.5 | 3.67 (1/1 plants report) | — |  |
| Thanjavur | cauvery | — | not published | 28.05 | 28.05 | 19.5 (1/1 plants report) | — |  |
| Tiruchirappalli | cauvery | — | not published | 95 | 58 | 61.5 (2/2 plants report) | — | PLACEHOLDER? 1 of 2 reporting plants have treated==capacity |
| Tiruppur | cauvery | — | not published | 86 | 86 | 37.8 (4/4 plants report) | — |  |
| Chhatrapati Sambhajinagar | godavari | 296 | Lok Sabha USQ 3014 as Aurangabad (CPCB Class-I/II report), 2019 | 221 | 206 | 80 (3/5 plants report) | 216 |  |
| Latur | godavari | 30 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 72 | 0 | 0 (0/2 plants report) | 30 |  |
| Beed | godavari | 22 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 35 | 0 | 0 (0/1 plants report) | 22 |  |
| Kamptee | godavari | 10.8 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 12.5 | 0 | 0 (0/1 plants report) | 10.8 |  |
| Nanded | godavari | 70 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 142 | 142 | 62 (4/4 plants report) | 8 |  |
| Kanhan Pimpri | godavari | 8 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 0 | 0 | 0 (0/0 plants report) | 8 | no plants in repo |
| Bhandara | godavari | 5.5 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 15 | 0 | 0 (0/1 plants report) | 5.5 |  |
| Ballarpur | godavari | 5 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 16 | 0 | 0 (0/2 plants report) | 5 |  |
| Paithan | godavari | 5 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 8.8 | 0 | 0 (0/1 plants report) | 5 |  |
| Tumsar | godavari | 5 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 0 | 0 | 0 (0/0 plants report) | 5 | no plants in repo |
| Umarkhed | godavari | 4.1 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 0 | 0 | 0 (0/0 plants report) | 4.1 | no plants in repo |
| Mehkar | godavari | 3.77 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 0 | 0 | 0 (0/0 plants report) | 3.77 | no plants in repo |
| Bramhapuri | godavari | 3.5 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 7 | 0 | 0 (0/1 plants report) | 3.5 |  |
| Rajura | godavari | 3.2 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 5.5 | 0 | 0 (0/1 plants report) | 3.2 |  |
| Gangakhed | godavari | 1.5 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 10 | 0 | 0 (0/1 plants report) | 1.5 |  |
| Pauni | godavari | 1 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 7 | 0 | 0 (0/1 plants report) | 1 |  |
| Bhagur | godavari | 0.74 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 0 | 0 | 0 (0/0 plants report) | 0.74 | no plants in repo |
| Sansari | godavari | 0.42 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 0 | 0 | 0 (0/0 plants report) | 0.42 | no plants in repo |
| Hinganghat | godavari | 6.25 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 13.5 | 13.5 | 6.25 (1/2 plants report) | 0 |  |
| Chandrapur | godavari | 35 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 70.5 | 70 | 46 (2/3 plants report) | -11 |  |
| Ardhapur | godavari | — | not published | 5.5 | 0 | 0 (0/1 plants report) | — |  |
| Armoor | godavari | — | not published | 11.4 | 0 | 0 (0/3 plants report) | — |  |
| Bellampally | godavari | — | not published | 13 | 0 | 0 (0/2 plants report) | — |  |
| Bhadrachalam | godavari | — | not published | 2 | 0 | 0 (1/1 plants report) | — |  |
| Bhainsa | godavari | — | not published | 9.5 | 0 | 0 (0/2 plants report) | — |  |
| Bhokar | godavari | — | not published | 6 | 0 | 0 (0/1 plants report) | — |  |
| Bhupalpally | godavari | — | not published | 8.83 | 0 | 0 (0/3 plants report) | — |  |
| Chennur | godavari | — | not published | 5.5 | 0 | 0 (0/2 plants report) | — |  |
| Deolali | godavari | — | not published | 11 | 11 | 6.5 (1/1 plants report) | — |  |
| Dharmapuri | godavari | — | not published | 3.7 | 0 | 0 (0/2 plants report) | — |  |
| Gadchiroli | godavari | — | not published | 11.5 | 11.5 | 5 (1/1 plants report) | — |  |
| Ghuggus | godavari | — | not published | 3.6 | 0 | 0 (0/1 plants report) | — |  |
| Gondia | godavari | — | not published | 12 | 0 | 0 (0/1 plants report) | — |  |
| Hingoli | godavari | — | not published | 15 | 0 | 0 (0/1 plants report) | — |  |
| Huzurabad | godavari | — | not published | 6.45 | 0 | 0 (0/2 plants report) | — |  |
| Jagtial | godavari | — | not published | 20.16 | 0 | 0 (0/4 plants report) | — |  |
| Jammikunta | godavari | — | not published | 6.3 | 0 | 0 (0/2 plants report) | — |  |
| Karimnagar | godavari | — | not published | 38 | 38 | 2 (1/1 plants report) | — |  |
| Khanapur | godavari | — | not published | 4.8 | 0 | 0 (0/2 plants report) | — |  |
| Kopargaon | godavari | — | not published | 13 | 0 | 0 (0/1 plants report) | — |  |
| Korutla | godavari | — | not published | 12.71 | 0 | 0 (0/1 plants report) | — |  |
| Kothagudem | godavari | — | not published | 1.5 | 1.5 | 0 (0/1 plants report) | — |  |
| Kothapalli | godavari | — | not published | 2.6 | 0 | 0 (0/2 plants report) | — |  |
| Kyathanpally | godavari | — | not published | 7.2 | 0 | 0 (0/2 plants report) | — |  |
| Luxettipet | godavari | — | not published | 5 | 0 | 0 (0/2 plants report) | — |  |
| Mancherial | godavari | — | not published | 23 | 0 | 0 (1/6 plants report) | — |  |
| Mandamarri | godavari | — | not published | 14 | 0 | 0 (0/3 plants report) | — |  |
| Manthani | godavari | — | not published | 3.75 | 0 | 0 (0/2 plants report) | — |  |
| Manuguru | godavari | — | not published | 6.2 | 0 | 0 (0/2 plants report) | — |  |
| Metpally | godavari | — | not published | 9.6 | 0 | 0 (0/2 plants report) | — |  |
| Mouda | godavari | — | not published | 1 | 0 | 0 (0/1 plants report) | — |  |
| Mudkhed | godavari | — | not published | 4.5 | 0 | 0 (0/1 plants report) | — |  |
| Nagpur | godavari | 562 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 403.5 | 403.5 | 403.5 (12/12 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Nashik | godavari | 370 | Lok Sabha USQ 3014 (CPCB Class-I/II report), 2019 | 809.5 | 393.5 | 393.5 (11/15 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Naspur | godavari | — | not published | 18 | 0 | 0 (0/3 plants report) | — |  |
| Nirmal | godavari | — | not published | 20 | 0 | 0 (0/3 plants report) | — |  |
| Nizamabad | godavari | — | not published | 31.5 | 31.5 | 6.5 (1/1 plants report) | — |  |
| Palvancha | godavari | — | not published | 16.1 | 0 | 0 (0/4 plants report) | — |  |
| Parbhani | godavari | — | not published | 52.5 | 0 | 0 (0/3 plants report) | — |  |
| Parkal | godavari | — | not published | 6.6 | 0 | 0 (0/2 plants report) | — |  |
| Rajahmundry | godavari | — | not published | 84.85 | 30 | 30 (1/3 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Ramagundam | godavari | — | not published | 63 | 0 | 0 (2/5 plants report) | — |  |
| Shirdi | godavari | — | not published | 16 | 16 | 4.2 (1/1 plants report) | — |  |
| Siddipet | godavari | — | not published | 33.25 | 22.25 | 7.5 (2/3 plants report) | — |  |
| Sircilla | godavari | — | not published | 19.1 | 0 | 0 (0/1 plants report) | — |  |
| Sultanabad | godavari | — | not published | 4.5 | 0 | 0 (0/2 plants report) | — |  |
| Trimbakeshwar | godavari | 1 | Maharashtra MPR Aug 2020 (NGT OA 673/2018) via repo drains.csv, 2020 | 5.5 | 1 | 1 (1/2 plants report) | — | PLACEHOLDER? treated==capacity for all reporting plants |
| Warangal | godavari | — | not published | 120 | 0 | 0 (0/3 plants report) | — |  |
| Wardha | godavari | — | not published | 10 | 0 | 0 (0/1 plants report) | — |  |

## Metro aggregates (not town rows)

**Delhi metro** (21 repo localities: Akshardham, Chilla, Coronation Pillar, Delhi, Delhi Gate, Ghitorni, Keshopur, Kondli, Mehrauli, Molarband, Najafgarh, Narela, Nilothi, Okhla, Pappankalan, Rithala, Rohini, Sen Nursing Home, Vasant Kunj, Yamuna Vihar, Kapashera): 37 plants, **3,077.07 MLD installed**, **2,986.15 operational**, **2,521.19 treated as reported** (35 plants report; 14 of them have treated == capacity exactly, so the treated figure is partly placeholder). Generation: **3,637 MLD** (DPCC Monthly Progress Report, Aug 2026) — gap **1,115.81 MLD**; or **4,399 MLD** (2019 table, metro) — gap **1,877.81 MLD**. Capacity gap vs the DPCC figure: **559.93 MLD**. DJB's own installed figure is 3,700 MLD (Aug 2026, 37 STPs), so the repo (3,077) still misses ~623 MLD of Delhi capacity. Parliament reply July 2025: 3,596 generated / 3,474 installed / 641 untreated; 14 of 37 STPs non-compliant.

**Kolkata metro** (13 repo towns: Kolkata, Howrah, Kamarhati, Bhatpara, Titagarh, Panihati, Barrackpore, Naihati, Halisahar, Kanchrapara, Serampore, Konnagar, Chandannagar): 25 plants, **580.61 MLD installed**, **369.11 operational**, **129.25 treated as reported**. Generation for the urban agglomeration: **3,461 MLD** (2019 table — flagged as looking high vs other sources; no recent city-wide figure found). Gap on those figures: **~3,332 MLD**. The repo's "Kolkata" row alone (174.50 MLD, KMC area) must never be presented as the metro. Howrah's 127 MLD and Kamarhati's 60 MLD are entirely non-operational in the repo.

## Biggest gaps (where a gap is computable)

By MLD, using the repo's treated figure (and noting where it is partial or placeholder-suspect):

| Town / metro | Generated | Treated (repo) | Gap | Caveat |
|---|---|---|---|---|
| Delhi metro | 3,637 (DPCC 2026) | 2,521.19 | **1,115.81** | Treated partly placeholder (14/35 plants exact-equals); DJB says installed is 3,700, repo has 3,077 |
| Bengaluru | 2,182 (2019) | 382.02 | **1,799.98** | Generation also given as ~1,500 (cCauvery 2024) → gap 1,117.98 on that figure; repo covers only 9 of ~33 BWSSB plants |
| Ahmedabad | 1,599 (2019) | 974.00 | **625.00** | 13 of 18 reporting plants have treated == capacity (placeholder-suspect) — real gap likely larger; generation also given as 1,300 (AMC 2023) → gap 326 |
| Kanpur | 628 (2019) | 186.56 | **441.44** | Only 3 of 6 plants report a flow |
| Faridabad | 348 (2019) | 14.00 | **334.00** | Only 1 of 2 repo plants reports; repo itself undercounts the town (see conflicts) |
| Meerut | 309 (2019) | 0 (no plants in repo) | **309.00** | No treatment capacity in the repo at all |
| Sambhajinagar | 296 (2019, as Aurangabad) | 80.00 | **216.00** | 2019 capacity was only 11.5 MLD — the town has built since, but generation is 7 years old |
| Agra | 381 (2019) | 175.35 | **205.65** | 3 of 9 reporting plants exact-equals |
| Patna | 400 (2019) | 0 (repo) / 208.13 (Bihar MPR Nov 2025) | **400 (repo) / 191.87 (MPR)** | Use the MPR figure — the repo has no treated flows for Patna |
| Coimbatore | 242 (2019) | 94.82 | **147.18** | — |
| Ghaziabad | 446 (2019) | 364.38 | **81.62** | 4 of 9 reporting plants exact-equals |
| Varanasi | 266 (2019) | 187.80 | **78.20** | Generation 7 years old; only 5 of 7 plants report |
| Latur | 30 (MH MPR 2020) | 0 (72 installed, 0 operational) | **30.00** | 100% untreated despite 72 MLD built |
| Beed | 22 (MH MPR 2020) | 0 (35 installed, 0 operational) | **22.00** | 100% untreated despite 35 MLD built |
| Kamptee | 10.8 (MH MPR 2020) | 0 (12.5 installed, 0 operational) | **10.80** | 100% untreated |
| Nanded | 70 (MH MPR 2020) | 62.00 | **8.00** | Smallest gap among the MH MPR towns |
| Mysuru | 146 (SFD/CPCB 2014) | 139.80 | **6.20** | Generation also estimated ~204 (IISc 2011) → gap ~64 on that figure |

**Negative gaps (treated > generation — flags, not successes):** Prayagraj 273 − 358.03 = **−85.03** (treated exceeds installed 340 — over-capacity operation or stale capacity; check per plant); Chandrapur 35 − 46 = **−11** (treated exceeds generation; the plant may take sewage from outside the town, or a figure is stale); Rishikesh 15 − 17.39 = **−2.39**; Haridwar 114 − 114.56 = **−0.56** (both on 2018 generation figures — effectively zero, but the generation figure is 8 years old).

**Godavari-basin small towns (MH MPR 2020):** 10 of the 14 MPR towns with plants have installed capacity but **zero operational capacity** — Ballarpur (16 MLD built, gen 5), Beed (35, gen 22), Bhandara (15, gen 5.5), Bramhapuri (7, gen 3.5), Gangakhed (10, gen 1.5), Kamptee (12.5, gen 10.8), Latur (72, gen 30), Paithan (8.8, gen 5), Pauni (7, gen 1), Rajura (5.5, gen 3.2). Their entire sewage generation goes untreated. Only Chandrapur, Hinganghat, Nanded and Trimbakeshwar have anything running. (Hinganghat treated 6.25 exactly equals its generation 6.25 — coincidence or a copied figure; flag.)

## Towns where the numbers conflict between sources

1. **Delhi generation:** 4,399 (2019 table, metro) vs 3,637 (DPCC MPR, Aug 2026) vs 3,596 (Parliament reply, Jul 2025) vs 3,273 (low end of the range in the first pass). Use DPCC 2026 (3,637) as primary — freshest, DJB's own — and show the 2019 figure as the alternate. Gap moves by ~760 MLD depending on the choice.
2. **Ahmedabad generation:** 1,599 (2019 table) vs 1,300 (Ahmedabad Municipal Corporation, Central Monitoring Committee minutes, 10 Jan 2023). Gap 625 vs 326. Show both; the AMC figure is newer and city-reported.
3. **Bengaluru generation:** 2,182 (2019 table) vs ~1,500 (cCauvery 2024). Gap 1,800 vs 1,118. Show both. (Bengaluru capacity also conflicts: 721 in 2019, ~540 in the repo, ~33 BWSSB plants in reality.)
4. **Mysuru generation:** 146 MLD (SFD report, CPCB 2014 data) vs ~204 MLD (IISc estimate, 80% of 255 MLD water supply, 2011). The 146 is the cleaner official figure; the 204 is a method-based estimate — show 146 as primary, 204 as the alternate. (Mysuru capacity also conflicts three ways: 157.5 / 172.65 / 187 MLD, differing on the Kesare plant — 30 vs 45 vs 60 MLD.)
5. **Faridabad capacity:** 140 MLD, 5 plants (2019 table) vs 75 MLD, 2 plants (repo) vs 90 MLD, 4 STPs (Haryana MPR, Dec 2024). The repo is missing at least 2 plants / 15 MLD, and the MPR's own utilised figure (197 MLD) exceeds its own capacity (90 MLD) — internally inconsistent, do not use. Faridabad's published capacity gap is 232.5 MLD (Haryana MPR, Dec 2024; was 144.5 in May 2023).
6. **Gurugram capacity:** 223.50 MLD, 4 plants (repo) vs 415 MLD, 12 STPs (Haryana MPR, Dec 2024). The repo is missing ~8 plants / ~190 MLD. The MPR's utilised figure (474 MLD) also exceeds its capacity (415 MLD) — same inconsistency as Faridabad; flag, do not use.
7. **Karnal / Panipat / Sonepat / Yamuna Nagar capacity (repo vs Haryana MPR Dec 2024):** Karnal 72 vs 98; Panipat 120.8 vs 136; Sonepat 62.5 vs 80.5; Yamuna Nagar 57.5 vs 65. The repo systematically undercounts Haryana towns — its Yamuna file predates the expansions. (Gohana 11.3, Ganaur 7, Gharaunda 7, Samalkha 5, Taraori 5.5, Nilokheri 6, Nissing 4, Kharkhoda 4.5, Hassanpur 3, Chhachhrauli 3 match the MPR.)
8. **Radaur capacity:** 25 MLD, 1 plant (repo, source: CPCB Status Report in NGT OA 06/2012, Dec 2023) vs 3.5 MLD (Haryana MPR, Dec 2024). Direct conflict — check before publishing either. The repo's plant is named "Radaur, Yamuna Nagar", SBR, utilised 20.0.
9. **Kankarbagh (Patna) capacity:** 30 MLD (repo) vs 50 MLD (Bihar MPR, Nov 2025 — listed as completed, utilised 22). The repo's figure is stale and its status blank; the MPR (Nov 2025) is newer. Also Digha: repo 100 MLD, no status; MPR Nov 2025 lists it completed, utilised 39.
10. **Sonepur status:** repo says non-operational (3.5 MLD, no flow); Bihar MPR Nov 2025 lists it completed with utilisation 2.39 MLD (1.4 in Jan 2025, 0.97 in Jul 2025). Repo status is stale.
11. **Bhagalpur capacity:** 65 MLD HAM sanctioned, "22.5 MLD completed FY 2025-26" (per the first pass, NMCG) vs 45 MLD I&D under construction, 96.66% complete (Bihar MPR, Nov 2025; 92% in Jul 2025). Two different project descriptions — possibly separate projects (HAM vs I&D) or the same project restated. Do not merge the figures.
12. **Nashik / Nagpur treated flows:** treated exactly equals operational capacity for every reporting plant (Nashik 393.50 = 393.50 across 11 plants; Nagpur 403.50 = 403.50 across 12). Almost certainly placeholders, not measurements. Their gaps (Nashik −23.5, Nagpur 158.5) are not publishable as computed.
13. **Kolkata generation:** 3,461 MLD (2019 table, metro/UA) — flagged as looking high vs other sources, and the 2019 table itself lists Kolkata's treatment capacity as 328.2 MLD with **0 plants**, which is internally inconsistent. No recent city-wide figure found.
14. **Tiruchirappalli capacity:** design 88.64 MLD (WSP, Panchappur) vs 58 MLD operational in the repo; repo treated 61.50 exceeds the 58 operational. See first pass §4.4. New 100 MLD plant expected (Sept 2026 news).
15. **Bihar state totals vs the repo:** Bihar MPR Nov 2025: state urban generation ~1,100 MLD; completed capacity 525 MLD; utilised 270.61 MLD. The repo's Ganga file holds only Patna + Sonepur for Bihar — 13 other Bihar towns with completed plants (Munger 30, Barh 11, Danapur 25, Phulwarisharif 6, Maner 6.5, Chapra 32, Sultanganj 10, Naugachia 9, Begusarai 17, Mokama 8, Fatuha 7, Bakhtiyarpur 10, Hajipur 22 under construction, Bhagalpur 45 under construction, Kahalgaon 6 under construction) are missing entirely. See "Repo gaps" below.

## Repo gaps found while matching (for the plant files, not the gap layer)

1. **Bihar: 13 towns with completed/under-construction plants are missing from `data/ganga/stp_accountability.csv`** — Munger (30 MLD completed, 14.53 utilised Nov 2025), Barh (11, 5.11), Danapur (25, 17.5), Phulwarisharif (6, 3.92), Maner (6.5, 2.27), Chapra (32, 6.65), Sultanganj (10, 4.20), Naugachia (9, not in operation), Begusarai (17, trial), Mokama (8, 3.65), Fatuha (7, trial), Bakhtiyarpur (10, 2.26), Hajipur (22, under construction 93%), Bhagalpur (45, under construction 96.66%), Kahalgaon (6, under construction 77%). Source: Bihar MPR Nov 2025 (and Jul 2025). 13 of these 15 towns are already in `people.csv` — only Phulwarisharif and Bakhtiyarpur are not. Adding these plants is the single biggest capacity correction available for the Ganga file.
2. **Haryana (Yamuna file):** Gurugram missing ~8 plants / ~190 MLD; Faridabad missing ≥2 plants / 15 MLD; Karnal, Panipat, Sonepat, Yamuna Nagar undercounted vs the Haryana MPR Dec 2024; Rohtak (125.5 MLD), Bahadurgarh (64), Jagadhri (24), Jhajjar (10.5), Palwal's full list and other MPR towns are not in the repo at all. (Palwal is in the repo with 1 plant / 15 MLD vs MPR 36.5 MLD.)
3. **Delhi:** repo 3,077 MLD vs DJB 3,700 MLD (Aug 2026) — ~623 MLD missing; the file predates the 749 → 814 MGD expansion.
4. **Bengaluru:** repo 9 plants vs ~33 BWSSB plants.
5. **Patna:** Kankarbagh 30 → 50 MLD; Digha + Kankarbagh status blank in the repo but completed per Bihar MPR Nov 2025; no treated flows in the repo (now available from the MPR: 208.13 MLD total, Nov 2025).
6. **Sonepur:** status non-operational in the repo; operating per Bihar MPR (utilised 2.39, Nov 2025).
7. **Godavari "installed" counts proposed plants** (80 of 149) — the gap layer must use operational capacity (1,391.25 MLD), not installed (2,648.00). Same split should be shown for every river.

## Proposed data columns (reconciling with the first pass)

The first pass proposed `data/treatment_gap.json`, one object per town. I endorse that shape, with two adjustments:

- **Use operational capacity as the headline capacity**, and carry installed separately. Installed counts non-operational and (Godavari) proposed plants, so it overstates treatment. Show both, but sort/colour by the treatment gap (generated − treated).
- **Add a `treated_measured` boolean** (and a `treated_note` string) so placeholder flows (treated == capacity) are excluded from gap computation and shown as "treated flow not measured" instead of a number.

| Field | Meaning | Rule |
|---|---|---|
| `town`, `river`, `state` | Identity | Match the `town` values already used in the plant files, so the layer joins cleanly. Note where a repo "town" is really a plant locality (Delhi) or a metro fragment (Kolkata). |
| `sewage_generated_mld` | Town's sewage generation | Only from a published source. `null` if not published. |
| `generation_source`, `generation_year` | Where the figure came from | e.g. "Lok Sabha USQ 3014, 06.12.2019", "Maharashtra MPR, Aug 2020", "DPCC Monthly Progress Report, Aug 2026". |
| `generation_alternate_mld`, `generation_alternate_source` | Second published figure where sources conflict | e.g. Delhi 4,399 (2019) vs 3,637 (DPCC 2026); Ahmedabad 1,599 vs 1,300; Bengaluru 2,182 vs ~1,500; Mysuru 146 vs ~204. |
| `installed_mld`, `operational_mld` | Capacity from the repo plant files | Sum from the plant files; **exclude "proposed" plants from installed** (Godavari fix). Recompute on every plant-file update. |
| `treated_mld` | Sewage actually treated | From repo `utilised_mld` only where it is a real measurement; exclude exact-equals-capacity placeholders (mark `treated_measured: false`). Patna's treated figure comes from the Bihar MPR (Nov 2025), not the repo — record its source separately in `treated_source`. |
| `treated_source`, `treated_year` | Where the treated figure came from | Repo plant file, or an external MPR/report where the repo has no flow. |
| `treated_measured` | Whether the treated figure is a measurement | `false` where every reporting plant's flow equals its capacity, or where no plant reports a flow. |
| `gap_mld`, `gap_pct` | generated − treated | Computed **only if** generation and a real (measured) treated figure both exist. Otherwise `null`. |
| `gap_capacity_mld` | generated − installed (or − operational — pick one and label it) | Same rule. Recommend generated − **operational**, labelled as such. |
| `plants_total`, `plants_operational` | Counts from the repo | — |
| `compliance_note` | e.g. faecal-coliform compliance | From CPCB/SPCB reports where available; otherwise `null`. |
| `data_status` | `verified` / `partial` / `generation_missing` / `treated_missing` / `check_needed` | Drives the display: full gap shown / capacity only / grey neutral. |
| `as_of` | Date this row was last checked | — |

One file, one row per town (228 rows in this pass: 221 with plants + 7 with generation but no plants), plus two metro aggregate rows (Delhi, Kolkata) as separate objects flagged `metro_aggregate: true`. Do **not** add the columns to `people.csv` — the gap data has its own sources, years and update cadence, and `people.csv` is Census/MLA data; a separate `data/treatment_gap.json` (as the first pass proposed) keeps the two concerns apart and lets the gap file be rebuilt from the plant files on every update. State-level context rows (the AU226/USQ 3443 state table) belong in the same file as `state_context` entries, not as town rows.

## Open items (not resolved in this pass)

- CPCB Namami Gange annual report 2025-26 (PROBES/151/2026-27) — not located; the freshest citable Ganga numbers are the Parliament replies (USQ 3443, Mar 2026; USQ 3190, Aug 2026).
- UP MPRs give state totals (5,500 MLD generated in 652 ULBs; 110 STPs, 3,486 MLD capacity, 2021-22) but no town-wise generation for UP Ganga towns (Mirzapur, Ghazipur, Ballia, Farrukhabad, etc.). The live UPJN(R) dashboard (jjm.up.gov.in) gives per-plant capacity + utilisation for UPJN-maintained STPs (updated Nov 2026; total 1,484.95 / 1,298.71 MLD) — a treated-flow cross-check for UP towns, but a dashboard, not a citable static document.
- No town-wise generation found for: Bhagalpur, Munger, Kolkata (recent, city-wide), and every smaller town on all five rivers except the 20 Maharashtra MPR towns. Tamil Nadu / Karnataka MPRs were not mined for Cauvery towns (Mysuru was found via academic/SFD sources instead).
- The Haryana MPR town table gives capacity + utilised for ~35 Yamuna-catchment towns, but generation only at catchment level — it cannot supply town generation figures.
- Display wording for dated generation figures and for conflicting pairs (Delhi, Ahmedabad, Bengaluru, Mysuru) is still a user decision (first pass §7.5 item 6).

## Sources

1. s.advitya, *Sewage treatment gap per town — research note*, 28 Nov 2026, in this repo at `research_notes/2026-11-28-treatment-gap.md` — the first pass; this file builds on it.
2. CPCB, *National Inventory of Sewage Treatment Plants*, March 2021. https://cpcb.nic.in/openpdffile.php?id=UmVwb3J0RmlsZXMvMTIyOF8xNjE1MTk2MzIyX21lZGlhcGhvdG85NTY0LnBkZg==
3. Lok Sabha Unstarred Question 3014, answered 06.12.2019 (46 metropolitan cities: generation + installed capacity; source: CPCB *Status of Water Supply, Wastewater Generation and Treatment in Class-I Cities & Class-II Towns of India*). Full table re-read in this pass. https://eparlib.sansad.in/bitstream/123456789/959034/1/AU3014.pdf
4. Rajya Sabha Unstarred Question 226, answered 02.02.2026 (Ganga-front STP monitoring Apr–Jul 2025; AMRUT 2.0 City Water Balance Plans). https://sansad.in/getFile/annex/270/AU226_fJrZbC.pdf?source=pqars
5. Lok Sabha Unstarred Question 3443, answered 23.03.2026 (expenditure under Namami Gange; Ganga-front generation vs installed, updated; 181 STPs operational Feb 2026). https://sansad.in/getFile/annex/270/AU3443_s3OUND.pdf?source=pqars
6. Lok Sabha Unstarred Question 3190, answered 06.08.2026 (projects under Namami Gange Mission; 4,263 MLD capacity created till June 2026). https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU3190_Ip1l3X.pdf?source=lsapps
7. Press Information Bureau, Namami Gange Mission release (25 STPs / 530 MLD commissioned in 2025; 3,977 MLD created as of Dec 2025). https://www.pib.gov.in/PressReleasePage.aspx?PRID=2220210&reg=3&lang=1
8. NITI Aayog / AIM / Ministry of Jal Shakti / NMCG, *Urban Wastewater Scenario in India* (whitepaper, Sept 2022) — source of the 61,754 / 22,963 MLD figures, which are CPCB **2015** figures, not 2022-23. https://www.nitiforstates.gov.in/public-assets/Policy/policy_files/RNCNAE000112.pdf
9. Maharashtra Monthly Progress Report, Aug 2020 (NGT OA 673/2018), Annexure-I — town sewage generation for 20 Godavari-basin towns; as recorded in this repo's `data/godavari/drains.csv` (`flow_raw` / `source` fields, `as_of` 2020-08).
10. Bihar Monthly Progress Report (NGT OA 673/2018), Nov 2025 (Patna plant utilisations totalling 208.13 MLD; completed capacity 525 MLD; state generation ~1,100 MLD; Bhagalpur 45 MLD 96.66% complete; Munger 30 MLD, 14.53 utilised) and Jul 2025 (same series). https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/14_Bihar - MPR November 2025.pdf
11. Haryana Monthly Progress Report (NGT OA 673/2018), Dec 2024 (town-wise STP capacity + utilised for Yamuna catchment; Faridabad gap 232.5 MLD; Gurugram gap 93 MLD). https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/31_Haryana - MPR Dec 2024.pdf
12. DPCC Monthly Progress Report, Aug 2026 (Delhi: 3,637 generated / 3,700 installed / 3,374.59 treated), via the first pass.
13. Central Monitoring Committee minutes, NMCG, 10.01.2023 (Ahmedabad: 1,300 MLD generation), via the first pass.
14. cCauvery / cGanga / NRCD, *Nirmal Dhara — Management Plan for Domestic Wastewater, Cauvery River Basin*, 2024 (Bengaluru ~1,500 MLD). https://ccauvery.org/wp-content/uploads/2026/06/Management-Plan-for-Domestic-wastewater_20260622.pdf
15. SuSanA SFD Report, Mysuru (data 2019/2020; CPCB 2014: 146 MLD generated, 105 MLD treated, 187 MLD capacity) and IISc (wgbis.ces.iisc.ac.in) Mysore wastewater study (~204 MLD generation estimated as 80% of 255 MLD supply; 157.5 MLD capacity). https://sfd.susana.org/about/worldwide-projects?view=city&id=178:mysuru
16. UP Jal Nigam (Rural) live STP dashboard, jjm.up.gov.in (per-plant capacity + utilisation, updated Nov 2026; UPJN(R) total 1,484.95 / 1,298.71 MLD). https://jjm.up.gov.in/NamamiGange/_Details_of_existing_STPs_in_Uttar_Pradesh_maintained_by_UPJN_Rural
17. Repo data (read 29 Nov 2026, `main` at `60f6f0b`): `data/ganga/stp_accountability.csv` (151 plants), `data/yamuna/stps.csv` (115), `data/sabarmati/stps.csv` (24), `data/cauvery/stps.csv` (68), `data/godavari/stps.csv` (149); `data/*/people.csv` (678 towns); `data/godavari/drains.csv` (MH MPR generation figures). Per-town sums computed from these files in this pass; method: sum `capacity_mld` by `town`, split by `operational_status`, sum `utilised_mld` where present.

---
*Research note ends. Second pass by vikas.singh.76, 29 Nov 2026. Next step for the parent: review, then log in the backlog and (if the user approves) open the repo work — the Bihar/Haryana plant-file gaps in the "Repo gaps" section first, then the `data/treatment_gap.json` build per the proposed columns.*
