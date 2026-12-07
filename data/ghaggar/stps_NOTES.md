# Ghaggar — STPs — NOTES

Build: `work/stps/build_stps_ghaggar.py` (run 2026-11-28). Outputs:
`stps.csv`, `stp_budgets.csv`, `stps.geojson` — 146 rows, 146 physical
plants, GeoJSON 1:1 with the CSV. IDs use the fresh prefix `STP-GHA-001…`
(the `STP-UP-###` prefix was not reused). Row order is north → south by
town latitude (Kosi precedent); within a town, capacity descending, then
plant name.

## Headline numbers

| | Rows | Capacity (MLD) |
|---|---|---|
| Haryana — operational (Annexure-1) | 75 | 594.75 |
| Haryana — under construction | 6 | 42.7 |
| Haryana — proposed | 6 | 34.0 |
| Punjab — operational (Annexure-I, Aug 2026) | 43 | 343.0 |
| Punjab — non-operational (Annexure-I, Aug 2026) | 1 | 2.0 |
| Punjab — under construction | 5 | 46.0 |
| Punjab — proposed | 8 | 56.0 |
| Rajasthan (Hanumangarh) — operational | 2 | 12.5 |
| **Total** | **146** | **1,130.95** |

- Operational: **120 rows / 950.25 MLD** (Haryana 594.75 + Punjab 343.0 +
  Rajasthan 12.5).
- Non-operational: **1 row / 2.0 MLD** — Lalru 2 MLD (GMADA), Punjab.
- Under construction: **11 rows / 88.7 MLD**.
- Proposed: **14 rows / 90.0 MLD**.
- NGT: **0 meet / 1 fail / 145 not assessed.** MoEFCC: **0 / 0 / 146.**
  The single fail is the Hanumangarh railway-bridge plant (see
  "Compliance rule" below). No per-plant effluent lab value (BOD etc.)
  is published for any plant in this file.
- Utilisation is published per plant for **2 rows only** — the two
  Hanumangarh plants (4.70 and 6.20 MLD). Every other row is blank:
  Haryana publishes utilisation per TOWN, not per plant (see below),
  and Punjab publishes no per-plant utilisation at all.
- Technology is published for **67 rows** (SBR 37, MBBR 17, MBBR+TT 5,
  WSP 4, UASB 1, ASP 1, Vermi-Filtration 1, FAB 1) and blank for 79.

## Sources and vintage (mixed — label as such, not a single-source figure)

