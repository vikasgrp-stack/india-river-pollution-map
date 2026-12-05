# Son (Sone) — Industries layer — NOTES

Build date: 28 Nov 2026. Builder: subagent (industries layer), for the all-India river pollution map.
Working directory: `data/son/work/industries/`. The final `data/son/industries.csv` is a copy of the file built here; this file documents the working layer.

## 1. Method

Template: the header is byte-identical to `data/betwa/industries.csv` (same 14 columns, same order, same CRLF line endings — verified with `cmp`). The Tapi/Mahanadi/Betwa conventions were followed throughout:

- Aggregate rows only where a source publishes an aggregate figure; each aggregate row says what it overlaps and warns not to add it.
- Every row carries `source_name` + `source_url` + `as_of`.
- `effluent_mld` is filled ONLY where a source publishes an actual discharge volume. A consented cap, a generation figure, a capacity, a withdrawal, an ash-pond stock or a load is NOT a discharge and is recorded in `effluent_source` labelled by its basis.
- Bases are never blended and no basin total is claimed — no source publishes one.
- Coordinates come from Nominatim town points, except Sasan UMPP and Mahan TPP, where Nominatim returned OSM industrial-landuse polygons (plant-gate). Every fallback is flagged in `coord_status`.
- Conflicts are flagged in the rows and expanded below.

River course used: Amarkantak (Anuppur, MP) → Shahdol → Bansagar Dam → Sidhi → Singrauli/Rihand confluence near Chopan → Dehri-on-Sone → Koilwar → Maner/Danapur (Ganga confluence, Bihar). MP → UP (Sonebhadra) → Jharkhand (Palamu, brief) → Bihar.

## 2. Headline numbers

- **19 rows**: 15 named units + 4 aggregate rows.
  - 10 Singrauli/Sonebhadra thermal-belt units, all routing via the Rihand (see §3): NTPC Vindhyachal, NTPC Singrauli, NTPC Rihand, Sasan UMPP, Mahan (Essar), Anpara A&B, Lanco Anpara C, Obra TPS, Hindalco Renukoot, Aditya Birla Chemicals Renukoot.
  - 5 direct-Son rows: Jaypee Nigrie (via the Gopad), Amarkantak TPS (via Tanki Nallah), MB Power Anuppur (dam on the Son), Orient Paper Mills Amlai (direct), Dalmia DSP Cement Banjari (on the Son).
  - 4 aggregates: Singrauli–Sonebhadra belt; NCL Singrauli coalfield; Son sand mining Aurangabad & Rohtas; Son sand mining Bhojpur & Patna.
- **Rows with an `effluent_mld` figure: 0.** No published actual discharge volume exists for any Son-basin industry in any source read. The sand-mining rows are blank *by nature* (extraction, not effluent); every other row is blank because the volume is unpublished.
- **No basin total** is claimed anywhere. There is nothing to sum: every `effluent_mld` cell is blank.

## 3. The central finding — the load reaches the Son through the Rihand, not the main stem

The Son's industrial story is a routing story. Ten of the fifteen named units sit in the Singrauli (MP) / Sonebhadra (UP) thermal belt, and **none of them discharges to the Son main stem**. Their receiving water is the **Rihand Reservoir (Govind Ballabh Pant Sagar)** and the **Rihand River**, which joins the Son near Chopan. The belt's water pollution is therefore:

- **Ash-pond overflow** — documented as a *routine* discharge only for Anpara (A&B) and Lanco Anpara C, whose shared Belvadah-village dyke overflows into the reservoir (NGT Core Committee, 2015); no volume published for either plant.
- **Ash-dyke breaches** — three in 14 months: Essar Mahan 07.08.2019 (>1 lakh tonne fly ash, ~50 ha, damage assessed Rs 7.35 crore), NTPC Vindhyachal 06.10.2019 (~35 lakh tonnes fly ash to the reservoir per the petition, damage assessed Rs 104 crore), Sasan UMPP 10.04.2020 (6 killed, slurry to the reservoir via a nallah). Plus Amarkantak TPS's Chachai breach 11.02.2022, which is the one breach that reached the **Son main stem directly** (Tanki Nallah, ~1.5 km).
- **Chemical effluent via Dongia Nallah** — Aditya Birla Chemicals (chlor-alkali) at Renukoot; reservoir mercury 0.01 ppm at its outfall, effluent pH 10.9 (Core Committee). Hindalco Renukoot's ZLD status is *contested* (see §5).

