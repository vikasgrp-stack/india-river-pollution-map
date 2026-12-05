# Gandak — Industries layer — NOTES

Build date: 28 Nov 2026. Builder: subagent (industries layer), for the all-India river pollution map.
Working directory: `data/gandak/work/industries/`. The final `data/gandak/industries.csv` is a copy of the file built here; this file documents the working layer.

## 1. Method

Template: the header is byte-identical to `data/son/industries.csv` (same 14 columns, same order, same CRLF line endings — verified with `cmp` on the header line). The Son/Tapi/Mahanadi/Betwa conventions were followed throughout:

- Aggregate rows only where a source publishes an aggregate figure; each aggregate row says what it overlaps and warns not to add it.
- Every row carries `source_name` + `source_url` + `as_of`.
- `effluent_mld` is filled ONLY where a source publishes an actual discharge volume. A consented cap, a generation figure, a capacity, a withdrawal, a stock or a load is NOT a discharge and is recorded in `effluent_source` labelled by its basis.
- Bases are never blended and no basin total is claimed — no source publishes one.
- Coordinates come from Nominatim town points (Bagaha). Every fallback is flagged in `coord_status`.
- Conflicts are flagged in the rows and expanded below.

River course used: India–Nepal border at Triveni/Valmikinagar → Bagaha → (UP–Bihar border stretch, Maharajganj/Kushinagar) → Gopalganj/Saran → Sonepur/Hajipur (Ganga confluence). Bihar + a ~25 km Uttar Pradesh border stretch.

## 2. Headline numbers

- **2 rows**: 1 named unit + 1 aggregate row.
  - Tirupati Sugars Ltd (Bagaha Chini Mill), Naraipur, Bagaha — the only named Gandak-corridor industry with a documented position relative to the river (1.75 km east of the Gandak).
  - Gandak sand mining ghats, West Champaran (aggregate).
- **Rows with an `effluent_mld` figure: 0.** No published actual discharge volume exists for any Gandak-basin industry in any source read. The sand-mining row is blank *by nature* (extraction, not effluent); the Tirupati row is blank because the volume is unpublished.
- **No basin total** is claimed anywhere. There is nothing to sum: every `effluent_mld` cell is blank.

## 3. The central finding — the "Gandak sugar belt" mostly isn't on the Gandak

The Gandak's industrial story is a routing story, and the routing
mostly points AWAY from the Gandak. North Bihar's sugar belt
sits between three parallel rivers — Gandak, Burhi Gandak,
Ghaghara — and almost every mill in it drains to the Burhi
Gandak or the Ghaghara, not to the Gandak main stem:

- **Narkatiaganj** (New Swadeshi Sugar Mills, Magadh Sugar &
  Energy Ltd) → **Hadboda/Hudmoda River → Burhi Gandak**
  (NGT OA 116/2025/EZ, Bittu Jaiswal; BSPCB letter 14.07.2025).
  The Hadboda/Harbora is a Burhi Gandak tributary (FMIS; see §9.1).
- **Majhaulia** (Majhaulia Sugar Industries Pvt Ltd) → drain →
  **Kahara/Kohra River → Burhi Gandak** (CPCB direction, inspection
  27.03.2019: drain effluent BOD 868 mg/l vs the 30 mg/l norm).
  The Kohra is a right-bank Burhi Gandak tributary (FMIS;
  Wikipedia "Burhi Gandak River"; Frontiers 2024). See §9.2.
