# Kosi — Industries layer — NOTES

Build date: 28 Nov 2026. Builder: subagent (river + population +
industries worker), for the all-India river pollution map.
Working directory: `data/kosi/work/industries/`. The final
`data/kosi/industries.csv` is a copy of the file built here; this
file documents the working layer.

## 1. Method

Template: the header is byte-identical to `data/gandak/industries.csv`
(same 14 columns, same order, CRLF line endings — verified with
`cmp` on the header line). The Son/Tapi/Mahanadi/Betwa/Gandak
conventions were followed throughout:

- Aggregate rows only where a source publishes an aggregate figure;
  each aggregate row says what it overlaps and warns not to add it.
- Every row carries `source_name` + `source_url` + `as_of`.
- `effluent_mld` is filled ONLY where a source publishes an actual
  discharge volume. A consented cap, a generation figure, a capacity,
  a withdrawal, a stock or a load is NOT a discharge and is recorded
  in `effluent_source` labelled by its basis.
- Bases are never blended and no basin total is claimed — no source
  publishes one.
- Coordinates come from a Nominatim town point (Supaul). Every
  fallback is flagged in `coord_status`.
- Conflicts are flagged in the rows and expanded below.

River course used: India–Nepal border at Bhimnagar (just below the
Koshi Barrage) → Supaul → Saharsa belt → Khagaria → Ganga
confluence near Kursela, Katihar. Bihar only; no UP stretch (unlike
the Gandak, which has a ~25 km UP border reach).

## 2. Headline numbers

- **1 row**: 1 aggregate row (Kosi sand mining ghats).
- **Rows with an `effluent_mld` figure: 0.** No published actual
  discharge volume exists for any Kosi-basin industry in any source
  read. The sand-mining row is blank *by nature* (extraction, not
  effluent), not by missing data.
- **No named industrial unit** on the Kosi main stem was found in
  any source read. The Kosi belt's economy is agricultural
  (paddy, wheat, maize, jute, makhana) plus small agro-processing
  MSMEs; its heavy industry is a railway locomotive factory 33 km
  from the river and two mostly-closed jute mills 43 km away.
- **No basin total** is claimed anywhere. There is nothing to sum:
  every `effluent_mld` cell is blank.

## 3. The rowed aggregate — Kosi sand mining

Sand mining is the Kosi's only rowed industry, and it produces no
effluent, so the aggregate row carries blank `effluent_mld` by
nature:

- **CPCB reply in NGT OA 1184/2024, dated 02.01.2025** (copy in
  `raw/cpcb_oa1184_2024_reply.pdf` + `.txt`, downloaded 28 Nov
  2026), para 3, verbatim: *"despite a ban during the monsoon
  season, illegal sand mining continues unabated in the Ganga and
  its tributaries, including Gandak, Ghaghra, Mahananda, Parman,
  and Kosi"* (on a NewsClick item of 02.09.2024, "Bihar Rampant
  Illegal Sand Mining Threatens Gangetic River Dolphins in Ganga
  Tributaries"). The Kosi is named explicitly — this is not an
  inference from a statewide figure.
