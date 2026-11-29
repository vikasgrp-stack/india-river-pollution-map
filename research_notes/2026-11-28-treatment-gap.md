Copied into the repo research_notes/ on 2026-11-29 — s.advitya

# Sewage treatment gap per town — research note

**Researcher:** s.advitya · **Date:** 28 November 2026
**For:** india-river-pollution-map (vikasgrp-stack/india-river-pollution-map) — approved new theme: "sewage treatment gap per town"
**Sources:** government and academic only. No number in this note is guessed. Where a figure is not published, it says so plainly.

## Short answer

The gap is real, large, and measurable — but **no single published dataset gives sewage generation town by town for all our towns**. What exists is a patchwork:

- **Nationally:** India generates about **72,368 MLD** of sewage; installed treatment capacity is **31,841 MLD (44%)**; only **20,235 MLD (28%)** is actually treated. (CPCB National Inventory of Sewage Treatment Plants, March 2021 — still the latest national inventory, cited in Parliament replies through 2026.)
- **Ganga-front towns (the freshest official town-level picture):** 77 towns generate **3,558.5 MLD**; installed capacity **2,913.5 MLD**; actually treated **2,042.6 MLD** — a gap of **1,515.9 MLD, 43% of what is generated**, going into the river untreated or only partly treated. (Rajya Sabha reply, 2 Feb 2026, CPCB monitoring April–July 2025.)
- **The only official table that gives generation AND capacity town by town is from 2019** (Lok Sabha reply, 6 Dec 2019, covering 46 metropolitan cities). It is 7 years old and predates most of the Namami Gange build-out, so its capacity figures are badly out of date — but for generation it is still the only published town-wise source for most towns.
- **The repo already holds the other half of the equation.** Its plant files give installed and operational capacity per town, summed from the plants themselves. On 28 Nov 2026 I summed them from `main`: Ganga 2,871.76 MLD installed across 151 plants in 67 towns; Yamuna 5,226.56; Sabarmati 1,324.61; Cauvery 1,464.19; Godavari 2,648.00 (but that last figure includes 80 proposed plants — see data-quality flags). The per-town sums are in §5.
- **Bottom line for the layer:** we can publish a per-town gap for the big towns now (generation from the 2019 table or newer state/Parliament sources, capacity from the repo, both labelled with year and source), and show "generation not published" for the rest. We must **not** fill the missing generation figures with estimates.

---

## 1. What data exists and where

| # | Source | Date / coverage | Format | What it gives | URL |
|---|--------|-----------------|--------|---------------|-----|
| 1 | CPCB, **National Inventory of Sewage Treatment Plants** | March 2021 (assessment year 2020) | PDF | National + state-wise: generation, installed, operational, utilised. Plant-wise annexures. **No town-wise generation.** | https://cpcb.nic.in/openpdffile.php?id=UmVwb3J0RmlsZXMvMTIyOF8xNjE1MTk2MzIyX21lZGlhcGhvdG85NTY0LnBkZg== |
| 2 | Rajya Sabha USQ 226 (Ministry of Housing & Urban Affairs) | Answered 02.02.2026 | PDF (reply + annexures) | **Freshest Ganga-town figures:** 161 STPs in 77 Ganga-front towns, Apr–Jul 2025: generation, installed, operational, utilised, state-wise. Also AMRUT 2.0 national: 1,754 STPs, 36,543.2 MLD designed. | https://sansad.in/getFile/annex/270/AU226_fJrZbC.pdf?source=pqars |
| 3 | Rajya Sabha USQ 2465 | Answered 10.08.2026 | PDF | NMCG totals (219 projects, 296 STPs, 6,610 MLD sanctioned; 146 projects, 185 STPs, 4,263 MLD completed/operational); NRCP totals; polluted stretches Oct 2025: 296 stretches on 271 rivers. | https://sansad.in/getFile/annex/271/AU2465_n0ThhR.pdf?source=pqars |
| 4 | Lok Sabha USQ 3014 | Answered 06.12.2019 | PDF | **Only official town-wise generation + capacity table found** — 46 metropolitan cities. Source: CPCB "Status of Water Supply, Wastewater Generation and Treatment in Class-I Cities & Class-II Towns of India". Dated 2019. | https://eparlib.sansad.in/bitstream/123456789/959034/1/AU3014.pdf |
| 5 | Lok Sabha USQ 1737 | Answered 28.11.2019 | PDF | NMCG 2016 baseline: 97 Ganga towns, 2,953 MLD generation; capacity 1,305 MLD (2014) → 1,954 MLD (2019). | https://eparlib.sansad.in/bitstream/123456789/957460/1/AU1737.pdf |
| 6 | CPCB, **Report on Annual Activities under Namami Gange Programme 2024** (PROBES/150/2025-26) | 2024 monitoring (Dec 2023–Nov 2024) | PDF | Ganga STPs monitored in 3 rounds: designed vs utilised capacity, state-wise, plus compliance (pH/TSS/BOD/faecal coliform). §4. | https://cpcb.gov.in/openpdffile.php?id=UHVibGljYXRpb25GaWxlLzEwMDNfMTc2Nzc2NzA4NF9tZWRpYXBob3RvNTk4My5wZGY= |
| 7 | CPCB, **Status of STPs in Uttar Pradesh** | As of 30 June 2022 | PDF | Plant-wise for UP: 35 commissioned STPs in 13 towns — designed, operational, utilised, compliance. | https://cpcb.gov.in/ngrba/reports/Report_stp_UP.pdf |
| 8 | cCauvery / cGanga / NRCD, **Nirmal Dhara — Management Plan for Domestic Wastewater, Cauvery River Basin** | 2024 (data: NITI Aayog 2022; CPCB 2023) | PDF | Cauvery basin: generation, capacity, gap by state (Table 3); Bengaluru ~1,500 MLD; national CPCB 2022-23 figure 61,754 / 22,963 MLD. | https://ccauvery.org/wp-content/uploads/2026/06/Management-Plan-for-Domestic-wastewater_20260622.pdf |
| 9 | data.gov.in — "State/UT-wise Details of Sewage Generation in Urban Areas and Treatment Capacity Available" (reply to Unstarred Question, 04-12-2023) | 2023 | Dataset (web table) | **State-wise only**, not town-wise. | https://www.data.gov.in/keywords/areas |
| 10 | PIB — wastewater management / Namami Gange releases | 2017–2019 | Web | Town figures for Haridwar (114 MLD generation, 2018) and Rishikesh (15 MLD); HAM project capacities. | https://www.pib.gov.in/PressReleasePage.aspx?PRID=1884892 ; https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=176841 |
| 11 | DPCC Monthly Progress Report (via civique.io) + Parliament replies | Aug 2026 / July 2025 | Web / PDF | Delhi/Yamuna: generation, DJB installed/utilised, gap. | See §4.1 |
| 12 | This repo's own plant files (`data/*/stps.geojson`, `data/ganga/stp_accountability.geojson`) | `main`, read 28 Nov 2026 | GeoJSON | Per-plant capacity, operational status, utilised flow, town. The capacity half of the gap layer. | https://github.com/vikasgrp-stack/india-river-pollution-map |

