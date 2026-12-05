# Chambal drains — notes

## What this file is

40 drains that discharge into the Chambal or its tributaries (Kshipra,
Khan, Chandraloi), built from government and public-planning sources. The
headline finding is a data gap, stated plainly: **no government source
publishes a per-drain flow for any main-stem drain** — not for Kota, the
basin's main polluting city, nor for Nagda, Dholpur, Morena or any other
main-stem town. The RSPCB sampled 8 Kota drains for BOD/COD but published
no flows; the NGT's Aug 2025 inspection named and GPS-tagged Kota's major
nallas but measured no flows. This file therefore has **zero measured
drains** — the only quantified loads are 11 estimated Kshipra drains from
1996 observed flows.

Sources:

- **NGT judgment 16 Oct 2025, OA 189/2023(CZ) (Babu Lal Jajoo vs State of
  Rajasthan & Ors.), Central Zonal Bench, Bhopal (120 pages)** — the core
  source. RSPCB sampling table of 8 untrapped Kota drains (BOD/COD, no
  flow; Nagar Nigam Kota letter 15 Feb 2024); the applicant's drain-by-drain
  inspection 07–08 Aug 2025 of all major Kota nallas (sections I–XII, with
  GPS coordinates for 4 drains); KSTPS Mix Drain I & II and Kansua Nallah
  (DCM Shriram / Shriram Rayons treated effluent, 4,125 KLD permitted);
  Kota sewage 236.17 MLD generated, 80.84 MLD treated (8 STPs, 158 MLD),
  155.33 MLD untreated; Namami Gange Kota project (Rs 258.48 cr, 22 drains
  to be trapped). File: `raw/ngt_oa189_2023_judgement_20251016.pdf` (+ `.txt`).
- **Rajasthan Monthly Progress Report, July 2020 (NGT OA 673/2018),
  Annexure-I** — 22 drains identified in Kota, 6 in Keshoraipatan; 33 drains
  monitored once in Kota; Sajidheda Nallah closed conduit (1,200 m) to the
  30 MLD STP. File: `raw/rajasthan_mpr_july2020.pdf` (+ `.txt`).
- **NGT OA 02/2023(CZ) order 09 Feb 2023 and OA 120/124/2024(CZ) order
  29 May 2024 (Grasim Industries, Nagda) + Joint Committee inspection
  report 21 Sep 2023** — Grasim industrial drain meets the Chambal at Juna
  Nagda; unit on zero liquid discharge since 2018, no wastewater discharge
  found during the Aug 2023 visit. (Searched, not downloaded: the MPPCB
  site returns empty replies to curl and to the browser fetch, so the MPPCB
  "Chambal, Nagda" action plan itself could not be read — see gaps.)
- **MP Monthly Progress Report, Feb 2025 (NGT OA 673/2018)** — in-situ
  bioremediation started at Nagda; Nagda STP nil, tender in progress
  (AMRUT 2.0); Chambal 1 km d/s Nagda NOT SATISFACTORY. File:
  `raw/mp_mpr_feb2025.pdf` (+ `.txt`). A newer MP MPR (Mar 2026, in
  `raw/mp_mpr_mar2026.pdf`) lists the same station NOT SATISFACTORY with
  different values (see caveats) — river water quality, not drain data.
- **Ujjain City Development Plan for JNNURM, Table 8-12 (Major City level
  drains Inventory)** — 11 Kshipra drains with observed (1996) and design
  (2011) flows; CDP text also names Ganda Nallah. Consulted via the
  Yumpu-hosted CDP scan; no per-drain BOD published.
- **Indore City Resilience Strategy (JnNURM-era, c. 2012)** — Piliakhal,
  Palasia and Bhamori nallas joining River Khan; no per-nalla flow or BOD
  published. Consulted via the Yumpu-hosted scan.
- **JJM UP portal, Districtwise Drains Status (accessed Nov 2026)** —
  Etawah (Tixi, Jharna) and Auraiya (Jalaun Road, Dayalpur) list Yamuna
  drains only; no Chambal drain is listed for any UP district.

