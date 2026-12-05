# Krishna drains — notes

## What this file is

36 drains that discharge into the Krishna or its tributaries, built from
government sources. Unlike the other rivers in this project, the Krishna
has one unusually good source: the Maharashtra Pollution Control Board's
2019 action plan publishes a per-drain discharge **and** BOD/COD table
for the whole Wai–Karad–Sangli/Miraj stretch — so this file has **28
measured drains**, the first river file where measured drains are the
majority. Everything downstream of Sangli is the opposite: no
government source publishes a per-drain flow or BOD for any drain in
Karnataka, Telangana or Andhra Pradesh, so the remaining 8 rows are
name-only. The headline finding is therefore split by state: measured in
Maharashtra, unmeasured everywhere else.

Sources:

- **Maharashtra Pollution Control Board, Action Plan for Rejuvenation of
  Polluted Stretch of River Krishna (2019)** — the core source. Table 8
  (particulars of drains falling into the Krishna: discharge in MLD,
  length, width, depth — 32 drains) and Table 9 (BOD/COD per drain).
  Monitoring 2016–2018; the stretch is Wai to Sangli, 106 km, Priority
  IV (BOD 6–10 mg/l criterion). File:
  `raw/mpcb_krishna_actionplan_2019.pdf` (+ `.txt`).
- **Karnataka State Pollution Control Board, Monthly Progress Report,
  July 2020 (NGT OA 673/2018), Asangi-Krishna stretch** — 3 drains
  identified and monitored (Rabakavi-Banahatti at Asangi, Terdal Nala,
  Jamakhandi Nala); no flow or BOD published. The Aug 2022 Karnataka MPR
  for the same stretch (file `raw/karnataka_mpr_aug2022.pdf`) adds STP
  status (9.2 MLD Rabakavi-Banahatti STP operating; 0.75 MLD Terdal STP
  at DPR stage) but no drain values.
- **CPCB NWMP 2024, Water Quality Data of Drains/STPs (Andhra Pradesh)
  + APPCB NWMP monthly data 2015/2017** — Budameru canal station 3051
  (Keesarapalli) BOD values; Guntathippa drain station 3052 BOD min 10.2
  / max 18.0 mg/l (2024) — see exclusions, it is NOT rowed. Files:
  `raw/cpcb_drains_2024.pdf`, `raw/cpcb_nwmp2024_physicochemical.pdf`.
- **Government of Andhra Pradesh, Irrigation & CAD Dept, G.O.Ms.No. 30,
  18 Feb 2009** — Budameru Diversion Channel constructed from Velagaleru
  to join the Krishna upstream of Prakasam Barrage (i.e. the Budameru
  canal station sits on a channel that discharges to the Krishna).
- **NGT OA 27/2016(SZ), order 18 Mar 2016 + TSPCB status report Aug 2020
  (in NGT OA 27/2016, order 26 Aug 2020)** — Gadwal's sewage does not
  reach the Krishna (stagnates ~4 km away); Telangana ULB sewage "will
  not join the River Krishna"; 11 AP municipalities named as Krishna
  polluters (no drain names). Used for gaps/exclusions only.
- **NGT OA 13/2021 (SZ), Kurnool Municipal Corporation action taken
  report, 27 Feb 2024** — 14 outfall drains identified into the
  Tungabhadra, 5 intercepted/diverted to STPs; names NOT published.
  File: `raw/ngt_oa13_2021_kurnool.pdf` (+ `.txt`).
- **CPCB Central Monitoring Committee minutes, 9th meeting, 04 Mar 2021**
  — Telangana adopted the Krishna as a "model river"; the State asked
  for its removal from the polluted-stretch list (BOD < 3 mg/l).
- **cKrishna / NIT Warangal + NIT Surathkal, "Physio-chemical and
  Biological Profile of Krishna River Basin" (submitted to NRCD 2024;
  published April 2026)** — basin water quality only; no per-drain
  inventory. File: `raw/ckrishna_profile_2026.pdf` (+ `.txt`).
- **Telangana MPR Feb 2026 (NGT OA 673/2018)** — river water quality at
  Thangadi, Gadwal bridge, Nagarjuna Sagar, Wadapally, Mattapally; no
  drain names. File: `raw/telangana_mpr_feb2026.pdf` (+ `.txt`).
