# Mahanadi — Coverage and Gaps

## Headline totals (all recomputed from the files; see analysis.json)

- **River:** OSM centreline 903.7 km (relation 7517721, Sihawa → Bay of Bengal near Paradeep); published figures span 851 km (CWC) to 900 km (Wikipedia/Britannica) — the 857 km figure is kept as `published_length_km`; the +46.7 km gap is flagged in river_NOTES.md, not resolved.
- **Drains: 19** — 10 measured / 0 estimated / 9 unmeasured; measured 107.25 MLD / 10.06 TPD (all Gangua, Bhubaneswar); tapped 0 / partial 0 / untapped 19.
- **STPs: 40 rows, 40 physical plants, 893.20 MLD** — 27 operational (525.30 MLD) / 1 under trial run / 2 under construction / 9 proposed (308.90 MLD) / 1 not in operation; utilised 355.71 MLD = 67.7% of operational capacity; NGT 0 meet / 0 fail / 40 not assessed; MoEFCC same; budgets 3 of 40 disclosed (₹688.29 crore).
- **Water quality: 87 stations** (31 main stem + 56 tributary/distributary/coastal); worst by BOD MAH-66 Gangua at Samantarapur 12.9 mg/l (2024 annual mean); worst by FC all four Gangua stations at 160,000 MPN/100 ml (the MPN reporting ceiling); worst stretch Gangua along Bhubaneswar, Priority I (PRS 2022) / Priority III (PRS 2025); main stem delisted by PRS 2025.
- **Towns: 25**, Census 2011 sum 3,241,335; MLAs 25/25 verified (Odisha 2024, Chhattisgarh 2023).
- **Corridor population (GHSL 2020): 7,964,406**; WorldPop pending (see below).
- **Industries: 19 rows**; only 1 carries a reported discharge figure (Paradeep fertiliser cluster, 5.28 MLD); no basin total.
- **Drain courses: 0.**

## The story in one line

The main stem is clean on paper — delisted by PRS 2025, highest main-stem BOD mean 3.0 mg/l — and the story sits in the tributaries and drains, not the main stem: the Gangua carries Bhubaneswar's sewage at 160,000 MPN/100 ml faecal coliform (320× the 500 criterion) at all four of its stations. The wiring text must lead with the Gangua, not the main stem, or the map will look empty.

## Gaps — drains

1. **No per-drain inventory for the Mahanadi main stem.** The only per-drain flow+BOD table in any source retrieved is the Odisha MPR Mar–Apr 2020 Annexure-2 (2019 averages), and it covers only the Gangua. Later MPRs drop the Quantity column to "-" for every drain and report only monthly BOD/FC.
2. **Cuttack's drains never got a flow.** Cuttack generates 82.54 MLD and its Kathajodi outfalls are named (Khannagar, Mattagajpur, CDA-Bidanasi) with BODs but no flows — the load cannot be split across outfalls.
3. **Sambalpur's four nallahs are named with zero numbers** (Tangana, Dhobijhore, Haradajhor, Malatijhor); the town generates 43.51 MLD.
4. **Chhattisgarh upstream is a complete blank**: the CG June 2020 MPR names no drains at all — no Raipur/Kharun drain, flow, or BOD anywhere retrieved.
5. **Sonepur, Cuttack main-stem and Paradeep each have one major drain, all unnamed** — no rows.
6. **Mattagajpur changed character after the 2019 data**: its 33 MLD STP shut down by Aug 2023 and the discharge is now raw wastewater (BOD 78.0). The drains file uses the 2019 average (11.4 mg/l) for that point because no flow was ever published; the 78.0 figure is in drains_NOTES.md as the current character, not in the CSV.
7. **Monthly BODs swing wildly** (Patia 160 → 5.5 → 97.5 across MPRs), so the file uses the 2019 Annexure-2 averages as the measured values; the monthly series is in the NOTES, not the CSV.
8. **Aug 2023 switched Gangua to a numbered monitoring-point system** (Drain Nos. 1/1A/3–11, BODs 4.5–125, no flows, no concordance to the 2019 names) — no rows created from it.
9. **Judgement call — Kharkhari Nallah (Bheden, via Ib) is rowed** although the brief said Ib/Ong are "note only": the source names the drain, so it is included as a Mahanadi-basin drain rather than invented-away. The Ib and Ong are not folded in as tributary groups.

## Gaps — STPs