- Haryana MPR in NGT OA 673/2018, **Feb 2025** (HSPCB letter
  I/271997/2025 dated 27-05-2025, NMCG) — primary for Haryana.
  `work/stps/raw/haryana_mpr_feb2025.pdf` (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/42_Haryana -
  MPR Feb 2025.pdf`
- Punjab MPR in NGT OA 673/2018, **Aug 2026** (NMCG) — primary for
  Punjab. `work/stps/raw/punjab_mpr_aug2026.pdf` (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/11_Punjab -
  MPR August,2026.pdf`
- Punjab MPR, **Mar 2026** and **Apr 2026** (NMCG) — cross-checks;
  every Mar↔Apr↔Aug difference affecting a row is recorded below.
  `work/stps/raw/punjab_mpr_mar2026.pdf`,
  `work/stps/raw/punjab_mpr_apr2026.pdf`.
- Rajasthan MPR in NGT OA 673/2018, **June 2026** (as on 30.06.2026,
  NMCG) — primary for Hanumangarh.
  `work/stps/raw/rajasthan_mpr_jun2026.pdf` (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/17_Rajasthan -
  MPR June 2026.pdf`
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 — NOT
  used. It is state-level only (Haryana 153 STPs / 1,880 MLD; Punjab
  119 / 1,781 MLD; Rajasthan 114 / 1,086 MLD) with no river split, so
  it cannot source any Ghaggar figure.
- Second-wave verification pass `data/second_wave_verification/ghaggar.md`
  (§3) — the brief for this build; its Oct 2023 Haryana figure and its
  Punjab named-plant list are cross-checked below, not taken on trust.

## Basin context (from the MPRs, not from this file's rows)

- Haryana Ghaggar catchment: sewage generation **298.24 MLD**,
  catchment population **27.6 lakh** (Feb 2025 MPR §I–II). Installed
  594.7 MLD against 298.24 MLD generation — capacity is roughly double
  generation, yet only 461.6 MLD reaches the STPs (77.6%).
- Punjab Ghaggar catchment (Lok Sabha reply, Dec 2024, MoS Jal Shakti
  citing PPCB, via Daily World 09.12.2024): **28 STPs / 291.7 MLD**
  installed + **15 STPs / 97 MLD** under construction. The Aug 2026
  MPR's river-tagged Annexure-I now lists **44 plants / 345 MLD** —
  16 more plants and +53.3 MLD in ~20 months. The growth is real
  (Dhuri/Sanour completed, new rows added) but the two figures are
  different vintages and different counting bases; do not present the
  increase as a single audited trend.
- Assembled basin total (mixed vintages): Haryana 594.75 (Feb 2025) +
  Punjab 345.0 (Aug 2026, existing only) + Hanumangarh 12.5 (June
  2026) = **952.25 MLD installed/operational**; **1,130.95 MLD**
  including under-construction and proposed. HP (Parwanoo/Kala Amb)
  and Chandigarh are excluded — no Ghaggar-split STP figure was found
  for either (see "Gaps").

## Compliance rule — read this before using the grade columns

Following the Son/Gandak precedent, bare self-reported MPR
"Complying"/"Compliant" flags are artefacts, never grades: no Haryana
or Punjab row carries an NGT or MoEFCC grade, even though the MPRs
print "Complying" for most plants. The reasons are the same as in
those builds — the flags name no standard and publish no lab values.

The ONE exception is the Hanumangarh railway-bridge plant
(STP-GHA-130): the Rajasthan MPR's installed-STP table has TWO
compliance columns, "Compliance status based on designed parameters"
and "Compliance status based on Hon'ble NGT order", and this plant
is "Non-complying" in BOTH. Because the table names the NGT-order
standard explicitly, `ngt_compliant=False` is entered for that row.
The other column is "designed parameters", NOT MoEFCC, so
`moefcc_compliant` stays blank for every row in the file, including
this one. If the parent agent disagrees with the exception, the
single-cell change is to blank STP-GHA-130's `ngt_compliant`.

For the record (flags only, not grades):
- Haryana Annexure-1: **70 Complying / 5 Non-Complying** (see the
  discrepancy below). Sampling dates Jan–Feb 2025 are in
  `inspection_date` per row.
- Punjab Annexure-I (Aug 2026 monitoring): **18 Compliant /
  1 Non-Compliant / 25 Not Monitored\***. The one Non-Compliant row
  is Patiala-I (Shermajra) 46 MLD — the largest Ghaggar STP in
  Punjab. Mar and Apr 2026 both listed it Compliant; it flipped in
  Aug 2026. `inspection_date` is "2026-08" (monitoring month) for
  all Punjab rows.
- Rajasthan: railway-bridge 5 MLD Non-complying/Non-complying (both
  columns); Jodkiya Phatak 7.5 MLD has NO row in the installed-STP
  compliance table, so no flag of any kind is recorded for it.

## THE compliance discrepancy (Haryana — resolved, do not pick a winner)

Three figures exist for non-complying Ghaggar-catchment STPs in
Haryana, and they do not agree:

1. **Feb 2025 MPR §III body text: "2 STPs are not meeting the
   prescribed parameters."**
2. **Feb 2025 MPR Annexure-1 header (same document): "5 STPs are not
   meeting the prescribed parameters."** The Annexure-1 table itself
   lists exactly 5 Non-Complying plants, and the §III town table names
   the same 5: Ambala 3 MLD Devi Nagar, Fatehabad 8 MLD Bhuna, Hisar
   4 MLD Kaimri Road, Jind 5 MLD, Pehowa 8 MLD.
3. **Oct 2023 Haryana MPR: 19 of 72 Ghaggar-catchment STPs
   non-complying** (per the second-wave verification pass, source 9;
   72 plants / 553.5 MLD at that vintage).

The file rows the 5 named plants as Non-Complying in their source
text (grades blank per the rule above). The §III "2" is contradicted
by its own annexure in the same PDF — it looks like a stale or
mis-copied summary line, not a real count. The drop from 19 (Oct
2023) to 5 (Feb 2025) is a reporting change, not a demonstrated
improvement: the plant count rose 72 → 75 while the non-complying
count fell by 14 in 16 months with no retrofit programme recorded in
the MPR, and the MPR's own summary line cannot even agree with its
annexure. Record all three figures; do not present "2" or "5" as a
trend, and do not cite the Feb 2025 improvement as real.

## Haryana — transcription notes

- The Annexure-1 rows sum to **594.75 MLD**; the MPR prints the total
  as **594.7 MLD**. The §III town table's 27 town values also sum to
  594.75, so the 0.05 gap is the MPR's own rounding, not a
  transcription error. The file uses the row sum.
- Town-table utilisation (MLD reaching STPs, per town — NOT per
  plant, so not entered in `utilised_mld`): Naraingarh 1.3, Ambala
  29.4, Ratia 6.0, Tohana 9.0, Jhakal Mandi 1.8, Fatehabad 17.5,
  Hisar 98.5, Narnaund 2.4, Narwana 7.5, Uchana 3.8, Jind 32.8,
  Safidon 6.0, Cheeka 9.8, Kaithal 21.5, Kalayat 3.5, Pundri 3.25,
  Shahbad 11.5, Pehowa 8.0, Thanesar 40.0, Kalka 2.6, Pinjore 3.0,
  Panchkula 78.5, Mandi Dabwali 12.0, Kalanwali 6.0, Sirsa 36.0,
  Rania 4.5, Ellenabad 5.5. These sum to 461.65; the MPR prints
  461.6 (same 0.05 rounding). Basin utilisation 461.6/594.7 = 77.6%.
  Note Thanesar is at 40/40 (100%) and Panchkula 78.5/88.5 (88.7%);
  Kaithal is lowest among the big towns at 21.5/40.5 (53%).
- Town assignments follow the §III town table where the Annexure-1
  groups by district/region: **Babyal 10 MLD → Ambala** (Ambala 54 =
  44 + Babyal 10); **Bhuna 8 MLD → Bhuna** (its own town; the town
  table folds it into Fatehabad 33 = 10 + 5 + 10 + Bhuna 8);
  **Kurukshetra HSVP 15 MLD → Thanesar** (Thanesar 40 = 25 + 15);
  the eight small Panchkula ULBD plants (Nangal & Alipur, Kot,
  Khagesara & Toka, Khatoli, Billa, Sukhdarshanpur, Saketri, Ramgarh)
  → Panchkula.
- Annexure-1 #22 reads "1 9 MLD STP Panchkula" — read as **19 MLD**:
  the Panchkula town total 88.5 MLD requires 19 (19+39+15+9+6.5
  small plants = 88.5). A 9 MLD reading would give 78.5 and break
  the town total.
- Annexure-1 #8 dates the Nasirpur plant "31.9.2016" — 31 September
  does not exist; transcribed as printed, flagged here.
- Annexure-1 #60, "5 MLD STP Hisar by PHED in 31.03.2025", has NO
  sampling date, and its commissioning date (31.03.2025) is AFTER the
  MPR's reporting month ("upto February 2025"; the covering letter
  is dated 27-05-2025). It is counted in the 75/594.7 — kept as
  published, flagged here. A newer Haryana MPR should be checked at
  wiring time: the Feb 2025 vintage is 21 months old, and its six
  under-construction completion dates (30.06.2025, 31.07.2025,
  31.12.2025) are all already past.
- Technology comes from the MPR §IX Phase-2 reuse list ("57 STPs
  taken up in phase-2 of Project of re-use of Treated Waste Water"),
  matched to Annexure-1 rows ONLY where capacity AND site name agree.
  29 Haryana rows carry a Phase-2 technology; the rest are blank.
  Deliberately NOT matched: the Phase-2 Narwana rows (3.5 / 3.75 /
  2 MLD) against the Annexure-1 Narwana rows (5 / 7 / 2 MLD) — only
  the 2 MLD row matches; the 5 and 7 MLD plants stay blank. The
  Phase-2 Uchana 2 MLD oxidation-pond row does not match the
  Annexure-1 3 MLD Uchana plant. The Phase-2 Pundri 3.5 MLD row is
  the Pai Road plant (#52), not the generic Pundri 3.5 MLD plant
  (#49), which stays blank. Nasirpur 3.25 MLD has no Phase-2 row.
  For Kaithal Manas Road, Annexure-1 itself prints "(MBBR)" for #46
  and "(SBR)" for #47 — MBBR is used for #46 although the Phase-2
  list gives that plant as MBBR+TT; the difference is recorded in
  the row's source text.
- The §IX Phase-1 reuse list (Barara 4, Naraingarh 3, Narnaund 4,
  Fatehabad 10, Jind 15, Hansi 7.5, Gulha 10, Tohana 10, Jakhal 3,
  Ratia 6.5) is a RETROFIT list for existing plants, not new
  capacity — NOT rowed as separate plants. Hansi's existing plant
  (6.5 MLD in the MPR's "Other STPs" list; 7.5 MLD in Phase-1) is
  not in the Ghaggar Annexure-1 at all; only the PROPOSED 5 MLD
  Hansi plant (Ghaggar proposed table #4) is rowed. Gulha and
  Barara have no Ghaggar Annexure-1 row either.

## Punjab — transcription notes and Mar↔Apr↔Aug conflicts

- Primary vintage is **Aug 2026** (newest). The Aug PDF's text
  extraction drops the "Operational Status" column for many
  Annexure-I rows; where Aug gives no per-row status, the status is
  taken from Apr 2026 (which prints it) — see the per-row conflicts
  below. Monitoring results are Aug 2026 throughout.
- **Promotions Mar→Aug 2026 (real movement, not reclassification):**
  Dhuri 5 MLD (UC 97% Mar → 98% Apr → Annexure-I #140 in Aug) and
  Sanour 4 MLD (UC 90% Mar/Apr → Annexure-I #141 in Aug) are now
  rowed operational. Lalru 3.5 + 3 MLD moved the other way into
  construction: DNIT-stage proposed in Mar/Apr Annexure-III →
  Annexure-II #14–15 in Aug ("Recently Allotted", design under
  process, due 31.01.28); only the Lalru 1 MLD row remains proposed.
- **Patiala 26 MLD (Badi Nadi & Chhoti Nadi Project, PDA)** — the
  verification pass's headline Punjab UC plant — is named ONLY in a
  remark on the Sanour row in Mar/Apr Annexure-II ("Waste Water
  taken in under construction 26 MLD STP by PDA under Badi Nadi &
  Chhoti Nadi Project"). It has no row of its own in any vintage and
  is ABSENT ENTIRELY from the Aug 2026 MPR (no "Badi Nadi", no "26
  MLD", no PDA anywhere in the document). Rowed as under
  construction on the Mar/Apr evidence only, `as_of` 2026-04, with
  no progress %, no date, no contractor and no cost. Its status
  after Apr 2026 is UNKNOWN — do not treat it as completed, and do
  not drop it silently: the Aug omission is unexplained.
- **Sirhind #134 capacity: 5 MLD used / 4 MLD alternate.** Mar 2026
  lists Annexure-I #134 as Sirhind 4 MLD (status '-'); Apr and Aug
  2026 list it as 5 MLD SBR, Operational. The file uses 5 MLD.
  (There are two Sirhind 5 MLD plants in Aug: #27 and #134, both
  PWSSB — distinguished in plant names by serial.)
- **Bhadson district: Patiala used / 'Ferozepur' alternate.** Mar
  2026 prints district and RO as "Ferozepur" for Annexure-I #136
  Bhadson; Apr and Aug 2026 print Patiala. Bhadson is in Patiala
  district (Nabha Tahsil, confirmed by geocoding) — the Mar value
  is a misprint.
- **Status conflicts (kept figure / alternate):**
  1. Patran 4 MLD and Samana 10 MLD: **operational used /
     'Non Operational' (Apr 2026) alternate.** Mar 2026 gives '-';
     Apr 2026 says Non Operational; Aug 2026 monitoring says
     Compliant for both — a non-operating plant cannot produce a
     compliant effluent sample, so Aug governs.
  2. Lalru 2 MLD (GMADA): **non-operational used / '-' (Mar 2026)
     alternate.** Apr 2026 is the newest explicit status statement
     ('Non Operational'); Aug 2026 gives no per-row status and did
     not monitor it. It is the only non-operational row in the file.
  3. Mohali 45 MLD, Banur 1 MLD, Patiala MES 6 MLD, Bahadurgarh 4
     MLD: **operational used / '-' (Mar 2026) alternate.** Apr 2026
     prints Operational for all four; Aug 2026 lists them in the
     existing-STP annexure.
  4. Bhadson 2 MLD: **operational used / '-' (Mar, Apr) alternate.**
     No vintage prints a per-row status; operational per the MPR
     summary (all Annexure-I plants counted operational) plus Aug
     Compliant monitoring.
- **Technology notes:** Amloh prints "RMBR" in Apr 2026 — evidently
  a typo for MBBR; MBBR per Aug 2026 is used. Lalru 1 MLD (PWSSB)
  prints "Vermi-" (Apr, wrapped) / "Vermi-Filtration" (Aug) —
  entered as printed. Boha, Bassi Pathana, Sirhind #27, Sangrur,
  Longowal: SBR filled from Apr/Aug where Mar printed '-'.
- **Bassi Pathana 0.2 MLD proposed row: DROPPED, not rowed.** It
  appears in Mar/Apr Annexure-III (#14, DPR stage) and disappears
  from Aug Annexure-III entirely. No completion is recorded for it
  anywhere; the Aug omission is unexplained, so it is recorded
  here rather than silently deleted.
- **Patiala-I (Shermajra) 46 MLD flipped Compliant (Mar, Apr) →
  Non-Compliant\* (Aug).** It is the largest Ghaggar STP in Punjab
  and the only Ghaggar row non-compliant in Aug 2026. The flag is
  recorded in the source text only, not as a grade.
- **Patiala-I (Shermajra) 46 MLD — DISCREPANCY FLAG (Dec 2026):** the NGT reply, Oct 2026, lists this plant Complying, against Non-Compliant* in Punjab MPR Aug 2026 Annexure-I #101. Needs a check; the Aug 2026 flag stays recorded in the source text, no grade set.
- Punjab state totals for context (Aug 2026 MPR §III): 194 STPs /
  2,425.45 MLD statewide (summary also prints 2,436.40 MLD for
  operational — the MPR's own two figures disagree by 10.95 MLD);
  utilisation 87.44% (statewide, NOT a Ghaggar split); gap 189.15
  MLD; 96 monitored, 77 complying, 19 non-complying statewide.
  No per-plant utilisation is published for any Punjab plant.

## Rajasthan — transcription notes

- Hanumangarh 5 MLD (railway bridge): capacity 5.00, utilised 4.70,
  reuse 3.50, SBR (Annexure-2 #43); CTO "pending"; compliance
  Non-complying on both columns (see "Compliance rule").
- Hanumangarh 7.5 MLD (Jodkiya Phatak): capacity 7.50, utilised
  6.20, reuse 2.30, WSP (Annexure-2 #44). It is under upgradation
  to 13 MLD on SBR technology, 97.40% complete, due Aug 2026
  (Annexure-4 #16, "Hanumangarh Upgradation — 7.50 MLD to 13 MLD",
  +5.5 MLD). The upgrade is NOT rowed as a second plant; the
  existing 7.5 MLD row carries the note. The plant has no row in
  the installed-STP compliance table, so no grade or flag is
  recorded for it. (The MPR spells it "Jodkiya" in Annexure-2 and
  "Jadkiya" in the proposed-STP table; "Jodkiya" used.)
- The Rajasthan MPR's non-complying list (Annexure-3) was checked:
  no Hanumangarh Ghaggar row is legibly extracted there; the
  installed-table dual Non-complying for the railway-bridge plant
  is the grade source, not Annexure-3.

## Exclusions (checked, not included — with reasoning)

- **HP (Parwanoo, Kala Amb):** no Ghaggar-split STP capacity figure
  found in any source read. Kala Amb has a CETP (NGT OA 515/2022
  ATR, Jan 2026), not a municipal STP row. Gap, not rows.
- **Chandigarh:** 6 STPs, 53.85 MGD (~244 MLD) discharging via
  N-Choe/Sukhna Choe (Executing Committee minutes, 13th meeting,
  18.07.2019) — context only; different accounting boundary, not
  counted in the basin totals.
- **Hansi existing plant** (6.5 MLD "Other STPs" / 7.5 MLD Phase-1):
  not in the Ghaggar Annexure-1; only the proposed 5 MLD Hansi
  plant is rowed (see Haryana notes).
- **Gulha 10 MLD, Barara 4 MLD** (Phase-1 reuse list): no Ghaggar
  Annexure-1 row; not rowed.
- **Bassi Pathana 0.2 MLD proposed:** dropped in Aug 2026; see
  Punjab notes.
- **Sri Ganganagar 10 + 15 MLD** (Rajasthan MPR under-construction
  table): not Ghaggar towns; not rowed.
- **Kurali 5 MLD** (Punjab Annexure-I #79): tagged Sutlej, not
  Ghaggar; not rowed.
- **CPCB National Inventory 2021:** state-level only; not usable
  for any river-split figure (see "Sources").

## Gaps (no row — a real absence, not a miss)

- **No operator, contractor, or budget figure for any of the 146
  plants** in any source read (see stp_budgets_NOTES.md).
- **No per-plant utilisation** except the two Hanumangarh plants.
- **No per-plant lab values** (BOD/COD/TSS/FC) for any plant; the
  compliance columns are therefore blank for 145 of 146 rows by
  design, not by omission.
- **No technology** for 79 of 146 rows.
- **HP and Chandigarh** Ghaggar-split STP figures: not found (see
  Exclusions).
- **Haryana vintage is stale:** Feb 2025 (21 months old at build
  time). Its six under-construction completion dates are all past;
  a newer Haryana MPR should be pulled before wiring.
- **Patiala 26 MLD:** status after Apr 2026 unknown (see Punjab
  notes).
- **Ambala Cantt geocode** is the Cantonment Junction node
  (30.3382427, 76.8286956) — the only Nominatim hit; it sits inside
  the Cantonment and is used as the town centroid.
- **Shahpur Machhonda** is geocoded to Shahpur, Ambala
  (30.2991481, 76.8410638); the MPR does not give a more precise
  location.
- **Sanour** is geocoded as Sanaur, Patiala (30.3016735,
  76.4569821) — Nominatim and Photon agree; the MPR spelling
  "Sanour" returned no Nominatim hit.
- **Cheema** is geocoded as Cheema Mandi, Sunam Tahsil, Sangrur
  (30.1005325, 75.6815153) — Nominatim and Photon agree. The
  Moga-district village also called Cheema (30.9297035, 75.1708628)
  is a different settlement and was NOT used.

## Geocoding caveats

- **Coordinates:** 138 of 146 rows are `town-centroid` (no
  plant-gate coordinate is published for any Ghaggar STP; see the
  satellite-verification pass below for the 8 exceptions).
  `raw/geocode_ghaggar.json` holds the Nominatim responses for
  all 67 town keys.
- Same-town plants share one centroid (e.g. all 13 Ambala plants,
  all 12 Panchkula plants, all 5 Patiala-I…IV plants).
- Town spellings in the CSV follow the MPRs (Shahbad, Jhakal Mandi,
  Ghanour, Laungowal/Longowal) except where noted; geocode keys
  use the standard spelling (Shahabad Markanda, Jakhal Mandi,
  Ghanaur).

## Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **8 of 146 plants
are now plotted at their actual sites**
(`coord_accuracy: "satellite-verified"`, 136.25 of 950.25 MLD,
14.3% of operational capacity). All 8 are MEDIUM confidence: the
campus is positively identified on satellite imagery, but
co-located units within a campus are not separately attributable,
so each campus's plants share one campus-centroid point. All 67
towns were searched (z15 wide frames; z17 close frames on place
pins / candidates). Small-town STPs on the Ghaggar are mostly
small MBBR/SBR units with no distinct footprint on the imagery —
hence the low hit rate, which is a finding, not a failure to look.

- **Panchkula main campus (30.6663, 76.8492)** — STP-GHA-006 (39
  MLD), STP-GHA-007 (19 MLD). Large campus SE of Panchkula on the
  Zirakpur road: ~8 round clarifiers + rectangular basins, ~250 m
  across; Google Maps "Sewage Treatment Plant" place pin
  (30.666451, 76.849306) lands on the campus. NOT the Sector-28
  15 MLD plant (no footprint in a z16 frame over Sector 28) and
  NOT Chandimandir 9 MLD.
- **Ambala Baldev Nagar campus (30.3799, 76.7519)** — STP-GHA-051
  (5 MLD Unit-I), STP-GHA-055 (3.25 MLD Unit-II). Campus in the
  Baldev Nagar area, west Ambala City (Naraingarh Road side):
  round clarifiers + rectangular basins; "Government Sewage
  Treatment Plant" place pin (30.379893, 76.751849) lands on the
  campus.
- **Ambala Moti Nagar campus (30.3799, 76.7593)** — STP-GHA-053
  (5 MLD Unit-I), STP-GHA-054 (5 MLD Unit-II). Campus in Moti
  Nagar, west Ambala City, ~700 m east of the Baldev Nagar
  campus: 2 round clarifiers + rectangular basins;
  "Motinagar Sewage Treatment Plant" place pin (30.380054,
  76.759125) lands on the campus.
- **Hisar Tosham Road campus (29.0918, 75.6743)** — STP-GHA-139
  (15 MLD, Dabara Tosham Road). Campus SW of Hisar on the Tosham
  Road line, by a canal: 2 large round clarifiers + rectangular
  basins; "Sewerage Treatment Plant" place pin (29.091578,
  75.674392) lands on the campus. Attributed to the Dabara Tosham
  Road plant on road alignment and ~15 MLD scale — not the 40
  MLD Rishi Nagar plant.
- **Mohali GMADA campus (30.6536, 76.7217)** — STP-GHA-018 (45
  MLD UASB). Large campus in Sector 83: 3 large dark rectangular
  basins + on-site solar arrays, matching the July 2025
  inauguration report of the upgraded 10→15 MGD GMADA plant
  with 1 MW solar (SEAC proceeding ties the GMADA STP to Sector
  83).

Not verified (138 plants — coords left as town centroids, reason
in each row's `notes`):

- **Patiala (Shermajra 46 + 15, Ablowal 10, PUDA 13, MES 6):** the
  largest unfound cluster — 61 MLD at Shermajra alone. No
  footprint in 5 frames (city, south, east, centroid, Sular-area
  z16), although the 46 MLD plant is documented as adjacent to
  village Sher Majra, near Sular, visible from the Patiala bypass
  road, functional since May 2015.
- **Sirsa (Kelnia 20 + 15, Nattar 12.5, HSVP 7.5):** DNIT
  evidence puts the Kelnia Road STPs (15 + 20 MLD at MPS Kelnia)
  on Kelnia Road SW of the city and the Nattar plant at MPS
  Nattar Road, but no footprint was found in 3 wide frames, 2
  place-pin close frames (Kelnia village pin lands in fields;
  Delhi Bypass Rd pin lands on roadside trees) or a z16 Kelnia
  Rd frame.
- **Hisar (Rishi Nagar 40, Azad Nagar 15, HSVP 15, Dabra 8,
  Kaimri 4, PHED 5):** no footprint in 3 wide frames; only the
  Tosham Road campus was found.
- **Ambala (Babyal 10, Model Town 6, HSVP 5, Nasirpur 3.25,
  Naya Gaon 3.25 + 3, Devi Nagar 3, Sector-7 2, Sadopur 0.25):**
  no separate footprint; only the Baldev Nagar and Moti Nagar
  campuses west of the city were identified.
- **Kaithal (10 + 10 + 10 + 7.5 + Keorak 3), Jind (15 + 10 + 7 +
  5), Thanesar (25 SBR Narkatari Road + 15 HSVP), Narwana (7 + 5
  + 2), Fatehabad (10 + 10 + 5), Mandi Gobindgarh (25 + 12 + 3),
  Rajpura (7 + 10), Zirakpur 17, Cheeka 10, Tohana 10, Kalanwali
  9.5, Safidon 9, Sunam 8, Pehowa 8, Bhuna 8, Ellenabad 7.5,
  Budhlada 7, Pundri 7, Ratia 6.5, Dera Bassi 6, Rania 6,
  Pinjore 5, Banur 5, Dhuri 5, Longowal 5, Kalayat 5, Kalka 4.75,
  Uchana 4.5, Chaura 4, Sanour 4, Bahadurgarh 4, Sangrur 4,
  Patran 4, Lehragaga 4, Sardulgarh 4, Narnaund 4, Bassi Pathana
  3, Amloh 3, Naraingarh 3, Bhikhi 3, Bareta 3, Khanauri 3,
  Moonak 3, Jhakhal Mandi 3, Bhadson 2, Ghanour 2, Boha 2,
  Hanumangarh 7.5 + 5:** no footprint found in each town's
  z15 wide frame (Rajpura place pin lands on a village pond in
  fields ~9 km NNE of Rajpura; Zirakpur frame had cloud over the
  town centre).
- **Panchkula remainder:** Sector-28 15 (no footprint in a z16
  frame over Sector 28), Chandimandir 9 (military plant, no
  separate footprint), 8 small ULBD plants 0.5–1.5 MLD (no
  distinct footprint).
- **≤1 MLD operational (11 plants):** structurally unverifiable
  — packaged units with no distinct footprint (Kalka 0.25,
  Panchkula 0.75 × 4 + 0.5 × 2, Banur 1, Lalru 1, Sadopur 0.25).
- **Under construction (11):** no construction footprint found
  for any — Ambala 12 Cross Road + Khuda Khurd 12, Shahpur
  Machhonda 7.5 (96% progress Feb 2025, imagery may predate
  completion), Sangrur 11 (89% Aug 2026), Patiala 26 (no
  published site), Cheema 2.5 (40%), Siwan 4 (40%), Adampur 5
  (40%), Lalru 3.5 + 3 (recently allotted, design under process —
  no basins built yet).
- **Proposed (14):** nothing built yet, no satellite search
  spent. **Non-operational (1):** Lalru 2 MLD GMADA — no
  footprint found.

Flags (data decisions for the user, not fixed in this pass):

- **Town centroids badly wrong** (confirmed on imagery, per
  protocol §6 left as-is): Patiala centroid (30.2092778,
  76.3397231) is ~14 km south of Patiala city (~30.34, 76.38)
  in farmland; Hisar centroid (29.2396596, 75.8174505) is ~14 km
  NE of Hisar city (~29.15, 75.72); Fatehabad centroid
  (29.5359209, 75.5752901) is ~11 km east of the town
  (~29.52, 75.46); Hanumangarh centroid (29.3659533, 74.2984290)
  is ~25 km south of Hanumangarh town (~29.58, 74.32), at the
  Ghaggar river-bridge area — which matches the 5 MLD plant's
  "near railway bridge over Ghaggar river" description.
- **Ambala Baldev Nagar attribution** is a judgment call: the
  place pin + locality match, but the two units are not
  separately attributable, and the Baldev Nagar Unit-I/II rows
  are the best fit among the unmatched Ambala plants.
- **Hisar Tosham Road attribution** is road-based: the campus
  sits on the Tosham Road line at ~15 MLD scale, but no document
  ties this exact site to the Dabara Tosham Road plant.
- **Panchkula main-campus attribution** is scale-based: the
  campus is ~250 m across with ~8 clarifiers, consistent with
  the generic 39 + 19 MLD plants, not with the 15 MLD Sector-28
  plant; the generic rows carry no locality in the MPR.
- **Patiala Shermajra 61 MLD unfound** is the biggest gap in
  this pass: a documented, operational, bypass-visible campus
  that did not appear in 5 frames — the site may sit outside
  the frames searched (east of the bypass, toward Sular, or
  north of the city).

## Cross-checks

- **Haryana Annexure-1 vs §III town table:** every one of the 27
  town totals reconciles exactly (see "Haryana — transcription
  notes" for the Babyal/Bhuna/Kurukshetra groupings). Row sum
  594.75 vs MPR printed total 594.7 (0.05 rounding, MPR's own).
- **Punjab Annexure-I Ghaggar rows:** 42 in Mar 2026 (335 MLD) →
  42 in Apr 2026 (336 MLD, Sirhind #134 4→5) → 44 in Aug 2026
  (345 MLD, + Dhuri 5 + Sanour 4). The row SET is stable; only
  statuses, technologies and monitoring move between vintages.
- **Lok Sabha Dec 2024 (28 STPs / 291.7 MLD, Punjab)** vs Aug 2026
  Annexure-I (44 / 345 MLD): different vintages; the increase is
  consistent with the Dhuri/Sanour completions and new rows, but
  is not presented as an audited trend.
- **Hanumangarh:** 5.0 + 7.5 = 12.5 MLD in the June 2026 MPR
  (Annexure-2 #43–44); identical capacities in the Apr, Jul and
  Aug 2026 Rajasthan MPRs (utilisation 4.70/6.20 in June; 4.80/6.90
  in Jul/Aug — monthly variation, June values used).
