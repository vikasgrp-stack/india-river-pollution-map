# Subarnarekha STPs — notes

Built 2026-11-28 (STPs worker, Subarnarekha dataset). Scope: sewage treatment
plants + plant budgets only. `stps.csv` (14 rows) + `stps.geojson`,
`stp_budgets.csv` (14 rows, 1:1 join on `stp_id`), build script
`work/build_stps_subarnarekha.py`, geocoding `work/geocode_subarnarekha.json`.

## Headline numbers (recomputed by the build script, not typed here)

- **14 rows, 27 physical plants with a known count, 532.02 MLD total capacity**
  (the Ranchi 265 MLD scheme's plant count is not published, so the physical
  count is a lower bound — see judgement call #7)
  - Operational: 3 rows / 89.02 MLD (Ranchi 13 + 4.8, Jamshedpur 71.22)
  - Under trial run: 2 rows / 53 MLD (Ranchi Zone-1 37, Ranchi Smart City 16)
  - Under construction: 1 row / 36 MLD (Adityapur, 4 plants)
  - Proposed: 8 rows / 354 MLD (Ranchi 265, Mango 24.8 + 1.2, Jamshedpur 44,
    Jugsalai 5, Chaibasa 7, Chakradharpur 6, Saraikela 1)
- By town: Ranchi 5 rows / 335.8 MLD; Jamshedpur 2 rows / 115.22 MLD;
  Adityapur 1 row / 36 MLD; Mango 2 rows / 26 MLD; Jugsalai 1 / 5 MLD;
  Chaibasa 1 / 7 MLD; Chakradharpur 1 / 6 MLD; Saraikela 1 / 1 MLD.
  **All 14 rows are in Jharkhand.** No municipal STP row exists for any
  West Bengal or Odisha town on the river (see "Excluded").
- Utilised: **69.98 MLD across the 3 operational rows — 78.6% of the 89.02 MLD
  operational capacity.** All three utilised figures are *derived* from
  published percentages (100% / 80%), not published MLD — see "Derived
  utilisation" below. Including the trial-run Ranchi Zone-1 plant (5.92 MLD
  derived from 16%), total utilised with a published basis is **75.90 MLD**.
- **NGT: 0 meet / 0 fail / 14 not assessed. MoEFCC: 0 meet / 0 fail / 14 not
  assessed.** No per-plant effluent lab value is published for any
  Subarnarekha STP in any source read, so nothing is graded. The MPR's
  self-reported "Yes/Yes" flags are recorded as an artefact below, not as
  grades — this is the rule the task set, and it overrides the Damodar
  file's MoEFCC-True-on-flag precedent.
- Budgets: **1 of 14 disclosed** (Adityapur Rs 255.15 crore, scheme total —
  see `stp_budgets_NOTES.md`).

## The finding: the basin's biggest city reports 71 MLD of STP capacity and treats none of its own sewage

Jamshedpur is the contradiction this file is built around. The Jul-Aug 2026
MPR counts **3 STPs totalling 71.22 MLD at 80% utilisation** for Jamshedpur —
on paper, 56.98 MLD treated. But the NGT's own record (OA 144/2023/EZ order,
03.10.2024, quoting the compliance report) says the Jamshedpur Notified Area
Committee's **18 drains discharge 122.05 MLD, all of it untreated**, and that
its one 45 MLD STP plus 11 PSTPs (4.8 MLD) "are not functioning". Mango
(30.24 MLD, 9 drains) had **no STP at all**; Jugsalai (5.4 MLD) had none, its
DPR sitting since 2018; Adityapur discharged 11 of 14 MLD untreated; Kapali's
volumes were never even calculated; Musabani had no plant and no plan.

Both statements can be partly true at once, and the NOTES keep them apart
rather than picking one: the 71.22 MLD is a JSPCB aggregate of (mostly) Tata
Steel / JUSCO township plants — Bara 30 MLD tertiary (2018) and Kharkai
10 MLD secondary (2016) are the two named ones — serving the Tata leasehold
township, while the municipal bodies (JNAC, Mango, Jugsalai) that discharge
to the river have no functioning plant of their own. The 71.22 MLD row is
therefore kept as "operational" per the MPR, with the NGT contradiction
carried in its source string and in judgement call #1 — **do not present the
71.22 MLD as "Jamshedpur's sewage is treated"**. The river-facing fact is
the NGT one: as of the last compliance report, the whole of JNAC's 122.05 MLD
went in untreated.

