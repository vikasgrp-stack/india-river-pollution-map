# Mahanadi — industries: notes

Built 28 Nov 2026. Files: `industries.csv` (19 rows) + this file.
Build script `build_industries.py`; geocode responses `raw_geocode.json`,
`raw_geocode2.json`. Work directory only:
`~/workspace/river-maps-vercel/data/mahanadi/work/industries/`.

## Headline numbers

- **19 industry rows, 1 carrying an `effluent_mld` figure, 18 blank.**
- **No basin total.** None is published, and the rows mix bases and
  overlap: the single reported discharge (Paradeep fertilisers, 5.28 MLD)
  overlaps the PPL and IFFCO rows; the Chhattisgarh 132.42 MLD is
  generation across five stretches, not Mahanadi-only; the consented caps
  and the Hindalco generation figure are not discharges. **Do not sum
  `effluent_mld`.**
- **Bases used (never blended):**
  - REPORTED discharge — 1 row: Paradeep fertiliser cluster, 5.28 MLD.
  - Consented cap (not a discharge) — 5 rows, all blank in `effluent_mld`,
    cap recorded in `effluent_source` + row notes: Vedanta Smelter & CPP
    1.2 MLD, COSBOARD 1.0 MLD, PPL 0.887 MLD, IFFCO 7.2 MLD, IOCL 8.4 MLD
    (deep sea, not the Mahanadi).
  - Generation (not a discharge) — 2 rows, blank: Hindalco Hirakud
    22.528 MLD, Chhattisgarh polluted stretches 132.42 MLD.
  - No published effluent volume found — 11 rows (incl. all four ZLD rows
    and the two Gangua estates).
  - **No DERIVED discharge exists in this file.** Unlike Subarnarekha
    (Tata Steel, load ÷ concentration from Form V), no Mahanadi Form V
    publishes both pollutant loads and concentrations for water — see
    "Why no derivation was possible" below.

## The OSPCB 22-industry list (the spine of this file)

The backbone source is OSPCB's Annexure-a to the Odisha MPR Mar–Apr 2020
(NGT OA 673/2018, via NMCG): **22 industries identified in Odisha's
polluted river stretches**, with treatment facility, recipient water body,
CEQMS connectivity and remarks (ZLD adopted / directed / permitted
discharge). Of the 22:

- **8 are Mahanadi-system rows in this file:** Bhushan Power & Steel
  (#1, Bheden), Vedanta Smelter & CPP (#16, Bheden), Vedanta IPP (#17,
  Bheden), COSBOARD (#18, Mahanadi), PPL (#19, Atharbanki Creek), IFFCO
  (#20, Mahanadi), IOCL refinery (#21, deep sea — boundary marker),
  Essar Power (#22, Mahanadi).
- **12 are Brahmani-draining and EXCLUDED** (see "The Brahmani trap"
  below): Neelachal Ispat (#2), Tata Steel Kalinganagar (#3), Jindal
  Steel & Power Angul (#4, Kurudibahali nallah), Jindal Stainless (#5),
  Rourkela Steel Plant (#6), Tata Steel BSL Meramandali (#7, Kisinda
  nallah), NSPCL (#8), OCL India Rajgangpur (#9, Sankha), Suidihi
  Distillery (#10), NTPC Talcher Super Thermal, Kaniha (#11), NALCO
  Smelter (#14, Kisinda Jhor), Talcher Thermal Power Station (#15,
  Nandira). (OCL and Suidihi reach the Brahmani via the Sankha and
  directly; the rest via Ganda/Guradih nallah, Kisinda or Nandira.)
- **2 are on other rivers and out of scope:** JK Paper Jaykaypur (#12,
  Nagavali — permitted 34,000 KLD, not rowed: Nagavali is a separate
  river), Grasim Ganjam (#13, Rushikulya).
- The annexure's own summary: of the 22, **12 had adopted ZLD, 3 had
  been directed to adopt ZLD, and 7 discharge to river/sea after meeting
  standards** — including the four Mahanadi-system permitted dischargers
  in this file (Vedanta 1.2, COSBOARD 1.0, PPL 0.887, IFFCO 7.2 MLD caps)
  plus IOCL to deep sea (8.4 MLD cap).

## The Brahmani trap — read this first

**Most of the famous Talcher/Angul cluster does NOT drain to the
Mahanadi.** Talcher town stands on the Brahmani; the Nandira river is a
Brahmani tributary (listed among Brahmani tributaries alongside Tikira,
Singda and Nigra), and Kisinda Jhor carries treated industrial discharge
into the Nandira Jhor stretch (CPCB Annexure-2: Kisinda Jhor 1.1 MLD,
"natural storm water drain carrying treated industrial discharge").
The task instruction — "Do NOT include industries on the Brahmani
(separate river)" — therefore excludes the following, which are
documented here so the exclusion is auditable, not silent:

| Unit | Recipient | Status / figure in source |
|---|---|---|
| NALCO Smelter, Nalconagar, Angul | Kisinda Jhor → Nandira → Brahmani | Permitted 2,640 KLD (2.64 MLD) treated effluent to Kisinda Jhor **only during the rainy season** (Annexure-a #14); EC compliance Oct 2023–Mar 2024: "Zero discharge during non-monsoon has been achieved since 15.12.2009"; CPP "Zero discharge of effluents"; CPP draws water from the Brahmani through a 7 km pipeline |
| NTPC Talcher Thermal Power Station (TTPS), Talcher | Nandira River | Adopted ZLD (Annexure-a #15) |
| NTPC Talcher Super Thermal Power Station, Kaniha | Brahmani River | Adopted ZLD (Annexure-a #11) |
| Tata Steel BSL (Meramandali), Dhenkanal | Kisinda nallah | Adopted ZLD (Annexure-a #7) |
| Jindal Steel & Power, Chhendipada/Jindal Nagar, Angul | Kurudibahali nallah (diverted; Nandira system) | Adopted ZLD (Annexure-a #4); coal-gasification water reclamation plant 8,400 m3/day achieves ZLD (WABAG); NGT OA 141/2017: JSPL filled the original Kurudibahali Nalla and diverted it 3.7 km into the Parang Minor Irrigation Project; Rs 2 crore cost imposed |
| Jindal India Thermal Power, Angul | Kaudia Nallah → Tikira River (Brahmani tributary) | OSPCB closure order for discharge to Kaudia Nallah stayed by Orissa High Court (Apr 2025 interim order); company claims treated discharge via surface-runoff treatment system — Brahmani side either way, not rowed |
| MCL Talcher Coalfield (all mines) | Brahmani drainage | No per-mine effluent volume found; excluded on drainage, not on data |
| NALCO Utkal D (& E) Coal Mine, Chhendipada, Angul | Not established in sources read | Form V FY 2023-24: process water Nil, cooling Nil, domestic 74.39 m3/day, dust suppression/firefighting 674.39 m3/day; no discharge volume; mine opened 2022, production starting — not rowed (drainage unconfirmed, Brahmani side likely) |

The consequence for the map: **the Angul/Talcher industrial belt is a
Brahmani story, not a Mahanadi story**, and any Mahanadi industrial
total that swept in NALCO/NTPC/Tata Steel BSL/JSPL would be wrong.
The Mahanadi-side industry in Odisha is instead: Jharsuguda/Brajrajnagar
(Bheden + Ib), Hirakud/Sambalpur (Bheden + Mahanadi), Jagatpur/Choudwar
(Mahanadi), Paradeep (Mahanadi/Atharbanki/sea), plus the Gangua estates
(Bhubaneswar, no water-intensive industry) — and in Chhattisgarh:
Bhilai/Durg (Seonath, ZLD), Raipur (Kharun → Seonath), Korba (Hasdeo).

## The biggest loads, with their basis

| Figure | What it is | Basis | Source |
|---|---|---|---|
| 5.28 MLD | Paradeep fertiliser cluster (PPL + IFFCO) released to Atharbanki Creek | REPORTED discharge | Das et al. 2019 (secondary academic) |
| 7.2 MLD | IFFCO Paradeep permitted discharge to the Mahanadi | CONSENTED CAP — not a discharge | OSPCB Annexure-a #20 (2020) |
| 8.4 MLD | IOCL Paradeep Refinery permitted discharge | CONSENTED CAP to deep sea — NOT the Mahanadi | OSPCB Annexure-a #21 (2020) |
| 1.2 MLD | Vedanta Smelter & CPP permitted discharge to the Bheden | CONSENTED CAP, rainy season only | OSPCB Annexure-a #16 (2020) |
| 1.0 MLD | COSBOARD Jagatpur permitted discharge to the Mahanadi | CONSENTED CAP | OSPCB Annexure-a #18 (2020) |
| 0.887 MLD | PPL permitted discharge to Atharbanki Creek | CONSENTED CAP, monsoon only | OSPCB Annexure-a #19 (2020) |
| 22.528 MLD | Hindalco Hirakud wastewater | GENERATION, reused in plant | EC 2008 compliance, Mar 2019 |
| 132.42 MLD | Chhattisgarh polluted stretches (5 rivers), 178 units | GENERATION, not Mahanadi-only | CG MPR Aug 2022 |
| 807.921 MLD | Odisha statewide industrial effluent | GENERATION, whole state | Odisha MPR Sep 2022 (context only, not rowed) |

No other unit in the basin has any published discharge, generation or
cap figure in the sources read.

## Conflicts and tensions (flagged, not resolved)

1. **IFFCO: cap vs no-discharge.** The 2020 OSPCB permit allows 7.2 MLD
   to the Mahanadi; IFFCO's own half-yearly EC compliance report
   (Oct 2025–Mar 2026) states no effluent shall be discharged outside
   the premises, with almost no process-effluent generation and
   utilities/domestic effluent recycled or used for green belt. Either
   the permit is stale, or the compliance claim overstates practice.
   The permit's currency after 2020 was not verified. The row carries
   the cap as a cap and the claim in its notes; neither is presented as
   an actual discharge.
2. **Paradeep 5.28 MLD vs the company claims.** The 2019 academic
   figure (5,280 KLD into Atharbanki Creek) predates or coincides with
   PPL's reuse claim (treated water reused in ball mill/gardening) and
   IFFCO's no-discharge claim. The 2019 figure's underlying data vintage
   is not stated in the paper. It is the only reported discharge in the
   file and is labelled secondary for exactly this reason. Implied
   concentrations (BOD ~2.8, COD ~6.6, O&G ~1.4 mg/l) are consistent
   with treated effluent.
3. **Vedanta: permit vs Form V nil.** OSPCB permits 1.2 MLD rainy-season
   discharge to the Bheden; Vedanta's Form V FY 2021-22 Part-C reports
   water discharge Nil (ZLD claim). The monsoon actual is unpublished.
   Separately, the Apr 2026 Burla Irrigation Division demand (Rs 233.11
   crore, ~103,680 m3/day allegedly drawn May 2025–Apr 2026) concerns
   water WITHDRAWAL from the Bheden system, not effluent — it is recorded
   in the Vedanta row's notes as intake context, not as a load.
4. **Hindalco: 2008 inspection vs later compliance.** The Sep 2008 OSPCB
   inspection found untreated wastewater discharged to Khajur Nala with
   fluoride up to 18× the limit and ~50 ha crop damage. The Mar 2019 EC
   compliance record describes RO-based ETPs, reuse, and blowdown-only
   discharge to Kharjhor nalla. Both are reproduced; the file does not
   claim the 2008 position persists.
5. **Raipur corridor: press vs board.** A 2019 paper quotes press claims
   that almost all Raipur industrial effluent reaches the Kharun
   untreated; CECB (reported 2021) said the Bhanpuri/Urla/Siltara areas
   were not affecting the Kharun's water quality; CECB in Mar 2026 closed
   30 Urla/Siltara units for violations. No measured effluent volume
   exists on either side of this argument.

## Why no derivation was possible

The Subarnarekha build derived Tata Steel's 11.3 MLD from Form V
Part-C because that Form V published BOTH pollutant loads (tons/day)
AND discharge concentrations (mg/l) for the same water stream. No
Mahanadi Form V read does that:

- **PPL Form V FY 2024-25** Part-C gives water VOLUMES (STP 507, ETP
  1,007 m3/day) and refers concentrations to Annexure I, but reports NO
  pollutant loads in mass/day. The volumes are treatment throughputs
  for water that is reused — not river discharges — so no load ÷
  concentration derivation can be run, and the 1.007 MLD must not be
  mistaken for a creek discharge.
- **Vedanta Form V FY 2021-22** Part-C water: quantity Nil, concentration
  NA — nothing to derive from (consistent with its ZLD claim).
- **SAIL Bhilai Form V FY 2024-25** Part-C gives concentrations only
  (BOD 18.0, COD 47.3 mg/l annual averages) — no loads, no volume.
- **OPGC Form V FY 2021-22** Part-C gives effluent quality (TSS/BOD/COD)
  but no volume and no loads.
- **NALCO** Form Vs found were for the Utkal D coal mine (no process
  water) and hazardous-waste returns, not the smelter's water Part-C;
  the smelter's position is instead documented by its EC compliance
  report (zero discharge non-monsoon since 15 Dec 2009) — and the
  smelter drains to the Brahmani anyway.

## Drainage chains used (each verified, not assumed)

- **Bheden → Mahanadi.** Vedanta wastewater reaches the Bheden via the
  Kharkhari drain; the Bheden joins the Mahanadi (Das et al. 2019).
  Bhushan Power & Steel, Thelkoloi, also discharges (per OSPCB) to the
  Bheden.
- **Ib → Hirakud reservoir → Mahanadi.** OPGC Ib Thermal Power Station
  and the Ib Valley coalfield drain to the Ib, which flows into the
  Hirakud reservoir (NIT Rourkela thesis 2016; OPGC draws from the
  reservoir).
- **Kharjhor (Khajur) Nala → Mahanadi.** Hindalco's blowdown route; the
  2008 inspection calls Khajur Nala "a tributary of the Mahanadi".
  Spelling varies between sources (Kharjhor vs Khajur); treated as the
  same nala system, flagged in the row.
- **Atharbanki Creek → Mahanadi system.** PPL's creek flows along the
  plant boundary; Paradeep town's drain reaches the Mahanadi through
  Atharbanki Creek (CPCB Annexure-2). IFFCO discharges (per permit)
  directly to the Mahanadi.
- **Gangua → Daya.** The Gangua outfalls into the Daya near Vadimula,
  Khordha (Gangua action plan §1.0). The Daya is a Mahanadi delta
  distributary draining to Chilika Lake — in the delta system, which is
  why the Gangua estates are rowed per the task brief.
- **Kharun → Seonath (Shivnath) → Mahanadi.** Kharun joins the Seonath
  near Simga; the Seonath joins the Mahanadi near Shivrinarayan
  (Changori). Raipur's corridor therefore reaches the Mahanadi system.
- **Hasdeo → Mahanadi.** The Hasdeo joins the Mahanadi ~8 miles from
  Shivrinarayan. Korba (BALCO) is in the Hasdeo catchment.
- **Seonath catchment, Bhilai.** Bhilai Steel Plant stands in the
  Seonath basin, but its consent requires zero discharge — the river is
  named as catchment context, not as a receiving water.

## Statewide context (not rowed — wrong scope)

- **Odisha (MPR Sep 2022):** 7,358 industries; 1,289 water-polluting;
  807.921 MLD effluent generated (for treatment); 1,248 units with ETPs
  (1,029.894 MLD capacity); 806 MLD treated wastewater recycled/reused
  in process, plantation or irrigation; **no CETP in the state**.
  Source: https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/5_Odisha - MPR September 2022.pdf
  (May 2021 MPR: 803.46 MLD; the figure is stable ~803–808 MLD across
  2021–22 MPRs.) Statewide, not basin — not rowed.
- **Chhattisgarh (MPR Aug 2022):** 6,475 industries; 1,038
  water-polluting; 178 in polluted stretches generating 132.42 MLD;
  944 units with ETPs; **no CETP in the state**.

## What is genuinely unpublished

- **The volume any Mahanadi-basin unit actually discharges**, except
  the single secondary 5.28 MLD Paradeep aggregate. Every named plant
  is either ZLD, permitted-but-unmeasured, or silent.
- **Any per-unit effluent table for the basin's small industries.**
  The MPRs give only state totals (Odisha) or five-stretch totals
  (Chhattisgarh). Jagatpur estate's units other than COSBOARD, Cuttack's
  other estates, and the Bhubaneswar estates' individual units have no
  published volumes.
- **The current currency of the 2020 OSPCB permits** (Vedanta 1.2,
  COSBOARD 1.0, PPL 0.887, IFFCO 7.2, IOCL 8.4 MLD caps). All are from
  Annexure-a to the Mar–Apr 2020 MPR; no later Annexure-a was found in
  the MPRs read, so whether the caps still stand is unverified.
- **Korba thermal cluster volumes** (NTPC Korba, CSPGCL Korba West /
  East, BALCO CPP): no effluent volume found for any of them.
- **Mine-water volumes** for the Ib Valley opencast mines (runoff is
  described qualitatively only) and for any MCL mine.
- **The 'paper mill near Cuttack' and 'Shakti Sugar at Baramba'** named
  in Das et al. (2019) among the basin's chief industries: no unit could
  be matched to a name, location or figure in any source read. The
  'Shakti Sugar' search returned only the Tamil Nadu Sakthi Sugars
  (Bhavani River case, 1998) — a different company and river. Both are
  unrowed; do not invent rows for them.
- **East Coast Breweries & Distilleries, Paradeep** (also named in Das
  et al. 2019): no operating status or effluent figure found; unrowed.
- **ACC Cement, Bargarh and L&T Cement, Jharsuguda** (Das et al. 2019):
  cement is a dry process with no process-effluent discharge normally
  claimed; no figures found; unrowed.
- **Tata Refractories, Brajrajnagar** (Das et al. 2019): no effluent
  figure found; unrowed.
- **Durg–Bhilai units other than SAIL Bhilai** (e.g. the COPR hazardous-
  waste landfill at Nadini-Khundini, Durg — hexavalent chromium
  leachate up to 1,050 mg/l in leachate, 22 mg/l in surface water per
  the 2020 PMC study): a groundwater/landfill pathway in the Seonath
  basin, not a metered industrial effluent; noted here, not rowed.

## Sources

1. OSPCB via NMCG — Odisha MPR Mar–Apr 2020 (NGT OA 673/2018),
   Annexure-a (22 industries) and Annexure-2 (drains):
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/41_Odisha MPR Mar-Apr 2020.pdf
2. OSPCB via NMCG — Odisha MPR Sep 2022 (state totals):
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/5_Odisha - MPR September 2022.pdf
3. CECB via NMCG — Chhattisgarh MPR Aug 2022 (132.42 MLD, 178 units):
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_ChhattisgarhMPR August 2022.pdf
4. CECB via NMCG — Chhattisgarh MPR Jan 2020 (zero-discharge wording):
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/29_Chattisgarh MPR Jan 2020.pdf
5. OSPCB — Revised Action Plan for Restoration of Polluted Stretch of
   Gangua (Priority-I), §§1.0, 1.3, 1.4:
   https://www.scribd.com/document/656549985/Revised-Action-Plan
6. Vedanta Ltd — Environment Statement (Form V) FY 2021-22, Smelter &
   CPP, Jharsuguda:
   https://d1rbiogke1jwo5.cloudfront.net/wp-content/uploads/2022/12/Smelter-CPP-Env.-Statement-21-22.pdf
   (also: Vedanta Aluminium press release, 6 Sep 2022, ZLD / water
   recycling: https://vedantaaluminium.com/media/press-releases/list/vedanta-aluminiums-smelter-becomes-industry-benchmark-in-water-efficiency/)
7. Hindalco — EC compliance, expansion 100→360 KTPA / 267.5→967.5 MW,
   status 31 Mar 2019:
   https://www.hindalco.com/upload/pdf/hindalco-hirakud-ec-compliance-oct18-mar19.pdf
   (2008 inspection: Down To Earth via https://fluoridealert.org/news/serial-polluter-hindalco-continues-to-violate-norms-damages-crops/)
8. OPGC — Environment Statement (Form V) FY 2021-22, Ib Thermal Power
   Station: https://www.opgc.co.in/env/Environmental_Statement_for_ITPS_2X210_MW_2X660MW_for_the_period_April'2021_to_March_2022.pdf
9. Pradhan (2016), NIT Rourkela MTech thesis, Ib Valley runoff:
   http://ethesis.nitrkl.ac.in/8475/
10. Paradeep Phosphates Ltd — Environment Statement (Form V) FY 2024-25:
    https://www.paradeepphosphates.com/uploads/content/environment-statement-2024-25.pdf
    (FY 2020-21 Form V for comparison:
    https://www.paradeepphosphates.com/uploads/content/env-statement-2020-21-new.pdf
    — STP 1,404, ETP 1,349 m3/day that year)
11. IFFCO — Half-yearly EC compliance report, Paradeep Unit,
    Oct 2025–Mar 2026:
    http://iffco-public-assets.s3.ap-south-1.amazonaws.com/s3fs-public/2026-06/Half-yrly-compliance-report-2025-26-II-IFFCO-Paradeep-Unit_0.pdf?VersionId=.Gaxx4Z40tHLn_f71yFrzSHcM0y3iG16
12. Das et al. (2019), 'Alarming Pollution in the Mahanadi River Basin',
    J. Acharya Narendra Dev Research Institute 27 (Jan–Jun 2019):
    https://www.academia.edu/93716236/Alarming_Pollution_in_the_Mahanadi_River_Basin_Bracing_for_a_Turbulent_Future
13. Lok Sabha Unstarred Q. 3579, answered 11 Aug 2015 (IOCL/PPL/IFFCO/
    Essar at Paradeep):
    https://eparlib.sansad.in/bitstream/123456789/668824/1/22816.pdf
    (2014 Santra Creek intervention: https://indiankanoon.org/doc/27859439/)
14. SAIL — Environment Statement (Form V) FY 2024-25, Bhilai Steel Plant:
    https://sail.co.in/sites/default/files/Environment-Statement-2024-25.pdf
    (CECB consent renewal No. 1027/TS/CECB/2023, 18 May 2023 — zero
    discharge; copy via OCMMS, session-gated)
15. IJRET (2016), 'Impact of Industrial Effluent on the Kharun River,
    Raipur': https://www.ijret.org/volumes/2016v05/i03/IJRET20160503015.pdf
    (IOSR 2019 Kharun study via
    https://www.academia.edu/41720124/The_Impact_of_Industrial_Waste_on_the_Water_Quality_of_Kharun_River_Raipur_Chhattisgarh_)
16. NGT OA 188/2022 (BALCO red mud), order 14 Jul 2022:
    https://indiankanoon.org/doc/119601062/
    (BALCO EC-expansion appeal, NGT CZ Appeal 12/2022:
    https://www.greentribunal.gov.in/gen_pdf_test.php?filepath=L25ndF9kb2N1bWVudHMvbmd0L2Nhc2Vkb2MvanVkZ2VtZW50cy9CSE9QQUwvMjAyMi0xMS0xNC8xNjY4NDEyOTI5MTE0OTM5MzYwNzYzNzFmNjAxYzNlZDUucGRm)
17. NALCO — Half-yearly EC compliance, Smelter Plant, Oct 2023–Mar 2024
    (zero discharge non-monsoon since 15.12.2009):
    https://nalcoindia.com/wp-content/uploads/2025/01/HY-EC-Compliance_Smelter_Oct-2023-to-Mar-2024.pdf
    (CPP zero discharge: https://nalcoindia.com/business/operation/captive-power-plant/)
18. NGT OA 141/2017(EZ) (JSPL Angul / Kurudibahali Nalla diversion):
    https://www.wwfindia.org/?23476/Alekha-Chandra-Tripathy-Versus--State-of-Odisha
19. Indian Charge Chrome Ltd vs Union of India (Choudwar plant, 62,500
    TPA): https://www.the-laws.com/Encyclopedia/browse/Case?caseId=511002941000&title=indian-charge-chrome-ltd-vs-union-of-india
20. Samantaroy et al. (1997-98), hexavalent chromium in Odisha chrome
    industries, J. Environmental Systems 26(4) 401-414 (via CLOCKSS).

## Coordinates

- No plant-gate coordinates are published for any row except PPL, whose
  Form V publishes the plant location (20°16'56"N, 86°38'52"E).
- All other points are Nominatim locality/town/industrial points, each
  flagged in `coord_status`; full responses in `raw_geocode.json` and
  `raw_geocode2.json`.
- Traps: "Bhurkamunda" has no Nominatim hit — the Vedanta rows use the
  'Vedanta Aluminium, Jharsuguda' industrial point. "Siltara" and
  "Urla" have no hits — the Raipur corridor row uses the Raipur city
  point. "Udayabata" has no hit — the Essar row uses the Paradeep town
  point. A bare "Paradeep" query returns only the IOCL refinery hospital
  point, which is used (and flagged) as the Paradeep town point for the
  aggregate, IOCL and Essar rows. "Mancheswar" returns a school inside
  the estate area, so that row uses the Bhubaneswar city point instead.
  Choudwar's bare hit is the administrative area (20.6007612,
  85.8912043); the town point (20.5276823, 85.9101550) is used instead.
  Brajrajnagar's hit is a Community Health Centre point, flagged as the
  town point.
