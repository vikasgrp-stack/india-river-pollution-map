# Musi drains — notes

## What this file is

14 drains that discharge into the Musi or, in the case of the five Hussain
Sagar feeder nalas, reach it via Hussain Sagar and its surplus channel.
Unlike the Hindon, there is **no CPCB drain-monitoring report for the
Musi**: no published per-drain BOD exists for any Musi drain, so this
dataset has **zero measured rows**. What exists in the public record is:

- **TSPCB compliance report dated 19.06.2020, filed in NGT OA 426/2018**
  (NGT order 29.06.2020; file `raw/cpcb_ngt_oa426_order_20200629.pdf`) —
  the only government source that names individual Musi drains: "There are
  27 drains joining the main river stretch of Musi from starting point of
  Osmansagar and confluence at Wadepally. Out of 27 drains, the following 7
  drains falling within the GHMC jurisdiction were identified to take up
  insitu remediation." The 7 are named (see trace below). No flow or BOD is
  published for any of them.
- **Telangana Monthly Progress Reports, NGT OA 673/2018 (NMCG)**
  (`raw/telangana_mpr_jul2020.pdf`, `raw/telangana_mpr_feb2026.pdf`) —
  "27 drains are identified on River Musi"; NEERI DPR for Kokapet drain;
  the basin context figure of 1,174 MLD of sewage flowing through 185 drains
  to water bodies (Hyderabad urban agglomeration, to the Musi and Nakkavagu).
- **HMDA, Hussain Sagar Lake and Catchment Area Improvement Project
  (JICA ID-P174)** — four feeder nalas into Hussain Sagar; flows from the
  published inflow table reproduced in IJEAB, "Review of Hussain Sagar Lake
  Pollution, Hyderabad, India", Vol-3 Issue-2, Mar-Apr 2018.
- **TSPCB report to NGT (Southern Zone), Dr Lubna Sarwath v State of
  Telangana, orders 18.08.2020 and 14.09.2020** — five inlet feeders to
  Hussain Sagar (adds Yousufguda nala), I&D diversion on four of them, and
  the Kukatpally peak-hour excess of ~50 MLD entering the lake.
- **HMWSSB via Property Adviser (2021)**, "Hyderabad Water Board Working
  on Installation of 17 STPs Along River Musi" — ~155 MLD flows through the
  Kukatpally nala.
- **CSE (2015)**, "2 MLD NBS-based Wastewater Treatment System at Musi
  River, Hyderabad (India)" — Golconda nala, 2 MLD tapped for treatment at
  Hyderabad Golf Course, Golconda.

Supporting context (never added to drain loads): CPCB polluted-stretches
reports — Musi Hyderabad→Nalgonda is Priority I (BOD 4–60 mg/l, 2018
report; stretches Bapughat→Rudravelly and Kasaniguda→Valigonda Priority I,
Nov 2022); NGT order 22.02.2021, OA 426/2018 (772.3 MLD treated of 1,960
MLD generated); CSE "Excreta Matters" (700–800 MLD dumped in the Musi,
2012); Shah Technical Consultants Comprehensive Sewerage Master Plan
(2018: 1,782 MLD generated, 772 MLD installed capacity).

## Coverage

- **14 drains total**: 0 measured, 1 estimated, 13 unmeasured.
- **Measured (0)**: no Musi drain has a published flow AND a published BOD.
  The direct main-stem measured total is therefore **0 MLD / 0 TPD** — a
  data gap, not a clean river.
- **Estimated (1)**: Kukatpally nala only — 50 MLD × 250 mg/l =
  **12.5 TPD**. It is a **subsidiary** row (see below), so this load is NOT
  in any direct Musi total.
- **Direct main-stem total: 0 MLD / 0 TPD** (9 rows, all unmeasured, no
  flow published for any of them).
- **Subsidiary subtotal (Hussain Sagar feeders): 50 MLD / 12.5 TPD
  estimated** (1 of 5 rows; the other 4 have published total flows but no
  published reaching flow, so no load). Adding this to a direct total would
  double-count the lake's own attenuation and the I&D diversions; it is kept
  separate, exactly as the Hindon dataset keeps subsidiary drains separate.
- **Tapped**: 0 fully tapped, 6 partially tapped (Kukatpally, Picket,
  Banjara, Balkapur, Yousufguda nalas + Golconda nala), 8 untapped. No
  tapping record exists for the 7 named GHMC drains; they are recorded
  Untapped because no interception is published for them, not because
  interception was verified absent.
- **Measured and estimated totals are kept separate and are never summed
  into a single "total pollution" figure.** Here both direct totals are
  zero, which is itself the finding: the published record names the drains
  but quantifies almost none of them.

## Estimation method (in full)