Supporting sources consulted and NOT used for rows: CPCB "Polluted River
Stretches" (Sept 2018) — Chambal Nagda to Rampura Priority I (BOD 12–80),
Chambal Kota Priority V (BOD 3.2–4.8), Khan Kabit Khedi to Khajrana
Priority I (BOD 30.8–80); CPCB Central Monitoring Committee minutes
30 Jul 2020 (Kota 316 MLD sewage vs 50 MLD treatment, 2 STPs of 55 + 6 MLD
under construction); IRJET Nov 2017 / IJSART Dec 2017 Kota drain studies
(26 open drains; sample locations Godawari Dham, Dadabari circle, Jawahar
Nagar petrol pump, RAC office, St. Paul School, Sajidhera, Ram Dass Circle,
Kala Talab, Bhitriya Kund, Karai ke Balaji — academic, not government, so
used only to corroborate names already in government records; the
IRJET-only names are listed under gaps, not rowed).

## Coverage

- **40 drains total: 0 measured, 11 estimated, 29 unmeasured.**
- **Measured (0):** no drain has both a published flow and a published BOD.
  Direct measured total: **0 MLD / 0 TPD**. This is the file's central gap,
  not an omission — see "Biggest gaps" below.
- **Estimated (11, all Kshipra/Ujjain):** published 1996 observed flow ×
  250 mg/l raw-sewage BOD (the Ganga v1.1 estimation method) = **37.08 MLD
  / 9.26 TPD** (sum of per-row rounded loads; 37.08 × 0.25 = 9.27 before
  rounding). Biggest: Somwaria Nallah — 8.34 MLD → **2.08 TPD**; Hanuman
  Naka Nallah — 7.73 MLD → 1.93 TPD; Piplinaka — 3.88 → 0.97 TPD.
- **Unmeasured (29):** named drains with no computable load — 21 Kota
  main-stem drains (8 with RSPCB BOD/COD, the rest with no values at all),
  2 KSTPS mix drains, Kansua Nallah, the Grasim drain at Nagda, Ganda
  Nallah (Kshipra), and 3 Khan nallas (Indore).
- **Tapped:** 0 fully tapped, **1 partially tapped** (Sajidheda Nallah —
  1,200 m closed conduit to the 30 MLD STP exists, yet RSPCB still sampled
  it as an untrapped drain in Feb 2024), **39 untapped**.
- **Measured and estimated totals are kept separate and are never summed
  into a single "total pollution" figure.** There is no measured total to
  sum with; the 9.26 TPD estimated figure covers only the Kshipra at
  Ujjain on 1996 flows and must not be presented as the Chambal's load.
- **No subsidiary drains.** Khan nallas flow into the Khan river (not into
  another drain), Kshipra drains into the Kshipra, Kansua Nallah into the
  Chandraloi/Alania rivers. Nothing is double-counted.

## Estimation method (in full)

Estimated loads use the Ganga v1.1 method: published flow × 250 mg/l
raw-sewage BOD. Load = flow (MLD) × BOD (mg/l) ÷ 1000 (TPD), rounded to 2
decimals, computed in `work/build_drains_chambal.py`, never hand-typed.
The 250 mg/l figure is a standard raw-sewage value, not a measurement for
that drain. Only the 11 Ujjain CDP drains qualify, and only on their
**observed 1996** flows (the design 2011 flows are projections, not
measurements, and are recorded in `flow_raw` for reference). No COD values
are published for the estimated drains; no per-drain faecal coliform is
used here. Tapped/partially tapped drains get no load even when a flow is
published, because the intercepted share is not published.

## Per-drain source trace

### Main stem, Kota (21) — Rajasthan

