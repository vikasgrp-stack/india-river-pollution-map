# Mahi — Coverage and Gaps

Built 28 Nov 2026 (backlog rank 14). Coordinator + 5 workers. Verification:
`work/verify_mahi.py` — **79 pass / 0 fail / 2 findings**. Data only: nothing
wired into `app.js`/`index.html`, nothing pushed, no other river touched.

## Headline totals (all recomputed from the files by verify_mahi.py)

- **River:** OSM relation 11891250, centreline **555.3 km** (published 583 km,
  CWC — 167 km MP / 174 km RJ / 242 km GJ; OSM −27.7 km, −4.7%, recorded
  honestly). Source near Minda village, south of Sardarpur, Dhar district,
  MP (75.0254E, 22.6350N); mouth Gulf of Khambhat near Kathana, Anand
  district, Gujarat (72.7661E, 22.2129N). 10 km corridor 10,215 km².
- **Corridor population:** GHSL 2020 **4,842,584** (12,966 cells);
  WorldPop 2020 **5,094,746** (+5.2% vs GHSL, both computed, neither
  adjusted — read from the complete Godavari local copy).
- **Drains: 1** — 1 measured / 0 estimated / 0 unmeasured. Measured
  **52.50 MLD / 4.10 TPD** (VECL outfall at J-Point, Sept 2022). Tapped 0 /
  partially tapped 1 / untapped 0. **This is a one-outfall river.**
- **STPs: 54 rows / 54 plants, 1,253.47 MLD** — 33 operational (848.52 MLD)
  / 10 under construction / 11 proposed; utilised 603.49 MLD = **71.1%** of
  operational capacity. **NGT 9 meet / 7 fail / 38 not assessed; MoEFCC 13
  meet / 3 fail / 38 not assessed.** Budgets **3 of 54 disclose, ₹242.31
  crore** (all AMRUT portal, all whole-scheme figures); zero funds
  released/utilised or contractor figures anywhere.
- **Water quality: 25 stations** (17 main stem + J-Point + 7 tributary),
  2024 snapshots. Worst by BOD annual mean **MHI-05 Mahi Dam, Bhor Khera
  2.9 mg/l** (n=2, thin basis, flagged); worst station maximum on record
  Umeta Bridge 12.0 mg/l (PRS 2022). Worst by FC median MHI-05, 77 MPN/100
  ml. Lowest DO annual minimum 5.1 mg/l (MHI-05 and MHI-19). Worst stretch
  **Kotna to Mujpur, Priority III (PRS 2022); redefined in PRS 2025 as
  Sevalia to Bahadarpur, BOD 4.5–7, Priority IV.** MP/Rajasthan stretch
  Bajna village to D/S Kadana Dam, max BOD 6, Priority V. DO nil at 0
  stations. All 2024 FC medians far below the 500 bathing criterion.
- **Towns: 10**, Census 2011 sum **2,177,318**, MLAs 10/10 verified
  (Gujarat 2022 for 9 towns, Rajasthan 2023 for Banswara).
- **Industries: 13 rows, all 13 carry a figure, NO basin total** — bases are
  mixed (design flow, committed quantities, actual discharges) and must
  never be summed (the 193.67 MLD arithmetic total is meaningless).
- **Drain courses: 0.**

## The Priority correction (read this first)

The build brief described the Mahi as "CPCB Priority II (Vadodara–Anand)".
**That is wrong and is corrected everywhere in the NOTES.** Verified against
CPCB's Sept 2018 list (via PIB) and PRS 2022/2025: the Mahi is **Priority
IV, Sevalia to Bahadarpur, BOD 4.5–7 mg/l** (PRS 2022: Priority III, Kotna
to Mujpur, max BOD 12.0). Priority II in Gujarat is the **Vishwamitri**
(Vadodara to Asod, BOD 6–21) — almost certainly the source of the
conflation. The Vishwamitri is not a Mahi tributary (it joins the Dhadhar,
a separate catchment). Do not use Priority II for the Mahi in wiring,
video, or any other output.

## The Vadodara scope finding

Vadodara is 80% of the file's operating STP capacity (683 of 848.52 MLD,
18 rows) but **does NOT discharge to the Mahi** — its STPs drain to the
Vishwamitri → Dhadhar, an independent catchment outside the Mahi basin
(CPCB). The 18 Vadodara rows are included per the build brief and flagged
on every row (14 of 18 cite the Vishwamitri in their source string); they
can move as a block if wiring decides otherwise. The Mahi main stem in
Gujarat has **no STP at all** (MPR Mahi action plan: "---"). Lunawada does
have a 5.6 MLD plant; Kadana and Sevalia have none. Vadodara's sewage
(Atladara STP) goes to the Vishwamitri, which is also why no Vadodara
municipal drain is rowed.