The rest of the basin is paper too: **354 of the 532.02 MLD (66.5%) is
proposed**, including the entire 265 MLD Ranchi Zones 2–4 scheme (inception
report stage since 2006) and four 1–7 MLD SBM 2.0 plants still at DPR stage.
Only one plant is actually being built — Adityapur's 36 MLD (4 STPs), which
slipped from March 2026 to December 2026 while moving from 72% to 74%.
Ranchi's two "new" plants (37 + 16 MLD) are both still in trial run. The
Odisha stretch (Jaleswar, Balasore) and the West Bengal stretch (Jhargram,
Gopiballavpur) have **no municipal STP at all** — Odisha's own July 2026 MPR
says its only sewered cities are Bhubaneswar, Cuttack, Sambalpur, Rourkela
and Puri, and the other 110 ULBs are FSTP-only by policy.

## Sources (raw files in `raw/`, all with a `stps_` prefix)

| Source | File | Used for |
|---|---|---|
| Jharkhand MPR, Jul-Aug 2026 (NMCG, OA 673/2018) | `stps_jharkhand_mpr_jul-aug2026.pdf` + `.txt` | PRIMARY for 10 rows: existing summary + detail table (Ranchi 13/37/16/4.8, Jamshedpur 71.22), UC table (Adityapur 36, 74%, Dec 2026), proposed table (Ranchi 265, Mango 24.8, Jamshedpur 1.2/0.2/44/0.05), SBM 2.0 Annexure-5 (27 STPs / 113 MLD) |
| Jharkhand MPR, Jan 2026 (NMCG) | `stps_jharkhand_mpr_jan2026.pdf` + `.txt` | Vintage check + cleanest read of SBM Annexure-5 (Chaibasa 7, Jugsalai 5, Chakradharpur 6, Saraikela 1); Adityapur 72%, Mar 2026 |
| Jharkhand MPR, May 2025 (NMCG) | `stps_jharkhand_mpr_may2025.pdf` + `.txt` | Physical plant counts for the grouped rows (Ranchi 8/13 MLD, Ranchi 3/4.8, Jamshedpur 3/71.22, Bokaro 5/32.8, Dhanbad 14/0.64 — 37 STPs total) |
| Jharkhand MPR, Jun 2020 (NMCG) | `stps_jharkhand_mpr_june2020.pdf` + `.txt` | Adityapur 34 MLD SBR + Rs 255.15 crore scheme cost; JUSCO "~58 MLD operational"; Mango/Jamshedpur 2020 baseline (no STP, 33/24 MLD required) |
| CPCB National Inventory of Sewage Treatment Plants, Mar 2021 | `stps_cpcb_inventory_2021.pdf` + `.txt` | Baseline + alternates for every Jharkhand row (Jharkhand annexure, 12 rows); state totals (generation 1,510 MLD, installed 22 MLD, utilised 15 MLD) |
| NGT OA 129/2026 (Pratik Sharma vs State of Jharkhand), OA filed 23.04.2026 | `stps_ngt_oa129_2026_pratik_sharma.pdf` + `.txt` | The 31.5 MLD / Rs 72 crore stalled-project claim (synopsis paras 5–6, citing Avenue Mail 30.03.2026 + Prabhat Khabar 30.03.2026); CPCB inventory extract as Annexure-A1; fish kill 01.04.2026 at Babudih |
| NGT OA 129/2026, IA for additional documents, 15.05.2026 | `stps_ngt_oa_pratik_sharma_2026.pdf` + `.txt` | IA bundle (Dainik Bhaskar 01/04.04.2026, Prabhat Khabar 11.04.2026, OA 200/2014 orders) — context only, no STP row rests on it |
| NGT OA 144/2023/EZ, MA 39/2024 order, 03.10.2024 | `stps_ngt_oa144_2023_order_20241003.txt` (verbatim extract; Indian Kanoon page could not be downloaded — Cloudflare block) | The JNAC/Mango/Jugsalai/Adityapur/Kapali/Musabani compliance-report findings quoted in the order (paras 11–16 of the 11.10.2023 order); 45 MLD STP + 11 PSTPs 4.8 MLD not functioning; Adityapur "36 MLD - 4 STPs" |
| JharkhandInc, "Jharkhand Maps Cleanup Plan for Subarnarekha, Kharkai" (Dec 2025) | `stps_jharkhandinc_cleanup_plan_2025.html` | Assembly-reply reporting: Mango 1.2 MLD Phase One tendering begun; Jamshedpur 44 MLD final DPR submitted |
| SmartUtilities, "Zero Waste Discharge: JUSCO deploys ZLD technology" (Oct 2018) | `stps_smartutilities_jusco_zld_2018.html` | The two named JUSCO plants: Bara 30 MLD tertiary (completed Jul 2018), Kharkai 10 MLD secondary (completed Jul 2016), 500-km sewer network, 10 pumping stations |
| Odisha MPR, Jul 2026 (NMCG, OA 673/2018) | `stps_odisha_mpr_jul2026.pdf` + `.txt` | Exclusion evidence: 12 STPs in 5 sewered cities only (373.50 MLD); Balasore/Jaleswar have no STP (FSTP-only policy for the other 110 ULBs) |
| West Bengal MPR, Dec 2025–Feb 2026 (NMCG, OA 673/2018) | `stps_westbengal_mpr_feb2026.pdf` + `.txt` | Exclusion evidence: no STP for any Paschim Medinipur / Jhargram / Kharagpur town in the existing, under-construction or proposed tables (Kharagpur has a pilot FSTP only) |