- **Corroboration:** Bihar Mines & Geology Department crackdown
  reported Jan 2025 (IANS via The Rahnuma Daily, "Bihar intensifies
  crackdown on illegal sand and stone mining"): *"Sand mining in
  the Falgu River in Magadh division, the Son River in Shahabad
  and the Ganga River in Patna is rampant. Besides these rivers,
  mining takes place in Gandak, Kosi, Burhi Gandak, Parman, Kamla
  Balan and others as well"* — 4,582 raids statewide in Dec 2024,
  574 vehicles seized, 248 FIRs. The Kosi is again named
  explicitly.
- **Context (same CPCB reply, para 6):** BSPCB monitored 45
  locations in 2023 on the Ganga and its tributaries "viz. Gandak,
  Ghaghra, Mahananda, Parman, and Kosi" — a WQ fact for the WQ
  worker, not an industry figure; recorded here only so the
  coordinator sees the Kosi is a monitored river.
- No extraction volume (tonnes/yr) is published in the material
  read for any Kosi ghat; none is estimated here. No Kosi-specific
  district mining plan, ghat list or lessee name was located —
  the sources name the river, not the ghats. A later builder with
  a Supaul/Saharsa District Survey Report (DSR) should check it
  for a ghat inventory.
- Plotted at Supaul, the upstream Kosi-belt district HQ town
  nearest the river (10.1 km from the centreline); the ghats are
  spread along the whole Indian stretch (five districts named on
  the row), so no single ghat coordinate is asserted.
- **Not rowed as a flood fact:** the 2008 Kusaha breach is the
  Kosi's defining sand/sediment event, but it is an embankment
  failure, not a mining figure.

## 4. What the MPRs do and do not contain

- **Bihar MPR Nov 2025** (the Gandak worker's copy in
  `../gandak/work/industries/raw/bihar_mpr_nov2025.txt`, checked
  28 Nov 2026): **zero mentions of "Kosi"** (`grep -i -c kosi`
  = 0). The MPR is statewide only — 14,094 industries in Bihar,
  983 water-polluting, ~112.33 MLD effluent generated statewide,
  no operational CETP, 1 CETP proposed at Hajipur Industrial Area
  — and contains no Kosi-specific industry table and no Kosi
  figure at all. The statewide 112.33 MLD must NOT be used as a
  Kosi load.
- **No BSPCB Kosi action plan** with a per-industry table was
  located. A later builder with the BSPCB polluted-stretch action
  plan for the Kosi (if one exists) should check it for an industry
  annexure.
- **Ganga file overlap:** `data/ganga/industries.geojson`
  (25 features, checked 28 Nov 2026) holds **no** row mentioning
  Kosi, Katihar, Saharsa, Supaul or Madhepura. Nothing to
  de-duplicate against.

## 5. Exclusions — deliberately NOT rowed

1. **RBHM Jute Mill, Katihar (New Jute Mill)** — started as a
   private mill in 1935, nationalised under NJMC in 1980, closed
   2004, restarted under PPP in 2014, shut again in 2016; the
   Union Cabinet approved NJMC's closure in Oct 2018 (Lok Sabha
   Unstarred Q. 3464, 17.12.2024: "the Government approved the
   closure of the mill" in October 2018). CLOSED — not a current
   discharger. Also Katihar town is **42.7 km from the OSM Kosi
   centreline** (Nominatim point vs river line, 28 Nov 2026) and
   no published outfall route to the Kosi exists for either
   Katihar mill; Katihar sits between the Kosi (west) and the
   Mahananda (east).
2. **Sunbio Manufacturing Pvt Ltd, Katihar (Old Jute Mill)** —
   the other Katihar mill, leased from BSIDC in 2001, still
   running at ~200 workers and ~10 tonnes/day as of 2020
   (Wikipedia en:Katihar district) — small, and with **no
   published discharge volume and no published outfall route to
   the Kosi**. Same 42.7 km distance as above. Not rowed; if a
   later builder finds a named receiving water and a volume, it
   can be added — with the distance stated on the row.
3. **Madhepura Electric Locomotive Factory (WAG-12)** — the
   Kosi belt's one heavy plant (Madhepura district's signature
   industry). Excluded on two grounds: (a) Madhepura town is
   **33.3 km from the OSM Kosi centreline**; (b) no receiving
   water or discharge to the Kosi is published anywhere — it is
   a railway manufacturing plant, not a documented river
   discharger. No effluent figure exists for it in any source
   read.
4. **Sugar mills — none in the Kosi belt.** Bihar has 10
   operational sugar mills (CM's statement, 17 Nov 2026,
   Ganna Vikas Rath-2026 launch) and 5 more to start — all in
   the Champaran/Gopalganj/Siwan/Saran belt west of the Kosi,
   none in Supaul, Saharsa, Madhepura, Khagaria or Katihar.
   The only Saharsa sugar news is a 2026 plan to *revive
   sugarcane cultivation* on 200 acres (ChiniMandi) — i.e.
   Saharsa has no mill to revive, only cane acreage. No Kosi
   sugar-mill row exists to write.
5. **Saharsa / Supaul / Madhepura brick kilns** — the World
   Bank SIA for NH-106 (Birpur–Bihpur, 2014) records "many
   brick kilns operating adjacent to the project roads" across
   Supaul, Madhepura and Saharsa, and Saharsa is locally known
   for brick manufacturing. Excluded: kilns are roadside, produce
   no liquid effluent, and no river-front kiln inventory is
   published. They are an air-quality pressure, not a river
   discharge; rowing them would misstate the layer.
6. **Khagaria small industry** — MSME district profile
   (2011-12, via DCMSME): 891 registered units, **zero medium
   & large units**; agro-based (356), wood/wooden (119),
   chemical-based (53), mineral-based (42) micro/small units,
   plus a 39.78-hectare industrial area under construction and a
   Pristine Mega Food Park at Mansi (70 acres, foundation 2015,
   expected 2018). No named unit, no discharge volume and no
   Kosi outfall is published for any of them. The newer BIADA
   maize-processing/starch unit in Khagaria (Patna Press, Nov
   2026) is likewise a proposal-stage food-processing unit with
   no published effluent figure. None rowed.