The two genuine main-stem dischargers are upstream in MP and much smaller: **Orient Paper Mills, Amlai** (effluent directly to the Son; Hg/Cd above BIS limits in 2014–15 sampling) and **Amarkantak TPS, Chachai** (ash-pond seepage/breach via Tanki Nallah). Jaypee Nigrie is the one Singrauli plant that belongs to neither group: it draws from the **Gopad River**, a direct Son tributary, and must not be routed via the Rihand.

Every row's `drain_name` states its route explicitly, so the map cannot be misread as showing ten plants discharging into the Son at Singrauli.

## 4. Drainage chains

- **Rihand Reservoir → Rihand River → Son River** (Vindhyachal, Singrauli STPP, Rihand STPP, Sasan UMPP, Mahan, Anpara A&B, Anpara C, Obra TPS, Hindalco Renukoot, Aditya Birla Chemicals Renukoot, and both the belt and NCL aggregates). The Rihand joins the Son near Chopan, Sonbhadra. The reservoir is also the belt's drinking-water source — which is why the NGT docket (OA 164/2018) treats ash-pond overflow as a drinking-water issue, not just a river issue.
- **Gopad River → Son River** (Jaypee Nigrie, Nigrie). The Gopad is a direct Son tributary; the plant draws 42 MCM/yr from it under a WRD permit.
- **Tanki Nallah → Son River** (Amarkantak TPS, Chachai). ~1.5 km from ash dyke to river.
- **Son River, direct** (MB Power Anuppur — dam on the Son at Jaithari; Orient Paper Mills Amlai — mill on the riverbank; Dalmia DSP Cement Banjari — plant on the river at Banjari; both sand-mining aggregates — riverbed extraction).
- **Dongia Nallah → Rihand Reservoir** (Hindalco Renukoot, Aditya Birla Chemicals Renukoot) — the sub-route within the Rihand chain for the two Renukoot chemical/metals units.

## 5. The ZLD / AWRS claims — recorded as claims and disputes, not facts

- **Anpara (A&B) + Anpara C**: the Core Committee's 2015 recommendation was that ash-pond overflow discharge to the reservoir would stop once ash-water recirculation systems (AWRS) were commissioned. The 2020 filing says Anpara C's AWRS "has been constructed" and A&B's was "under advanced stage of completion". Whether either AWRS actually stopped the overflow after 2020 is **unpublished** — the rows record the plan, not the outcome.
- **Hindalco Renukoot**: the NGT Joint Committee recommended Rs 1,36,80,000 environmental compensation for "not achieving the prescribed ZLD conditions and discharging untreated sewage into the environment". Hindalco's filed objections state it "has not discharged untreated industrial effluent or sewage outside its premises" and that the committee's observations are unsupported by site evidence. The Core Committee (Feb 2018) separately noted a "zero waste discharge initiative though no such action plan could be obtained". The dispute is recorded in the row; it is not resolved here, and no volume is attached to either side.
- **Obra TPS**: the 2016 EIA supplementary information was *required* to provide a water balance "to fulfill Zero Liquid Discharge" — a design requirement imposed on the expansion, not a measured discharge and not evidence the operating plant achieves ZLD.
- **Amarkantak TPS**: the CTO requires AWRS ensuring "100% recirculation of ash-dyke overflow", and NGT (21.03.2023) directed no discharge of ash-pond wastewater/seepage into Tanki Nallah plus a permanent concrete check dam on it. The Feb 2022 breach shows the requirement was not being met at that date.
- **NTPC plants**: NTPC publishes half-yearly EC compliance reports and environmental statements (Form V) for Vindhyachal, Singrauli and Rihand on ntpc.co.in, but **no discharge volume was extracted from them in this build** — the reports were located, not parsed, and no figure from them is asserted. If a later builder parses a Form V effluent-generation table, it must be labelled *generation*, not discharge, and must not be summed with anything else.

