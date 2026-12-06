# Bharathapuzha — STPs — NOTES

Build: `work/stps/build_stps_bharathapuzha.py` (run 2026-11-29). Outputs:
`stps.csv`, `stps.geojson`, `stp_budgets.csv` — 3 rows, 3 physical plants.
IDs use the fresh prefix `STP-BHA-001…` (`STP-BRA` is the Brahmaputra
file, `STP-BRM` is Brahmani, `STP-UP-###` was not reused).

## Headline numbers

| | Rows | Capacity (MLD) |
|---|---|---:|
| Operational | 1 | 0.10 |
| Under construction | 1 | 1.50 |
| Proposed (DPR stage) | 1 | 0.03 |
| **Total (all rows)** | **3** | **1.63** |

- **Operational municipal sewage STP capacity discharging to the
  Bharathapuzha: 0 MLD.** The single "operational" row is the Yakkara
  FSTP — a septage plant, not a sewage STP (see below). There is no
  operational municipal STP anywhere in the basin in any source checked.
  This is the finding, not a gap in the file.
- Under construction: **1 row / 1.50 MLD** (Ottappalam, 60% complete,
  due 30.06.2026). Proposed: **1 row / 0.03 MLD** (Palakkad municipal
  buildings, DPR stage).
- NGT: 0 meet / 0 fail / 3 not assessed. MoEFCC: 0 / 0 / 3. **No
  per-plant NGT/MoEFCC grade is published for any Bharathapuzha plant**,
  so no grade is recorded anywhere. The MPRs carry no compliance flag at
  all for these plants.
- Utilisation is published for **0 of 3 plants**. No utilisation figure
  exists for Yakkara, Ottappalam (not built) or the Palakkad proposal.
- Technology is published for **1 of 3 plants** (Ottappalam SBR,
  evidenced by the Dec 2025 MPR text on the SBR-1/SBR-2 tanks).

## The septage caveat — read this before summing the file

The **0.1 MLD "operational" capacity is septage, not sewage**. The
Yakkara FSTP treats faecal sludge collected from septic tanks; it is
not a sewered sewage-treatment plant and its 0.1 MLD must never be
presented as municipal sewage-treatment capacity for the basin, and
must never be added to the 1.50 MLD Ottappalam figure as if the two
were the same kind of capacity. The honest basin position is:

- Operational sewage STP capacity: **0 MLD**
- Operational septage (FSTP) capacity: **0.1 MLD**
- Under construction (sewage): **1.50 MLD** (Ottappalam)
- Proposed (sewage): **0.03 MLD** (Palakkad municipal buildings)

The FSTP is rowed (rather than excluded per the Periyar/Brahmaputra
FSTP precedent) because the build brief names it explicitly and it is
the basin's only operating treatment plant of any kind. The flag is
carried in the plant name ("FSTP"), in the source string, and here.

## Sources and vintage

