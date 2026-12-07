# Son (Sone) — Coverage and Gaps

Short entry, per the backlog (rank 15). One of the Ganga's largest tributaries;
CPCB Priority IV–V; genuinely low severity, which is itself the finding
("the big tributary that is still mostly OK"). Built 28 Nov 2026 by a
coordinator + 6 workers; verified by `work/verify_son.py`
(76 pass / 0 fail / 3 findings — see §10).

## Headline totals (all recomputed from the files)

- **River:** OSM centreline **827.7 km** (relation 12559166 + 6 upstream ways —
  the relation alone starts ~150 km downstream of the source; see §1),
  published 784 km (+43.7 km, +5.6%). 10 km corridor 15,166 km².
  **GHSL corridor population 7,712,448** (2020); **WorldPop 7,904,293** (+2.5%,
  computed from the complete local Godavari copy).
- **Drains: 12** — 5 measured (8.04 MLD / 0.39 TPD), 5 estimated (7.92 MLD /
  2.00 TPD), 2 unmeasured; **0 tapped, 0 partially tapped, 12 untapped**.
  Biggest by load: Nargadha Nalla, Dhanpuri, 3.66 MLD → 0.92 TPD (estimated,
  seasonal — "except summer season").
- **STPs: 49 rows, 52 physical plants, 212.42 MLD** — 2 operational (25.23 MLD),
  9 under construction (111.50 MLD), 38 proposed (75.69 MLD); utilised
  17.11 MLD = **67.8%** of operational capacity; **NGT 0 meet / 0 fail / 49 not
  assessed; MoEFCC same** (no per-plant lab value anywhere); budgets **5 of 49
  disclose, ₹304.29 crore**.
- **Water quality: 22 stations** (13 MP, 1 UP, 8 Bihar), all 2024 snapshots.
  Worst by BOD annual mean: Kachan Dam 2.8 mg/l — but n=1, a single reading,
  not a mean; on properly sampled stations (n≥4) the worst is 1.6 mg/l (four
  Bihar stations tied). **No station's 2024 annual mean exceeds the 3 mg/l
  bathing criterion.** Worst by FC: Chopan 12,500 MPN/100 ml median (n=4,
  range 2–330,000 — thin median, flagged). All 8 Bihar stations (3,300–7,900)
  exceed the 2,500 bathing criterion; all 11 other MP stations sit at the
  2 MPN/100 ml reporting floor. Lowest DO 6.5 mg/l; DO nil at 0 stations.
  Worst stretch: Son at Chitawal near road bridge, Chitrangi — **Priority IV
  (PRS 2025, max BOD 7 mg/l, 2022–23)**, the only Sone stretch in PRS 2025.
- **Towns: 33** (27 in-corridor ≤10 km + 6 flagged basin towns), Census 2011 sum
  **1,590,506**, MLAs **33/33 verified** (MP 2023, UP 2022, Jharkhand 2024,
  Bihar 2025).
- **Industries: 19 rows, 0 with a discharge figure, NO basin total.**
- **Drain courses: 0.**

## 1. River line — the relation is incomplete at the headwaters

OSM relation 12559166 on its own starts only at (81.1107E, 23.9662N), ~150 km
downstream of the published source. The upstream Son **is** mapped in OSM but
its six ways belong to **no relation** (verified via the OSM API for each).
They were retrieved tile-by-tile via the OSM map API (saved in
`work/river/raw/` as `osm_son_upstream_tile1..6_*.osm`) and chained by exact
endpoint matching. The resulting single chain of **16 ways, 2,878 points** runs
from Sonmuda (82.0581E, 22.7286N — ~150 m from the published source) to the
Ganga confluence at Maner (84.8713E, 25.7106N), with zero-tolerance joins, no
splice. A relation-only line would have been ~566 km (−28%) and missed the
whole Anuppur–Shahdol reach. Also excluded: 4 relation ways forming the
**Chhoti Mahanadi** tributary system (way 210998644 named 'Mahanadi' is that
tributary, not the big Mahanadi; its lower reach joins the Son at the triple
junction (81.0098E, 24.0898N)). Landmark checks: Bansagar Dam 0.2 km,
Dehri-on-Sone 1.0 km, Anuppur 4.4 km, Maner 0.4 km from the line.
Sinuosity 1.89. One unnamed parallel river west of the Son near Shahdol
(way 155471961, 306 pts) was checked and excluded; its identity was not
established and is not guessed.