## 6. The numbers that exist — and why none of them is a discharge

| Figure | Basis | Where recorded |
|---|---|---|
| Jaypee Nigrie 42 MCM/yr from the Gopad | Permitted WITHDRAWAL (MP WRD) | Nigrie row, `effluent_source` |
| Sasan expansion 47 cusec from GBP Sagar | Proposed WITHDRAWAL (EAC minutes 2014; expansion unbuilt) | Sasan row, `effluent_source` |
| Amarkantak replacement ~11,760 KLD from Suthna Reservoir + Sone | Proposed WITHDRAWAL (PFR 2019) | Amarkantak row, `effluent_source` |
| NTPC Singrauli pond ash 76.457 MMT; Rihand 39.469 MMT (30.06.2021) | STOCK in ash ponds | Singrauli / Rihand rows |
| Accumulated fly ash at respondent TPPs 1,670.602 MMT (31.12.2021) | STOCK (NGT order 18.01.2022) | Belt aggregate row |
| OPM Grade-II untreated effluent 31,860 m³/day (~31.9 MLD) | 1988 GENERATION (IPPTA case study) | OPM row, `effluent_source` |
| Essar breach >1 lakh tonne; Vindhyachal breach ~35 lakh tonnes (petition) | BREACH spill, one-off | Mahan / Vindhyachal rows |
| Hindalco CTO authorises ETP discharge | AUTHORISATION, quantity unstated | Hindalco row |
| Bihar statewide: 983 water-polluting industries, ~112.33 MLD effluent generated (Bihar MPR Sep 2025) | STATEWIDE generation, not a Son figure | NOTES §8 only — NOT a row |

None of these is an `effluent_mld`. The biggest *named* water number attached to any Son-basin unit is Jaypee Nigrie's 42 MCM/yr permitted withdrawal from the Gopad (~115 MLD average — arithmetic, labelled as a withdrawal in the row).

## 7. Sand mining — the Son's second industry

Sand mining is the Son's most-litigated industry after the thermal belt, and it produces no effluent, so both sand rows carry blank `effluent_mld` by nature:

- **Aurangabad & Rohtas**: CPCB committee report 27.07.2020 (NGT OA 513/2019, Mohd. Imran Khan Kadri vs State of Bihar). Lessee M/s Aditya Multicon Pvt Ltd (leases extended to 31.10.2020). Illegal mining near Kesao ghat (HEMM footprints, kutcha pavement built inside the river), extraction below/near the pillars of the Son bridge, and digging to 50 ft against a 3 m permitted depth (the 50-ft figure is from the Bhojpur case, same river, same practice).
- **Bhojpur & Patna**: NGT order 29.07.2019 (Anil Kumar Rai) — M/s Broadson Commodities Pvt. Ltd. mining the Sone riverbed in Bhojpur, 50 ft depth vs 3 m permitted, temporary bridges over the river, falling groundwater. NGT suo-motu order 05.02.2024 — large-scale illegal mining in Patna, Bhojpur, Rohtas, Aurangabad, Saran and Vaishali; 20 arrested, 40 boats seized (Dec 2023); the syndicate had attacked and killed police officials. A Dec 2025 Patna raid near Mahabalipur Canal fined operators Rs 36 lakh. NGT OA 1184/2024 links Son sand mining to Gangetic dolphin habitat.
- No extraction volume (tonnes/yr) is published in the material read for any ghat; none is estimated here.

## 8. What the MPRs do and do not contain