| Drain | Flow (MLD) | BOD (mg/l) | COD (mg/l) | Status | Source |
|---|---|---|---|---|---|
| Shaji Dada ka Bada Nala | no flow | — | — | unmeasured | NGT judgment (inspection I, 07.08.2025; GPS) |
| Adharshila ka Bada Nala | no flow | 18 | 84 | unmeasured | RSPCB table; NGT judgment (inspection II; GPS) |
| RAC ka Chhota Nala | no flow | 29.6 | 165 | unmeasured | RSPCB table ("RAC Nallah"); NGT judgment (inspection III; GPS) |
| Shivpuri ka Sabse Bada Nala | no flow | — | — | unmeasured | NGT judgment (inspection IV; GPS as printed — see caveats) |
| Railway Station – Sanjay Nagar Nala | no flow | — | — | unmeasured | NGT judgment (inspection V) |
| Nyaypura Main Nala | no flow | — | — | unmeasured | NGT judgment (inspection VI) |
| Sakatpura Nala | no flow | — | — | unmeasured | NGT judgment (inspection VII) |
| Kishorepura Muktidham Nallah | no flow | 35.2 | 172 | unmeasured | RSPCB table; NGT judgment (inspection VIII cluster) |
| Kishorepura Gurjar Mohallah Nallah | no flow | 37.4 | 184 | unmeasured | RSPCB table (highest BOD in the table); NGT judgment (VIII) |
| Dostpura Nala | no flow | — | — | unmeasured | NGT judgment (inspection VIII cluster) |
| Harijan Basti Nala | no flow | — | — | unmeasured | NGT judgment (inspection VIII cluster) |
| Khelri Phatak Nala | no flow | — | — | unmeasured | NGT judgment (inspection VIII cluster) |
| Gaundi Nala | no flow | — | — | unmeasured | NGT judgment (inspection VIII cluster) |
| Nyaypura Chhoti Poliya Nala | no flow | — | — | unmeasured | NGT judgment (inspection IX) |
| Kulhadi Smashan Ghat Nala | no flow | — | — | unmeasured | NGT judgment (inspection X) |
| Khai Road Nala | no flow | — | — | unmeasured | NGT judgment (inspection XI) |
| Amarnivas Mahal Major Nala | no flow | — | — | unmeasured | NGT judgment (inspection XII) |
| Godavaridham Nallah | no flow | 11.1 | 46 | unmeasured | RSPCB table |
| Hazira Basti Nallah | no flow | 6.7 | 27 | unmeasured | RSPCB table (lowest BOD in the table) |
| Sajidheda Nallah | no flow | 20.6 | 96 | unmeasured | RSPCB table; Rajasthan MPR July 2020 (conduit); partially tapped |
| Hussaini Nagar ka Nala | no flow | 22.3 | 111 | unmeasured | RSPCB table |

### Main stem, Kota industrial (2) + tributary path (1) — Rajasthan

| Drain | Flow (MLD) | BOD (mg/l) | COD (mg/l) | Status | Source |
|---|---|---|---|---|---|
| KSTPS Mix Drain I | no flow/BOD | — | — | unmeasured | NGT judgment (RSPCB: parameters within limits) |
| KSTPS Mix Drain II | no flow/BOD | — | — | unmeasured | NGT judgment (RSPCB: parameters within limits) |
| Kansua Nallah (group: Chandraloi) | no nallah flow/BOD | — | — | unmeasured | NGT judgment (Shriram Rayons 4.125 MLD permitted treated discharge into it; merges with Chandraloi + Alania → Chambal) |

### Main stem, Nagda (1) — Madhya Pradesh

| Drain | Flow (MLD) | BOD (mg/l) | COD (mg/l) | Status | Source |
|---|---|---|---|---|---|
| Grasim industrial drain (Juna Nagda) | no flow/BOD | — | — | unmeasured | NGT OA 02/2023 + OA 120/124/2024; Joint Committee 21 Sep 2023 (ZLD since 2018, no discharge found on visit) |

### Kshipra (12) — Ujjain, Madhya Pradesh

| Drain | Flow (MLD) | BOD (mg/l) | Status | Source |
|---|---|---|---|---|
| Nanakheda Nallah | 2.75 (obs. 1996; design 2011: 3.36) | — | estimated (0.69 TPD) | Ujjain CDP Table 8-12 |
| Alakhadham Nallah | 3.03 (design 2011: 3.71) | — | estimated (0.76 TPD) | Ujjain CDP Table 8-12 |
| Shastrinagar Nallah | 3.55 (design 2011: 4.34) | — | estimated (0.89 TPD) | Ujjain CDP Table 8-12 |
| Hanuman Naka Nallah | 7.73 (design 2011: 9.45) | — | estimated (1.93 TPD) | Ujjain CDP Table 8-12 |
| Rajivratna Nallah | 0.82 (design 2011: 1.00) | — | estimated (0.21 TPD) | Ujjain CDP Table 8-12 |
| Somwaria Nallah | 8.34 (design 2011: 10.20) | — | estimated (2.08 TPD) | Ujjain CDP Table 8-12 |
| Piplinaka Nallah | 3.88 (design 2011: 6.34) | — | estimated (0.97 TPD) | Ujjain CDP Table 8-12 |
| Hammalwadi Nallah | 3.17 (design 2011: 3.93) | — | estimated (0.79 TPD) | Ujjain CDP Table 8-12 |
| Indira Nagar Nallah | 1.93 (design 2011: 2.28) | — | estimated (0.48 TPD) | Ujjain CDP Table 8-12 |
| Siddhawat Nallah | 1.80 (design 2011: 2.20) | — | estimated (0.45 TPD) | Ujjain CDP Table 8-12 |
| Jaisinghpura Nallah | 0.08 (design 2011: 0.09) | — | estimated (0.02 TPD) | Ujjain CDP Table 8-12 |
| Ganda Nallah | no flow/BOD | — | unmeasured | Ujjain CDP text (§8.6) |