## Biggest gaps

1. **No drain inventory exists for the Mahi.** The May 2026 Gujarat MPR's
   Mahi section is river water quality at Sevalia only — no drain/STP/CETP
   sub-sections at all. Sevalia and Vasad municipal drains are named in the
   PRS definition but no drain name, count or flow is published for either
   town. Upper Mahi (Ratlam, Jaora, Banswara, Godhra, Dahod) has no named
   drains or flows. The Mini river is documented by CPCB 2010 as carrying
   industrial + domestic wastewater into the Mahi, but no named drain or
   flow.
2. **No measured VECL discharge exists in any published source** — only the
   145 MLD design average flow and the 54.02 MLD committed total (both
   Feb 2010-vintage). OCEMS/RTOM flow meters exist at J-Point (since Jun
   2022) but publish no flow number. The 4.10 TPD drain load is a
   one-month snapshot (Sept 2022), after a sharp improvement.
3. **No river-water station between Mujpur and the Gulf** — the whole tidal
   reach around J-Point is unmeasured; the estuary's river-water BOD/DO/FC
   are unknown in every source checked. No stations at Khambhat,
   Bahadarpur, or Kotna (the PRS stretch endpoints) or at Galteshwar/Kamboi.
4. **Gujarat NWMP 2024 BOD is unreadable below 1.0 mg/l** (reporting floor:
   min=max=mean=1.0, std 0.0 at 11 of 12 Gujarat stations) — the Gujarat
   reach cannot be ranked on BOD from NWMP 2024.
5. **No per-plant effluent lab data** for 38 of 54 STPs — compliance
   ungradeable for them; 51 of 54 budgets undisclosed. Single-month NGT
   grades are volatile: the two August-2026 lab tables for the same 14
   Vadodara plants disagree (grades use the Dhadhar table as primary;
   Bhayli, Vemali and Atladara-84 would flip on the alternate set).
