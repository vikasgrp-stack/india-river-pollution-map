Copied into the repo research_notes/ on 2026-11-29 — s.advitya

# Industries and slaughterhouses near water bodies — data-availability research

- **Author:** s.advitya
- **Date:** 2026-11-28
- **For:** India River Pollution Map (vikasgrp-stack/india-river-pollution-map)
- **Question asked:** can we map polluting industries and slaughterhouses near water bodies across India?
- **User's condition:** the theme only proceeds if the data genuinely covers all of India AND we can tell whether each site sits near a water body.

## Verdict: PARTIAL — do not build the all-India layer; a Ganga + Yamuna basin pilot is possible, if the unit list can be obtained

- **All-India industries layer: NO-GO.** There is no public, all-India, unit-level list of polluting industries with locations. CPCB's annual GPI inspection covers only the Ganga and Yamuna basins (7 states/UTs). State pollution control board consent data is fragmented across 28 boards with no national consolidation and no coordinates.
- **Slaughterhouses as a standalone national layer: NO-GO.** No consolidated list with locations exists. The only public sources are state-level counts (Livestock Census, FSSAI) and a one-by-one licence lookup (FoSCoS) with no bulk download and no coordinates. The unlicensed majority is not counted anywhere.
- **Ganga + Yamuna basin pilot: POSSIBLE, conditional.** A defined, annually inspected universe exists — 3,703 GPIs assessed in 2025 (1,296 Ganga basin, 2,407 Yamuna basin) — with sector and compliance aggregates published. The blocker is the unit-level list (names, addresses): it is not in the public report. It lives in CPCB's GPI portal (public access not verified) or is obtainable by RTI. The smallest defined start is the 95 slaughter-house GPIs in the two basins.
- **The "near a water body" test itself is feasible** — the repo has river lines, OSM waterways work, ISRO has water-body data — but it can only run once unit coordinates exist. The blocker is the unit list, not the proximity method.

## 1. CPCB Grossly Polluting Industries (GPI) — what exists

**Definition (CPCB direction, 6 May 2024):** a GPI is an industrial unit with the potential to discharge 100 kg/day BOD load and/or handling hazardous chemicals under the Manufacture, Storage and Import of Hazardous Chemical Rules 1989. In the Ganga/Yamuna basin the sectors are Chemical (pharmaceuticals, organic, inorganic, fertilizers, refinery, pesticides), Distillery, Sugar, Pulp & Paper, Textile, Dyeing, Bleaching, Slaughter House, Tannery, Food & Dairy, and Others. The basin states are Uttarakhand, Haryana, NCT-Delhi, Uttar Pradesh, Bihar, Jharkhand and West Bengal.

**Annual inspection (since 2017, under Namami Gange):** CPCB inspects GPIs every year through third-party technical institutes, with reports submitted through mobile apps/web portals. SPCBs must act within 15 days and upload action to the CPCB GPI portal. Inspectors check consent-to-operate compliance, sample ETP inlets/outlets, measure flow, pH, BOD, COD, TSS and TDS, verify OCEMS connectivity, and — importantly for this theme — **examine recipient drains and water bodies** and groundwater. So per-unit receiving-water information exists in the inspection system; it is just not published in the public report.

**2025 inspection cycle (PIB release, 13 October 2026):** 3,703 GPIs assessed — 1,296 in the Ganga basin and 2,407 in the Yamuna basin — across 113 districts in 6 states and 1 UT, with potential discharge into 46 tributaries and sub-tributaries. Compliance rose from 39% in 2017 to 70% in 2025 (Ganga basin 86%). Operational GPIs stood at 3,154 in 2025 (888 in 2017). BOD load fell from 26 TPD to 12.02 TPD overall (Ganga basin 26 to 7.16 TPD, a 72.46% reduction); effluent discharge fell from 349 MLD to 274.88 MLD. 25 technical institutes took part in 2025; 40 nominated for 2026.

**2023 cycle (CPCB direction):** 3,186 GPIs inspected February–July 2023; closure directions issued to 539 (474 found self-closed, 65 non-complying).