### Khan (3) — Indore, Madhya Pradesh

| Drain | Flow (MLD) | BOD (mg/l) | Status | Source |
|---|---|---|---|---|
| Piliakhal Nalla (joins Khan at Kulkarni Bhatta) | no flow/BOD | — | unmeasured | Indore City Resilience Strategy |
| Palasia Nalla (joins Khan near Sukhaliya) | no flow/BOD | — | unmeasured | Indore City Resilience Strategy |
| Bhamori Nalla (joins Khan at Kabit Khedi) | no flow/BOD | — | unmeasured | Indore City Resilience Strategy |

## Coordinates

No drain has published coordinates except 4 Kota drains, whose GPS points
are printed in the NGT judgment (Shaji Dada 25°9'29"N 75°49'17"E;
Adharshila 25°9'31"N 75°49'13"E; RAC 25°9'9"N 75°48'45"E; Shivpuri
25°9'29"N 75°49'17"E). Those four use the published GPS point (the first
of the two points printed for Shaji Dada, Adharshila and RAC), recorded in
`flow_raw`. All other drains are plotted at the Nominatim centroid of their
town (`work/geocode_chambal.json`): Kota 25.1737019, 75.8574194; Nagda
23.4578957, 75.4191114; Ujjain 23.1885131, 75.7716562; Indore 22.7203616,
75.8681996. These are approximate discharge locations, not surveyed
outfalls. `coords_corrected` is "False" throughout (same convention as
Hindon/Gomti/Musi: no post-geocode correction applied).

## Overlaps and exclusions (read before reusing)

- **Yamuna overlap — NONE.** `data/yamuna/drains.csv` (read-only check) holds
  no Chambal-mouth drain and no Etawah/Auraiya drain. The Chambal flows
  only ~32 km through UP before joining the Yamuna near Etawah, and the JJM
  UP portal lists no Chambal drain for any UP district: Etawah's Tixi
  (24.78 MLD, tapped) and Jharna (6.21 MLD, tapped) drains and Auraiya's
  Jalaun Road Nala (11.07 MLD, untapped) and Dayalpur Nala (5.39 MLD,
  untapped) all discharge to the **Yamuna** and are Yamuna-side, not
  Chambal drains. Do not add them here.