6. **No J-Point effluent series after Sept 2022** located; the 9 km
   open-channel replacement (due Jul 2023 per VECL's submission) is
   unverified. One unresolved conflict: GPCB MINARS yearly-average DO 3.8
   mg/l at Umeta (2022–23) vs NWMP 2024 DO range 6.8–7.8 at the same
   station — recorded as reported, not in any cell.
7. **All per-industry figures are Feb 2010**; no post-2010 per-industry
   volumes found. Makarpura/Ranoli/Savli could not be rowed — no
   Mahi-linked published figure (Makarpura drains to the Vishwamitri;
   Savli Biotech Park CETP 0.32 MLD has no published Mahi link).
8. **Thin data at the "worst" stations:** Mahi Dam n=2 for everything;
   500 m D/S Kadana n=1; Bajna FC/TC medians on n=3.
9. **MPPCB Betwa-style action plan gap, Mahi edition:** the MPPCB Mahi
   action plan PDF was not retrieved in this build; the Gujarat MPR and
   CPCB sources carry the file. The MP/Rajasthan mid-stretch is
   comparatively clean and data-poor — do not overstate it.
10. **No plant-gate coordinates** for any industry except the Nandesari
    CETP (EIA polygon); EICL's plant location is unknown. Corridor
    distances are approximate (waypoint polyline; Overpass API blocked from
    this environment — the river worker's centreline may refine by ~1–3 km).

## Verification findings (2, both expected — no rows added silently)

- **STP towns with no people.csv row (27):** Alirajpur, Balasinor, Bhavra,
  Chhota Udepur, Dahod, Devgadh Baria, Dungarpur, Godhra, Jhabua, Jhalod,
  Jobat, Kaalol, Kushalgarh, Lunavada, Meghnagar, Petlawad, Ranapur,
  Sagwara, Santrampur, Sardarpur, Savli, Shahera, Sojitra, Tarapur,
  Thandla, Vallabh Vidyanagar, Waghodiya. Small ULBs across MP/Rajasthan/
  Gujarat; the towns layer covers the 10 main corridor towns. Note:
  "Lunavada" (STP file) is a spelling variant of "Lunawada" (people.csv) —
  the same town.
- **Industries towns with no people.csv row (1):** Nandesari (industrial
  locality, not a Census town in people.csv).

## Traps caught (all in the NOTES)

- **Priority II → Priority IV** (see above) — the brief's priority class
  was wrong; the Vishwamitri is the Priority II river in Gujarat.
- **Vishwamitri/Dhadhar exclusion:** Vadodara STPs and Makarpura drain to
  the Vishwamitri, not the Mahi; flagged, not silently dropped.
- **Shedhi is a Sabarmati tributary, not Mahi** — Nadiad (51.26 MLD, with
  True/True lab values), Kheda, Kapadvanj, Umreth, Mehemdabad, Kanjari +
  proposed Mahudha/Dakor/Nadiad 15+25 are excluded and handed over to the
  Sabarmati file with full figures in stps_NOTES.md. Same logic excluded
  Dhar/Kukshi/Mandav (Narmada basin), Ratlam (already STP-CHA-040/041 in
  Chambal), and Halol 12.35 MLD (Dhadhar headwaters).
- **CETP outfalls and the old open channel not rowed separately** — all
  inside the 50–55 MLD VECL receipt; rowing them would double-count.
  Design capacity 295 MLD and the self-contradictory "peak 145 / average
  218 MLD" line not used as flow. WorstPolluted.org's "120 million litres
  annually" (≈0.33 MLD) rejected as a units error.
- **Vasad population conflict** (14,384 vs 12,582); **two Sevaliyas**;
  Sevaliya "2,466" is mislabelled Agarwada; Kadana "129,545" is the taluka;
  Khambhat "201,964", Petlad "227,031", Banswara "100,128" all wrong/stale;
  Anand M+OG conflation (198,282 M-only, children 21,269 verified).
- **MLA corrections:** Borsad is Ramanbhai Solanki (BJP) — Rajendrasinh
  Parmar was runner-up, not winner; Vasad is in Anklav AC (Amit Chavda,
  INC), not Anand AC; Sevalia is in Lunawada AC.
- **AMRUT traps:** Tarsali/Sherkhi AMRUT entries say 60 MLD vs MPR's
  50/100 MLD (attached with caveats); identical ₹101.25 cr for both;
  Undera has a second ₹6.42 cr entry (alternate); the Kaalol 33.1 MLD
  ₹38.47 cr AMRUT entry is a Kalol/Kaalol ULB mix-up on the portal — not
  used; Anand's 10 MLD ₹14.06 cr AMRUT STP conflicts with the MPR's
  "Project Cancelled" — no row carried.
- **Chhani capacity conflict:** GPCB ID 77826 is "50 MLD" in Annexure-I(A)
  + Vishwamitri table but "60 MLD" in the Dhadhar results table — row
  carries 50, 60 is the alternate. No 15th Vadodara plant.
- **GSFC/IOCL individual discharges not rowed** (inside the 50–55 MLD).
- **J-Point location:** Sarod village, Jambusar taluka, Bharuch district
  (south bank) per the NGT report — not Padra, Vadodara; coordinate is the
  geocoded village point, labelled approximate.
- **Pipeline leaks** (Kareli/Dabka/Mujpur/Umaraya/Nodhana) and the Nov 2026
  GPCB closure notices (Poicha/Savli — unverifiable, no flows) are dated
  events in the NOTES, not rows.
- **"Treated effluent" framing vs the non-compliance record:** the VECL
  channel is described as carrying "treated effluent", but CPCB found the
  J-Point discharge non-compliant in 2015–18 (COD 1.36–11.39×, BOD
  2.44–5.56× the standard) and again in 2020 sampling (COD 1,065 vs 250,
  chloride 7,497 vs 600) — both recorded with dates in wq_NOTES.md and the
  MHI-18 source string; the framing and the record are both shown, neither
  is presented as the whole story.
- **J-Point effluent figures are outfall readings, not river-water annual
  means** — they live only in the MHI-18 source string, never in numeric
  cells.

## Overlaps

**None.** `grep -ri mahi` over `data/ganga/` returns only West Bengal town
names (Mahishrekha, Mahiari) — no Mahi river rows. STP ids use the fresh
STP-MHI-001…054 prefix — no collision (STP-MAH is Mahanadi). WQ codes
MHI-01…25.

## Wiring notes (for the next worker)

- Extend `loadRiverData`'s `stp_budgets.csv` load to Mahi.
- **Do not overstate: the estuary, not the whole river, is the disaster.**
  Lead with the VECL/J-Point story and the Priority IV stretch; state
  plainly that the mid-stretch is comparatively clean and data-poor, that
  no plant has a published pass/fail grade for 38 of 54 plants, and that
  the 4.10 TPD drain load is a single-month snapshot.
- The Mahi is **Priority IV (PRS 2025), Priority III (PRS 2022)** — never
  Priority II.
- Industries have **no single effluent total** — do not sum the bases; do
  not present the 145 MLD VECL design flow as a measured discharge.
- The 18 Vadodara STP rows do not discharge to the Mahi — flag them as
  such on the map (they drain to the Vishwamitri → Dhadhar).
- WQ per-year columns are 2024 snapshots only; the per-year chart will
  show "—" with the caveat. The Sevalia GPCB monthly series (Jun 2021–Nov
  2025) is in the source string, not in per-year cells.
- Never present the 11 proposed plants as operating capacity; never present
  the VECL 295 MLD design capacity as a flow.
