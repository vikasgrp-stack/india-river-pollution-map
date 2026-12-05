# Damodar industries — notes

## What this file is

27 rows: **6 steel plants, 6 thermal power stations, 12 coal-mine
mine-water discharges, 3 coal washeries**. 12 rows carry an effluent
figure; 15 record a named unit's existence, treatment/ZLD status and
discharge route with no figure, because no published source gives one.
No per-factory rows exist beyond these 27, because no published source
names AND locates any other Damodar-basin industrial unit with an
effluent figure. There is no basin-level aggregate table for industrial
effluent in any source found — the Jharkhand MPR's 299.558 MLD is a
STATE-wide generation figure (see below), not a basin total — so no
basin total is claimed.

## What the effluent figures are — and are not

There is NO single "total industrial effluent" for the Damodar. The
12 figures fall into three different bases that must never be blended:

| Basis | Rows | Total (MLD) |
|---|---:|---:|
| Effluent generation, REPORTED (SAIL Bokaro Steel Plant) | 1 | 79.44 |
| Effluent generation, EXPECTED (Tenughat TPS, operator's estimate) | 1 | 3.00 |
| Reported mine-water discharge (JSPCB action plan; measured/estimated status unstated) | 10 | 10.946 |
| Consented (permitted) discharge | 0 | — |
| Measured discharge | 0 | — |

- **Generation is not discharge.** Bokaro Steel's 79.44 MLD is what
  SAIL says is *generated* per day; SAIL never states the volume
  actually discharged to the Damodar, and its own outfall spot flows
  imply a far smaller discharge (see "The Bokaro Steel Plant conflict"
  below). Tenughat's 3 MLD is what the operator *expects* to generate
  with both units running, before its ETP was complete, while claiming
  zero liquid discharge by reuse.
- **Mine water is not sewage and not trade effluent in the BOD sense.**
  The 10.946 MLD is pumped mine water reported by JSPCB. It carries
  suspended solids, not a BOD load, and no BOD is assigned to it
  anywhere in this dataset — exactly as the drains file treats the same
  flows (see "Overlap with drains.csv").
- **Consented discharge is not generation and not a measured discharge,
  and is never added to any drain's BOD load.** No row in this file
  carries a consented figure at all: Durgapur Steel Plant's 2007 EC cap
  (8.304 MLD) is historical only (see below) and is not entered.

## The Bokaro Steel Plant conflict — the file's sharpest finding

Two SAIL documents disagree about Bokaro Steel Plant by a factor of
~40, and the file reports both rather than picking one:

1. **Generation: 79.44 MLD.** SAIL/BSL letter dated 17.06.2024, filed
   in the DC Bokaro compliance report in NGT OA 200/2014: "Approximately
   79,440 m3 of effluent is generated per day which is treated in OF-1,
   OF-2, CRM-3 & BOD Plant Effluent Treatment Plants." The letter says
   no untreated effluent is discharged, effluent is treated locally then
   recycled through a central re-circulation system (sludge compartment +
   cooling ponds, close circuit), and "only treated effluents/storm water
   are being discharged from the plant" — without stating the discharged
   volume.
2. **Outfall spot flows: ~1.6–2.3 MLD if continuous.** SAIL's EC
   compliance report (Oct 2020–Mar 2021) names the Damodar as the
   receiving river and records monthly spot flow rates at the two
   outfalls of 25–50 m3/hr each (OF-1: 25, 40, 40, 45, 45, 45; OF-2: 40,
   35, 50, 50, 50, 50 m3/hr) — 65–95 m3/hr combined, i.e. 1.56–2.28 MLD
   if those rates ran 24 hours. Spot rates at sampling are not daily
   volumes, so no MLD is computed from them; they are recorded in the
   row's notes as the conflict.
3. **A further tension:** 79.44 MLD of generation exceeds the plant's
   own stated make-up water consumption (3.86 m3/tonne of crude steel ×
   ~4.41 MTPA ≈ 46–48 MLD), which suggests the generation figure counts
   recirculated water passing through the ETPs, not fresh effluent. The
   file does not resolve this; it records SAIL's number as reported
   generation and flags the inconsistency here and in the row.

The discharged volume from India's largest steel plant on the Damodar
is therefore **not established by any published source found**. That is
itself a finding, and it is the reason this file has no measured- or
consented-discharge row for BSL.

## Durgapur Steel Plant — why its 8.304 MLD is NOT an effluent figure

The 2007 EC (as reproduced in SAIL's Apr–Sep 2018 compliance report)
states: "The additional treated effluent discharge to Singaran Nala and
Tamla Nala shall not exceed 8,304 m3/day and discharged only after
conforming to the norms prescribed by the WBPCB." That was a real
permitted cap — but the 2022 EC (revised configuration, 3.5 to 2.7 MTPA
gross hot metal, EC22A008WB155554, 29.07.2022) redesigns DSP as zero
liquid discharge ("No waste water will be discharged outside the plant
boundary", condition xxiv, reported "Being Complied — detailed status
in Appendix-4"), and the 8,304 cap does not appear in the Oct 2023–Mar
2024 compliance report. Entering 8.304 MLD as a current discharge
figure would therefore misstate the plant's consented position. The cap
is recorded in the row's notes as history, with the Tamla Nala link
(Tamla carries industrial wastewater from this area; COD 316.8 mg/l at
the discharge point, 2013 paper — see drains.csv).

The WBPCB CTO of 12.08.2025 (WBPCB/7021442/2025, valid to 31.07.2028)
allows 240 KLD mixed wastewater "to be reused after treatment" — but
that CTO covers only its stated activities (liquid hot metal 0.145
MT/year as printed; new 100 TPH gas-fired boiler) with 3,120 KLD
industrial + 100 KLD cooling water consumption, against the plant's EC
net water requirement of 1,33,800 KLD from Durgapur Barrage. 240 KLD is
a partial-scope figure, not the plant's discharge, and is not entered.

## The mine-water rows — source table

JSPCB, Action Plan for Rejuvenation of Damodar River in Jharkhand
(NGT OA 673/2018), "Particulars of industrial effluents falling into
Damodar River" (9 rows) and "...into Nalkari River" (3 rows). The plan
itself notes flow measurement of all drains was still to be done
(target March 2020); the copy consulted (readkong mirror, crawled
06.11.2026) is undated and vintage 2019 is inferred from the OA
673/2018 timeline, as in drains_NOTES.md. The plan does not state
whether its KLD figures are measured or estimated.

| Unit | KLD (max) | MLD |
|---|---:|---:|
| Sayal "D" OCP (Nalkari) | 4,860 | 4.86 |
| Sayunda "D" mine water (Nalkari) | 2,430 | 2.43 |
| Giddi "A" mine water | 1,050 | 1.05 |
| Bachara Underground mine water | 800 | 0.80 |
| Karma OCP | 624 | 0.624 |
| Urimari Birsa OCP (max; min 300) | 400 | 0.40 |
| Urimari OCP | 400 | 0.40 |
| Giddi "C" mine water | 300 | 0.30 |
| Rajrappa OCP | 50 | 0.05 |
| Bhurkhunda Colliery (Nalkari) | 32 | 0.032 |
| Piparwar Ashoka OCP | Not Known | — |
| Religarha OCP | Not Known | — |
| **Total with figures** | | **10.946** |

Damodar main stem 3.624 MLD (7 rows with figures); Nalkari 7.322 MLD
(3 rows). Sayal "D" alone is 44% of the mine-water total. The JSPCB
sewer-drain table lists SEPARATE colliery-sewage flows for the same
localities (Bachra Colliery 15,946.8 KLD; Urimari Colliery 200 KLD;
Giddi Colliery 1,525 KLD; Rajrappa Colony 1,500 KLD; Bhurkhunda
Colliery 312 KLD) — those are sewage, rowed in drains.csv, and are
never mixed into these mine-water figures.

## Overlap with drains.csv — read before reusing

The 12 mine-water rows are the SAME discharges the drains file rows as
industrial drains (drains.csv, flow in `flow_raw` only, no BOD load
assigned, data_status `unmeasured`). The 10.946 MLD here must NOT be
added to any drains total, and the drains file's mine-water flows must
not be re-added here as a second total. Each mine row's notes carry this
cross-reference. The IISCO outfall cluster is likewise rowed in both
files (drains.csv as one unmeasured drain; here as the plant row) with
no figure in either.

## Cooling water — excluded, and nothing to exclude

Once-through cooling water from thermal power stations is NOT trade
effluent: it carries heat, not BOD load in the sense this file's figures
carry, and it is excluded from every total (Chambal precedent: KSTPS
2,856 MLD cooling water excluded). No Damodar thermal station publishes
a cooling-water volume in any source used — BTPS, CTPS, TTPS, Mejia,
DVC Durgapur and DPL all record ash-pond recirculation / wastewater
recycling instead — so there is no cooling-water figure to exclude, and
none is invented. If a DVC water-balance sheet surfaces with a
cooling-water volume, it belongs in the row's notes, not in
`effluent_mld`.

## ETP capacities are not flows

Four Durgapur ETP/STP capacities from the WB ADDA MPR June 2020 are
recorded in row notes, never as effluent figures: DSP 6 MLD, DPL
5 MLD, DVC 1.32 MLD (plant unattributed in the MPR — recorded on the
DVC Durgapur row with that caveat), plus "ABL 0.5 MLD", whose identity
could not be established from any source found and which is therefore
NOT attributed to any plant (see "What is genuinely unpublished").
Tenughat's ETP (4 MLD, under installation June 2024) is likewise a
capacity, recorded in notes; its 3 MLD figure is expected GENERATION,
not the ETP's flow.

## Coordinates

- Town/locality centroids from the sibling files
  (`work/geocode_all.json`, `work/geocode_drains_damodar.json`) unless
  stated otherwise; industries are NOT snapped to the river.
- **Published GPS (not centroids):** Moonidih washery 23.74180 N,
  86.28160 E and Dugda washery 23.73760 N, 86.1512 E, from the 2024
  Bioscan washery paper (sampling-site coordinates).
- **Fallbacks, all flagged in `coord_status`:**
  - Giddi, Karma, Religarha: no Nominatim hit (Karma's bare hit is a
    wrong place in Godda district, 25.15, 87.48). Plotted at the Urimari
    centroid — the nearest geocoded colliery locality in the same
    Barkagaon coalfield. Same fallback as the drains file.
  - Siyaljori (ESL Steel) and Balidih (Sundaram Steels): no Nominatim
    hit on three queries each (see `work/geocode_industries_damodar.json`
    and `work/geocode_industries_damodar2.json`). Plotted at the Bokaro
    Steel City centroid — Balidih is the Bokaro Industrial Area adjoining
    Bokaro Steel City; Siyaljori is in the same district with no
    geocodable point.
  - Bhurkunda: the bare "Bhurkunda" hit is a wrong place (25.0866386,
    87.6552738, Sahibganj district, 174 km away); the rows use
    "Bhurkunda, Ramgarh, Jharkhand" (23.6573383, 85.351855). Same trap as
    the drains file.
  - Bachra: the sibling drains geocode ("Bachra, Keredari, Hazaribagh",
    23.6905539, 85.0711288) is reused for consistency; the mine is in the
    Barkagaon coalfield and the hit's district label is noted in the row.
  - Bokaro Thermal (BTPS): no separate sibling geocode; plotted at the
    Chandrapura centroid, the nearest geocoded Damodar-side town in the
    same pocket.
  - Tenughat TPS: plotted at the Tenughat centroid; the plant address is
    P.O. TTPS, Lalpania (centroid 23.7402273, 85.7517641, ~0.7 km away).
  - Chasnalla: Nominatim hit is "SAIL Chasnalla ADM Building, Baliapur,
    Dhanbad" (23.6646976, 86.4455976) — the washery's own administrative
    building, the closest published point.
- No plant-gate coordinates are published for any of the 27 rows.

## What is genuinely unpublished

- **The volume any steel plant actually discharges to the Damodar.**
  BSL: generation only (79.44 MLD) with conflicting spot flows. DSP:
  ZLD by design, no discharge figure. IISCO: ZLD by condition, but
  outfalls exist and have exceeded phenol limits; no volume. ESL,
  Sundaram, Alloy Steels: no volume, no discharge route.
- **Any district- or basin-level aggregate of industrial units and
  effluent for the Damodar basin.** The Jharkhand MPR Jul–Aug 2026
  reports 379 water-polluting industries in the STATE generating 299.558
  MLD, with 246 units having ETPs and 133 connected to CETPs — but that
  is the whole state, not the basin, and the MPR names no Damodar-basin
  cut. No equivalent of the Hindon's UPPCB district table was found.
  The two CETPs the MPR names (Ranchi 3.5 MLD + 0.02 MLD; Adityapur
  1,200.7 KLD) are outside the Damodar basin and are not rowed.
- **Per-washery discharge volumes.** Moonidih and Dugda have published
  effluent quality (BOD ~1.83–1.84 mg/l) but no volumes; Chasnalla,
  Sawang and Kathara washeries have no volumes either. The 2009 Lok
  Sabha answer that all CCL/BCCL washeries were converted to closed
  circuit with "no effluent being discharged without treatment into the
  feeder nallahs" is the only published basin-wide statement, and it
  gives no per-washery figure.
- **Thermal-station trade-effluent volumes and cooling-water volumes**
  for all six DVC/WBPDCL plants. Only TTPS states an expected generation
  figure (3 MLD).
- **The identity of "ABL (0.5 MLD)"** in the ADDA MPR's Durgapur
  STP/ETP list. Not attributed to any plant.
- **Any geocoded list of the basin's non-GPI water-polluting
  industries.** The NGT affidavit's Bokaro lists name dozens more units
  (hard/soft coke units, mineral-grinding units, misc. industries,
  ferro-alloy units) with products and pollution-control arrangements
  but no effluent figures or discharge routes; they are not rowed. The
  Dhanbad/Ramgarh equivalents of those lists were not in the affidavit
  copy consulted.
- **Koderma TPS and Maithon Power (MPL).** Both are DVC-area thermal
  plants, but Koderma TPS sits on the Barakar and Maithon on the Barakar
  at Maithon dam — the Barakar is a Damodar tributary with no named
  drains in this dataset and no rows folded in. A future Barakar worker
  should pick them up; they are excluded here, not overlooked.

## Compliance context

- **Bokaro Steel Plant:** treated effluent monitored three-tier (online
  CEQMS to JSPCB/CPCB servers, twice-daily in-house sampling, third-party
  NABL/MoEFCC lab); SAIL reports quality within norms. Township sewage
  31.972 MLD treated in six lagoon STPs, discharged to the Garga (STPs
  dataset). Bokaro Power Supply Co. (358 MW captive power, inside the BSL
  premises, ash pond with re-circulation) is not rowed separately.
- **Durgapur Steel Plant:** 2022 EC requires ZLD; WBPCB CTO Aug 2025
  (partial scope, see above). Tamla Nala is the historical discharge
  route.
- **IISCO Burnpur:** phenol exceedances at Dihika/Damra outfalls Jan–Feb
  2015 (WBPCB direction 20.03.2015); EC requires zero discharge. The
  plant's further expansion to 7.1 MTPA (EC June 2025) post-dates this
  file.
- **ESL Steel:** ETP with recirculation; CTO not obtained; matter
  sub judice (NGT affidavit, Nov 2025); NGT OA 83/2023 air complaint
  referred to a JSPCB/DM Bokaro joint committee.
- **Tenughat TPS:** ETP 4 MLD under installation (June 2024), ash-water
  recirculation system ordered 15.03.2024; ZLD claimed for ash water and
  plant-area effluents once complete.
- **Mejia TPS:** NGT order 14.02.2023 — ash ponds overflowing, ash-laden
  water to a canal, ash-dyke breach since 2007; compensation assessed at
  Rs 128.57 crore in total. BTPS: FGD in commercial operation 22.06.2024
  (Lok Sabha answer 06.08.2026).
- **JSPCB's own framing** (action plan, Ch. II): "the liquid discharge
  from industries into the river is within the prescribed norms. This
  means untreated sewage discharge is the main cause of pollution of
  Damodar water, although further confirmatory investigation may be
  required." The file records that claim without endorsing it — the
  missing discharge volumes above are exactly what a confirmatory
  investigation would need.
- **Enforcement:** DC Dhanbad's report of 30.03.2024 (NGT OA 200/2014)
  records Rs 4,37,47,769 environmental compensation recovered from
  industries for damage to the Damodar; the report does not name the
  industries in the copy consulted, so no row is built from it.

## Sources filed

- `raw/ngt_oa200_2014_dc_bokaro_compliance_annexures.pdf` (+ `.txt`) —
  NGT OA 200/2014 DC Bokaro compliance report annexures (20 pages, filed
  June 2024): SAIL/BSL letter 17.06.2024, TTPS letter, CTPS compliance
  form, Phusro industrial-effluent section ("N.A.").
- `raw/jspcb_damodar_action_plan_readkong.html` — JSPCB Action Plan for
  Rejuvenation of Damodar River in Jharkhand (OA 673/2018), readkong
  mirror (crawled 06.11.2026); the industrial effluent tables are the
  source of all 12 mine-water rows. The original JSPCB PDF was not
  obtainable in this session.
- `raw/ngt_oa200_2014_affidavit_jharkhand_20251127.pdf` (+ `.txt`) —
  NGT OA 200/2014 affidavit of Jharkhand, 27.11.2025 (already in `raw/`
  from the STPs worker): list of major industrial units, Bokaro.
- `raw/wb_adda_mpr_june2020.pdf` (+ `.txt`) — WB ADDA MPR June 2020
  (already in `raw/`): Durgapur STP/ETP capacities (DSP 6, DPL 5, ABL
  0.5, DVC 1.32 MLD).
- `raw/washery_paper_bioscan2024_notes.txt` — facts extracted from the
  Bioscan 2024 washery paper (GPS, BOD, WQI) with its URL; the paper
  itself was read via search-result text (slideshare mirror).
- Read via browser fetch on 27.11.2026, no local copy (direct download
  blocked): SAIL BSL EC compliance report Oct 2020–Mar 2021
  (https://www.sail.co.in/sites/default/files/steel-plants/2021-06/Final-EC-Compliance-Report.pdf);
  SAIL DSP EC compliance reports Apr–Sep 2018 and Oct 2023–Mar 2024
  (sail.co.in); SAIL IISCO EC compliance report Oct 2025–Mar 2026
  (sail.co.in); WBPCB CTO WBPCB/7021442/2025 for DSP, 12.08.2025
  (ocmms.nic.in); WBPCB direction to IISCO, 20.03.2015
  (https://www.wbpcb.gov.in/writereaddata/files/arc_reg_order/20150320_IISCO_burnpur.pdf);
  NGT order 14.02.2023, Legal Aid Services-West Bengal vs Union of India
  (indiankanoon.org/doc/38967077/); NGT order 03.03.2023, OA 83/2023
  (greentribunal/cmtb2b S3 copy); Lok Sabha answers Q 162 (20.11.2000,
  BTPS ash dyke) and Q 3083 (06.08.2026, BTPS/CTPS FGD and ash).