- Kerala MPR in NGT OA 673/2018, **Mar 2026** (NMCG, dated 25.06.2026)
  — **primary for all three rows**. `work/stps/raw/kerala_mpr_mar2026.pdf`
  (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/30_Kerala -
  MPR March 2026.pdf`
- Kerala MPR in NGT OA 673/2018, **Feb 2026** (NMCG) — cross-check;
  Ottappalam already 60%, Yakkara already "Functional".
  `work/stps/raw/kerala_mpr_feb2026.pdf` (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/11_Kerala -
  MPR February 2026.pdf`
- Kerala MPR in NGT OA 673/2018, **Dec 2025** (NMCG, dated 05.02.2026)
  — baseline vintage: Ottappalam ~50%, Yakkara physically complete but
  not yet operational, Palakkad buildings DPR due 31.01.2026.
  `work/stps/raw/kerala_mpr_dec2025.pdf` (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/34_Kerala -
  MPR December 2025.pdf`
- CPCB National Inventory of Sewage Treatment Plants, **Mar 2021**,
  Kerala §4.16 + annexure — state context only; no Bharathapuzha-basin
  plant appears in its 7-STP Kerala table (see below).
  `work/stps/raw/cpcb_inventory_2021.pdf` (+ `.txt`), copied from the
  Periyar build's `raw/`.
  URL: `https://cpcb.nic.in/openpdffile.php?id=UmVwb3J0RmlsZXMvMTIyOF8xNjE1MTk2MzIyX21lZGlhcGhvdG85NTY0LnBkZg==`
- Second-wave verification note
  `data/second_wave_verification/bharathapuzha_chaliyar.md` (28 Nov 2026)
  — the primary briefing for this build; its STP findings were re-checked
  against the three MPR texts above before rowing, and one of them was
  corrected (see "Correction to the verification pass").

## Correction to the verification pass — Yakkara status

The verification pass recorded Yakkara as "By-law operational". That
wording does **not** appear in the MPR and is wrong as a status. What
the Dec 2025 MPR actually says (under-construction table #16, and the
detailed proposed-STP annexure #16):

- the FSTP was physically completed; inauguration held 27/10/2025;
- electrical connection work, approach road and solar-panel installation
  were still pending;
- "By law operational regarding septage collection is to be placed in
  the new Council for approval" — i.e. the by-law was **yet to be
  placed** before the Council, not in force;
- "Expected to be made operational by 28.02.2026".

The status changed after Dec 2025: the Feb 2026 MPR already lists
Yakkara under "Other operational STPs" as **"Functional"**, and the Mar
2026 MPR repeats that. So the row is "operational" on the Feb/Mar 2026
evidence, with the Dec 2025 pre-operational wording preserved in the
source string so the transition is visible. Do not revive the
"by-law operational" phrasing.

## Row order

IDs run upstream → downstream (east → west): Palakkad rows first
(Yakkara FSTP, then the Palakkad municipal-buildings proposal), then
Ottappalam downstream.

## Per-plant trace (ID order)

- **STP-BHA-001 FSTP at Yakkara, Palakkad Municipality (AMRUT-1.0),
  0.1 MLD, operational.** Mar 2026 MPR, "Other operational STPs" #1
  (0.1 MLD, "Functional"); identical in Feb 2026. Dec 2025: physically
  completed, inaugurated 27/10/2025, by-law pending Council approval,
  expected operational by 28.02.2026 (see correction above). No
  technology, utilisation or compliance grade is published. Coordinates
  are the Yakkara locality node, not the plant gate.
- **STP-BHA-002 STP for Municipal Buildings, Palakkad Municipality
  (AMRUT-2.0), 0.030 MLD, proposed (DPR stage).** Mar 2026 MPR,
  proposed-STP table #21 (DPR Stage, AS to be issued, DPR expected by
  15.04.2026). Dec 2025: proposed table #24 (DPR being prepared by the
  DBOT contractor, expected by 31.01.2026) — the DPR date slipped
  31.01.2026 → 15.04.2026. A 30 KLD plant for municipal buildings only;
  it is not a town sewerage scheme and must not be presented as one.
  No technology, contractor (unnamed DBOT contractor), cost or
  completion date is published.
- **STP-BHA-003 STP at Ottappalam Municipality, 1.50 MLD, under
  construction (60%).** Mar 2026 MPR, under-construction table #18
  (1.50 MLD, co-treatment, IMPACT Kerala Ltd, 60%, vacuum-sewer network
  design finalised, PWD NoC to be obtained, completion 30.06.2026).
  Progress series: Dec 2025 #15 (~50%, concrete completed for SBR-1 &
  SBR-2 tanks, network design finalised for the taluk-hospital area
  instead of railway land) → Feb 2026 #17 (60%) → Mar 2026 #18 (60%,
  unchanged). Technology SBR is evidenced by the Dec 2025 text naming
  the SBR-1/SBR-2 tanks; the MPR tables themselves label the plant
  "Co-treatment". This is the only STP under construction in the basin
  and the only plant that will discharge treated sewage to the
  Bharathapuzha when commissioned. No utilisation, cost or compliance
  grade is published.

## State context (NOT rows)

- **CPCB Mar 2021 (Kerala):** sewage generation 4,256 MLD; installed
  capacity 120 MLD (7 STPs); operational 114 MLD; utilised 47 MLD;
  gap 4,136 MLD (97.18%). The 7 STPs are Thiruvananthapuram 107 MLD,
  Pathanamthitta 5, Ernakulam 4.5, Thrissur 3, Kannur 0.5, Alappuzha
  0.18, Kottayam 0.09 — **none is in the Bharathapuzha basin**.
