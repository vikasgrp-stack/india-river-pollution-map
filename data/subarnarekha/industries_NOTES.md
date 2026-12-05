# Subarnarekha — industries: notes

Built 28 Nov 2026. Files: `industries.csv` + `industries.geojson`
(13 rows), build script `work/build_industries_subarnarekha.py`,
source record `raw/SOURCES_industries.md`.

## Headline numbers

- **13 industry rows**, 6 carrying an `effluent_mld` figure, 7 blank
  (no published volume: Tata Motors, Tinplate, UCIL, HCL, Tata Growth
  Shop (ZED), Usha Martin, HEC).
- **No basin total.** None is published, and the rows overlap and mix
  bases: the two regional discharge figures (92.743 / 5.5 MLD) overlap
  the plant rows; the 40 MLD generation figure overlaps them all; the
  Tupudana 3.5 MLD is a capacity; the Tata Steel 11.3 MLD is a derived
  discharge. Do not sum `effluent_mld`.
- **Bases used (never blended):** DERIVED actual discharge (Tata Steel
  Main Works, 11.3 MLD — load ÷ concentration from Tata Steel's own
  Form V); REPORTED discharge (Adityapur CETP 0.045 MLD; Jamshedpur
  Region 92.743 MLD; Ranchi Region 5.5 MLD); REPORTED generation
  (Jamshedpur city ~40 MLD, trade press); TREATMENT CAPACITY (Tupudana
  CETP 3.5 MLD). Each row's `effluent_source` states its basis.

## The five dischargers (JSPCB, 2023)

JSPCB's Regional Office–cum–Laboratory, Jamshedpur, told the NGT
committee (action taken report 28 Feb 2023, recorded in the OA
144/2023/EZ order of 11 Oct 2023) that exactly **five industries
discharge treated effluent to the Subarnarekha**, and that no untreated
industrial effluent is discharged to the river:

| # | Unit | Status in 2023 | Volume published? |
|---|---|---|---|
| a | Tata Steel Ltd, Main Plant, Jamshedpur | operating; OCEMS installed | derived 11.3 MLD (Form V FY25) |
| b | Tata Motors Ltd, Telco, Jamshedpur | operating; OCEMS installed | none |
| c | Tin Plate Co. of India Ltd, Jamshedpur | operating; ETPs installed | none |
| d | UCIL, Jadugora | operating; ETP installed | none |
| e | Hindustan Copper Ltd, Moubhandar | **plant closed** | none (no current discharge) |

OCEMS (online continuous effluent monitoring) is installed only at Tata
Steel and Tata Motors. JSPCB notes it is mandatory only for the 17
categories of highly polluting industries, and TCIL and UCIL do not fall
under them — which is why their discharges are monitored by monthly
sampling rather than continuously. That is the whole of what the board
publishes about these five outfalls: no per-outfall volumes, no outfall
coordinates, no discharge quality series.

## Tata Steel Main Works — the derived discharge (read this first)

No metered discharge volume for the Jamshedpur works is published
anywhere found. The 11.3 MLD in this file is **derived, not reported**,
from Tata Steel's own Environment Statement (Form V) for FY 2024-25,
submitted to JSPCB on 25 Sep 2025:

- Part-C reports, for water, pollutant loads (tons/day) and discharge
  concentrations (mg/L): TSS 0.84 | 64; COD 0.82 | 74; BOD 0.16 | 14;
  oil & grease 0.03 | 2.64.
- Volume = load ÷ concentration: TSS 840 kg/day ÷ 0.064 kg/m³ =
  13,125 m³/day; COD 820 ÷ 0.074 = 11,081; BOD 160 ÷ 0.014 = 11,429;
  O&G 30 ÷ 0.00264 = 11,364 m³/day.
- Three parameters agree at 11.08–11.43 MLD (mean 11.29 → **11.3
  MLD**); TSS implies 13.13 MLD and is the top of the range. The spread
  is consistent with two-significant-figure rounding in the Form V.
- The same derivation on FY 2023-24 (TSS 0.94 | 65; COD 1.42 | 86;
  BOD 0.17 | 10; O&G 0.04 | 3.0) gives 13.3–17.0 MLD — discharge is
  falling, which matches Tata Steel's reported fall in specific
  effluent discharge and its CETP upgrade (4 → 9 MGD, Form V Part-H).
