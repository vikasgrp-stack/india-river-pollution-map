# Adyar — drains notes

## Result: 0 rows (no measured, no estimated, no unmeasured, 0 tapped)

`drains.csv` / `drains.geojson` contain **no drains**: 0 measured, 0 estimated,
0 unmeasured, 0 tapped, 0 untapped. Measured flow total **none**; measured BOD
total **none**. That is the honest result, not a missing build: **no named Adyar
drain or outfall with a published flow exists in any public source retrieved**
(full hunt log in `work/drains/raw/sources_checked.md`; excerpts in
`work/drains/raw/`). The Vaigai/Pennar precedent applies — header-only CSV,
empty FeatureCollection — with the Cooum header copied exactly.

The river's counted load is real and is reported here as a COUNT, not as rows:
**369 outfalls** (see below). The map cannot show where they enter the river,
what they carry, or which are still flowing — no public source says so.

## The outfall count (what exists instead of a per-drain inventory)

- **Authoritative current count: 369 outfalls.** TN MPR July 2026 (NGT OA
  673/2018), Section X ("Identification of polluting sources including drains"):
  Adyar 369, Cooum 325, grand total 839 across TN's 9 PRS. **Re-verified
  directly from the NMCG PDF on 2026-11-29** (nmcg.nic.in, "28_Tamil Nadu -
  MPR July 2026.pdf"); §X table transcribed in
  `work/drains/raw/tn_mpr_july2026_sectionX_excerpt.txt`.
- **Confirmed unchanged in the newest edition found: TN MPR August 2026**,
  §X: Adyar 369, grand total 839 (same 9 rows). Excerpt in
  `work/drains/raw/tn_mpr_aug2026_sectionX_excerpt.txt` (exact lines from the
  repo copy `data/cauvery/raw/tamilnadu_mpr_aug2026.txt`). **No September or
  October 2026 TN MPR was found on nmcg.nic.in as of 2026-11-29** (NMCG index
  search returns July 2026 as the latest listing); re-check the NMCG MPR index
  at the next build. Edition used for the count: **August 2026** (newest
  verified), with July 2026 re-verified directly — both agree on 369.
- Section XI of both editions gives only river WQ ranges — Adyar 5 monitoring
  locations, BOD **9–15.6 mg/l (July 2026)** and **6–10 mg/l (Aug 2026)** —
  despite the section title mentioning "drains with flow details". **No drain
  table and no per-drain flow exists in either MPR.**
- Small edition-to-edition movement elsewhere in the same documents (do not mix
  editions): Adyar STP utilisation 152.48 MLD in July 2026 vs 151.78 MLD in
  Aug 2026 (capacity 158.60 MLD in both); §X remarks "171 STPs & 28 FSTPs
  under construction" (July) vs "178 & 38" (Aug). The outfall count is the one
  figure that did not move.

### Alternates — recorded, not reconciled, not merged

- **605 wet outfalls** — CRRT status report filed 16 Apr 2026 (NGT OA 250/2024),
  project scope: "Interception and diversion of 605 wet outfalls", 89 km trunk
  sewer on both banks, 14 STPs of 110 MLD (PROPOSED, not existing), 4 parks;
  PPP concession between Chennai Rivers Transformation Company and P&C Adyar
  Water Projects Pvt Ltd. The SAME report's feasibility-report figure is **76
  identified wet outfalls** — the two cannot be reconciled with each other or
  with the MPR's 369. The 605 is a project-scope count (includes drains/odais);
  the 76 is the feasibility count. Both recorded; neither treated as "the" count.
  The report also states river BOD 30–140 mg/l and DO 0 mg/l (feasibility
  findings, not per-outfall values). Excerpt:
  `work/drains/raw/crrt_ppp_status_2026-04-16_excerpt.txt`.
- **385 outfalls** — CMWSSB filing in NGT OA 171/2021 (SZ), 21.09.2021: Cooum +
  Adyar + Buckingham Canal **combined** (Phase 1 scope). No Adyar split. The
  same filing's Phase I mitigation works (6 I&D + 30 infrastructure-strengthening
  works, ₹364.80 cr) would plug **19 outfalls** on completion — combined scope,
  not Adyar-only.
