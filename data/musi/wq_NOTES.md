# Musi river — water quality notes

12 stations, upstream to downstream (Osman Sagar / Gandipet to the Krishna
confluence at Wadapally). Single state: Telangana. Built 27 Nov 2026 by
`work/build_wq_musi.py` (reproducible; re-running it regenerates
`water_quality.csv` + `water_quality.geojson` exactly).

## The headline numbers

- **Worst station: Moosarambagh Bridge, Hyderabad (MUS-03) — BOD 44 mg/l
  (2019 annual figure); maximum BOD 66 mg/l over 2019 & 2021.** For scale,
  the CPCB bathing standard is BOD ≤ 3 mg/l and DO ≥ 5 mg/l: the 2019
  figure is ~15× the bathing BOD limit, the 66 mg/l maximum ~22×.
  Sources: TSPCB table in NGT OA 426/2018 (44.0, 2019); CPCB, "Polluted
  River Stretches for Restoration of Water Quality — 2022", Annexure I
  (NWMP station 4656, max BOD 66.0 over 2019 & 2021).
- **Worst stretch (CPCB, Nov 2022): "Bapughat to Rudravelly, Kasaniguda
  to Valigonda", max BOD 66.0 mg/l, Priority I.** CPCB 2022, Table 28
  (Telangana), data years 2019 & 2021. In CPCB's Sept 2018 assessment the
  stretch was "Hyderabad to Nalgonda", also Priority I (CPCB 2022,
  Annexure IX comparison). The NGT (OA 426/2018, order 21.09.2020) records
  that on the SPCB's 2014–18 assessment the water was "not fit even for
  irrigation (Class-E)".
- **Priority class: I (worst class, BOD > 30 mg/l)**, continuously since
  at least the 2010 CPCB assessment (Nagole 34 mg/l, Hyderabad d/s
  23 mg/l, then in undivided Andhra Pradesh), through 2018 and 2022.
- **Dissolved oxygen is effectively nil (< 0.1 mg/l, recorded as 0) at 4
  of the 12 stations at least once in 2017–2019:** Bapughat (2017, 2019),
  Moosarambagh (2017, 2018), Nagole (2018, 2019), Pratapasingaram (2017).
  In the latest year with data (Nov 2021), no station recorded nil, but
  five Hyderabad stations sat at DO 0.3 mg/l (Bapughat, Moosarambagh,
  Nagole, Peerjadiguda, Pratapasingaram) — 17× below the ≥ 5 mg/l bathing
  minimum. The river recovers downstream: DO 5.6–6.3 mg/l from
  Rudravelly to Wadapally in 2020–2021.
- **Faecal coliform (2021, latest published): highest at Nagole, 110
  MPN/100 ml (Nov 2021; 140 in Oct 2021).** All 2021 FC values (2–110)
  sit below the CPCB bathing desirable limit of 500 MPN/100 ml — the
  bacterial picture in 2021 looks far better than the oxygen picture.
  Do NOT compare these with the 2017–2020 **total** coliform figures
  below: different parameter. Worst total coliform was Bapughat, 6,050
  MPN/100 ml (2017), then Moosarambagh, 4,230 (2017).
- **pH is unremarkable wherever measured (2021 only): 6.97–8.21**,
  inside the 6.5–8.5 bathing range at every station.

## Are the years a comparable series? No — snapshots, not a series

Say this plainly: **the per-year columns are non-comparable snapshots
from two different reporting modes, not a time series.** Do not chart
them as a trend.

| Source | Years | What it is |
|---|---|---|
| TSPCB 12-station table in NGT OA 426/2018 committee report 20.01.2021 (NGT order 22.02.2021) | 2017–Nov 2020 | One published value per station per year (DO, BOD, total coliform). The report does **not** state whether each annual figure is a mean, a median or a max. |
| Telangana Monthly Progress Report Oct–Dec 2021 (NGT OA 673/2018), NMCG | Oct & Nov 2021 | Single monthly grab samples (DO, pH, BOD, faecal coliform, total coliform). November 2021 is used as the 2021 snapshot (latest month; also the worse month for BOD/DO at every station — see table below). |
| CPCB, "Polluted River Stretches … 2022" (Nov 2022), Annexure I | 2019 & 2021 combined | Location-wise **maximum** BOD only, no year split — cannot go in per-year columns. Used for the worst-station call and per-station notes. |

