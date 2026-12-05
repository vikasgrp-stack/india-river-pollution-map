# Cooum — Industries layer — NOTES

Build date: 29 Nov 2026. Builder: subagent (industries worker), for the
all-India river pollution map.
Working directory: `data/cooum/work/industries/` (build script
`build_industries.py`; raw source transcriptions in `work/industries/raw/
sources.md`). The final `data/cooum/industries.csv` + `industries.geojson`
are generated from one row list in that script, so the two files match 1:1
by construction (verified after the build: 1 row = 1 feature, every field
checked; header byte-identical to `data/ghaggar/industries.csv`, CRLF line
endings). No app code touched, nothing pushed. Adyar NOT built here — it
is a separate dataset.

## 1. Headline numbers

- **1 row**: a single Chennai aggregate, 0.4 MLD industrial effluent.
- **Rows with an `effluent_mld` figure: 1** — the aggregate below.
- **Rows with blank `effluent_mld`: 0.**
- **No basin total.** The only published figure is a single aggregate from
  2008 (see §2). It must NOT be presented as today's basin total: it is
  ~18 years old, it is the only figure, and the regulator's current
  position (TN MPR July 2026 §V) is that all ETP-equipped units are Zero
  Liquid Discharge with "no discharge into the water bodies" — while NGT
  dockets simultaneously record illegal sewage/industrial discharges
  continuing. There is no current published basin-wide industrial effluent
  total for the Cooum, and none is constructed here.
- **The honest headline, and the point of this layer:** the Cooum's
  pollution is overwhelmingly municipal sewage, not industrial effluent.
  The same source that gives the 0.4 MLD industrial figure puts the
  Cooum's domestic sewage at **80 MLD — 200× the industrial figure**.
  Industrial effluent is ~0.5% of the sewage load in that source. That
  ratio, not the 0.4 MLD alone, is the finding.

## 2. What the one row is

### Chennai industrial cluster (aggregate — no unit breakdown published) — 0.4 MLD

- **Figure:** 0.4 MLD industrial effluent reaching the Cooum via Chennai
  city drains.
- **Provenance chain (stated verbatim in the row):** Saravanan et al.
  2019, *Minerals* 9(11), 688, §3.1 — "The Cooum river receives 0.4 MLD
  of industrial effluent and ten times more domestic sewage (80 MLD) from
  the drains than the Adyar river [66]" — citing Gowri et al. 2008,
  *Environ. Monit. Assess.* 138, 41–49 (ref. 66). Gowri et al. is the
  primary source: a peer-reviewed GIS/mass-transport study of pollutant
  loads carried by the Adyar and Cooum to the coast.
- **Verification limit, stated openly:** the 0.4 MLD figure was NOT
  verified against the full text of Gowri et al. 2008 — it is
  closed-access (Semantic Scholar: CLOSED; Springer PDF download returned
  empty) and its abstract does not contain the figure. The figure therefore
  rests on the MDPI 2019 paper's citation of it. A future worker with
  institutional access should read Gowri et al. 2008 in full and either
  confirm the 0.4 MLD or correct this row. Do not upgrade the provenance
  claim without that read.
- **Vintage:** the Gowri study period, published March 2008 (`as_of`
  2008-03). It is NOT a current measurement. The `notes` field says so in
  plain language.
- **Types:** the citing paper lists the contributing types only in general
  terms — mechanical, steel, plastics, fibre, textile, surgical instrument
  factories, petrochemical industries, car workshops — with no per-unit
  breakdown, no unit names, no counts. The row carries that list and
  nothing more.
- **Outlets:** the same passage says 158 sewage/storm-water outlets bring
  raw sewage and untreated water into the Cooum within the city limits.
  That is an outlet count, not an industry count — do not present 158 as
  "158 industries".
- **Coordinates:** town point for Chennai (13.0827N, 80.2707E). No
  unit-gate coordinates are published for any Cooum-discharging industry.
- **Comparator (not an industry figure):** the same source's 80 MLD
  domestic sewage is recorded in the row's `notes` only, to show scale.
  It is sewage, and it belongs to the drains layer's story, not to this
  layer's totals.

## 3. What was searched and found nothing rowable

