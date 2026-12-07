# Hindon STPs — notes

## What this file is

35 sewage treatment plants in the Hindon basin (all in Uttar Pradesh):
3 in Saharanpur district (incl. Deoband), 4 in Muzaffarnagar district
(incl. Budhana), 4 in Shamli district (all under construction), 11 in
Ghaziabad district (incl. Loni and Modinagar), 8 in Noida and 5 in
Greater Noida (Gautam Buddh Nagar). Total designed capacity
**1,475.00 MLD**; operational capacity **1,260.00 MLD** (29 plants);
under construction **215.00 MLD** (6 plants). Utilised **870.12 MLD**
(69.6% of the 1,250.00 MLD of assessed capacity — 34 plants have a
utilisation figure; Budhana 10 MLD has none).

District totals (this dataset, plant-level sums):

| District / town group | Plants | Capacity (MLD) | Utilised (MLD) |
|---|---:|---:|---:|
| Saharanpur (38 existing + 135 UC + Deoband 20 UC) | 3 | 193.00 | 38.00 |
| Muzaffarnagar (2×32.5 + 22 + 10) | 4 | 97.00 | 74.25 |
| Shamli (40 + 5 + 5 + 10, all UC) | 4 | 60.00 | — |
| Ghaziabad (incl. Loni, Modinagar) | 11 | 535.00 | 366.87 |
| Noida | 8 | 411.00 | 269.00 |
| Greater Noida | 5 | 179.00 | 122.00 |
| **Total** | **35** | **1,475.00** | **870.12** |

## ⚠️ ID collision with the Yamuna file — read this first

Hindon IDs are `STP-UP-001` … `STP-UP-035` as specified for this
dataset — but the Yamuna file (`data/yamuna/stps.csv`) already
occupies `STP-UP-001` … `STP-UP-040` for **different** plants.
Hindon `STP-UP-028` is NOT Yamuna `STP-UP-028`. The app must
namespace STP ids by river (or the Hindon ids must be remapped at
wiring time). The overlap table below maps each shared plant to its
Yamuna row id; do not join the two files on `id` alone.

**Wiring remap (4 Dec 2026):** the Hindon ids were remapped to
`STP-HIN-001` … `STP-HIN-035` in `stps.csv`, `stps.geojson` and
`stp_budgets.csv`, because the app keys plant budgets by id globally
(`state.stpBudgetById`) and Yamuna already occupies `STP-UP-001` …
`STP-UP-040`. The mapping table below still shows the build-time
`STP-UP-` ids in the Hindon column — add the `HIN` prefix to read
the live ids. Yamuna ids in the right-hand column are unchanged.
(Caveat: the build scripts in `work/` still emit `STP-UP-` ids;
re-running them would revert the remap.)

## Sources

- CPCB National Inventory of Sewage Treatment Plants, March 2021,
  Uttar Pradesh annexure (pp. 162–167) — capacity, utilisation
  ranges, technology, commissioning year, single compliance flag.
  File: `raw/cpcb_inventory_2021.pdf` (copy of the Sabarmati raw
  file). **Primary where it disagrees with other sources on
  capacity/technology.**
- UPPCB affidavit in NGT OA 859/2022, 31-Oct-2026 — joint CPCB–UPPCB
  inspection of 20 Hindon-basin STPs, Sep–Oct 2026 (8 non-compliant,
  with outlet values), and the 13 Water Act s.43 complaints.
  File: `raw/uppcb_affidavit_oa859_20261031.pdf` (+ `.txt`).
  Scanned pages of the affidavit (verification page, 13.08.2024
  impleadment order in Complaint Case 03/2024) are in
  `raw/affidavit_scans/`.
- CPCB report in OA 512/2024 (filed 09-Jul-2024), "Pollution Source
  Mapping of River Hindon and its Tributaries", Ch. 6 — 15 STPs
  monitored Nov 2022 (759.5 MLD), Tables 28–35, per-plant NGT
  compliance for Ghaziabad, Saharanpur and Muzaffarnagar. Read via
  the CPCB reply in OA 1338/2024, 17-Mar-2025.
  File: `raw/cpcb_reply_oa1338_20240317.pdf` (+ `.txt`).
- CPCB Status Report in OA No. 06/2012 (NGT), Dec 2023 — per-plant
  NGT/MoEFCC flags for the Ghaziabad and Noida plants. This is the
  same source the Yamuna dataset uses for those plants.
- JJM UP portal (jjm.up.gov.in), "Existing STP Details" per district,
  fetched 27 Nov 2026 — river field (Harnandi (Hindon) / Kali West),
  effluent actuals vs design, capacity, utilisation, maintaining
  agency. Files: `raw/jjm_ghaziabad.html`, `raw/jjm_saharanpur.html`,
  `raw/jjm_muzaffarnagar.html`, `raw/jjm_gbn_noida.html`,
  `raw/jjm_gbn_gnoida.html`.