Evidence the 2017–2020 annual figures are **not** maxima: CPCB's
2019-&-2021 maxima exceed the NGT table's 2019 figures at the same
stations — Moosarambagh max 66.0 vs annual 44.0; Pillapalli 46.0 vs
27.0; Bapughat 46.0 vs 30.0; Nagole 43.0 vs 30.0; Pratapasingaram 33.0
vs 24.0; Peerjadiguda 31.0 vs 30.0. The annual figures behave like
means. Consequences, applied in the build:

- `bod_trend` and `bod_change_pct` are **blank for every station**. No
  station has two genuinely comparable BOD values.
- The visible 2019→2020 fall at Hyderabad stations (e.g. Moosarambagh
  44→15, Bapughat 30→14, Nagole 30→17) is **not** presented as an
  improvement trend: 2020 sampling ran through the COVID lockdown
  months, and a published lockdown study using TSPCB portal data for
  Jan–May 2020 at Bapughat, Moosarambagh, Nagole and Peerjadiguda
  reports a temporary recovery during lockdown — a one-off disruption,
  not a series.
- The 2021 monthly grabs are also much lower than the 2017–2019 annual
  figures at the same stations (Moosarambagh Nov 2021 BOD 11 vs 44 in
  2019). Same caution: different reporting modes, no trend claimed.

## Sources used

1. **NGT OA 426/2018, committee report dated 20.01.2021** (Mohammed
   Nayeem Pasha & Anr. v State of Telangana), reproduced in the NGT
   order dated 22.02.2021 (indiankanoon.org/doc/176323230/): TSPCB
   monitoring at 12 locations "from Osman Sagar to Nalgonda (Wadapally),
   where it finally meets River Krishna", 2017 to Nov 2020. "The river
   water quality data during 2017-till date suggest that all the analysed
   parameters were not meeting the permissible limits as prescribed for
   class B for bathing standards." This is the source of all
   bod/do_2017–2020 cells and of the total-coliform table below.
2. **Telangana Monthly Progress Report, Oct–Dec 2021** (NGT OA 673/2018,
   NMCG): TSPCB monthly analysis reports for Oct 2021 and Nov 2021
   (DO, pH, conductivity, BOD, faecal coliform, total coliform) at the
   Musi stations. No December 2021 river table is included in the
   report. Source of all bod/do/ph/fc_2021 cells (November snapshot).
3. **CPCB, "Polluted River Stretches for Restoration of Water Quality —
   2022" (Nov 2022)**: Table 28 (Musi stretch, max BOD 66.0, Priority
   I), Annexure I (location-wise max BOD 2019 & 2021 + NWMP station
   codes), Annexure IX (2018 stretch "Hyderabad to Nalgonda", Priority
   I). Data years 2019 & 2021; NWMP network 4,484 locations.
4. **Hyderabad Mail, 2 Nov 2026** (TGPCB report to the Government of
   Telangana): stretch-level Musi BOD 9 mg/l, "Bapughat to Wadapally".
   Notes only — a stretch figure, not attributable to any station, and
   2026 is outside the schema's year columns.
5. **CWC monitoring via Trity Enviro, reported 26 Oct 2026** (August
   2026 figures; year inferred from the article's date): Musi at
   Valigonda DO 1.28 mg/l, BOD 10.94 mg/l — much worse than Valigonda's
   Nov 2021 reading (DO 6.1, BOD 4.2). Notes only; 2026 is outside the
   schema. Single-month reading, not a series.
6. Corroboration only (no values taken): "Spatial and seasonal
   assessment of water quality of Musi River, India", Cleaner Water,
   June 2025 (4 stations: Osman Sagar, Bapughat, Musarambagh, Nagole;
   WAWQI averages 38 / 175 / 197 / 179 — water unfit for consumption
   except at Osman Sagar); CPCB "Status of Water Quality in India
   2005" (Musi at Hyderabad max BOD 225 mg/l — historical context only,
   no station attribution); CPCB "Polluted River Stretches in India —
   Criteria and Status", Jan 2010 (Nagole 34 mg/l).