- The figure is the works TOTAL discharge to both rivers: the EC
  allows discharge to the Subarnarekha and the Kharkai, and the Form V
  does not split them. Do not attribute all 11.3 MLD to the
  Subarnarekha alone.

Consented caps (history — NOT entered as figures, per the Damodar
precedent on the Durgapur 8.304 MLD cap):

- 2005 EC (4.0 → 5.0 MTPA): 31,300 m³/day of treated effluent to the
  Subarnarekha, 1,364 m³/day to the Kharkai; Jugsalai and Ram Mandir
  nallas to be zero discharge; Susangharia nalla water to be recycled
  at 800 m³/hr.
- 2007 EC (5.0 → 6.8 MTPA): treated effluent discharge "shall not
  exceed 37,000 m³/day"; total water requirement from the Subarnarekha
  capped at 391,800 m³/day.
- Later ECs expanded the works to 9.7 MTPA (11 May 2010) and 11 MTPA
  (1 Mar 2016); the Form V confirms 11 MTPA crude-steel capacity. The
  current consented discharge cap was not found in any source read.
- Cross-check: the Integrated Report 2020-21 gives a Jamshedpur
  effluent discharge intensity of 0.82 m³/tcs, against ~0.41 m³/tcs
  implied by the FY 2024-25 derivation — a fall, not a contradiction.

The works' central ETP (Tata Steel calls it a CETP) is being upgraded
from 4 MGD to 9 MGD — a capacity inside the works, not a river flow,
and not rowed separately. The Tubes Division's Form V (FY 2025-26)
states zero effluent discharge for that division; it sits inside the
main works and is not rowed separately either.

## The aggregates — and their conflict (do not add them)

| Figure | What it is | Source |
|---|---|---|
| 92.743 MLD | REPORTED industrial discharge, Jamshedpur Region, 149 industries | JSPCB via NMCG MPR Jun–Aug 2023 |
| 5.5 MLD | REPORTED industrial discharge, Ranchi Region, 41 industries | JSPCB via NMCG MPR Jan–May 2023 |
| ~40 MLD | REPORTED industrial wastewater GENERATION, Jamshedpur city | Smart Utilities, Oct 2018 (JUSCO ZLD programme) |
| 11.3 MLD | DERIVED actual discharge, Tata Steel Main Works | Tata Steel Form V FY 2024-25 |
| 0.045 MLD | REPORTED treated-water discharge, Adityapur CETP, FY 2022-23 | JSPCB via NGT OA 144/2023 |
| 3.5 MLD | CETP CAPACITY, Tupudana, Ranchi | JSPCB via NMCG MPR May 2025 |

- **92.743 vs 40 — a real conflict, flagged not resolved.** The
  Jamshedpur region's reported *discharge* (92.743 MLD) is more than
  double the city's reported industrial wastewater *generation*
  (~40 MLD). Both cannot describe the same flow. The 92.743 figure is
  repeated verbatim in three MPRs (Feb–Mar 2022, Jan–May 2023,
  Jun–Aug 2023) with the industry count moving 141 → 149 while the
  discharge stays identical — it looks carried forward, not
  re-measured. The 40 MLD is a 2018 trade-press figure. The 92.743
  may sweep in flows the 40 MLD excludes (cooling water, township
  sewage, mine water) or the 40 MLD may cover only part of the city's
  industry; no source read says which. Both are reproduced exactly as
  attributed.
- **The regional figures overlap the plant rows.** Jamshedpur Region
  (92.743) contains Tata Steel, Tata Motors, Tinplate, the Adityapur
  CETP and the Tata Growth Shop; Ranchi Region (5.5) contains Usha
  Martin, HEC and the Tupudana CETP. Never add a regional figure to
  its member plants.
- **State-wide generation is not a basin figure.** The Jharkhand MPRs
  report state-wide industrial effluent generation of 128.087 MLD
  (Feb–Mar 2022), 122.587 MLD (2023), 248.78 MLD (May 2025) and
  299.558 MLD (Jul–Aug 2026), with 379 water-polluting industries in
  the state in 2026 — but that is the whole state, not the basin, and
  the figure nearly triples across MPRs without explanation. It is
  recorded here as context and is not rowed.