Estimated loads use the Ganga v1.1 method: published flow × 250 mg/l
raw-sewage BOD. The 250 mg/l figure is a standard raw-sewage value, not a
measurement for that drain. Load = flow (MLD) × BOD (mg/l) ÷ 1000 (TPD),
computed in `work/build_drains_musi.py`, never hand-typed. Only one row
qualifies: Kukatpally nala, where the *reaching* flow (the ~50 MLD
peak-hour excess entering Hussain Sagar) is published — the same
overflow logic the Hindon dataset uses for Laddawala drain. The 50 MLD is
a **peak-hour excess rate, not a daily average**, so the 12.5 TPD is an
upper bound, and the estimation_method says so. Partially tapped drains
with no published reaching flow get no load even when a total flow is
published (Picket 6, Banjara 6, Balkapur 13 MLD — flows recorded in
`flow_raw` only).

## Per-drain source trace

### Main stem (9)

| Drain | Flow (MLD) | BOD (mg/l) | Status | Source |
|---|---|---|---|---|
| Sirimalla Nagar drain, Hyderabad | — | — | unmeasured | TSPCB 19.06.2020 (1 of 7 GHMC drains) |
| Bapughat drain, Hyderabad | — | — | unmeasured | TSPCB 19.06.2020 (1 of 7; listed "Baputghat") |
| Miralam drain, Hyderabad | — | — | unmeasured | TSPCB 19.06.2020 (1 of 7; listed "Miralam") |
| Musinagar-Dhobigalli drain, Hyderabad | — | — | unmeasured | TSPCB 19.06.2020 (1 of 7) |
| Shastrinagar-Golnaka drain, Hyderabad | — | — | unmeasured | TSPCB 19.06.2020 (1 of 7) |
| Saroornagar drain, Hyderabad | — | — | unmeasured | TSPCB 19.06.2020 (1 of 7) |
| Gayatrinagar drain, Hyderabad | — | — | unmeasured | TSPCB 19.06.2020 (1 of 7) |
| Kokapet drain, Hyderabad | — | — | unmeasured | TSPCB 19.06.2020 + Telangana MPR Jul 2020 (NEERI DPR 16.03.2020) |
| Golconda nala, Hyderabad | 2 tapped for treatment | — | unmeasured | CSE 2015 (2 MLD NBS at Hyderabad Golf Course) |

### Hussain Sagar feeders — subsidiary (5)

These five nalas discharge into Hussain Sagar; the lake's surplus channel
discharges to the Musi. They are rowed because they are the Musi's
quantified Hyderabad load path, but flagged SUBSIDIARY in `flow_raw` and
excluded from the direct total.

| Drain | Total flow (MLD) | Reaching flow (MLD) | BOD | Status | Source |
|---|---|---|---|---|---|
| Kukatpally nala | ~155 (HMWSSB 2021); 70 in 2018 JICA table — see caveats | ~50 peak-hour excess into lake | — | estimated, 12.5 TPD | TSPCB to NGT (SZ) Sept 2020; HMWSSB 2021 |
| Picket nala, Secunderabad | 6 | not published | — | unmeasured | HMDA/JICA table (IJEAB 2018); TSPCB Sept 2020 |
| Banjara nala | 6 | not published | — | unmeasured | HMDA/JICA table (IJEAB 2018); TSPCB Sept 2020 |
| Balkapur nala | 13 | not published | — | unmeasured | HMDA/JICA table (IJEAB 2018); TSPCB Sept 2020 |
| Yousufguda nala | not published | not published | — | unmeasured | TSPCB to NGT (SZ) Sept 2020 (5th feeder) |

## Coordinates

No drain has published coordinates. Each drain is plotted at the centroid
of the place named in the source, via Nominatim
(`work/geocode_musi_results.json`, `work/geocode_musi.py`). Three
fallbacks use the Hyderabad centroid and say so in `flow_raw`:
Sirimalla Nagar (no Nominatim entry), Bapughat (no entry for "Bapughat"),
Balkapur (no entry). Two geocodes are flagged as approximate and should be
re-checked before any map label is trusted: Musi Nagar lands in Malkajgiri
(East Anand Bagh, 17.4530, 78.5582) — a real locality of that name, but
whether the Musinagar-Dhobigalli drain is that Musi Nagar is unverified;
Gayatri Nagar lands in Allapur (west Hyderabad) while other Gayatri Nagars
exist. These are approximate discharge locations, not surveyed outfalls.

## Overlaps and exclusions (read before reusing)

- **Ganga overlap check — NONE.** `grep -i musi` over `data/ganga/*.csv`
  and `data/ganga/*.geojson` returns 0 matches (checked 2026-11-27). No
  Musi drain or plant sits in the Ganga dataset. The Musi joins the
  Krishna at Wadapally, and the Krishna is **not yet in this project's
  dataset** (no `data/krishna/` directory), so there is no Krishna-side
  overlap to check either; a future Krishna worker must check that no Musi
  mouth drain is double-counted there.
- **Hussain Sagar feeders — subsidiary, not direct.** See the trace table
  above. Their total flows (155/6/6/13 MLD) must never be added to a Musi
  direct total: the I&D diversions intercept much of them to Amberpet STP
  and the Picket/Balkapur STPs, and the lake itself attenuates what
  remains.
- **Kukatpally nala is NOT a direct Musi drain.** It discharges into
  Hussain Sagar. Do not reclassify it as main stem.
