# Tapi (Tapti) — Industries layer — NOTES

Build date: 28 Nov 2026. Builder: subagent (industries layer), for the all-India river pollution map.
Working directory: `data/tapi/work/industries/`. The final `data/tapi/industries.csv` is assembled by the coordinator; this file documents the working layer.

## 1. Method

Template: the header is byte-identical to `data/mahanadi/industries.csv` (same 14 columns, same order, same CRLF line endings — verified with `cmp`). The Mahanadi conventions were followed throughout:

- Aggregate rows only where a source publishes an aggregate figure; each aggregate row says what it overlaps and warns not to add it.
- Every row carries `source_name` + `source_url` + `as_of`.
- `effluent_mld` is filled ONLY where a source publishes an actual discharge volume. A consented cap, a generation figure, a capacity or a load is NOT a discharge and is recorded in `effluent_source` labelled by its basis.
- Bases are never blended and no basin total is claimed — no source publishes one.
- Coordinates come from Nominatim/OSM points (industrial point where one exists, otherwise the nearest town/GIDC point), recorded in `coord_status`; every no-hit fallback is flagged in the row.
- Conflicts are flagged in the rows and expanded below.

River course used: Multai → Burhanpur → Nepanagar → Khandwa → Bhusawal → Jalgaon → Nandurbar → Surat → Gulf of Khambhat at Hazira (MP → Maharashtra → Gujarat).

## 2. Headline numbers

- **22 rows**: MP 6 (Nepa Ltd, Burhanpur L/M aggregate, Burhanpur Textile, Naval Singh sugar, Burhanpur SSI aggregate, Nepa–Burhanpur catchment aggregate); Maharashtra 2 (Bhusawal TPS, MIDC Jalgaon aggregate); Surat CETPs 6 (Pandesara, SIEL, GECL, PEPL, GETPL, + Surat CETP aggregate); Surat scattered units 1; Hazira estuary 7 (Reliance HMD, AM/NS, ONGC, KRIBHCO, NTPC Kawas, HWP Hazira, Hazira other-units aggregate).
- **Rows with an `effluent_mld` figure: 1** — Reliance Industries Hazira Manufacturing Division, **44.702 MLD**, a REPORTED average treated effluent discharge (including domestic sewage) for Oct 2024–Mar 2025, to the Tapi estuary via a marine diffuser.
- **No basin total** is claimed anywhere. Rows mix bases (reported discharge / cap / generation / capacity / load) and overlap (aggregates overlap their named rows; the Surat CETP load goes to another estuary). Summing `effluent_mld` is meaningless and must not be done.

## 3. The Surat trap — the central finding

