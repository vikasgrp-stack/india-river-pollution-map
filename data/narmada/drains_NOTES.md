# Narmada drains — notes

## What this file is

47 drains/nallahs/khadis that discharge into the Narmada or its
tributary the Hiran (via the Pariyat), built from two published
sources that complement each other:

- **CPCB, "Status of Sewage Generation & Treatment at Bank of River
  Narmada"** — per-drain sewage generation (MLD) for 14 Madhya
  Pradesh towns, reproduced in the NGT order dated 01.09.2025, OA
  71/2023(CZ) (Kirtikumar Sadashiv Bhatt vs Narmada Water Resource &
  Ors.), Central Zonal Bench, Bhopal. The same 14-town table also
  appears in the NGT order dated 31.10.2023 in the same case. No
  per-drain BOD is published in this table. Read via browser
  28 Nov 2026 (indiankanoon.org/doc/34888556/ and
  indiankanoon.org/doc/179432269/); the orders are not downloadable
  by curl (bot-gated), so no raw copy is filed — the table values
  are transcribed in `work/build_drains_narmada.py`.
- **GPCB Bharuch, Inspection Report No. GPCB/BHARUCH/PCBID-32988/
  34001-20/01/2026** (visit 26.12.2025; lab reports 08.01.2026),
  filed in NGT OA 103/2025(WZ) — five domestic outfalls on the
  north bank at Bharuch with published GPS and measured BOD/COD.
  File: `raw/gpcb_bharuch_affidavit_oa103_2025.pdf` (+ `.txt`).

Supporting sources: Sharma et al., "Assessment of Pollution Load
from worship remains disposal (Nirmalya Visarjan) in River Narmada",
Global Journal for Research Analysis 4(4), April 2015 (Mandla /
Jabalpur / Bheraghat town-level discharge to the Narmada + BOD;
names Shah Nalla, Khandari Nalla, Daroga Ghat Nalla, Dhobi Ghat
Nalla, Panchwati Ghat nalla); CPCB Annual Report 2010-11, ch. 10
(Ankleshwar FETP/CETP; Amlakhadi and Chhaprakhadi meet the
Narmada); Pure Earth, "Amlakhadi River" project page; Land Conflict
Watch, "In Ankleshwar, Activists Demand Closure of Effluent
Treatment Plant" (2018); Census of India 2011 — Bharuch
Municipality population 169,007.

## Town-name trap: Narmadapuram = Hoshangabad

The drains file uses **Narmadapuram** (the town's current official name —
Hoshangabad was renamed Narmadapuram in 2022) while people.csv and
stps.csv use **Hoshangabad** (the Census 2011 name). Same town, same
place. The verify script therefore lists Narmadapuram as a drains town
with no people.csv row — that is a naming difference, not a missing
town. The wiring worker must join Narmadapuram drains to the Hoshangabad
town row.

## Coverage

- **47 drains total**: 0 measured, 41 estimated, 6 unmeasured.
- **Measured (0)**: no Narmada drain has a published flow AND a
  published BOD for that drain, so there is no measured total. The
  Bharuch outfalls have measured BOD but no published flow; the
  CPCB drains have published flows but no BOD.
- **Estimated (41)**: published per-drain flow × 250 mg/l
  raw-sewage BOD (the Ganga v1.1 method), except Bharuch (estimated
  flow × measured GPCB BOD). Direct estimated total (excluding the
  Moti Nallah subsidiary, below): **188.43 MLD / 41.60 TPD**.
  Biggest: Khandari Nallah, Jabalpur — 60 MLD × 250 mg/l =
  **15.00 TPD**; Omti Nallah — 50 MLD → 12.50 TPD; Narmadapuram's
  two nallahs — 6.0 MLD each → 1.50 TPD each.
- **Subsidiary (1 of the 41 estimated) is EXCLUDED from the direct
  estimated total** because its flow joins another drain, not the
  river: Moti Nallah (32 MLD, treated) discharges into the Omti
  nala. Subsidiary subtotal: **32.00 MLD / 8.00 TPD** (kept
  separate; adding it to the direct total would double-count).
- **Unmeasured (6)**: Daroga Ghat Nallah (Jabalpur — named, no
  flow/BOD); Barmanghat Nallah (0.7 MLD generation but no discharge
  except in the rainy season); Shantinagar and Shahganj Nallahs
  (Budhni — tapped, treated sewage reused, no load assigned);
  Amlakhadi and Chhaprakhadi (Ankleshwar — industrial khadis, no
  flow or BOD published).
- **Tapped**: 2 fully tapped (Budhni Shantinagar; Budhni Shahganj),
  0 partially tapped, 45 untapped. Note the 2 tapped rows are the
  only ones in the file whose sewage is treated AND reused; the
  Jabalpur treated-effluent drains (Shah 0.55, Omti 50, Moti 32)
  still discharge to the river system and are Untapped.