- **Banas tributary — excluded, separate dataset.** The Banas joins the
  Chambal near Sawai Madhopur and is itself a CPCB Priority III polluted
  stretch (Nevta Dam carrying Jaipur's sewage via the Dravyavati). Its
  drains (Jaipur/Dravyavati system) belong in a Banas dataset, not here.
  Likewise the Parbati, Kali Sindh and Mej tributaries have no named drains
  in the sources found and are not rowed.
- **Kshipra / Khan — FOLDED IN (decision recorded below).**
- **Kota "22 drains" vs the 21 rows here.** The Namami Gange project and
  the Rajasthan MPR count 22 identified Kota drains; this file rows 21
  main-stem Kota drains (19 domestic + 2 KSTPS mix drains) plus Kansua
  Nallah on the Chandraloi path. The 22-drain list itself was never
  published with names in any source found, so a one-to-one reconciliation
  is impossible; the RSPCB monitored 33 Kota drains once (MPR July 2020)
  and only 8 are named in the judgment table. The remaining unnamed drains
  are a gap, not rows.
- **Keshoraipatan — 6 drains identified, names unpublished.** The Rajasthan
  MPR (July 2020) and the NGT judgment both record 6 drains at
  Keshoraipatan (Kota district) with 2 STPs (1.5 + 2.5 MLD) proposed; no
  names, flows or BOD are published. Not rowed.
- **IRJET-only Kota names — not rowed.** The IRJET Nov 2017 / IJSART Dec
  2017 academic studies name Dadabari circle drain, Jawahar Nagar petrol
  pump drain, St. Paul School drain, Ram Dass Circle drain, Kala Talab and
  Bhitriya Kund drain (plus Karai ke Balaji, a river site). No government
  source found confirms these as Chambal outfalls with flow/BOD, so they
  are recorded here as names to verify, not rows.

## Fold-in decision: Kshipra and Khan

**Decided: fold both into this file as tributary groups (Kshipra, Khan),
not a separate dataset.** Reasons: (1) the Hindon precedent rows
tributaries as groups inside the main river file (Kali (West), Krishni,
Dhamola); (2) the Kshipra joins the Chambal directly and the Khan joins
the Kshipra — both are Chambal-system drains, and splitting them off
would leave this file with no quantified load at all; (3) the Kshipra
drains are the only ones in the basin with published per-drain flows
(Ujjain CDP). Limits of the decision: the Kshipra rows rest on 1996
observed flows (see caveats); the Khan rows are name-only (no flow/BOD);
Indore's post-2012 tapping programme (thousands of outfalls tapped to 7
new STPs, per SANDRP/IMC reporting) means the Khan rows' "Untapped"
status is a statement about published per-drain evidence, not a claim
that Indore's sewage still reaches the Khan today. If a future worker
finds a per-drain flow/BOD table for the Khan (e.g. the CPCB CEPI Indore
"water quality of different nalla" tables, or the MPPCB KSHIPRA/KHAN
action plans, which could not be downloaded — mppcb.mp.gov.in returns
empty replies), the Khan deserves expansion in place; a separate
Kshipra/Khan dataset would only be warranted if the row count grows past
what one river file can carry.

## Caveats and conflicts between sources

- **Tapping: claim vs observation (Kota) — RESOLVED in favour of
  observation.** The State told the NGT (judgment §31, citing a Times of
  India article dated 19.07.2028 — printed as 2028 in the judgment, plainly
  a typo for 2023) that 28 drains discharge to the Chambal, 22 already
  tapped under Namami Gange and the remaining 6 being connected. The
  applicant's inspection of 07–08 Aug 2025 then photographed untreated
  sewage flowing from every inspected drain, including drains in the
  catchments of STPs claimed functional. Rows are therefore Untapped
  (except Sajidheda, Partially tapped — see below), with the State's claim
  recorded here. If the trapping is later verified drain-by-drain, the
  statuses should change; until then the observed discharge governs.
- **Sajidheda Nallah: partially tapped, but sampled as untrapped.** The
  Rajasthan MPR (July 2020) records a 1,200 m closed conduit carrying
  Sajidehra flow to the 30 MLD STP receiving chamber, and the NGT's 2017
  order records a bio-filtration plant in progress at Godawaridham; yet
  RSPCB's Feb 2024 table lists Sajidheda among the untrapped drains
  (BOD 20.6 mg/l). Marked Partially tapped with no load assigned — the
  intercepted share is unquantified.
- **Shivpuri GPS duplicates Shaji Dada's.** The judgment prints
  25°9'29"N 75°49'17"E for both Shaji Dada ka Bada Nala (first point) and
  Shivpuri ka Sabse Bada Nala. This is almost certainly a copying error in
  the petition. The coordinate is used for both rows as printed, flagged in
  `flow_raw`; treat the Shivpuri point as approximate.
- **Kota sewage totals differ by vintage — not an error.** 312 MLD
  generation / 50 MLD treatment (applicant's case, 2017 NGT order, IRJET
  2017, CPCB CMC minutes July 2020) vs 236.17 MLD generation / 80.84 MLD
  treated through 8 STPs of 158 MLD (Nagar Nigam Kota, Feb 2024, in the
  2025 judgment). The later figure is used for context; neither is a
  per-drain flow and neither enters any load total.