## The CETPs — capacity is not discharge

- **Adityapur Auto Cluster CETP** is the one CETP in this file with a
  measured flow: FY 2022-23 receipt 18,645 KL, treated 18,472 KL,
  discharged to inland surface 16,535 KL, reused 1,935 KL — a daily
  average discharge of 45.3 KL/day (0.045 MLD) against a capacity of
  1,200.7 KLD. It runs at ~4% of capacity. Its receiving water is not
  named in the source; Adityapur stands on the Kharkai, a Subarnarekha
  tributary, and the row says so rather than asserting it.
- **Tupudana Industrial Cluster CETP, Ranchi** (3.5 MLD) was "Under
  Trial Run" in May 2025. The Jul–Aug 2026 MPR lists it as
  operational — and also names a second 3.5 MLD CETP (ZLD, Mauza
  Pugru, Ranchi). The two MPRs cannot be reconciled from the copies
  read: it is unclear whether Ranchi has one 3.5 MLD CETP or two, and
  the row carries the May 2025 status with the discrepancy flagged
  here, not smoothed over.
- **Silk Park Irba CETP is not rowed.** The May 2025 MPR gives 0.5
  KLD (existing, compliant); the Jul–Aug 2026 MPR gives 0.02 MLD for
  what appears to be the same unit. A 25× discrepancy with no
  explanation is not a figure to publish.
- The action plan (2019) counts **36 ETPs at Ranchi and 67 at
  Jamshedpur**, plus 37 STPs installed at Ranchi and Jamshedpur by
  industries and government; the annexure listing them is missing from
  the readkong mirror copy. No per-unit ETP table for the basin exists
  in any source found.

## Uranium decision (Jaduguda) — the hard rule, applied

**Decision: INCLUDED, with no effluent figure, sourced only to
UCIL/CPCB/AERB-class primary material and to JSPCB's own NGT filing.
No press or activist claim about Jaduguda is used anywhere in this
file.**

What was done:

- Searched UCIL, CPCB and AERB material for a Jaduguda discharge
  volume. None publishes one. The UCIL/BARC-authored paper
  "Assessment of environmental impact of mining and processing of
  uranium ore at Jaduguda, India" (INIS, 2002) describes the ETP,
  tailings-pond containment and mine-water reuse (>3,700 m³/day
  reused in the mill) but gives no river discharge volume. The second
  UCIL paper (INIS, 2003) is metadata-only from this VM. AERB annual
  reports record only that UCIL's solid, liquid and gaseous wastes
  were within authorised limits — no volumes.