- **Bihar MPR Sep 2025** (§III, in `raw/bihar_mpr_sep2025.pdf` + `.txt`): statewide only — 14,094 industries in Bihar, 983 water-polluting (878 + 105 GPIs), ~112.33 MLD effluent generated statewide, 814 units with ETPs totalling ~171.36 MLD, 69 non-complying industries, no operational CETP in the state, 1 CETP proposed at Hajipur. **No Sone-specific industry table, no Dehri/Koilwar industry figure.** The statewide 112.33 MLD must NOT be used as a Son load. The MPR's Sone content is STP-side (Dehri-on-Sone 21 MLD STP under construction, 12% progress, due Jul 2026) and drain-side (Arwal/Koilwar/Maner drains, domestic) — for the drains/STP workers, not this file.
- **MP MPRs**: the Feb 2024 MP MPR (checked by the Betwa worker) is statewide only (1,847 water-polluting industries, ~531.8 MLD generated statewide) with no Son figure. No MP MPR with a Son industrial table was found.
- **MPPCB Sone Action Plan (Shahdol RO, 2019)**: covers the Anuppur–Shahdol stretch (Cholna to Devlond/Bansagar, ~209 km). It names Orient Paper Mill (intake well on the Sone) and the M.B. Power dam at Jaithari, and lists the Sone's tributaries (Kewai, Tipan, Surfa, Mudna, Johila, Chandas) and Shahdol-city nallahs (Ghattan, Nargadha, Gaibuda, Bagaiha, Taki) joining via the Mudna. It does **not** publish a per-industry effluent table in the passages read. See §10 for the retrieval caveat.
- **Jharkhand**: no JSPCB/MPR industrial table for the Son's Palamu stretch (Daltonganj) was found. See §9.4.

## 9. Exclusions — deliberately NOT rowed

1. **Satna / Maihar / Rewa cement belt (Prism Johnson, Birla Corp, Maihar Cement, KJS Cement, Jaypee Rewa)** — these plants are in the **Tamsa** (Satna/Maihar) and **Tons** (Rewa) basins, which join the Ganga directly, not the Son. Excluding them is a routing decision, not an oversight; a builder who rows them into a Son file would be wrong.
2. **Rohtas Industries, Dalmianagar (Dehri-on-Sone)** — the old Dalmianagar industrial complex (cement, paper, sugar, vanaspati) has been closed since the mid-1980s. A closed complex is not a current discharger; it is noted here only. Its successor on the river is the operating Dalmia DSP plant at Banjari, which IS rowed.
3. **Daltonganj (Medininagar) industrial area, Palamu** — ~100 small/medium units on ~14 acres, no large-scale industry (jharkhandonline.in profile); the town sits on the **North Koel**, a Son tributary, not the Son itself. No unit is named in any source read and no discharge figure exists. Not rowed; if the Palamu District Environment Plan (NGT OA 360/2018) is later read and names a unit with a Koel route, it can be added as a tributary row.
4. **Churcha coal mine acid-mine-drainage study (EJAET 2015)** — cited in some Singrauli literature searches, but Churcha is an SECL mine in the **Hasdeo basin, Chhattisgarh**, not the Son. Deliberately not used; the NCL row says so explicitly.
5. **Ankleshwar / Narmada chemical belt** — sometimes confused with the Son in keyword searches; different river, not rowed.
6. **Obra's 2x660 MW Obra C units as a separate row** — they are an extension of the same Obra TPS site; rowed once, as one plant.
7. **NTPC Vindhyachal's CO₂-to-methanol plant (10 TPD)** — a carbon-utilisation pilot, not a water discharger; not rowed.
8. **Thermal plants outside the basin sometimes attributed to it** — e.g. plants on the Tons or in the Korba (Hasdeo) belt. None rowed without a verified Son/Rihand/Gopad route.

## 10. Retrieval caveats (what was NOT read in full)

1. **MPPCB Sone Action Plan PDF could not be downloaded from this VM** (curl HTTP 000, twice, 28 Nov 2026 — the same failure the Betwa worker hit with the MPPCB Betwa PDF). The plan's table of contents and substantive passages (OPM intake, M.B. Power dam, tributary/nallah lists, WQ status "A" grade at Sidhi entry) were read from the search index. The `source_url` is the canonical MPPCB URL. If a later builder downloads the PDF, check it for a per-industry table — none appears in the indexed passages, but the annexures were not visible.
2. **NTPC half-yearly EC compliance reports / Form V environmental statements** (Vindhyachal, Singrauli, Rihand) were located on ntpc.co.in but not parsed in this build. They are the most likely place a future per-plant effluent-generation figure exists. Any figure taken from them must be labelled *generation* (Form V reports generation, not river discharge) and must never be summed into a basin total.
3. **Hindalco's CTO quantity**: the affidavit quotes the CTO's authorisation but the quantity, if any, is in the CTO document itself, which was not retrieved. The row records the authorisation without a number.
4. **CPCB Core Committee final report** — quoted via the Fluoride Action Network summary and NGT filings; the full report was not retrieved. The Dongia Nallah pH 10.9 and >3,000-acre ash-pond findings come from those secondary quotations and are labelled as such in the rows.
5. **Bihar MPR annexures** (Annexure-11, the 69 non-complying industries list) — the MPR PDF in `raw/` is 20 pages and the annexures are referenced but not included in the downloaded copy; whether any of the 69 sits on the Sone is therefore unverified.