- UP Jal Nigam, "Weekly Progress of Namami Gange Ongoing Projects"
  (JJM UP portal), updated 23-Nov-2026 — the 6 under-construction
  NMCG projects (sanction, contractor, dates, progress).
  Files: `raw/jjm_weekly_progress.html`,
  `raw/jjm_weekly_hindon_rows.txt`.
- NGT order 25 Nov 2022 in OA 859/2022 (indiankanoon) — drain
  routing: drains from Saharanpur, Muzaffarnagar, Shamli and
  Ghaziabad meet the Hindon; Meerut drains meet the Kali-East;
  Baghpat drains meet the Yamuna.

## The joint CPCB–UPPCB inspection, Sep–Oct 2026 — the 8 non-compliant plants

A joint CPCB–UPPCB committee inspected 20 STPs across the Hindon
basin (samples 22 Sep–13 Oct 2026, analysed for BOD, COD, TSS and
faecal coliform). Eight were categorised non-compliant with the
MoEFCC notification of 13.10.2017. All eight are in Saharanpur,
Ghaziabad and Muzaffarnagar. Their outlet values, as tabulated in
para 9 of the UPPCB affidavit (Annexure-2 table):

| # | Plant | Sampled | pH | BOD | COD | TSS | FC | TC |
|---|---|---|---|---|---|---|---|---|
| 1 | 38 MLD, Mahilpur Road, Saharanpur | 22.09.2026 | 7.51 | 25 | 184 | 45 | 690 | 420 |
| 2 | 56 MLD, Trans Hindon, Indirapuram, Ghaziabad | 07.10.2026 | 7.66 | 22 | 82 | 39 | 830 | 3,400 |
| 3 | 56 MLD (UPGNN), Indirapuram, Ghaziabad | 13.10.2026 | 7.62 | 8 | 48 | 10 | 400 | 2,200 |
| 4 | 70 MLD, UASBR, Dundahaida (Dundahera), Vijay Nagar, Ghaziabad | 13.10.2026 | 7.56 | 26 | 88 | 45 | 610 | 4,900 |
| 5 | 32.5 MLD, near A2Z Garbage Plant, Kidwai Nagar, Muzaffarnagar | 08.10.2026 | 7.34 | 8 | 32 | 16 | 700 | 2,200 |
| 6 | 32.5 MLD, Nagar Palika Parishad, Kidwai Nagar, Muzaffarnagar | 08.10.2026 | 7.52 | 22 | 76 | 32 | 910 | 2,400 |
| 7 | 10 MLD, Budhana, Muzaffarnagar | 08.10.2026 | 7.59 | 8 | 36 | 16 | 360 | 2,000 |
| 8 | 22 MLD, Shahwali, Muzaffarnagar | 08.10.2026 | 7.70 | 8.2 | 36 | 14 | 480 | 1,700 |

Units: BOD/COD/TSS mg/l; FC/TC MPN/100 ml. (Plant #5 is the NEW
32.5 MLD Kidwai Nagar plant — its BOD/COD/TSS match the JJM Nov 2026
actuals for the UPJN(R) plant exactly; plant #6 is the OLD WSP/OP
plant. See "Per-plant trace".)

**The other 12 inspected plants are NOT named in the filed
affidavit.** The index lists Annexure-2 as "the analysis reports of
the 20 STPs", but the copy filed on greentribunal.gov.in contains
only the MoEFCC 13.10.2017 notification as Annexure-2 (pp. 2275–
2282) — the 20 lab reports themselves are not in it, and the
scanned pages (pp. 10–24) are the affidavit verification and the
Annexure-1 impleadment papers, not lab reports. No plant in this
dataset is therefore graded "compliant" on the basis of the Sep–Oct
2026 inspection; the 12 are unknown, and the compliance flags for
plants outside the 8 come from the older dated sources below.

### How compliance was graded — read this before using the flags

Standards applied: NGT 2019 norms (BOD 10, COD 50, TSS 20, TN 10,
TP 1, faecal coliform 230 MPN/100 ml as the discharge norm cited by
CPCB) vs MoEFCC notification 13.10.2017 (BOD 30, TSS <100, faecal
coliform <1,000, pH 6.5–9.0 for non-metro areas; no COD or total
coliform limit). Four evidence groups, in priority order:

1. **The 8 named in the Oct 2026 affidavit → ngt "False" AND
   moefcc "False"**, `inspection_date` = sampling date. This follows
   the affidavit's own categorisation and the Sabarmati convention
   (a source "Non Compliance" flag maps to both False).
2. **15 plants graded per-parameter by the CPCB Dec 2023 status
   report → those flags**, `inspection_date` 2023-06 (Noida) /
   2023-12 (Ghaziabad). These are the same flags the Yamuna file
   carries for the 18 shared plants, so the two files agree.
