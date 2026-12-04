# Hindon industries — notes

## What this file is

13 aggregate rows: **7 district aggregates** carrying the basin's
effluent figure, plus **6 cluster/CETP rows with no effluent figure**.
No per-factory rows exist, because no published source names AND locates
an individual Hindon-basin factory with an effluent figure.

## The district rows — source table

UPPCB report dated **09.07.2024**, reproduced in the NGT order of
11.07.2024 (OA 859/2022 with OA 512/2024). "Effluent generation" is
UPPCB's term for what the district's industries generate, against
installed treatment capacity:

| District | Units | Dry process / ZLD | Effluent generation (KLD) | Installed treatment capacity (KLD) |
|---|---:|---:|---:|---:|
| Muzaffarnagar | 56 | 16 | 29,046 | 29,046 |
| Saharanpur | 47 | 2 | 17,104 | 17,104 |
| Ghaziabad | 219 | 6 | 13,542.9 | 13,542.9 |
| Shamli | 6 | 3 | 3,480 | 3,480 |
| Gautam Buddh Nagar (Greater Noida) | 24 | 1 | 3,836 | 4,200 |
| Meerut | 5 | 2 | 2,810 | 2,810 |
| Baghpat | 1 | 0 | 1,000 | 1,000 |
| **Total** | **358** | **30** | **70,818.9** | **71,182.9** |

