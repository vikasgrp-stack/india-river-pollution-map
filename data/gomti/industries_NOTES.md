# Gomti industries — notes

## What this file is

`industries.csv` / `industries.geojson` carry **7 district aggregate rows**
for the Gomti basin (30 water-polluting industries, 29.847 MLD combined
effluent discharge), built from the UPPCB action plan. There is no CETP in
the Gomti basin in the sources used, and no cluster row with a published
effluent figure, so there are no CETP/cluster rows.

## Source

UPPCB, "Action Plan for Restoration of Polluted Stretch of River Gomti,
from Sitapur to Kaithi (District Ghazipur)", prepared under the NGT order
of 20 September 2018 (OA 673/2018) for the Priority-III polluted stretch.

- The UPPCB website (uppcb.com/action-plans) was unreachable from this VM,
  so the plan was read from the full-text reproduction on Scribd
  (https://www.scribd.com/document/718242685/rivers-gomti); the Scribd page
  HTML is saved as `raw/uppcb_gomti_action_plan_scribd.html`.
- **As-of date:** the copy consulted prints no publication date. The plan
  cites 2018 river monitoring data, action timelines running to December
  2019, and a bid opened 22.05.2019, so `as_of` is recorded as **2019**
  (year precision) — not a precise date. The figures are therefore ~7 years
  old and pre-date the 2024–2026 Lucknow STP additions (e.g. the 39 MLD
  Daulatganj plant completed November 2024).
- Build script: `work/build_industries_gomti.py`. The full 30-unit table is
  saved as `work/gomti_industry_units.json` and reproduced below.

## What the figures mean

- The plan's executive summary: **30 water-polluting industries** in the
  polluted stretch discharge **~30 MLD of treated industrial effluent**,
  out of a total ~865 MLD (835 MLD sewage + ~30 MLD industrial) through
  68 drains and direct discharges. The plan states the industrial
  estimates "are based upon the consented discharge quantified from the
  units" and warns actual discharge "may be more than the estimates owing
  to over discharge by consented industries and discharge from illegal
  units operating in non-conforming areas".
- **Effluent figures here are effluent DISCHARGE as reported by UPPCB —
  consented figures, never measured discharges — and they are never added
  to any drain's BOD load.** The plan separately counts 646 industrial
  units in the catchment for hazardous waste (73,278.733 tonnes/annum);
  that is a different inventory from the 30 water-polluting industries and
  is not a row here.
- **Appendix-3 vs Appendix-3A.** The plan gives per-unit discharges twice
  and they disagree on 18 of the 30 units (table below). The figures used
  here are the **Appendix-3A** (gap analysis) discharges, because each 3A
  discharge pairs with a water-consumption figure and the 3A set sums to
  **29,847 KLD = 29.847 MLD**, reproducing the plan's own "~30 MLD"
  headline; the Appendix-3 set sums to only ~27.69 MLD. The Appendix-3
  value is recorded as the alternate wherever it differs.
- **Domestic sewage inside the "industrial" total.** HAL Korwa's 2,765 KLD
  is 2,750 KLD domestic + only 15 KLD industrial, and BHEL's 900 KLD is
  600 KLD domestic + 300 KLD industrial (Appendix-3A remarks). So the
  basin's industrial-only effluent is about **26.5 MLD**, not 29.8 MLD.
  The district rows keep the plan's headline figures and flag this here.
- **Amethi dominates:** Indogulf Fertilizer alone is 12,240 KLD — 41% of
  the basin's industrial effluent — and Amethi district (3 units) is 53%
  of the basin total. Sitapur has the most units (12 of 30).
- **Jaunpur has no water-polluting industry in the plan's 30** — its load
  is sewage. Likewise none in Pilibhit, Shahjahanpur, Lakhimpur Kheri,
  Ghazipur or Varanasi districts in this inventory. The polluted stretch
  as inventoried starts at Sitapur.
- **Unnao's Brindawan Bottlers discharges to the Sai river**, a Gomti
  tributary that joins near Jaunpur — not to the Gomti directly. It is
  counted in the Unnao aggregate and flagged here and in the row notes.

## District aggregates (the 7 rows)

| District | Units | Effluent (MLD) | Plotted at |
|---|---|---|---|
| Sitapur | 12 | 5.124 | Sitapur town (27.57, 80.66) |
| Lucknow | 6 | 5.036 | Lucknow (26.85, 80.95) |
| Barabanki | 4 | 2.380 | Barabanki town (26.9263, 81.193) |
| Amethi | 3 | 15.905 | Jagdishpur town (26.4561, 81.6198) — all 3 units are in Jagdishpur |
| Sultanpur | 1 | 0.250 | Sultanpur town (26.2583, 82.0722) |
| Hardoi | 2 | 0.740 | Hardoi town (27.42, 80.12) |
| Unnao | 2 | 0.412 | Unnao town (26.55, 80.49) |
| **Total** | **30** | **29.847** | |

Town coordinates are Wikipedia town coordinates (Amethi/Jagdishpur:
Nominatim). Rows are plotted at the district town centroid per the project
convention; unusually for this basin, the individual unit locations ARE
published (Appendix-3 lat/lon, reproduced below), so the aggregate points
are a presentation choice, not a data gap.

## The 30 units (UPPCB Appendix-3/3A) — full table

Discharge is Appendix-3A (KLD); "App-3" is the Appendix-3 figure where it
differs. Coordinates are as published in Appendix-3. ZLD = zero liquid
discharge.

| # | Unit (district) | Sector | Discharge (KLD) | App-3 | Receiving drain/channel | Lat, Lon |
|---|---|---|---|---|---|---|
| 1 | Aasan Ind. Area, Sarai Maluhi (Sitapur) | textile dyeing | 65 | 65 | Sarayan | 27.5494, 80.7161 |
| 2 | Dalmia Chini Mill, Ramgarh (Sitapur) | sugar | 750 | 750 | Garra Nala | 27.3261, 80.6267 |
| 3 | Dalmia Chini Mills, Jawaharpur (Sitapur) | sugar | 1,000 | 1,000 | Sarayan | 27.5244, 80.5581 |
| 4 | Dalmia Chini Mills, Jawaharpur (Sitapur) | distillery | 0 (ZLD) | 0 | Sarayan | 27.5244, 80.5581 |
| 5 | JB Daruka Paper, Adbaniya (Sitapur) | paper | 850 | 0 (says ZLD) | Sarayan | 27.5911, 80.6072 |
| 6 | Kamlapur Chini Mill, Kamlapur (Sitapur) | sugar / pulp & paper | 345 | 1,415 | Nala Pirai / Sarayan | 27.4109, 80.8327 |
| 7 | Madhu India Deco Ltd, Atariya (Sitapur) | textile dyeing | 160 | 0 | Gomti (direct) | 27.1758, 80.8493 |
| 8 | Mohd Aafaq Mohd Ashfaq, Laherpur Rd (Sitapur) | yarn / textile | 20 | 1.35 | Gandsanar Nala | 27.5026, 80.9895 |
| 9 | Avadh Sugar Mill, Hargaon (Sitapur) | distillery | 0 (ZLD) | 2.4 | local drain | 27.7738, 80.7322 |
| 10 | Avadh Sugar Mill, Hargaon (Sitapur) | sugar | 1,624 | 0 | Goan Nala | 27.7738, 80.7295 |
| 11 | Kishan Sahakari Chini Mills, Mahmoodabad (Sitapur) | sugar | 250 | 500 | irrigation canal | 27.3023, 81.1025 |
| 12 | Singhaniya Milk Product, Ramnagar (Sitapur) | milk processing | 60 | 180 | Sarayan | 27.5509, 80.6285 |
| 13 | C.P. Milk & Food Products, Lucknow | milk processing | 900 | 900 | Kukrail Nala | 26.9355, 80.9777 |
| 14 | Eveready Industries, Aishbagh (Lucknow) | metal surface treatment | 170 | 170 | Haider Canal | 26.8382, 80.8944 |
| 15 | HAL Ltd, Faizabad Road (Lucknow) | heavy engineering | 1,766 | 1,766 | Kukrail Nala | 26.8701, 80.9914 |
| 16 | Lucknow Producer Co-op Milk Union, Jopling Rd (Lucknow) | milk processing | 300 | 300 | Haider Canal | 26.8574, 80.9661 |
| 17 | Scooter India Ltd, Sarojini Nagar (Lucknow) | automobile | 900 | 900 | Loni Nala | 26.7385, 80.8525 |
| 18 | Banaskantha District Dairy, CG City (Lucknow) | milk processing | 1,000 | 1,000 | local drain | 26.7869, 81.0256 |
| 19 | Amroon Foods, Kursi Road (Barabanki) | slaughter house / meat | 765 | 800 | Reth river | 27.0386, 81.0302 |
| 20 | Brindawan Bottlers, Shafedabad (Barabanki) | food & beverages | 635 | 634 | local drain | 26.9031, 81.1226 |
| 21 | Haidergarh Chini Mill, Pokhra (Barabanki) | sugar | 480 | 400 | local drain | 26.5928, 81.3038 |
| 22 | C.P. Milk & Food Products (Barabanki) | milk processing | 500 | 600 | Reth river | 27.0140, 81.0390 |
| 23 | BHEL, Jagdishpur (Amethi) | heavy engineering | 900 | 150 | Industrial drain / Kadu Nala | 26.4893, 81.5559 |
| 24 | Hindustan Aeronautics Ltd, Korwa (Amethi) | heavy engineering / electroplating | 2,765 | 1,900 | Industrial drain / Kadu Nala | 26.2146, 81.8211 |
| 25 | Indogulf Fertilizer, Jagdishpur (Amethi) | fertilizer | 12,240 | 12,000 | Industrial drain / Kadu Nala | 26.5257, 81.6697 |
| 26 | Kisan Sahkari Chini Mill (Sultanpur) | sugar | 250 | 1,100 | Jamuria / chini mill nala | 26.2969, 82.0980 |
| 27 | Varun Beverages, Sandila (Hardoi) | food & beverages | 740 | 740 | Behta drain | 27.0940, 80.4400 |
| 28 | SAF Yeast Co, Sandila (Hardoi) | distillery / yeast | 0 (ZLD) | 0 | Behta drain | 27.0945, 80.4492 |
| 29 | Marsh Agro Foods, Bichpari (Unnao) | slaughter house | 0 (ZLD) | 412 | Loni drain | 26.5918, 80.5794 |
| 30 | Brindawan Bottlers, Makhdumpur (Unnao) | food & beverages | 412 | 0 (says ZLD) | Sai river | 26.6320, 80.6816 |

Appendix-3/3A disagreements (18 of 30): rows 5, 6, 7, 8, 9, 10, 11, 12,
19, 20, 21, 22, 23, 24, 25, 26, 29, 30 — see the App-3 column above. The
two most consequential are Avadh Sugar (sugar unit): 0 in App-3 vs 1,624
KLD in 3A; and the 412 KLD figure, which App-3 attaches to Marsh Agro
(row 29) while 3A attaches it to Brindawan Bottlers, Unnao (row 30) and
marks Marsh Agro ZLD.

## What is NOT here (gaps)

- **No CETP.** None of the sources used lists a common effluent treatment
  plant in the Gomti basin; the plan's Appendix-3B/3C/3D are action points
  for slaughter houses, textiles and electroplating, not CETPs.
- **No newer inventory.** The figures are the 2019 UPPCB plan's. CPCB's
  annual GPI inspections (e.g. the 2024 round: 2,186 GPIs inspected in UP)
  publish district-wise GPI counts, but no Gomti-basin split with effluent
  figures was found, so no newer row was added. A post-2019 UPPCB return
  (like the one used for the Hindon basin) would supersede this file.
- **NGT OA 298/2022** (named in the brief) could not be tied to a Gomti
  industry return: the live Gomti NGT matter found is the suo-motu
  OA 234/2025 (Lucknow stretch, from a May 2025 Hindustan Times report),
  and the older Gomti litigation is OA 673/2018 (polluted stretches) and
  OA 200/2014 (joint verification report, cited as a source in the plan).
  No industry effluent table was taken from any of those.
- **Distillery ZLD claims** (Dalmia, Avadh, SAF Yeast, Marsh Agro) are as
  reported by UPPCB; compliance is not independently verified here.
- The 27 polluting units reported by CSE (7 sugar, 5 yeast, rest small
  sector incl. an agro paper unit) is an older, differently-scoped count
  and was not used as a row source.
