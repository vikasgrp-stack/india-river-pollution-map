# Brahmani — Industries layer — NOTES

Build date: 29 Nov 2026. Builder: subagent (industries worker, short-entry
build). Working directory: `data/brahmani/work/industries/`. The final
`data/brahmani/industries.csv` is a copy of the file built here; this file
documents the working layer.

## 1. Method

Template: the header is byte-identical to `data/kosi/industries.csv`
(same 14 columns, same order, CRLF line endings — verified with `cmp`
on the header line). The Kosi/Mahanadi conventions were followed
throughout:

- Per-unit rows where a source names the unit and its receiving water;
  aggregate rows only where a source publishes an aggregate (the two
  mining aggregates); each aggregate row says what it overlaps and warns
  not to add it.
- Every row carries `source_name` + `source_url` + `as_of`.
- `effluent_mld` is filled ONLY where a source publishes an actual
  discharge volume. A consented cap, a withdrawal, a generation figure,
  a reclamation-plant capacity or a ZLD claim is NOT a discharge and is
  recorded in `effluent_source` labelled by its basis.
- Bases are never blended and no basin total is claimed — no source
  publishes one.
- Coordinates come from the geocoder (plant point for RSP; town/locality
  points elsewhere). Every fallback is flagged in `coord_status`.

## 2. Headline numbers

- **15 rows**: 13 named industrial units + 2 aggregates (MCL Talcher
  Coalfield; Sukinda Valley chromite mines).
- **Rows with an `effluent_mld` figure: 0.** No published actual
  discharge volume exists for any Brahmani-basin industry in any source
  read — the same finding as the verification pass. The load stays
  narrative (station evidence + routing), not quantified per plant.
- **The only consented-cap figure in the file: NALCO, 2.64 MLD**
  (2,640 KLD of treated effluent to Kisinda Jhor, rainy season only) —
  a permit, not a discharge, so `effluent_mld` stays blank.
- **ZLD position:** 4 of the 12 OSPCB Annexure-a units are recorded
  there as having adopted ZLD (JSPL Angul, Tata Steel BSL Meramandali,
  NTPC Talcher Super Thermal, NTPC TTPS); NALCO reports zero discharge
  in the non-monsoon since 15.12.2009; SAIL RSP targets ZLD with a
  Lagoon polishing pond discharging to the Brahmani. The Orissa High
  Court order of 04.04.2023 (W.P.(C) 6976/2014) records the SPCB's
  claim that all major industries in Angul district adopt a functional
  zero-effluent-discharge system and that MCL Talcher has adopted a
  functional zero-waste-water-discharge system — claims, not measured
  discharges, and recorded as such.
- **No basin total** is claimed anywhere. There is nothing to sum:
  every `effluent_mld` cell is blank.

## 3. The spine — OSPCB Annexure-a (12 of the 22)

The backbone source is OSPCB's Annexure-a to the Odisha MPR Mar–Apr
2020 (NGT OA 673/2018, via NMCG): **22 industries identified in
Odisha's polluted river stretches**, with treatment facility, recipient
water body, CEQMS connectivity and remarks. Of the 22, **12 drain to
the Brahmani** and are rowed here; the Mahanadi build rowed 8 as
Mahanadi-system and excluded these 12 as Brahmani-system, so this file
is the direct inheritance of that exclusion — no unit is double-rowed
across the two rivers:

