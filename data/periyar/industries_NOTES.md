# Periyar — industries: notes

Built 28 Nov 2026. Files: `industries.csv` + `industries.geojson`
(39 rows), build script `work/build_industries_periyar.py`,
source record `raw/SOURCES_industries.md`.

## Headline numbers

- **39 industry rows**, 34 carrying an `effluent_mld` figure
  (33 non-zero + the oil-recycler unit, a published zero), 5 blank
  (distillation unit with "NA" in the source; HIL, TCC, Edayar
  Zinc, Sree Sakthi Paper Mills — no published volume).
- **No basin total.** None is published, and the rows overlap and
  mix bases: the belt estimates (24.8 / 17.35 / ~260 MLD) are
  different estimates from different sources and years; the
  Table 6 + Table 7 generation figures are KSPCB-data sums, not
  river discharges; the CETP figures are treatment capacities.
  Do not sum `effluent_mld`.
- **Bases used (never blended):** reported effluent GENERATION
  from KSPCB data (6 permitted-outlet units + 23 Edayar sector
  aggregates); CONSENTED/TREATMENT CAPACITY (3 CETPs);
  press/academic/NGO belt ESTIMATES (3 rows); published zero
  (oil recycler). Each row's `effluent_source` states its basis.

## The zero-discharge norm vs the actual discharge

The prescribed norm for the Eloor–Edayar industries is **zero
discharge** to the river. Against it:

- ~55 units in Eloor and Edayar were reported letting out ~24.8
  MLD daily **after primary treatment only** (The Hindu via CSE,
  undated — see below).
- Only **five companies (six units)** hold a permitted outlet for
  treated effluent to the Periyar: FACT (two divisions), IREL,
  Sud-Chemie, Cochin Minerals & Rutile, TMS Leathers (NGT report,
  May 2024, via cPeriyar Industrial Profile 2025 §5.1). Their
  reported generation sums to **23.45 MLD**, of which FACT
  Udyogamandal alone is 16.8 MLD.
- KSPCB told the NGT (status report, 16 Aug 2021) that all bankside
  units *with* ETPs were monitored and found complying, "but
  there are every chances of unauthorized discharges from
  small/medium industries located along these areas which are not
  having ETP" — and that a CETP for Edayar IDA was proposed with
  Kerala Water Authority entrusted. No completion of that CETP is
  published anywhere found.
- The KSPCB Greater Kochi Action Plan (2010) records a time-bound
  proposal for FACT (both divisions combined) to attain zero
  effluent discharge status by 31.12.2011 at Rs 62 crore. Whether
  that was achieved is not published anywhere found — and the 2025
  cPeriyar table still lists both FACT divisions among the
  permitted outlets.
- On 18 Dec 2025 the Kerala High Court recorded that the Centre
  has permitted a **temporary ETP on 75 cents of HIL land** at
  Udyogamandal (10 years) to clean Kuzhikandam thodu, and that
  the Periyar "still remains polluted and contaminated".

## Reconciling the belt figures (do not add them)

| Figure | What it is | Source |
|---|---|---|
| 24.8 MLD | ~55 Eloor+Edayar units, effluent let out after primary treatment only, vs zero-discharge norm | The Hindu (Kochi, June 27) via CSE; year not stated |
| 17.35 MLD | Chemical industries' highly polluted effluent discharged daily (study estimate) | Kerala University study, J. Geointerface, reported TOI 25 Sep 2025 |
| ~260 MLD | "Industrial effluents enter the Periyar daily from the Kochi industrial belt" (NGO estimate) | Earth5R, via cPeriyar Industrial Profile 2025 §1.1 |
| 23.45 MLD | Reported effluent GENERATION, 6 permitted-outlet units (FACT UD 16.8 + FACT PD 5.04 + CMRL 0.659 + Sud-Chemie 0.45 + IREL 0.4 + TMS 0.101) | cPeriyar Pollution Load Mapping 2025, Table 6 (KSPCB data) |
| 1.169515 MLD | Reported effluent GENERATION, Edayar IDA small units, summed across 23 sector rows | cPeriyar Pollution Load Mapping 2025, Table 7 (KSPCB data) |
| 24.619515 MLD | Table 6 + Table 7 generation — NOT a basin total, NOT a discharge figure | Arithmetic on the two rows above; do not cite as a total |
| ~189.3 MLD | River water abstracted daily by Eloor–Edayar industries; "nearly 75%" discharged as wastewater (~142 MLD) | Earth5R, via cPeriyar Industrial Profile 2025 §1.1 |
| 0.4 / 0.25 / 1.0 MLD | CETP treatment capacities: KINFRA Nellad (15 units), Rubber Park Valayanchirangara (17), CSEZ Kakkanad (14) | cPeriyar Pollution Load Mapping 2025 §5.3.1 / Table 12 |