- **TN MPR July 2026 (NGT OA 673/2018), §V "Details of Industrial
  Pollution — TNPCB"** — read in full. It is statewide only, with NO
  river split: 60,506 industries in the state; 32,474 water-polluting;
  effluent generated "56,914.25 MLD" (see the flag below); 29,817 units
  with ETPs, all stated to be Zero Liquid Discharge with "no discharge
  into the water bodies"; 36 CETPs, total restricted quantity 110,922.9
  KLD. No Cooum-tagged figure exists in it. The 10 proposed CETPs are all
  in Erode/Namakkal (Cauvery basin).
  - **Flag — suspect MPR figure:** "56,914.25 MLD" of industrial effluent
    generated statewide is implausible against the same MPR's statewide
    sewage generation of 5,500.538 MLD (10× the sewage figure). Almost
    certainly a unit/decimal error in the MPR itself. It is NOT used
    anywhere in this build.
- **NGT OA 171/2021 (SZ)** (suo motu, "Illegal diversion of sewage into
  storm water drains continues") — sewage diversion, not industry. Joint
  Committee / CMWSSB filings give outfall counts (385 outfalls across
  Cooum+Adyar+Buckingham Canal; 37 Cooum outfalls to plug + 61 more
  Paruthipattu→mouth). No industry inventory.
- **NGT OA 558/2018 (earlier OA 164/2014 + 164/2015, SZ)** — the combined
  Adyar/Cooum/Buckingham Canal case. Three industries were charged
  (Madras Fertilizers, Chennai Petroleum/CPCL, Ennore Thermal Power
  Plant); TNPCB's Dec 2015 inspection cleared CPCL and Ennore TPP and
  found Madras Fertilizers still discharging (commercial operation
  suspended). All three are Manali/Ennore units on the Buckingham Canal /
  Ennore Creek side, charged in the combined three-waterway case — no
  effluent volume to the Cooum is published for any of them and their
  routing to the Cooum main stem is not established. NOT rowed.
- **NGT OA 15/2021 (SZ)** ("White foam observed in Cooum stretch near
  Napier Bridge") — foam attributed to untreated sewage mixing with
  seawater at the mouth. No industry figure.
- **NGT OA 250/2024, OA 46/2025, OA 41/2020 (SZ)** — Adyar fish kill /
  faecal coliform / Adyar feeder drains. Not Cooum industries; Adyar is a
  separate dataset.
- **LKS India, *Integrated Cooum River Eco-Restoration Plan*, executive
  summary (Nov 2014), via CAG** — 118 outfalls (92 storm-water drains
  carrying sewage), heavy metals (Pb, Zn, Cd) in 26 samples, proposed 16 km
  interception pipelines + 6 modular STPs (14.6 MLD). NO industry
  inventory and NO industrial effluent volume. The final report "remains
  inaccessible to the public" (CAG brief).
- **Cooum/Adyar river action plans** (approved by the River Rejuvenation
  Committee 16.04.2025, forwarded to CPCB/MoJS 30.06.2025) — no public
  PDF was located in this build. If a published action plan with a unit
  inventory appears, its rows belong here.
- **CRTCL 27.3 km DPR** (Paruthipattu Bridge → sea, tender Nov 2026,
  ₹9.89 cr; brief requires mapping every outlet) — NOT yet published.
  When it appears it may contain the first named per-outlet table.
  FLAG for re-check.

## 4. Scheme-level restoration figures (CONTEXT ONLY — never industry effluent)

None of these is a per-plant budget or an effluent figure. They are
recorded here so the build does not lose them, and so nobody mistakes
them for industrial discharge.

- **CRRT Integrated Cooum River Eco-Restoration Project: ₹735.08 crore
  administrative sanction**, ~32 km Paruthipattu check dam → mouth.
  Source: Spirit of Chennai, "Consultants Sought for a 27.3-km Plan to
  Clean Up the Cooum" (Nov 2026), citing the CRRT project page.
  Underlying sanction: G.O. (Ms) No. 9, Municipal Administration and
  Water Supply Dept, 13 Jan 2015 — ₹604.77 crore for 60 short-term
  sub-projects (2014-15 to 2016-17), of which ₹181.85 crore went to the
  Tamil Nadu Slum Clearance Board for resettlement.
- **Sanctioned-vs-spent caveat (UNRESOLVED):** the same ₹735 crore figure
  is reported BOTH as the admin sanction AND as the amount spent since
  2015. NGT (SZ) OA 158/2024 judgment, 24 Jan 2025: "since 2015, the
  Chennai River Restoration Trust (CRRT) has spent Rs.735 Crores to clean
  the river." The same judgment records Metrowater spending ₹193.25 crore
  to plug 37 of 40 sewage inlets (2023 data). Record both wordings; do
  not pick one, and do not present ₹735.08 cr as "spent" without the
  caveat.
- **₹7,500 crore Urban Challenge Fund — in-principle approval, June
  2026.** Source: Bharat Horizon, 11 June 2026 (secondary outlet — verify
  before use; no government release was located). The Centre granted
  in-principle approval for ₹7,500 crore to Tamil Nadu under the Urban
  Challenge Fund in the first phase, for the Chief Minister's Integrated
  Urban Transformation Mission (CMIUTM); restoration of the Cooum, Adyar
  and Buckingham Canal is among the key plans under it. Corroborated only
  on the framework by the Times of India, 8 June 2026 (CM C. Joseph Vijay
  review meeting; officials said TN could leverage the UCF, introduced
  April 2026, for ~₹30,000 crore of projects). **Three cautions:**
  (1) it is IN-PRINCIPLE approval, not a sanction or a disbursement, and
  no DPRs had been submitted at the time;
  (2) the ₹7,500 cr is for the FIRST PHASE OF THE WHOLE CMIUTM (25
  corporations plus waterways plus other urban infrastructure) — it is
  NOT a ring-fenced allocation for the three waterways, and no
  waterway-wise split was published;
  (3) the reporting is secondary (Bharat Horizon). Never present it as
  "₹7,500 crore for the Cooum" or as money spent.

## 5. Checked and deliberately EXCLUDED (do not re-add without new evidence)

- **JBR Technologies electroplating CETP, Korattur village, Ambattur
  Taluk, Chennai District** (TN MPR July 2026 §V, #33): 234 units, 200
  KLD "restricted quantity", Operation, OCEMS installed, Complied — but a
  TNPCB direction was issued 20/11/2025. Excluded because (a) "restricted
  quantity" is a consented/connected quantity, NOT a discharge volume to
  a river; (b) no routing to the Cooum is stated in the MPR; (c) the MPR's
  own §V position is that ETP-equipped units are ZLD with no discharge to
  water bodies. Rowing 0.2 MLD as a Cooum discharge would invent both a
  routing and a discharge.
- **Pallavaram Tanners Industrial Effluent Treatment Co., Chromepet,
  Chennai** (MPR §V, #31): 130 units, 3,000 KLD restricted quantity,
  Operation, Complied. Excluded for the Cooum because Chromepet's
  tanneries sit in the ADYAR catchment (the MDPI paper itself locates the
  ~152-tannery Chromepet cluster on the Adyar). Flag for the future Adyar
  build — and even there, only as a CETP with a restricted quantity, not
  as a river discharge, unless a routing is published.
- **Thirumudivakkam Industrial CETP** (MPR §V, #34, 4 units, 200 KLD)
  — Adyar catchment (Kundrathur/Kanchipuram). Not Cooum.
- **Madhavaram Leather Manufacturers Facility** (MPR §V, #30, 14 units,
  400 KLD) — north Chennai; discharges toward the Buckingham Canal /
  Kosasthalaiyar side, not the Cooum. Not rowed.
- **Madras Fertilizers / CPCL / Ennore TPP** — see §3 (NGT OA 558/2018):
  no Cooum effluent volume published, routing not established.
- **"67 industries discharging untreated effluents directly into Cooum
  tributaries" (attributed to "CPCB 2022")** — single-sourced to
  selvatoi.com, an art/hydrography project page with no cited CPCB
  document; the same page carries other unverifiable figures. No CPCB
  source was found behind it. NOT used.
- **Buckingham Canal industries** — the canal is a canal, not a PRS
  river. Canal-side units (including the Kodungaiyur/Perungudi STP
  cluster's industrial reuse flows) were not merged into Cooum rows.

## 6. Context only (NOT dataset figures)

- **TNPCB study, reported Jan 2023 (IANS via WebIndia123):** "DO not
  found at 41 locations across Cooum, Adyar and Buckingham Canal";
  "faecal matter 70–300 mg/l in every sample" (units as reported —
  suspect, do NOT reuse); BOD "much above 56" near Nesapakkam and
  Perungudi STPs. Weak/secondary — context only.
- **The New Indian Express, 10 July 2026:** 15–18 crore litres/day
  (150–180 MLD) of untreated sewage leaks through damaged pipelines into
  storm drains reaching the Cooum/Adyar/Buckingham Canal; 835 MLD pumped
  to STPs but only 650–680 MLD arrives. Press-reported, NOT
  government-published — do NOT use as a dataset figure.
- **TN MPR July 2026 §X:** 325 sewage outfalls into the Cooum (369
  Adyar; 839 across the 9 TN PRS). Counts only — no names, no flows.
  Belongs to the drains layer, not this one.

## 7. Biggest gaps

1. **No current industrial discharge figure.** The only published volume
   is from 2008. Nothing in the 2020s — no MPR, NGT filing, TNPCB action
   plan or CRRT document — publishes a Cooum industrial effluent volume.
   The regulator's current account (MPR July 2026 §V) is effectively
   "zero discharge" via ZLD, which sits uneasily with the NGT record of
   continuing illegal discharges and with the heavy metals (Pb, Zn, Cd)
   found in Cooum sediments (LKS 2014; MDPI 2019). The gap is a
   measurement/reporting gap, not proof of zero load.
2. **No per-unit inventory.** No unit names, no unit-gate coordinates, no
   per-outlet industrial flows. The 158-outlet count (MDPI 2019, citing
   Gowri 2008) mixes sewage and industrial outlets and cannot be split.
3. **Provenance of the single figure is second-hand.** Gowri et al. 2008
   full text was not accessible in this build (see §2). Confirm or correct
   the 0.4 MLD against the primary paper when access is available.
4. **The coming DPR is the best next source.** The CRTCL 27.3 km DPR
   (tender Nov 2026, ₹9.89 cr) is briefed to map every outlet; when
   published it may contain the first named per-outlet table for the
   Cooum. Re-check at the next build. The Cooum/Adyar action plans
   (RRC-approved 2025) should also be re-checked for a public PDF.
5. **CETP restricted quantities are not discharges.** The MPR's CETP
   table gives consented quantities (KLD) with no river routing. Until a
   source states what a CETP actually discharges and where, no CETP row
   can be written for the Cooum.
6. **Upstream reach is the least documented.** The Cooum's upper reach
   (Tiruvallur district, Avadi/Paruthipattu) has small/MSME units and the
   2015 NGT record mentions "foaming and coloured effluents flowing into
   the Cooum near Paruthipattu" — but no named unit and no volume was
   found for that reach.

## 8. Sources

1. Saravanan, R. et al., "Geochemical Footprint of Megacities on River
   Sediments: A Case Study of the Fourth Most Populous Area in India,
   Chennai", *Minerals* 9(11), 688 (2019), §3.1 + ref. 66.
   https://www.mdpi.com/2075-163X/9/11/688
2. Gowri, V.S. et al., "Application of GIS in the study of mass transport
   of pollutants by Adyar and Cooum Rivers in Chennai, Tamilnadu",
   *Environ. Monit. Assess.* 138, 41–49 (2008).
   https://doi.org/10.1007/s10661-007-9789-9 (abstract only read;
   closed-access)
3. TN Monthly Progress Report, NGT OA 673/2018, July 2026 (nmcg.nic.in),
   §V (industrial pollution), §X (outfall counts).
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/28_Tamil%20Nadu%20-%20MPR%20July%202026.pdf
4. LKS India, *Integrated Cooum River Eco-Restoration Plan*, executive
   summary (Nov 2014), via CAG.
   https://www.cag.org.in/sites/default/files/database/CRRT%20summary_Eng.pdf
5. Spirit of Chennai, "Consultants Sought for a 27.3-km Plan to Clean Up
   the Cooum" (Nov 2026) and "Adyar and Cooum Restoration in Chennai"
   (18 Oct 2026). https://spiritofchennai.com/cooum-27-km-restoration-plan-consultants/
6. NGT (SZ) OA 158/2024 judgment, 24 Jan 2025 (₹735 cr spent; ₹193.25 cr
   Metrowater). https://cmtb2b.s3.ap-south-1.amazonaws.com/dev/order_docs/ngt/330511800289-2024_24-01-2025-judgement-6.pdf
7. Bharat Horizon, "Chennai's Cooum, Adyar, Buckingham Canal get
   Rs 7,500 crore boost" (11 June 2026).
   http://bharathorizon.com/world/asia-pacific/chennai-waterways-get-rs-7500-crore-boost-from-centre.html
8. Times of India via NewsPoint, 8 June 2026 (UCF framework; CM review
   meeting). https://www.newspointapp.com/english/city/vijay-sets-5-year-target-for-24x7-water-supply-in-urban-tamil-nadu-directs-officials-to-undertake-restoration-of-cooum-river-and-buckingham-canal-toi/articleshow/14504820e28fae9ce8fd4a998656b422647d88ab
9. CAG, NGT hearing note 22 Dec 2015 (Madras Fertilizers / CPCL / Ennore
   TPP). https://www.cag.org.in/blogs/proceeding-ngt-case-hearing-22122015-madras-fertilizers-penalised-polluting-cooum
10. NGT (SZ) OA 171/2021 orders 25.11.2021 / 07.01.2022 (indiankanoon.org);
    OA 15/2021 judgment 20.12.2022. Full source transcriptions and search
    log: `work/industries/raw/sources.md`.