- **Andhra Pradesh MPR Jan 2025 (NGT OA 673/2018)** — 32 outfall points
  identified statewide (no names, no river split); Krishna monitored at
  8 locations. File: `raw/ap_mpr_jan2025.pdf` (+ `.txt`).

Supporting sources consulted and NOT used for rows: CPCB "Polluted River
Stretches" (2022) — Krishna stretches Shindi–Kurundwad (Wai, Karad, Uran
Islampur, Sangli), Thangadigi–Wadapally, Amaravathi–Hamsaladeevi
(Vijayawada); Wagh & Kamat, IJSR, "Study of Waste Water Characteristics
... Sangli to Haripur" (Sheri Nalla GPS + "plugged and pumped downstream
of K.T. weir"); IJEP 44(1) 2024 (Sheri Nala degrading Krishna WQI at
Sangli); CPCB 2021 STP inventory (Vijayawada/Kurnool STPs discharging to
the Krishna — STP outfalls, not drains, so not rowed).

## Coverage

- **36 drains total: 28 measured, 0 estimated, 8 unmeasured.**
- **Measured (28, all Maharashtra, MPCB Tables 8 & 9):** published flow
  AND published BOD, load = flow × BOD ÷ 1000, computed in
  `work/build_drains_krishna.py`. Measured total: **100.10 MLD /
  3.18 TPD** (sum of per-row rounded loads; unrounded 3.1947 TPD).
  Biggest: **Sheri Nalla, Sangli — 27 MLD → 0.89 TPD**; Miraj Nalla —
  20 MLD → 0.86 TPD; Haripur Nalla — 20 MLD → 0.60 TPD; Sidharth Nagar
  Nalla — 5 MLD → 0.46 TPD. The other 24 measured drains are all ≤ 3.8
  MLD and together contribute 0.47 TPD. Note the BOD spread: most
  village nallas read BOD 3–5 mg/l (i.e. barely above the river
  standard), while Kasabe Digraj (190 mg/l, COD 828) and Narshingpur
  (180 mg/l, COD 592) are two orders of magnitude higher — the MPCB
  does not attribute a source for either, so both stay `Domestic` with
  the anomaly flagged in `flow_raw`; do not reclassify them as
  industrial without a source.
- **Estimated (0):** no drain has a published flow without a BOD, so the
  Ganga v1.1 estimation method (flow × 250 mg/l) was never invoked.
  There is therefore no estimated total to keep separate from the
  measured total.
- **Unmeasured (8):** 4 Maharashtra drains with BOD ranges only (Wai MC
  Nalla, Ranmala Nalla, Malkapur MC Nalla, Podacha Odha — no discharge
  published, so no load even though a BOD range exists); 3 Karnataka
  Asangi drains (no flow/BOD at all); Budameru Diversion Channel
  (BOD values from 4 scattered months, no flow, no single published
  value — `bod_mg_l` left blank, monthly values in `flow_raw`).
- **Tapped:** 0 fully tapped, 0 partially tapped, **36 untapped**.
  Sheri Nalla is Untapped despite being "plugged": the plug only moves
  the untreated discharge downstream of the K.T. weir. Kurnool's 5
  intercepted outfalls are unnamed, so no row can carry the status.
- **No subsidiary drains.** Nothing flows into another drain in this
  file. Ranmala Nalla flows into the Venna river (group Venna), which
  joins the Krishna at Karad — the only tributary-path row.
- **Groups:** main stem 35, Venna 1. No Bhima, Tungabhadra, Manjira or
  Dindi drain is rowed — see gaps (Kurnool's 14 unnamed Tungabhadra
  outfalls are the closest thing to a tributary row, and they have no
  names).

## Per-drain source trace

### Main stem, Maharashtra (32) — MPCB action plan 2019, Tables 8 & 9

