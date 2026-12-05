# Adyar — Industries layer — NOTES

Build date: 29 Nov 2026. Builder: subagent (industries worker), for the
all-India river pollution map.
Working directory: `data/adyar/work/industries/` (build script
`build_industries.py`; raw source transcriptions in `work/industries/raw/
sources.md`). The final `data/adyar/industries.csv` + `industries.geojson`
are generated from one row list in that script, so the two files match 1:1
by construction (verified after the build: 2 rows = 2 features, every
field checked; header byte-identical to `data/cooum/industries.csv`,
CRLF line endings). No app code touched, nothing pushed. Cooum NOT
touched — it is a separate dataset.

## 1. Headline numbers

- **2 rows**: one A6–A9 reach aggregate with a figure (0.775 MLD), and
  one named CETP with a blank `effluent_mld` (no measured discharge
  published).
- **Rows with an `effluent_mld` figure: 1** — the reach aggregate below.
- **Rows with blank `effluent_mld`: 1** — the Pallavaram Tanners CETP.
- **No basin total.** The only published volume is a reach-only aggregate
  (A6–A9 stretch, not the whole ~42.5 km river), second-hand and of
  unstated vintage; the CETP's only published quantity is a consented
  3,000 KLD, which is not a discharge. The two figures are different
  bases and must never be summed. There is no current published
  basin-wide industrial effluent total for the Adyar, and none is
  constructed here.
- **The honest headline, and the point of this layer:** the Adyar's
  pollution is overwhelmingly municipal sewage, not industrial effluent.
  The same source that gives the 0.775 MLD industrial figure puts the
  same A6–A9 reach's domestic sewage at **8.1 MLD — ~10× the industrial
  figure**. And the regulator's current position (TN MPR July 2026 §V)
  is that all ETP-equipped units are Zero Liquid Discharge with "no
  discharge into the water bodies" — while NGT dockets simultaneously
  record tannery effluent reaching the Adyar via Nattukalvai and illegal
  discharges continuing. The gap is a measurement/reporting gap, not
  proof of zero load.

## 2. What the rows are

### Row 1 — Chennai industrial cluster, Adyar A6–A9 reach aggregate — 0.775 MLD

- **Figure:** 0.775 MLD industrial effluent into the Adyar between
  stations A6 and A9, via 58 drain outlets.
- **Provenance chain (stated verbatim in the row):** Saravanan et al.
  2019, *Minerals* 9(11), 688, §3.1 — "A total of 58 drain outlets
  discharge 0.775 million liters per day (MLD) of industrial effluent
  and 8.1 MLD of domestic sewage into the Adyar river between stations
  A6 and A9 [8,39]" — citing [8] Veerasingam et al. 2012, *J. Earth
  Environ. Sci.* 7, 111–124, and [39] Saravanan, S.P. et al. 2019,
  *Int. J. Ecol. Dev.* 34, 38–46.
- **Answer to the task's Gowri question:** Gowri et al. 2008 is NOT the
  source of the Adyar figure. In the same §3.1 passage Gowri [66] is
  cited only for the Cooum figure (0.4 MLD). The Adyar figure comes via
  refs [8,39]. Do not attribute the 0.775 MLD to Gowri.
- **Verification limit, stated openly:** the 0.775 MLD figure was NOT
  verified against the full text of either cited source — neither
  Veerasingam et al. 2012 nor Saravanan, S.P. et al. 2019 was accessible
  in full in this build (a search for the latter returned only the MDPI
  2019 paper itself). The figure therefore rests on the MDPI 2019
  paper's citation of them, and its underlying measurement vintage is not
  stated in the citing paper. A future worker with access should read
  both cited papers in full and either confirm the 0.775 MLD and its
  vintage or correct this row. Do not upgrade the provenance claim
  without that read.
- **Scope — the critical caveat:** the figure is REACH-ONLY. It covers
  the A6–A9 stretch (the lower urban reach; stations A5–A9 are the
  Chennai City stations, A8 is 6 km downstream of A6), NOT the whole
  ~42.5 km river. The Cooum's 0.4 MLD in the same sentence is stated
  river-wide; the Adyar's is not. Do NOT present 0.775 MLD as a
  river-wide or basin total, and do NOT compare it with the Cooum's 0.4
  MLD as if both were river-wide — the comparison is apples-to-oranges,
  as written in the source.