**What CPCB publishes:**
- The annual report, *"Annual Activities under the Namami Gange Programme during 2025-26"* (PROBES/151/2026-27, on cpcb.gov.in): sector-wise and state-wise aggregate tables, CETP analysis, STP and drain monitoring. **No unit-level GPI list.** Its appendices are bio-monitoring locations with coordinates, not industry lists. Checked 2026-11-28.
- CPCB directions page (cpcb.nic.in/cpcb-directions-5ep.php): closure directions, show-cause notices and environmental compensation orders, with unit names. Unit-level, but **only for violators**, and no coordinates.
- A 2011 Central Information Commission decision records CPCB stating the GPI list was at cpcb.nic.in/gpi.pdf. That single-PDF list is not how the data is published now; the current site publishes the annual inspection report with aggregates only.

**The GPI portal (https://cpcbinspection.co.in/gpi/):** named in CPCB's direction as the place SPCBs upload inspection actions. It appears to be a regulator upload portal, not a public data download. A text fetch of the URL failed from this environment, so public access could not be verified. **This needs a live-browser check** — it is the single most important open question for the pilot.

**The "17 categories" (OCEMS):** separately, CPCB directs 17 categories of highly polluting industries (chlor-alkali, pesticide, pharmaceutical, petrochemical, dye and dye intermediates, fertilizer, oil refinery, inorganic and organic chemicals, and others) to install Online Continuous Effluent/Emission Monitoring Systems, with data going to cems.cpcb.gov.in (industry login) and CPCB's IRTDMS dashboard. No public unit-level list. CPCB inspected 271 such industries in 2019–21; 104 were found non-complying (PIB).

## 2. State pollution control board data — patchy by design

- Consent to Establish / Consent to Operate is issued by the SPCBs/PCCs, not CPCB. There are 28 SPCBs and 8 PCCs, each with its own portal and format.
- National scale (CPCB via PIB): 5,26,691 operational units (Red, Orange and Green categories) in the country. That is the total regulated universe — far larger than the GPI subset, and no consolidated list of it exists publicly.
- Samples of what individual boards publish (checked 2026-11-28):
  - **Maharashtra (MPCB):** consent meeting indexes as spreadsheets, with industry name and address, meeting by meeting — not a consolidated list.
  - **Puducherry PCC:** NOC/consent lists as PDFs, with industry name, address and commune — one small UT, one format.
  - **Uttar Pradesh (UPPCB):** publishes the sector classification (Red/Orange/Green/White lists) — a list of *sectors*, not units. No public unit-level list found.
- Conclusion: SPCB data can fill gaps state by state, but it cannot be the backbone of an all-India layer. Any SPCB-based build would be a state-by-state collection effort with different formats, no coordinates, and uneven freshness.

## 3. Slaughterhouses — locations and licensing

**There is no consolidated list of slaughterhouses with locations.** What exists:

- **FSSAI licensed slaughterhouses:** 719 state licences + 155 central licences = 874, per FSSAI via a PIB release (2019). State-wise counts only, no names or addresses in that release.
- **FSSAI Food Licensing and Registration System (FLRS):** 7,788 licences/registrations issued for slaughterhouses (Lok Sabha answer, 1 August 2017). This is a different count from the 874: FLRS registrations include small meat shops, not just abattoirs. State-wise counts only.
- **FoSCoS FBO Search (foscos.fssai.gov.in):** public, no login. Search by licence/registration number, company name, state and district. Returns the operator name, registered address, licence type, kind of business and status. **Limits:** one lookup at a time, captcha on every search, no bulk download, no coordinates, and no slaughterhouse-only filter. It can verify a known unit; it cannot produce a list.
- **20th Livestock Census 2019 (DAHD):** 239,812 registered + 65,376 unregistered = 305,188 "slaughter houses" (state-wise counts, annexed to a Lok Sabha answer of 11 August 2026). **Caution:** the census house-listing schedule counts "slaughter houses / butcher shops" together, so this is not a count of abattoirs — it includes small butcher shops. State counts only, no names or addresses.
- **APEDA:** 76 approved export abattoirs-cum-meat-processing plants (2017, state counts only).
- **Unlicensed units:** the Department of Animal Husbandry & Dairying states it does not estimate the number of unlicensed slaughterhouses, and enforcement data sits with state governments, local authorities and municipalities (Lok Sabha answer, 11 August 2026). The unlicensed majority is therefore unmapped and unmappable from central data.
- **Standards (not a list):** CPCB has notified discharge standards for slaughterhouses, meat processing units and seafood under the Environment (Protection) Act 1986; BIS standard IS 4393:2016 gives basic requirements for an abattoir; the Prevention of Cruelty to Animals (Slaughter House) Rules 2001 set the operating rules.

**Slaughterhouses inside the GPI system (the mappable subset):** the CPCB annual report records 95 slaughter-house GPIs in 2025 — 35 in the Ganga main stem and 60 in the Yamuna main stem — of which 65 were operational (23 Ganga, 42 Yamuna). Sector reports for slaughterhouses are compiled by Jamia Millia Islamia (JMI) for CPCB. These 95 units are inspected annually, and their compliance is recorded — but, as with all GPIs, their names and addresses are not in the public report.

## 4. The "near a water body" test — feasible, but only after coordinates exist

- **Repo river lines:** the repo has river geometry for its 5 rivers, but the Ganga line is known to be wrong at Fatua (~11 km off) and Munger (~3.6 km off) — see the drains audit. Proximity measured against the repo line alone would be unreliable there until the line is corrected.
- **OSM waterways:** the OSM API map call works from this environment (used in the Ganga drains audit); waterway ways carry names and types (river, stream, drain, canal). Distance from a unit to the nearest OSM waterway is computable.
- **ISRO water bodies:** the Water Bodies Information System (WBIS) on Bhuvan and the First Census of Water Bodies (24,24,540 bodies, 2023) give water-body locations, but WBIS covers 12,500+ larger bodies — small ponds and tanks are under-represented.
- **Inspection data:** the GPI inspection methodology already records recipient drains and water bodies per unit, so the "which water body does it discharge to" field exists in the source system.
- A defensible "near" threshold (for example within 1 km of a waterway) has not been set; it should be decided and stated before any build, not assumed. And no coordinate may be invented: a unit is plotted only where its address geocodes cleanly or its site is visible on satellite, following the same standard as the STP and drains audits (town-centroid where the address is vague, marked as such).

## 5. Verdict against the user's condition

| Condition | Result |
|---|---|
| Data genuinely covers all of India (industries) | **Fail.** GPI inspection covers Ganga + Yamuna basins only. No all-India public unit list. SPCB data is fragmented. |
| Data genuinely covers all of India (slaughterhouses) | **Fail.** Only state-level counts; no consolidated list; unlicensed units uncounted. |
| Can tell whether each site sits near a water body | **Feasible, conditional.** Method exists (OSM + repo lines + ISRO), and inspection records name the receiving water body — but only once unit coordinates exist. |
| **Overall** | **PARTIAL.** Do not build the all-India layer. A Ganga + Yamuna basin pilot is possible if the GPI unit list can be obtained. |

## 6. Build plan — only if the pilot proceeds

1. **Obtain the GPI unit list.** First check whether the GPI portal (https://cpcbinspection.co.in/gpi/) is publicly viewable (needs a live-browser check — a text fetch failed here). If not public, file an RTI with CPCB for the 2025 GPI inventory: unit name, address, sector, district, state, operational/compliance status, receiving drain or river. Fallback: CPCB closure-direction PDFs give violators only — not a basis for a map.
2. **Start with the 95 slaughter-house GPIs** (35 Ganga, 60 Yamuna). Smallest defined set, annually inspected, and the sector with the clearest water-pollution story. Cross-check each against FoSCoS for licence status.
3. **Geocode by address** (OSM Nominatim), verify each pin against town/district and satellite imagery. Where the address only resolves to a town, mark `coord_accuracy` = town-centroid and do not claim a site. No invented coordinates.
4. **Proximity:** distance to the nearest water body from the repo river lines + OSM waterways (+ ISRO WBIS where it covers the site). Record the nearest water body name and the distance. Do not publish a site as "near water" until the repo Ganga line is corrected at Fatua and Munger.
5. **Data files:** `data/industries/` with CSV + GeoJSON in lockstep, same pattern as the river data. Fields: name, town, district, state, sector, gpi (yes/no), status (operational / closed / non-complying), receiving_water, distance_to_water_m, coord_accuracy, coord_source, source, as_of. The repo's existing `data/ganga/industries.geojson` (25 entries, approximate) is the seed to replace, not duplicate.
6. **Publish only what is verified.** Aggregates (state/sector counts, compliance rates) may be shown as context; unit-level pins only for verified units. Gaps stated openly.
7. **If the unit list cannot be obtained** after the portal check and an RTI, park the theme and record the blocker in the backlog. Do not build the layer from SPCB fragments or from the violators-only directions list — that would be a partial map presented as a national one.

## Sources (all government / official, checked 2026-11-28)

- CPCB direction on annual inspection of GPIs 2023-24, F. No. PJ-14011(11)/1/2021-WQM-II-HO-CPCB-HO-Part(1), 6 May 2024 — GPI definition (100 kg/day BOD), basin sectors and states, GPI portal URL. https://cpcb.gov.in/openpdffile-direction.php?id=UHVibGljYXRpb25GaWxlLzQ2MDVfMTcxNTM0Mjk3NF9tZWRpYXBob3RvODQwNy5wZGY=
- CPCB, *Annual Activities under the Namami Gange Programme during 2025-26* (PROBES/151/2026-27) — sector/state aggregate tables; 95 slaughter-house GPIs in 2025 (35 Ganga, 60 Yamuna), 65 operational; appendices are bio-monitoring locations, no GPI unit list. https://cpcb.gov.in/openpdffile.php?id=TGF0ZXN0RmlsZS81MDhfMTc5MzY4NDMzMl9tZWRpYXBob3RvNDEwMi5wZGY=
- PIB (Ministry of Jal Shakti), "Industrial Pollution Abatement: Sustainability through Regulations under Namami Gange", 13 October 2026 — 2025 cycle: 3,703 GPIs (1,296 Ganga, 2,407 Yamuna), 113 districts, compliance 39% → 70%, Ganga basin 86%, BOD 26 → 12.02 TPD. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2322666&reg=48&lang=2
- PIB, 30 March 2017 — 764 GPIs identified along the Ganga and tributaries; inspection and closure figures. https://www.pib.gov.in/PressReleasePage.aspx?PRID=1486125&reg=3&lang=2
- CPCB directions page — closure directions / show-cause notices with unit names. https://cpcb.nic.in/cpcb-directions-5ep.php
- PIB (via FSSAI), licensed slaughter houses — 719 state + 155 central licences. https://www.pib.gov.in/PressReleasePage.aspx?PRID=1576165&reg=3&lang=2
- Lok Sabha Unstarred Q. No. 2614, 1 August 2017 — 7,788 FSSAI licences/registrations for slaughterhouses; regulation rests with municipalities/states. https://sansad.in/getFile/loksabhaquestions/annex/12/AU2614.pdf?source=pqals
- Lok Sabha Unstarred Q. No. 3794, 11 August 2026 (DAHD) — state-wise registered/unregistered slaughter houses per 20th Livestock Census 2019 (239,812 registered, 65,376 unregistered); DAHD does not estimate unlicensed units or maintain slaughter data by licensed/unlicensed premises. https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU3794_IgZl6l.pdf?source=lsapps
- 20th Livestock Census 2019, All India Report (DAHD) — house-listing schedule counts slaughter houses/butcher shops together. https://dn721905.ca.archive.org/0/items/PARI.20th-livestock-census-2019-all-india-report/20th-livestock-census-2019-all-india-report_text.pdf
- Lok Sabha Unstarred Q. No. 5568, 7 April 2017 — APEDA: 76 approved export abattoirs-cum-meat-processing plants (state counts). https://sansad.in/getFile/loksabhaquestions/annex/11/AU5568.pdf?source=pqals
- FSSAI, FoSCoS FAQs (2022) — FBO Search is public, no login; returns name, address, licence type, kind of business, status. https://www.fssai.gov.in/upload/uploadfiles/files/FAQs_Licensing_Registration_26_07_2022.pdf
- BIS, IS 4393:2016 — basic requirements for an abattoir. https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/standard_review/Standard_review/Isdetails?ID=MTEwMzA%3D
- CPCB publications list — includes *An Inventory of Major Polluting Industries in Ganga Basin & their Pollution Control Status* and *National Inventory for Large and Medium Industries* (Vol I & II). https://cpcb.gov.in/publication-details.php?pid=Mg==
- PIB — 5,26,691 operational Red/Orange/Green units nationally; complaints annexures include a factory-wise list of chemical-industry complaints and a slaughter-house/dairy/tannery complaints annexure. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2040036&ui=2&tf=1&pli=1&reg=48&lang=2

## Open checks (not completed in this research)

- Whether https://cpcbinspection.co.in/gpi/ is publicly viewable and whether it offers a downloadable unit list — needs a live-browser check; a text fetch failed here.
- Whether CPCB will release the GPI inventory on RTI — not attempted.
- SPCB-by-SPCB inventory of what each board publishes — sampled only (Maharashtra, Puducherry, Uttar Pradesh).
