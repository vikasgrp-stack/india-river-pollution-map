# Narmada — industries: notes

Built 28 Nov 2026. Files: `industries.csv` + `industries.geojson`
(21 rows), build script `work/build_industries_narmada.py`.

## Headline numbers

- **21 industry rows**, 19 carrying an `effluent_mld` figure (18 non-zero
  + Dindori, a published zero), 2 blank (Security Paper Mill Hoshangabad;
  Jabalpur–Richhai).
- **No basin total.** None is published, and the rows overlap: the district
  aggregates include the named plants, and the FETP/CETP capacities are
  treatment capacities for flows already counted inside the cluster
  generation figures. Do not sum `effluent_mld`.
- **Bases used (never blended):** industrial wastewater GENERATION
  (district/cluster totals, 13 rows); CONSENTED CAPACITY (2 FETPs, 2
  CETPs); treated-effluent DISCHARGE to drains/rivers (1 row, 41.962
  MLD); published zero (Dindori). Each row's `effluent_source` states
  its basis.

## The one structural fact

The Ankleshwar / Panoli / Jhagadia chemical belt does **not** discharge
its treated effluent to the Narmada. It is conveyed by the Narmada Clean
Tech (NCT) pipeline to the Arabian Sea — deep-sea outfall via the
Kantiyajal booster pumping station (53 km pipeline: 43.6 km onshore +
9.37 km offshore, per CPCB 2010–11; the Jhagadia leg is 61 km onshore to
the same booster station). The river-relevant pathways are:

1. **~42 MLD of in-house treated effluent discharged to drains or
   rivers** in the Bharuch–Ankleshwar area (cNarmada 2025 §2.3.3) —
   the only river-pathway figure published for the belt. The receiving
   drains are not named anywhere found.
2. **GNFC treated effluent to the river Bhukhi** (a Narmada tributary
   near Bharuch) — 21.1 MLD generation (2015 vintage).
