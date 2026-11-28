# New themes research — s.advitya, 2026-11-28

Three new directions for the map, discussed with John on
2026-11-28. The test John set: a glaring issue with no
collation — the way the drains and STPs were. AQI maps are
already well served by existing sites, so they are not the
differentiator.

## 1. Sewage treatment gap per town — approved to add

For each town: sewage generated vs treatment capacity vs
plants actually running. The gap is why the drains are
full, and no one has put it on a map town by town.

Data: CPCB sewage / STP inventories (national figures to
be checked against the latest CPCB inventory before
publishing — do not quote a percentage from memory) plus
this repo's own STP and town data. Same pattern as the
drains work: show the gap, name the responsible office.

## 2. Industries and slaughterhouses near water bodies — next option, conditional

John approved this as the next option, with a condition:
only where they sit close to a water body, and only if the
data genuinely covers all of India.

Data to check first: CPCB Grossly Polluting Industries
list, state pollution control board data, slaughterhouse
licensing / FSSAI and state data. If coverage is patchy
or state-only, park it rather than publish a partial map.
The repo's Ganga industries file (25 entries) is the
seed, not the dataset.

## 3. Lakes and ponds shrinking — research done 2026-11-28

Question John asked: are lakes and ponds shrinking, and
do we have data for them? Answer: yes, the data exists.
What nobody has done is the national collation — which
water bodies shrank, by how much, and what sits on them
now.

### Data sources (verified 2026-11-28)

- **First Census of Water Bodies, Ministry of Jal Shakti
  (2023).** 24,24,540 water bodies enumerated across
  India (97.1% rural, 2.9% urban), with type, condition,
  use, storage capacity and encroachment status.
  All-India and state-wise reports published at
  jalshakti-dowr.gov.in. This is the inventory — a
  one-time census, not a time series.
- **ISRO NRSC Water Bodies Information System (WBIS) on
  Bhuvan.** Fortnightly water-spread area since 2012 for
  12,500+ water bodies, with monthly scenarios per water
  body. This is the "is it shrinking" measurement, but
  it covers 12,500 bodies against 24 lakh in the census,
  so small ponds and tanks are under-represented.
- **JRC Global Surface Water (Pekel et al., Nature
  2016).** Monthly water occurrence at 30 m resolution
  from 1984 to the present, built from three million
  Landsat images, free. The long baseline — but it mixes
  seasonal variation with real loss, so per-lake change
  needs seasonal care.
- **National Wetland Atlas (SAC / ISRO)**, on Bhuvan.

### City evidence (Bengaluru, IISc)

- Ramachandra et al. (IISc, Centre for Ecological
  Sciences): Greater Bengaluru water bodies down 79% in
  area between 1973 and 2010 (207 water bodies in 1973
  to 93 in 2010); built-up area up 632% in the same
  period.
- 2016 field survey of 105 wetlands: 98% of lakes
  encroached (illegal buildings, slums, commercial).
- Karnataka legislature committee (2014): about 11,000
  acres of lakebed encroached across 1,545 lakes in
  Bangalore Urban and Rural districts.

### What is missing

No national map of which water bodies shrank, by how
much, and what is on them now. The census gives the
inventory and encroachment status once; WBIS and JRC
give the change over time for the larger bodies. A
pilot on one city (Bengaluru) should come before any
national claim.

## Parked for now

- Taps installed vs water actually flowing (Jal Jeevan
  Mission) — parked by John, 2026-11-28.