**Not yet mined (open items):** CPCB Annual Activities under Namami Gange 2025-26 (PROBES/151/2026-27) — exists, not yet read for 2025 STP numbers. CPCB "Urban Wastewater Scenario in India" 2022-23 — cited by cCauvery for the 61,754 / 22,963 MLD national figure; primary PDF not yet located. AMRUT 2.0 City Water Balance Plans — the city-level plans behind the 36,543.2 MLD figure sit with MoHUA/ULBs, not published as one open file.

---

## 2. Verified national figures

All figures in MLD (million litres per day). "Installed" = built capacity. "Operational" = plants running. "Utilised / actually treated" = sewage actually flowing through plants. The gap that matters most is **generation minus actually treated**.

| Figure | Value | Source |
|---|---|---|
| Sewage generated (urban India) | **72,368** | CPCB National Inventory of STPs, March 2021 (method: water supply @185 litres per person per day × 80%) |
| Installed treatment capacity | **31,841 (44.0%)** — 1,469 STPs, incl. 376 under construction / non-operational | CPCB 2021 inventory |
| Operational capacity | **26,869 (37.1%)** — 1,093 STPs | CPCB 2021 inventory |
| Actually treated (utilised) | **20,235 (28.0%)** | CPCB 2021 inventory |
| Sewage generated (urban centres, different scope) | **61,754** | CPCB "Urban Wastewater Scenario in India" 2022-23, via cCauvery 2024 |
| Installed capacity (same scope) | **22,963 (~37% coverage)** | CPCB 2022-23, via cCauvery 2024 |
| Designed capacity, AMRUT 2.0 City Water Balance Plans (2021, state-reported) | **36,543.2** — 1,754 STPs; operational 28,304.45; treated water reused 6,534.49 | Rajya Sabha USQ 226, 02.02.2026 |
| NMCG (Ganga) sanctioned | 219 sewerage projects, 296 STPs, **6,610** MLD | Rajya Sabha USQ 2465, 10.08.2026 |
| NMCG (Ganga) completed & operational | 146 projects, 185 STPs, **4,263** MLD | Rajya Sabha USQ 2465, 10.08.2026 |
| NRCP (non-Ganga rivers) | 58 rivers, 17 states, ₹8,975 crore sanctioned, **3,026** MLD capacity created | Rajya Sabha USQ 2465, 10.08.2026 |

**Reconciliation warning — do not mix these without saying so.** CPCB 2021 says installed 31,841 MLD; AMRUT 2.0 (2021, state-reported) says designed 36,543.2 MLD; CPCB 2022-23 says 22,963 MLD. These count different things (all STPs vs city-plan STPs vs urban-centre STPs) in different years. Pick one series per display and label it. The 2021 inventory remains the latest *national inventory*; Parliament replies through Feb and Aug 2026 still cite it as such. A press claim of "36,048 MLD installed as of Dec 2024" (theinfrapost, Feb 2026) could not be verified against a primary reply and is **not** used here.

---

## 3. Verified state figures — Ganga-front states (freshest official set)

CPCB monitoring of 161 STPs in 77 Ganga-front towns, April–July 2025 (Rajya Sabha USQ 226, 02.02.2026). MLD.

| State | Towns | STPs | Generated | Installed | Operational | Actually treated | Gap (gen − treated) |
|---|---|---|---|---|---|---|---|
| Uttarakhand | 19 | 53 | 239.8 | 346.8 | 332.8 | 252.7 | — |
| Uttar Pradesh | 17 | 49 | 1,255.2 | 1,499.0 | 1,443.9 | 1,241.7 | — |
| Bihar | 8 | 13 | 480.0 | 333.0 | 313.0 | 209.9 | — |
| Jharkhand | 2 | 3 | 12.0 | 15.5 | 3.5 | 2.0 | — |
| West Bengal | 31 | 43 | 1,571.5 | 719.2 | 635.7 | 336.3 | — |
| **Total** | **77** | **161** | **3,558.5** | **2,913.5** | **2,728.9** | **2,042.6** | **1,515.9 (43%)** |