- The discharge fact itself ("UCIL, Jadugora … their treated effluent
  is discharged in Subarnarekha", ETP installed) comes from JSPCB's
  Regional Office filing in NGT OA 144/2023 — an official board
  record, the same class of primary regulatory material as CPCB. It
  is cited as such in the row, with the UCIL/BARC paper named in the
  row's notes and here.
- Deliberately NOT used: the 2006 tailings-pipeline burst (reported
  in a leaked diplomatic cable and press), health-effect claims from
  activist and press sources (including 2025–26 social-media and
  press reporting on Jaduguda), and any radiation or health figure
  not from UCIL/CPCB/AERB. The row therefore says nothing about
  health effects, radiation levels, or incidents — only that treated
  effluent is discharged, an ETP exists, and no volume is published.
- The Jaduguda and Bhatin mines were shut for want of clearances and
  AERB granted permission to resume ore production (AERB annual
  report, 2019) — noted here for status, not rowed as a discharge.

## Hindustan Copper, Moubhandar — closed, but rowed

The smelter has been closed since 2019, so the row is a historical
marker, not a current load — the same treatment Periyar gives HIL.
It is rowed because JSPCB lists it among the five, because its
closure is the reason the Ghatshila reach has no copper-smelter load
today, and because a reopening was reported in October 2025 (Anadolu
via Newsflare) with local opposition. If the smelter restarts, its
consented discharge will need a fresh pull — none is published now.

## Dated incidents (events, not data rows)

- **1 Apr 2026, Babudih / Lal Bhatta, Jamshedpur:** mass fish kill —
  Dainik Bhaskar reported >4 quintals of dead fish on 1 Apr and >6
  quintals on 4 Apr; JD(U) MLA Saryu Roy inspected Babudih and Lal
  Bhata ghats on 2 Apr, found the banks still lined with dead fish
  and the water black, and attributed the kill to residential and
  industrial effluents while demanding an investigation and disclosure
  of pollutant-discharge data. Prabhat Khabar (11 Apr 2026) reported
  a JSPCB investigation finding the Subarnarekha and Kharkai highly
  polluted and not fit for bathing. The NGT took up the matter in
  Pratik Sharma vs State of Jharkhand (OA, 2026) and ordered a
  three-member joint committee to report. **No cause has been
  published and no industry is named as responsible in any source
  read — the kill is recorded here as context only and is NOT
  attributed to any row in this file.**
- **7 Feb 2023 (Avenue Mail):** "Jamshedpur: Industrial Wastes
  adding to pollution level in River Subarnarekha" — the news report
  behind NGT OA 124/2023. A JSPCB survey by its Adityapur regional
  office found pH 8.5–9.6 at Mango and Moubhandar and lead 0.61–2.85
  mg/l at Moubhandar and Galudih against a 0.05 mg/l limit. The NGT
  order records JSPCB's later position that pH and DO were within
  Class-B standards and lead below detection limit at the sites it
  re-tested — the two positions are both recorded in the order and
  are not reconciled here.
- **2011:** a public interest petition led the High Court to ask for a
  plan to remove slag dumped at the Subarnarekha–Kharkai confluence
  (reported in the 2023 search coverage; the petition itself was not
  read).

## Heavy metals — what the science says (no volumes)

- **CSIR-NML (Kumari, Singh & Goswami, 2016):** monthly sampling
  Jan–Dec 2015 at Domohani, Mango Bridge and Baridih (Jamshedpur
  stretch); Cu, Pb, Ni, Zn, Cr, Co, Sr, Cd, Fe by ICP-MS. Metal
  concentrations showed significant seasonality; deterioration near
  industrial and mining establishments was attributed to anthropogenic
  input from the area's industrial and mining activities.
- **Banerjee et al. (2016, Environ. Earth Sci. 75:265):** Pb, Ni and
  Cd in water above Indian drinking-water standards at Jamshedpur
  sites; sediment contamination factors >6 for Cd and Pb
  pre-monsoon; PCA indicated anthropogenic origin with Zn, Pb, Ni and
  Cr loading significantly.
- **BRGM (Lemière et al., 2011):** a basin monitoring programme around
  the mining district found most pollution transfer in water-borne
  solid form, recorded as far as the estuary 200 km downstream, with
  the main issue identified as unabated pyrometallurgy air emissions;
  no major health issue identified in water or soil in that study.
- None of these studies publishes an effluent volume for any unit,
  so none of them produces a row — they are the evidence base for the
  metals pathway, not for loads.

## CPCB context

- Subarnarekha is a **Priority IV** polluted stretch (CPCB 2022):
  Hatia Dam to Jamshedpur, maximum BOD **10.0 mg/l**. Monitoring
  stations include Ranchi (Tatisilwai) BOD 5.8, Jamshedpur BOD 4.8,
  downstream Jamshedpur (Tata Nagar) BOD 10.0, Namkum Road Bridge 6.8
  and Muri Road Bridge 3.4 mg/l.
- The Subarnarekha's Jamshedpur reach is the basin's industrial
  core: Tata Steel and Tata Motors are the only two units in the basin
  with OCEMS, and the only two whose discharge JSPCB describes as
  continuously monitored.

## Coordinates

- No plant-gate coordinates are published for any of the 13 rows.
  Points are Nominatim locality/town points, each flagged in
  `coord_status`; full responses in `raw/industries_geocode_raw*.json`.
- Traps: "Moubhandar" has no Nominatim hit — the spelling
  "Maubhandar" does (22.6001521, 86.4472076). "Pugru" and "Irba"
  (Ranchi CETP localities) have no hits, so the Tupudana CETP row
  uses the Ranchi city point. "Tata Steel Works, Jamshedpur" has no
  hit — the hit used is "Tata Steel, Jamshedpur" (industrial).
  Ghatshila's bare Nominatim hit is the administrative area
  (22.6650418, 86.5070340); the town point (22.5853113, 86.4768222)
  was not used — the HCL row uses Maubhandar village instead.

## What is genuinely unpublished

- **The volume any unit except Tata Steel actually discharges.**
  Tata Motors, Tinplate and UCIL have no published discharge volume
  at all; HCL has none because it is closed. The Tata Steel figure is
  derived, not metered.
- **The current consented discharge cap for the Jamshedpur works**
  (11 MTPA EC, 2016). The 31.3 MLD (2005) and 37.0 MLD (2007) caps
  are historical; the 9.7 and 11 MTPA EC compliance reports were not
  read in this session.
- **Any per-unit effluent table for the basin's small industries.**
  The action plan's annexure (36 ETPs Ranchi, 67 ETPs Jamshedpur) is
  missing from the only copy found; the MPRs give only regional
  totals (149 units Jamshedpur, 41 Ranchi).
- **The Adityapur CETP's receiving water** (reported only as "inland
  surface") and the Tupudana CETP's receiving water.
- **Any UCIL discharge volume** in UCIL/CPCB/AERB material (see the
  uranium decision above).
- **Ranchi's CETP count** — one or two 3.5 MLD CETPs, and the Silk
  Park Irba figure (0.5 KLD vs 0.02 MLD) — unresolved between MPRs.
- **Odisha and West Bengal reaches:** no industrial unit on the
  Subarnarekha downstream of Ghatshila (Jaleswar, Balasore) is rowed.
  An NGT order (10 Aug 2023) records a plastic factory and coal
  depot encroaching on the riverbed at Sekhsarai, Jaleswar, allegedly
  discharging effluent — but no unit is named with a volume, so no
  row is built from it. A future worker should check the Jaleswar
  committee report.

## Sources (all named; URLs in `industries.csv`)

1. NGT (EZ), OA 144/2023/EZ, order 11 Oct 2023 — JSPCB's five-industry
   list; OCEMS status; Adityapur CETP monthly table FY 2022-23; NWMP
   stations U/s and D/s HCL Ghatsila. Saved:
   `raw/industries_ngt_oa144_2023_order.pdf` (+ `.txt`).
2. Tata Steel Ltd, Environment Statement (Form V) FY 2024-25,
   Jamshedpur (TSJ/EMD/C-23/049/25, 25 Sep 2025) — Part-B water use,
   Part-C pollutant loads and concentrations (the 11.3 MLD derivation),
   Part-H CETP upgrade 4 → 9 MGD. Extract saved:
   `raw/industries_tatasteel_formv_fy25_extract.txt`.
3. Tata Steel Ltd, EC compliance, 4.0 → 5.0 MTPA (Oct 2017–Mar 2018)
   — 31,300 m³/day to the Subarnarekha, 1,364 m³/day to the Kharkai.
4. Tata Steel Ltd, EC compliance, 5.0 → 6.8 MTPA (Apr 2015–Mar 2016)
   — discharge cap 37,000 m³/day; water cap 391,800 m³/day.
5. Tata Steel Ltd, Environment Statement (Form V) FY 2025-26, Tata
   Growth Shop, Adityapur Complex (TSJ/EMD/C-23/143/26, 28 Sep 2026)
   — Zero Effluent Discharge unit; domestic water 980 m³/day.
6. Tata Steel Ltd, Tinplate Division, half-yearly EC compliance
   Apr–Sep 2025 — treated-effluent quality only, no volume.
7. Jharkhand MPRs (NGT OA 673/2018), filed with NMCG — Jun–Aug 2023
   (Jamshedpur 149 / 92.743 MLD); Jan–May 2023 (Ranchi 41 / 5,500
   KLD; Adityapur CETP 1,200 KLD); May 2025 (Tupudana CETP 3.5 MLD,
   under trial run; Adityapur 1,200 KLD; Silk Park Irba 0.5 KLD);
   Jul–Aug 2026 (state generation 299.558 MLD; Adityapur 1,200.7 KLD,
   125 units). Saved: `raw/industries_jharkhand_mpr_*.pdf` (+ `.txt`).
8. JSPCB, Action Plan for Rejuvenation of Subarnarekha River in
   Jharkhand (OA 673/2018) — §5.3.1 (Usha Martin, HEC, Waxpol, Sehra;
   Tupudana; 36 ETPs Ranchi, 67 ETPs Jamshedpur). Readkong mirror,
   crawled 6 Nov 2026; ends at p. 42, annexure missing. Saved:
   `raw/industries_jspcb_subarnarekha_action_plan_readkong.html`.
9. NGT, Pratik Sharma vs State of Jharkhand, IA filed 15 May 2026 —
   1 Apr 2026 Babudih fish kill (>4 quintals, then >6 quintals);
   Prabhat Khabar 11 Apr 2026 (JSPCB: river not fit for bathing).
   Saved: `raw/industries_ngt_pratik_sharma_ia_2026.pdf` (+ `.txt`).
10. CPCB, Polluted River Stretches 2022 — Subarnarekha Priority IV,
    Hatia Dam to Jamshedpur, max BOD 10.0 mg/l. Saved:
    `raw/industries_cpcb_prs_2022.pdf` (+ `.txt`).
11. Kumari, Singh & Goswami (CSIR-NML), J. Metallurgy and Materials
    Science 58(3), 2016, pp. 159–166 — heavy metals, Jamshedpur
    stretch, Jan–Dec 2015. Saved:
    `raw/industries_csir_nml_heavy_metals_2016.pdf`.
12. Banerjee et al., Environ. Earth Sci. 75:265 (2016) — heavy metals
    in water and sediments, Jamshedpur stretch (read via abstract).
13. Lemière et al., BRGM, IAGS 2011 — basin impact assessment and
    monitoring programme (read via abstract).
14. Smart Utilities, "Zero Waste Discharge: JUSCO deploys ZLD
    technology to make Jamshedpur effluent free", 14 Oct 2018 —
    ~40 MLD industrial wastewater generation, Jamshedpur.
15. UCIL/BARC, "Assessment of environmental impact of mining and
    processing of uranium ore at Jaduguda, India" (INIS, 2002) —
    ETP, tailings pond, mine-water reuse >3,700 m³/day. INIS record:
    https://inis.iaea.org/records/htm32-qqv04
16. AERB Annual Report 2019, ch. 4 — UCIL wastes within authorised
    limits; permission to resume ore production at Jaduguda and Bhatin.
17. Devdiscourse, "Fish Death Scandal in Swarnarekha River Sparks
    Inquiry Demand", 2 Apr 2026 — Saryu Roy inspection, black water.
18. Newsflare/Anadolu, "Debate erupts over plan to reopen Jharkhand
    Copper Smelting Plant", Oct 2025 — HCL Moubhandar reopening plan.

## Gaps / what still needs doing

- **Measured discharges:** no metered per-outfall discharge is
  published for any unit. The single most valuable next pull is the
  current JSPCB consents (ocmms.nic.in) for Tata Steel Main Works,
  Tata Motors, Tinplate and UCIL — each CTO states a discharge
  quantity. The 11 MTPA EC compliance report would give the current
  consented cap for the works.
- **The 92.743 MLD figure:** confirm what it counts (discharge to
  river vs all industrial water) against a JSPCB source newer than
  Aug 2023; it has not moved in three MPRs.
- **Ranchi CETPs:** settle one vs two 3.5 MLD CETPs and the Silk Park
  Irba figure from the Jul–Aug 2026 MPR's source table, not its
  garbled text extraction.
- **Action-plan annexure:** find the original JSPCB Subarnarekha
  action-plan PDF (the readkong mirror ends at p. 42) for the 36 + 67
  ETP list — the per-unit table for the basin's small industries, if
  it names volumes.
- **UCIL volume:** none exists in UCIL/CPCB/AERB material found; a
  JSPCB consent for UCIL Jaduguda (ocmms.nic.in) is the only route to
  a consented figure.
- **HCL reopening:** if the Moubhandar smelter restarts, pull its new
  CTO/EC before rowing any discharge.
- **Downstream reaches:** check the Jaleswar (Odisha) committee
  report from NGT OA on the Sekhsarai plastic factory/coal depot,
  and any West Bengal-side industry near the estuary.
- **Tata Power Jojobera:** its 2013 wastewater recovery plant
  (50 m³/hr lamella clarifier) is a capacity, not a discharge, and
  its receiving water is not established — recorded here, not rowed.