## 11. Coordinates

Geocoded with Nominatim, 28 Nov 2026; full responses in `raw/geocode_raw.json` and `raw/geocode2_raw.json` (kept in this directory). Plant-gate points (OSM industrial landuse polygons): Sasan UMPP (23.9713628N, 82.6256496E), Mahan TPP (24.0062974N, 82.4086365E). Town points: Waidhan (24.2048552N, 82.6428870E), Shakti Nagar (24.1229471N, 82.7045864E), Rihand Nagar (24.0247746N, 82.8164880E), Anpara (24.2055078N, 82.7715236E), Obra (24.4676117N, 82.9932634E), Renukoot (24.2032305N, 83.0400348E), Nigrie (24.1512150N, 81.9166754E), Chachai (23.1643430N, 81.6565738E), Jaithari (23.0431285N, 81.7956590E), Amlai (23.1756232N, 81.5740653E), Banjari (24.6749095N, 83.9925651E), Aurangabad (Bihar) (24.8033201N, 84.4110198E), Koilwar (25.5801196N, 84.7572565E). No Nominatim hit for "Anpara" as a bare query in the first pass (the qualified "Anpara, Sonbhadra" hit); "Rihandnagar" and "Shaktinagar" as bare names returned no hit and were resolved via "Rihand Nagar" (KV Rihand Nagar) and "Shakti Nagar" (station). The Singrauli query returned the district polygon (24.2431343N, 82.3827672E), which was NOT used for any row. All coordinates were checked to lie within the Son basin bounds (lat 22.5–26.5, lon 80.5–85.5) by the build script.

## 12. Sources (full list)