- **Muriki nalas — NOT rowed.** A 2011 press report names "two Muriki
  Nalas" among Hyderabad's four major drains (with Kukatpally and
  Balkapur), but no published source found states their discharge point
  (Musi vs Hussain Sagar vs elsewhere), so they are not rows here.
- **No downstream town drains rowed.** No published source names an
  individual drain at Nalgonda, Suryapet, Bhongir, Vikarabad, Ghatkesar,
  Bibinagar or Valigonda, or gives a per-drain flow for any of them. The
  towns are recorded as a gap below, not as invented rows.
- **Tributary rivers are not drains.** The Esi and Musa (which form the
  Musi) and the Aleru (which joins near Bhongir/Valigonda) are rivers, not
  drains, and have no drain rows here. No per-drain data was found on any
  of them.

## Caveats and conflicts between sources

- **Kukatpally nala flow: ~155 vs 70 MLD — RECORDED as a two-source
  disagreement (row uses the reaching flow, so neither total is the row
  value).** The HMDA/JICA inflow table (via IJEAB 2018) gives 70 MLD
  (55 domestic + 15 industrial). HMWSSB via Property Adviser (2021) says
  ~155 MLD flows through the nala. The 155 figure is corroborated by the
  TSPCB report to NGT (SZ) Sept 2020: the Kukatpally I&D structure has
  100 MLD capacity and ~50 MLD still slips into the lake at peak hours
  (100 + 50 ≈ 150), and the Joint Committee found 40–50% of the nala's
  flow overflowing into the lake. The 70 MLD figure is therefore treated
  as the older (pre-2018) vintage and the ~155 MLD as the current total;
  the row load uses only the published ~50 MLD reaching flow.
- **Hussain Sagar total inflow: 95 vs 400 MLD — UNRESOLVED.** The
  HMDA/JICA table totals 95 MLD across the four nalas (80 domestic + 15
  industrial). The TSPCB report to NGT (SZ) Sept 2020 says the five inlet
  feeders bring "domestic sewage inflows of 400 MLD" into the lake. The
  two cannot both be dry-weather sewage totals; the 400 MLD figure may
  include stormwater/monsoon flow or a different accounting boundary. It
  is recorded here, not used, and not reconciled.
- **Kokapet drain vs Kokapet Lake — AMBIGUOUS.** The Telangana MPR
  (July 2020) says NEERI submitted the DPR "for one drain i.e., Kokapet
  drain"; the NGT order text (29.06.2020) says the work order was issued
  for in-situ remediation "at Kokapet Lake". The row is named Kokapet
  drain per the MPR, with the ambiguity stated in `flow_raw`.
- **"27 drains" — 20 of them unnamed in any source found.** The TSPCB
  report names only the 7 GHMC drains; the other 20 drains joining the
  Musi between Osmansagar and Wadapally are not named in the NGT order,
  the MPRs, or any other public source located for this build. The full
  27-drain list is presumably in the TSPCB "Action Plan for Rejuvenation
  of River Musi" submitted under OA 673/2018, which is not retrievable
  from the CPCB or TSPCB websites from this VM (both return no response).
  A future worker with access to that action plan should expand this file
  from 14 rows toward 27.
- **Basin totals are context, never drain loads.** 1,174 MLD through 185
  drains (MPR July 2020, Hyderabad agglomeration to Musi + Nakkavagu),
  700–800 MLD dumped in the Musi (CSE 2012), ~350 MLD polluted water
  entering the Musi (IJEAB 2018), 1,960 MLD generated / 772.3 MLD treated
  (NGT 22.02.2021). None of these is a per-drain figure and none is added
  to any total here. The Feb 2026 MPR's "56 drains falling into rivers"
  is a state-wide figure across all polluted stretches, not a Musi count.
- **Tapping status for the 7 GHMC drains is unknown, not verified
  untapped.** Interceptor sewers and trunk mains are being built along the
  Musi under the riverfront programme (2024–2027), so the tapping status
  of these drains will change; `as_of` 2020-06 is the vintage of the
  naming source.
- **No COD values** are published for any Musi drain; no per-drain
  faecal coliform is used here.

## Biggest gaps (for the next worker)

1. The 20 unnamed drains of the official 27 — get the TSPCB Musi Action
   Plan (OA 673/2018 filing).
2. Per-drain BOD for every drain — no published drain-quality monitoring
   exists for the Musi (contrast the Hindon's CPCB source-mapping report).
   Without it, no measured load can ever be computed.
3. Reaching flows for Picket, Banjara, Balkapur and Yousufguda nalas
   (only Kukatpally's ~50 MLD excess is published).
4. Any drain inventory for the downstream towns (Nalgonda, Suryapet,
   Bhongir, Vikarabad, Ghatkesar, Bibinagar, Valigonda, Choutuppal).
5. Tapping/interception status of the 7 GHMC drains as the Musi
   riverfront interceptor programme progresses.
6. Coordinate verification for Musi Nagar–Dhobi Galli and Gayatri Nagar
   (see Coordinates above).