- **Lauriya** (Bihar State Sugar Corp, Lauriya) → **Burhi Gandak**
  (Frontiers in Environmental Science, Nov 2024: "sugar mills
  located along the river contribute to higher pollution levels
  during operational months, especially in Lauria and Sugauli").
  See §9.3.
- **Sugauli** (East Champaran) → **Burhi Gandak (Sikrahna)**
  (same Frontiers paper; Sugauli is in the Burhi Gandak flood
  reach). See §9.4.
- **Sidhwalia** (Bharat Sugar Mills, Gopalganj) → **Ghoghari
  (Ghaghara)** (Patna High Court, Cr. Misc. 21109/2005, 25.03.2010:
  the mill was "discharging waste water and other trade effluents
  into the river Ghoghari without any treatment"). See §9.5.
- **Sasamusa** (Sasa Musa Sugar Works, Gopalganj) → **Daha →
  Ghaghara** (CPCB PRS lists the Daha, Siwan to Sasamusa, as a
  Ghaghara-basin polluted stretch). See §9.6.
- **Harinagar** (Harinagar Sugar Mills Ltd, Ramnagar) → **receiving
  river NOT published**; the mill town is **25.0 km from the
  Gandak main stem** (Nominatim station point vs OSM centreline,
  28 Nov 2026). Its CPCB direction (18.06.2021) records a
  surface-water discharge (TSS 55 vs 30 mg/l) and an irrigation
  management plan, but names no river. See §9.7.

That leaves **one** named unit on the Gandak itself — Tirupati
Sugars, Bagaha, 1.75 km east of the river — and even it has no
published discharge volume. Any dataset that rows the West
Champaran / Gopalganj mills as "Gandak industries" without
checking the receiving river would be wrong; the Burhi Gandak
is a separate river with its own file, and the Ghaghara likewise.

## 4. Drainage chains

- **Gandak River, direct** (Tirupati Sugars, Bagaha — mill site
  1.75 km east of the river, nearest river; no published outfall
  route, so the chain is "nearest river", not a documented
  outfall — flagged in the row).
- **Gandak River + Bansi tributary** (West Champaran sand mining
  aggregate — riverbed extraction on the Gandak and on the Bansi,
  which the NGT order names as "tributary of Gandak").
- **NOT Gandak** (documented in §3/§9, for the coordinator):
  Hadboda → Burhi Gandak; Kahara/Kohra → Burhi Gandak; Lauriya
  nala → Burhi Gandak; Sugauli → Burhi Gandak (Sikrahna);
  Ghoghari → Ghaghara; Daha → Ghaghara.

## 5. The ZLD claim — recorded as a design claim for a deferred proposal, not a fact

- **Tirupati Sugars, Bagaha**: the EAC minutes (Oct 2020) record
  that the PROPOSED expanded plant (15,000 TCD + 200 KLPD
  distillery) "will be based on Zero Liquid discharge system",
  with spent wash (700 m3/day) via MEE + CPU + RO and sugar-mill
  effluent (972 m3/day) to the existing 1,400 KLD ETP. That is a
  design claim for a proposal the EAC **DEFERRED** on 29.10.2020
  (NBWL recommendation outstanding — Valmiki Tiger Reserve 5 km
  NW — plus TOR compliance and land-conversion status). It is not
  a measured discharge, not evidence the operating 7,000 TCD mill
  discharges nothing, and not evidence the expansion was ever
  built. Whether the expansion EC was later granted is unverified.
  The row records the claim with its status, and the 972 +
  700 m3/day figures as PROPOSED GENERATION, not discharge.
- **Harinagar Sugar Mills**: the CPCB direction records an
  irrigation management plan and "on land effluent discharge
  norms" alongside a surface-water discharge violation — the two
  sit side by side in the direction and the receiving water is
  never named. The mill is excluded (§9.7); nothing about its
  discharge route is asserted here.
- **Distilleries generally**: CPCB's Dec 2015 direction requires
  ZLD for molasses-based distilleries (concentration + bio-composting
  or MEE + incineration). That is a sector direction, not a
  per-plant fact, and no Gandak-basin distillery's compliance is
  documented in any source read. The proposed Tirupati distillery
  (200 KLPD) and the G.M. Distillery at Harinagar (see §9.7) are
  not rowed as separate ZLD achievers.

## 6. The numbers that exist — and why none of them is a discharge

| Figure | Basis | Where recorded |
|---|---|---|
| Tirupati sugar-mill effluent 972 m3/day (~0.97 MLD) | PROPOSED GENERATION (EAC, Oct 2020) | Tirupati row, `effluent_source` |
| Tirupati distillery spent wash 700 m3/day | PROPOSED GENERATION (EAC, Oct 2020) | Tirupati row, `effluent_source` |
| Tirupati total water requirement 4,000 m3/day (fresh groundwater 3,300) | PROPOSED WITHDRAWAL (EAC, Oct 2020) | Tirupati row, `effluent_source` |
| Tirupati existing ETP 1,400 KLD | CAPACITY (EAC, Oct 2020) | Tirupati row, `effluent_source` |
| Harinagar effluent generation 183.1 L/tonne of cane | GENERATION rate (CPCB direction, 2021) | NOTES §9.7 only — mill excluded |
| Harinagar lagoon 32,000 m3, adequate for 10,000 TCD; operating at 11,500 TCD (2018) | CAPACITY vs OPERATING RATE (CPCB, 2021) | NOTES §9.7 only — mill excluded |
| Majhaulia drain effluent BOD 868 mg/l vs norm 30; COD 1,452 vs 250; TSS 113 vs 30 (27.03.2019) | MEASURED EFFLUENT QUALITY (CPCB inspection) | NOTES §9.2 only — Burhi Gandak, not rowed |
| Bihar statewide: 983 water-polluting industries, ~112.33 MLD effluent generated (Bihar MPR Nov 2025) | STATEWIDE generation, not a Gandak figure | NOTES §8 only — NOT a row |

None of these is an `effluent_mld`. The biggest *named* water number attached to any Gandak-basin unit is Tirupati's 972 m3/day proposed sugar-mill effluent generation (~0.97 MLD) — generation, not discharge, for a deferred proposal.

## 7. Sand mining — the Gandak's second industry

Sand mining is the Gandak's most-litigated industry after sugar, and it produces no effluent, so the aggregate row carries blank `effluent_mld` by nature:

- **West Champaran**: NGT order 17.03.2021 (Harivansh Yadav vs UoI). Lessee M/s Singh & Giri Infrastructure Pvt Ltd; EC granted 21.04.2016 subject to six-monthly compliance reports, which the authorities were not enforcing; NGT directed EC conditions be monitored and applied its 01.02.2021 (Sandeep Mittal) and 26.02.2021 (NGT Bar Association) sand-mining regulation orders. The order's river list is itself a routing document: "rivers Gandak, Bansi (tributary of Gandak), Bhuraha, Harbora, Masan, Jhikrauli, Koshil, Harha, Dwar-Da, Kathan, Pandee and Uria (all tributaries of Budhi Gandak)" — only the Gandak and the Bansi are Gandak-system ghats; the rest are Burhi Gandak ghats and are not rowed here.
- **Basin-wide context**: NGT OA 1184/2024 (CPCB reply 02.01.2025, on a NewsClick item "Bihar Rampant Illegal Sand Mining Threatens Gangetic River Dolphins") records illegal sand mining continuing in the Ganga's tributaries **including the Gandak** despite the monsoon-season ban. No Gandak-specific extraction volume is published in either source.
- No extraction volume (tonnes/yr) is published in the material read for any Gandak ghat; none is estimated here. No downstream (Gopalganj/Saran/Sonepur) Gandak sand-mining source was found — if the drains/STP workers find one, it can be added as a second aggregate row.

## 8. What the MPRs do and do not contain

- **Bihar MPR Nov 2025** (in `raw/bihar_mpr_nov2025.pdf` + `.txt`, downloaded 28 Nov 2026): statewide only — 14,094 industries in Bihar, 983 water-polluting (878 + 105 GPIs), ~112.33 MLD effluent generated statewide, no operational CETP in the state, **1 CETP proposed at Hajipur Industrial Area**. **No Gandak-specific industry table, no Bagaha/Hajipur industry figure.** The statewide 112.33 MLD must NOT be used as a Gandak load. The Hajipur CETP is a *proposed* common facility at the confluence industrial area, not an industry row — recorded here only. The MPR's Gandak content is priority/WQ-side (Gandak Priority IV on 2024 data; 59 Gandak samples — for the WQ worker) and drain-side (Gopalganj drains to "Gandaki Nala" — for the drains worker, not this file).
- **UP MPR**: no UP MPR with a Gandak industrial table was found. The Gandak's UP stretch is only ~25 km of border river (Maharajganj/Kushinagar); no industry on that stretch is named in any source read.
- **No BSPCB Gandak action plan** with a per-industry table was located. The Bihar MPR is the standing statewide record; a later builder with the BSPCB polluted-stretch action plan for the Gandak (if one exists) should check it for an industry annexure.

## 9. Exclusions — deliberately NOT rowed

1. **New Swadeshi Sugar Mills, Narkatiaganj (Magadh Sugar & Energy Ltd)** — the most-cited Gandak-basin pollution case (NGT OA 116/2025/EZ, Bittu Jaiswal; BSPCB letter 14.07.2025: "poisonous water coming out of the mill is being released into the Hadboda river"). The Hadboda/Hudmoda/Harbora is a **Burhi Gandak tributary** (FMIS Burhi Gandak tributary list: "Masan, Harbora, Tilawe, Siriswa, Koria, Pasaha, Tiar Hahwa"; the NGT sand-mining order lists Harbora among the Burhi Gandak tributaries). Narkatiaganj itself sits in the Burhi Gandak flood reach. NOT a Gandak discharger. If a Burhi Gandak file is ever built, this is its first row. BSPCB letter saved in `raw/ngt_narkatiaganj_bspcb_letter_2025.pdf`.
2. **Majhaulia Sugar Industries Pvt Ltd, Majhaulia (Jay Shree)** — sugar + distillery divisions; CPCB direction (inspection 27.03.2019) records the unit "discharging effluent through drain into river Kahara" with drain BOD 868 mg/l vs the 30 mg/l norm — the sharpest single effluent-quality number in the whole Gandak-basin record. But the Kahara/Kohra is a **right-bank Burhi Gandak tributary** (FMIS; Wikipedia "Burhi Gandak River"; Frontiers 2024), and the mill's own NGT appeal (2026/EZ) says its kachha nala "leads to the Kohra River". NOT a Gandak discharger. CPCB direction saved in `raw/cpcb_majhaulia_direction_2019.pdf`; NGT appeal in `raw/ngt_majhaulia_appeal_2026.pdf`.
3. **Lauriya Sugar Mill, Lauriya (Bihar State Sugar Corp)** — Frontiers in Environmental Science (Nov 2024, Burhi Gandak WQ assessment): "sugar mills located along the river contribute to higher pollution levels during operational months, especially in Lauria and Sugauli". The Lauriya nala is itself listed among the Burhi Gandak's tributaries. NOT a Gandak discharger.
4. **Sugauli Sugar Mill, Sugauli (Bihar State Sugar Corp)** — same Frontiers paper (Lauria and Sugauli mills on the Burhi Gandak); Sugauli is in the Burhi Gandak (Sikrahna) flood reach (Motihari/Sugauli). NOT a Gandak discharger. Also note: the 2010 Chhoti Gandak sugar paper is about a different river (see §9.8).
5. **Bharat Sugar Mills Ltd, Sidhwalia, Gopalganj (Upper Ganges Sugar / Magadh Sugar & Energy)** — Patna High Court (Cr. Misc. 21109/2005, 25.03.2010): the mill was "discharging waste water and other trade effluents into the river Ghoghari without any treatment". The Ghoghari is the **Ghaghara**. NOT a Gandak discharger. The mill is operating in the 2026-27 crushing plan (66 lakh-quintal target) — operating, but on the wrong river for this file.
6. **Sasa Musa Sugar Works, Sasamusa, Gopalganj** — the Daha (Siwan to Sasamusa) is a CPCB polluted stretch in the **Ghaghara** basin, not the Gandak. NOT rowed; routing via the Daha is the published basin assignment, not a guess.
7. **Harinagar Sugar Mills Ltd, Harinagar (Ramnagar), West Champaran** — the closest call in this build, excluded on two independent grounds: (a) its CPCB direction (18.06.2021, inspection 12.01.2018) records a surface-water discharge violation (TSS 55 vs 30 mg/l) and an irrigation management plan but **names no receiving river** — no Gandak route is documented anywhere; (b) Harinagar station is **25.0 km from the OSM Gandak centreline** (Nominatim point vs river line, 28 Nov 2026) — the mill is nowhere near the main stem. Effluent generation 183.1 L/tonne of cane; lagoon 32,000 m3 adequate for 10,000 TCD while operating at 11,500 TCD (2018). The G.M. Distillery at Harinagar (ministerial visit, Jan 2026) is likewise not rowed separately — same site area, no capacity or discharge figure published, and no river route. If a later builder finds a named receiving water for Harinagar, the mill can be added — with the 25 km distance stated on the row. CPCB direction saved in `raw/cpcb_harinagar_direction_2021.pdf`.
8. **Chhoti Gandak sugar industries (Kushinagar/Deoria, UP)** — Singh et al. (2010, Environ. Monit. Assess. 171:321–344) and the 2006 Kushinagar sugar-industries study document cane-sugar effluent impacts on the **Chhoti Gandak**, which is a **Ghaghara tributary**, not the Gandak. The similar name is a trap; none of those mills is rowed here. Gorakhpur/Deoria mills generally drain to the Rapti or the Chhoti Gandak — same trap, same exclusion.
9. **Motipur (Muzaffarpur), Garaul (Vaishali), Marhowrah (Saran), Riga (Sitamarhi), Hasanpur (Samastipur) sugar mills** — all closed or on other rivers: Motipur and Garaul are closed (Motipur since 2011, Garaul since 1992); Marhowrah (Saran, closed) is on the Ghaghara side; Riga (Sitamarhi) is in the Bagmati basin; Hasanpur (Samastipur) is on the Burhi Gandak. None rowed.
10. **Muzaffarpur / Motihari town industries** — both towns stand on the **Burhi Gandak**, not the Gandak. No unit there is a Gandak discharger. (The brief's town list is a basin list — see `population_NOTES.md`.)
11. **Hajipur Industrial Area units / proposed CETP** — the Bihar MPR records 1 CETP *proposed* at Hajipur Industrial Area, but names no unit discharging to the Gandak and gives no figure. Not rowed; recorded in §8 only.

## 10. Retrieval caveats (what was NOT read in full)

1. **MoEFCC EAC minutes (Tirupati, Oct 2020) could not be downloaded from this VM** (curl HTTP 000 for environmentclearance.nic.in, 28 Nov 2026 — the same failure the Son worker hit with MPPCB PDFs). The agenda 24.4 passages were read from the browser text fetch of the same PDF (crawled 26 Nov 2026) and the verbatim excerpts are saved in `raw/eac_24th_oct2020_tirupati_excerpt.md`. The `source_url` is the canonical MoEFCC URL.
2. **Tirupati EIA brief note (forest clearance portal)** could not be downloaded either (forestsclearance.nic.in HTTP 000). Its one used line — "Gandak River 1.75 Km. (W) Nearest River" — comes from the search index; the EAC minutes independently state the same 1.75 km figure, so the distance is corroborated, not single-sourced.
3. **No CPCB direction for Tirupati Sugars, Bagaha was found** in any search. The mill's compliance history (beyond the 2019 MoEFCC RO certified compliance report mentioned in the EAC minutes, itself not retrieved) is therefore undocumented here.
4. **Bihar MPR annexures** (the 69 non-complying industries list, Annexure-11 in the Sep 2025 MPR) — whether any of the 69 sits on the Gandak is unverified; the Nov 2025 MPR copy in `raw/` is the full 20+ page report but the annexure list was not cross-checked mill by mill against the Gandak corridor. A later builder with the annexure should check it.
5. **Harinagar's receiving water** was not established despite two targeted searches — the CPCB direction, the ministerial-visit coverage and the mill's own listings name no river. The 25.0 km distance to the Gandak main stem is the hard geographic fact; the drainage direction (toward the Burhi Gandak system) is plausible but NOT asserted as verified.

## 11. Coordinates

Geocoded with Nominatim, 28 Nov 2026; full responses in `raw/geocode_gandak_raw.json` (shared with the river layer; also in `work/river/raw/`). Town point used: **Bagaha (27.0979483N, 84.0893554E)** — the `place town` hit; the `boundary administrative` hit (27.0590112N, 84.2064638E) is the block centroid and was NOT used. Both rows plot at the Bagaha town point: the Tirupati row because the mill is at Naraipur, Bagaha (1.75 km from the river per the EAC minutes); the sand-mining aggregate because its ghats are spread along the river in the district with no single published ghat coordinate. All coordinates were checked to lie within the Gandak basin bounds (lat 25.5–27.5, lon 83.8–85.3) by the build script.

## 12. Sources (full list)

- MoEFCC EAC (Industry-2) — 24th meeting minutes, 20–22 Oct 2020, Agenda 24.4 (Tirupati Sugars expansion) — https://environmentclearance.nic.in/writereaddata/Form-1A/Minutes/29102020H5MUIT6WApproved24thEACMinutesheldduringOctober20-22,2020.pdf (excerpt in `raw/eac_24th_oct2020_tirupati_excerpt.md`)
- Tirupati Sugars Ltd — EIA brief note (forest clearance portal; "Gandak River 1.75 Km. (W) Nearest River") — https://forestsclearance.nic.in/DownloadPdfFile.aspx?FileName=11120124512193FRP5TSLNote.pdf&FilePath=..%2Fwritereaddata%2FFormA%2FJustification%2F (search-index excerpt; download failed from this VM — see §10.2)
- NGT — Harivansh Yadav vs UoI, order 17.03.2021 (sand mining, West Champaran) — https://www.indiaenvironmentportal.org.in/in-court/order-of-the-national-green-tribunal-regarding-mining-in-west-champaran-district-bihar-17032021/ (excerpt in `raw/ngt_sandmining_westchamparan_2021_excerpt.txt`)
- NGT OA 1184/2024 — CPCB reply 02.01.2025 (illegal sand mining in Ganga tributaries incl. Gandak) — https://www.greentribunal.gov.in/sites/default/files/news_updates/Reply of CPCB in OA NO 1184 of 2024 (NEWS ITEM TITLED BIHAR RAMPANT ILLEGAL SAND MINING THREATENS GANGETIC RIVER DOLPHINS IN GAGA TRIBUTARIES.pdf
- CPCB — Direction under s.5 EPA 1986 to M/s Harinagar Sugar Mills Ltd, 18.06.2021 — https://cpcb.gov.in/openpdffile.php?id=UHVibGljYXRpb25GaWxlLzQwMzhfMTYyNTU3Mzk0OF9tZWRpYXBob3RvMjgwNDgucGRm (copy in `raw/`)
- CPCB — Modified directions to M/s Majhaulia Sugar Industries Pvt Ltd (inspection 27.03.2019; drain to river Kahara, BOD 868 mg/l) — https://cpcb.gov.in/openpdffile.php?id=UHVibGljYXRpb25GaWxlLzQwMzRfMTYyNTU3MzY3Ml9tZWRpYXBob3RvMjMzMjIucGRm (copy in `raw/`)
- NGT (EZ) — Majhaulia Sugar Industries vs BSPCB, Appeal 2026/EZ (Kohra River; distillery division; EC Rs 9,00,000) — https://www.greentribunal.gov.in/sites/default/files/news_updates/1777531873.pdf (copy in `raw/`)
- BSPCB — Letter to DM West Champaran, Ref. 839, 14.07.2025 (NGT OA 116/2025/EZ, Bittu Jaiswal; New Swadeshi Sugar Mills, Narkatiaganj; Hadboda river) — https://www.greentribunal.gov.in/sites/default/files/news_updates/1754023063_pagenumber.pdf (copy in `raw/`)
- Government of Bihar — Monthly Progress Report, Nov 2025 (NGT OA 673/2018) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/14_Bihar%20-%20MPR%20November%202025.pdf (copy in `raw/`)
- CPCB — Restoration of Polluted River Stretches, Concept & Plan, Jan 2018 (Gandak Priority V, Sonepur to Gopalganj; Daha IV, Siwan to Sasamusa) — https://cpcb.gov.in/wqm/Restoration-of-Polluted-River-Stretches-Concept-Plan.pdf
- Patna High Court — Bharat Sugar Mills Ltd vs State of Bihar, Cr. Misc. 21109/2005, 25.03.2010 (Sidhwalia effluent to river Ghoghari) — https://indiankanoon.org/doc/91378255/
- Patna High Court — Tirupati Sugars Ltd vs State of Bihar, CWJC 16722/2022, 18.10.2023 (mill address: P.O. Naraipur-845105, Bagaha) — https://indiankanoon.org/doc/196769259/
- Frontiers in Environmental Science (2024) — Spatial variation in water quality of the Burhi Gandak River (Lauria and Sugauli sugar mills) — https://www.frontiersin.org/journals/environmental-science/articles/10.3389/fenvs.2024.1487469/full
- Singh et al. (2010) — Environmental repercussions of cane-sugar industries on the Chhoti Gandak river basin, Environ. Monit. Assess. 171:321–344 — http://jglobal.jst.go.jp/en/public/201002278735547187 (Chhoti Gandak = Ghaghara tributary — trap, see §9.8)
- FMIS, Bihar Water Resources Department — River basins (Gandak: 40,553 sq km, 260 km in Bihar, tributaries Bhabsa/Harha/Kakra; Burhi Gandak tributaries incl. Harbora, Kohra) — https://fmiscwrdbihar.gov.in/fmis/Riverbasin.html
- Wikipedia — Gandaki River (Indian course 300 km; mouth Sonepur 25.65250N 85.18444E; towns incl. Bagaha, Harinagar) and Burhi Gandak River (tributaries incl. Kohra) — https://en.wikipedia.org/wiki/Gandaki_River
- Patna Press — Bihar sugarcane crushing target 2026-27 (10 operational mills; Bagaha 115 lakh quintals) — https://patnapress.com/bihar-sugarcane-crushing-target-2026-27-sugar-mills/

## 13. Files in this directory

- `industries.csv` — 2 rows, generated by `build_industries.py` (header byte-identical to Son's).
- `industries.geojson` — same 2 rows as points.
- `build_industries.py` — reproducible build script (rows embedded; run `python3 build_industries.py`).
- `industries_NOTES.md` — this file.
- `raw/` — `bihar_mpr_nov2025.pdf` + `.txt` (downloaded 28 Nov 2026); `cpcb_harinagar_direction_2021.pdf` + `.txt`; `cpcb_majhaulia_direction_2019.pdf` + `.txt`; `eac_24th_oct2020_tirupati_excerpt.md`; `geocode_gandak_raw.json` (full Nominatim responses, shared with the river layer); `ngt_majhaulia_appeal_2026.pdf` + `.txt`; `ngt_narkatiaganj_bspcb_letter_2025.pdf` + `.txt`; `ngt_sandmining_westchamparan_2021.html` + `_excerpt.txt`.

## 14. Verification

- Header `cmp` against `data/son/industries.csv`: byte-identical.
- `python3 build_industries.py`: 2 rows written, 0 with `effluent_mld`.
- CSV re-parsed with Python `csv` module: 2 data rows; exactly 0 non-blank `effluent_mld`; every row has `source_name` + `source_url` + `as_of` + `notes` + `coord_status`; both latitudes 25.5–27.5 and longitudes 83.8–85.3.
- GeoJSON: 2 features; no JSON booleans in properties (asserted in the build script).
- No basin total is summed or claimed anywhere in this file, in `industries.csv`, or in `industries.geojson`.