- **KSPCB Mar 2026 MPR (statewide):** 14 functional common STPs
  (15 total, 1 not working) + 11 functional major institutional STPs;
  total major-STP capacity 138.41 MLD, utilisation 94.385 MLD (urban);
  3 other functional STPs (0.22 MLD, including Yakkara); 4 functional
  common FSTPs (0.22 MLD); 29 major STPs/FSTPs under construction
  (33.46 MLD); 38 proposed (156.39 MLD); urban sewage-treatment gap
  131.287 MLD. Total sewage + sullage generation 4,042.93 MLD (urban
  1,031.94; rural 3,010.99), mostly handled by septic tank/soak pit.
  (Dec 2025 vintage: 27 common STPs/CSTPs + 4 common FSTPs + 2,198
  individual STPs; common-STP capacity 138.31 MLD; individual-STP
  capacity 100.71 MLD; urban gap 74.775 MLD on KSPCB's framing.)
- **KWA Sewerage Plan (PER, base year 2023):** ultimate sewerage load
  2,827 MLD, 534 STPs + 135 septage plants proposed, estimated cost
  ₹80,351 crore — a **proposal for funds, not built capacity**. No part
  of it is rowed anywhere in this file.

## Exclusions (checked, not included — with reasoning)

- **Guruvayur 3 MLD STP (Thrissur) — EXCLUDED.** Operational, ASP,
  utilised 0.5 MLD (Mar 2026 MPR, Common STPs #11; CPCB 2021 Kerala
  annexure lists a 3 MLD Thrissur plant). Its receiving waterbody is
  **not** established as the Bharathapuzha in any source checked; Nov
  2026 press reports link its sewage to the Balakrishnan Chakkikadavu
  river instead. Left out entirely. (A separate AMRUT-2.0 proposal —
  "Chakkamkandam to 5 MLD with septage co-treatment capability,
  Guruvayur Municipality", DPR stage, Mar 2026 proposed table #17 — is
  also out, on the same receiving-waterbody ground.)
- **FSTP at Shornur (Shoranur) — EXCLUDED, not a gap.** Proposed FSTP,
  DPR stage, implementing agency IMPACT Kerala Ltd (Dec 2025 proposed
  table #8; Mar 2026 proposed table #23, "MoU to be signed with IMPACT
  Kerala"). No capacity is published in either MPR, and it is a septage
  plant, not an STP (Periyar/Brahmaputra FSTP precedent). Recorded here
  so the Shoranur check is visible: Shoranur has no STP, only this
  capacity-less proposed FSTP.
- **Chittur–Thathamangalam FSTP 20 KLD — EXCLUDED.** Proposed, DPR
  stage (Mar 2026 proposed table #24). Septage plant, outside the
  Bharathapuzha main-stem towns; recorded for completeness.
- **Alathur taluk hospital sewage treatment plant 0.005 MLD —
  EXCLUDED.** DPR revision stage, land constraints (Mar 2026 proposed
  table #22). Institutional (hospital) plant, 5 KLD scale; Gomti
  precedent (institutional plants are not municipal river STPs).
- **Palakkad town, Shoranur, Pattambi, Kuttippuram — NO STP found.**
  No STP row for any of these towns in any MPR table (common,
  under-construction, proposed) or in CPCB 2021. Gaps, not rows. (The
  Shoranur FSTP above is the only Shoranur item found, and it is not
  an STP.)
- **KWA Sewerage Plan 534 STPs — EXCLUDED.** Proposal for funds; no
  per-plant capacity, site or sanction exists to row (see state context
  above).

## Gaps (no row — a real absence, not a miss)

- **No operational municipal sewage STP in the basin** — the basin's
  towns (Palakkad, Shoranur, Pattambi, Kuttippuram, Ottappalam) treat
  none of their sewage centrally today. Kerala's sanitation model is
  septic tank/soak pit, so "0 STPs" does not mean "0 sewage" — say so
  rather than implying the towns are unsewered in the usual sense.
- **No per-plant NGT/MoEFCC grade for any plant** — compliance columns
  blank for all 3 rows by design.
- **No utilisation figure for any plant** — including Yakkara, which is
  listed "Functional" with no utilisation published.
- **No funds-released/utilised or sanctioned-cost figure for any plant**
  (see stp_budgets_NOTES.md).
- **No technology published for Yakkara or the Palakkad proposal**;
  Ottappalam SBR is evidenced only by the Dec 2025 construction text.
- **Ottappalam is the entire forward pipeline** — 1.50 MLD due
  30.06.2026, plus a 0.030 MLD municipal-buildings proposal. If
  Ottappalam slips past June 2026, the basin still has zero sewage
  treatment. The next MPR to check is the one covering June 2026.
- **No drain inventory exists** for the Bharathapuzha in any public
  source checked (see the verification note §2); the 2019 KSPCB action
  plan PDF was not retrievable in this pass and remains the single most
  valuable follow-up document.

## Geocoding caveats

- No plant-gate coordinate is published for any Bharathapuzha STP.
  `work/stps/raw/geocode_bharathapuzha.json` holds the lookups.
- **Yakkara 10.7535046, 76.6525766** — `locality`: the Yakkara locality
  node in Palakkad city. A locality proxy, not the plant gate.
- **Palakkad 10.7873692, 76.4742172** — Nominatim town node.
- **Ottappalam 10.7732226, 76.3772453** — Nominatim town node.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **0 of 3 plants
verified** — the basin's only operating treatment plant is a 0.1 MLD
septage unit, and its only sewage STP is still under construction.

- **Ottappalam 1.50 MLD (STP-BHA-003, under construction, 60%)** — no
  construction footprint found in satellite search (z15 town wide frame
  + z16 town-centre frame). The Dec 2025 MPR says SBR-1/SBR-2 concrete
  was completed, so the tanks should exist; either the imagery predates
  construction or the site lies outside the town-centre frames (the MPR
  notes the network design was finalised considering the taluk hospital
  area instead of the railway land — no site is published).
- **Yakkara FSTP 0.1 MLD (STP-BHA-001, operational)** — packaged
  septage unit, not a sewage STP; no distinct footprint identifiable on
  satellite — no frames spent. Operational municipal sewage capacity in
  this basin remains **0 MLD**; the 0.1 MLD must never be summed into
  sewage capacity.
- **Palakkad municipal-buildings STP 0.03 MLD (STP-BHA-002, proposed,
  DPR stage)** — nothing built; no satellite search made.
