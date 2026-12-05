# Betwa — Industries layer — NOTES

Build date: 28 Nov 2026. Builder: subagent (industries + river geometry layer), for the all-India river pollution map.
Working directory: `data/betwa/work/industries/`. The final `data/betwa/industries.csv` is a copy of the file built here; this file documents the working layer.

## 1. Method

Template: the header is byte-identical to `data/tapi/industries.csv` (same 14 columns, same order, same CRLF line endings — verified with `cmp`). The Tapi/Mahanadi conventions were followed throughout:

- Aggregate rows only where a source publishes an aggregate figure; the aggregate row says what it overlaps and warns not to add it.
- Every row carries `source_name` + `source_url` + `as_of`.
- `effluent_mld` is filled ONLY where a source publishes an actual discharge volume. A consented cap, a generation figure, a capacity, a withdrawal or a load is NOT a discharge and is recorded in `effluent_source` labelled by its basis.
- Bases are never blended and no basin total is claimed — no source publishes one.
- Coordinates come from Nominatim town points (Mandideep, Vidisha); no plant-gate coordinates are published for any named unit (all 9 Nominatim plant queries returned no hit — see `raw_geocode.json`). Every fallback is flagged in `coord_status`.
- Conflicts are flagged in the rows and expanded below.

River course used: Jhirri (Sehore district, MP) → Mandideep → Bhojpur → Vidisha → Orchha → Lalitpur → Hamirpur (Yamuna confluence, UP). MP → UP.

## 2. Headline numbers

