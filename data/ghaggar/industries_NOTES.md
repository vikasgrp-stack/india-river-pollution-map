# Ghaggar — Industries layer — NOTES

Build date: 29 Nov 2026. Builder: subagent (industries worker), for the all-India river pollution map.
Working directory: `data/ghaggar/work/industries/` (build script `build_industries.py`;
raw sources in `work/industries/raw/`). The final `data/ghaggar/industries.csv` +
`industries.geojson` are generated from one row list in that script, so the two files
match 1:1 by construction (verified after the build: 11 rows = 11 features, every field
checked). No app code touched, nothing pushed.

## 1. Method

Template: the header is byte-identical to `data/kosi/industries.csv` (same 14 columns,
same order, CRLF line endings — verified with a byte comparison of the header line).
The Son/Tapi/Mahanadi/Betwa/Gandak/Kosi conventions were followed throughout:

- Aggregate rows only where a source publishes an aggregate figure; each aggregate row
  says what it overlaps and warns not to add it.
- Every row carries `source_name` + `source_url` + `as_of`.
- `effluent_mld` is filled ONLY where a source publishes an actual discharge volume
  (Haryana town rows, Kala Amb CETP, Ruchira Papers). A generation figure, a capacity,
  a consented cap or a withdrawal is NOT a discharge and is recorded in `effluent_source`
  labelled by its basis — with the one documented exception below.
- **The Haryana exception, stated plainly:** the Haryana MPR Feb 2025 §IV summary table
  heads the 19.1 MLD figure "Quantum of effluent generated (in MLD)", while the §IV town
  table heads the same town figures "Industrial Discharge (in MLD)". The six Haryana town
  rows carry the figures as `effluent_mld` because the source's own town table calls them
  industrial discharge, and because the task brief itself frames the figure as "19.1 MLD
  effluent". The dual labelling is quoted verbatim in every Haryana row's `effluent_source`
  — these are the published catchment discharge/generation figures, not metered outlet
  readings. By contrast, Parwanoo's 0.76 MLD is labelled *only* "effluent generation" in
  its source and is therefore left blank in `effluent_mld` with the figure in `effluent_source`.
- Bases are never blended and **no basin total is claimed** — see §2.
- Coordinates are town points from the map geocoder (city-level matches, except Kala Amb
  which matched at street level on Kala Amb Road). Every fallback is flagged in `coord_status`.
  The three Kala Amb rows share one plotted point (no plant-gate coordinates are published).
- Conflicts are flagged in the rows and expanded in §4–§5.

## 2. Headline numbers

- **11 rows**: 6 Haryana town aggregates + Kala Amb aggregate + Kala Amb CETP + Ruchira
  Papers + Punjab (Dera Bassi + Patiala Nadi) aggregate + Parwanoo aggregate.
- **Rows with an `effluent_mld` figure: 8** — the 6 Haryana town rows (8.4 / 0.4 / 3.4 / 0.7 /
  6.2 / 0.001 MLD) + CETP Kala Amb (0.65 MLD) + Ruchira Papers (~4 MLD).
- **Rows with blank `effluent_mld`: 3** — Kala Amb aggregate, Punjab aggregate, Parwanoo
  aggregate. All three are blank by **missing data**, not by nature (unlike Kosi sand mining):
  the sources publish industry counts but no discharge volume for those aggregates.
- **No basin total.** The arithmetic sum of the eight filled cells is 23.751 MLD, and it must
  NOT be quoted as a basin total: it mixes a Feb 2025 Haryana discharge/generation figure
  (19.1 MLD, main stem + catchment) with Jan 2026 actual treated discharges to the Markanda
  tributary (4.65 MLD), on different vintages and different bases, while the Punjab
  (48 units) and Parwanoo (41 units) aggregates carry no discharge volume at all. There is
  no published basin-wide industrial effluent total for the Ghaggar, and none is constructed here.
- **Published catchment totals the rows partition:** Haryana Ghaggar catchment 419 industries /
  19.1 MLD (MPR Feb 2025) — the six Haryana town rows sum exactly to it (179+57+53+126+3+1 = 419;
  8.4+0.4+3.4+0.7+6.2+0.001 = 19.101 ≈ 19.1). No separate Haryana-total row is rowed, to avoid
  double-plotting the same total.

## 3. What each row is