3. **Leakage / storm-drain flows into khadis.** GPCB's own inspection
   of 29 Oct 2025 found wastewater flowing in GIDC storm water drains
   and khadis, and the s.33A direction of 10 Jan 2025 ("prevent any
   type of discharge of contaminated wastewater into SWD") was NOT
   complied. The FETP pipeline has a documented history of breaks
   discharging into Amla Khadi, which joins the Narmada (Paryavaran
   Suraksha Samiti complaint, 2017; Land Conflict Watch). None of
   (1)–(3) is measured per outfall anywhere found.

## Reconciling the Ankleshwar numbers (do not add them)

| Figure | What it is | Source |
|---|---|---|
| 40 MLD | FETP Ankleshwar, consented capacity | GPCB CC&A AWH-160318, 19 Sep 2026 |
| 35 MLD | FETP Jhagadia, consented capacity | Same CC&A |
| 75 MLD | Combined conveyance, both FETPs to Kantiyajal BPS | Same CC&A (40 + 35) |
| 105 MLD | Enhanced conveyance, work in progress | NGT EA 01/2024, GPCB affidavit 29 Jan 2025 |
| 60 MLD | FETP Ankleshwar, design capacity at that vintage | CPCB CETP assessment, c.2014 |
| 104.414 MLD | Ankleshwar area industrial wastewater GENERATION | cNarmada 2025 §2.3.3 (GPCB DEP) |
| 126.787 MLD | Bharuch area industrial wastewater GENERATION | cNarmada 2025 §2.3.3 (GPCB DEP) |
| 231.201 MLD | Bharuch–Ankleshwar generation total (104.414 + 126.787) | cNarmada 2025 §2.3.3 |
| 41.962 MLD | In-house treated effluent DISCHARGED to drains/rivers | cNarmada 2025 §2.3.3 |
| 3.5 MLD | Enviro Technology Ltd CETP, Ankleshwar, capacity | CPCB CETP assessment, c.2014 |
| 1.02 MLD | PETL CETP, Panoli, existing consented capacity | PETL Revised Form-I, Sep 2018 |
| 0.4445 MLD | BEIL TSDF, Ankleshwar, wastewater generation | GPCB inspection 12 Jun 2023 |
| 21.1 MLD | GNFC, Bharuch, effluent generation (2015) | MoEF expansion reporting, May 2015 |

Conflicts recorded, not silently resolved:
- CPCB c.2014 lists the PETL CETP as "3.724 / 1.000" MLD; the
  operator's own 2018 Form-I says 1.02 MLD existing. The Form-I figure
  is used.
- CPCB c.2014 lists the ETL CETP as "3.500 / 1.800" MLD under one
  heading; the second figure is unexplained and is not used.
- cNarmada gives Rajpipla as 2.456 MLD in the figure caption and
  2.546 MLD in the body text. The 2.456 figure is used; the 0.09 MLD
  discrepancy is inside the report itself.
- cNarmada compiles Hoshangabad (Narmadapuram) district as 25 MLD
  industrial generation; the MPPCB DEP extracted directly says 8.506
  MLD. The DEP figure is used; the 25 MLD is an older-vintage conflict.
- Jabalpur sewage: ~174 MLD generation / 75.14 MLD treated (MPPCB/HC
  PIL, Nov 2025) vs 230 MLD (MPPCB DEP via cNarmada 2025). Both are
  sewage, not industrial effluent, and are not in this file.

## The Narsinghpur 1,006 MLD outlier — flag

cNarmada §2.3.1 (source: MPPCB DEP) gives Narsinghpur district
industrial wastewater generation as **1,006 MLD** — ~20× the
next-largest MP district in the same compilation (Betul 51.99,
Chhindwara 46.33, Khandwa 39.96) and ~40× the Hoshangabad DEP figure
(8.506). The report presents it without comment. Narsinghpur district
has no industrial base on that scale; its notable plant is the NTPC
Gadarwara super thermal power station (3,200 MW), whose cooling-water
use is plausibly what the DEP counted as industrial wastewater
generation — or the DEP figure is a data error. No per-plant figure
corroborates it and no discharge route to the Narmada is stated. The
figure is reproduced exactly as published so the gap is visible. **Do
not use it as a river load, do not add it to any basin total, and
verify against the Narsinghpur DEP before citing it.**

## What the sources actually publish — and what they don't

- **No per-plant measured discharge to the Narmada is published
  anywhere found.** Every volume in this file is generation, consented
  capacity, or a district aggregate — never a measured river discharge.
- **Security Paper Mill, Hoshangabad:** NGT OA 71/2023 (1 Sep 2025)
  directed the mill not to discharge untreated effluent into the
  Narmada. No effluent volume, consent figure or discharge measurement
  is published anywhere found — `effluent_mld` blank. The mill's load
  sits inside the Hoshangabad district aggregate (8.506 MLD).
- **Jabalpur–Richhai:** MPPCB's "Comprehensive environmental
  monitoring of Richhai Industrial areas of Jabalpur 2021–2023"
  exists, but no aggregate effluent volume was extracted in this
  session — `effluent_mld` blank. Jabalpur district has 486 red, 114
  orange, 182 green industries (cNarmada §2.1.1); no district
  industrial generation figure is published in cNarmada §2.3.1.
- **District aggregates are administrative totals, not basin-clipped.**
  Betul straddles the Narmada–Tapti divide; Chhindwara drains largely
  to the Pench/Wainganga (Godavari basin); Dahej (inside the Bharuch
  area figure) is on the Gulf of Khambhat. They are included because
  cNarmada classifies those districts in the Narmada basin, and each
  row's notes say so.
- **Omitted as negligible / out of scope:** Chhota Udepur 0.108 MLD
  (cNarmada §2.3.3, "none is released into the river"); Sagar 15.3,
  Sehore 22, Shajapur 22, Harda 0.11, Jhabua 0.72, Burhanpur 1.07,
  Katni 0.14 MLD (cNarmada §2.3.1/§2.3.2) — district totals with no
  main-stem plant or river pathway identified. Indore's industrial
  load is "Data Not Available" in cNarmada (the largest gap in the
  middle basin, though Indore drains to the Narmada via the Khan/Kshipra).
- **NGT OA 71/2023 context:** 11 water-polluting industries near the
  Narmada catchment in MP were directed to install ETPs / MEE / ATFD
  and ensure Zero Liquid Discharge (order 20 Sep 2023); ~200 MLD
  sewage generated by 14 major MP towns, 51 MLD discharged directly
  into the river untreated (order 1 Sep 2025) — sewage, not industrial.
  102 nallahs discharge polluted water; 24 cities discharge untreated
  water (CPCB, cited in NGT orders).

## Sources (all named; URLs in `industries.csv`)

1. cNarmada (IIT Gandhinagar & IIT Indore), *Pollution Source Mapping
   for Narmada River Basin* (Sep 2025), submitted to NRCD — §§2.1, 2.3
   (industrial clusters, district generation figures). Saved:
   `raw/cnarmada_pollution_source_mapping_2025.pdf` (78 pp).
2. GPCB CC&A No. AWH-160318 to Narmada Clean Tech, Jhagadia Pipeline
   Project, 19 Sep 2026 (FETP capacities 40 + 35 MLD, 61 km Jhagadia
   pipeline, Kantiyajal BPS mixing). Read via search result; the PDF
   could not be saved locally (hosted on nctc.co.in with a
   backslash URL).
3. NGT (Western Zone, Pune), OA 02/2024 with EA 01/2024, order 30 Jan
   2025 (indiankanoon.org/doc/180660750) recording the GPCB affidavit
   of 29 Jan 2025 — 75→105 MLD conveyance enhancement, new 10 MLD
   CETP, overground collection network, storm-drain non-compliance.
4. CPCB, *Assessment of the Need for Common Effluent Treatment Plants*
   (Gujarat table, c.2014) — FETP 60 MLD, ETL CETP 3.500/1.800, PETL
   3.724/1.000. Report undated in the extracted table; as_of 2014 is
   approximate.
5. PETL Revised Form-I (Sep 2018), environmentclearance.nic.in — CETP
   1.02 MLD existing, 2.04 MLD proposed, spray dryer 200 KL/day, Plot
   619-619/1 GIDC Panoli. Read via search result; the PDF could not be
   saved locally (environmentclearance.nic.in unreachable from this
   VM's curl).
6. GPCB Inspection Report, BEIL Infrastructure Ltd, GIDC Ankleshwar,
   Inspection ID 740678, 12 Jun 2023 (filed in NGT OA 92/2021). Saved:
   `raw/gpcb_beil_inspection_2023-06-12.pdf` (20 pp).
7. GNFC MoEF expansion reporting, May 2015 (Indian Express via Punjab
   Times) — Unit-1 19.7→25.2, Unit-2 1.4→2.6 m³/day; treated effluent
   to river Bhukhi. The GNFC EC compliance report (Oct 2024–Mar 2025)
   could not be read in this session (see below).
8. MPPCB District Environmental Plan, Hoshangabad, §5.0 (8.506 MLD
   generation, Nil discharge to nalas/rivers). Read via browser.open;
   the PDF could not be saved locally (mppcb.mp.gov.in unreachable
   from this VM's curl). DEP vintage not stated in the extracted pages.
9. NGT (Central Zone, Bhopal), OA 71/2023, orders 20 Sep 2023
   (indiankanoon.org/doc/177265430) and 1 Sep 2025
   (indiankanoon.org/doc/34888556) — SPM direction, 11 ZLD-directed
   industries, 102 nallahs, 51 MLD untreated sewage.
10. Land Conflict Watch, Ankleshwar FETP conflict page — pipeline
    breaks into Amla Khadi, 2018 request for +35 MLD FETP capacity.

## Gaps / what still needs doing

- **GNFC current figures.** The 21.1 MLD is a 2015 pre-expansion
  generation figure. The GNFC EC compliance report (Oct 2024–Mar
  2025, gnfc.in) could not be opened in this session — a browser.open
  call to it failed and must not be repeated. A live-browser read is
  the way to get current withdrawal/discharge figures.
- **Jabalpur–Richhai volume.** Extract the MPPCB Richhai monitoring
  report (2021–2023) for any aggregate effluent volume.
- **Narsinghpur 1,006 MLD.** Verify against the Narsinghpur DEP
  before citing; likely NTPC Gadarwara cooling water or a data error.
- **The 41.962 MLD discharge.** Which drains receive it, and how much
  reaches the Narmada vs the Amla Khadi / estuary, is unpublished.
  The GPCB Ankleshwar RO inspection reports would be the source.
- **Ankleshwar CETP (ETL) current capacity.** The 3.5 MLD is a c.2014
  assessment vintage; the MoEF EC 2013 design is ZLD-oriented
  (2 MLD ETP + 2 MLD RO/UF + 3 MLD dryer). A current GPCB consent
  would settle it.
- **Indore.** No industrial load published in cNarmada ("Data Not
  Available") — the largest middle-basin gap.
- **Per-plant measured discharge to the Narmada:** none published
  anywhere found, for any plant on this river. That is the headline
  gap of this file.