## 2. Ganga-file overlaps — resolved, nothing moved

- **Drains:** the Ganga file already rows **16 Sone drains** (tributary
  "Sone"/"Sone canal": 8 Arwal, 5 Rohtas, 2 Maner, 1 Behta, Bihar MPR
  August 2026 Annexure-10, 59.45 MLD / 5.44 TPD — updated 2026-12-06
  from CPCB Pre-Monsoon 2023, 25.68 MLD / 0.75 TPD). **None is re-rowed
  here** (Hindon/Sahibabad precedent). The full 16-drain list is in
  `drains_NOTES.md`.
- **STPs:** zero "maner" matches in the Ganga `stp_accountability.csv` — the
  Maner STP (6.5 MLD, operational) exists only in this file. No double-count.
- **Towns:** Maner is in both the Ganga and Son people files (established
  per-river pattern, Prayagraj precedent). The Ganga file also rows
  Sone-canal drains at Maner; the Son file rows the Maner STP.
- **Water quality:** zero "sone" matches in the Ganga `water_quality.csv`.

## 3. The Ganga file's 16 Sone drains — updated to Aug 2026 MPR (was: flag, not fixed)

The Bihar MPR Jul 2025 Annexure-10 gave **sharply different figures for 15
of the 16** Ganga-file Sone drains — e.g. Janakpur Ghat 0.18 MLD / BOD 10
(CPCB 2023) vs 2.30 / BOD 95 (MPR 2025); Dehri Main Bazar 2.2 / 50 vs
13.27 / 140; Kagzi Mohalla "dry, 0.0" vs "Flowing, 1.12 / BOD 72". **Fixed
2026-12-06** (branch `vikas.singh.76/ganga-sone-drains-update`): the Aug 2026
MPR Annexure-10 was retrieved and matches the Jul 2025 table exactly, so all
16 Sone rows were re-valued to it (25.68 MLD / 0.75 TPD → 59.45 / 5.44 TPD),
plus Burhwa Mahadev (row 239: 0.57 / BOD 62 — the Aug 2026 annexure does have
a counterpart) and the two Indrapuri barrage right canal drains Baidrabad
English (0.81 / 75) and Dr. Hirala Galli (0.79 / 115), updated in place
(all 18 updated rows 61.05 / 5.59 TPD). Stale COD blanked on all 18 rows (the
MPR publishes no COD). The full conflict table is in `drains_NOTES.md`; its
alternates are now the live values. Caveat: MPR flows are systematically
larger and could reflect a different survey basis — superseded by a newer
published inventory, not proven wrong.

## 4. Drains — thin by design

- **No consolidated per-drain inventory** for the Son. Sources: Bihar MPR
  (Koilwar/Bihta), MPPCB plan (MP nallas), JJM live tables (Chopan).
- **Dehri's 8 numbered drains** (Ext Drain-1–8, 15 km combined) — no names, no
  flows; only the 3 named Dehri drains exist, and they're in the Ganga file.
- **Sidhi** (MP, Rewa stretch) — no drain named anywhere; no Rewa-office Sone
  action plan retrieved (Shahdol plan ends at Bansagar dam).
- **Singrauli, Daudnagar, Sasaram, Robertsganj** — no named Sone drain in any
  source; Sasaram confirmed out-of-corridor (drains to Durgavati → Karmanasa
  → Ganga).
- **No drain-mouth coordinates exist for any Son drain** — all 12 rows are
  town/locality points (Nominatim); 5 localities had no OSM hit at all
  (Khad/Devlond, Dhurvasin, Saboo, Ksheersagar, Mallahi Tola).
- **Chopan possible double-count:** JJM lists two 1.70 MLD "Mallahi Tola"
  drains (same locality, identical flow). Both rowed as published (summary
  confirms 2 / 3.40 MLD), flagged prominently in rows + NOTES; if they're one
  drain, delete one row. **Verdict 2026-12-06 — leave both rows:** the live JJM
  table was re-checked Dec 2026 and is unchanged since July 2024; no source
  proves they are one drain.