### Haryana — six town aggregates (Haryana MPR Feb 2025, §IV)
The MPR publishes the only per-town industry breakdown found for any Ghaggar state:
Ambala 179 / 8.4 MLD, Jind 57 / 0.4, Kurukshetra 53 / 3.4, Panchkula 126 / 0.7, Hisar 3 / 6.2,
Sirsa 1 / 0.001. "All units have ETPs installed" (§IV town table). CETPs in the catchment:
6 CETPs, 12.5 MLD per the summary table (see the discrepancy in §5). Town CETP status:
Ambala 2 CETPs 5.5 MLD complying; Jind 2 CETPs (capacity disputed, §5) complying; Kurukshetra 0;
Panchkula 1 CETP 0.5 MLD (I.E. Barwala) complying; Hisar 0; Sirsa 1 CETP 1.5 MLD (IDDC Sirsa)
complying. **No type breakdown** (pharma/textile/paper/...) is published for any Haryana town —
`industry_type` says so on every row. Notable: Hisar has only 3 industries but the
second-largest town effluent (6.2 MLD) — a small number of large units, unidentified in the
source; do not guess which units they are.

### Kala Amb — three rows, all TRIBUTARY-routed (HPSPCB ATR, NGT OA 515/2022, 19.01.2026)
Kala Amb (Sirmaur district, HP) sits on the **Markanda, a separate tributary** that joins the
Ghaggar at Kaithal. Every Kala Amb row states this routing in `drain_name` and `notes`, and
none is presented as a direct Ghaggar discharge.
- **Aggregate (116 water-polluting industries, blank volume):** all with captive ETPs and
  Consent to Operate; split 60 CETP-connected + 29 not connected + 27 ZLD (60+29+27 = 116).
  Types: predominantly pharmaceutical formulation; also metal finishing, pulp & paper,
  electroplating. No Kala Amb-total effluent volume is published in the ATR.
- **CETP Kala Amb (0.65 MLD):** operated by SPV M/s Kala Amb Industrial Development Company
  (KIDC). Phase-1 CETP 2.5 MLD (0.8 MLD industrial + 1.7 MLD domestic); full CETP-cum-STP
  5 MLD in two phases. Currently discharging avg. 0.65 MLD treated effluent to the Markanda;
  OCEMS at the outlet; latest sample 11.12.2025 complying. The 1.7 MLD domestic (STP) part of
  phase 1 was "Not In Operation" in the same ATR (Jattanwala sewer connections under process,
  85% complete, expected operational 30.01.2026).
- **Ruchira Papers Ltd (4 MLD):** Writing & Printing Division (+ Kraft Paper Division),
  Rampur Jattan, Trilokpur Road. The only Kala Amb unit in the 17 highly-polluting categories
  and the only unit discharging directly to Jattanwala Nallah/Markanda. Own ETP-cum-STP
  11 MLD; generates ~8 MLD, recycles ~4 MLD, discharges ~4 MLD after treatment (Consent to
  Operate cap 4.012 MLD); real-time OCEMS + flow meter; 2025 samples complying.
- **Cross-check (my arithmetic, for the drains worker):** Jattanwala Nallah flow at the HP exit
  is ~5.6 MLD (ATR); Ruchira ~4 + CETP 0.65 = 4.65 MLD of treated industrial effluent, leaving
  ~0.95 MLD of domestic/commercial flow — consistent with the ATR's account that the nallah's
  remaining load is untreated domestic sewage.
- **NOT Ghaggar figures, never used as such:** the historic extreme Markanda BOD values
  (590 mg/l, 1,025 mg/l) are river water-quality figures, not industry effluent; the current
  Markanda BOD gradient (16 at Kala Amb entry → 18 after the Jattanwala confluence → 25
  re-entering Haryana → 28 before the Ghaggar confluence at Kaithal) belongs to the WQ worker.

### Punjab — one aggregate, no volume (Executing Committee Interim Report, 28.01.2019, §2.3.3)
48 water-polluting industries "in the catchment area of river Ghaggar at Dera Bassi and
Patiala Nadi and adjoining areas", with a full type breakdown (Table 5; counts sum to 48:
pharma formulation 14, dyeing 8, pulp & paper 6, electroplating 5, engineering goods 3,
distillery 2, meat plant 2, board mills 2, organic chemical 2, pesticide 1, brewery 1,
gelatine 1, resin 1). PPCB told the Executing Committee (11.09.2018) it has "not allowed any
industry to discharge its wastewater directly/indirectly into River Ghaggar and its
tributaries": Dera Bassi's 10 pharma units + 1 distillery on ZLD systems; Patiala Nadi's
4 paper mills discharging treated effluent onto land for irrigation/plantation; 1 distillery
moving to ZLD (due 31.12.2018). No effluent volume is published — the row is blank by missing
data. Plotted at Dera Bassi; the row covers the Patiala Nadi catchment too.