- **330 outfalls** — Minister K. N. Nehru, 2021: Adyar basin + Buckingham Canal +
  Cooum **combined**. Do not cite as an Adyar count.
- **~380 outfalls** — c. 2019 (CMWSSB officials, via LiveChennai): major waterways
  + associated drains combined; **217 on the Buckingham Canal + 21 drains**.
- **97 infalls, of which 58 sewage discharge points** — NPTEL / IIT Madras course
  material, Prof. B. S. Murthy (undated, post-2015). Oldest count in the series;
  see "Historical aggregates" below.

**Definitional caveat (applies to the whole series):** the count has grown with
each survey because the survey area and the definition changed (direct river
outfall vs storm-drain outfall; whether feeder drains/odais are counted; city
limits vs metro area). The rise 97 → 369 (or 605) is **not** evidence the river
got worse by that ratio. The 369 (MPR Aug 2026) is the count to use; the rest are
history and project scope.

### Plugged / to-be-plugged (programme counts, no names or flows)

- **21 Adyar outfalls plugged** — CMC 19th meeting minutes, 30.09.2024 (vs 1
  Cooum). This conflicts on its face with CMWSSB programme counts; both are
  recorded, neither is treated as the plugged total.
- **39 outfalls within Chennai** — CMWSSB's share of CRRT's 56 short-term
  sub-projects (~₹555 cr, NGT (SZ) order 30.03.2022) was expected to plug 39
  Adyar outfalls. The same order records 9 outfalls between Alandur and
  Jafferkhanpet bridge (Ch 8200–10850) under temporary mitigation in Package 5.
- Manapakkam Channel: 10 outfalls to plug on Mugalivakkam UGSS completion, 3 on
  Manapakkam UGSS completion (see below).

## Named feeder drains (names only — no flows published)

NGT OA 41/2020 (SZ), Joint Committee material, orders 07.02.2022 and 03.08.2022
(Indian Kanoon, read in full):

| Feeder drain | What the record says | Flow published? |
|---|---|---|
| **Manapakkam Channel** (Manapakkam Canal) | Kundrathur taluk; 6.9 km, from Porur Eri surplus, confluences with the Adyar behind Officers Training Academy (from Kundrathur Main Road, junction of Ponnambalam Street at Kolapakkam). WAPCOS (engaged by CRRT) identified **20 outfalls; 16 wet, 4 dry** (joint inspection 05.05.2022, CMWSSB + GCC). 10 to plug on Mugalivakkam UGSS completion, 3 on Manapakkam UGSS, balance 3 outside city limit in Kolapakkam (Kundrathur Municipality). | **No.** The order says the per-outfall inspection report "is furnished below" but does not reproduce it — only the wet/dry summary. The underlying CMWSSB report (02.08.2022) / WAPCOS report was not located in the public record. |
| **Manickam Odai** | Passes through Pallavaram and Pammal Municipalities; joins the Adyar. Joint Committee directed to sample it (total/faecal coliform). | **No.** |
| **Karima Nagar odai** | In Kundrathur Town Panchayat; joins the Adyar. | **No.** |
| **Nattu Kalvoi** | In Thiruneermalai village; joins the Adyar. | **No.** |

These four are the ONLY named Adyar feeder drains found in any public source.
None carries a published flow, BOD, location coordinate, or tapped status, so
none can be rowed. Excerpt:
`work/drains/raw/oa41_2020_manapakkam_excerpt.txt`.