**Surat's five textile CETPs do NOT discharge to the Tapi.** All five discharge to creeks (khadis) — Bhedwad, Unn, Kadodara, Baleshwar — and "all the creeks finally meet the Mindola estuary, which ultimately flows into the gulf of Khambat" (ebrary book chapter "Water quality in the Tapi River"). Corroboration: a flood study of Surat (Dewan et al.) says the southern Surat khadis (Mithi, Kankara, Khajod, Koyali, Bhedwad, Sonari, Varachha) ultimately drain into the Mindhola River; and the Mindhola's mouth is at Danti on the Arabian Sea / Gulf of Cambay (Wikipedia, "Mindhola River"), not on the Tapi. A media report of a Parab-village complaint likewise says Kadodara Creek water "finally reaches the Mindola river". So the five CETP rows are **boundary markers** (like Mahanadi's IOCL deep-sea row): `effluent_mld` blank, capacity + present load recorded in `effluent_source` as load, not as a Tapi discharge. The Surat CETP aggregate (322.2 MLD load on 355.5 MLD capacity) is the same — a Mindhola/sea load.

This is why the Tapi's own water quality stays comparatively good (GPCB monthly data Apr 2013–Dec 2017: BOD avg 1 mg/l upstream at Kathor, 3 mg/l downstream at ONGC Bridge) while the creeks carry the load — and why Surat's textile belt, the largest industrial-effluent system in Gujarat (355.5 MLD of the state's 575 MLD across all 33 CETPs), contributes essentially nothing to the river.

**One weak contrary source:** riversinsight.com (a search result) says the Mindhola joins the Tapi. It is treated as wrong: the book chapter, the flood paper and the Mindhola's own geography all put its mouth on the sea at Danti. Noted here so the next builder does not re-litigate it.

**Residual uncertainty:** Baleshwar Creek (GETPL) is the least documented of the five — no source read traces Baleshwar Creek itself to the Mindhola. The book's blanket statement ("all the creeks finally meet the Mindola estuary") is the basis used, and the row flags the outfall as unverified rather than asserting it.

## 4. The GPCB "no discharge" conflict

The Gujarat Revised Action Plan for the Tapi (Priority-IV, Khadod–Surat) executive summary states: "No Industrial cluster in the vicinity of River Tapi and no industrial waste water discharge in to Tapi River", and "CETPs Details:- No Industrial w/w discharge in to Tapi River". The Gujarat MPR Nov 2021 CETP table, entry 18 (Tapi, Priority-IV), repeats: "No Industrial wastewater discharge into this river stretch". This is TRUE for the CETPs, via the khadi/Mindhola route (§3) — but it conflicts with two estuary dischargers:

- Reliance HMD discharges a **reported 44.702 MLD** average (Oct 2024–Mar 2025) through a marine diffuser **into the Tapi estuary**, per Reliance's own half-yearly EC compliance report. An EAC minutes record (Feb 2017) corrects the description "discharge into sea" to "discharged through the existing diffuser into Tapi estuary".
- AM/NS Hazira discharged treated effluent to the Tapi estuary until its ZLD RO unit was commissioned on **29 Jul 2023** (AM/NS EC/CRZ compliance, Dec 2023).

The GPCB claim appears to cover the Khadod–Surat river stretch upstream of the estuary and omits/ignores the Hazira estuary dischargers — or treats estuary discharge as sea discharge. It must not be quoted as "no industry discharges to the Tapi" without that qualification. Note also that the Hazira estuary is the tidal sea interface: Bansal (2018) says Hazira large industries "discharge treated effluent directly into the sea", and Gadhia et al. (2012) place Hazira 8 km from the Arabian Sea. The estuary rows are rowed as Tapi-system rows because the estuary is the river's mouth, with the tidal character stated explicitly in `drain_name`.

## 5. The Reliance figure — basis, in full

- **44.702 MLD** = average treated effluent discharge, **including domestic sewage**, Oct 2024–Mar 2025, reported in Reliance's half-yearly EC compliance report (filed 14–17 May 2025). This is a REPORTED discharge, not a cap, not a generation figure — the only such figure in this file.
- Consented total discharge quantity: **82,286 m3/day (82.286 MLD)**, per ECs dated 31 Oct 2022 and 1 Nov 2022 — a CAP, not a discharge; recorded in `effluent_source` for scale.
- Earlier cap: **55,727 KLD (55.727 MLD)** after the proposed debottlenecking/expansion (EAC minutes, Feb 2017).
- Effluent GENERATION: 56,604 → **61,287 m3/day (61.287 MLD)** on that debottlenecking — a generation figure for the pre-expansion plant, superseded by the 2024-25 reported discharge; do not use 61.287 MLD as a current load.
- Additional effluent generation cap of 23,330 m3/day (23,250 process + 80 domestic) was stated for the PTA/PBR/SBR expansion — again a generation cap, not a discharge.
- Recycled in the same period: 11,066 m3/day (19.84%) as cooling-water make-up / DM water.
- **Derived arithmetic, labelled as such:** 44,702 discharged + 11,066 recycled = 55,768 m3/day implied generation (11,066/55,768 = 19.84%). This is arithmetic from the two reported figures, NOT a published generation figure, and the row says so.
- Fresh water drawn in the same period: 1,22,263 m3/day from the Singanpore weir (Tapi) — a withdrawal figure, not an effluent figure.
- Two water-quality stations sit 100 m upstream and 100 m downstream of the discharge point in the estuary; ~61,000 m3 of holding tanks cope with process-disturbance effluent.

## 6. The Nepa Ltd 81.2 MLD exclusion

The only published discharge volume for Nepa Ltd is from an academic paper (Oriental Journal of Chemistry, Vol. 10 No. 3, c. 1994, on the then National Newsprint and Paper Mills, Nepanagar): water consumption 1,20,000 m3/day, effluent discharge **81,200 m3/day (81.2 MLD)**, raw BOD 2,280 mg/l, treated BOD 1,460 mg/l average. It was deliberately NOT put in `effluent_mld` because it is ~30 years old, pre-dates the mill's closure (2017–2022), its revival/modernisation with a zero-discharge ETP, and its **production halt of 18 Oct 2026** (coal exhausted; accumulated loss ~₹1,055 crore; seeking a ₹674 crore loan/interest waiver). Putting 81.2 MLD in the column would misrepresent the current plant — which, as of Oct 2026, is producing nothing. The figure is recorded in the row's `effluent_source` and notes as superseded history, with its vintage stated. The 12 MLD ETP capacity (MP Tapti Action Plan, 2019) is recorded as a capacity, not a discharge.

## 7. Other conflicts and tensions

- **AM/NS Hazira — ZLD claim vs continued-discharge allegations.** The company's Dec 2023 compliance says the ZLD RO unit was commissioned 29/07/2023 and treated effluent was discharged to the estuary only till that date. But a PIL by Surat environmental engineer Roshni Patel alleged untreated discharge damaging estuary life, and the Gujarat High Court appointed IIT Gandhinagar as court commissioner; and a 31 Oct 2026 complaint by RTI activist Kanhaiya Lal to GPCB/CPCB alleges ongoing untreated effluent discharge contaminating the Tapi estuary. The allegation is unverified, carries no volume and is not used as a figure; the ZLD claim rests on the company's own compliance record. The pre-ZLD discharge volume (the plant's actual load on the estuary for decades) was not found in any source read — the biggest single gap in this file. Also note the internal tension in AM/NS's own record: the jetty EC condition says "'Zero' effluent discharge shall be strictly followed and no wastewater shall be discharged outside the premises" while the same compliance record admits estuary discharge until Jul 2023.
- **Bhusawal TPS — cap vs reuse.** The 2012 consent caps trade effluent at 7,000 m3/day (7.0 MLD) for Units 2 & 3 only, but requires ALL treated effluent to be recycled/reused (ash/coal handling, dust suppression) and the remainder used for plantation/gardening — no river discharge is authorised. The cap must not be read as a river load, and the 2014 UGC study's thermal-plume finding (downstream DO lower, BOD/COD/TDS higher than at the Hatnur reservoir) is qualitative only. No consent figure was found for the 2×500 MW units.
- **SIEL Sachin capacity conflict.** The GPCB-based CETP table says 50 MLD; a vendor page (Trity Enviro) describes the Sachin CETP as 100 MLD serving ~50 mills — possibly a later expansion, or a conflation of SIEL + GECL. The 50 MLD figure is used; the 100 MLD claim is not adopted.
- **GETPL ZLD.** Gujarat MPR Nov 2021: the GETPL CETP is being upgraded to zero liquid discharge (CTE amendment obtained; pre-treatment 39%, tertiary 70%, MBBR 60% complete at Nov 2021) and "the CETP is meeting with the norms". The 22 MLD load in the row predates ZLD completion; whether it was completed after Nov 2021 was not verified.
- **NTPC Kawas capacity.** NTPC's gas-stations page lists 656 MW; the NTPC–GE MoU (Oct 2022) says 645 MW. 645 MW is used (4×106 MW GT + 2×110.5 MW ST); the 656 MW figure is the discrepancy. Do not confuse with the 351.43 MW Hazira CCPP in the UNFCCC CDM record — a separate project.
- **Burhanpur L/M composition.** The two L/M units in Table 7 are identified as Burhanpur Textile Ltd (named in the Table 7 remark) and Naval Singh Sahakari Shakkar Karkhana (the only other red-category industry in the catchment named in §8.1.2, Nepa Ltd being at Nepa Nagar). This is identification by elimination from the plan itself, stated in the rows; the plan never lists the two Burhanpur units by name together.

## 8. Drainage chains

- **Pandhar Nala → Tapi** (Nepa Ltd, Nepanagar) — MP Tapti Action Plan §1.3.
- **Burhanpur nalas → Tapi** (Burhanpur units) — the plan lists Jaweri, Nagjhiri, Gandha, Rajghat, Rajpura, Kadvissa, Pandarol nalas for the town; no named industrial outfall is given, so the row uses the town nala system.
- **Jalgaon nalas → Girna River → Tapi** (MIDC Jalgaon) — the Girna is a major left-bank Tapi tributary (joins the Tapi in Nandurbar district), but the nala-to-Girna link was NOT verified in any source read and is flagged as such in the row.
- **Surat khadis → Mindhola estuary → Gulf of Khambhat** (all five CETPs + scattered units) — §3. NOT the Tapi.
- **Hazira units → Tapi estuary** (Reliance, AM/NS, ONGC, KRIBHCO, NTPC Kawas, HWP Hazira) — estuarine/tidal; the estuary is the river's mouth, ~8 km from the sea (Gadhia et al. 2012). ONGC's and KRIBHCO's and HWP's exact recipient (estuary vs sea vs reuse) is not stated in the compliance excerpts read and is flagged unverified in the rows.

## 9. What is genuinely unpublished (gaps)

1. **Zero published actual discharge volumes for every unit except Reliance HMD.** Nepa's only published discharge is 1994-vintage and superseded (§6). AM/NS's pre-ZLD estuary discharge volume is unknown. No volume exists for ONGC, KRIBHCO, NTPC Kawas, HWP Hazira, Bhusawal TPS, any Jalgaon unit, or any Surat unit (CETP loads are not Tapi discharges).
2. **No per-unit effluent table for the Maharashtra stretch** (Bhusawal–Jalgaon–Nandurbar) in any MPR or action plan read. The Maharashtra MPR Sep 2021 covers the Tapi stretch Raver–Shahada (Priority-III) with sewage figures only (Bhusawal sewage generation 11.00 MLD, treatment 0, gap 11.00 MLD, proposed STP 12.50 MLD); no industrial effluent table. The MPCB Tapi WQ PDF is water-quality tables only.
3. **Khandwa and Nandurbar**: no industrial unit with a published effluent figure was found in this session — gap, not rows. The Purna and Girna tributary catchments (Vidarbha industry via the Purna) were not inventoried.
4. **Gujarat statewide context is blank in the source itself**: Gujarat MPR Nov 2021 records 44,143 industries, 12,815 water-polluting, effluent generation "Details are being prepared" (left blank in the MPR); 12,700 units with ETPs; 6,385 connected to CETPs; 36 CETPs, total capacity 800.236 MLD.
5. **CETP figures are c.2016–18 vintage** (book compiled from GPCB annual reports, consent orders and CETP-operator discussions; performance discussion covers 2016–17). Later capacities/loads may differ (see the SIEL conflict, §7).
6. **QUAL2Kw Surat study** (Patel & Jariwala 2024, DOI 10.26480/wcm.02.2024.217.226): 22.39 km Kamrej–Causeway stretch, 21 sub-reaches; the 7 villages along a 15 km reach upstream of the weir generate 5,200 m3/day (5.2 MLD) combined effluent from identified and non-identified sources — mostly domestic/agricultural, not industrial, so it is context only, not a row. Reach 21 (21.23°N, 72.82°E) has the maximum BOD load-carrying capacity, 2,057.7 kg/day; DO 4 mg/l is maintainable if BOD from all sources ≤10 mg/l.
7. **NGT OA 50/2018 (WZ)** (Nav Yuva Sangathan vs Secretary, Narmada Water Resources Dept, Gujarat — Tapi at Surat: illegal dumping, dredging, illegal discharge of effluents, construction in the floodplain, no blue/red line demarcation; orders 16 Jul 2020, 22 Feb 2021) carries no per-unit effluent figure — context for this file, not a row.
8. **Files not retrievable in this session:** the Gujarat Tapi Revised Action Plan Table 2 (industries in the watershed, p.19) was not retrievable in full text beyond the executive summary (Docslib download page only) — the summary's "no discharge" claim is what is cited. The ONGC Hazira EC compliance PDF (ongcindia.com) could not be downloaded via curl — figures rely on the indexed text from search results. The AMNS Dec 2023 compliance PDF (amns.in) likewise could not be downloaded — the URL in the row is the canonical forward-slash form of a backslash-corrupted URL returned by search; the GFM Review article is the cited AMNS source for the ₹273 crore ZLD investment. The Reliance EAC minutes (Feb 2017) PDF could not be downloaded via curl (environmentclearance.nic.in) — the generation/cap figures from it rely on the indexed text from search results.
9. **Overpass API queries for creek geometries returned 406 errors**; creek drainage rests on the published book/flood-paper statements, not on OSM geometry.
10. **Surat diamond-processing units** have no published effluent volume and are covered in principle by the scattered-units aggregate row, not separately rowed.

## 10. Coordinates

Geocoded with Nominatim, 28 Nov 2026; full responses in `raw_geocode.json` and `raw_geocode2.json` (kept in this directory). Industrial points found: MIDC Jalgaon (20.9858075N, 75.5929140E), KRIBHCO Hazira Power Station (21.1663206N, 72.7050975E), Kawas Thermal Power Station (21.1699353N, 72.6869400E), GIDC Pandesara (21.1309425N, 72.8527376E) and GIDC Sachin (21.0784100N, 72.8732190E). No Nominatim hits: Burhanpur Textile Ltd, Naval Singh Sahakari Shakkar Karkhana, Deepnagar, Bhusawal Thermal Power Station, the five CETPs by name, Umbhel, Reliance Hazira, Mora, AM/NS Hazira, ONGC Hazira — those rows use the town/GIDC/village point and say so in `coord_status`. ONGC Hazira uses the coordinates published for the complex (21.157870N, 72.730929E, Wikipedia infobox) and says so. All coordinates were checked to lie within the Tapi basin bounds (lat 20.5–22.0, lon 72–77) by the build script.

## 11. Sources (full list)

- MPPCB — Proposed Action Plan for Rejuvenation of Tapti River Polluted Stretch (Nepa Nagar to Burhanpur), 21 May 2019 (NGT OA 673/2018) — https://www.scribd.com/document/735740167/Tapti-River-Action-Plan-21-05-19-Final (Scribd copy; the MPPCB PDF itself was not retrievable in this session)
- MPCB — Consent to Operate, Maharashtra State Power Generation Co. Ltd. (Units 2 & 3), Bhusawal TPS, Deepnagar, 19 Oct 2012 — https://www.mpcb.gov.in/sites/default/files/envtdata/demoCMS/php/consentpdf/Consent_2012-10-19-15-07.pdf — in `raw/`
- Mahagenco — EC compliance, Bhusawal 1×660 MW, Jul–Dec 2025 — https://www.mahagenco.in/clearance_pdf/EC Compliance (660 MW) Jul-25 to Dec-25_20260205195345635.pdf
- ACS College, Yawal — UGC minor research project, "Effect of Waste Water and Ash of Thermal Power Station on … River Tapi at Bhusawal" (Jul 2014) — https://acscollegeyawal.org/wp-content/uploads/2021/09/Report-MRP_SMS.pdf
- Vaishnav (2026) — MIDC Jalgaon wastewater study, J. Research & Development 18(7) — http://zenodo.org/records/21927776/files/180703.pdf?download=1
- Bansal et al. — "Are SDGs a Myth? Industrial Development and Water Pollution in India" (ebrary), ch. "Environmental infrastructure for industrial effluents" (CETP Table 10.2) — https://ebrary.net/338209/engineering/environmental_infrastructure_industrial_effluents ; ch. "Water quality in the Tapi River" — https://ebrary.net/338203/engineering/water_quality_tapi_river
- Government of Gujarat / GPCB — Gujarat Monthly Progress Report, Nov 2021 (NGT OA 673/2018) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/35_Gujarat - MPR November 2021.pdf — in `raw/`
- Government of Maharashtra / MPCB — Maharashtra Monthly Progress Report, Sep 2021 (NGT OA 673/2018) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/24_Maharashtra - MPR September-21.pdf — in `raw/`
- GPCB — Revised Action Plan of River Tapi (Priority-IV, Khadod–Surat) — https://docslib.org/download/6165957/revised-action-plan-of-river-tapi-as (executive summary only retrievable; full PDF not obtained)
- CPCB — Action Plan for Critically Polluted Area, Surat (CEPI) — https://cpcb.gov.in/industrial_pollution/New_Action_Plans/Surat.pdf — in `raw/`
- Reliance Industries Ltd — Half-yearly EC compliance report, Hazira Manufacturing Division, Oct 2024–Mar 2025 (filed 14–17 May 2025) — https://www.ril.com/sites/default/files/2025-06/HMD.pdf — in `raw/` (PDF + extracted text)
- MoEFCC EAC minutes, Reliance Hazira expansion, Feb 2017 — http://environmentclearance.nic.in/writereaddata/Form-1A/Minutes/010320173QJVQR6U19theEACMinutesofmeeting.pdf (PDF not downloadable via curl in this session; figures from indexed text)
- AM/NS India — EC/CRZ compliance status, captive jetty expansion, Dec 2023 — https://www.amns.in/storage/statutory-documents/December2023/Mw1dgrrNgBaNVA8fZxAV.pdf (PDF not downloadable via curl in this session)
- GFM Review — "AM/NS India to invest Rs 273 crore on zero liquid discharge at Hazira" (c. 2022) — https://www.gfmreview.com/banking/am-ns-india-to-invest-rs-273-crore-on-zero-liquid-discharge-at-hazira
- ONGC — Six-monthly EC compliance status, Hazira Gas Processing Complex expansion, Oct 2022–Mar 2023 (letter 21 Aug 2023) — https://ongcindia.com/documents/77751/2660534/Sept-22toMarch23.pdf/ec4623a7-90a2-eaab-486c-fd22b6e1ea0c (PDF not downloadable via curl in this session; figures from indexed text)
- Nagar (2008) — "Water management of HWP - Hazira" (KRIBHCO + HWP Hazira), OPENWAC-2008 — https://www.osti.gov/etdeweb/biblio/21165031
- NTPC — "NTPC and GE Gas Power sign MoU … hydrogen co-firing … Kawas", 6 Oct 2022 — https://ntpc.co.in/media/press-releases/ntpc-and-ge-gas-power-sign-mou-demonstrating-hydrogen-co-firing-gas-turbines
- Gadhia, Surana & Ansari (2012) — "Seasonal Variations in Physico-Chemical Characteristics of Tapi Estuary in Hazira Industrial Area", Our Nature 10: 249–257 — https://www.nepjol.info/index.php/ON/article/view/7811/6373
- Patel & Jariwala (2024) — QUAL2Kw assimilative-capacity study, Surat stretch, Water Conservation and Management — https://www.watconman.org/wcm-02-2024-217-226/
- NGT OA 50/2018 (WZ), Nav Yuva Sangathan vs Secretary, Narmada Water Resources Dept (Gujarat) — https://indiankanoon.org/doc/17116114/
- Orient. J. Chem. 10(3), c. 1994 — pollution studies on untreated effluents near National Newsprint and Paper Mills, Nepanagar — https://www.orientjchem.org/vol10no3/pollution-studies-on-untreated-effluents-near-national-newsprint-and-paper-mill-nepa-nagar-on-seedlings-germination-scenario/
- Ministry of Heavy Industries — Nepa Limited — https://heavyindustries.gov.in/en/nepa-limited ; Nepa production halt, 18 Oct 2026 — https://paper.industry-report.net/2026/10/18/nepa-limited-nepanagar-newsprint-production-halted-coal-shortage/
- MPCB — Tapi river water-quality tables (Bhusawal u/s, Ajnad, Ubad) — https://mpcb.gov.in/sites/default/files/Establishment%20of%20MPCB/Seniority%20list/2014/Tapi%20river.pdf
- Wikipedia — Mindhola River (mouth at Danti, Arabian Sea / Gulf of Cambay) ; Hazira Gas Processing Complex (plant coordinates 21.157870N, 72.730929E)

## 12. Files in this directory

- `industries.csv` — 22 rows, generated by `build_industries.py` (header byte-identical to Mahanadi's).
- `build_industries.py` — reproducible build script (rows embedded; runs `python3 build_industries.py`).
- `industries_NOTES.md` — this file.
- `geocode.py`, `geocode2.py` — Nominatim geocoding scripts.
- `raw_geocode.json`, `raw_geocode2.json` — full Nominatim responses.
- `raw/`:
  - `reliance_hazira_hyc_oct24-mar25.pdf` (13.5 MB) + `reliance_hyc.txt` (pdftotext extraction)
  - `cepi_action_plan_surat_cpcb.pdf` (260 KB) + `cepi_surat.txt`
  - `gujarat_mpr_nov2021.pdf` (2.5 MB) + `gujarat_mpr.txt`
  - `maharashtra_mpr_sep2021.pdf` (1.5 MB)
  - `bhusawal_tps_consent_oct2012.pdf` (463 KB)
  - The EAC minutes (Reliance, Feb 2017), ONGC Hazira EC compliance and AMNS Dec 2023 compliance PDFs could NOT be downloaded via curl in this session (see §9.8) and are therefore NOT in `raw/`; their figures are cited from indexed text and flagged as such.

## 13. Verification

- Header `cmp` against `data/mahanadi/industries.csv`: byte-identical.
- `python3 build_industries.py`: 22 rows written, 1 with `effluent_mld`.
- CSV re-parsed with Python `csv` module: 22 data rows; exactly 1 non-blank `effluent_mld` (44.702, Reliance HMD); every row has `source_name` + `source_url` + `as_of` + `notes` + `coord_status`; all latitudes 20.5–22.0 and longitudes 72–77.
- No basin total is summed or claimed anywhere in this file or in `industries.csv`.