- **Nagda river BOD differs between MPRs — different dates, not
  reconciled.** MP MPR Feb 2025 lists Chambal 1 km d/s Nagda as NOT
  SATISFACTORY (DO 1.2, BOD 90.0 as printed); MP MPR Mar 2026 lists the
  same station NOT SATISFACTORY (DO 0.1, BOD 24). These are river water
  quality values, not drain flows, and are not used in this file.
- **Kshipra flows are 1996 vintage.** The Ujjain CDP Table 8-12 observed
  flows date to 1996; the design flows to 2011. Ujjain's population and
  sewage generation have grown substantially since (the IJSART review
  notes ~110 MLD wastewater generated, about half discharged directly to
  the Kshipra). The 9.26 TPD estimated total is therefore a lower-bound
  snapshot of a 1996 system, not a current load. Do not present it as
  current without this caveat.
- **Grasim drain: alleged discharge vs ZLD.** NGT OA 02/2023 (Feb 2023)
  and OA 120/124/2024 (May 2024) record the allegation that chemical
  wastewater is discharged through an industrial drain meeting the Chambal
  at Juna Nagda; the Joint Committee (Aug 2023) found ZLD (MEE + ATFD)
  since 2018 and no wastewater discharge during its visit. The drain is
  rowed as the named industrial outfall with its disputed status; no load
  is assigned either way.
- **KSTPS mix drains: parameters within limits, but no flow.** RSPCB's
  consolidated analysis found mix-drain parameters within prescribed
  limits, but no flow or BOD is published per drain, so no load is
  computed. The NGT still fined KSTPS Rs 3.60 crore (half of the Rs 7.20
  crore total; the other half on Nagar Nigam Kota) for once-through
  cooling discharge and missing cooling towers/ETP.
- **MPPCB action plans unread.** The MPPCB "Action Plans for Rejuvenation
  of identified Polluted River Stretches" page lists "Chambal, Nagda",
  "KHAN Indore" and "KSHIPRA Ujjain", but mppcb.mp.gov.in returns empty
  replies to curl and to the browser fetch, so none of the three PDFs could
  be read. A future worker with access should check them first — they may
  hold the per-drain flows this file lacks, especially for Nagda.
- **"Flow 0 m³/hr" does not apply here.** Unlike the Hindon UPPCB table,
  no Chambal source uses a zero-flow placeholder; every unmeasured row
  here genuinely has no published flow.

## Biggest gaps (for a future worker, worst first)

1. **No per-drain flow for any Kota drain.** 155.33 MLD of untreated Kota
   sewage reaches the Chambal (Feb 2024), but no source splits it across
   the 21 named drains. The RSPCB's one-time monitoring of 33 Kota drains
   (MPR July 2020) is the likeliest place the split exists — obtain the
   underlying RSPCB report, or the UIT/Kota Development Authority
   22-drain trapping list.
2. **MPPCB action plans unread** (Chambal-Nagda, Khan, Kshipra) — site
   unreachable at build time; retry.
3. **Nagda town sewage: no named drains, no STP.** MP MPR Feb 2025: Nagda
   STP nil, tender in progress (AMRUT 2.0); in-situ bioremediation started.
   Nagda's municipal outfalls are unnamed in every source found.
4. **Dholpur, Morena, Mandsaur, Ratlam, Shamgarh, Sheopur, Sawai
   Madhopur: no named drains found.** Dholpur alone was reported to dump
   ~70 MLD of municipal waste to the Chambal (2005–06 study) with BOD
   9–14 mg/l in the river, but no drain names or flows are published.
   Mandsaur has an AMRUT sewerage project (Rs 165 cr, contract awarded)
   but no published drain list.
5. **Keshoraipatan's 6 drains unnamed** (see above).
6. **Khan (Indore): no per-nalla flow or BOD** — only 3 names from a
   c. 2012 strategy document; the CPCB CEPI Indore "water quality of
   different nalla" tables may hold BOD values.
7. **Kshipra flows are 1996 vintage** — needs a current per-drain table
   (MPPCB KSHIPRA action plan, or Ujjain Municipal Corporation data).
8. **No CPCB "Pollution Source Mapping" report exists for the Chambal**
   (the Hindon-style drain-by-drain study). If CPCB publishes one, this
   file should be rebuilt from it.