Other named discharge points that are NOT drain rows: the Anakaputhur CETP
(~150 tanneries, NPTEL) and the Nesapakkam STP effluent — both are point
sources for the industries/STP layers, not drains. The 9-outfall
Alandur–Jafferkhanpet stretch (Burma Colony, Defence Colony, SIDCO Industrial
Estate, Kalaimagal Nagar, depot 170) is a programme stretch, not 9 named drains.

## Historical aggregates (recorded, NOT used as an estimation basis)

- NPTEL / Murthy: industrial effluents **~1 MLD**, domestic sewage **~8 MLD**
  discharged into the river (aggregates, undated, no per-drain split). The ~8 MLD
  cannot be reconciled with the modern picture (369 outfalls; 680 MLD
  Chennai-city sewage generation) and is NOT used as an estimation basis.
- The same slides state river BOD "as high as 375 mg/l" with no station, date or
  method. It exceeds every CPCB PRS maximum for the Adyar (40 in 2022; 62 in
  2025) and is NOT used as a dataset value anywhere; CPCB PRS figures govern.
- Gowri et al. (2008), *Environ Monit Assess* 138:41–49: Adyar river-mouth flow
  **514.59–2,585.08 ×10⁶ litres/day** with pollutant loads in t/d at the mouth.
  That is TOTAL river flow at the mouth (including monsoon/flood flow), not a
  sewage or drain flow — context only, not rowed.
- Saravanan et al. (2019), *Minerals* 9(11):688: sediment survey, 24 locations,
  trace elements — no drain flows. Kumar et al. (2019), *IJERPH* 16(23):4597:
  WEAP simulation of a 19 km stretch; its "with measures" scenario assumes 886
  MLD WWTP capacity — modelled, not measured per-drain flows.

## Why no estimates were modelled

The 680 MLD Chennai-city sewage total (CMWSSB corrected estimate, TN MPR Feb
2021, from GCC water consumption) was **not** apportioned across invented drain
rows: the Ganga v1.1 estimation method needs NAMED drains per town plus a
river-split sewage total, and neither exists for the Adyar — the 4 named feeder
drains have no flows and no town split, the 369 outfalls are a count not names,
and no Cooum-vs-Adyar sewage split is published (only the 680 MLD city total
and the 695.71 MLD all-TN-PRS total). Inventing 369 drain names to carry the
remaining flow would be fabrication. The Cooum precedent applies identically
(there, 17 measured inlets existed; here, zero do). The gap is stated, not
filled.

## The Mariappan row examined and excluded

Mariappan et al. (2017) Table 1 is Cooum-sub-basin only and was NOT reused for
Adyar. Its row 30, **Annai Kasthuriba Nagar, 2,651 m³/day (2.65 MLD)** at
13°0'24.97"N, 80°14'52.51"E, was examined: the coordinates sit in the
Adyar / Buckingham South Canal zone of south Chennai, near the Adyar at
Kotturpuram. It is NOT rowed because (a) the paper's stated Table 1 scope is
"Cooum river, Otteri nalla canal, Arumpakkam odai and Buckingham canal" — the
Adyar is not in it; (b) the paper labels no row by waterway, so row 30's
waterway is unattributed in the source (Adyar inlet, South Canal inlet, or
storm-drain outfall are all possible); (c) assigning it to the Adyar on
coordinates alone would be inference, not a sourced fact. The 2.65 MLD is not
counted in any Adyar total. Full note:
`work/drains/raw/mariappan_row30_adyar_zone_note.txt`.

## Drain courses

`drain_courses.csv` / `drain_courses.geojson`: **0 rows.** No published
drain-course geometry exists for any Adyar drain (the NPTEL slides show a
catchment map, not course geometry, and it was not traced). Nothing fabricated.

## What the gap means