Notes: the 1,515.9 MLD gap is generation minus *actually treated*. The gap versus *installed* capacity is only 645 MLD — the bigger problem is plants that exist but do not treat (West Bengal is the starkest: 719.2 MLD installed, only 336.3 MLD treated; Bihar: 333.0 installed, 209.9 treated). Uttarakhand is the exception: installed capacity (346.8) exceeds generation (239.8).

CPCB's own 2024 monitoring rounds (PROBES/150/2025-26, §4) show the same pattern over the year — designed vs utilised for monitored Ganga STPs:

| Round | Plants (operational) | Designed (MLD) | Utilised (MLD) | Utilisation |
|---|---|---|---|---|
| Dec 2023–Mar 2024 | 146 (126) | 2,233.21 | 1,646.66 | 73.7% |
| Apr–Jul 2024 | 147 (126) | 2,365.21 | 1,800.94 | 76.1% |
| Aug–Nov 2024 | 157 (133) | 2,538.96 | 1,692.95 | 66.7% |

Compliance in the same report: pH ~96–100% and TSS ~94–96% of operational plants comply, but **BOD compliance is only ~69–86% and faecal-coliform compliance only ~40–44%** across the three rounds. In other words, even "treated" sewage often fails the faecal-coliform standard — the treated figure overstates safe treatment. CPCB's UP report (30 June 2022) found only 6 of ~29 plants complying with faecal-coliform norms.

---

## 4. Town-by-town picture

### How to read the tables

- **Generated** = sewage the town produces (MLD). **Installed** = treatment capacity built. **Operational** = capacity of plants actually running. **Treated** = sewage actually flowing through plants.
- **Gap** = generated − treated (the honest gap). Where generation is not published, no gap is shown — the cell says **not published**.
- **Repo capacity** = summed from the repo's own plant files on `main`, 28 Nov 2026 (see §5). It is the freshest capacity picture we have and it matches CPCB's monitored totals closely.
- Every figure carries its year. Old generation figures are flagged; they are the best published, not the latest measured.

### 4.1 Ganga corridor — the 7 focus towns

| Town | Generated (MLD) | Installed (MLD) | Operational (MLD) | Treated (MLD) | Gap (MLD) | Status / source |
|---|---|---|---|---|---|---|
| Haridwar | **114** (2018, PIB/NMCG — dated) | **145** (repo, 5 plants, all running) | 145 | 114.56 (repo, only 3 of 5 plants report a flow) | ~0 on paper — but generation figure is 8 years old and the town's floating pilgrim population is not in it | Capacity now covers the 2018 generation figure after the HAM plants (Jagjeetpur 68 + Sarai 14, on top of 63 older). Needs a fresh generation figure. |
| Kanpur | **628** (2019 table — dated) | **440** (2019) / **460** (repo now, 6 plants, 5 running) | 455 (repo) | 186.56 (repo, only 3 of 6 plants report) | At least ~440 untreated on the 2019 generation figure; treated figure is incomplete | CPCB UP 2022 lists Jajmau 130 + 43 + 5, Bingawan 210, Sajari 42. |
| Prayagraj | **273** (2019 table — dated) | **254** (2019) / **340** (repo now, 10 plants, all running) | 340 (repo) | **358.03** (repo, 8 plants) — *more than installed capacity* | On paper ~0, but treated > installed means plants are running over design capacity or a figure is stale — **flag, do not publish as clean** | Salori augmentation +43 MLD added in FY 2025-26 (NMCG). |
| Varanasi | **266** (2019 table — dated) | **101.8** (2019) / **466.80** (repo now, 7 plants, 6 running) | 411.80 (repo) | 187.80 (repo, 5 plants) | ~78 untreated even on the old 266 generation figure; real gap is bigger — generation has grown since 2019 and only 5 plants report flows | The 2019 capacity (101.8) predates the NMCG build-out (Dinapur 140, Assi–BHU 55 MLD added FY 2025-26). Repo total 466.80 includes the 55 MLD new plant (currently non-operational in the file). |
| Patna | **400** (2019 table — dated) | **113.5** (2019) / **410** (repo now, 8 plants, 4 running) | 200 (repo) | **Not reported** — none of the 8 plants has a treated-flow figure in the repo | Cannot compute — treated flow missing | 200 MLD sanctioned across Beur, Saidpur, Karmalichak, Pahari zones; Digha 30 MLD and Kankarbagh 35 MLD added FY 2025-26 (NMCG). 210 MLD of repo capacity is non-operational. |
| Bhagalpur | **Not published** — no recent town generation figure found | 65 MLD HAM sanctioned (PIB 2017); **22.5 MLD completed** (NMCG FY 2025-26) | Not published | Not published | **Cannot compute** | **Also missing from the repo's Ganga plant file entirely** — no Bhagalpur (or Munger) plant is listed. This is a repo gap to fix, not a data gap to estimate around. |
| Kolkata (metro) | **3,461** (2019 table — metro/urban agglomeration; looks high vs other sources, **flag it**) | **328.2** (2019 table, but listed as 0 plants — internally inconsistent) / **174.50** (repo, 5 plants, all running, KMC area only) | 174.50 (repo) | 42.04 (repo, 4 plants) | Cannot compute reliably — no trustworthy recent generation figure | KMDA HAM: Howrah/Bally/Baranagar 187 MLD (Bally 40, Howrah 65, Baranagar 60, +22 WSP rehab); Kolkata 187 MLD (WABAG HAM); Tolly's Nullah (Adi Ganga) +91 MLD. Howrah in the repo: 2 plants, 127 MLD, both non-operational. |