Other files in `raw/` (`drains_*`, `industries_*`, `wq_*`) belong to sibling
layers and were not used for this file.

## How compliance was (not) graded — read this before using the flags

**No row is graded on either standard.** No per-plant effluent lab value is
published for any Subarnarekha STP in any source read:

- The Jul-Aug 2026 MPR's detail table marks each listed plant "Yes / Yes"
  for operational and compliance status, and the summary claims "No. of
  Complying STPs: 40, Non-complying STPs: 0" statewide. That is a single
  self-reported flag with no BOD/COD/TSS value behind it. Per the task rule
  it is recorded here as an **artefact, not a grade**: the 40/0 claim sits
  next to the NGT's own finding that JNAC's plants were not functioning at
  all, which is not reconcilable with a 100% compliance claim for the basin.
- CPCB 2021 marks its Ranchi 10 MLD row "complying" — again a flag, not a
  lab value, and for a superseded capacity.
- The only per-plant lab values found anywhere are Tata Steel's own
  Environmental Statement (Form V) 2019-20 township monitoring, as indexed
  from a document mirror: Northern STP (Bara) treated outlet BOD avg 4.65,
  TSS 10.63, COD 35.18 mg/l; Southern STP (Kharkai) BOD avg 6.09, TSS 11.57,
  COD 40.04 mg/l (consent standards BOD 30, TSS 100, COD 250). Those are
  self-reported, six years old, and cover only **two of the three** plants
  inside the grouped 71.22 MLD row — so no grade is recorded for the row.
  They are noted here so a later worker with a fresh JSPCB inspection report
  knows where to look. (The industries worker's Form V FY25 extract covers
  the steel *works* CETP effluent, not the township STPs, and is not used.)

`inspection_date` is blank on every row: no per-plant inspection date is
published for any Subarnarekha STP.

## Derived utilisation figures (flagged, not measured)

The MPRs publish utilisation as a **percentage per town**, not per plant.
Where a town's plants share one published percentage, the row's
`utilised_mld` is derived from that percentage and flagged here (Damodar
precedent):

- Ranchi 13 MLD × 100% = **13 MLD** (detail table, Jul-Aug 2026)
- Ranchi Zone-1 37 MLD × 16% = **5.92 MLD** (detail table, Jul-Aug 2026)
- Jamshedpur 71.22 MLD × 80% = **56.98 MLD** (summary line, Jul-Aug 2026;
  71.22 × 0.8 = 56.976, rounded)
- Ranchi Smart City 16 MLD: no % published → blank. Ranchi 4.8 MLD (3
  plants): no % published → blank. Adityapur is under construction → blank.

If a later source publishes per-plant utilisation in MLD, replace these
derived values and update this note.

## Judgement calls

1. **Jamshedpur 71.22 MLD is one grouped row, kept "operational" — with the
   NGT contradiction attached, not resolved.** The figure is a JSPCB
   aggregate: 3 STPs (May 2025 MPR plant count), 80% utilised, present in
   the MPRs from May 2025 through Jul-Aug 2026. The NGT OA 144/2023 record
   (Oct 2024) says JNAC's own 45 MLD STP + 11 PSTPs (4.8 MLD) were not
   functioning and 122.05 MLD went untreated. The reconciliation adopted
   here: the 71.22 MLD is (mostly) the Tata Steel / JUSCO township system
   (Bara 30 + Kharkai 10 named; the third plant and the remaining ~31 MLD
   are unpublished), which is a different estate from the JNAC municipal
   area the NGT order describes. The row therefore stays "operational" per
   the MPR, but its source string carries the NGT finding verbatim, and the
   headline of this file states the contradiction. Do not smooth it away.