1. **No compliance evidence at all** — 40/40 ungraded; no per-plant lab value, no inspection date anywhere. The MPRs' self-reported "12/12 complying" (Odisha) and "25/25 Complied" (Chhattisgarh) flags are recorded as artefacts in stps_NOTES.md, not grades.
2. **37 of 40 budgets undisclosed**; no funds released/utilised or contractor figure is published for any plant. Scheme-level costs that exist but cannot be attributed to one plant (Cuttack JICA ~₹2,291 cr, Durg master plan ₹134.5 cr, Rajnandgaon ₹112.5 cr, Raipur AMRUT ₹247 cr, Raigarh ₹58.64 cr) are in stp_budgets_NOTES.md only.
3. **A third of capacity (308.90 MLD, 34.6%) is still proposed**, concentrated in cities with no working plant: Bhilai 150, Durg 77, Rajnandgaon 41 MLD.
4. **Paradeep has no confirmed STP** — NIUA 2018 says the Port Trust was building 2 + 2.5 MLD plants due Aug 2018; no completion evidence in any later source, and the 2026 MPRs list Paradeep as FSTP-only.
5. **Subarnapur (Sonepur, at the Mahanadi–Tel confluence) has never had an STP proposal.**
6. **Raipur's six decentralised BHEL STPs (25.4 MLD, ₹64+ cr, 2017)** appear in no MPR table — unmatched, possible double-count risk, no rows created.
7. **Technologies unpublished for 29 of 40 rows.**
8. **Bhubaneswar's 5 plants / 183.5 MLD are excluded on basin grounds** (they drain to the Daya/Chilika, not the Mahanadi) — documented in stps_NOTES.md, not silently dropped.
9. **Cuttack Mattagajpur 33 MLD (2006 WSP) is "not in operation"** per the Jul + Feb 2026 MPRs (shut down, utilised 0), superseding CPCB 2021's "operational, utilised 33". The shut-down plant's 33 MLD is excluded from the utilisation denominator (utilisation 67.7% is of operational capacity, 355.71 of 525.30 MLD).

## Gaps — water quality

1. **No multi-year annual-mean series for any station** — all 87 rows are 2024 annual snapshots (NWMP 2024); `bod_trend` is blank throughout. No trend is computed.
2. **No FC for 14 Chhattisgarh stations** (TC-only); no FS for any Chhattisgarh station; FS blank on 53 of 87 rows.
3. **Muhana estuary stations are n=2 only**; two thin-n "medians" (Rajim FC n=1, Kharoon B/C FC n=1).
4. **NWMP 1845 (Seonath well, Durg) coordinate unresolved** — the published coordinate is the Rajnandgaon point; kept as published, flagged, no verified substitute found.
5. **Gangua FC 160,000 is the MPN reporting ceiling** — true values may be higher. The Dec 2023 single-month reading at Gangua Rajdhani is also 160,000 (MPR Dec 2023 Annexure-6) — a station reading with its date, explicitly NOT the Suryapet (Krishna) figure.
6. **Six small coastal streams are included on CPCB's basin grouping** (administrative, not hydrological) — flagged in wq_NOTES.md.
7. **pH has no annual mean published for any station** (ranges only) — `ph_latest` is blank throughout; this matches the Subarnarekha precedent.

## Gaps — towns

1. **13 STP towns have no people.csv row** (Bhilai, Bilaspur, Champa, Durg, Kanker, Kawardha, Korba, Nava Raipur, Nawapara, Raigarh, Rajnandgaon, Sakti, Simga) — all on the Seonath/Arpa/Hasdeo/Kelo tributaries, which were not folded in. The towns layer covers the 25 main-stem and Gangua/Kathajodi/Daya towns; a future pass could add the Seonath-basin cities.
2. **Bheden (drains) and Banharpali, Brajrajnagar, Jharsuguda (industries)** have no people.csv row — villages/industrial localities.
3. **Raipur is a flagged basin town** (on the Kharun, 35.5 km from the main stem — fails the corridor test, included only as the brief-named capital).
4. **Angul (39.4 km) and Talcher (54.3 km, on the Brahmani) both fail the corridor test and are excluded**, along with Mahasamund, Jharsuguda, Bargarh, Dhenkanal, Kendrapara, Khordha and 7 others — all listed with distances in people_NOTES.md.
5. **Narasinghpur unresolved** (needs the DCHB Part A Town Directory); Rengali CT (~11 km) is borderline and needs a precise measurement.
6. **Bhubaneswar area is blank** — the DCHB Khordha Part B leaves its area cell empty; area/density are blank per the Periyar precedent, never back-calculated.
7. **Chandrapur (CG) and Banki coordinates are approximate** — no Nominatim/Wikipedia coordinate exists for either; flagged in `coord_source` and people_NOTES.md.
8. **Four Tier-2 constituency mappings** (Sirpur→Mahasamund, Shivrinarayan→Pamgarh (SC), Sihawa→Sihawa (ST), Kantilo→Khandapada) rest on block/tehsil reasoning + secondary sources; winners are MyNeta-verified.