**Other Ganga towns with usable repo capacity (generation not published):** Rishikesh — generation 15 MLD, capacity ~23 MLD (PIB 2018); Dehradun 115.13 installed (7 plants); Howrah 127 (0 running); Kamarhati 60 (0 running); Bhatpara 50.50; Mirzapur 21; Shuklaganj 5 (0 running, +5 MLD added FY 2025-26 per NMCG). Full per-town repo sums in §5.

**Ganga baseline for context (NMCG 2016, via Lok Sabha USQ 1737, 28.11.2019):** 97 towns along the main stem generate 2,953 MLD; 10 towns contribute 64% (1,897 MLD); capacity was 1,305 MLD in 2014, 1,954 MLD in 2019 (excluding 410 MLD via East Kolkata Wetland); 3,308 MLD sanctioned.

### 4.2 Yamuna towns

| Town | Generated (MLD) | Installed (MLD) | Treated (MLD) | Notes |
|---|---|---|---|---|
| **Delhi** | **3,637** (DPCC Monthly Progress Report, Aug 2026; 800 MGD) — range across sources/years is 3,273–3,637 | **3,700** (DJB, 37 STPs, Aug 2026; 814 MGD — up from 749 MGD, DJB 179th meeting, July 2026) | **3,374.59 (91.2%)**; gap 262.21 MLD (7.21%) | Parliament reply July 2025 gave 3,596 generated / 3,474 installed / 641 untreated, 14 of 37 STPs non-compliant. CAG audit (2017-18 to 2021-22): 212.59 MGD untreated from 1,080 unauthorised colonies. Supreme Court Yamuna Action Plan (2026): 520 drains discharge ~9,666.81 MLD into the Yamuna and tributaries; proposes 125 new STPs, 4,401.30 MLD. Repo: Delhi plant localities (Okhla 635.60, Coronation Pillar 408.60, Keshopur 326.88, Kondli 295.10, Rithala 272.92, Nilothi 272.40, Yamuna Vihar 204.30, Delhi 182.60, Pappankalan 182.00, etc.) sum to ~3,080 MLD — below DJB's 3,700, so the repo Yamuna file predates the 749→814 MGD expansion. |
| Agra | **381** (2019 table) | **220.75** (2019 table; repo identical: 220.75, 9 plants) | 175.35 (repo, 9 plants) | Gap ~206 MLD on the 2019 generation figure. |
| Faridabad | **348** (2019 table) | **140** (2019 table, 5 plants) / **75** (repo, 2 plants) | 14.00 (repo, 1 plant) | Repo figure is well below the 2019 table — **possible undercount, needs a check** before publishing. |
| Mathura | Not published | 60.76 (repo, 5 plants) | 59.50 (repo) | Capacity only. |
| Ghaziabad / Noida / Gurugram | Not published town-wise | 480.00 / 411.00 / 223.50 (repo) | 364.38 / 184.50 / 219.85 (repo) | Capacity only. Older official (2014, Lok Sabha): Yamuna towns total generation 4,881.89, capacity 3,135.8 (Haryana 515.59/432; Delhi 3,800/2,460; UP 560/239.3) — dated, for context only. |

Repo Yamuna totals: 115 plants, 51 towns, installed 5,226.56 MLD, operational 5,068.64, treated (as reported) 3,979.67.

### 4.3 Sabarmati towns

| Town | Generated (MLD) | Installed (MLD) | Treated (MLD) | Notes |
|---|---|---|---|---|
| **Ahmedabad** | **1,599** (2019 table) vs **1,300** (Ahmedabad Municipal Corporation, reported in Central Monitoring Committee minutes, 10.01.2023) — **two official figures disagree; flag both** | **1,283** (2019) / **~1,200** (AMC 2023, 14 STPs) / **1,263** (repo, 20 plants, 19 running) | 974.00 (repo, 18 plants) | Gap ~325–625 MLD depending on which generation figure is used. 4 STPs (122 MLD) in progress; Vasna 126 MLD being upgraded to 375 + 240 MLD new. ~1,000 MLD of Ahmedabad's STPs reported non-compliant (Sept 2022). |
| Gandhinagar | Not published | 10.00 (repo, 1 plant) | 3.00 (repo) | Capacity only. |
| Sanand / Himmatnagar / Dholka | Not published | 20.50 / 17.51 / 13.60 (repo) | 0 / 6.00 / 8.00 (repo) | Capacity only. |

Repo Sabarmati totals: 24 plants, 5 towns, installed 1,324.61 MLD, operational 1,323.61, treated 991.00.

### 4.4 Cauvery towns

Basin picture (cCauvery / cGanga / NRCD, 2024; data: NITI Aayog 2022, CPCB 2023): urban centres generate **~5,663 MLD**, installed capacity **3,312 MLD**, gap **~42%**. Only about two-thirds of plants operate at design efficiency.