| Drain | Flow (MLD) | BOD (mg/l) | COD (mg/l) | Load (TPD) | Status |
|---|---|---|---|---|---|
| Sheri Nalla, Sangli | 27 | 33 (avg) | 106 (avg) | 0.89 | measured |
| Sidharth Nagar Nalla, Sangli | 5 | 92 | 224 | 0.46 | measured |
| Haripur Nalla, Sangli | 20 | 30 (avg) | 109 (avg) | 0.60 | measured |
| Miraj Nalla, Miraj | 20 | 43 (avg) | 140 (avg) | 0.86 | measured |
| Mhaishal Nalla, Mhaishal | 0.2 | 60 | 208 | 0.01 | measured |
| Dhavali Nalla, Dhavali | 0.5 | 4 | 20 | 0.00 | measured |
| Dhamani Nalla, Dhamni | 1.0 | 5 | 32 | 0.01 | measured |
| Padmale-Mouje Disgraj Nalla | 2.5 | 3 | 12 | 0.01 | measured |
| Brahmnal Nalla, Brahmnal | 1.5 | 3 | 12 | 0.00 | measured |
| Sukhawadi Nalla, Sukhawadi | 0.8 | 4 | 16 | 0.00 | measured |
| Sarali Nalla, Chopadewadi | 1.5 | 3 | 12 | 0.00 | measured |
| Bhilawadi Nalla, Bhilawadi | 1.0 | 4 | 20 | 0.00 | measured |
| Anugdewadi Nalla, Anugdewadi | 0.3 | 3 | 16 | 0.00 | measured |
| Dudhondi Nalla, Dudhondi | 1.0 | 5 | 28 | 0.01 | measured |
| Takari Nalla, Takari | 1.0 | 3 | 16 | 0.00 | measured |
| Dudhari Nalla, Dudhari | 0.5 | 3 | 12 | 0.00 | measured |
| Rethareharnax Nalla | 0.4 | 4 | 16 | 0.00 | measured |
| Yedemachindra Nalla, Bicud | 0.8 | 5 | 20 | 0.00 | measured |
| Narshingpur Nalla | 0.3 | 180 | 592 | 0.05 | measured |
| Kasegaon Nalla, Kasegaon | 1.0 | 3 | 12 | 0.00 | measured |
| Bahe Nalla, Bahe | 3.5 | 5 | 12 | 0.02 | measured |
| Farnewadi Nalla, Farnewadi | 2.0 | 8 | 40 | 0.02 | measured |
| Borgaon Nalla, Borgaon | 1.0 | 10 | 44 | 0.01 | measured |
| Hal Nalla, Walwa | 3.8 | 12 | 18 | 0.05 | measured |
| Nagthane Nalla, Nagthane | 1.0 | 3.4 | 16.0 | 0.00 | measured |
| Mardwadi Nalla, Mardwadi | 1.5 | 52 | 188 | 0.08 | measured |
| Tung Nalla, Tung | 0.5 | 5 | 20 | 0.00 | measured |
| Kasabe Digraj Nalla | 0.5 | 190 | 828 | 0.10 | measured |
| Wai Municipal Council Nalla | no flow | 20–270 | 60–310 | — | unmeasured |
| Ranmala Nalla (group: Venna) | no flow | 20–310 | 70–440 | — | unmeasured |
| Malkapur MC Nalla | no flow | 20–300 | 55–280 | — | unmeasured |
| Podacha Odha, Karad | no flow | 20–150 | 35–200 | — | unmeasured |

"0.00 TPD" loads are real computed values (e.g. 0.5 MLD × 4 mg/l =
0.002 TPD, rounded to 2 dp) — they mean "below 0.005 TPD", not "no
load". The 3.18 TPD measured total is the sum of the rounded per-row
loads; the unrounded sum is 3.1947 TPD.

### Main stem, Karnataka (3) — KSPCB MPR July 2020

| Drain | Flow | BOD | Status | Source |
|---|---|---|---|---|
| Rabakavi-Banahatti Nala | — | — | unmeasured | KSPCB MPR July 2020 (3 drains identified) |
| Terdal Nala | — | — | unmeasured | KSPCB MPR July 2020 |
| Jamakhandi Nala | — | — | unmeasured | KSPCB MPR July 2020 |

### Main stem, Andhra Pradesh (1) — CPCB/APPCB NWMP

| Drain | Flow | BOD | Status | Source |
|---|---|---|---|---|
| Budameru Diversion Channel, Vijayawada | — | 5.4–11 (4 months) | unmeasured | CPCB NWMP stn 3051; AP GO Ms No. 30 (2009) |

## Coordinates