- **Types:** the citing paper lists the contributing types only in
  general terms — mechanical, steel, plastics, fibre, textile, surgical
  instrument factories, petrochemical industries, car workshops — with
  no per-unit breakdown, no unit names, no counts. The row carries that
  list and nothing more.
- **`as_of`:** 2019-11 (the citing paper's publication). This is the
  citation date, NOT a measurement date — the measurement vintage is
  unstated, and the row says so.
- **Coordinates:** town point for Chennai (13.0827N, 80.2707E). No
  unit-gate coordinates are published for any Adyar-discharging industry.
- **Comparator (not an industry figure):** the same source's 8.1 MLD
  domestic sewage for the same reach is recorded in the row's `notes`
  only, to show scale. It is sewage, and it belongs to the drains
  layer's story, not to this layer's totals. Note it matches the NPTEL /
  Prof. B. S. Murthy course material's older ~8 MLD Adyar domestic-sewage
  figure — possibly the same lineage, not verified.

### Row 2 — Pallavaram Tanners CETP, Pammal (130 member tanneries) — no figure

- **What it is:** the common effluent treatment plant for the
  Nagalkeni–Pammal tannery cluster (Chromepet area), at Pammal village
  (S.F. No. 190/1), operated by M/s. Pallavaram Tanners Industrial
  Effluent Treatment Co. Ltd. The MDPI 2019 paper (§3.2) flags the
  ~152-tannery Chromepet cluster as the Adyar's chromium source; the
  CETP has operated since 1995.
- **Routing (published, NGT-confirmed):** treated effluent is conveyed
  2.5 km by closed pipeline in the Nattukalvai (Nattu Kalvoi), then flows
  1.5 km along the earthen drain to join the Adyar (NGT OA 261/2020,
  Pammal Municipality inspection report). The NGT Joint Committee sampled
  the CETP inlet/outlet and the Nattukalvai mouth on 02.01.2021.
- **Why `effluent_mld` is blank:** no measured discharge volume to the
  Adyar is published anywhere. The only published quantity is the
  "restricted quantity" of 3,000 KLD (3.0 MLD) in the TN MPR July 2026
  §V CETP table (#31) — a consented/connected quantity, confirmed by
  TNPCB consent order 1908221327691 (2,850 KL/day trade effluent + 150
  KL/day sewage from two residential colonies = 3,000 KL/day combined).
  A consented quantity is NOT a discharge volume. The NGT sampling gives
  concentrations only (BOD 252 → 17 mg/l inlet → outlet, 11 at the canal
  mouth; TDS 6,534 → 4,918, 1,570 at mouth) — no flow. Rowing 3.0 MLD
  as a discharge would invent a discharge.
- **Why it is rowed at all (and why the Cooum build did not row CETPs):**
  the Cooum build excluded CETPs because "restricted quantity" is not a
  discharge AND no routing to the Cooum was stated — and its NOTES
  explicitly flagged the Pallavaram CETP for the Adyar build "only as a
  CETP with a restricted quantity, not as a river discharge, unless a
  routing is published". The routing IS published for the Adyar (NGT OA
  261/2020), so the row exists — with a blank figure, following the
  Betwa precedent for named units with published routing but no volume
  (blank in CSV, null in GeoJSON).
- **Do NOT add the CETP to the reach aggregate:** Nattukalvai joins the
  Adyar at Thiruneermalai, upstream of the Chennai-city stations, so
  whether the CETP's discharge falls inside or outside the A6–A9 reach
  is not established. Either way, a consented 3,000 KLD must never be
  added to a measured-ish 0.775 MLD reach figure.
- **Direction of travel:** NGT directed the CETP's treated effluent to
  be diverted to Perungudi STP (mixing/dilution scheme — pipeline from
  CETP to Perungudi STP, effluent/collection/mixing tanks, online
  monitoring — due 31.12.2021) precisely to END discharge into the
  Adyar; the Tribunal itself questioned the dilution premise ("as far as
  possible, the treated water will have to be reused ... to avoid treated
  water being discharged into the water bodies"). Whether that diversion
  is operating was not established in this build — re-check at the next
  build.
- **`as_of`:** 2026-07 (TN MPR July 2026, the newest source for the
  CETP's status: Operation, Connected, Complied, CTO direct valid to
  31/3/2027).
- **Coordinates:** town point for Chennai (13.0827N, 80.2707E). The
  CETP's gate coordinates are not published; geocoding attempts for
  Pammal returned wrong localities (KK Nagar; Chengalpattu town) and
  were not used (see `raw/sources.md` §8).

## 3. What was searched and found nothing rowable

- **TN MPR July 2026 (NGT OA 673/2018), §V "Details of Industrial
  Pollution — TNPCB"** — read in full IN THIS BUILD (lines ~1927–2660).
  Statewide only, with NO river split: 60,506 industries in the state;
  32,474 water-polluting; effluent generated "56,914.25 MLD" (see the
  flag below); 29,817 units with ETPs, all stated to be Zero Liquid
  Discharge with "no discharge into the water bodies"; 36 CETPs, total
  restricted quantity 110,922.9 KLD. No Adyar-tagged figure exists in
  it. The 10 proposed CETPs are all in Erode/Namakkal (Cauvery basin).
  - **Flag — suspect MPR figure:** "56,914.25 MLD" of industrial effluent
    generated statewide is implausible against the same MPR's statewide
    sewage generation of 5,500.538 MLD (10× the sewage figure). Almost
    certainly a unit/decimal error in the MPR itself. It is NOT used
    anywhere in this build. (Carried from the Cooum build, re-confirmed
    in this build.)
  - **ZLD claim — recorded as a claim, never as a measured 0:** the
    MPR's §V position is that all 29,817 ETP-equipped units are ZLD with
    no discharge into water bodies. The Adyar inherits exactly the same
    statewide statement as the Cooum — there is no Adyar-specific ZLD
    statement, and the statement sits uneasily with the NGT record of
    tannery effluent reaching the Adyar via Nattukalvai (OA 261/2020) and
    with chromium enrichment in Adyar sediments (MDPI 2019). It is
    recorded in both rows' notes as the regulator's claim, not as
    evidence of zero load.
- **NGT OA 250/2024, OA 46/2025, OA 41/2020, OA 188/2024, OA 171/2021,
  OA 558/2018 (SZ)** — see `raw/sources.md` §4. Water quality, faecal
  coliform / DO, feeder-drain names, outfall counts, a cattle farm, and
  the combined three-waterway case. No industry inventory and no
  industrial effluent volume for the Adyar in any of them.
- **NGT OA 261/2020 (SZ)** — the Nagalkeni/Pammal tannery case: the one
  docket that DOES name an Adyar-discharging industrial facility with a
  confirmed routing (the CETP row). Concentrations only, no flow volume.
  The Joint Committee's "19 member tannery units" count conflicts with
  the MPR's 130 connected units and the consent order's 144 members
  (119 operating) — the MPR/consent counts are better sourced; the
  discrepancy is recorded in `raw/sources.md` §3 and no row depends on
  a unit count.
- **CPCB industry inventories** — no CPCB river-tagged industry list was
  located for the Adyar. CPCB PRS 2022/2025 carry stretch + BOD maxima
  only; the CPCB National Inventory of STPs (2021) is sewage plants, not
  industries. If a CPCB or TNPCB river-tagged industry list appears, its
  rows belong here.
- **Cooum/Adyar river action plans** (approved by the River Rejuvenation
  Committee 16.04.2025, forwarded to CPCB/MoJS 30.06.2025) — no public
  PDF was located in this build. If a published action plan with a unit
  inventory appears, its rows belong here.
- **Gowri et al. 2008 full text** — closed-access (Springer PDF download
  returned empty in the Cooum build; abstract only read). Moot for the
  Adyar figure in any case: Gowri is not the Adyar figure's source.

## 4. Scheme-level restoration figures (CONTEXT ONLY — never industry effluent)

None of these is a per-plant budget or an effluent figure. They are
recorded here so the build does not lose them, and so nobody mistakes
them for industrial discharge.

- **CRRT Adyar River restoration: ₹744.60 crore administrative
  sanction**, whole river origin → mouth. Source: Spirit of Chennai,
  "Adyar and Cooum Restoration in Chennai" (18 Oct 2026, checked against
  official sources 18 Oct 2026). Under it, CRRT approved 56 short-term
  sub-projects worth about ₹555 crore (NGT 30.03.2022 order: ₹555.46
  crore, Phase-III Adyar origin to mouth, for plugging sewage outfalls;
  CMWSSB's 14 sub-projects ₹123.19 crore under G.O. (Ms) No.72,
  12.07.2017). CMWSSB's share was expected to plug 39 outfalls within
  Chennai.
- **Adyar PPP project (CRRT status report filed 16 Apr 2026):**
  interception/diversion of 605 wet outfalls, 89 km trunk sewer on both
  banks, 14 STPs of 110 MLD, 4 parks. Concessionaire: P&C Adyar Water
  Projects Pvt Ltd (PPP with Chennai Rivers Transformation Company).
  The concessionaire is the RESTORATION PROJECT, not an industry — never
  row it as one. The 605 "wet outfalls" is a project-scope count, NOT
  reconcilable with the MPR's 369 Adyar outfalls — record as an
  alternate, do not merge.
- **₹7,500 crore Urban Challenge Fund — in-principle approval, June
  2026.** Source: Bharat Horizon, 11 June 2026 (secondary outlet — verify
  before use; no government release was located). The Centre granted
  in-principle approval for ₹7,500 crore to Tamil Nadu under the Urban
  Challenge Fund in the first phase, for the Chief Minister's Integrated
  Urban Transformation Mission (CMIUTM); restoration of the Cooum, Adyar
  and Buckingham Canal is among the key plans under it. **Three cautions:**
  (1) it is IN-PRINCIPLE approval, not a sanction or a disbursement, and
  no DPRs had been submitted at the time;
  (2) the ₹7,500 cr is for the FIRST PHASE OF THE WHOLE CMIUTM (25
  corporations plus waterways plus other urban infrastructure) — it is
  NOT a ring-fenced allocation for the three waterways, and no
  waterway-wise split was published;
  (3) the reporting is secondary (Bharat Horizon). Never present it as
  "₹7,500 crore for the Adyar" or as money spent. (Carried from the
  Cooum build.)

## 5. Checked and deliberately EXCLUDED (do not re-add without new evidence)

- **Thirumudivakkam Industrial CETP** (MPR §V, #34, 4 units, 200 KLD
  restricted quantity, Operation, Complied, OCEMS yet to be installed)
  — Adyar catchment (Kundrathur), but no routing to the river is stated
  in the MPR and no discharge volume is published. Excluded; re-check if
  a routing or a measured discharge appears.
- **JBR Technologies electroplating CETP, Korattur** (MPR §V, #33, 234
  units, 200 KLD) — Korattur/Ambattur is NOT Adyar catchment. Not Adyar.
- **Madhavaram Leather Manufacturers Facility** (MPR §V, #30, 14 units,
  400 KLD) — north Chennai; discharges toward the Buckingham Canal /
  Kosasthalaiyar side, not the Adyar. Not rowed.
- **Madras Fertilizers / CPCL / Ennore TPP** — see §3 (NGT OA 558/2018):
  no Adyar effluent volume published, routing not established.
- **SIDCO Industrial Estate and Guindy Industrial Estate** — named in
  the CRRT filing in OA 41/2020 (interception works for 9 outfalls
  between Alandur and Jafferkhanpet bridge) as areas whose sewage is
  intercepted. No industrial effluent volume is published for either
  estate. Named estates, no volumes — NOT rowed.
- **"67 industries discharging untreated effluents directly into Cooum
  tributaries" (attributed to "CPCB 2022")** — single-sourced to
  selvatoi.com, an art/hydrography project page with no cited CPCB
  document; no CPCB source was found behind it. NOT used. No Adyar
  equivalent of the claim was found either.
- **Buckingham Canal industries** — the canal is a canal, not a PRS
  river. Canal-side units were not merged into Adyar rows.
- **P&C Adyar Water Projects Pvt Ltd** — the Adyar PPP concessionaire,
  i.e. the restoration project, not an industry. Never row it as one.

## 6. Context only (NOT dataset figures)

- **NPTEL/IIT Madras course material, Prof. B. S. Murthy** (older,
  undated): Adyar 42.5 km; 97 infalls, of which 58 sewage discharge
  points; ~8 MLD domestic sewage. The ~8 MLD matches Saravanan et al.
  2019's 8.1 MLD — possibly the same lineage, not verified. Context
  only. (Note: the 58 "sewage discharge points" here and the 58 "drain
  outlets" in the MDPI paper are the same count cited in two places —
  consistent, but the MDPI figure is the rowed one.)
- **The New Indian Express, 10 July 2026:** 15–18 crore litres/day
  (150–180 MLD) of untreated sewage leaks through damaged pipelines into
  storm drains reaching the Cooum/Adyar/Buckingham Canal; 835 MLD pumped
  to STPs but only 650–680 MLD arrives. Press-reported, NOT
  government-published — do NOT use as a dataset figure.
- **TN MPR July 2026 §X:** 325 sewage outfalls into the Cooum (369
  Adyar; 839 across the 9 TN PRS). Counts only — no names, no flows.
  Belongs to the drains layer, not this one.
- **TNPCB Policy Note 2025–26** (as summarised by a vendor site —
  secondary, original not read): names untreated domestic sewage and
  solid waste dumping from urban local bodies as the main cause for the
  Cooum and Adyar Priority I stretches. Supports the sewage-dominant
  finding; weak provenance, context only.
- **Groundwater tannery studies (Chromepet):** Brindha & Elango 2012 —
  partially treated tannery effluent to open drains recharged
  groundwater, Cr above 0.05 mg/l in 86% of 36 wells (2008); a 2010
  follow-up found CETP-treated effluent "released to open drains that
  join the Adyar River" with Cr 5–35 µg/l (within the 50 µg/l limit)
  but EC still poor. Groundwater chemistry, not a river discharge
  volume. Context only.

## 7. Biggest gaps

1. **No current industrial discharge figure.** The only published volume
   is a reach-only aggregate (A6–A9) of unstated vintage, cited
   second-hand. Nothing in the 2020s — no MPR, NGT filing, TNPCB action
   plan or CRRT document — publishes an Adyar industrial effluent volume.
   The regulator's current account (MPR July 2026 §V) is effectively
   "zero discharge" via ZLD, which sits uneasily with the NGT record of
   tannery effluent reaching the Adyar via Nattukalvai and with chromium
   enrichment in Adyar sediments (MDPI 2019). The gap is a
   measurement/reporting gap, not proof of zero load.
2. **No per-unit inventory.** No unit names (beyond the one CETP), no
   unit-gate coordinates, no per-outlet industrial flows. The 58-outlet
   count (MDPI 2019) mixes sewage and industrial outlets and cannot be
   split. The upstream/middle catchment (Chromepet tanneries via
   Nattukalvai, Thirumudivakkam CETP, SIDCO/Guindy estates) has named
   sources but no volumes at all — the rowed 0.775 MLD covers only the
   lower urban reach.
3. **Provenance of the single figure is second-hand and vintage-unknown.**
   Neither Veerasingam et al. 2012 nor Saravanan, S.P. et al. 2019 was
   read in full in this build. Confirm or correct the 0.775 MLD and its
   vintage against those primary papers when access is available.
4. **The CETP has no measured discharge.** The Pallavaram CETP's only
   published quantity is a consented 3,000 KLD; the NGT sampling gives
   concentrations, not flows; and the NGT-directed diversion to Perungudi
   STP (due 31.12.2021) may since have ended the Adyar discharge —
   unconfirmed. The next build should check whether the diversion is
   operating and whether any flow metering (OCEMS) data is published.
5. **CETP restricted quantities are not discharges.** The MPR's CETP
   table gives consented quantities (KLD) with no river routing for most
   entries. Until a source states what a CETP actually discharges and
   where, no further CETP row can be written for the Adyar.
6. **The coming action plans / DPRs are the best next sources.** The
   Cooum/Adyar action plans (RRC-approved 2025) have no public PDF yet;
   the CRTCL 27.3 km Cooum DPR (tender Nov 2026) is briefed to map every
   outlet. Re-check both at the next build — either may contain the first
   named per-outlet table. The Adyar PPP project's own outfall survey
   (605 wet outfalls) may also publish a per-outfall table when the DPR
   appears.

## 8. Sources

1. Saravanan, R. et al., "Geochemical Footprint of Megacities on River
   Sediments: A Case Study of the Fourth Most Populous Area in India,
   Chennai", *Minerals* 9(11), 688 (2019), §3.1 + §3.2 + refs 8, 39, 66.
   https://www.mdpi.com/2075-163X/9/11/688
2. Veerasingam, S. et al., "Heavy metals and ecological risk assessment
   in marine sediments of Chennai, India", *J. Earth Environ. Sci.* 7,
   111–124 (2012) — cited, not read in full.
3. Saravanan, S.P. et al., "Trace Element into a Fluvial Urban System in
   Chennai, India", *Int. J. Ecol. Dev.* 34, 38–46 (2019) — cited, not
   read in full.
4. Gowri, V.S. et al., "Application of GIS in the study of mass transport
   of pollutants by Adyar and Cooum Rivers in Chennai, Tamilnadu",
   *Environ. Monit. Assess.* 138, 41–49 (2008).
   https://doi.org/10.1007/s10661-007-9789-9 (abstract only read;
   closed-access; NOT the source of the Adyar figure)
5. TN Monthly Progress Report, NGT OA 673/2018, July 2026 (nmcg.nic.in),
   §V (industrial pollution, incl. CETP table #30–#34), §X (outfall
   counts), §IV (Adyar STP table, context).
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/28_Tamil%20Nadu%20-%20MPR%20July%202026.pdf
6. NGT (SZ) OA 261/2020 orders 18.03.2021 / 30.05.2022 (judgment) /
   01.04.2022 (Joint Committee report + Pammal Municipality inspection
   report). https://indiankanoon.org/doc/143953606/ (18.03.2021),
   https://indiankanoon.org/doc/197868099/ (30.05.2022),
   https://indiankanoon.org/doc/93131731/ (01.04.2022)
7. TNPCB consent order 1908221327691, 21/03/2019 (Pallavaram Tanners
   CETP, 3,000 KL/day combined). https://ocmms.nic.in/ (OCMMS download)
8. NGT (SZ) OA 250/2024 — CPCB reply 05.03.2025 + Annexure-1 (Adyar
   2023 WQ). https://www.greentribunal.gov.in/sites/default/files/news_updates/OA%20250%20of%202024%20Reply%20by%20R2.pdf
9. NGT (SZ) OA 46/2025 — CPCB reply 11.06.2025 + Annexure-2 (Adyar 2023
   WQ). https://www.greentribunal.gov.in/sites/default/files/news_updates/OA%20No.%2046%20of%202025%20Reply%20along%20with%20Affidavit%20of%20R-2.pdf
10. NGT (SZ) OA 41/2020 — Joint Committee / WAPCOS feeder-drain material;
    NGT order 30.03.2022 (CRRT Adyar filing, 56 sub-projects ₹555.46 cr,
    SIDCO/Guindy interception works).
    https://indiankanoon.org/doc/94284738/
11. NGT (PB) OA 188/2024 order 04.03.2024 (RA Puram cattle farm).
    https://indiankanoon.org/doc/167921587/
12. Spirit of Chennai, "Adyar and Cooum Restoration in Chennai" (18 Oct
    2026; ₹744.60 cr Adyar sanction; 56 sub-projects ~₹555 cr).
    https://spiritofchennai.com/adyar-cooum-river-restoration-chennai-current-projects/
13. CRRT status report filed 16 Apr 2026 (Adyar PPP: 605 wet outfalls,
    89 km trunk sewer, 14 STPs / 110 MLD, P&C Adyar Water Projects Pvt
    Ltd) — via India Environment Portal.
    https://www.indiaenvironmentportal.org.in/in-court/status-report-filed-by-chennai-rivers-restoration-trust-april-16-2026-regarding-adyar-river-restoration/
14. Bharat Horizon, "Chennai's Cooum, Adyar, Buckingham Canal get
    Rs 7,500 crore boost" (11 June 2026).
    http://bharathorizon.com/world/asia-pacific/chennai-waterways-get-rs-7500-crore-boost-from-centre.html
15. Brindha, K. & Elango, L., "Impact of Tanning Industries on
    Groundwater Quality near a Metropolitan City in India", *Water
    Resour. Manag.* 26, 1747–1761 (2012); and the 2010 follow-up study
    "Assessing the changes in groundwater quality around tanneries: The
    Chennai example (India)" (ResearchGate).
    https://www.researchgate.net/publication/256606553_Assessing_the_changes_in_groundwater_quality_around_tanneries_The_Chennai_example_India
16. Cooum industries build (29 Nov 2026) — `data/cooum/industries.csv`,
    `industries.geojson`, `industries_NOTES.md`,
    `work/industries/build_industries.py`, `work/industries/raw/sources.md`
    (schema template; MPR §V flag; CETP exclusion reasoning; OA 558/2018
    and ₹7,500 cr material carried from there).
17. Data-availability verification: `data/second_wave_verification/
    cooum_adyar.md` (§§2–3, 5–6: outfall counts, STP list, NGT dockets,
    Adyar PPP scope, restoration sanctions).