Notes on the conflicts:

- **24.8 vs 17.35:** different sources, different years,
  different definitions (older press-reported generation after
  primary treatment vs a 2025 academic estimate of chemical
  effluent discharged). Recorded separately; neither is a
  measured discharge.
- **~260 MLD is an outlier and is flagged as such.** It is ~10x
  the 24.8 figure, ~15x the 17.35 figure, and ~10x the
  Table 6 + Table 7 generation sums (24.62 MLD). It also exceeds
  the belt's own reported abstraction (~189.3 MLD). It may sweep
  in flows the source does not itemise (Ambalamugal, cooling
  water, storm water). Reproduced exactly as attributed so the
  conflict is visible; do not use as a river load.
- **The 24.62 vs 24.8 near-coincidence is NOT a corroboration.**
  Table 6 + Table 7 generation sums to 24.619515 MLD, numerically
  close to the undated 24.8 MLD belt figure — but the scopes
  differ (Table 7 covers Edayar IDA small units only; the 24.8
  covers ~55 units across Eloor AND Edayar) and the years/bases
  differ. It is not presented as one total anywhere in this file.
- **FACT Udyogamandal 16.8 MLD — verified reading.** The source
  table wraps the value across two lines as "1680000 / 0". It was
  verified against a rendered image of report p.36: the value is
  16,800,000 L/day (water consumption 19,075,000 L/day). It is
  GENERATION, not a measured river discharge; the table's
  disposal column for FACT/IREL is "-" (not stated).

## The six permitted dischargers (Table 6)

Only five companies / six units may lawfully discharge treated
effluent directly to the Periyar (NGT report, May 2024, via
cPeriyar Industrial Profile 2025 §5.1). Per-unit generation
(KSPCB data via cPeriyar 2025, Table 6):

- FACT Udyogamandal Division — 16.8 MLD (largest single figure)
- FACT Petrochemical Division — 5.04 MLD
- Cochin Minerals and Rutile Ltd — 0.659 MLD (downstream of
  Pathalam bund; NGT OA 242/2016 found clandestine bypass
  pipelines at this unit)
- Sud Chemie India Pvt Ltd — 0.45 MLD (downstream of Pathalam bund)
- Indian Rare Earths Ltd — 0.4 MLD
- TMS Leathers — 0.101 MLD (upstream of Pathalam bund AND reuse —
  the river fraction is unpublished)

The four thodus (streams) carrying the belt's load to the river
are Kuzhikandam thodu, Panachithodu, Pallipuram chal and
Unthithodu (NGT OA 396/2013 record). The Pathalam regulator/bund
is the reference point for the permitted outlets: Sud-Chemie and
CMRL discharge downstream of it, TMS Leathers upstream.

## The small units (Table 7, Edayar IDA)

~70 small units in Edayar IDA, carried as 23 sector aggregates
(the script holds every published per-unit L/day figure and sums
it). Sector totals (generation, MLD): rubber 0.845 (Malaya Rub
Tech alone 0.71), bone meal/rendering/fish 0.1391, readymix/
concrete/M-sand 0.0356, dyeing 0.034, oleo resins 0.021, activated
carbon 0.0196, warehouse 0.02 (domestic), steel 0.02,
formaldehyde resin/chemical 0.012985, electroplating/powder
coating 0.00818, compound rubber 0.0035, service stations 0.0015,
cleaning materials 0.0015, barrel cleaning 0.002, cattle feed
0.002, nitrous oxide 0.0012, paint/thinner 0.00135, battery
0.0005, copper oxy chloride 0.0003, fabrication 0.00015 (partial
record), gold purification 0.00005, oil recycler 0 (published
zero), distillation/solvents blank ("NA").

What the table shows about compliance: many units have no ETP
at all (bone-meal units mixing effluent with lime and selling it
as manure; six bone-meal units report "Not Available"); some
ETPs were "not properly operated" (Kemo Gravures) or "not
adequate" (Success Spinning; Popular Industries' arrangement);
two powder-coating units dispose directly to a drain (Bright
Powder Coatings, no ETP; New Aluminium and Allied Industries).
Most small units reuse or soak-pit their effluent — their
generation is NOT a river discharge, and the sector rows say so.

Two published oddities are flagged in the rows, not smoothed
over: Marksmen Marine Products reports effluent generation
(52,000 L/day) exceeding its water consumption (35,000 L/day);
Sud Chemie reports effluent exactly equal to water consumption
(450,000 = 450,000). Both as published.

## Greater Kochi / CEPI context

- Greater Kochi (Cochin) is a Critically Polluted Area: **CEPI
  75.08, rank 24 of 43** (CPCB 2009–10 assessment; MoEF OM
  13 Jan 2010 declared the CPA; moratorium on new projects
  lifted 23 May 2011; CEPI reassessed at 57.94 in 2013).