One drain has a published GPS: Sheri Nalla, 16°50'54.01"N
74°39'12.87"E (= 16.8483361, 74.6535750), from the Sangli–Haripur IJSR
case study. All other drains are plotted at the Nominatim centroid of
their village/town (`work/geocode_krishna.json` for towns, reused from
the sibling worker; `work/geocode_krishna_drains.json` for villages,
built by `work/geocode_krishna_drains.py`). These are approximate
discharge locations, not surveyed outfalls. `coords_corrected` is
"False" throughout (same convention as Hindon/Gomti/Musi/Chambal).

Fallbacks (flagged in `flow_raw` for the affected rows): 6 villages
could not be found in Nominatim and are plotted at their taluka HQ —
Chopadewadi and Anugdewadi at Palus (17.0450, 74.4366); Dudhari,
Rethareharnax, Narshingpur and Mardwadi at Walwa (17.0196, 74.2806).
Rabakavi-Banahatti is plotted at Jamakhandi (16.5065, 75.2932), the
taluka HQ. Budameru Diversion Channel is plotted at Vijayawada
(16.5192, 80.6238) — Keesarapalli itself was not found in Nominatim.
Two Nominatim hits are road names, not villages, and are approximate:
Dhavali (Old Dhavali Miraj Road, Miraj) and Dhamni (Dhamani Road,
Miraj). One rejected hit: "Chopadewadi" first resolved to a village near
Kolhapur (16.2649, 74.1268), far from the Palus stretch — discarded in
favour of the Palus fallback.

## Overlaps and exclusions (read before reusing)

- **Musi overlap — NONE.** `data/musi/drains.csv` (read-only check) holds
  14 drains, all in the Hyderabad/Secunderabad area (7 GHMC drains, the
  Kokapet drain, Golconda nala, and 5 Hussain Sagar feeders). No Musi
  drain sits at or near the Musi–Krishna confluence at Wadapally/
  Wazirabad, and no drain is shared between the two files. The Musi
  joins the Krishna at Wadapally; any future Musi-confluence drain
  belongs in the Musi file, not here.
- **Suryapet drains belong to the Musi, not the Krishna.** Suryapet town
  sits on the Musi (which then joins the Krishna at Wadapally). No
  Suryapet drain is rowed here; if a Suryapet drain inventory is ever
  published it belongs in `data/musi/`.