### Parwanoo — one aggregate, no discharge volume (Executing Committee minutes, 11.09.2018)
41 water-polluting industries of 324 total (14 Red, 27 Orange, 283 Green); total effluent
GENERATION 0.76 MLD, all with captive ETPs; Sukhna Nallah catchment alone 32 water-polluting
industries, ~0.693 MLD generation. No CETP/STP existed in 2018; a 1 MLD CETP + 1 MLD common
STP were proposed (land identification under process). **Routing is direct main-stem,
unlike Kala Amb:** Parwanoo drains to the Ghaggar via Sukhna Nalla (the Kaushalya River arm
met Class A in 2015–2018 sampling).

## 4. Vintages that do not reconcile — recorded, not forced

- **Haryana 2019 vs 2025:** Interim Report (Jan 2019, §2.3.4) — 193 water-polluting industries
  in "three districts", ~4.12 MLD effluent, 6 CETPs. MPR (Feb 2025) — 419 industries / 19.1 MLD
  across six towns. The 2025 figure is used (newer, per-town); the 2019 figure is NOT rowed and
  the jump is NOT presented as growth — the 2019 figure covers three unnamed districts while the
  2025 figure covers six towns including Hisar, whose 3 units alone (6.2 MLD) exceed the 2019
  total. Coverage/boundary change is the likely explanation; it is unproven either way.
- **HP 2018 vs 2019 vs 2026:** Kala Amb water-polluting industries: 93 of 419 total (Sep 2018
  minutes) → 116 (Jan 2026 ATR). The 2019 Interim Report gives a COMBINED Kala Amb + Parwanoo
  figure: 137 industries, ~6.02 MLD effluent, captive ETP capacity ~8.62 MLD. That combined
  figure is NOT rowed: it would double-count the Kala Amb rows and the Parwanoo row, and it does
  not reconcile with the 2018 components (93+41 = 134 industries, not 137; 5.975+0.76 = 6.735 MLD,
  not 6.02). The 2018 Kala Amb cluster-flow figure (~5.975 MLD) is likewise not used as a
  discharge total — it is a cluster-flow figure on a different basis.
- **CETP capacity, Kala Amb:** proposed as ~10 MLD CETP-cum-STP in 2018; built as 5 MLD in two
  phases (phase 1: 2.5 MLD). Phase-2 status is not in the Jan 2026 ATR.

## 5. Discrepancy inside the Haryana MPR (flagged, not resolved)

The MPR's own CETP numbers disagree for Jind, and therefore for the catchment total:
- Summary table (§IV): Ghaggar 6 CETPs, **12.5 MLD**.
- Town table (§IV): Ambala 5.5 + Jind **5** + Kurukshetra 0 + Panchkula 0.5 + Hisar 0 + Sirsa 1.5
  = 12.5 MLD (consistent with the summary).
- Named CETP list (§IV): Barwala 0.5 + Ambala Cantt. 0.5 + Saha 5 + I.E. Jind 0.1 + Narwana 1.5 +
  IDDC Sirsa 1.5 = **9.1 MLD**. The 3.4 MLD gap sits entirely in Jind (town table 5 MLD vs named
  list 1.6 MLD). Either the town table or the named list is wrong for Jind; no CETP capacity
  figure for Jind is asserted as settled in this layer. (Separately, the Interim Report's
  "CETP capacity about 3 KLD ... gap of about 1.12 KLD" is a unit error in that source — the
  arithmetic only works in MLD — and is not used.)

## 6. Biggest gaps

1. **Punjab has no Ghaggar-split industry figure newer than Jan 2019, and no volume at all.**
   The 48-unit count is seven years old; the Punjab MPR Feb 2020 and the Mar/Apr/Aug 2026 MPR
   excerpts checked give statewide industry totals only (e.g. 204.02 MLD industrial effluent
   generated statewide, 509 ETPs in river catchments — NOT Ghaggar figures and not rowed).
   A newer Punjab Ghaggar action plan or PPCB catchment return would be the fix.
2. **No type breakdown for Haryana** — the MPR gives counts and volumes by town only. The
   Hisar 3 units (6.2 MLD) are unidentified.
3. **No Kala Amb-total effluent volume** in the Jan 2026 ATR; the 29 non-CETP-connected units'
   discharge volumes and fates are not published individually.
4. **Parwanoo is 2018-only** (generation, not discharge); the proposed 1 MLD CETP/STP status
   after 2018 is unknown.