- KSPCB Action Plan for Greater Kochi Area (2010): **83 red
  category (including 17-category) industries** in Greater Kochi;
  95% of them fall within Eloor, Edayar and Ambalamugal, which
  together are 17.4 km² (2.8% of Greater Kochi's 631.68 km²;
  population 16,02,392, 2001 Census). The action plan's Annexure
  2B lists the Eloor–Edayar units individually (TCC is row 1,
  FACT row 2) but gives no per-unit effluent volumes in the
  pages read.
- cPeriyar (2026) counts the Eloor–Edayar industrial estate at
  **~280 industries, 112 Red and 46 Orange**. The 83 (2010) vs
  112 (2026) red counts differ by vintage and estate boundary —
  both are recorded, neither is treated as the other's correction.
- The 2007 writ petition (WP 30123/2007, later NGT OA 396/2013)
  put the belt at "over 247 chemical industries" and "more than
  30 effluent pipes spewing toxins into the river directly".
  Greenpeace found DDT/endosulfan/HCH in Kuzhikandam thodu and
  high rates of cancer, birth defects, bronchitis and asthma at
  Eloor (NGT order 27 May 2022, §§6–8).
- **Ambalamugal is excluded from this layer by design.** BPCL
  Kochi Refinery, Hindustan Organic Chemicals Ltd and FACT's
  Ambalamugal plant sit in the Greater Kochi CPA but drain via
  the Chitrapuzha to Vembanad, not to the Periyar. They are named
  here so the exclusion is explicit, not an oversight. The CSEZ
  Kakkanad CETP is included with the same caveat (Kakkanad drains
  via Kadambrayar/Chitrapuzha; its receiving water is not named
  in the source).

## Dated incidents (events, not data rows)

- **May 2020 (lockdown):** river discolouration / fish kill
  reported in the press; Kerala High Court took suo motu
  cognisance, WP(C) 9500/2020 (order 16 Oct 2020).
- **20–21 May 2024:** mass fish kill near the Pathalam bund and
  downstream, suspected effluent release from Eloor–Edayar
  units; NGT took suo motu cognisance (OA 184/2024, SZ) on The
  Hindu's 21 May 2024 report; KUFOS disputed the PCB report,
  finding ammonia and sulphur. 2024 saw eight fish kills in the
  Periyar and the river turn black 15+ times (Periyar
  Malineekarana Virudha Samithi, Mar 2024).
- **1 Sep 2026:** Alliance Marine Products (chicken-waste
  rendering, Edayar) discharge turned the Periyar white and
  frothy; KSPCB issued a closure notice on **3 Sep 2026** under
  s.32 of the Water Act, 1974 (storm-water outlet pipe used for
  effluent; hydrogen-peroxide wash water dumped to the drain).
- **15 Dec 2025 / 18 Dec 2025:** Centre (Ministry of Chemicals
  & Fertilisers) permitted Kerala to use 75 cents of HIL land at
  Udyogamandal for a temporary ETP (10 years) to clean
  Kuzhikandam thodu; Kerala HC recorded it on 18 Dec 2025.
- Recurring, undated in the sources read: the river turning
  red/brown at Pathalam (dark brown water reported near the
  Pathalam regulator; environmentalists attributing it to an
  industrial discharge).

## What the sources actually publish — and what they don't

- **No per-unit MEASURED discharge to the Periyar is published
  anywhere found.** Every volume in this file is reported
  generation, a capacity, or a belt estimate — never a metered
  river discharge. That is the headline gap of this file.
- **No Eloor small-unit table exists in the sources used.**
  Table 7 covers Edayar IDA only; the Eloor side's small units
  have no equivalent published per-unit table — the 24.8 MLD
  belt figure is the only Eloor-inclusive estimate, and it is
  undated.
- **The 24.8 MLD figure's year could not be established.** The
  CSE repost gives "Kochi, June 27" with no year and The Hindu
  original is paywalled; as_of is "n.d." rather than a guessed
  year. A live-browser read of The Hindu could settle it.
- **TCC's effluent volume is unpublished.** The 2010 action plan
  gives products and controls but no effluent quantity in the
  pages read; a current KSPCB consent (krocmms.nic.in) would
  settle it, as it would for FACT/IREL/CMRL current consented
  discharge.
- **The Edayar IDA CETP (proposed, KWA entrusted, 2021)** has no
  published completion status.
- **A "fabrication units" section of Table 7 is incomplete in
  the source PDF:** only row 10 (Inter Decore Industries,
  150 L/day) is legible; rows 1–9 and the section header are
  missing from the extracted pages. It is carried as a partial
  record, not a sector total.
- **HIL's operating-era effluent volume and Edayar Zinc's
  operating-era discharges** are not quantified anywhere found;
  both rows are blank by design (legacy contamination, not
  current discharge).