- NGT — Ashwani Kumar Dubey vs UoI, OA 164/2018, order 14.07.2020 — https://indiankanoon.org/doc/118344773/
- NGT — OA 164/2018 and connected matters, order 18.01.2022 — https://www.scribd.com/document/964499834/NGT-Order-Dated-18-01-2022
- Supreme Court — Singrauli STPP vs Ashwani Kumar Dubey, Civil Appeal 3856/2022, 2023 INSC 618 — https://indiankanoon.org/doc/108326531/
- Supreme Court — Hindalco (Renukoot) vs Ashwani Kumar Dubey, Civil Appeals 15-16/2020, order 04.07.2023 — https://indiankanoon.org/doc/18692273/
- Hindalco (Renukoot) — Objections to Joint Committee Report 11.01.2022, NGT OA 164/2018 — https://www.greentribunal.gov.in/sites/default/files/news_updates/Objections%20filed%20by%20Hindalco%20Industries%20in%20OA%20NO%20164%20of%202018%20%28Ashwani%20Kumar%20Dubey%20Vs.%20UOI%20%26%20Ors.%29.pdf
- NGT OA 164/2018 I.A. (Core Committee recommendations, Anpara ash-pond overflow) — https://www.livelaw.in/pdf_upload/pdf_upload-369232.pdf
- CPCB Core Committee final report, via Fluoride Action Network — https://fluoridealert.org/news/report-lists-damage-to-rihand-reservoir/
- CREA — Ash dyke breach in Singrauli (Apr 2020) — https://energyandcleanair.org/ash-dyke-breach-in-singrauli-a-repetitive-phenomena-causing-havoc-to-public-health/
- SANDRP — Singrauli Fly Ash Dam Breach (12 Apr 2020) — https://sandrp.in/2020/04/12/singruali-fly-ash-dam-breach-who-regulates-these-dams-in-india/comment-page-1/
- ASAR — Lest We Forget: coal ash accidents Aug 2019–May 2021 (Jul 2021) — https://asar.co.in/wp-content/uploads/2025/06/Lest-We-Forget.pdf ; IDR excerpt — https://idronline.org/ground-up-stories/fly-ash-accident-from-a-power-plant-destroys-farmers-crops/
- Carbon Copy — CPCB–IIT Roorkee fines (NTPC Rs 104 cr, Essar Rs 7.35 cr) — https://www.carboncopy.info/ntpc-essar-power-slapped-with-huge-fines-over-twin-ash-dyke-breaches-in-singrauli
- LiveLaw — Plea for cancellation of Sasan UMPP licence (Apr 2020) — https://www.livelaw.in/amp/news-updates/plea-in-ngt-for-cancellation-of-license-of-reliance-owned-sasan-ultra-mega-power-project-for-dumping-fly-ash-in-rihand-reservoir-read-petition-158812
- NTPC — Vindhyachal plant page — https://ntpc.co.in/vindhyachal ; Rihand plant page — https://ntpc.co.in/rihand ; NTPC in Singrauli Region — https://ntpc.co.in/about-us/corporate-functions/corporate-citizenship/ntpc-singrauli-region ; Ash Availability (pond-ash stock 30.06.2021) — https://ntpc.co.in/about-us/corporate-functions/ash-utilisation/ash-availability
- MoEF&CC — Vindhyachal Stage-V EC letter (02.05.2012; site coords 24°04′58″–24°06′19″N, 82°38′34″–82°41′29″E; water from Singrauli STPP discharge channel) — https://environmentclearance.nic.in/Auth/openletter.aspx?EC=4725
- EAC (Thermal) 11th meeting minutes, 13-14.02.2014 — Sasan expansion, water 47 cusec from GBP Sagar — https://environmentclearance.nic.in/writereaddata/Form-1A/Minutes/0_0_3111012512171MoM11thEACT13-14Feb2014.pdf
- Jaiprakash Power Ventures — EIA Executive Summary, 1,320 MW TPP + 2.0 MTPA cement grinding, Nigri, Singrauli — https://www.mppcb.mp.gov.in/pdf/Exe_Sum_JPVenture_Eng.pdf ; 30th half-yearly EC Compliance Report, Oct 2025–Mar 2026 — https://www.jppowerventures.com/wp-content/uploads/2026/04/EC-Compliance-report-Oct2025-March2026-JNSTPPNigrie-.pdf
- UPRVUNL — Supplementary Information on EIA, Obra 2x660 MW expansion (Feb 2016) — https://environmentclearance.nic.in/writereaddata/Online/EDS/0_0_28_Feb_2016_1812388301SupplementaryInformation.pdf ; EAC 54th meeting minutes, 31.03.2016 — https://environmentclearance.nic.in/writereaddata/Form-1A/Minutes/12042016LUX0QCKJMoM54thEAC.pdf
- NGT (CZ) — Budhsen Rathour vs UoI, OA 35/2022, order 21.03.2023 (Amarkantak Chachai breach) — https://indiankanoon.org/doc/46699043/ ; IEP summary — https://www.indiaenvironmentportal.org.in/in-court/order-of-the-national-green-tribunal-regarding-disposal-of-fly-ash-in-an-economical-and-environmental-friendly-manner-madhya-pradesh-21032023/
- MPPGCL — Pre-Feasibility Report, 1x660 MW Amarkantak TPS, Chachai (Feb 2019) — https://environmentclearance.nic.in/writereaddata/Online/TOR/07_Feb_2019_101510603527YVEPR7PFR.pdf ; EAC 31st meeting minutes, 11.10.2022 — https://environmentclearance.nic.in/writereaddata/Form-1A/Minutes/2210202264496921FinalMOM31stEACThermal11-10-2022.pdf
- Ahirwar et al. (2015), OPM Amalai heavy metals — https://www.researchgate.net/publication/323917986_Study_of_Heavy_Metal_Pollution_from_Effluent_of_Orient_Paper_Mill_Amalai_Shahdol_MP_by_MK_Ahirwar_GS_Gupta_N_Kirar_P_Ahirwar_International_Journal_of_Innovative_Research_Development_Oct_2015_311_28-38
- Ahirwar & Gupta (2017), OPM effluent + Son water — https://www.chemijournal.com/archives/2017/vol5issue1/PartD/4-6-32-671.pdf ; HPI paper (IJEP 37(2), 2017) — https://www.e-ijep.co.in/wp-content/uploads/2024/11/IJEP-372-148-154-2017.pdf
- IPPTA (1988), Orient Paper Mills Amlai case study (1988 effluent flows) — https://ippta.co/wp-content/uploads/2021/01/IPPTA-254-8-17-Environment-Problems-in.pdf
- MPPCB (RO Shahdol) — Proposed Action Plan for Rejuvenation of Sone River (NGT OA 673/2018) — https://www.mppcb.mp.gov.in/proc/soneAction%20Plan%20For%20rejuvenation22.pdf (PDF not downloadable from this VM, 28 Nov 2026; contents used from indexed passages — see §10.1)
- Government of Bihar — Monthly Progress Report, Sep 2025 (NGT OA 673/2018) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/13_Bihar%20-%20MPR%20September%202025.pdf (copy in `raw/`)
- NGT order 29.07.2019, Anil Kumar Rai (Bhojpur sand mining, Broadson Commodities) — https://www.indiaenvironmentportal.org.in/in-court/order-of-the-national-green-tribunal-regarding-illegal-sand-mining-on-river-bed-of-sone-river-bhojpur-district-bihar-29072019/
- NGT order 05.02.2024, suo-motu sand mining, Sone — https://www.indiaenvironmentportal.org.in/in-court/order-of-the-national-green-tribunal-regarding-illegal-sand-mining-in-sone-river-bihar-05022024/
- CPCB — Report on sand mining ghats, Aurangabad & Rohtas, 27.07.2020 (OA 513/2019) — https://www.indiaenvironmentportal.org.in/in-court/report-on-sand-mining-at-different-ghats-on-river-son-in-aurangabad-and-rohtas-districts-bihar-27072020/
- Dalmia DSP Banjari Cement Plant (GEM) — https://www.gem.wiki/Dalmia_DSP_Banjari_Cement_Plant ; Banjari, Bihar — https://en.wikipedia.org/wiki/Banjari,_Bihar
- Bhardwaj et al. (2020), Hg/As/Pb/Cd in Singrauli waters, Environ. Monit. Assess. 192:251 — https://pubmed.ncbi.nlm.nih.gov/32215781/
- Phys. Chem. Earth (2025), trace elements in NCL water resources (CEPI 62.59) — https://www.sciencedirect.com/science/article/abs/pii/S1474706525002426
- Singrauli district (GEM) — https://www.gem.wiki/Singrauli_district