| State in basin | Generated | Installed | Gap |
|---|---|---|---|
| Karnataka | 2,531 | 1,464 | 42% |
| Tamil Nadu | 2,723 | 1,651 | 39% |
| Kerala | 255 | 117 | 54% |
| Puducherry | 154 | 80 | 48% |

Tamil Nadu state-wide (TNPCB, 2021): generation ~3,786 MLD, capacity ~1,634 MLD, only ~985 MLD effectively treated; 71 STPs operational.

| Town | Generated (MLD) | Installed (MLD) | Treated (MLD) | Notes |
|---|---|---|---|---|
| **Bengaluru** | **2,182** (2019 table) / **~1,500** (cCauvery 2024, "nearly 1,500 MLD of sewage, ~33 STPs operated by BWSSB, ~80% of installed capacity operational") — **figures disagree; flag both** | **721** (2019 table) / **540** (repo, 9 plants, 8 running) | 382.02 (repo, 8 plants) | Repo covers only 9 of ~33 BWSSB plants — **partial coverage**. Treated water is increasingly reused, but a significant fraction still goes to the Vrishabhavathi and Arkavathi tributaries. |
| **Mysuru** | **Not published** — no generation figure found | 172.65 (academic study, 2023: 3 STPs 60 + 67.65 + 45) / **165.50** (repo, 4 plants) | 139.80 (repo) | Capacity only; generation is the missing piece. |
| **Tiruchirappalli** | Not published | Design **88.64** (WSP, Panchappur) vs **58** operational in the repo — the two capacity figures conflict (see note) | ~45 (CPCB 2013 inspection; TNUSSP 2017: 45–50) / 61.50 (repo, 2 plants — *more than the 58 operational capacity*) | New 100 MLD plant expected within 3 months (Sept 2026 news); existing 58 MLD plant at full capacity. Repo: 95 installed (58 running + 37 non-operational). Treated > operational capacity — **flag**. |
| Coimbatore | Not published | 200.53 (repo, 4 plants) | 94.82 (repo) | Capacity only. |
| Salem / Tiruppur / Erode / Thanjavur | Not published | 98.00 / 86.00 / 50.55 / 28.05 (repo) | 11.50 / 37.80 / 30.00 / 19.50 (repo) | Capacity only. Salem's treated figure (11.50 on 98 installed) stands out as very low — worth a check. |