7. **Kosi–Mechi Link Project (Supaul)** — work begun 2025-26
   on a ₹6,282 crore interlink to control floods (reported Dec
   2025). An irrigation/flood-control water project, not an
   industry and not a discharger. Recorded here only so a later
   builder does not mistake it for one.
8. **Katihar railway / Purnia jute belt generally** — Katihar
   is a railway town (divisional yard) and Purnia is the jute
   capital; neither has a published Kosi discharge. Purnia town
   is in the Mahananda basin, not the Kosi corridor.

## 6. The numbers that exist — and why none of them is a discharge

| Figure | Basis | Where recorded |
|---|---|---|
| Bihar statewide: 983 water-polluting industries, ~112.33 MLD effluent generated (Bihar MPR Nov 2025) | STATEWIDE generation, not a Kosi figure | NOTES §4 only — NOT a row |
| Katihar Sunbio jute mill: ~200 workers, ~10 t/day (2020) | PRODUCTION rate, not a discharge | NOTES §5.2 only — mill excluded |
| Khagaria: 891 registered units, 0 medium/large (MSME 2011-12) | STOCK of small units, not a discharge | NOTES §5.6 only — none rowed |
| Bihar sand-mining crackdown: 4,582 raids, 574 vehicles, 248 FIRs, Dec 2024 (statewide) | ENFORCEMENT count, not a Kosi extraction volume | Sand-mining row notes — context only |

None of these is an `effluent_mld`. There is no named water
number attached to any Kosi-basin unit at all.

## 7. Retrieval caveats (what was NOT read in full)

1. **Bihar MPR annexures** (the 69 non-complying industries list,
   Annexure-11 in the Sep 2025 MPR) — whether any of the 69 sits
   in the Kosi belt is unverified; the Nov 2025 MPR copy checked
   here mentions the Kosi zero times, but the annexure list was
   not cross-checked unit by unit against the corridor. A later
   builder with the annexure should check it.
2. **District Survey Reports (Supaul/Saharsa/Madhepura/Khagaria/
   Katihar)** — the DSRs are the source that would carry a
   Kosi ghat inventory with lessee names and extraction
   volumes; none was located in this build. The sand-mining row
   is therefore river-level, not ghat-level.
3. **Sunbio (Old) Jute Mill, Katihar** — operating status after
   2020 is unverified (the 2020 figure is the latest found);
   whether it holds a BSPCB consent or a named outfall is
   unverified. The exclusion rests on distance + no published
   route, which holds either way.
4. **Madhepura Electric Locomotive Factory effluent** — no
   consent/discharge document was sought beyond the belt-wide
   searches; the exclusion rests on the 33.3 km distance and the
   absence of any published river route, not on a reviewed ETP
   record.

## 8. Coordinates

Geocoded with Nominatim, 28 Nov 2026; full responses in
`raw/nominatim_supaul.json` and `raw/nominatim_katihar.json`
(also in `work/river/raw/`). Town point used: **Supaul
(26.2768089N, 86.7959614E)** — the `place town` hit. The
sand-mining row plots there because Supaul is the upstream
Kosi-belt district HQ nearest the river; the ghats themselves
are spread along the whole Indian stretch with no single
published coordinate. Coordinate checked to lie within the Kosi
bounds (lat 25.3–26.7, lon 86.3–87.4) by the build script.

## 9. Sources (full list)