5. **Rajasthan (Hanumangarh):** no industry figure of any kind was found.
6. **No operator, contractor or budget figures** for any industry row in any source read
   (consistent with the other rivers built so far).
7. **Chandigarh** is deliberately excluded (see §7) — its industries discharge via N-Choe /
   Sukhna Choe and no source attributes a specific Chandigarh industrial discharge to the Ghaggar.

## 7. Exclusions — deliberately NOT rowed

1. **Chandigarh industries.** The Interim Report (§2.3.2, Table 4) counts 3,336 industries in
   Chandigarh (192 Red, 575 Orange, 577 Green, 1,625 White; no 17-category or grossly polluting
   unit) with type-level wastewater generation (e.g. electroplating 98 units / 0.161 MLD).
   Chandigarh reaches the Ghaggar only via N-Choe / Sukhna Choe, and no source attributes a
   specific Chandigarh industrial discharge to the Ghaggar — per the task brief, context only.
2. **The 2019 HP combined row** (137 industries / ~6.02 MLD, Kala Amb + Parwanoo) — would
   double-count the Kala Amb and Parwanoo rows; see §4.
3. **The 2019 Haryana row** (193 industries / 4.12 MLD) — superseded by the Feb 2025 MPR; see §4.
4. **Per-unit Kala Amb rows.** The Jan 2026 ATR names all 60 CETP-connected units (Table 3) with
   captive-ETP capacities in KLD — those are pre-treatment capacities to the CETP, not discharges.
   Summing them would be wrong and they are not rowed individually. The 29 non-connected and
   27 ZLD units are likewise listed by name in the ATR but without discharge volumes; not rowed.
5. **Nachiketa Paper Mill, Dera Bassi** (NGT OA 677/2018) — a named paper mill in the Patiala Nadi
   catchment, but no effluent volume is published for it; it sits inside the 48-unit Punjab
   aggregate, not as a separate row.
6. **Statewide Punjab figures** (204.02 MLD generated, 509 ETPs, 3 CETPs of 5.535 MLD — Punjab MPR
   Feb 2020) — statewide, dominated by the Sutlej/Ludhiana belt; not Ghaggar figures.

## 8. NGT docket and dated events (not data rows)

- **OA 138/2016 (TNHRC) + OA 139/2016, "Stench Grips Mansa's Sacred Ghaggar River".** NHRC took
  suo-motu action on a *Tribune* item of 12.05.2014 and sent the record to the NGT on 17.03.2016.
  NGT order 07.08.2018 constituted Special Task Forces and an Executing Committee under s.25 of
  the NGT Act, 2010, headed by Justice Pritam Pal (former Judge, Punjab & Haryana High Court).
  Executing Committee reports: 28.02.2019 (considered by NGT order 11.04.2019), 14.06.2019,
  01.10.2019 (considered by order 22.11.2019), 4th report 08.01.2020, 5th report 16.04.2020.
  NGT order 20.01.2020 records the 28.02.2019 gap analysis (Parwanoo 569 KLD, Kala Amb 1,046 KLD
  sewage-treatment gaps; Punjab 75.92 MLD; Haryana 42.9 MLD; Chandigarh 23.225 MLD) — sewage
  gaps, for the STP worker, not industry rows. The 11.04.2019 order records the joint inspection
  of 14 locations (BOD up to 94 mg/l, FC up to 3,40,000 MPN/100ml).
- **OA 515/2022 (Dharamvir vs State of Haryana), Markanda / Kala Amb.** Registered on a letter
  dated 23.04.2022 alleging untreated industrial wastewater into the Markanda at Naraingarh /
  Kala Amb. Order 01.09.2022 called a joint HPSPCB–Haryana report; the joint committee reported
  23.11.2022 (inspections 21.09.2022 and 21.10.2022): no untreated discharge observed through
  illegal drains; Ruchira Papers complying; CETP-cum-STP Kala Amb and Trilokpur STP then
  under construction. Order 08.11.2024 (with OA 1011/2024, Mr Islam vs Symbiosis Pharmaceuticals
  Pvt Ltd). Order 15.10.2025 called the additional ATR; HPSPCB filed it 19.01.2026 (the source
  of the Kala Amb rows). Case live; next hearing January 2026 per the order.
- **OA 677/2018 (Mubarikpur Camp, Dera Bassi vs Nachiketa Paper Mill).** Heard 22.11.2018; the
  Executing Committee's report was taken on record. Outcome / any penalty not verified — not
  claimed here.