| # in Annexure-a | Unit | Recipient (per Annexure-a / corroboration) | Status in source |
|---|---|---|---|
| 2 | Neelachal Ispat, Kalinganagar | Andhari nallah → Ganda nallah → Brahmani (OSPCB inspection via Sambad/NHRC) | No figure |
| 3 | Tata Steel Kalinganagar | Ganda Nallah → Brahmani | No figure |
| 4 | Jindal Steel & Power, Angul | Kurudibahali nallah (diverted; Nandira system) | Adopted ZLD |
| 5 | Jindal Stainless, Kalinganagar | Ganda Nallah → Brahmani | No figure |
| 6 | Rourkela Steel Plant | Lagoon polishing pond → Brahmani (SAIL page) | ZLD target |
| 7 | Tata Steel BSL Meramandali | Kisinda nallah → Nandira → Brahmani | Adopted ZLD |
| 8 | NSPCL, Rourkela | Brahmani (route not stated) | No figure |
| 9 | OCL India, Rajgangpur | Sankh → Brahmani | No figure |
| 10 | Suidihi Distillery | Brahmani (direct; route not stated) | No figure |
| 11 | NTPC Talcher Super Thermal, Kaniha | Brahmani | Adopted ZLD |
| 14 | NALCO Smelter, Angul | Kisinda Jhor → Nandira → Brahmani | 2.64 MLD cap, rainy season only; zero discharge non-monsoon since 15.12.2009 |
| 15 | NTPC Talcher Thermal (TTPS) | Nandira → Brahmani | Adopted ZLD |