The Adyar's counted load is 369 outfalls, but **zero** of them have a published
name, location and flow. The map can report the count; it cannot show where any
single outfall enters the river, what it carries, or which of the 369 still flow
after the plugging programmes (21 plugged per CMC minutes; 39 targeted by
CMWSSB's CRRT share; 13 of the Manapakkam Channel's 20 targeted by the two
UGSS projects). The single most valuable follow-up is the **Adyar DPR under the
2026 global-tender programme** (CM reviewed the Cooum DPR in Sept 2026; the
Adyar DPR was "being finalised before global tenders" with no start date
announced as of 18 Oct 2026 — Spirit of Chennai): if published, it should
contain the first named per-outfall table for the Adyar and would supersede
most of this file. Second: the full WAPCOS Manapakkam Channel report / CMWSSB
02.08.2022 filing in OA 41/2020 (greentribunal.gov.in) — the per-outfall
inspection table exists somewhere; only its summary is public so far.

## Overlap / boundary checks

- **Buckingham Canal:** a canal, not a PRS river. Its plants (Kodungaiyur,
  Perungudi, Sholinganallur, Thiruvottriyur, Villivakkam — 588 MLD, MPR July
  2026 §IV) belong to the canal, not the Adyar, and are NOT in Adyar totals.
  Its associated drains named in the c. 2019 count (Kodungaiyur drain, Captain
  Cotton Canal, Adambakkam drain, Keelkattalai drain) are canal drains, not
  Adyar rows. The 385 (OA 171/2021) and 330 (2021 minister) counts mix canal
  outfalls with Adyar/Cooum ones and must never be quoted as Adyar-only.
- **Cooum:** separate dataset (`data/cooum/`). The Cooum's 325 outfalls and its
  17 Mariappan inlets (10.80 MLD) are Cooum rows, not Adyar rows. No shared
  drain exists between the two files.
- **Ganga file:** no Adyar overlap possible (different basin); no check needed.
- **Boundary flag for the STP layer (not drains):** a 1 MLD modular STP near the
  Adyar–Buckingham Canal intersection at Kotturpuram was inaugurated 19 Nov 2026
  (₹4 cr, part of ₹174.97 cr waterway initiatives; reported via Chennai Metro
  Water social post, 19.11.2026). It sits on the Adyar/canal boundary — the STP
  layer should verify its river assignment from a primary document before
  rowing it, not from this note.

## Sources checked (raw copies in work/drains/raw/)

- `tn_mpr_july2026_sectionX_excerpt.txt` — TN MPR July 2026, §§ IV, X, XI
  (transcribed from the NMCG PDF read 2026-11-29).
- `tn_mpr_aug2026_sectionX_excerpt.txt` — TN MPR Aug 2026, §§ IV, X, XI
  (exact lines from repo copy `data/cauvery/raw/tamilnadu_mpr_aug2026.txt`).
- `oa41_2020_manapakkam_excerpt.txt` — NGT OA 41/2020 (SZ) orders 07.02.2022
  and 03.08.2022 (Indian Kanoon).
- `crrt_ppp_status_2026-04-16_excerpt.txt` — CRRT status report 16 Apr 2026
  (India Environment Portal summary).
- `nptel_murthy_adyar_excerpt.txt` — NPTEL / IIT Madras, Prof. B. S. Murthy,
  Lecture 4 (digimat.in mirror).
- `mariappan_row30_adyar_zone_note.txt` — Mariappan et al. (2017) row 30,
  examined and excluded.
- `sources_checked.md` — full hunt log: 17 sources, what each does/does not
  publish, and the three documents that could unlock drains in future.
- Verification pass: `data/second_wave_verification/cooum_adyar.md` — lead
  source list for the counts, alternates, CMWSSB/NGT/CMC figures, and the
  680 MLD city sewage total (all figures above re-verified at build time
  against the primary documents, not merely re-quoted; July 2026 MPR,
  OA 41/2020 orders, CRRT report and NPTEL slides were all re-read
  2026-11-29).
- Build script: `work/drains/build_drains.py` (header copied from Cooum and
  asserted identical; writes header-only CSV + empty GeoJSON + empty
  drain_courses files; self-checks CSV rows == GeoJSON features == 0).