- **Fines — one UNVERIFIED secondary claim, do not quote as established:** a vendor page (Trity
  Environ Solutions, "STP and ETP Plant Manufacturer in Kala Amb") states that in 2025 board
  sampling five Kala Amb units were fined Rs 68.18 lakh, with show-cause notices to eight and
  power cut to four, and that a joint committee identified nine polluting industries. No NGT
  order or HPSPCB document confirming these figures was located in this build; the Jan 2026 ATR
  itself does not mention them. A later builder should check the NGT's 15.10.2025 order and the
  HPSPCB compliance filings before using the figure.

## 9. Sources — full list

1. Haryana State Pollution Control Board — Monthly Progress Report, Ghaggar and Yamuna Action
   Plan, February 2025 (letter No. I/271997/2025 dated 27-05-2025), §IV. NMCG:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/42_Haryana%20-%20MPR%20Feb%202025.pdf
   Copy in `raw/haryana_mpr_feb2025.pdf` + `.txt` (downloaded 29 Nov 2026).
2. HPSPCB — Additional Response-cum-Action Taken Report in NGT OA 515/2022, dated 19.01.2026.
   NGT: https://www.greentribunal.gov.in/sites/default/files/news_updates/ADDITIONAL RESPONSE CUM ATR BY R-7 HPSPCB IN OA NO. 515 of 2022 DHARAMVIR VS STATE OF HARYANA and ANR.pdf
   Copy in `raw/hpspcb_atr_oa515_jan2026.pdf` + `.txt` (20 MB, downloaded 29 Nov 2026).
3. NGT Executing Committee (OA 138/2016 + OA 139/2016) — Interim Report, 28.01.2019, §2.3,
   Tables 1 and 5. https://hppcb.nic.in/NGT/IREC.pdf — direct download failed 29 Nov 2026
   (server returns empty reply to curl, incl. with a browser User-Agent); read via text fetch
   that day. Key passages transcribed in `raw/hpspcb_interim_jan2019_EXCERPTS.txt`.
4. CPCB — Minutes of 2nd meeting of the Executing Committee, 11.09.2018.
   https://cpcb.nic.in/NGTMC/MOM2-ghaggar.pdf — direct download failed 29 Nov 2026 (same
   empty-reply behaviour); read via text fetch that day. Key passages transcribed in
   `raw/executing_committee_mom2_sep2018_EXCERPTS.txt`.
5. NGT order 08.11.2024, OA 515/2022 with OA 1011/2024 (Indian Kanoon):
   https://indiankanoon.org/doc/111755554/ — used only for the docket history in §8.
6. NGT order 20.01.2020, OA 138/2016 (CPCB NGTMC):
   https://cpcb.nic.in/NGTMC/NGT_Order_20.01.2020_ghaggar.pdf — docket history in §8.
7. Punjab MPR Feb 2020 (NMCG) — checked 29 Nov 2026; copy in `raw/punjab_mpr_feb2020.pdf` +
   `.txt`. Contains NO Ghaggar-split industry figure (statewide industry totals only); the
   12-drain Ghaggar table is the drains worker's material.
8. Verification pass: `data/second_wave_verification/ghaggar.md` (§§2–3) — read first, per the brief;
   its headline figures (419 industries / 19.1 MLD; Kala Amb CETP; OA 138/2016) all checked out
   against the primary documents above.

## 10. Overlaps — do-not-add map

- The six Haryana town rows PARTITION the published 419 / 19.1 MLD total. Add them to each other
  (19.101 ≈ 19.1) but never add a Haryana total on top — no such row exists.
- Kala Amb aggregate (no volume) OVERLAPS both the CETP row (60 of the 116) and the Ruchira row
  (1 of the 116). Never add those rows to the aggregate.
- CETP 0.65 MLD and Ruchira ~4 MLD do NOT overlap each other; both discharge to Jattanwala Nallah.
  Their sum (4.65 MLD) is the quantified treated industrial discharge from Kala Amb to the
  Markanda — it is not a Ghaggar main-stem load.
- Parwanoo, Punjab and Haryana rows do not overlap each other (different towns/states, different sources).
- NOTHING in this layer overlaps the Ganga file's industry rows (no Ghaggar rows were found there;
  not re-checked in this build — the coordinator may wish to confirm).

## Cross-layer town note (assembly, 2026-11-29)

Two industries rows name towns with no people.csv row (verifier findings,
expected): **Kala Amb** is a locality, not a Census 2011 town — no row exists
by design. **Kurukshetra** is a name variant: the Census town is Thanesar
(Kurukshetra district HQ town, rowed in people.csv); the MPR's "Kurukshetra"
industrial cluster is the Thanesar/Kurukshetra urban area. No row was added
for it — the Thanesar row covers the town.