Repo Cauvery totals: 68 plants, 35 towns, installed 1,464.19 MLD, operational 1,266.19, treated 907.87. (Coincidence to note and *not* over-read: the repo total 1,464.19 happens to match Karnataka's basin capacity 1,464 — they are different scopes and the match is accidental.)

### 4.5 Godavari towns

| Town | Generated (MLD) | Installed (MLD) | Treated (MLD) | Notes |
|---|---|---|---|---|
| **Nashik** | **370** (2019 table) | **200.5** (2019) / **809.50** (repo, 15 plants — but only **393.50 operational**; 416 MLD is proposed/under construction) | 393.50 (repo, 11 plants — exactly equals operational capacity; see flag in §5) | Gap vs operational capacity is small on the 2019 generation figure, but the generation figure is 7 years old. |
| **Nagpur** | **562** (2019 table) | **100** (2019) / **403.50** (repo, 12 plants, all running) | **403.50** (repo — exactly equals capacity for all 12 plants; see flag in §5) | Nagpur's sewage goes to the Nag river / Kanhan, not the Godavari main stem — say so on the map. NRCP: 102 MLD STP sanctioned on the Nag river. |
| Nanded | Not published | 142.00 (repo, 4 plants) | 62.00 (repo) | NRCP covers the Godavari at Nanded, Nashik, Trimbakeshwar. |
| Chhatrapati Sambhajinagar | Not published | 221.00 (repo, 5 plants, 3 running) | 80.00 (repo) | Capacity only. |
| Rajahmundry | Not published | 84.85 (repo, 3 plants, 1 running) | 30.00 (repo) | Capacity only. |
| Warangal / Latur / Ramagundam / Parbhani | Not published | 120.00 / 72.00 / 63.00 / 52.50 (repo) | 0 — all non-operational or proposed in the repo | Capacity only, and none of it running. |

Repo Godavari totals: 149 plants, 63 towns, installed 2,648.00 MLD — **but 80 plants are "proposed" and 18 "under construction", so only 1,391.25 MLD is operational**; treated (as reported) 1,053.95. NRCP (Lok Sabha USQ 4406, 19.03.2026): 334 MLD STP capacity created in Maharashtra under NRCP.

---

## 5. What the repo itself already holds (computed 28 Nov 2026)

I downloaded the five plant files from `main` and summed capacity by town. This is the capacity half of the gap layer, ready to use — with the flags below.

| River | Plants | Towns | Installed (MLD) | Operational (MLD) | Treated as reported (MLD) |
|---|---|---|---|---|---|
| Ganga (`data/ganga/stp_accountability.geojson`) | 151 (123 running, 22 non-operational, 6 no status) | 67 | 2,871.76 | 2,310.37 | 1,125.33 (partial — many plants report no flow) |
| Yamuna (`data/yamuna/stps.geojson`) | 115 (113 running, 2 non-operational) | 51 | 5,226.56 | 5,068.64 | 3,979.67 |
| Sabarmati (`data/sabarmati/stps.geojson`) | 24 (23 running, 1 not in operation) | 5 | 1,324.61 | 1,323.61 | 991.00 |
| Cauvery (`data/cauvery/stps.geojson`) | 68 (64 running, 3 under construction, 1 under trial run) | 35 | 1,464.19 | 1,266.19 | 907.87 |
| Godavari (`data/godavari/stps.geojson`) | 149 (44 running, 18 under construction, 7 not in operation, **80 proposed**) | 63 | 2,648.00 | 1,391.25 | 1,053.95 |

Cross-checks that raise confidence: repo Ganga installed 2,871.76 MLD vs CPCB's monitored Ganga set 2,913.5 MLD (161 STPs, Apr–Jul 2025) — close, and the small difference is explained by the monitored set being slightly larger. Repo Agra installed (220.75) matches the 2019 table exactly. Repo Haridwar installed (145) matches PIB's post-HAM total exactly. Repo Ahmedabad installed (1,263) sits between AMC's ~1,200 and the 2019 table's 1,283.

### Data-quality flags — fix before publishing a gap layer

1. **"Treated" equals capacity exactly, for many plants.** Nashik treated 393.50 = operational capacity 393.50; Nagpur 403.50 = 403.50 for all 12 plants; Keshopur 326.88, Nilothi 272.40, Pappankalan 182.00, Mehrauli 22.73, Najafgarh 22.70, Kapashera 23.00 — all exactly equal to capacity. That is almost certainly a placeholder (flow copied from capacity where no measurement exists), not twelve plants running at exactly 100%. **Treat these as "treated flow not measured", not as 100% treatment.** Any gap computed from them understates the real gap.
2. **Treated exceeds installed/operational capacity.** Prayagraj treated 358.03 vs installed 340; Tiruchirappalli treated 61.50 vs 58 operational. CPCB documents over-capacity operation as a real phenomenon (§4.1.4 of the 2024 report), so this may be genuine — but it needs a per-plant check before it is published, because a stale capacity figure produces the same pattern.
3. **Bhagalpur and Munger are missing from the repo's Ganga plant file** (151 plants, 67 towns — neither town appears), although NMCG has sanctioned/built plants there (Bhagalpur 65 MLD HAM; 22.5 MLD completed FY 2025-26). Add the plants before the layer goes live, or the map will show no treatment capacity where some exists.
4. **Godavari "installed" counts proposed plants.** 80 of 149 Godavari plants are status "proposed" and 18 are under construction. The layer must use **operational capacity (1,391.25 MLD)**, not installed (2,648.00), or it will overstate treatment by ~1,257 MLD. The same split should be shown for every river (Ganga has 22 non-operational plants, 561 MLD).
5. **Patna has no treated-flow figure at all** in the repo (8 plants, 0 reporting). The gap for Patna cannot be shown until a flow source is found (CPCB Bihar monitoring / NMCG).
6. **Faridabad looks undercounted** in the repo (75 MLD, 2 plants) vs the 2019 table (140 MLD, 5 plants). Check before publishing.
7. **Delhi and Bengaluru are partial in the repo.** Delhi localities sum to ~3,080 MLD vs DJB's 3,700 (Aug 2026); Bengaluru 9 plants vs ~33 BWSSB plants. Both files predate recent expansions.
8. **Kolkata in the repo is KMC-area only** (5 plants, 174.50 MLD). The metro picture (Howrah, Bally, Baranagar, Kamarhati, Bhatpara, etc.) lives in neighbouring town rows — the map must not present "Kolkata 174.50" as the whole metro.
9. **Treated-flow coverage is patchy everywhere.** Ganga: only 1,125.33 MLD of treated flow is reported across the file, against 2,310.37 MLD operational capacity — most plants simply have no flow figure. A "treated" total built from the repo alone understates treatment; a gap built from it overstates the gap. Label treated figures as "reported flows only".

---

## 6. Coverage gaps — what is missing

- **No recent published town-wise sewage generation for most towns.** Found only: the 2019 table (46 metros, dated), Haridwar/Rishikesh (PIB 2018, dated), Delhi (DPCC 2026, current), Ahmedabad (AMC 2023, conflicts with 2019), Bengaluru (cCauvery 2024, conflicts with 2019). **Not found for: Bhagalpur, Munger, Kolkata (recent, city-wide), Mysuru, and every smaller town on all five rivers.**
- **No town-wise generation in the CPCB 2021 national inventory at all** — state-wise only. Same for the data.gov.in dataset (state-wise only).
- **No single national town-wise dataset exists.** Anyone claiming a complete town-wise gap table is estimating. The honest layer shows "not published" where generation is missing.
- **Generation figures disagree between official sources** for the same town (Ahmedabad 1,599 vs 1,300; Bengaluru 2,182 vs ~1,500; Delhi 3,273–3,637 by year/source; Kolkata 3,461 looks high). The layer must show the source and year next to each figure, and where two official figures conflict, show both or pick one and say why.
- **Treated-flow data is plant-level and patchy** (see §5 flags 1, 5, 9). CPCB's monitored rounds give state-level treated totals, not town-level.
- **Compliance is a second gap the layer should hint at:** even treated sewage often fails faecal-coliform standards (only ~40–44% of monitored Ganga STPs comply). "Treated" ≠ "safe". The layer should carry a compliance note where CPCB data exists, not present treated volume as clean water.
- **Not yet checked:** CPCB Namami Gange 2025-26 report (PROBES/151/2026-27) for fresher Ganga numbers; the primary CPCB 2022-23 "Urban Wastewater Scenario" PDF; AMRUT 2.0 City Water Balance Plans at city level (MoHUA/ULBs); state pollution control board monthly progress reports (e.g. TNPCB, DPCC) for the other rivers' towns; UP/Bihar SPCB data for Patna treated flows.

---

## 7. Concrete plan for a per-town gap layer

### 7.1 What the layer shows

One row per town. Two numbers that matter, in plain language:

- **"Sewage the town makes"** (generated, MLD) — with source + year.
- **"Sewage actually treated"** (treated, MLD) — with source + year.
- **"The gap"** = generated − treated, in MLD and as a % of generated. This is the headline: sewage with nowhere to go.
- Supporting: installed capacity, operational capacity, number of plants (running / not running), and a compliance note where available.

Show **both** gaps where possible: the *capacity gap* (generated − installed) and the *treatment gap* (generated − treated). The treatment gap is the honest one — West Bengal shows why: 719 MLD installed but only 336 MLD treated.

### 7.2 Fields (proposed `data/treatment_gap.json`, one object per town, separate from the plant GeoJSON so it can be updated on its own)

| Field | Meaning | Rule |
|---|---|---|
| `town`, `river`, `state` | Identity | Match the `town` values already used in the plant files, so the layer joins cleanly. Note where a repo "town" is really a plant locality (Delhi) or a metro fragment (Kolkata). |
| `sewage_generated_mld` | Town's sewage generation | Only from a published source. `null` if not published. |
| `generation_source`, `generation_year` | Where the figure came from | e.g. "Lok Sabha USQ 3014, 06.12.2019", "DPCC Monthly Progress Report, Aug 2026". |
| `installed_mld`, `operational_mld` | Capacity from the repo plant files | Sum from `stps.geojson` / `stp_accountability.geojson`; **exclude "proposed" plants from installed** (Godavari fix). Recompute on every plant-file update. |
| `treated_mld` | Sewage actually treated | From repo `utilised_mld` **only where it is a real measurement** — exclude the exact-equals-capacity placeholders (§5 flag 1) and mark them `treated_not_measured`. Fall back to CPCB monitored state totals only as a state-level note, never as a town figure. |
| `gap_mld`, `gap_pct` | generated − treated | Computed **only if** generation and a real treated figure both exist. Otherwise `null`. |
| `gap_capacity_mld` | generated − installed | Same rule. |
| `plants_total`, `plants_operational` | Counts from the repo | — |
| `compliance_note` | e.g. faecal-coliform compliance | From CPCB reports where available; otherwise `null`. |
| `data_status` | `verified` / `partial` / `generation_missing` / `treated_missing` / `check_needed` | Drives the display (see 7.4). |
| `as_of` | Date this row was last checked | — |

### 7.3 Which towns, in which order

- **Phase 1 — Ganga focus towns (7):** Haridwar, Kanpur, Prayagraj, Varanasi, Patna, Bhagalpur, Kolkata. Generation exists (dated) for 6 of 7; Bhagalpur is `generation_missing` and its plants are missing from the repo — fix the plants first (§5 flag 3). This phase is publishable now with honest labels.
- **Phase 2 — other rivers' big towns (11):** Delhi, Agra, Faridabad, Mathura (Yamuna); Ahmedabad, Gandhinagar (Sabarmati); Bengaluru, Mysuru, Tiruchirappalli, Coimbatore (Cauvery); Nashik, Nagpur, Nanded (Godavari). Generation exists for Delhi, Agra, Faridabad, Ahmedabad, Bengaluru, Nashik, Nagpur (all dated except Delhi); the rest are `generation_missing`.
- **Phase 3 — every repo town (221 rows):** 67 Ganga + 51 Yamuna + 5 Sabarmati + 35 Cauvery + 63 Godavari. Capacity from the repo, generation mostly `generation_missing`. This is still useful — it shows the capacity map and, by its blanks, where the government has not published generation figures. That blank is itself the story.

### 7.4 How to handle missing data (display rules)

- **Never compute a gap without generation.** No estimates, no per-capita modelling on the map. (A modelled estimate could be a clearly-labelled research extra later, with its method shown — not in this layer.)
- **Three visual states:** (a) full gap shown — generation + treated both present; (b) capacity only — "sewage generated: not published"; (c) check needed — a flag from §5 (e.g. Prayagraj treated > installed, Nagpur treated = capacity). Grey/neutral for (b) and (c) — never red/green on a guessed number.
- **Every figure shows its year and source on tap/click.** A 2019 generation figure next to a 2026 capacity figure must be visibly mismatched in time, so nobody reads it as a 2026 gap.
- **State rows as context:** show the AU226 state table (§3) alongside the town layer, so a town with missing data still sits inside a verified state picture (e.g. West Bengal: 1,571.5 generated, 336.3 treated).
- **Re-check cadence:** annually, and whenever CPCB publishes a new inventory or a new Parliament reply gives Ganga-front monitoring. The 2025-26 CPCB Namami Gange report is the next check.

### 7.5 Verification steps before publishing (in order)

1. Fix §5 flags 1–4 in the plant files or in the gap file: mark exact-equals-capacity treated flows as not measured; check Prayagraj/Trichy over-capacity at plant level; add Bhagalpur (+ Munger) plants to the Ganga file; split Godavari proposed plants out of installed.
2. Find a treated-flow source for Patna (CPCB Bihar monitoring / NMCG) or publish Patna as `treated_missing`.
3. Check Faridabad's plant list against the 2019 table (140 MLD, 5 plants vs repo 75 MLD, 2 plants).
4. Read CPCB's 2025-26 Namami Gange report (PROBES/151/2026-27) and replace the 2024 monitoring round with the 2025 round where it exists.
5. Locate the primary CPCB 2022-23 "Urban Wastewater Scenario in India" PDF and record whether its 61,754 / 22,963 MLD figures supersede the 2021 inventory for the national header.
6. Decide, with John, the display wording for dated generation figures (e.g. "2019 figure — latest published") and for the two conflicting Ahmedabad/Bengaluru generation figures (show both, or pick one with a reason).

---

## 8. Sources (full list)

1. CPCB, *National Inventory of Sewage Treatment Plants*, March 2021 (assessment year 2020). PDF. https://cpcb.nic.in/openpdffile.php?id=UmVwb3J0RmlsZXMvMTIyOF8xNjE1MTk2MzIyX21lZGlhcGhvdG85NTY0LnBkZg==
2. Rajya Sabha Unstarred Question 226, Ministry of Housing and Urban Affairs, answered 02.02.2026 (Ganga-front STP monitoring Apr–Jul 2025; AMRUT 2.0 City Water Balance Plans 2021). PDF. https://sansad.in/getFile/annex/270/AU226_fJrZbC.pdf?source=pqars
3. Rajya Sabha Unstarred Question 2465, answered 10.08.2026 (NMCG and NRCP totals; polluted river stretches Oct 2025). PDF. https://sansad.in/getFile/annex/271/AU2465_n0ThhR.pdf?source=pqars
4. Lok Sabha Unstarred Question 3014, answered 06.12.2019 (46 metropolitan cities: generation + installed capacity; source: CPCB *Status of Water Supply, Wastewater Generation and Treatment in Class-I Cities & Class-II Towns of India*). PDF. https://eparlib.sansad.in/bitstream/123456789/959034/1/AU3014.pdf
5. Lok Sabha Unstarred Question 1737, answered 28.11.2019 (NMCG 2016 baseline: 97 Ganga towns, 2,953 MLD). PDF. https://eparlib.sansad.in/bitstream/123456789/957460/1/AU1737.pdf
6. CPCB, *Report on Annual Activities under Namami Gange Programme 2024*, PROBES/150/2025-26 (§4, STPs: designed vs utilised, compliance). PDF. https://cpcb.gov.in/openpdffile.php?id=UHVibGljYXRpb25GaWxlLzEwMDNfMTc2Nzc2NzA4NF9tZWRpYXBob3RvNTk4My5wZGY=
7. CPCB, *Status of STPs in Uttar Pradesh*, as of 30 June 2022. PDF. https://cpcb.gov.in/ngrba/reports/Report_stp_UP.pdf
8. cCauvery / cGanga / NRCD, *Nirmal Dhara — Management Plan for Domestic Wastewater within Delineated Administrative and Natural Boundaries: Cauvery River Basin*, 2024. PDF. https://ccauvery.org/wp-content/uploads/2026/06/Management-Plan-for-Domestic-wastewater_20260622.pdf
9. data.gov.in, *State/UT-wise Details of Sewage Generation in Urban Areas and Treatment Capacity Available* (reply to Unstarred Question, 04-12-2023). Dataset. https://www.data.gov.in/keywords/areas
10. Press Information Bureau, *Wastewater management* (19 Dec 2022) and *31 Sewage Management Projects in Uttarakhand* (2018; Haridwar 114 MLD, Rishikesh 15 MLD). https://www.pib.gov.in/PressReleasePage.aspx?PRID=1884892 — https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=176841
11. DPCC Monthly Progress Report, Aug 2026 (Delhi: 3,637 generated / 3,700 installed / 3,374.59 treated), via civique.io; Parliament reply July 2025 (Delhi: 3,596 / 3,474 / 641 untreated); CAG performance audit 2017-18 to 2021-22; DJB 179th meeting, July 2026 (749 → 814 MGD); Supreme Court Yamuna Action Plan, 2026.
12. Central Monitoring Committee minutes, NMCG, 10.01.2023 (Ahmedabad: 1,300 MLD generation, ~1,200 MLD across 14 STPs).
13. Lok Sabha Unstarred Question 4406, answered 19.03.2026 (NRCP: Godavari at Nanded/Nashik/Trimbakeshwar; Nag river Nagpur 102 MLD; 334 MLD created in Maharashtra).
14. Repo data (read 28 Nov 2026, `main`): `data/ganga/stp_accountability.geojson` (151 plants), `data/yamuna/stps.geojson` (115), `data/sabarmati/stps.geojson` (24), `data/cauvery/stps.geojson` (68), `data/godavari/stps.geojson` (149). Per-town sums computed by the researcher from these files; method: sum `capacity_mld` by `town`, split by `operational_status`, sum `utilised_mld` where present.

**Deliberately not used:** waterintel.in 2024 table and Swarajya 2018 town figures — secondary/unsourced, not government or academic. The "36,048 MLD installed capacity (Dec 2024)" press claim — could not be verified against a primary reply.

---
*Research note ends. Signed: s.advitya, 28 Nov 2026. Next step for the parent: review, then log in the backlog and (if John approves) open the repo work — plant-file fixes in §5/§7.5 first, then the `data/treatment_gap.json` build.*