- **27 rows**: 24 named units from the MPPCB Betwa Action Plan body (6 Patel Nagar catchment, 8 Rahul Nagar catchment, 9 River Kaliasot catchment, 1 Pilia Nallah Vidisha) + 2 named units from the CPCB Mandideep heavy-metals study (P&G, Godrej Foods — not in the plan's drain lists) + 1 aggregate row (whole Mandideep Industrial Area).
- **Rows with an `effluent_mld` figure: 0.** No published actual discharge volume exists for any Betwa industry in any source read. The action plan asserts zero-discharge (ETP + reuse for horticulture) for every unit it names — that is a claim, recorded as such in `effluent_source`; it is not a measured 0 and is not put in `effluent_mld`.
- **No basin total** is claimed anywhere. There is nothing to sum: every `effluent_mld` cell is blank.

## 3. The central finding — a zero-discharge catchment on paper

The MPPCB Betwa Action Plan (2019) names 24 water-polluting units across five drain catchments and states, for **every one of them**, that it has commissioned ETP/STP, that treated wastewater is re-utilised for horticulture and other auxiliary utilities, and that **zero-discharge is maintained**. The plan also records (§VI h/i) that **there is no CETP in the polluted stretch** — a CETP site was only to be identified (06 months). So on the plan's own account the Mandideep industrial area contributes no industrial effluent to the Betwa at all, and the river's pollution in the Mandideep–Vidisha stretch is domestic sewage + Bhopal runoff (see §7), not industrial discharge.

That claim is the finding, and it is also the file's main caveat: it rests entirely on the regulator's 2019 assertion. No ETP capacity, effluent generation, consent or discharge figure is published for any single unit in the plan, so the claim cannot be checked against a number from the same source. Two later/older sources sit in tension with it (§5).

**The "17 industries" in the brief.** The brief said the plan "names 17 industries (Mandideep industrial area)". What the plan actually has is Annexure 2, titled **"List of 17 type of Industries"** — 17 *types*, not 17 units — and its contents are **not retrievable**: the annexure pages are image-only in both copies read (the MPPCB PDF itself could not be downloaded from this VM, and the Scribd/Docslib copies extract no text for the annexure pages). The 24 named units in this file come from the plan *body* (§III, drain by drain), which is fully text-extracted and is the verifiable source. The annexure's 17 types are recorded here as an unretrieved gap (§9.1), not reconstructed.

**The 6-vs-7 discrepancy.** The plan (§III drain 1) says "There are 07 water polluting industries namely, SMV Beverages, Insulator and Electricals, C.J. gelatine, Anant Spinning mill, R.V.R./Nosler rubber and Hershey India" — that is **6 names for a count of 7**. One name is missing from the plan text (or one entry is double-counted). The 6 named units are rowed; the missing 7th is not invented. The other drain counts check out exactly: drain 4 says 08 and names 8, drain 5 says 09 and names 9, drain 6 says 01 and names 1. Drain 2 has the same pattern on a smaller scale — it says 03 but names only 2 (R.V.R./Nosler rubber, Hershey India); no third name invented.

## 4. Drainage chains

- **Patel Nagar Nallah → Betwa** (SMV Beverages, Insulator and Electricals, C.J. Gelatine, Anant Spinning Mill, R.V.R./Nosler Rubber, Hershey India) — plan §III drain 1; confluence near the railway bridge at Mandheri village, Mandideep (23°07′16.24″N, 77°53′15.36″E per the plan; note the plan's longitude as printed, 77°53′, is ~35 km east of Mandideep and looks like a transcription error for 77°33′ — flagged, not "corrected" into the CSV).
- **Mandheri Village / AKVN backwash drain → Betwa** (R.V.R./Nosler Rubber, Hershey India — same two units as drain 1) — plan §III drain 2; confluence behind Hershey India Ltd, New Industrial Area. No new rows: the overlap is noted in both units' rows.
- **Rahul Nagar Nallah → Betwa** (Vista Organics, Sharp Agro, Majistic Rice, Parle Agro, Kanti Beverages, Lupin, Vardhman Spinning, Dawat Foods) — plan §III drain 4; confluence behind the Satlapur Industrial Area.
- **River Kaliasot → Betwa** (Tafe India, Sanwariya Agro Oil, Sanwariya Rice Mill, Makson Health Care, Makson Nutrition, Crompton Greaves Machine Div., Andrich Hydro, HEG Ltd., Bhasker Spinning & Dyeing Mill) — plan §III drain 5; the Kaliasot is a tributary that joins the Betwa before Bhojpur, so these are Betwa-catchment units via a tributary (same logic as Tapi's Jalgaon rows via the Girna).
- **Pilia Nallah → Betwa** (Satya Sai Agro Industries, Vidisha) — plan §III drain 6; the nallah flows ~25 MLD only during the monsoon and is dry the rest of the year.
- **Mandideep industrial area drains → Betwa** (P&G, Godrej Foods, and the aggregate row) — CPCB study (2011–12) states Mandideep effluent "is being discharged in river Betwa" but names no drain; no drain is invented.

## 5. The zero-discharge claim vs the older and newer record

- **CPCB heavy-metals study (2011–12)** — the Mandideep Industrial Area "having industries like Electro graphite, fabrication (steel & wooden), paints, pesticides formulation, bulk drug & pharmaceuticals, steel & aluminium rolling units, epoxy casting, electrical insulators, battery, food processors, plastics, transformers, detergents, soft drinks, gelatin, thermal power plant, recycled paper, spinning, weaving/dyeing was chosen as the effluent generated during process & utility is being discharged in river Betwa". That is a direct statement of discharge to the river, seven years before the plan's zero-discharge claim. The two cannot both describe the same regime; the likeliest reading is that ETP installation / reuse improved between 2012 and 2019, but neither source publishes a volume, so the change cannot be quantified. The 2011–12 statement is NOT used as a current discharge.
- **Bioassay study (Kumawat et al., Biomed. J. Sci. Tech. Res., Oct 2019)** — "Bioassay study on treated effluent of basic drug industries of Mandideep industrial area": treated effluent was sampled from Lupin Ltd ETP I and ETP II and from Vista Organics, and tested on guppy fish; treated effluent from both industries was found free from acute lethal toxicity, while some raw/mixed effluents were acutely toxic. This proves ETPs exist and produce treated effluent at Lupin and Vista Organics — consistent with the plan — but it states no volume and no discharge route to the river, so it adds no figure. It is cited in the two rows' notes.
- **The Water Digest, Jul 2026** — a 30-year Betwa clean-up blueprint (DPR to 2053) reports Mandideep's domestic sewage, industrial wastewater and open-drain water are "directly reaching the river" and "there is no Common Effluent Treatment Plant (CETP) here yet". That is a press report of a presentation, not a measured discharge; it is cited in the aggregate row's notes as the latest statement that the no-CETP position persists.

## 6. HEG Ltd — the one unit with a published water number (a withdrawal)

HEG Ltd, Mandideep (graphite electrodes, world's largest single-site UHP plant, 100,000 TPA) is the only named unit with any published water volume: the plan (§VII photo 5) records its stop-dam on the Betwa at Bhojpur and its agreement with the MP Water Resources Department to **lift 2,500 KLD (2.5 MLD) from the river for captive power production** — a **withdrawal**, recorded as such, never as a discharge. The plan adds that during the non-monsoon "effectively no water from Kaliasot finds its way beyond Bhojpur as the same is being lifted by the industry" — i.e. HEG's abstraction, not its effluent, is what the plan documents as the river impact at Bhojpur. Corporate update (Nov 2026): under a demerger effective 1 Sep 2026 the graphite-electrode business listed on BSE/NSE on 27 Nov 2026 as HEG Limited (the old HEG Ltd was renamed HEG Advanced Materials Ltd), with a Rs 650 crore brownfield expansion to 115,000 TPA targeted for Q1 CY2028. No effluent, ETP-capacity or consent figure was found for HEG in any source read.

## 7. The Bhopal pathway — the upper catchment, not a row

Bhopal's wastewater reaches the Betwa without any named Bhopal industry discharging to it, and the plan documents the two routes:

- **North-eastern Bhopal → Patra Nala → River Halali → Halali Dam → Betwa downstream of Vidisha** (overflow of Halali Dam joins the Betwa d/s of Vidisha). This is the route for the north-eastern part of Bhopal city.
- **Central and southern Bhopal → River Kaliasot → Betwa before Bhojpur.** The Kaliasot carries domestic waste from the Kolar Road residential area and other Bhopal/Mandideep bank settlements, plus the 9 Kaliasot-catchment industries (§4).

No Bhopal industrial unit is rowed: none is named in any source read as discharging to the Betwa, and Bhopal's load in the plan is domestic. One adjacent item is deliberately NOT rowed: the Govindpura Industrial Area CETP, Bhopal (26 industries, ~0.2 MLD industrial discharge, running — MP MPR Feb 2024 §IV) — its outfall recipient is not stated in the MPR, so whether its 0.2 MLD reaches the Betwa catchment (via the Kaliasot/Patra systems) or another basin is unverified. It is recorded here only, not as a row.

## 8. What the MPRs do and do not contain

- **MP MPR Feb 2024** (§IV, Details of Industrial Pollution): statewide only — 22,222 industries in MP, 1,847 water-polluting, ~531.8 MLD effluent generated statewide (approx.), 1,847 ETPs totalling ~759.8 MLD, 3 existing CETPs (Govindpura Bhopal 0.2 MLD, Sanwer Road Indore 4.0 MLD, Burhanpur 4.5 MLD) + 2 proposed. No Betwa figure, no Mandideep figure. The statewide 531.8 MLD must NOT be used as a Betwa load.
- **MP MPR Jul 2026**: Betwa appears only as water-quality rows (Nayapura d/s Industrial Area-1, Bhojpur road bridge, Charanteerth ghat Vidisha, d/s after Bais river mixing) — no industrial effluent table.
- **UP MPR Sep 2024**: Betwa appears twice, both times only for E-flow decisions (Ghagra/Rapti/Ramganga/Saryu/Betwa E-flows "has been decided"). No industrial table.
- **CPCB polluted-stretches reports**: the Betwa Mandideep–Vidisha stretch is CPCB Priority II (BOD 20.4 mg/l at Charnteerth Ghat, Vidisha, 2022–23, per the backlog brief); no per-industry effluent table was found in the CPCB material read.

## 9. What is genuinely unpublished (gaps)

1. **Zero published actual discharge volumes for every unit.** Not one of the 26 named units has a published effluent discharge, generation, ETP-capacity or consent volume in any source read.
2. **Annexure 2 ("List of 17 type of Industries") contents unretrieved** — image-only pages in both copies read; the MPPCB PDF itself was unreachable via curl from this VM (HTTP 000, 28 Nov 2026). If a later builder obtains the PDF, the 17 types should be compared against the 24 units rowed here.
3. **No per-unit effluent table for the UP stretch** (Orchha–Lalitpur–Hamirpur) in any MPR or action plan read. The UP MPR has no industrial table for the Betwa at all.
4. **No CETP, no aggregate Mandideep effluent figure** — the plan's own action items (§VI h–j) are to inventory industries, estimate effluent generation and identify a CETP site; i.e. the plan itself concedes the numbers did not exist when it was written.
5. **Coordinates**: no plant-gate coordinates are published for any named unit; all 27 rows sit on the Mandideep or Vidisha town point. HEG, Lupin, Hershey, TAFE, Parle Agro, P&G and Satya Sai Agro all returned no Nominatim hit.
6. **Plan confluence coordinates**: the plan prints confluence lat/longs in DMS for all 7 drains, but at least one is suspect — Patel Nagar's longitude is printed as 77°53′15.36″E, ~35 km east of Mandideep (the town is at 77.51°E; the other Mandideep drains print 77°52′–77°55′, also east of the town, suggesting a systematic transcription/OCR shift in the plan). None of these coordinates is used in this file; they belong to the drains worker's drains.csv if that worker chooses to use them, with the caveat recorded here.
7. **Drain 2 count**: the plan says 03 industries in the Mandheri/AKVN catchment but names only 2 (R.V.R./Nosler rubber, Hershey India) — same 6-vs-7 pattern as drain 1, smaller. No third name invented.

## 10. Coordinates

Geocoded with Nominatim, 28 Nov 2026; full responses in `raw_geocode.json` (kept in this directory). Town points used: Mandideep administrative point (23.0950890N, 77.5114411E) and Vidisha city point (23.5208128N, 77.8063184E — the "administrative" hit at 23.8463N was rejected as it does not match the town's known location). No Nominatim hits: HEG Ltd, Lupin, Hershey India, TAFE, Parle Agro, P&G (Mandideep), Satya Sai Agro (Vidisha) — those rows use the town point and say so in `coord_status`. All coordinates were checked to lie within the Betwa basin bounds (lat 22.5–26.5, lon 77–80.5) by the build script.

## 11. Sources (full list)

- MPPCB — Action Plan for Rejuvenation of River Betwa (Mandideep to Vidisha) (NGT OA 673/2018) — canonical: http://www.mppcb.mp.gov.in/proc/poll-st-A-%20PLAN%2019/Action_Plan-Rejuvenation_of_River_Betwa.pdf (not retrievable via curl in this session, HTTP 000); read copy: https://www.scribd.com/document/560734654/Action-Plan-for-Rejuvenation-of-River-Betwa (70 pp., full text read 28 Nov 2026); also listed at https://docslib.org/download/2570245/action-plan-for-rejuvenation-of-river-betwa (first 6 pages text-extracted; annexure pages image-only)
- CPCB — Presence of Heavy Metals in Vegetation and Their Effects: Mandideep Industrial Area (2011–12) — https://cpcb.gov.in/openpdffile.php?id=UmVwb3J0RmlsZXMvMzAyXzE0NzEzNDUwMjJfcHJlc2VuY2Ugb2YgSGVhdnkgTWV0YWwgaW4gVmVnZXRhdGlvbiBhdCBNYW5kaWRlZXAucGRm
- Government of Madhya Pradesh / MPPCB — Monthly Progress Report, Feb 2024 (NGT OA 673/2018) — in `../stps/raw/mp_mpr_feb2024.pdf` + `.txt` (drains worker's copy; §IV industrial pollution, statewide)
- Government of Madhya Pradesh / MPPCB — Monthly Progress Report, Jul 2026 — in `../stps/raw/mp_mpr_jul2026.pdf` + `.txt` (towns worker's copy; Betwa WQ rows only)
- Government of Uttar Pradesh — Monthly Progress Report, Sep 2024 — in `../stps/raw/up_mpr_sep2024.pdf` + `.txt` (towns worker's copy; Betwa E-flow mentions only)
- Kumawat et al. (2019) — "Bioassay study on treated effluent of basic drug industries of Mandideep industrial area of Madhya Pradesh, India", Biomed. J. Sci. Tech. Res. — https://explore.openaire.eu/search/publication?pid=10.15406%2Fbij.2019.03.00146 (Lupin ETP I & II, Vista Organics treated effluent)
- Magarde et al. (2009) — "Environmental impact assessment of industrial effluents on water quality of Betwa river discharged from Mandideep industrial area in Madhya Pradesh", Curr. World Environ. 4(2), 327–334 — https://pdfs.semanticscholar.org/08ee/eec6ce70b970da101569da3b940e3dde5537.pdf (context: industrial effluents + domestic sewage, BOD/COD elevation; no per-unit volumes)
- The Water Digest (Jul 2026) — "30-year Blueprint Aims to Keep Betwa Clean Till 2053" — https://thewaterdigest.com/30-year-blueprint-aims-to-keep-betwa-clean-till-2053-plan-targets-pollution-free-river-wastewater-from-every-drain-to-be-treated/ (Mandideep has no CETP yet; Vidisha's three major drains untreated)
- HEG demerger / expansion (Nov 2026): StockWatch / Urban Acres / Indian Chemical News reports of the 27 Nov 2026 listing and Rs 650 crore expansion to 115,000 TPA by Q1 CY2028 — https://www.stockwatch.live/in/reports/heg-lists-the-demerged-graphite-electrode-business-a-100000-tpa-pure-play-with-a-650-cr-expansion-underway-c009efc4-e73c-4596-b1c4-09f95b13930e ; https://urbanacres.in/heg-plans-rs-650-crore-graphite-electrode-expansion-in-mandideep-ua4ed7b2f02b3b2f87/
- Wikipedia — Betwa River (length 590 km; 232 km MP / 358 km UP) — https://en.wikipedia.org/wiki/Betwa_River

## 12. Files in this directory

- `industries.csv` — 27 rows, generated by `build_industries.py` (header byte-identical to Tapi's).
- `industries.geojson` — same 27 rows as points.
- `build_industries.py` — reproducible build script (rows embedded; runs `python3 build_industries.py`).
- `build_drain_courses.py` — writes the headers-only `drain_courses.csv` + empty `drain_courses.geojson` (0 rows; see below).
- `drain_courses.csv` / `drain_courses.geojson` — headers only / empty FeatureCollection, byte-identical to Tapi's equivalents.
- `geocode.py` — Nominatim geocoding script.
- `raw_geocode.json` — full Nominatim responses.
- `industries_NOTES.md` — this file.
- `raw/` — empty: the MPPCB Betwa PDF could not be downloaded via curl in this session (HTTP 000), and no other raw PDF was fetched by this worker. The MP/UP MPR copies used live in `../stps/raw/` and `../drains/raw/` (other workers' directories, not copied here).

## 13. Drain courses — why 0 rows

`drain_courses.csv` has headers only and `drain_courses.geojson` is an empty FeatureCollection, both byte-identical to Tapi's. No published course geometry exists for any Betwa drain in the sources read: the action plan publishes drain lengths and confluence coordinates but no shapefile, KML or OSM way. An OSM-way check was attempted on 28 Nov 2026 and could not be run — Overpass API main endpoint returned HTTP 502 (at capacity) and then empty responses, and overpass.kumi.systems timed out (>45 s, empty). If a later run finds a named drain as an OSM way, add a row with `course_status` and `course_length_km`; `build_drain_courses.py` already supports rows. The plan's 7 drains and their traceable lengths (Patel Nagar 2.81 km, Mandheri/AKVN 3.24 km, Nayapura 0.9 km, Rahul Nagar 5.54 km, Kaliasot ~27 km, Pilia 5.11 km, Vidisha sewage nallah 1.68 km) belong to the drains worker's `drains.csv`, not to course geometry.

## 14. Verification

- Header `cmp` against `data/tapi/industries.csv`: byte-identical.
- `python3 build_industries.py`: 27 rows written, 0 with `effluent_mld`.
- CSV re-parsed with Python `csv` module: 27 data rows; exactly 0 non-blank `effluent_mld`; every row has `source_name` + `source_url` + `as_of` + `notes` + `coord_status`; all latitudes 22.5–26.5 and longitudes 77–80.5.
- `drain_courses.csv` and `drain_courses.geojson` `cmp` against Tapi's equivalents: byte-identical.
- No basin total is summed or claimed anywhere in this file, in `industries.csv`, or in `industries.geojson`.