The annexure's own summary: of the 22, 12 had adopted ZLD, 3 had been
directed to adopt ZLD, and 7 discharge to river/sea after meeting
standards. Which of the three categories each Brahmani unit falls in
beyond the four "Adopted ZLD" remarks above was not extracted per unit
in this build — the rows carry only what Annexure-a (as relayed in the
Mahanadi build's notes) states for that unit, plus the corroborating
sources cited on each row.

## 4. The CPCB 108-page report — located only via secondary reporting

- **What was found:** Sambad English, "CPCB blames industries for
  pollution of Brahmani river in Odisha" (Cuttack, Oct 29) — CPCB, in
  its report to the Orissa High Court in response to a PIL, blamed
  industries discharging through four rivulets — **Bangaru Nullah,
  Nandira Nullah, Damasala Nullah and Ganda Nullah** — plus effluents
  from **11 NACs/urban localities** along the river. Bangaru carries
  Talcher coal-mine and industry pollutants; Damasala carries Sukinda
  chromite-mine effluents. CPCB furnished the 108-page report on
  October 17.
- **Year established as 2014:** the case is W.P.(C) No. 6976 of 2014
  (Orissa High Court order 04.04.2023, retrieved in this build), and
  the suo motu notice / CPCB direction sequence runs April–October
  2014. The Sambad page as fetched carries no year, so `as_of` 2014-10
  on the two rows sourced to it is flagged here as inferred from the
  case sequence, not printed on the page.
- **Full report NOT located:** three targeted searches (Sambad summary;
  CPCB + High Court + rivulet names; cpcb.nic.in + PIL + 108 pages)
  returned only the Sambad summary and the later High Court orders.
  The full 108-page report is therefore treated as **secondary
  reporting, not a primary source for any number** — and it carries no
  per-unit discharge figure in any case. A later builder who obtains
  the report (e.g. via the Orissa High Court record in W.P.(C)
  6976/2014, or a CPCB RTI) should check it for a per-industry annexure.
- **Corroborating later record:** Orissa High Court order 04.04.2023
  in the same case records the SPCB affidavit of 3 Apr 2023: water
  quality monitored at 41 stations (vs 26 in 2014); conformity to
  Class-C rose from 3.8% (2014) to 90.2% (2022); all major Angul
  industries adopt functional zero-effluent-discharge; MCL Talcher
  adopted functional zero-waste-water discharge; chromite mines
  upgraded ETPs for hexavalent chromium with online monitoring of
  discharge into the Damsala nallah (Jan–Dec 2022 results enclosed).
  URL: https://orissahighcourt.nic.in/uploads/pil_orders/WPC_6976_2014_2023_04_04.pdf

## 5. The four rivulets — boundary with the drains worker

The four conduits are **drains-side**; the named units are
**industries-side**. No entity is rowed in both files:

| Rivulet | Drains-side (conduit) | Industries-side (units discharging through it) |
|---|---|---|
| Bangaru Nullah | Talcher coal mines + other Talcher industries (CPCB via Sambad) | MCL Talcher Coalfield aggregate; TTPS/NALCO effluents reach the Brahmani via the Nandira, not the Bangaru |
| Nandira Nullah / Nandira River | Talcher industrial belt | NALCO (via Kisinda Jhor), TTPS, Tata Steel BSL (via Kisinda nallah), JSPL (via diverted Kurudibahali → Nandira system) |
| Damasala Nullah | Sukinda chromite mines | Sukinda Valley chromite mines aggregate |
| Ganda Nullah | Kalinganagar industrial cluster | NINL (via Andhari nallah), Tata Steel Kalinganagar, Jindal Stainless, VISA Steel (via Alliah nallah) |

Note the spelling variation: CPCB via Sambad writes "Damasala Nullah";
the 2023 High Court order writes "Damsala nallah". Same rivulet; both
spellings are kept as found. Likewise "Bangaru" (CPCB) vs "Banguru"
(MPR station list) — treated as the same nallah, flagged, not
reconciled by fiat.

## 6. The two clusters

### Rourkela (Sankh / Guradih / Brahmani)
SAIL RSP is the anchor: two-stage treatment, Lagoon polishing pond
discharging to the Brahmani, ZLD target (SAIL facilities page,
https://sail.co.in/en/plants/rourkela-steel-plant/facilities, checked
29 Nov 2026). NSPCL (captive power), OCL India (Sankh) and Suidihi
Distillery complete the Annexure-a Rourkela set. The Guradih nallah —
the basin's sharpest current station (FC 160,000, 64×, June 2026) —
is a Rourkela tributary, but no source read attributes its load to a
named RSP outfall, so no such attribution is made here; the Guradih
figure belongs to the WQ layer, never to an industry row.

### Talcher / Angul coal-and-metals belt (Nandira / Kisinda / Bangaru)
NALCO smelter + CPP, TTPS, NTPC Super Thermal (Kaniha), JSPL Angul,
Tata Steel BSL Meramandali, and the MCL Talcher Coalfield aggregate.
Routing is corroborated by older literature: MCL/NTPC draw ~25 crore
litres/day (~250 MLD) from the Brahmani and release waste water via
the Nandira at Talcher (Panda, Sept 2005, via Yumpu); NALCO, FCI and
TTPS effluents reach the Brahmani via the Nandira (Bhitarkanika
water-quality study, via Academia.edu). Both are quoted as **routing
facts with their sources, never as discharge volumes** — the 250 MLD
is a WITHDRAWAL figure and is labelled as such on the MCL row.

### Kalinganagar (Ganda / Kharasrota)
NINL, Tata Steel Kalinganagar, Jindal Stainless (all Annexure-a) plus
VISA Steel (OSPCB inspection via Sambad/NHRC — not in Annexure-a).
The OSPCB inspection found NINL and VISA Steel discharging wastewater
into the Brahmani via Andhari/Alliah nallahs to Ganda nallah, with
TSS and cyanide at the Satabansia/Ganda confluence above standards.
A second NHRC piece (Sambad, Mar 2016) names BRPL, NINL, Jindal
Stainless and MESCO (Mideast Integrated Steels) releasing effluents
into Kharashrota and the Brahmani through Gandanala, with cyanide and
phenolics around ten times the 0.005 mg/l acceptable level in Dec 2015
samples — see §8 for why BRPL and MESCO are not separately rowed.

## 7. The numbers that exist — and why none of them is a discharge

| Figure | Basis | Where recorded |
|---|---|---|
| NALCO 2.64 MLD (2,640 KLD) to Kisinda Jhor, rainy season only | CONSENTED CAP | NALCO row `effluent_source` + notes |
| MCL/NTPC ~250 MLD withdrawal from the Brahmani (Panda 2005) | WITHDRAWAL, not a discharge | MCL row `effluent_source` + notes |
| JSPL coal-gasification water reclamation 8,400 m3/day | PLANT CAPACITY, achieves ZLD | JSPL row `effluent_source` |
| 11 NACs/urban localities discharging effluents (CPCB via Sambad) | MUNICIPAL count, not industrial | NOTES §4 only — STPs/drains layers, not rowed here |
| Odisha statewide: 807.921 MLD industrial effluent generated (MPR Sep 2022) | STATEWIDE generation, not a Brahmani figure | NOTES only — NOT a row |
| SAIL RSP township STP 30 MLD (~₹96 cr, inaugurated 27 Aug 2025) | MUNICIPAL/STP, not industry | NOTES only — STPs layer (see §8) |

None of these is an `effluent_mld`. There is no named water number
attached to any Brahmani-basin unit's actual discharge at all.

## 8. Exclusions — deliberately NOT rowed

1. **SAIL Rourkela Steel Plant township STP (30 MLD)** — a municipal
   township plant (MBBR, Sector-14, ~₹96 crore, inaugurated 27 Aug
   2025), not an industrial discharger. Belongs to the STPs worker;
   whether its treated effluent reaches the Brahmani is unverified.
   Not rowed here.
2. **Fertilizer Corporation of India (FCI), Talcher** — named in the
   Bhitarkanika study alongside NALCO and TTPS as reaching the
   Brahmani via the Nandira, but the Talcher fertiliser plant is
   long-closed (urea plant shut 1999; the site is now a coal-
   gasification project). A closed plant is not a current discharger;
   the routing citation is preserved in the TTPS/NALCO row notes.
3. **Brahmani River Pellets Ltd (BRPL), Kalinganagar** — named in the
   NHRC piece (Sambad, Mar 2016) among industries releasing effluents
   through Gandanala, but with no distinct route, no volume and no
   Annexure-a entry. Not separately rowed; the Kalinganagar Ganda
   route is already carried by the four rowed Kalinganagar units.
4. **MESCO Steel (Mideast Integrated Steels), Kalinganagar** — same
   NHRC piece, same reason as BRPL: named in a group allegation with
   no distinct route or volume. Not separately rowed.
5. **Jindal India Thermal Power, Angul** — the Mahanadi build notes an
   OSPCB closure order for discharge to Kaudia Nallah (→ Tikira, a
   Brahmani tributary), stayed by the Orissa High Court (Apr 2025
   interim order). Not rowed here: the closure-order claim was not
   independently verified in this session, and the plant's discharge
   route/volume is not established in the sources read. A later
   builder with the OSPCB order or the HC interim order should check
   it.
6. **NALCO Utkal D (& E) Coal Mine, Chhendipada** — Form V FY 2023-24
   shows no process water and no discharge volume; drainage to the
   Brahmani is likely but unconfirmed, and the mine only opened in
   2022. Not rowed (per the Mahanadi build's identical reasoning).
7. **The 11 NACs / urban localities** named in the CPCB report —
   municipal sewage sources, not industries. For the STPs/drains
   workers; not rowed here.
8. **Odisha statewide industrial totals** (7,358 industries; 1,289
   water-polluting; 807.921 MLD generated, MPR Sep 2022) — statewide,
   not basin. Not rowed.
9. **JK Paper Jaykaypur (#12) and Grasim Ganjam (#13)** from
   Annexure-a — on the Nagavali and Rushikulya respectively, not the
   Brahmani. Out of scope (same call as the Mahanadi build).

## 9. Retrieval caveats (what was NOT read in full)

1. **The full CPCB 108-page report** to the Orissa High Court
   (W.P.(C) 6976/2014) — not located despite three targeted searches
   (see §4). Everything attributed to it here comes via the Sambad
   English summary. If obtained, check it for a per-industry annexure
   and for any discharge figures the summary omits.
2. **OSPCB Annexure-a itself** — read via the Mahanadi build's
   extraction, not re-downloaded in this session. The Annexure-a
   numbers, # entries and ZLD remarks used here are as relayed in
   `data/mahanadi/work/industries/industries_NOTES.md` and
   `industries.csv`; a later builder should re-pull the MPR PDF
   (https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/41_Odisha MPR Mar-Apr 2020.pdf)
   and confirm the per-unit remarks, especially which three units were
   "directed to adopt ZLD" vs "adopted ZLD".
3. **Panda (Sept 2005) and the Bhitarkanika water-quality study** —
   routing facts only, via the verification file's citations (Yumpu /
   Academia.edu); neither was re-read in full. No volume is taken
   from either.
4. **VISA Steel / NHRC article year** — the Sambad NHRC piece ("Dec
   31") carries no year on the fetched page; 2015 is inferred from
   the case sequence (OSPCB inspection Dec 2015; the companion NHRC
   piece of Mar 2016 cites OSPCB letters of Aug 2014 and Nov 2015).
   Flagged on the row and here.
5. **Suidihi Distillery location** — no separate geocoder hit; the
   Rourkela town point is used and flagged. The distillery's exact
   locality and discharge route are unverified.
6. **Kusumi routing** — the Mahanadi exclusion note flags that the MPR
   places Kusumi "Along Tangi" and its Brahmani routing needs re-check.
   Kusumi is a drains/WQ matter, not an industry, and is not rowed
   here; the caveat is repeated so the coordinator does not inherit it
   silently.

## 10. Coordinates

Geocoded 29 Nov 2026 with the map geocoder (no plant-gate coordinates
are published for any row except via the RSP full-address hit):

| Point used | Coordinates |
|---|---|
| Rourkela Steel Plant (plant point) | 22.22661, 84.84141 |
| Rourkela town (NSPCL, Suidihi) | 22.22972, 84.86077 |
| Rajgangpur town (OCL India) | 22.21178, 84.59274 |
| Kalinganagar town (NINL, Tata Steel, Jindal Stainless, VISA) | 20.98577, 86.00849 |
| Chhendipada town (JSPL) | 21.1107, 84.71008 |
| Meramandali / Bhushan Steel City (Tata Steel BSL) | 20.80481, 85.3033 |
| Angul town (NALCO) | 20.83925, 85.10047 |
| Kaniha town (NTPC Super Thermal) | 21.08322, 85.07637 |
| Talcher town (TTPS, MCL aggregate) | 20.94783, 85.22533 |
| Sukinda town (chromite aggregate) | 20.96643, 85.91371 |

All points lie within the Brahmani corridor bounds (lat 20.8–22.3,
lon 84.5–86.1). "Suidihi" had no geocoder hit — Rourkela town point
used and flagged. "Bhurkamunda"-style traps do not arise here; the
only locality-point compromise is Meramandali, where the hit is the
India Post point in Bhushan Steel City (flagged on the row).

## 11. Sources (full list)

- OSPCB via NMCG — Odisha MPR Mar–Apr 2020 (NGT OA 673/2018),
  Annexure-a (22 industries; #2–#11, #14, #15 Brahmani):
  https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/41_Odisha MPR Mar-Apr 2020.pdf
  (read via the Mahanadi build's extraction — see §9.2)
- Sambad English — "CPCB blames industries for pollution of Brahmani
  river in Odisha" (Cuttack, Oct 29; report furnished 17 Oct 2014):
  https://sambadenglish.com/cpcb-blames-industries-pollution-brahmani-river-odisha/
- Sambad English — "Concerned over Brahmani pollution, NHRC seeks ATR
  within 8 weeks" (OSPCB inspection: NINL + VISA Steel via Andhari /
  Alliah nallahs to Ganda nallah; TSS + cyanide above standards):
  https://sambadenglish.com/concerned-brahmani-pollution-nhrc-seeks-atr-within-8-weeks/
- Sambad English — "NHRC seeks ATR from Odisha govt on river water
  pollution" (BRPL / NINL / Jindal Stainless / MESCO via Gandanala;
  cyanide + phenolics ~10× the 0.005 mg/l level, Dec 2015 samples):
  https://sambadenglish.com/nhrc-seeks-atr-odisha-govt-river-water-pollution/
- Orissa High Court — W.P.(C) No. 6976 of 2014, order 04.04.2023
  (SPCB affidavit 3 Apr 2023: 41 stations, 90.2% Class-C conformity
  2022, Angul ZLD claim, MCL Talcher zero-waste-water claim, chromite
  ETP upgrades + Damsala online monitoring):
  https://orissahighcourt.nic.in/uploads/pil_orders/WPC_6976_2014_2023_04_04.pdf
- SAIL — Rourkela Steel Plant facilities page (ZLD target, Lagoon
  polishing pond discharging to the Brahmani; MBR/RO BOD plant):
  https://sail.co.in/en/plants/rourkela-steel-plant/facilities
  (checked 29 Nov 2026)
- NALCO — Half-yearly EC compliance, Smelter Plant, Oct 2023–Mar 2024
  (zero discharge non-monsoon since 15.12.2009):
  https://nalcoindia.com/wp-content/uploads/2025/01/HY-EC-Compliance_Smelter_Oct-2023-to-Mar-2024.pdf
  (via the Mahanadi build's sources)
- NGT OA 141/2017 (EZ) — JSPL Angul / Kurudibahali Nalla diversion
  (3.7 km; Rs 2 crore cost):
  https://www.wwfindia.org/?23476/Alekha-Chandra-Tripathy-Versus--State-of-Odisha
  (via the Mahanadi build's sources)
- Panda (Sept 2005), via Yumpu — MCL/NTPC ~25 crore litres/day
  withdrawal from the Brahmani, waste water via the Nandira at Talcher
  (routing fact only; via the verification file)
- Bhitarkanika water-quality study, via Academia.edu — NALCO, FCI and
  TTPS effluents reach the Brahmani via the Nandira (routing fact only;
  via the verification file)
- Odisha MPR Sep 2022 (state totals, context only):
  https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/5_Odisha - MPR September 2022.pdf
- Verification briefing: `data/second_wave_verification/brahmani.md`
  (28 Nov 2026) — Priority V, BOD 5.7 → 4.8; no per-unit discharge
  figures found; four rivulets; SAIL 30 MLD township STP; Mahanadi
  exclusion inheritance.
- Mahanadi build (read-only reference):
  `data/mahanadi/work/industries/industries.csv` +
  `industries_NOTES.md` — Annexure-a extraction, NALCO cap, JSPL
  diversion, MCL exclusion, statewide totals.

## 12. Files in this directory

- `industries.csv` — 15 rows, generated by `build_industries.py`
  (header byte-identical to Kosi's).
- `build_industries.py` — reproducible build script (rows embedded;
  run `python3 build_industries.py`).
- `industries_NOTES.md` — this file.
- `raw/` — empty; no raw downloads were made in this build (sources
  were read via the Mahanadi build's extraction, the verification file
  and live web fetches; no PDFs were downloaded).

## 13. Verification

- Header `cmp` against `data/kosi/industries.csv`: byte-identical.
- `python3 build_industries.py`: 15 rows written, 0 with
  `effluent_mld`.
- CSV re-parsed with Python `csv` module: 15 data rows; exactly 0
  non-blank `effluent_mld`; every row has `source_name` +
  `source_url` + `as_of` + `notes` + `coord_status`; latitudes
  20.80–22.23 and longitudes 84.59–86.01 (Brahmani corridor).
- No basin total is summed or claimed anywhere in this file or in
  `industries.csv`.
- No file outside `data/brahmani/work/industries/` was touched.