## 13. Files in this directory

- `industries.csv` — 19 rows, generated by `build_industries.py` (header byte-identical to Betwa's).
- `industries.geojson` — same 19 rows as points.
- `build_industries.py` — reproducible build script (rows embedded; run `python3 build_industries.py`).
- `geocode.py` — Nominatim geocoding script (re-runs the town/plant queries).
- `industries_NOTES.md` — this file.
- `raw/` — `bihar_mpr_sep2025.pdf` + `.txt` (downloaded 28 Nov 2026); `geocode_raw.json`, `geocode2_raw.json` (full Nominatim responses); `mppcb_sone_plan_README.md` (retrieval failure note for the MPPCB Sone Action Plan PDF).

## 14. Verification

- Header `cmp` against `data/betwa/industries.csv`: byte-identical.
- `python3 build_industries.py`: 19 rows written, 0 with `effluent_mld`.
- CSV re-parsed with Python `csv` module: 19 data rows; exactly 0 non-blank `effluent_mld`; every row has `source_name` + `source_url` + `as_of` + `notes` + `coord_status`; all latitudes 22.5–26.5 and longitudes 80.5–85.5.
- GeoJSON: 19 features; no JSON booleans in properties (asserted in the build script).
- No basin total is summed or claimed anywhere in this file, in `industries.csv`, or in `industries.geojson`.