## Per-station notes

NWMP station codes are from CPCB 2022, Annexure I. "Max BOD" is the
CPCB 2019-&-2021 maximum at that station (not split by year).
"TC" = total coliform (MPN/100 ml), 2017 / 2018 / 2019 / 2020 (to Nov),
source [1]. "—" = not published that year.

- **MUS-01 Gandipet (Osman Sagar lake)** — cleanest station: BOD
  2.0–3.0, DO 5.2–6.0 throughout. No NWMP code in CPCB Annexure I
  (TSPCB-only station in the NGT table). No 2021 values: the station
  does not appear in the Oct–Dec 2021 MPR tables. TC 41 / 83 / 32 / 26.
- **MUS-02 Bapughat Sangam** — NWMP 4253. Max BOD 46.0. DO <0.1 in
  2017 and 2019 (recorded 0). Worst total coliform in the dataset:
  6,050 (2017). TC 6,050 / 400 / 808 / 1,036. Oct 2021: DO 1.8, pH 8.48,
  BOD 4.0, FC 84.
- **MUS-03 Moosarambagh Bridge** — NWMP 4656. Worst station (see
  above): annual BOD 37 / 40 / 44 / 15; max BOD 66.0. DO <0.1 in 2017
  and 2018 (recorded 0). TC 4,230 / 710 / 751 / 1,090. Oct 2021: DO 0.6,
  pH 7.97, BOD 6, FC 79.
- **MUS-04 Nagole Bridge** — NWMP 2339. Max BOD 43.0. DO <0.1 in 2018
  and 2019 (recorded 0). Highest 2021 faecal coliform: 110 (Nov),
  140 (Oct). TC 514 / 112 / 737 / 1,600. Oct 2021: DO 0.3, pH 7.48,
  BOD 6.2, FC 140. (CPCB's Jan 2010 report already listed Nagole at
  BOD 34 mg/l.)
- **MUS-05 Peerjadiguda** — NWMP 4660. Max BOD 31.0. TC 684 / 27 /
  803 / 1,002. Oct 2021: DO 0.3, pH 7.31, BOD 6.2, FC 93. (The MPR
  also lists a separate NWMP station, "Outlet of Nalla Cheruvu,
  Peerajadiguda", NWMP 4659, max BOD 32.0 — a lake outlet, NOT a river
  station, so it has no row here.)
- **MUS-06 Pratapasingaram (d/s)** — NWMP 1173. Max BOD 33.0. DO <0.1
  in 2017 (recorded 0). TC 144 / 112 / 949 / 782. Oct 2021: DO 0.3,
  pH 7.39, BOD 6, FC 120.
- **MUS-07 Pillaipalli** — NWMP 4657. Max BOD 46.0 (vs annual max
  27.0 in 2019 — the largest mean/max gap in the dataset). TC 101 /
  190 / 779 / 648. Oct 2021: DO 1.7, pH 7.45, BOD 4.0, FC 70.
- **MUS-08 Rudravelly Bridge** — NWMP 4254. Max BOD 7.0. First station
  downstream where DO stays above 5 mg/l in every year. TC 104 / 100 /
  66 / 123. Oct 2021: DO 6.1, pH 7.02, BOD 5.0, FC 6.
- **MUS-09 Valigonda Bridge** — NWMP 4658. Max BOD 6.2. No 2017
  values published ("—" in the NGT table); earliest year is 2018. TC
  — / 48 / 77 / 81. Oct 2021: DO 6.2, pH 7.23, BOD 3.3, FC 2. Post-schema
  flag: CWC Aug 2026 reading here was DO 1.28, BOD 10.94 (source [5]) —
  if confirmed by later CWC releases, the downstream recovery seen in
  2020–2021 did not hold.
- **MUS-10 Kasaniguda (Solipet)** — NWMP 3082, listed by CPCB as
  "River Musi Reservoir at Kasaniguda" (the Musi Project reservoir,
  built 1963 near Solipet village). Max BOD 5.6. TC 954 / 134 / 52 / 38.
  Oct 2021: DO 6.3, pH 7.37, BOD 3.0, FC 4.