- **Sree Sakthi Paper Mills closure-notice date** was not
  established from the sources read (as_of "n.d.").
- **Drinking-water stakes:** the Periyar is the drinking-water
  source for Kochi (Greater Kochi ~16 lakh people); the Aluva
  intake sits upstream of the industrial belt, and the belt
  discharges downstream of it — the exposure pathway runs
  through the Pathalam regulator reach and the downstream
  stretches, not the intake itself.

## Sources (all named; URLs in `industries.csv`)

1. cPeriyar (IIT Palakkad & NIT Calicut), *Pollution Load &
   Pollution Mapping: Periyar* (Sep 2025, revised Jul 2026),
   submitted to NRCD — Table 6 (permitted outlets), Table 7
   (sector-wise small units), §5.3.1/Table 12 (CETPs). Saved:
   `raw/cperiyar_pollution_load_mapping_periyar_2026.pdf` (148 pp).
2. cPeriyar (IIT Palakkad & NIT Calicut), *Industrial Profile
   Report: Periyar* (Dec 2025) — §1.1 (abstraction, Earth5R
   260 MLD), §5.1 (five permitted dischargers, NGT May 2024),
   §4 (wastewater generation). Saved:
   `raw/cperiyar_industrial_profile_2025.pdf` (71 pp).
3. CSE, "Periyar turns dumping yard for effluents" (repost of
   The Hindu, Kochi, June 27) — 24.8 MLD, ~55 units, primary
   treatment only, zero-discharge norm.
4. Kerala University study, reported Times of India, 25 Sep 2025
   (J. Geointerface) — 17.35 MLD; 50 sampling points; Ti, Ga,
   Ba, Sr, Ag over limits.
5. KSPCB, *Action Plan for Greater Kochi Area* (2010) — CEPI
   75.08 rank 24; 83 red-category industries; Annexure 2B
   (TCC, FACT rows). Read via the Yumpu copy.
6. NGT, OA 395/2013 (SZ) with OA 396/2013 & OA 242/2016, order
   27 May 2022 — belt history, 247 chemical industries, 30+
   effluent pipes, HIL/DDT, CMRL bypass pipelines, four thodus.
7. KSPCB, Updated Status Report in NGT OA 395/2013 (SZ), filed
   16 Aug 2021 — ETP units complying; unauthorised discharges
   from units without ETPs likely; Edayar IDA CETP proposed,
   KWA entrusted. Saved:
   `raw/ngt_oa395_status_report_kspcb_2021-08-16.pdf` (5 pp).
8. Kerala High Court, P.E. Shamsudheen v KSPCB, WP(C)
   22772/2018, judgment 13 Dec 2021 — Edayar Zinc abandoned
   plant, hazardous stockpile.
9. Kerala High Court, Periyar Malineekarana Virudha Samithi v
   State of Kerala (Live Law, 18 Dec 2025) — temporary ETP on
   75 cents of HIL land, Centre's order 15 Dec 2025; "still
   remains polluted and contaminated".
10. CPCB / PIB, "Critically polluted 43 Industrial Clusters"
    (8 Mar 2010) — Greater Kochi (Cochin) CEPI 75.08; CEPI 57.94
    in 2013 and moratorium lifted 23 May 2011 via the K.K.
    Muhammed Iqbal judgment record.
11. NGT (SZ), OA 184/2024, suo motu on The Hindu 21 May 2024
    (order 24 June 2025) — May 2024 fish kill; KUFOS ammonia/
    sulphur finding.
12. KSPCB closure notice to Alliance Marine Products, 3 Sep 2026
    (reported) — white frothy discharge, 1 Sep 2026.

## Gaps / what still needs doing

- **Measured discharges:** no metered per-outfall discharge to
  the Periyar is published for any unit. The KSPCB consent
  files (krocmms.nic.in) would give current consented discharge
  per unit — the single most valuable next pull.
- **The 24.8 MLD year:** settle it from The Hindu original
  (live browser; thehindu.com is blocked from this VM's fetch).
- **Eloor small units:** no per-unit table found; the Eloor side
  of the belt is covered only by the undated 24.8 MLD figure.
- **Edayar IDA CETP:** confirm whether the KWA-entrusted CETP
  proposed in 2021 was built.
- **FACT zero-discharge proposal (2011):** confirm outcome
  against a current FACT consent.
- **TCC effluent volume:** pull the current consent.
- **Table 7 fabrication section rows 1–9:** re-extract from a
  better copy of the cPeriyar report (the July 2026 revised PDF
  itself drops them).
- **The NGT May 2024 report** listing the five permitted
  dischargers was cited second-hand via the cPeriyar Industrial
  Profile; read the report itself (greentribunal.gov.in) to
  confirm the five and any per-unit discharge figures in it.