- CPCB — Reply in NGT OA 1184/2024 (NewsClick item "Bihar Rampant
  Illegal Sand Mining Threatens Gangetic River Dolphins in Ganga
  Tributaries"), dated 02.01.2025 — https://www.greentribunal.gov.in/sites/default/files/news_updates/Reply of CPCB in OA NO 1184 of 2024 (NEWS ITEM TITLED BIHAR RAMPANT ILLEGAL SAND MINING THREATENS GANGETIC RIVER DOLPHINS IN GAGA TRIBUTARIES.pdf (copy in `raw/`; Kosi named at para 3, p.47 of the text layer, and para 6)
- IANS via The Rahnuma Daily — "Bihar intensifies crackdown on
  illegal sand and stone mining", Jan 2025 — https://therahnuma.com/bihar-intensifies-crackdown-on-illegal-sand-and-stone-mining/
- Patna High Court — M/s Aditya Multicom Pvt Ltd vs State of Bihar,
  CWJC 4671/2019, 09.08.2019 (illegal sand mining in settled ghats,
  monsoon-season ban, statewide) — https://patnahighcourt.gov.in/ILR/viewpdf.aspx?T=EN&ID=NTQ4NQ%3d%3d-QLJ615x1MTc%3d
- Lok Sabha — Unstarred Q. 3464, 17.12.2024 (Closure of jute mills;
  RBHM Katihar closure approved Oct 2018) — https://eparlib.sansad.in/bitstream/123456789/3001569/1/AU3464_5K0ioQ.pdf
- Wikipedia — Katihar district (RBHM/Sunbio mill histories, 2020
  Sunbio figures) — https://en.wikipedia.org/wiki/Katihar_district
- Wikipedia — National Jute Manufactures Corporation Ltd (RBHM
  closed; NJMC closure approved 10 Oct 2018) — https://en.wikipedia.org/wiki/National_Jute_Manufactures_Corporation_Limited
- Government of Bihar — Monthly Progress Report, Nov 2025 (NGT OA
  673/2018) — copy in `../gandak/work/industries/raw/bihar_mpr_nov2025.pdf`
  (zero mentions of "Kosi", grep 28 Nov 2026)
- ANI via ChiniMandi / Devdiscourse — "Bihar has 10 operational
  sugar mills, 5 more to start soon", 17 Nov 2026 — https://www.chinimandi.com/bihar-has-10-operational-sugar-mills-5-more-to-start-soon-says-cm-samrat-choudhary-as-he-flags-off-ganna-vikas-rath-2026/
- ChiniMandi — "Bihar plans to revive sugarcane cultivation in
  Saharsa, targets 200 acres" (2026, headline index) — https://www.chinimandi.com/english-news/page/2/
- World Bank — SIA & RAP, Birpur–Bihpur NH-106 (Package I),
  Feb 2014 (brick kilns adjacent to project roads; Supaul/
  Madhepura/Saharsa "lack of industries") — https://documents1.worldbank.org/curated/en/295561468051015553/txt/RP12450v110RAP00Box385232B00PUBLIC0.txt
- MSME Development Institute — Khagaria district industrial profile
  2011-12 (891 units, 0 medium/large; industrial area 39.78 ha
  under construction) via Docslib — https://docslib.org/download/11911666/khagaria-introduction
- FoodNavigator — "India's Khagaria mega food park expected to open
  in 2018" (Pristine Mega Food Park, Mansi, 70 acres) — https://www.foodnavigator.com/Article/2017/12/29/India-s-Khagaria-mega-food-park-expected-to-open-in-2018/
- Patna Press — "Bihar's Industrial Growth Gains Momentum: 40 Major
  Units Propose Rs 21,600 Crore Investment" (Nov 2026; Khagaria
  maize processing/starch among BIADA food-processing units) — https://patnapress.com/bihar-industrial-growth-bi-ada-investment-21600-crore-jobs/
- Wikipedia — Kosi River (Indian course 260 km; mouth Kursela
  25.41194N 87.25889E; barrage; 2008 Kusaha breach) — https://en.wikipedia.org/wiki/Kosi_River
- Wikipedia — Koshi Barrage (26.5263N, 86.9269E) — https://en.wikipedia.org/wiki/Koshi_Barrage
- Logistics Capacity Assessment — Nepal border crossing Setobadha/
  Sunsari (26.522401N, 86.9295532E) — https://lca.logcluster.org/nepal-2320-border-crossing-setobadha-sunsari

## 10. Files in this directory

- `industries.csv` — 1 row, generated by `build_industries.py`
  (header byte-identical to Gandak's).
- `drain_courses.csv` — header only (0 rows), copied byte-identical
  from Gandak's `drain_courses.csv`; see `river_NOTES.md` for why
  the Ganga file's Rampur Drain (western Kosi, UP) is NOT re-rowed.
- `build_industries.py` — reproducible build script (row embedded;
  run `python3 build_industries.py`).
- `industries_NOTES.md` — this file.
- `raw/` — `cpcb_oa1184_2024_reply.pdf` + `.txt` (downloaded 28 Nov
  2026); `nominatim_supaul.json`; `nominatim_katihar.json`.

## 11. Verification

- Header `cmp` against `data/gandak/industries.csv`: byte-identical.
- `python3 build_industries.py`: 1 row written, 0 with `effluent_mld`.
- CSV re-parsed with Python `csv` module: 1 data row; exactly 0
  non-blank `effluent_mld`; the row has `source_name` +
  `source_url` + `as_of` + `notes` + `coord_status`; latitude
  25.3–26.7 and longitude 86.3–87.4.
- `drain_courses.csv`: `cmp` against Gandak's file — byte-identical
  (header only, 0 rows).
- No basin total is summed or claimed anywhere in this file, in
  `industries.csv`, or in `drain_courses.csv`.