- **Canal drains flagged, not rowed:** Arah 3 (26.48 MLD) + Bikram 2 (0.58 MLD)
  discharge to the Sone canal → Gangi → Ganga, not the Son. Listed with values
  in NOTES as Ganga-file candidates.
- **Mirganj is a table error:** MPR labels its 3 drains "Near Sone", but the
  only Mirganj ULB in Bihar is in Gopalganj, ~200 km away in the Gandak basin.
  Excluded, with values recorded.
- **Estimation method:** the Ganga v1.1 population formula (148 lpcd) was
  deliberately NOT used for the MP rows — the MPPCB plan's own Section 10
  generation is 81 lpcd, and the formula would overstate Dhanpuri by ~83%
  (6.68 vs published 3.66 MLD). Nargadha/Gaibuda/Baigha are estimated from
  published town generation instead.

## 5. STPs — two working plants out of 49 rows

- **Only 2 operational** (Singrauli NTPC 18.73 MLD, Maner 6.5 MLD); 9 under
  construction (111.50 MLD) and 38 proposed (75.69 MLD). The Dehri row covers
  3 plants (11 + 7 + 3 MLD); the Sohagpur row covers 2 (2.15 + 0.35 MLD).
- **Sidhi** (district HQ on the Son) has no STP anywhere; Koilwar,
  Dalmianagar, Beohari also none; Medininagar/Daltonganj uncertain (SBM list
  entries 10–12 illegible).
- **Singrauli (NTPC) recorded as Uttar Pradesh** (NTPC places the plant at
  Shaktinagar, Dist. Sonebhadra, UP) although the MP MPR lists it under MP;
  capacity 18.73 MLD used vs 28.22 MLD alternate in CPCB 2021 and older MP MPRs.
- **Ambikapur ₹104.40 crore carried once** on STP-SON-029 (largest plant,
  Vidisha precedent); Singrauli ₹5.50 crore AMRUT 2.0 scheme NOT attributed to
  the AMRUT 1.0 municipal plants (implausibly low for 31 MLD).
- **SBM 2.0 "Work Started / Work Order Issued" rows classified proposed**
  (Betwa precedent); Jharkhand capacities 5/3/3/3 MLD attributed from the
  garbled SBM table cross-checked against its 113 MLD total (2 MLD discrepancy
  sits in a non-Son ULB).
- **Exclusions:** Amarkantak 1.2 MLD (drains to the Narmada, belongs in the
  Narmada file), Ghorawal (Belan → Tons), Kothi (Tons), Rewa/Satna (Tons),
  Katni (Mahanadi), Sonepur/Ara/Buxar/Lakhisarai/Sasaram/Aurangabad (Ganga
  tributaries). Deori (2 rows) and Bakho left undecided — district unconfirmed,
  excluded pending verification.
- **Gaps:** UP MPR is Sep 2024, two years older than the MP Jul 2026 MPR.
  Dumarkachar coordinate is a proxy (Jamuna Colliery post office — no Nominatim
  result exists for the town); Duddhi's coordinate is a health-centre point,
  not a town centroid; both flagged in `stps_NOTES.md`.

## 6. Water quality — clean on BOD, failing on FC in Bihar

- **No station's 2024 annual mean exceeds the 3 mg/l bathing criterion.**
  Worst by BOD: Kachan Dam 2.8 mg/l — but n=1, a single reading, not a mean;
  same caveat for Chitawal 2.3 mg/l, n=1. On properly sampled stations (n≥4)
  the worst is 1.6 mg/l (four Bihar stations tied).
- **Worst by FC: Chopan 12,500 MPN/100 ml median** (n=4, range 2–330,000 —
  thin median, flagged). All 8 Bihar stations (3,300–7,900) exceed the 2,500
  bathing criterion; all 11 other MP stations sit at the 2 MPN/100 ml
  reporting floor. This is the Chhath-bathing problem: clean on BOD, failing
  on FC in the Bihar reach.
- **No multi-year series exists** — all 22 rows are 2024 snapshots;
  `bod_trend` / `bod_change_pct` blank throughout.
- **NWMP 2023 not retrievable** (same timeout as in the Betwa session) — the
  single most valuable follow-up: it would give a second year and verify the
  7 mg/l Chitawal maximum.
- **Real-time station NOT located.** Hawapani confirms the ~40-station Namami
  Gange automatic network includes the Son, but its map is JS-rendered and no
  public source names the Son RT station's location/vintage; the 2014 PIB list
  has no Son station. Recorded as a gap, not a row.