## Gaps — industries

1. **No unit except the Paradeep aggregate has any published actual discharge volume**; every named plant is ZLD, permitted-but-unmeasured, or silent.
2. **Most of the Talcher/Angul cluster drains to the Brahmani, not the Mahanadi** — NALCO smelter, NTPC Talcher Thermal + Talcher Super Thermal, Tata Steel BSL Meramandali, JSPL Angul and MCL Talcher are excluded from industries.csv and documented in industries_NOTES.md with their figures (12 Brahmani-side entries from OSPCB's 22-industry list).
3. **IFFCO conflict unresolved**: OSPCB consents 7.2 MLD discharge, while IFFCO's own Oct 2025–Mar 2026 compliance claim says no discharge outside the premises — both recorded, neither resolved.
4. **The 2020 OSPCB permits' currency after 2020 is unverified** (no later Annexure-a found).
5. **No per-unit volumes** for Raipur's ~150-unit corridor, Korba's thermal cluster, Ib Valley mine-water, or Jagatpur estate units other than COSBOARD; no CETP exists in either state.
6. **Two names from the 2019 basin paper could not be matched to any unit** ("paper mill near Cuttack", "Shakti Sugar at Baramba") — left unrowed rather than invented.
7. **No derived discharge** (unlike Subarnarekha's Tata Steel): no Mahanadi Form V publishes both pollutant loads and concentrations.

## Gaps — river and population

1. **Published length is ambiguous** — 851 km (CWC) vs 857 km (older standard) vs 900 km (Wikipedia/Britannica); OSM centreline is 903.7 km. The assembler did not "correct" the OSM figure to any of these.
2. **WorldPop cross-check pending** — remote /vsicurl read failed ("Range downloading not supported by this server!", same as Periyar/Subarnarekha) and the local India file is incomplete (463,478,845 of 1,650,056,866 bytes). Re-run build_population_mahanadi.py once a complete copy exists.
3. **Delta arms excluded from the river line** (6 ways: the Kathajodi/southern distributary system); the drawn line is the northern main stem through Cuttack to Paradeep. One anomaly recorded: way 326198319 on the main-stem path is tagged "Luna" in OSM — kept on geometry, not name.
4. **Hirakud overlap spliced** (two ways tracing the same reservoir reach); **island loop excluded** (16.02 km braided loop vs 13.24 km main segment); two sub-km gaps closed with straight connectors — all documented in river_NOTES.md.

## Overlaps

- **Ganga file: none** — zero "mahanadi"/"gangua"/"kathajodi" matches in `data/ganga/`.
- **Brahmani is separate** (second wave) — Brahmani-side drains, STPs and industries are excluded from this dataset and documented in the NOTES, not silently dropped.
- STP ids use the fresh STP-MAH-001…040 prefix — no collision with any existing river.

## Verification

`work/verify_mahanadi.py`: **77 passed, 0 failed, 3 findings** (1 drains town / 13 STP towns / 5 industries towns with no `people.csv` row — villages, industrial localities and Seonath-basin cities, documented above; no rows added silently). CSV counts match GeoJSON exactly, no JSON booleans, all coords in India, every row has source + as_of, all drain BODs recompute, all `analysis.json` figures recompute from the files.

## Wiring notes (for the next worker)

- Extend `loadRiverData`'s `stp_budgets.csv` load to Mahanadi (3 of 40 rows disclose; the budget card will correctly show the gap).
- The Mahanadi's story is faecal coliform on the Gangua, not BOD on the main stem — the wiring text must lead with FC (the PRS Priority V / delisted main stem understates the river) and state plainly that the Gangua FC 160,000 is a station reading (Dec 2023 single-month + 2024 medians), not the Suryapet figure.
- Industries have **no single effluent total** — do not sum the reported-discharge / consented-cap / generation bases.
- WQ per-year columns are 2024 snapshots only; the per-year chart will show "—" with the caveat (same pattern as Cauvery 2009 / Narmada).
- The Jamshedpur-style trap here is Mattagajpur: the 33 MLD plant is shut down — never present it as operating capacity.