- **Guntathippa drain, Vijayawada — EXCLUDED (deliberate).** CPCB NWMP
  station 3052 monitors it "before confluence with Ryves canal at
  Ramavarappadu" (2024 BOD min 10.2 / max 18.0 mg/l; 2017 BOD 11.5–13
  mg/l). It discharges into the **Ryves canal**, a distributary that
  originates from the Krishna at Prakasam Barrage and carries water
  *out* of the river into the delta for irrigation (Wikipedia, "Ryves
  Canal"; 57.70 km). No source found shows the Ryves canal rejoining
  the Krishna main stem — Overpass returned 406, Nominatim has no Ryves
  Canal way — so the drain's sewage cannot be shown to reach the
  Krishna. Excluding it follows the Chambal precedent of excluding
  drains whose receiving water does not reach the river. If the canal's
  tail-end confluence is ever verified (it would most plausibly rejoin
  near the delta), the drain should be added as group "Ryves canal".
  The same reasoning excludes the Eluru and Bandar canals and any drain
  discharging into them.
- **Budameru drain proper — NOT rowed, only its diversion channel.**
  The Budameru river/drain flows to Kolleru Lake, not the Krishna. Only
  the Budameru Diversion Channel (Velagaleru → Krishna, upstream of
  Prakasam Barrage) discharges to the Krishna, and that is the row.
- **Kurnool's 14 Tungabhadra outfalls — counted, not rowed.** NGT OA
  13/2021 (Kurnool Municipal Corporation action taken report, 27 Feb
  2024): 14 outfall drains into the Tungabhadra, 5 intercepted/diverted
  to the existing STPs (2 on the Tungabhadra bank, 1 on the Hundri
  bank), screeners fitted at 5. No names, flows or BOD are published
  anywhere found, so no rows. The AMRUT DPR for Kurnool ("Diversion
  structures, conveyance system for abatement of sewage discharge in
  Tungabhadra River", ₹150.11 cr, contract awarded) is the likeliest
  place the names exist — obtain it.
- **Gadwal — documented NON-discharge, not a gap.** NGT OA 27/2016(SZ),
  order 18 Mar 2016: Gadwal municipality's untreated sewage "gets
  stagnated in low lying areas near Gadwal surroundings and is not
  reaching the river Krishna which is about 4 km away from the town".
  TSPCB's Aug 2020 status report adds that Telangana ULB sewage
  generally "will not join the River Krishna". Gadwal therefore has no
  Krishna drain row — correctly, not by omission. The same report
  records the Krishna in Telangana as Priority V (BOD 3–6 mg/l).
- **Nagarjuna Sagar, Macherla, Miryalaguda, Nalgonda, Kodad, Huzurnagar,
  Devarakonda — no named drains found.** These Telangana/AP towns sit on
  or near the Krishna but no public source names a drain for any of
  them; the Telangana MPR monitors river water quality only.
- **Vijayawada's direct riverfront outfalls — no names published.**
  Vijayawada generates ~157–158 MLD of sewage (VMC via APPCB, 2020–2022;
  7 STPs treating ~130 MLD), and the NGT record says inlet points
  causing pollution of the Krishna and its canals "are identified and
  the flow is being diverted to the existing UGD system" — but no
  per-outfall list with names or flows is published. The three canals
  (Eluru 18 outfalls / 22 MLD, Ryves 8 / 25 MLD, Bandar 5 / 15 MLD in a
  2012 Wilbur Smith Associates table reproduced by SPA Vijayawada) are
  distributaries, not Krishna drains — see Guntathippa exclusion above.
- **Ramalingeswara Nagar STP outfall — NOT rowed.** CPCB NWMP station
  3079 monitors the Krishna "downstream of confluence with treated
  sewage discharging from 10 MLD STP located at Ramalingeswarnagar,
  Vijayawada". That is a treated STP effluent outfall, not a drain; STP
  outfalls belong in the STPs file. (The same station recorded "No flow,
  sample not collected" in Oct 2015.)
- **Tributary groups Bhima / Tungabhadra / Manjira / Dindi — no rows.**
  No named drain was found for any of these tributaries except Kurnool's
  unnamed Tungabhadra outfalls (above). Pandharpur (Bhima) and the
  Manjira/Dindi stretches have no published per-drain inventory in the
  sources checked. The Koyna (Karad) and Panchganga (Sangli) are CPCB
  polluted stretches in their own right but no drain names were found
  for them either.
- **Maharashtra "32 nallahs" reconciles exactly.** The MPCB plan says
  "There are 32 nallahs that fall into River Krishna" and Table 8 lists
  32 — all 32 are rowed here (28 measured + 4 BOD-range-only). No
  reconciliation gap.

## Caveats and conflicts between sources

- **Table 8 header reads "Discharge (min/max)".** The values are single
  numbers (27 MLD, 5 MLD, ...); no min/max pair is given for any drain,
  so each is treated as the published discharge. If the MPCB meant a
  range, the single figure is the only value available.
- **BOD values are mixed "avg." and single values.** Table 9 marks Sheri
  (33), Haripur (30) and Miraj (43) as averages; the rest are single
  values. All are used as published; no averaging was done by this
  build.
- **MPCB data is 2016–2018 vintage, published 2019.** Sangli–Miraj–
  Kupwad has since built/commissioned STP capacity (the 27 MLD STP
  proposed in the KRAP-era papers; the 2021 case study says a 27 MLD
  STP with primary and secondary treatment "is proposed... and
  implementation work... is in progress"). The 3.18 TPD measured total
  is therefore a 2016–2018 snapshot, not a current load. If the 27 MLD
  STP now intercepts Sheri Nalla, the biggest row's status should
  change — verify before presenting the total as current.
- **Karnataka MPR "Nil" vs July 2020 "3 drains".** The Aug 2022 MPR
  reports "No. of drains falling into rivers ... Nil" under the
  floating-racks/screens heading, while the July 2020 MPR names 3
  drains identified and monitored on the same stretch. Read as "nil
  drains with racks/screens installed", not "nil drains exist" — the
  three rows stand on the July 2020 naming. If a later KSPCB MPR
  states the drains were closed, the rows should be updated.
- **Rabakavi-Banahatti STP vs the three nalas.** The 9.2 MLD STP was
  operating at full utilisation by Aug 2022 against 9.95 MLD sewage
  generation, leaving only a 0.75 MLD gap — so most of the towns'
  sewage is now treated. But no source says *which* drains were
  intercepted, so all three rows stay Untapped (a statement about
  published per-drain evidence, not a claim that sewage still reaches
  the river). Same convention as the Chambal Khan rows.
- **Budameru BOD has no single value.** Four scattered monthly values
  (5.4, 11, 9.8, 9.2 mg/l) are not a monitoring series and were not
  averaged; `bod_mg_l` is blank and the values live in `flow_raw`.
  The 2024 CPCB drains PDF does not list station 3051 at all, so no
  2024 value exists to use.
- **Vijayawada sewage totals differ by vintage — not an error.** 157 MLD
  (VMC via Facebook post, Nov 2026, citing VMC) vs 158 MLD (APPCB
  report to NGT, Feb 2022). Neither is a per-drain flow and neither
  enters any load total.
- **"Flow 0 m³/hr" does not apply here.** No Krishna source uses a
  zero-flow placeholder; every unmeasured row genuinely has no
  published flow.

## Biggest gaps (for a future worker, worst first)

1. **No per-drain data at all downstream of Sangli.** The 28 measured
   drains cover only the 106 km Maharashtra stretch. Vijayawada
   (~157 MLD sewage), Kurnool (60 MLD demand, 46 MLD gap in 2020),
   Amaravati, Tadepalli, Macherla, Jaggayyapet, Avanigadda and
   Nagayalanka are all named in NGT OA 27/2016 as Krishna polluters,
   yet not one named drain with a flow exists for any of them in any
   public source found. The APPCB/VMC per-outfall list (if it exists)
   and the Kurnool AMRUT DPR are the two documents most likely to
   close this gap.
2. **Kurnool's 14 outfall drains unnamed.** 14 identified, 5
   intercepted, 0 named. Get the Kurnool AMRUT DPR or the KMC
   compliance filings in NGT OA 13/2021.
3. **Vijayawada direct riverfront outfalls unnamed.** Only the canals'
   outfall counts (Eluru 18, Ryves 8, Bandar 5; 2012) are published,
   and the canals are distributaries. A VMC drain inventory for the
   riverfront itself is the missing document.
4. **Maharashtra data is 2016–2018.** Re-verify Sheri/Haripur/Miraj
   tapping against the current 27 MLD STP status; the measured total
   may already be out of date.
5. **Ryves canal tail-end confluence unverified.** If the canal is shown
   to rejoin the Krishna, Guntathippa drain (BOD 10.2–18.0 mg/l, 2024)
   should be added as group "Ryves canal" — it is the only
   Vijayawada drain with a current published BOD.
6. **Karnataka Krishna (Raichur/Yadgir/Bagalkot/Vijayapura) beyond
   Asangi.** The river runs ~300 km through Karnataka; only the 33 km
   Asangi stretch has named drains. Raichur, Manvi, Sindhanur,
   Lingsugur, Mudgal, Shahapur, Gurmatkal and Almatti have no named
   drains in any source found. The KSPCB MPRs for the Krishna's other
   Karnataka stretches (if any) should be checked.
7. **Telangana towns: no drains, by design or by gap?** Gadwal is a
   documented non-discharge. Whether the same holds for Wanaparthy,
   Kollapur, Alampur, Nagarjuna Sagar, Miryalaguda and the Suryapet
   (Musi-side) towns is not established in any source found — the
   TSPCB 2020 statement is general, not town-by-town.
8. **Tributaries Bhima, Manjira, Dindi, Koyna, Panchganga, Kundu,
   Munneru, Palleru.** No named drains found for any of them. The
   Kundu (Nandyal) and Munneru (Nandigama) are CPCB polluted stretches
   in their own right; their MPR sections name no drains.
9. **No CPCB "Pollution Source Mapping" report exists for the Krishna**
   (the Hindon-style drain-by-drain study). If CPCB publishes one,
   this file should be rebuilt from it — especially for the
   Vijayawada–Kurnool reach.