- **Measured and estimated totals are kept separate and are never
  summed into a single "total pollution" figure.**

## Estimation method (in full)

Load = flow (MLD) × BOD (mg/l) ÷ 1000 (TPD), rounded to 2 decimals,
computed in `work/build_drains_narmada.py`, never hand-typed.

- CPCB rows: the table's per-drain sewage generation is used as
  flow_mld; BOD is the Ganga v1.1 standard 250 mg/l raw-sewage
  value, not a measurement for that drain. Where the table gives
  only a town total, it is apportioned equally across that town's
  named nallahs and the apportionment is stated in `flow_raw` and
  in the per-drain trace below (Amarkantak 0.98/2, Dindori 2.49/3,
  Narmadapuram 12/2, Omkareshwar 1.0866/7, Mandleshwar 1.624/2,
  Maheshwar 3.212/4, Badwani 7.303/2).
- Bharuch rows: flow by the Ganga v1.1 population method —
  169,007 × 185 lpcd × 0.8 = 25.01 MLD, apportioned equally across
  the 5 outfalls (5.0026 MLD each); BOD is the MEASURED GPCB value
  per outfall (26.12.2025 samples), not the 250 default. The samples
  were taken at the nearest approachable point (the exact outfall
  GPS was not approachable), so the BOD is diluted sewage and each
  Bharuch load is a lower bound.
- Tapped drains get no load even when a flow is published, because
  the flow does not reach the river.

## Per-drain trace (CPCB table values)

Town generation (MLD) from the CPCB table, and how each row uses it:

| Town | Table total | Rows (flow each) |
|---|---|---|
| Amarkantak | 0.98 | Gayatri 0.49, Savitri 0.49 |
| Dindori | 2.49 | Sanbara 0.83, Ward No. 3 0.83, Samsan Ghat 0.83 |
| Mandla | 10.25 | Navghat 0.5, Rangrej Ghat 2.0, Khai 7.75 |
| Jabalpur | 143.68 | Khandari 60, Shah 0.55, Omti 50, Moti 32 (subsidiary); Daroga Ghat — no flow; Panchwati Ghat 0.43 filed under Bheraghat; Barmanghat 0.7 filed as its own town, no dry-season discharge |
| Narmadapuram | 12 | Kisanpura 6.0, Bhilpura 6.0 |
| Budhni | 3.295 | Shantinagar 2.2 (tapped), Shahganj 0.015 (tapped); 1.08 MLD unnamed STP flow not listed as a drain |
| Kannod / Khategaon / Nemawar | 4.913 | Satavas Road 2.129, Khategaon City 2.744, Badi Khayi 0.016, Siddhghat 0.024 |
| Omkareshwar | 1.0866 | 7 nallahs × 0.1552 |
| Barwaha | 3.481 | Nurani Masjid 3.481 |
| Sanawad | 5.097 | Morghadi 5.097 |
| Mandleshwar | 1.624 | Sonia Nagar 0.812, Gangajha 0.812 |
| Maheshwar | 3.212 | 4 nallahs × 0.803 |
| Badwani | 7.303 | Anjad 3.6515, Tirchipulliya 3.6515 |
| Dhar (Dharmapuri) | 1.5 | No named nallah in the table — see gaps |

Bharuch outfalls (GPCB, samples 26.12.2025, reports 08.01.2026):

| Outfall (GPS) | BOD | COD | Load (5.0026 MLD) |
|---|---|---|---|
| Vejalpur River Bank (21.678053, 72.969168) | 47 | 313 | 0.24 TPD |
| Bharuch Fort Wall (21.691371, 72.996790) | 28 | 163 | 0.14 TPD |
| Chaddar Sahib Gurudwara (21.700676, 73.003474) | 31 | 179 | 0.16 TPD |
| Sardar Smarak School, Maktumpur (21.705455, 73.017694) | 21 | 182 | 0.11 TPD |
| Maktumpur Sub Post Office (21.707980, 73.024738) | 20 | 104 | 0.10 TPD |

All five had faecal coliform >1600 MPN/100 ml. Sample GPS differs
slightly from outfall GPS (nearest approachable point); both are
recorded in `flow_raw`.

## Conflicts / alternates (Dasna precedent)

- **Jabalpur discharge to the Narmada**: the 2015 Nirmalya study
  estimates 27 MLD at BOD 40 mg/l reaching the river (92.4 MLD
  generated), against the CPCB table's 143.68 MLD generation
  (2023-25). The CPCB table governs: it is newer, per-drain, and
  the 2015 figure predates Jabalpur's 8 operational STPs (83.43
  MLD) and the 60 MLD bioremediation. The 2015 figure is recorded
  here as the alternate, not used.