- **MUS-11 Bheemaram Bridge** — no NWMP code in CPCB Annexure I
  (TSPCB-only station). No 2017 values published; no 2021 values (not
  in the MPR tables). TC — / 90 / 69 / 27. Coordinates are for
  Bheemavaram village, Kethepally mandal — its gram panchayat is
  Bheemaram, and the village is described as a Musi riverside village.
- **MUS-12 River Krishna at Wadapally** — NWMP 1465 ("River Krishna
  at Wadapally after confl. with R. Musi"), max BOD 3.2. This is the
  confluence reference point at the end of the TSPCB Musi run, NOT a
  Musi station: the Musi joins the Krishna here (Wadapally, formerly
  Wazeerabad/Vazeerabad). TC 642 / 108 / 28 / 175. Oct 2021: DO 6.3,
  pH 7.45, BOD 2.2, FC 6.

## Coordinates

No published station coordinates were found in any source. Every point
is a named place snapped to the river centreline near that place; the
`coord_source` field states which for each row. Hyderabad bridges
(Bapughat, Moosarambagh, Nagole) and the reservoir at Kasaniguda are
geocoded to street/full-address level; Valigonda (Wikipedia town
coordinates 17.3667 N, 79.05 E) and Wadapally (Wikipedia 16.698 N,
79.659 E) use published town coordinates; Pillaipalli, Rudravelly,
Pratapasingaram and Peerjadiguda are district/street-level geocodes.
Downstream order follows the TSPCB/NMCG station order, which both
sources list identically (Valigonda → Kasaniguda → Bheemaram →
Wadapally), and the coordinates run monotonically south-east along
that order.

## Gaps — what is missing

- **No monitoring upstream of Osman Sagar.** The Musi rises in the
  Ananthagiri Hills near Vikarabad and flows ~256 km to Wadapally, but
  no published WQ station covers the Ananthagiri–Vikarabad–Osman Sagar
  reach. No origin row was invented.
- **No per-station values for 2014–2016.** The NGT order cites a SPCB
  2014–18 assessment (water unfit even for irrigation) but no station
  table for those years was found.
- **No per-station values for 2022–2025.** TSPCB publishes monthly
  water-quality data on its portal (tspcb.cgg.gov.in, Envdata page),
  but no retrievable published per-station Musi table for 2022–2025
  was found in this pass; the only later figures are stretch-level
  (TGPCB via Hyderabad Mail, Nov 2026: BOD 9 mg/l Bapughat–Wadapally)
  or single-month (CWC Aug 2026 at Valigonda). All bod/do/ph/fc
  2022–2025 cells are blank.
- **No pH before 2021; no faecal coliform before 2021** (only total
  coliform 2017–2020, a different parameter, tabulated above rather
  than forced into the FC columns). **No faecal streptococci (FS)
  values found anywhere** — fs columns blank throughout. **No
  TN/TP (nutrient) values** published for these stations.
- **No real-time / continuous water-quality stations** found on the
  Musi. The NGT record notes OCEMS (online continuous effluent
  monitoring) was *proposed* for the 20 HMWSSB STPs, not for the river.
- **December 2021 monthly table missing** from the Telangana MPR
  Oct–Dec 2021 (only October and November river tables are included),
  so the 2021 snapshot rests on two months, November being the later.
- **Two stations lack 2021 data** (Gandipet, Bheemaram — absent from
  the MPR tables) and **two lack 2017 data** (Valigonda, Bheemaram —
  "—" in the NGT table). Their `bod_latest`/`do_latest` years are
  2020, and their `as_of` is 2020.
- **DO "<0.1" readings** (below detection) are recorded as 0, following
  the Hindon file's DO-Nil convention; the underlying published value
  is "<0.1 mg/l" at Bapughat (2017, 2019), Moosarambagh (2017, 2018),
  Nagole (2018, 2019) and Pratapasingaram (2017).
- **CPCB Annexure I maxima (2019 & 2021) cannot be split by year** and
  are therefore not in the per-year columns; they are recorded above
  per station.