2. **The 45 MLD JNAC STP gets no row of its own.** It exists only in the
   2023 compliance report quoted by the NGT order ("one STP of capacity
   45 MLD ... not functioning"), with no location, technology or operator
   published, and it is plausibly *inside* the 71.22 MLD JSPCB aggregate
   (45 + 4.8 + 21.42 = 71.22 is arithmetically possible but not evidenced).
   Creating a separate 45 MLD row would double-count capacity that may
   already sit inside STP-SUB-005. It is recorded here and in the budgets
   NOTES instead.
3. **The 44 MLD vs 31.5 MLD Jamshedpur proposals are kept as ONE row
   (44 MLD) with the 31.5 MLD as the alternate.** The MPR proposed table
   (Jan + Jul-Aug 2026) lists 44 MLD; the Dec 2025 Assembly reply says a
   final DPR for a 44 MLD plant has been submitted. The Mar 2026 news
   (Avenue Mail / Prabhat Khabar, via the NGT OA synopsis) says Rs 72 crore
   is unavailable "to construct a Sewage Treatment Plant (STP) of 31.5 MLD".
   Two government sources agree on 44 MLD; one newspaper report says 31.5
   MLD. The 44 MLD is used; 31.5 MLD + Rs 72 crore is the alternate, and the
   Rs 72 crore is recorded at scheme level in `stp_budgets_NOTES.md`, NOT
   attributed to the 44 MLD row. (Note the coincidence: 31.5 MLD is also the
   Bokaro BSL lagoon plant's capacity — the news figure may be a confusion,
   but that is speculation and is not asserted as fact.)
4. **The 1.2 MLD plant is rowed as Mango, not Jamshedpur.** The MPR
   proposed table lists it in the Jamshedpur block, but the Dec 2025
   Assembly reply (JharkhandInc) ties it explicitly to Mango: "a DPR has
   been prepared for nine drains under Mango Municipal Corporation, and
   tendering has begun for a 1.2 MLD plant in Phase One". The town field
   follows the reporting; the MPR's block label is noted in the source
   string. Status "proposed" (tendering begun is not construction).
5. **Mango 24.8 MLD and Mango 1.2 MLD are two rows — with an overlap
   warning.** The 24.8 MLD scheme is "under Administrative Approval"; the
   1.2 MLD Phase One plant is tendering. The sources do not say whether
   Phase One is part of the 24.8 MLD scheme or a separate plant. Both
   published figures are kept (deleting one would lose a published fact),
   but the 532.02 MLD total **may double-count up to 1.2 MLD** if Phase One
   sits inside the 24.8 MLD scheme. Do not quote the total without this
   caveat.
6. **The Jamshedpur proposed block's 0.2 MLD and 0.05 MLD entries get no
   rows.** They appear in the same proposed-table block as the 1.2 and 44
   MLD entries, with no plant type, location or status beyond "Proposed".
   At 200 KLD and 50 KLD they are FSTP/septage scale, and the table mixes
   STPs, FSTPs and septage. Recorded here only.
7. **Ranchi 265 MLD is one grouped row; its plant count is unknown.** The
   MPR gives a single scheme figure (inception report stage, "Ranchi
   Sewerage and Drainage (2006) including integration of existing/ongoing
   sewerage schemes (Ranchi Sewerage Zone-1)"). CPCB 2021's equivalent is
   "Ranchi (Zone 2,3,4) 269 MLD". No per-plant split is published, so the
   physical-plant count for the file (27) excludes this scheme. Do not
   subtract the 37 MLD Zone-1 plant from the 265 MLD: the 265 MLD is Zones
   2–4 capacity, additional to Zone 1.
8. **Ranchi 13 MLD is 8 plants; Ranchi 4.8 MLD is 3 plants.** The plant
   counts come only from the May 2025 MPR summary table (which has a "No.
   of STP" column the Jul-Aug 2026 table drops). The Jul-Aug 2026 detail
   table lists Ranchi MC once at 13 MLD. CPCB 2021 lists a single 10 MLD
   Phytorid plant for Ranchi — superseded on capacity (10 → 13) and on
   count (1 → 8). Technology is left blank on the grouped row: the
   Phytorid label belongs to the 10 MLD plant and cannot be spread across
   eight plants.
9. **Ranchi Zone-1 37 MLD and Ranchi Smart City 16 MLD are "under trial
   run", not "operational".** Both carry the MPR's asterisk ("*STP/FSTP/
   Septage is under trial run"). CPCB 2021 had Zone-1 as "Under
   Construction"; the status change to trial run happened between Jan 2026
   (UC table: 89%, Jun 2026) and Jul-Aug 2026 (detail table, 16%
   utilised). Phusro 14 MLD made the same move in the same window
   (UC 86% Mar 2026 → operational, 44%).
10. **Basin calls for the SBM 2.0 towns.** Chaibasa sits on the Roro River,
    a listed tributary of the Subarnarekha (Wikipedia, "Subarnarekha
    River": tributaries include Roro). Chakradharpur sits on the Sanjay
    River, the last major tributary of the Kharkai (Wikipedia, "Kharkai
    River"), which joins the Subarnarekha at Jamshedpur. Saraikela sits on
    the Kharkai itself. All three are in-basin and in. Jhumri Tilaiya
    (SBM row #1, 9 MLD) is on the Barakar/Damodar side and is out. The
    other 23 SBM towns are outside the basin (listed in the excluded
    section only by count, not by name, except where a basin question
    arose).
11. **The 4.8 MLD collision is flagged, not resolved.** The MPRs credit
    **Ranchi** with 3 STPs totalling 4.8 MLD (May 2025 table). The NGT OA
    144/2023 record credits **Jamshedpur (JNAC)** with 11 PSTPs totalling
    4.8 MLD (2023 compliance report). Same total, different town, different
    count. One of the two attributions is wrong somewhere in the chain, and
    no source read resolves it. Both are recorded; the MPR (newer,
    JSPCB-sourced) is used for the row, the NGT figure is the alternate.
    Do not merge them.

## Vintage conflicts and superseded figures

| Plant | Used | Alternate (superseded) |
|---|---|---|
| Ranchi MC | 13 MLD, 8 plants, operational, 100% (MPR Jul-Aug 2026) | 10 MLD Phytorid, 1 plant, utilised 10, "complying" (CPCB 2021) |
| Ranchi Zone-1 | 37 MLD, under trial run, 16% (MPR Jul-Aug 2026) | 37 MLD, Under Construction (CPCB 2021; MPR Jan 2026 UC table 89%, Jun 2026) |
| Jamshedpur aggregate | 71.22 MLD, 3 plants, 80% (MPR May 2025–Jul-Aug 2026) | ~58 MLD "operational under JUSCO" (MPR Jun 2020); "50 MLD STP ... operated by JUSCO" (MPR Sep 2020, NMCG Annexure-II); Bara 30 + Kharkai 10 = 40 MLD named plants (SmartUtilities, Oct 2018) |
| Adityapur | 36 MLD, 4 plants, SBR, UC 74%, Dec 2026 (MPR Jul-Aug 2026) | 34 MLD (MPR Jun 2020); 72%, Mar 2026 (MPR Jan 2026) |
| Ranchi Zones 2–4 | 265 MLD proposed (MPR Jan + Jul-Aug 2026) | 269 MLD proposed (CPCB 2021) |
| Mango | 24.8 MLD proposed, admin approval (MPR 2026) | 43 MLD proposed (CPCB 2021) |
| Jamshedpur new | 44 MLD proposed, final DPR (MPR 2026 + Assembly reply Dec 2025) | 20 MLD proposed (CPCB 2021); 31.5 MLD (news, Mar 2026) — see call #3 |
| Jugsalai | 5 MLD proposed, DPR under preparation (SBM 2.0, Jan 2026) | 9 MLD proposed (CPCB 2021); DPR prepared 2018, "no progress thereafter" (NGT order) |

## Per-plant trace

| id | Plant | Capacity | Status | Basis |
|---|---|---|---|---|
| STP-SUB-001 | Ranchi MC (8 STPs) | 13 | operational | MPR Jul-Aug 2026 detail #1 (100%); May 2025 count 8 |
| STP-SUB-002 | Ranchi Zone-1 | 37 | under trial run | MPR Jul-Aug 2026 detail #4 (16%, *) |
| STP-SUB-003 | Ranchi Smart City (ABD) | 16 | under trial run | MPR Jul-Aug 2026 detail #5 (*) |
| STP-SUB-004 | Ranchi (3 STPs) | 4.8 | operational | MPR Jul-Aug 2026 Total B; May 2025 count 3 |
| STP-SUB-005 | Jamshedpur (3 STPs) | 71.22 | operational | MPR Jul-Aug 2026 Total B (80%); May 2025 count 3 |
| STP-SUB-006 | Adityapur (4 STPs) | 36 | under construction | MPR Jul-Aug 2026 UC #1 (74%, Dec 2026); NGT order para 15 |
| STP-SUB-007 | Ranchi Zones 2,3,4 scheme | 265 | proposed | MPR Jul-Aug 2026 proposed #1 (inception report) |
| STP-SUB-008 | Mango | 24.8 | proposed | MPR Jul-Aug 2026 proposed #2 (admin approval) |
| STP-SUB-009 | Mango Phase One | 1.2 | proposed | MPR proposed block; JharkhandInc Dec 2025 (tendering begun) |
| STP-SUB-010 | Jamshedpur | 44 | proposed | MPR proposed block; JharkhandInc Dec 2025 (final DPR) |
| STP-SUB-011 | Jugsalai | 5 | proposed | SBM 2.0 Annexure-5 (DPR under preparation) |
| STP-SUB-012 | Chaibasa | 7 | proposed | SBM 2.0 Annexure-5 (DPR under preparation) |
| STP-SUB-013 | Chakradharpur | 6 | proposed | SBM 2.0 Annexure-5 (DPR under preparation) |
| STP-SUB-014 | Saraikela | 1 | proposed | SBM 2.0 Annexure-5 (DPR under preparation) |

## Excluded — read before asking where they are

- **Odisha: Balasore and Jaleswar — no municipal STP.** Odisha MPR Jul 2026:
  12 STPs (373.50 MLD) in 5 sewered cities only (Bhubaneswar, Cuttack,
  Sambalpur, Rourkela, Puri); the other 110 ULBs, including Balasore and
  Jaleswar, are FSTP-only by state policy ("de-centralized non-sewer
  approach ... treated in FSTPs in all the 110 ULBs"). Jaleswar's 10 KLD
  SeTP was listed for completion Oct 2022 (Odisha MPR Jun 2022) — FSTP
  scale, excluded per the Brahmaputra/Damodar precedent. CPCB 2021's Odisha
  annexure likewise has no Balasore or Jaleswar row.
- **West Bengal: Jhargram, Gopiballavpur, Nayagram, Dantan — no STP.** The
  WB MPR Feb 2026 STP tables (existing / under construction / proposed)
  contain no plant for any Paschim Medinipur or Jhargram town. Kharagpur
  has a pilot FSTP only — and Kharagpur drains to the Kangsabati, not the
  Subarnarekha, so it is out on river grounds too.
- **Ghatshila — no STP in any government source.** Absent from CPCB 2021
  and every Jharkhand MPR read. A web aggregator (UtilityRadar) lists a
  "Moubhandar WWTP, Ghatshila" as an operational 0.8 MLD primary-treatment
  plant — but its own duplicate page for the same plant gives a different
  population (24,293 vs 5,345) and different treatment level, no government
  source is cited, and the plant is absent from CPCB 2021 and all MPRs.
  **Not rowed**: unverified aggregator claim, self-contradictory, no public
  source to trace. If JSPCB or the MPR ever lists a Ghatshila plant, add it
  then. (Moubhandar is the HCL copper-complex area; the listing may
  describe an industrial ETP, which would be out of scope anyway.)
- **Kapali — no STP capacity published.** NGT order para 13: 2 drains, volumes
  "not calculated", no STP. Gap, not a row.
- **Musabani (rural East Singhbhum) — no STP and no plan.** NGT order para
  16: one drain, "no STP plant nor ... any proposed plan". Gap, not a row.
- **NIT Jamshedpur 3 MLD STP — institutional, no row.** NGT order para 15:
  "3 MLD capacity STP is stated to be constructed in NIT, Jamshedpur"
  (Periyar precedent: campus plants are not municipal river STPs). Whether
  it was ever built is not published.
- **Jamshedpur 45 MLD STP + 11 PSTPs (4.8 MLD) — no separate rows.**
  See judgement call #2 (plausibly inside the 71.22 MLD aggregate).
- **Jamshedpur proposed 0.2 MLD and 0.05 MLD — no rows.** See call #6.
- **FSTPs / septage units — no rows.** Chakuliya NPn FSTP 0.006 MLD
  (98%, Nov 2026, Jul-Aug 2026 UC table) and the sub-0.1 MLD FSTP/septage
  rows in the MPR detail tables are septage-scale, excluded per precedent.
  Chakuliya town is in East Singhbhum near the river, but a 6 KLD FSTP is
  not a municipal STP.
- **CETPs — no rows.** Ranchi 3.5 MLD CETP (operational) and Adityapur
  Auto Cluster CETP 1,200.7 KLD (operational) are industrial effluent
  plants, not municipal STPs. They belong in the industries layer.
- **Jhumri Tilaiya 9 MLD (SBM 2.0 row #1) — out of basin** (Barakar /
  Damodar side). The other 22 non-basin SBM towns (Lohardaga, Madhupur,
  Gumla, Chatra, Godda, Dumka, Garhwa, Chirkunda, Pakur, Simdega,
  Bishrampur, Mihijam, Khunti, Shri Banshidharnagar, Jamtara, Hussainabad,
  Latehar, Koderma, Bundu, Majhiaon, Basukinath, Chakuliya) are likewise
  out of basin and unrowed.
- **SBM 2.0 total 113 MLD / 27 STPs is a state total, not a basin total.**
  Only 4 of the 27 (Chaibasa 7, Jugsalai 5, Chakradharpur 6, Saraikela 1 =
  19 MLD) are in-basin and rowed. Do not quote 113 MLD for this river.

## Reconciliation with state totals

- Jul-Aug 2026 MPR (Jharkhand): existing STPs 204.96 MLD (Total A 95.5 +
  Total B 109.46); 40 operational STPs; 40 complying / 0 non-complying;
  overall utilisation 69%; sewage generation 493 MLD; treatment gap
  288.04 MLD. Subarnarekha rows account for 142.02 MLD of the 204.96 MLD
  existing (69.3%) — Ranchi 70.8 + Jamshedpur 71.22. (Minor unresolved gap:
  the MPR's 40 operational STPs vs the May 2025 plant count of 37 plus
  Ranchi Zone-1 (1) and Phusro (1) = 39; one plant is unaccounted for in
  the published tables.)
- CPCB Mar 2021 (Jharkhand): generation 1,510 MLD; installed 22 MLD
  (1.45%); utilised 15 MLD; total capacity incl. proposed 639 MLD (12
  STPs); gap 1,488 MLD (98.55%). Subarnarekha rows in the CPCB annexure
  total 424 MLD of the 639 (Ranchi 10 + 37 + 269, Adityapur 36, Mango 43,
  Jamshedpur 20, Jugsalai 9). The CPCB inventory lists **no** Jamshedpur
  operational plant at all — the 71.22 MLD JSPCB aggregate post-dates it —
  and no Ranchi Smart City or Ranchi 4.8 MLD plant. It is a 2021 snapshot,
  not a census.
- Odisha MPR Jul 2026: 12 STPs / 373.50 MLD in 5 cities; 0 under
  construction; FSTPs in all 110 non-sewered ULBs. Nothing in the basin.
- The NGT OA 129/2026 synopsis repeats the CPCB state figures (1,510 MLD
  generation, 22 MLD installed, 15 MLD utilised) as its evidence base.

## Coordinates

Town centroids from Nominatim (`coord_accuracy` "town-centroid" on every
row), saved in `work/geocode_subarnarekha.json`; no public source gives
plant-site coordinates. Ranchi (23.3700501, 85.3250387), Jamshedpur
(22.8015194, 86.2029579), Adityapur (22.7897134, 86.1588085), Mango —
Mango Chowk (22.820356, 86.2124002), Jugsalai — Jugsalai Golchakkar
(22.7775301, 86.1866023), Chaibasa (22.5483518, 85.8188876),
Chakradharpur — station node (22.6783014, 85.6270604), Saraikela
(22.6996392, 85.9312580). Mango and Jugsalai have no Nominatim place
record of their own; their centroids are the town-centre junction /
roundabout nodes, which is the closest published point. All five Ranchi
rows share the Ranchi centroid; both Jamshedpur rows share the Jamshedpur
centroid; both Mango rows share the Mango centroid (Narmada/Periyar
convention).

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **1 of 14 plants is now
plotted at its actual site** (`coord_accuracy: "satellite-verified"`,
16.00 of 532.02 MLD). MEDIUM confidence: the campus is positively
identified on satellite imagery (place pin + treatment footprint), but
co-located units within a campus are not separately attributable.

- **Ranchi Smart City campus (23.2931, 85.3045)** — STP-SUB-003 (16 MLD
  SBR, under trial run). SBR compound in the Smart City ABD area: two
  rectangular SBR basins, large round clarifier and second round tank;
  Google Maps "Ranchi Smart City STP Plant" place pin (23.293129,
  85.30449) lands on the basins.

Not verified (13 rows — coords left as town centroids, reason in each
row's `notes`):

- **Operational (3 rows, 89.02 MLD — none verified):** Ranchi 13 MLD (8
  plants: 7 Phytorid wetland units spread along the Harmu river, no
  single campus); Ranchi 4.8 MLD (3 small plants, ~1.6 MLD each, no
  published site); Jamshedpur 71.22 MLD (grouped row of 3 plants at
  separate sites — see Kharkai finding below).
- **Under trial run (1):** Ranchi Zone-1 37 MLD (no footprint in z15 wide
  frames over city centre, north/Morabadi–Bargai and NE/Jumar catchment;
  no place pin; documented only as "at Bargai").
- **Under construction (1):** Adityapur 36 MLD (no construction footprint
  in z15 wide frames over Adityapur town and south toward the
  Subarnarekha; no published site for the 4 SBR units, which may be at
  separate sites).
- **Proposed (8):** Ranchi Zones 2–4 265, Mango 24.8, Mango Phase One 1.2,
  Jamshedpur 44, Jugsalai 5, Chaibasa 7, Chakradharpur 6, Saraikela 1 —
  nothing built.

**Kharkai finding (not a verification):** the 10 MLD Kharkai (Southern)
STP, one of the three plants inside the Jamshedpur 71.22 MLD grouped
row, WAS located — place pin "Kharkai Sewage Treatment Plant"
(22.792061, 86.174852) lands on a small riverbank compound (rectangular
basin + round tank) at approx (22.7920, 86.1750), west bank of the
Kharkai. The row stays town-centroid because the 30 MLD Bara (Northern)
STP was not found (z15 wide frames over Sidhgora/Bara; z16 over the CRM
Bara complex shows industrial sheds + CRM Bara Pond only, no clarifiers)
and the third plant is unpublished. A future worker that locates Bara
could split STP-SUB-005 into per-site rows.

**Flags found during the pass (not changed — status/capacity columns
untouched):**

- The 7 Harmu Phytorid plants (STP-SUB-001) were reported damaged and
  non-functional at a 21 Jul 2026 inspection (RMC affidavit to NGT,
  31 Oct 2026; Down To Earth court digest, 2 Nov 2026), contradicting
  the Jul–Aug 2026 MPR's "operational, 100% utilised" line the row rests
  on.
- The Simdega District Environment Plan case study gives the Bara STP a
  design capacity of 45 MLD (activated sludge, ~34 MLD treated as of
  2020) — the same 45 MLD figure the NGT OA 144/2023 record attributes
  to a "not functioning" JNAC STP. The 45 MLD in judgement call #2 may
  be the JUSCO Bara plant itself, not a separate JNAC plant.

## Biggest gaps (for the coordinator)

1. No per-plant effluent lab values for ANY Subarnarekha STP — NGT and
   MoEFCC compliance cannot be graded at all; the MPR's "40 complying / 0
   non-complying" is a self-reported flag that contradicts the NGT record.
2. The Jamshedpur 71.22 MLD aggregate has no published per-plant split:
   two named plants (Bara 30 + Kharkai 10 = 40 MLD) leave ~31 MLD and one
   plant unexplained, and the 45 MLD JNAC STP's place inside or outside
   the aggregate is unknown.
3. The 4.8 MLD collision (Ranchi 3 STPs vs Jamshedpur 11 PSTPs) is
   unresolved — one attribution in the chain is wrong.
4. Adityapur's 36 MLD (4 plants) is the only plant being built, and it is
   barely moving (72% → 74% in seven months, completion slipped to Dec 2026).
5. Mango (30.24 MLD untreated), Jugsalai (5.4 MLD), Kapali (unquantified)
   and Ghatshila (no plant in any government source) have no treatment at
   all; the Odisha and West Bengal stretches have no municipal STP by
   state policy / absence.
6. No operator is named for any plant except JUSCO/Tata Steel (Jamshedpur
   township) and no technology is published except Adityapur (SBR) and the
   superseded Ranchi Phytorid label.
7. The 532.02 MLD total may double-count up to 1.2 MLD (Mango Phase One
   vs the 24.8 MLD Mango scheme — call #5) and rests on 354 MLD of
   proposals, 265 MLD of which is a single inception-stage scheme.