- **Dehri discrepancy:** an IJMER Nov 2024 study (Mar 2023–Mar 2024, 5 Dehri
  stations) reports BOD 3.9–5.0 mg/l vs NWMP 2024 means of 1.6 at
  Indrapuri/Dehri bridge — but its COD (2.16–2.31) is below its own BOD, which
  is physically impossible, so it's NOTES context only, no winner picked.
- **The brief's "BOD ~4.3" was not found** in any source; closest are 4.2 mg/l
  (Indrapuri 2024 maximum) and 4.0 (Koilwar/Chopan PRS 2022 maxima) — noted in
  NOTES, not used as a figure.
- No NWMP station at Maner/confluence, Sidhi town, Rewa, or in the ~110 km
  Chopan→Banjari reach. BSPCB NWMP July 2025 sheet could not be downloaded
  (timed out twice) — its 8 Bihar spot readings were recorded from the indexed
  read, flagged as such. MP MPR Jul 2026 Chitawal FC figure ("1.8") is an
  extraction artefact and was not recorded.
- Kachan's published coordinates fall ~45 km south of the main stem (kept as
  published, flagged).

## 7. Towns — corridor sweep and decisions

- **33 towns** (27 in-corridor ≤10 km + 6 flagged basin towns), Census sum
  1,590,506, MLAs 33/33 verified (MP 2023, UP 2022, Jharkhand 2024, Bihar 2025).