3. **6 remaining operational plants (Greater Noida 5 + Modinagar
   20) → moefcc "True", ngt "" (null).** Their only dated evidence
   is the JJM portal's Nov 2026 "Compliant" flag, which is judged
   against MoEFCC-2017-style design standards (BOD <30, COD <250,
   TSS <50, FC <1,000). Meeting that looser standard cannot prove
   NGT compliance, so NGT is left null — the Sabarmati mapping.
4. **6 under-construction plants → both flags null.**

Result: NGT fail 23 / meet 0 / not assessed 12; MoEFCC fail 19 /
meet 10 / not assessed 6. **Zero plants are shown as meeting NGT
norms.** That is partly a data artefact (group 3's NGT status is
ungraded, and group 1's NGT failure is robust), not a finding that
no plant in the basin meets NGT norms.

### The grading tension on the 8 — stated plainly

A per-parameter check of the 8 against the MoEFCC 2017 notification
itself (BOD 30 / TSS <100 / FC <1,000) would **pass all eight**:
the highest BOD is 26, the highest TSS 45, the highest FC 910.
What fails is **total coliform** (1,700–4,900 MPN/100 ml) — for
which the notification prescribes **no limit** — and, against NGT
2019 norms, faecal coliform (360–910 vs the 230 norm) plus BOD/COD
in 4 of the 8 (BOD 22–26 and COD 76–184 in plants 1, 2, 4, 6).
The affidavit nevertheless categorises all 8 as "non-complying with
the standards in accordance to the MoEF&CC notification dated
13.10.2017", and press coverage of the affidavit notes the same
point (UPPCB sets no total-coliform limit; the MoEFCC FC limit is
<1,000). The flags in this file follow the affidavit's
categorisation; the per-parameter values above are preserved here
and in each plant's `source` field so the tension is checkable.
The NGT failure, by contrast, is robust on the measured values:
every one of the 8 exceeds the NGT faecal-coliform norm of 230.

### Other vintage conflicts (all recorded, none silently resolved)

- **Govindpuram and Bapudham (Ghaziabad):** CPCB Nov 2022
  (OA 512/2024 report, Tables 29) calls both "Complying" against
  NGT standards; CPCB Dec 2023 calls both ngt False / moefcc True.
  This file uses Dec 2023 (fresher, per-parameter). JJM Nov 2026
  calls both "Compliant" (MoEFCC-style design standards) — that
  agrees with the moefcc True, not with the NGT flag.
- **JJM portal vs CPCB Dec 2023:** JJM Nov 2026 flags every
  operational Ghaziabad/Noida plant "Compliant", while the Dec 2023
  lab-based assessment fails 11 of those 15 on NGT and 11 on
  MoEFCC. JJM is self-reported portal data (operator-entered
  monthly values); the Dec 2023 flags are retained here as the
  lab-based assessment, and the JJM flag is noted per plant.
- **JJM portal changed its own values between crawls:** e.g. Morty
  was "Non-Compliant" in the 29-Oct-2026 crawl and "Compliant" in
  the 20-Nov-2026 crawl; Vijaynagar utilisation 70.00 → 79.82 MLD;
  Indirapuram 56 MLD utilisation 56.00 → 59.73 MLD. Values in this
  file are the 20/24-Nov-2026 fetch.
- **Shahwali 22 MLD:** JJM Nov 2026 flags it "Compliant" although
  its FC actual (240) exceeds its own design limit (<230). The Oct
  2026 inspection found it non-compliant (FC 480, TC 1,700); the
  inspection governs here.
- **Utilisation above capacity (as published, not capped):**
  Indirapuram 74 MLD 76.18/74, Trans-Hindon 56 MLD 59.73/56,
  Dudahaida 56 MLD 56.86/56, Dundahera 70 MLD 79.82/70 — the JJM
  portal reports these plants treating more than their design
  capacity. Recorded as published.

## Overlap with the Yamuna file (data/yamuna/stps.csv, read-only)

18 of the 35 Hindon plants sat in the Yamuna file. All 18
are genuinely Hindon-basin plants — the JJM portal lists their
river as "Harnandi (Hindon)" — so all 18 are kept here, with their
Yamuna row ids:

| Hindon id | Plant | Yamuna id |
|---|---|---|
| STP-UP-012 | Indirapuram 74 MLD | STP-UP-028 |
| STP-UP-013 | Indirapuram Trans-Hindon 56 MLD | STP-UP-029 |
| STP-UP-014 | Indirapuram GDA 56 MLD | STP-UP-030 |
| STP-UP-015 | Dudahaida Vijay Nagar 56 MLD | STP-UP-032 |
| STP-UP-016 | Dudahaida Vijay Nagar 70 MLD | STP-UP-031 |
| STP-UP-017 | Govindpuram 56 MLD | STP-UP-034 |
| STP-UP-018 | Morty 56 MLD | STP-UP-033 |
| STP-UP-019 | Loni Sadullabad 30 MLD | STP-UP-036 |
| STP-UP-020 | Bapudham 56 MLD | STP-UP-035 |
| STP-UP-021 | Tronica City Loni 5 MLD | STP-UP-037 |
| STP-UP-023 | Sector 50 25 MLD, Noida | STP-UP-016 |
| STP-UP-024 | Sector 50 34 MLD, Noida | STP-UP-015 |
| STP-UP-025 | Sector 123 35 MLD, Noida | STP-UP-020 |
| STP-UP-026 | Sector 123 80 MLD, Noida | STP-UP-019 |
| STP-UP-027 | Sector 168 50 MLD, Noida | STP-UP-021 |
| STP-UP-028 | Sector 168 100 MLD, Noida | STP-UP-022 |
| STP-UP-029 | Sector 54 33 MLD, Noida | STP-UP-017 |
| STP-UP-030 | Sector 54 54 MLD, Noida | STP-UP-018 |

The other 17 Hindon plants (Saharanpur 3, Muzaffarnagar 4, Shamli 4,
Modinagar, Greater Noida 5) are NOT in the Yamuna file. The Yamuna
file was edited 2026-12-06: the 17 confirmed duplicates were removed from it (see `data/yamuna/stps_NOTES.md`, "Deduplication, 6 December 2026"); only the unconfirmed Ankur Vihar / Loni Sadullabad pair (STP-UP-036 vs STP-HIN-019) remains double-listed. This table is the audit trail for the 17 removed Yamuna ids.

Cross-file discrepancies found while checking the overlap (Hindon
file follows the CPCB Mar 2021 inventory as primary):

- **Govindpuram capacity (resolved 2026-12-06):** an earlier version of the Yamuna file listed 26 MLD; CPCB inventory
  Mar 2021, CPCB Dec 2023 status report and JJM Nov 2026 all
  say 56 MLD, and the Yamuna row read 56.0 MLD before it was removed in the dedupe — no discrepancy remains. Hindon file uses 56 MLD.
- **Loni Sadullabad 30 MLD technology:** Yamuna file "MBR"; CPCB
  inventory Mar 2021 "M.B.B.R". Hindon file uses MBBR (inventory
  primary). The plant was "Not Operational" in Mar 2021 and is
  operational in JJM Nov 2026 (19.3 MLD utilised).
- **Utilisation vintage:** the Yamuna file's utilisation is Dec 2023
  (Noida) / 2023-12 (Ghaziabad); Hindon uses JJM Nov 2026. Same
  plants, fresher utilisation here (e.g. Kasna is not in the Yamuna
  file at all; Noida Sector-123 80 MLD utilised 30.0 in Dec 2023 vs
  62.0 in Nov 2026).

## Per-plant trace

| Hindon id | Plant | Capacity source | Utilisation source | Compliance source | Technology source |
|---|---|---|---|---|---|
| STP-UP-001 | Mahilpur Road 38, Saharanpur | CPCB inv. 2021 | JJM Nov 2026 (38.00) | Affidavit Oct 2026 (#1) | CPCB inv. 2021 (UASB) |
| STP-UP-002 | Saharanpur New 135 | UPJN weekly table | — (UC) | — (UC) | not published |
| STP-UP-003 | Deoband 20 | UPJN weekly table | — (UC) | — (UC) | UPJN weekly table (SBR) |
| STP-UP-004 | Kidwai Nagar WSP 32.5, Muzaffarnagar | CPCB inv. 2021 | JJM Nov 2026 (32.50) | Affidavit Oct 2026 (#6) | CPCB inv. 2021 (OP) |
| STP-UP-005 | Kidwai Nagar New 32.5, Muzaffarnagar | Affidavit Oct 2026; JJM Nov 2026 | JJM Nov 2026 (20.25) | Affidavit Oct 2026 (#5) | not published |
| STP-UP-006 | Shahwali 22 | Affidavit Oct 2026; JJM Nov 2026 | JJM Nov 2026 (21.50) | Affidavit Oct 2026 (#8) | not published |
| STP-UP-007 | Budhana 10 | Affidavit Oct 2026; CPCB Jul 2024 | — (unpublished) | Affidavit Oct 2026 (#7) | not published |
| STP-UP-008 | Shamli 40 | UPJN weekly table | — (UC) | — (UC) | UPJN weekly table (SBR) |
| STP-UP-009 | Banat 5 | UPJN weekly table | — (UC) | — (UC) | UPJN weekly table (SBR) |
| STP-UP-010 | Bantikhera and Babri 5 | UPJN weekly table | — (UC) | — (UC) | UPJN weekly table (SBR) |
| STP-UP-011 | Thanabhawan 10 | UPJN weekly table | — (UC) | — (UC) | UPJN weekly table (SBR) |
| STP-UP-012 | Indirapuram 74, Ghaziabad | CPCB inv. 2021 | JJM Nov 2026 (76.18) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-013 | Indirapuram Trans-Hindon 56 | CPCB inv. 2021 | JJM Nov 2026 (59.73) | Affidavit Oct 2026 (#2) | CPCB inv. 2021 (UASB) |
| STP-UP-014 | Indirapuram GDA 56 | CPCB inv. 2021 | JJM Nov 2026 (18.50) | Affidavit Oct 2026 (#3) | CPCB inv. 2021 (SBR) |
| STP-UP-015 | Dudahaida Vijay Nagar 56 | CPCB inv. 2021 | JJM Nov 2026 (56.86) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-016 | Dudahaida Vijay Nagar 70 | CPCB inv. 2021 | JJM Nov 2026 (79.82) | Affidavit Oct 2026 (#4) | CPCB inv. 2021 (UASB) |
| STP-UP-017 | Govindpuram 56 | CPCB inv. 2021 (56, not 26) | JJM Nov 2026 (15.00) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-018 | Morty 56 | CPCB inv. 2021 | JJM Nov 2026 (27.90) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-019 | Loni Sadullabad 30 | CPCB inv. 2021 | JJM Nov 2026 (19.30) | CPCB Dec 2023 | CPCB inv. 2021 (MBBR) |
| STP-UP-020 | Bapudham 56 | CPCB inv. 2021 | JJM Nov 2026 (1.50) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-021 | Tronica City Loni 5 | CPCB inv. 2021 | JJM Nov 2026 (4.50) | CPCB Dec 2023 | CPCB inv. 2021 (MBR) |
| STP-UP-022 | Modinagar 20 | JJM Nov 2026 | JJM Nov 2026 (7.58) | JJM Nov 2026 (Compliant) | not published |
| STP-UP-023 | Sector 50 25, Noida | CPCB inv. 2021 | JJM Nov 2026 (16.00) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-024 | Sector 50 34, Noida | CPCB inv. 2021 | JJM Nov 2026 (32.00) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-025 | Sector 123 35, Noida | CPCB inv. 2021 | JJM Nov 2026 (17.00) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-026 | Sector 123 80, Noida | CPCB Dec 2023; JJM Nov 2026 | JJM Nov 2026 (62.00) | CPCB Dec 2023 | CPCB Dec 2023 (SBR) |
| STP-UP-027 | Sector 168 50, Noida | CPCB inv. 2021 | JJM Nov 2026 (19.00) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-028 | Sector 168 100, Noida | CPCB Dec 2023; JJM Nov 2026 | JJM Nov 2026 (65.00) | CPCB Dec 2023 | CPCB Dec 2023 (SBR) |
| STP-UP-029 | Sector 54 33, Noida | CPCB inv. 2021 | JJM Nov 2026 (14.00) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-030 | Sector 54 54, Noida | CPCB inv. 2021 | JJM Nov 2026 (44.00) | CPCB Dec 2023 | CPCB inv. 2021 (SBR) |
| STP-UP-031 | Kasna 137, Greater Noida | CPCB inv. 2021 | JJM Nov 2026 (95.00) | JJM Nov 2026 (Compliant) | CPCB inv. 2021 (SBR) |
| STP-UP-032 | Ecotech-2 15, Greater Noida | JJM Nov 2026 | JJM Nov 2026 (10.00) | JJM Nov 2026 (Compliant) | not published |
| STP-UP-033 | Ecotech-3 20, Greater Noida | JJM Nov 2026 | JJM Nov 2026 (12.00) | JJM Nov 2026 (Compliant) | not published |
| STP-UP-034 | Badalpur 2, Greater Noida | JJM Nov 2026 | JJM Nov 2026 (2.00) | JJM Nov 2026 (Compliant) | not published |
| STP-UP-035 | YEIDA 5, Greater Noida | JJM Nov 2026 | JJM Nov 2026 (3.00) | JJM Nov 2026 (Compliant) | not published |

Notes on the trace:

- **Muzaffarnagar's two 32.5 MLD plants.** The CPCB inventory
  (Mar 2021) lists only one 32.5 MLD Muzaffarnagar STP (2002, OP,
  utilised 2.0 MLD, "Partially Comply", discharging to the Kali
  West). The second 32.5 MLD plant is post-2021: JJM lists it under
  UPJN(R) with NGT-norm design values (BOD <10, COD <50, TSS <20,
  FC <230), "STP completed". The Oct 2026 affidavit samples both.
  The old plant is the "Nagar Palika Parishad" one (affidavit #6);
  the new plant is the "near A2Z Garbage Plant" one (affidavit #5)
  — matched by BOD/COD/TSS (8/32/16), which equal the new plant's
  JJM Nov 2026 actuals exactly.
- **Kali West is a Hindon tributary.** The CPCB Jul 2024 report
  (Ch. 6) names Krishni and West Kali as the Hindon's two major
  tributaries, and the Oct 2026 affidavit counts the Muzaffarnagar
  plants (which discharge to the Kali West) among the 20 Hindon-basin
  STPs. That is why they are in this dataset although JJM lists
  their river as "Kali West".
- **Budhana 10 MLD** was "under construction" in the CPCB Jul 2024
  report (Nov 2022–Mar 2023 monitoring) and is absent from the JJM
  Nov 2026 existing-STP list for Muzaffarnagar, yet the Oct 2026
  joint inspection sampled its outlet — so it was treating sewage by
  Oct 2026. Coded operational on the strength of the outlet sample,
  with no utilisation figure (none published).
- **Shamli district plants** are NMCG under-construction projects;
  their receiving water is not individually published. They are
  included because Shamli is in the OA 859/2022 Hindon district set
  and the NGT's 2022 order routes Shamli drains to the Hindon
  (Banat/Bantikhera/Babri/Thanabhawan drain via the Shamli/Krishni/
  Kali-West system into the Hindon). The individual outfall is
  stated as unpublished, not assumed.
- **Noida "50 MLD Sector-50"** is JJM's name for the 34 MLD plant
  (capacity 34.00 in the JJM table itself); the Yamuna file lists it
  as "Sector 50, 34.0 MLD".
- **Operator names:** only two are published — Saharanpur 38 MLD
  and Muzaffarnagar old 32.5 MLD are "in O&M under one city one
  operator, operated by Wa Tech Wabag" (JJM remarks, Nov 2026).
  No operator is published for the other 33 plants. (The CSV schema
  has no operator column; this is recorded here only.)

## Plants checked and EXCLUDED (with reasons)

- **Meerut city STPs** (14 plants in the CPCB inventory, incl.
  Garh Road 72 MLD, Lohia Nagar 10, Ganga Nagar 10, Modipuram 5,
  etc.) — JJM lists their river as "Kali" and the NGT's 2022 order
  routes Meerut drains to the Kali-East (a Ganga tributary), not the
  Hindon. Excluded. The new Meerut 220 MLD HAM project (Rs 369.74
  crore, Meerut STP Pvt. Ltd., completion Dec 2025) is likewise a
  Kali project, not a Hindon one — see `stp_budgets_NOTES.md`.
- **Siddharth Vihar 21.5 MLD, Ghaziabad** — JJM lists its river as
  Yamuna, not Harnandi. Excluded (it is a Yamuna-side plant).
- **Baghpat district** — no STP found in any source; the NGT's 2022
  order routes Baghpat drains to the Yamuna, not the Hindon.
- **Hapur 6 MLD** (new NMCG DBOT project, sanction Rs 49.06 crore)
  and **Pilkhuwa 3 MLD / Garhmukteshwar 6 + 3 MLD** (CPCB inventory)
  — no published link to the Hindon; Hapur is outside the OA 859
  Hindon district set and its drains run to the Ganga system.
  Excluded.
- **Gulaothi 10 MLD, Bulandshahr** (NMCG DBOT, sanction Rs 50.98
  crore) — different river system. Excluded.

## District picture — reconciliation against NGT filings

The task brief cites NGT filings as: Saharanpur 137.89 MLD
generation vs 38 MLD capacity; Ghaziabad 480 MLD vs 531.5 MLD;
Gautam Buddh Nagar 171 MLD vs 287 MLD. Against this dataset's
plant-level sums:

- Saharanpur: existing capacity 38 MLD matches exactly; generation
  137.89 MLD is a filing figure (gap 99.89 MLD before the 135 MLD
  plant completes).
- Ghaziabad: the brief's 480 MLD equals the CPCB Jul 2024 report's
  8 monitored Ghaziabad plants exactly (Table 28) — it may be that
  figure rather than generation. This dataset's Ghaziabad capacity
  is 535 MLD (480 + Loni 30 + Modinagar 20 + Tronica 5), i.e.
  **3.5 MLD above the brief's 531.5 MLD**; the 3.5 MLD difference
  is unexplained in the sources read and is flagged, not adjusted.
- Gautam Buddh Nagar: this dataset's capacity is 590 MLD
  (Noida 411 + Greater Noida 179), far above the brief's 287 MLD.
  The 287 MLD figure could not be reconciled to any plant subset
  in the sources read (the CPCB Jul 2024 monitored subset is
  Noida 35 + Greater Noida 174 = 209 MLD). Flagged as
  unreconciled; the plant rows are all individually sourced.
- Basin totals from the filings: CPCB Jul 2024 (Nov 2022
  monitoring) — 15 STPs, 759.5 MLD, utilised 495.4 MLD. A state
  report quoted in the NGT order of 24.01.2025 (OA 512/2024, as
  reproduced in the CPCB reply in OA 1338/2024) — sewage generation
  943.63 MLD, gap 155.68 MLD, 19 STPs at 921.0 MLD. Neither matches
  this dataset's 35 STPs / 1,475 MLD (29 operational / 1,260 MLD),
  because the filing counts are older/narrower (they predate the
  Greater Noida Ecotech plants, the second Muzaffarnagar 32.5, the
  Shamli projects and the Noida 80/100 MLD plants as a set). The
  plant-level list here is the auditable figure; the filing
  aggregates are quoted for context, not adopted.

## Coordinates

Before the satellite pass below, all 35 points were **town centroids**
(`coord_accuracy: "town-centroid"`), geocoded via Nominatim
27 Nov 2026 (`work/geocode_results.json`). No plant-site coordinates
are published for any Hindon STP; the verified sites below come from
satellite imagery, not a published coordinate. Plants in the same town share a
centroid; the site's marker-spread logic separates them on the map.
Exceptions: **Bantikhera** has no Nominatim entry, so the
Bantikhera-and-Babri plant is plotted at **Babri** (29.4925426,
77.4280357), the co-served village, and the display name says so.
Name variants seen in sources: Dundahera/Dundahaida/Dudahaida
(same Vijay Nagar plants); Shahwali/Sahawali; Mahilpur/Malahipur
(Saharanpur 38 MLD); Sadullabad/Sadulabad (Loni 30 MLD).

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **14 of 35 plants
are now plotted at their actual sites**
(`coord_accuracy: "satellite-verified"`, 889.50 of 1,475.00 MLD,
60.3% of capacity). All 14 are MEDIUM confidence: the campus is
positively identified on satellite imagery, but co-located units
within a campus are not separately attributable, so each campus's
plants share one campus-centroid point.

- **Indirapuram campus (28.6500, 77.3761)** — STP-HIN-012 (74 MLD SBR), STP-HIN-013 (56 MLD UASB), STP-HIN-014 (56 MLD SBR). Large walled compound east of the Hindon: dark rectangular SBR basins, two large green maturation ponds, round clarifier; CSE India page gives the Indirapuram 56 MLD SBR plant at 28°39'2"N 77°22'34"E, landing inside the compound.
- **Dudahaida / Vijay Nagar campus (28.6284, 77.4294)** — STP-HIN-015 (56 MLD SBR), STP-HIN-016 (70 MLD UASB). Large tree-screened compound south of Crossings Republik: two gridded rectangular basin blocks + two large dark-green ponds.
- **Morti campus, Noor Nagar (28.7045, 77.4000)** — STP-HIN-018 (56 MLD SBR). Compact walled compound in farmland by the Hindon: 4 dark rectangular SBR basins (2x2) + small round tank; place pin "Noor Nagar Morti Sewage Treatment Plant" lands on the basins.
- **Noida Sector 54 campus (28.5967, 77.3594)** — STP-HIN-029 (33 MLD SBR), STP-HIN-030 (54 MLD SBR). Wooded compound off Maharaja Agrasen Marg: two sub-clusters, 4 dark rectangular SBR basins + lagoon + round clarifier above, 4 basins below; two-phase (2009 + 2013) build.
- **Noida Sector 123 campus (28.5944, 77.4084)** — STP-HIN-025 (35 MLD SBR), STP-HIN-026 (80 MLD SBR). Two adjacent treatment compounds ~250 m apart: upper 6 dark rectangular SBR basins + round clarifier (28.5953, 77.4077), lower 4 basins (28.5934, 77.4091); shared campus midpoint used.
- **Noida Sector 168 campus (28.4877, 77.4083)** — STP-HIN-027 (50 MLD SBR), STP-HIN-028 (100 MLD SBR). Large walled campus beside Chhaprauli Bangar village: two basin groups (4-5 long dark rectangular SBR basins NW + 4 SE) + admin buildings.
- **Kasna campus (28.4426, 77.5409)** — STP-HIN-031 (137 MLD SBR). 4 dark SBR basins (~180x150 m) in Kasna industrial area; Google Maps "Stp 137 Mld" place pin lands on the footprint.
- **Kidwai Nagar WSP (29.4541, 77.6876)** — STP-HIN-004 (32.5 MLD OP). Large rectangular oxidation-pond complex (3 dark-water cells + 1 dry cell) at Muzaffarnagar's western edge by the Kali West.

Not verified (21 plants — coords left as town centroids, reason in each row's `notes`):
- **Ghaziabad:** Govindpuram 56 (no footprint found; place pin lands on park/sports ground), Bapudham 56 (no footprint in 3 wide frames; only 1.50 MLD utilised of 56 MLD, may be dormant).
- **Noida:** Sector 50 25 + 34 (no footprint found; sector fully built-up residential).
- **Greater Noida:** Ecotech-2 15 + Ecotech-3 20 (no footprint found in Ecotech-II/III searches); Badalpur 2 (packaged unit, no distinct footprint); YEIDA 5 (constructed wetland at Jewar, no visible footprint — see flag below).
- **Northern towns:** Saharanpur Mahilpur Road 38 (no footprint found; ESDDR puts it at Praduman Nagar, no footprint there either); Kidwai Nagar New 32.5 (no second footprint adjacent to the WSP campus); Shahwali 22 (no footprint at Sahawali village); Budhana 10, Loni Sadullabad 30, Modinagar 20 (no footprint found); Tronica City Loni 5 (packaged MBR unit, no distinct footprint; textile CETP nearby would make identity ambiguous).
- **Under construction (6):** Saharanpur New 135, Deoband 20, Shamli 40, Banat 5, Bantikhera and Babri 5, Thanabhawan 10 — no construction footprint found for any; Banat/Bantikhera/Thanabhawan per JJM-UP Sep 2026 have no basins built yet.

Flags (data decisions for the user, not fixed in this pass):
- **YEIDA 5 MLD (STP-HIN-035) is at Jewar, not Greater Noida** — IIETA papers cite it as "5 MLD STP JEWAR"; Jewar is ~30 km south on the Yamuna Expressway. Its Greater Noida town-centroid is wrong; re-attribution to Jewar is a data decision.
- **Shahwali 22 MLD (STP-HIN-006) is at village Sahawali**, ~3 km south of Muzaffarnagar city (RERA coords 29.436059, 77.715567); town attribution wrong.
- **Kidwai Nagar double-row question:** two 32.5 MLD rows (WSP + new) but only one visible footprint; docs confirm the second plant was built and completed ~2024, but it is not confirmed co-located with the WSP.
- **Town centroids badly wrong** (confirmed on imagery, per protocol §6 left as-is): Saharanpur ~5 km north of the city; Shamli ~3.8 km NW of real Shamli; Deoband ~3.4 km north of real Deoband; Budhana ~1.6 km SE of the town; Muzaffarnagar ~2.5 km SE of the city; Ghaziabad centroid ~14–16 km north of the Indirapuram/Dudahaida campuses.
- **Govindpuram technology mismatch:** Hindon file lists 56 MLD SBR; a Govt. of UP / NGT table lists "Govindpuram 2012 UASB 56". Worth a data check.
- **Indirapuram / Vasundhara confusion:** utilityradar claims the Trans-Hindon 56 UASB plant is in Vasundhara, west of the Hindon; no treatment footprint exists west of the river. Treat any future "Vasundhara STP" as the same Indirapuram campus, not a separate plant.
- **Ecotech-2 naming conflict:** NGT filing lists the 15 MLD plant at "Knowledge Park-III", Water Digest/NCRPB say "Ecotech-II" — same plant under two names or a location discrepancy.
- **Sector 168 capacity wording:** a news article says the plant was "raised from 50 to 100 MLD"; NMCG MPR Sep 2024 and JJM list 50 MLD (2009) and 100 MLD (2022) as separate operational entries, and the campus visibly has two basin groups — both rows stand.

## Gaps — what is genuinely unpublished

- **No per-plant effluent values** (BOD/COD/TSS/FC/TC) except the 8
  plants in the Oct 2026 affidavit table above. No TN or TP value
  for any plant anywhere.
- **No operator names** for 33 of 35 plants (only the two Wabag
  O&M plants, above).
- **No per-plant budget, contractor, award date or overrun figures**
  for the 29 existing plants — see `stp_budgets_NOTES.md`
  (6 of 35 disclosed, all under construction).
- **The 12 inspected-but-compliant plants of Sep–Oct 2026 are
  unnamed** in the filed affidavit copy (see above) — so 12 of the
  20 inspected plants cannot be individually graded from that
  inspection.
- **No existing STP** in Shamli district or Baghpat district (only
  the 4 Shamli projects under construction); no STP row for
  Sardhana (Meerut district) although UPPCB complaint 07/2024
  names its Executive Officer over untreated sewage.
- Technology is blank for 9 plants (Saharanpur New 135, Kidwai
  Nagar New 32.5, Shahwali 22, Budhana 10, Modinagar 20, Ecotech-2
  15, Ecotech-3 20, Badalpur 2, YEIDA 5) — not stated in any source
  read.
- Utilisation is unpublished for Budhana 10 MLD (and, by definition,
  for the 6 under-construction plants).