- **Mandla discharge**: 2015 study 1.7 MLD at BOD 60 mg/l
  actually reaching the river (major nalla dries up after ~3 km),
  against the CPCB table's 10.25 MLD generation. Same ruling: CPCB
  governs; 2015 is the alternate. Note the CPCB figure is
  generation at the drain, not necessarily flow arriving at the
  river.
- **Bheraghat Panchwati Ghat**: CPCB 0.43 MLD vs 2015 study
  0.13 MLD at BOD 60 mg/l. CPCB governs (newer, per-drain); 2015
  is the alternate.
- **Bharuch sewage generation**: the Ganga v1.1 population figure
  (25.01 MLD) vs a student project estimate of 37.91 MLD (80% of
  47.41 MLD water supply; academia.edu, "Planning & Designing of
  waste water treatment plant for Bharuch City"). The population
  method governs for consistency with the rest of the project; the
  37.91 figure is the alternate. If the 37.91 figure were used,
  each Bharuch outfall would be 7.58 MLD and the Bharuch load
  1.11 TPD instead of 0.74 TPD.
- **Treated-effluent BOD**: Shah (0.55), Omti (50) and Moti (32)
  Nallahs carry treated sewage, but no treated-effluent BOD is
  published, so the 250 mg/l default is used and each load is an
  upper bound. Khandari (60 MLD) is under in-situ bioremediation —
  same caveat.
- **Bharuch city population**: 169,007 (Census 2011,
  municipality) is used; some pages quote 148,391, which is the
  2001 figure mislabelled as 2011.

## Coordinates

Nominatim lookups 28 Nov 2026 (`work/geocode_narmada_drains.py`,
`work/geocode_narmada_drains.json`). Bharuch outfalls use
GPCB-published GPS. Rejected geocoder hits (wrong point, not
used): Nominatim "Mandla" (22.687, 80.582 — ~25 km NE of the real
town), Nominatim "Narmadapuram" (22.600, 77.927 — not the town),
Nominatim "Barwani" (21.751, 74.892 — ~30 km south of the real
town). Those three towns use published coordinates (Wikipedia:
Mandla 22.59778, 80.37139; Barwani 22.03, 74.9) with
`coords_corrected=True`. Barmanghat is not resolved in the
geocoder; the row is plotted at Barman Ghat (23.0323, 79.0175),
the published landmark at the Hiran–Narmada confluence, also
flagged corrected. All other drains are plotted at the Nominatim
town/ghat point with `coords_corrected=False` and a note in
`flow_raw` where the nallah itself was not resolved.

## The 102-nallah figure

The NGT orders quote "a total of 102 nallahs have been discharging
polluted water" (from the Vichar Madhya Pradesh paper on the
Narmada) and "24 cities that discharge their polluted water without
any treatment". No named, geolocated per-nallah list for the 102
exists in any source retrieved: the CPCB table names 40-odd
discharge points across the 14 MP towns, the GPCB inspection names
5 Bharuch outfalls, and the 2015 study names 5 more (3 of which
overlap the CPCB table). This file therefore covers **47 named
points, not 102** — the gap is stated, not filled by invention.
The remaining ~55 nallahs are unnamed in every public source
found, including the 16 small Mandla nallas and the 12 Bharuch
drains cited in the NGT order of 10.04.2024 (Sanjay Gandhi vs
State of Gujarat), whose names are not in the published order
summary.

## Gaps

- No per-drain BOD anywhere on the MP stretch — every MP load
  rests on the 250 mg/l default (or the treated-effluent caveat
  above). MPPCB's "River Narmada – Water Quality Report 2021-22"
  is river-water quality, not drain effluent.
- No per-drain flow for Ankleshwar's Amlakhadi/Chhaprakhadi, or
  for the FETP/CETP discharges (the FETP discharges to the sea via
  pipeline; only pipeline-break spills reach the Amlakhadi, and no
  spill volume is published).
- Dhar/Dharmapuri (1.5 MLD, STP working 2 MLD, treated water
  partly discharged to the river) has no named drain in the CPCB
  table — no row, recorded here.
- Gujarat towns between the MP border and Bharuch (Rajpipla,
  Kevadia, Jhagadia, Panoli, Zadeshwar) have no named drains in any
  source retrieved. Three GPCB "General Complaint" samples on the
  Zadeshwar bank (Revatmata temple BOD 16, Sardar Bridge BOD 8,
  Gurjar Pragati Mandal BOD 5, all 26.12.2025) are river-side
  samples, not outfalls, and are not listed as drains.
- The Narmada in Maharashtra (a short stretch near the
  MP–Maharashtra–Gujarat tri-junction) has no named drain in any
  source retrieved.
- Khandari Nallah's outfall point downstream of Jabalpur town is
  unpublished; the row is plotted at the Khandari locality.
- "Barmanghat Nana" in the CPCB table is a garbled name — the
  nallah name is uncertain (see the row note).