- **Singrauli at 44.32 km is the furthest flagged inclusion in the project so
  far** (beyond Mahanadi's Raipur 35.5 km precedent). Kept as district HQ +
  basin's largest town/industrial hub with the distance stated on the row.
- **Excluded by the corridor test:** 54 geocoded towns (10.93–132.75 km),
  including Amarkantak (32.55 km — source town, but the mapped line starts
  ~35 km downstream of it), Daltonganj/Medininagar (58.16 km, on the North
  Koel, not the Son), Patna (29.68 km, Ganga town), Kotma (14.49 km),
  Nabinagar (10.93 km), Badra (10.96 km). Plus 4 named places checked but not
  Census towns (Japla, Son Nagar, Barun, Dalmianagar) and **11 ungeocoded
  towns** (corridor status unverified). The two that matter: **Parasi (CT)**,
  Sonbhadra, pop 23,966 — in the Obra AC extent near Chopan/Obra, possibly
  in-corridor; and **Villimar Kundi (CT)**, Sonbhadra, pop 21,082. Saraiya (CT),
  Rohtas (Tilouthu block, pop 8,260) may also be near the river.
- **Koilwar / Bihta have no ACs.** MyNeta Bihar 2025 is missing exactly those
  two seats (241/243) because neither constituency exists under the 2008
  delimitation — Koilwar (NP) is in **Sandesh AC** and Bihta (NP) is in
  **Maner AC** (Delimitation Order, Bihar Table-A, read directly).
- **Pasan → Anuppur (ST) AC, not Kotma.** The DCHB Anuppur Part B
  Administrative Setup table lists Pasan, Bangawan, Deohra, Deori, Kelhauri,
  Dola, Badra, Amlai and Dumar Kachhar under **Anuppur tehsil**; Kotma tehsil
  holds only Kotma (M) and Bijuri (M).
- **Pareo → Maner AC** — Pareo CT sits in Parev Gram Panchayat, which the
  Delimitation Order puts in Maner AC (weakest AC mapping; re-verify against
  the CEO Bihar voter list if certainty is needed).
- **Robertsganj = Census town Sonbhadra (NPP)** (code 801249, pop 36,689);
  **Deolond = Census town Khand (Bansagar) (NP)**; Amlai uses the Shahdol part
  only (pop 20,677) — the Anuppur part (9,677) is the same town, not
  double-counted.
- Weakest coordinates: Deohra (OSM "Deohara Road" way, not a town centre) and
  Maner (Nominatim-only, no Wikipedia coordinate).

## 8. Industries — no discharge volume anywhere

- **ZERO of 19 rows carries a published actual discharge volume.** No basin
  total is claimed; bases are never blended.
- 10 of the 15 named units are Singrauli/Sonebhadra thermal plants discharging
  to the **Rihand Reservoir/River, not the Son main stem** (the Rihand joins
  the Son near Chopan). Their water story is ash-pond overflow (Anpara A&B +
  Lanco Anpara C, Belvadah dyke — the only documented routine overflow, still
  volumeless) and three ash-dyke breaches in 14 months: Essar Mahan 07.08.2019
  (>1 lakh tonne, damage ₹7.35 cr), NTPC Vindhyachal 06.10.2019 (~35 lakh
  tonnes per petition, damage ₹104 cr), Sasan UMPP 10.04.2020 (6 killed).
- Renukoot chemical pair via Dongia Nallah (Aditya Birla Chemicals: reservoir
  Hg 0.01 ppm at its outfall, effluent pH 10.9; Hindalco ZLD status contested
  — Joint Committee vs company, recorded as a dispute).
- Genuine main-stem dischargers: Orient Paper Mills Amlai (Hg 0.057, Cd 0.086
  mg/L in effluent, above BIS) and Amarkantak TPS Chachai (ash breach
  11.02.2022 via Tanki Nallah, ~1.5 km to the Son). Jaypee Nigrie draws from
  the **Gopad**, a direct Son tributary, and is routed that way; its permitted
  withdrawal of 42 MCM/yr is a withdrawal, not a discharge.
- **MPPCB Sone Action Plan PDF unreachable** (curl HTTP 000, twice — same
  failure as the Betwa plan); contents used are from search-index excerpts,
  documented in `work/industries/raw/mppcb_sone_plan_README.md`. A later builder
  with the PDF should check its annexures for a per-industry table.
- **Bihar MPR is statewide only** (983 water-polluting industries, ~112.33 MLD
  generated statewide — must not be used as a Son load); no Sone-specific
  industry table exists. Its Annexure-11 (69 non-complying industries) wasn't
  in the downloaded copy, so whether any sits on the Sone is unverified.
- No Jharkhand/Palamu industrial table for the Daltonganj stretch; no per-mine
  NCL discharge volume; Hindalco's CTO authorised quantity not retrieved.
- **Deliberate exclusions** (NOTES §9): Satna/Maihar/Rewa cement belt —
  Tamsa/Tons basins, not the Son; closed Rohtas Industries Dalmianagar; the
  Churcha-mine acid-drainage study (Hasdeo basin, not Son).

## 9. Wiring notes (for the next worker)

- Extend `loadRiverData`'s `stp_budgets.csv` load to Son.
- Lead with the low-severity finding — "the big tributary that is still
  mostly OK" — and the Bihar-reach FC problem (Chhath bathing), not a single
  worst BOD number. State plainly that no station's 2024 annual mean exceeds
  the 3 mg/l bathing criterion, that the Kachan Dam 2.8 is a single reading,
  and that 38 of 49 STP rows have no published pass/fail grade.
- Industries have **no discharge figures at all** — do not present any industry
  number as a Son load; the Rihand-routed plants are not main-stem dischargers.
- WQ per-year columns are 2024 snapshots only; the per-year chart will show
  "—" with the caveat.
- Never present the 38 proposed plants (75.69 MLD) as operating capacity;
  never present the two Chopan "Mallahi Tola" drains as one drain without
  checking the JJM listing first.
- The Ganga file's 16 Sone drains may be stale (see §3) — a Ganga-worker
  re-check is due before Son wiring, but it does not block the Son dataset.

## 10. Verification

`work/verify_son.py` exits 0: **76 pass / 0 fail / 3 findings** — drains towns
with no people.csv row (2: Dhurvasin, Khad — villages/localities); STP towns
with no people.csv row (22: small ULBs/villages with SBM 2.0 plants, e.g.
Ambikapur, Arwal, Garhwa, Kotma, Latehar, Umaria — documented in
`stps_NOTES.md`, no rows added silently); industries towns with no people.csv
row (9: industrial localities, e.g. Anpara, Renukoot, Sasan, Shaktinagar,
Waidhan — documented in `industries_NOTES.md`, no rows added silently).
CSV↔GeoJSON counts match on every layer; headers byte-identical to the
Brahmaputra schemas; no JSON booleans; all coordinates inside India; every row
carries source + as_of; all drain BODs recompute; all `analysis.json` figures
recompute from the files.