The seven district rows sum to **70.8189 MLD**, exactly the published
basin total. UPPCB reports the treatment gap as nil in every district
(Gautam Buddh Nagar's capacity even exceeds its generation). The same
report states 81 of the 358 units were non-compliant: show-cause notices
to 51, closure orders to 13, environmental compensation of ₹156.26 lakh
imposed — the amount actually recovered is not stated.

## What the effluent figure is — and is not

The CSV's `effluent_mld` is UPPCB-reported effluent **generation**: not a
measured discharge, not a consented limit, and never added to any drain's
BOD load. The cluster/CETP rows carry no effluent figure at all, so the
basin total is counted exactly once.

## The 357 industries / 72,170 KLD figure — provenance

The widely quoted "357 industries discharging 72,170 KLD" comes from a
**Down to Earth news item dated 16.11.2024** ("A river lost…"), quoted
verbatim by the NGT in its order of 27.11.2024 (OA 1338/2024, suo motu).
CPCB's reply in that OA (17.03.2025) treats the figures as the news
item's allegation, not as its own finding. **The Down to Earth article
does not state which inventory its figures come from**, and no source
used here reproduces 357 / 72,170 exactly. The closest published table
is the UPPCB 09.07.2024 return above: **358 units / 70,818.9 KLD** —
one unit and 1,351 KLD apart. The difference is unresolved in the sources
used (likely a slightly different UPPCB return, or a transcription
difference). The CSV therefore uses the UPPCB table, and 72.17 MLD is
**not** entered as an effluent figure anywhere in it.

A third, inspection-based figure exists and is lower: CPCB's own GPI
inventory (see below) found **42.59 MLD discharged by 240 operational
GPIs in the 2023 inspection** (BOD 1.09 TPD), and **44.4 MLD / 1.87 TPD
from 258 operational GPIs in 2021–22**. That is a different universe —
discharge by operational grossly polluting industries only — not total
industrial effluent generation, so it does not contradict the UPPCB
figure; the two must not be mixed. Older press-reported figures point
the same way: a 2015 CPCB survey found 232 factories generating 65,646
KLD, and a 2016 inter-departmental committee counted 265 industries
discharging ~70 MLD.

## The CPCB GPI inventory — cross-check (not the row basis)

CPCB, "Pollution Source Mapping of River Hindon & its Tributaries and
Restoration Plan for Polluted Stretches" (Aug 2023), Ch. 7, Tables 36–45,
annexed to CPCB's reply of 17.03.2025 in OA 1338/2024:

- **2022–23: 375 GPIs** (Uttar Pradesh 365; Uttarakhand 10). 2021–22:
  373 GPIs (UP 363; UK 10).
- 2022–23 sector split: Textile 257, Pulp & Paper 53, Slaughter House
  17, Sugar 15, Food & Beverages 13, Distillery 10, Tannery 6, Others 3,
  Pharmaceutical 1.
- 2022–23 district split (UP + UK): Ghaziabad 230, Muzaffarnagar 45,
  Gautam Buddh Nagar 36, Saharanpur 33, Haridwar 10, Baghpat 7, Hapur 5,
  Shamli 5, Meerut 4. (Hapur and Haridwar are in CPCB's inventory but
  not in UPPCB's 09.07.2024 table — different coverage, see below.)
- Geography: Ghaziabad is the textile hub (204 of 257 textile GPIs);
  Muzaffarnagar is the pulp & paper hub (35 of 53). Basin-wide: 15 sugar
  mills (6 standalone, 3 with co-gen, 5 refinery) and 10 distilleries
  (2 non-operational), per CPCB Ch. 8.
- Compliance (2023 inspection): 42 of 375 GPIs non-complying with
  discharge norms or without valid consent (UP 41, UK 1); show-cause
  notices to 31, closure directions to 11.
- 2023 UPPCB list: 412 units in the basin (278 GPIs, 82 non-GPIs,
  42 closed/dismantled/surrendered/other) — Table 45.

The UPPCB and CPCB counts differ because they are different exercises
(UPPCB's 358 "present industries" in its NGT return vs CPCB's GPI
inventory, which uses the GPI definition — ≥100 kg/day BOD load and/or
hazardous chemicals — and covers Hapur and Haridwar as well). The CSV
uses the UPPCB table because it is the only district-level breakdown
with an effluent figure that sums to a published basin total; the CPCB
district counts are quoted in each row's notes as a cross-check.

## The cluster / CETP rows

- **Tronica City CETP** (Ghaziabad, via Jawli drain): the only CETP in
  the basin confirmed operating in the sources used. It discharges
  treated effluent via the Jawli drain into the Hindon near Bhenara
  Khurd village; 43 GPIs sit in the Jawli catchment (7 textile dyeing,
  36 yarn/textile processing) + 1 non-GPI. No installed capacity,
  treated flow or outlet quality is published in the sources used, so
  no effluent figure is given. CPCB action point: upgrade the CETP and
  ensure compliance.
- **Five clusters where CPCB recommends a CETP be installed** (Ch. 8;
  none is recorded as built in the sources used): Roop Nagar & Arya
  Nagar, Loni (~80 textile units); Sahibabad Site-4 (~60 mixed units);
  Karedha Industrial Area (~10 units plus many recycling/processing
  units); Dhamola & KD (Kamdhenu) Complex drain catchment, Saharanpur
  (~15 textile units and others); Surajpur Industrial Area, Greater
  Noida (~14 textile units and others). No per-cluster effluent figure
  is published for any of them.
- A CETP discharging into the Jatt Mujhera / Dhandera drains in
  Muzaffarnagar is referred to in CPCB's drain tables, but its name,
  location and capacity are not given, so no row is built for it.

## Coordinates

Town/place centroids from Nominatim (work/geocode_industries_results.json,
2026-11-27; Tronica City re-queried the same day). `coord_status` on
every row says what the point is. Karedha has no geocoder hit, so its
cluster row is plotted at the Ghaziabad town centroid and says so. No
individual factory location is published in the sources used.

## What is genuinely unpublished

- Per-unit effluent volumes, discharge quality and locations for any
  Hindon-basin industry. CPCB's drain narratives name some units
  (Star Paper Mill; Soofi, Anant, Balaji, Ekta and Krishna Board Mills;
  Daya Sugar Mill; Triveni Engineering, Deoband; Sir Shadi Lal
  Distillery; Bajaj Sugar; Disha Paper Industries; Indian Potash Ltd
  sugar unit) but give no coordinates and no per-unit effluent figure,
  so no per-factory rows are built.
- Installed capacity, treated flow and outlet quality for the Tronica
  City CETP, and for the five proposed CETPs (which do not exist yet in
  the sources used).
- Haridwar district (Uttarakhand): 10 GPIs in CPCB's inventory
  (2,622 KLD discharge, 2021–22) sit outside UPPCB's seven-district
  table and outside this single-state (Uttar Pradesh) file; recorded
  here so the omission is visible, not hidden.
- Any geocoded list of the basin's non-GPI water-polluting industries
  (metal recycling/processing, galvanising, painting, etc.): CPCB Ch. 8
  directs UPPCB to compile one; none was found published.

## Sources filed

- `raw/cpcb_reply_oa1338_2024.pdf` (+ `.txt`) — CPCB reply 17.03.2025
  in OA 1338/2024, annexing the Aug 2023 source-mapping report.
- `raw/ngt_oa859_order_20240711.pdf` (+ `.txt`) — NGT order 11.07.2024,
  OA 859/2022 with OA 512/2024, reproducing the UPPCB 09.07.2024 report.
- `raw/uppcb_affidavit_oa859_20261031.pdf` (+ `.txt`) — UPPCB affidavit
  31.10.2026 in OA 859/2022 (checked; adds STP compliance and
  prosecution material, no new industry effluent table — not used for
  any row). Filed by a parallel worker; read-only here.
