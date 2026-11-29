Copied into the repo research_notes/ on 2026-11-29 — s.advitya

# Bengaluru lakes pilot — how the lakes changed, measured from free satellite water records

**Date:** 28 November 2026
**By:** s.advitya
**For:** India River Pollution Map — new theme "lakes/ponds shrinking", Bengaluru pilot
**Status:** Pilot measurement complete. This is a research note for review, not a published map layer.

## Short answer

**The city lost water; the famous lakes survived.** That is the honest one-line summary.

- Across the whole Bengaluru window I measured, water occurrence fell sharply: the JRC change product shows **4,282 ha lost vs 2,265 ha gained** between 1984–1999 and 2000–2021, a net loss of about 2,018 ha, and mean water occurrence down 26 percentage points. That matches the direction of the published IISc figures (Greater Bengaluru water area 2,324 ha in 1973 → 617 ha in 2010, stated in the papers as a 79% decline though their own table works out to 73.5% — see the IISc cross-check section; water bodies down from 207 to 93).
- But the 14 large, well-known lakes I measured individually do **not** show that shrinkage. Within their lake beds, detected open water is higher in recent years than in the late 1980s. That is not a contradiction — it is survivorship bias: these 14 are the lakes that survived. The loss happened mostly in the hundreds of smaller tanks and ponds that vanished entirely, which are not in this 14-lake set.
- **Bellandur is the one clear loser in the set.** Every method agrees it lost open water: yearly average 103.6 ha (1988–90) → 65.0 ha (2019–21), January water down 65% (116.5 → 40.3 ha), and 22 ha of its bed never held water again in 2000–2021 after holding it in 1984–1999.
- **The late-1980s numbers are not clean.** The satellite record for 1988 is thin (February and March 1988 have zero observations across the whole tile), and several lakes show implausibly low water in 1988–90 (Ulsoor 1.8 ha, Rachenahalli 7.9 ha) that then "reappears". Some of that is real restoration, but some is the satellite failing to see water under floating vegetation or in a hazy scene. So the "gains" for small lakes are overstated and should not be quoted as precise growth figures.

## What I measured

**Dataset:** JRC Global Surface Water (European Commission, Joint Research Centre), free GeoTIFF downloads from the JEODPP server. This is the Pekel et al. (Nature, 2016) dataset: 30 m Landsat-based water mapping, 1984 to present. I used three of its products:

1. **Yearly classification** — each pixel classified per year as seasonal water, permanent water, not water, or no observations.
2. **Change product** — change in water occurrence between 1984–1999 and 2000–2021, per pixel.
3. **Monthly history** — per-month water / not-water / no-observations, used for a same-month (January) comparison and for checking data quality.

**Why JRC and not ISRO WBIS/Bhuvan:** the task asked for a late-1980s baseline. WBIS water-spread data starts in 2012, so it cannot give a 1980s baseline. JRC goes back to 1984. WBIS was not used in this pilot; it could still be used later as a cross-check for the recent period only.

**Lakes:** 14 well-known Bengaluru lakes, located via OpenStreetMap (Nominatim) and measured inside their lake-bed footprints. The footprint for each lake is the set of pixels that were water at least once in 1984–2021 (JRC "maximum extent") within 150 m of the lake's OSM polygon. A 300 m buffer was run as a sensitivity check — results change by less than 1 ha per lake, so the footprint definition is not driving the results.

**Pixel area:** the JRC grid is 0.00025° per pixel, which at 13°N is **749 m² per pixel** (0.0749 ha), not the nominal 900 m² for 30 m. All hectare figures use 749 m².

**Periods compared:** 1988–1990 (late-1980s baseline) vs 2019–2021 (recent), with 2000–2002 as a middle period; plus the change product (1984–1999 vs 2000–2021) and a January-only comparison (Jan 1988 vs Jan 2020, same month, dry season).

## Results per lake

"Water" = pixels classified seasonal or permanent water. Footprint = lake-bed area that was water at least once in 1984–2021. Change product columns are occurrence 1984–1999 vs 2000–2021: "lost" = area where occurrence fell, "gained" = area where it rose, "full loss" is inside "lost" (water in the first epoch, never water in the second).

| Lake | Lake bed (OSM polygon) | Footprint | Water 1988–90 | Water 2000–02 | Water 2019–21 | Change: lost | Change: gained | Mean occurrence change | Jan 1988 → Jan 2020 |
|---|---|---|---|---|---|---|---|---|---|
| Bellandur | 314.6 ha | 220.2 ha | 103.6 ha | 178.8 ha | 65.0 ha | 114.3 ha | 101.4 ha | −14 pts | 116.5 → 40.3 ha (−65%) |
| Varthur | 153.9 ha | 114.4 ha | 28.6 ha | 89.4 ha | 43.4 ha | 36.0 ha | 77.2 ha | +5.5 pts | 17.4 → 24.0 ha (+38%) |
| Ulsoor | 37.8 ha | 32.2 ha | 1.8 ha | 25.8 ha | 30.3 ha | 0.0 ha | 31.9 ha | +84.6 pts | 0.6 → 29.2 ha |
| Hebbal | 45.3 ha | 42.8 ha | 21.9 ha | 29.6 ha | 32.7 ha | 10.6 ha | 31.7 ha | +8.2 pts | 27.6 → 26.4 ha (−4%) |
| Sankey Tank | 12.5 ha | 9.2 ha | 6.5 ha | 7.3 ha | 8.9 ha | 3.9 ha | 3.9 ha | +23.0 pts | 6.3 → 8.5 ha (+35%) |
| Agara | 26.7 ha | 23.4 ha | 5.2 ha | 0.2 ha | 18.7 ha | 3.3 ha | 20.1 ha | +47.1 pts | 3.0 → 1.7 ha (−42%) * |
| Madiwala | 82.6 ha | 68.6 ha | 32.6 ha | 35.5 ha | 62.8 ha | 4.0 ha | 64.7 ha | +50.3 pts | 28.9 → 44.7 ha (+55%) |
| Kaikondrahalli | 16.5 ha | 11.5 ha | 1.5 ha | 3.2 ha | 9.9 ha | 1.5 ha | 9.9 ha | +51.3 pts | 2.5 → 7.8 ha (+215%) |
| Rachenahalli | 35.8 ha | 35.5 ha | 7.9 ha | 34.0 ha | 28.6 ha | 4.9 ha | 30.0 ha | +20.6 pts | 0.1 → 27.3 ha |
| Jakkur | 46.2 ha | 42.5 ha | 16.3 ha | 36.4 ha | 36.5 ha | 9.4 ha | 32.5 ha | +20.9 pts | 8.5 → 31.9 ha (+274%) |
| Allalasandra | 13.9 ha | 9.0 ha | 0.8 ha | 0.0 ha | 8.1 ha | 0.4 ha | 8.5 ha | +90.3 pts | 1.0 → 7.6 ha (+629%) |
| Kasavanahalli | 12.7 ha | 10.6 ha | 1.3 ha | 7.0 ha | 9.2 ha | 0.4 ha | 10.0 ha | +46.0 pts | 0.0 → 8.8 ha |
| Puttenahalli | 8.4 ha | 1.3 ha | 0.0 ha | 0.0 ha | 0.4 ha | 0.0 ha | 1.3 ha | +100 pts | 0.0 → 0.0 ha † |
| Devarabisanahalli | 3.7 ha | 3.9 ha | 0.4 ha | 2.2 ha | 2.9 ha | 0.5 ha | 3.4 ha | +31.2 pts | 0.7 → 1.6 ha (+110%) |
| **Total, 14 lakes** | **810.6 ha** | **625.1 ha** | **228.4 ha** | **449.4 ha** | **357.4 ha** | **189.2 ha** | **426.5 ha** | — | **213.1 → 259.8 ha (+22%)** |

\* Agara's January figures are unreliable: only 25.6% of its footprint had observations in both Jan 1988 and Jan 2020, so the January comparison covers a quarter of the lake bed.
† Puttenahalli's OSM polygon looks wrong — only 13.9% of it was ever water in 1984–2021, and its footprint is 1.3 ha (about 17 pixels). Treat this row as unreliable; it does not affect the totals.

Full machine-readable table: `lakes-pilot/results_final.csv`.

## City-wide result (the IISc cross-check)

The 14 lakes sit inside a 54 × 44 km window (lon 77.40–77.90, lat 12.80–13.20). That window is much bigger than Greater Bengaluru (741 km²) and includes rural tanks around the city, so its absolute numbers are not directly comparable to IISc's Greater Bengaluru figures — but the direction is:

| Measure | Value |
|---|---|
| Ever-water area in the window, 1984–2021 | 6,615.8 ha |
| Change product, 1984–1999 → 2000–2021: area where occurrence fell | 4,282.4 ha |
| Change product: area where occurrence rose | 2,264.5 ha |
| Change product: net | **−2,017.9 ha** |
| Change product: area that was water in 1984–1999 and never water in 2000–2021 ("full loss") | 1,059.7 ha |
| Change product: area that was never water in 1984–1999 and became water in 2000–2021 ("full gain") | 606.4 ha |
| Mean change in water occurrence across ever-water pixels | **−26.4 percentage points** |
| Yearly total water in window, 3-year averages | 1988–90: 2,939 ha; 2000–02: 3,726 ha; 2019–21: 2,459 ha |

IISc (Ramachandra et al., "Conservation of Wetlands to Mitigate Urban Floods", and ENVIS Technical Report 93, 2015): Greater Bengaluru water area 2,324 ha (1973) → 617 ha (2010); water bodies 207 (1973) → 93 (2010); 54% of lakes encroached for illegal buildings; 66% of lakes sewage-fed (2007 survey); 72% showed loss of catchment area. The IISc papers state the area decline as 79%, but their own table (2,324 → 617 ha) works out to 73.5% — the two do not agree, and I am reporting both as printed rather than picking one. The JRC window-scale result (net loss, occurrence down 26 points, over 1,000 ha of complete loss) points the same way. The pilot does not replicate either percentage — different area, different period — but it supports the direction.

## Why the 14 lakes look like they gained water

Three real reasons and one measurement reason. They are not separated in these numbers:

1. **Survivorship.** The 14 are the lakes that survived. The loss in the IISc figures is mostly small tanks and ponds that vanished entirely — 207 → 93 bodies. A lake that no longer exists cannot be in a "well-known lakes" list.
2. **Restoration.** Several of these lakes were desilted and rejuvenated in the 2000s–2010s (Ulsoor, Agara, Jakkur, Rachenahalli, Kaikondrahalli, Allalasandra, Kasavanahalli, Hebbal). Restored lakes hold more open water.
3. **Sewage inflow.** Bellandur and Varthur are fed by untreated sewage, which keeps them full. Their water area is high because of sewage, not because they are healthy. (IISc's 2007 survey: 66% of lakes sewage-fed.)
4. **Better detection in recent years.** Landsat 8 (from 2013) has better radiometric resolution and more frequent coverage than Landsat 5 in the 1980s. The 1988 record is thin — February and March 1988 have **zero** observations across the whole tile — and some 1988 detections are plainly wrong (Ulsoor at 0.6 ha of water in January 1988; Rachenahalli at 0.1 ha). Those are detection failures, not real drying. So the late-1980s baseline is under-measured, which inflates the apparent "gain".

## Bellandur cross-check — the vegetation problem

IISc (ENVIS Technical Report 55, 2013) gives Bellandur Lake a water spread area of **361 ha**. My JRC measurement finds only **65.0 ha** of open water in 2019–21 (and 40.3 ha in January 2020). The gap is floating vegetation: Bellandur's surface is largely covered in water hyacinth and algae, and an optical satellite reads vegetation-covered water as land. So JRC measures **open** water, not total water spread, and for Bellandur and Varthur (JRC water is only 18% and 28% of their OSM polygon areas, vs 60–80% for the cleaner lakes) the numbers are lower bounds for actual water extent. The same applies to the change in Bellandur's open water: part of the decline is real shrinkage at the edges (22.1 ha of complete loss in the change product), and part is more of the surface getting covered by vegetation. JRC alone cannot separate the two.

## How the numbers were checked

- **Encoding verified, not assumed.** The JRC guide says yearly water class is 0 = no observations, 1 = not water, 2 = seasonal, 3 = permanent. I verified this against the monthly product at pixel level: pixels that are water in monthly January 2020 are 100% yearly class 2 or 3 in 2020; pixels that are "not water" in the monthly product and outside the ever-water mask are 100% yearly class 0. Water = classes 2 + 3 is confirmed.
- **Year-to-year noise documented.** The same lake swings wildly between adjacent years in the yearly product (Bellandur 53% water in 1988, 2% in 1989, 87% in 1990; Jakkur 20% in 1988, 95% in 1989, 1% in 1990). That is classification noise, not hydrology — which is why single-year comparisons are not reported and 3-year averages are used, and why the change product (which averages 16–22 years per epoch) is the most trustworthy of the three methods.
- **Sensitivity check.** 150 m vs 300 m buffer around the OSM polygons changes every lake's result by less than 1 ha.
- **Overpass API is unreachable from this environment; not needed here** — lake locations came from Nominatim (OSM), and the measurement from JRC pixels, not from OSM waterways.

## Limitations — what this pilot cannot say

- **It cannot give a clean 1988 vs 2020 per-lake area change.** The 1988 record is too sparse and too noisy. The +56% total "gain" for the 14 lakes (228.4 → 357.4 ha) is not a reliable number and should not be published as one.
- **It cannot separate real water loss from vegetation cover** for Bellandur and Varthur. Open-water area is a lower bound for water spread there.
- **It covers 14 lakes, not the city.** The city-wide loss is shown at window scale, but the window is not Greater Bengaluru, so the figures are not directly comparable to IISc's 79%.
- **It does not measure water quality.** JRC sees water presence, not BOD, coliform, or dissolved oxygen. A lake can be full of sewage and still count as "water" here.
- **Puttenahalli Lake's polygon is suspect** (see table note) and Agara's January comparison covers only a quarter of its bed.
- **ISRO WBIS/Bhuvan was not used** (see above — it starts in 2012, so it cannot give the 1980s baseline). A WBIS cross-check for the recent period is still open.
- **No ground verification.** These are satellite classifications, not field surveys.

## What would make this publishable on the map

1. Use the **change product** as the headline per-lake figure (loss/gain in occurrence), not the noisy yearly averages — it is the most defensible.
2. Present the 14 lakes as "surviving lakes" with the IISc city-wide loss alongside, so the two are not confused.
3. Add a WBIS/Bhuvan cross-check for 2012–present and, for Bellandur/Varthur, a note that open-water area understates water spread because of floating vegetation.
4. Fix or drop the Puttenahalli polygon; verify the other 13 polygons against current satellite imagery.
5. If a per-lake "then vs now" is wanted, use a later baseline with better data (e.g. 2000–2002) rather than 1988–1990, and say so plainly.

## Sources

- JRC Global Surface Water, European Commission Joint Research Centre (Pekel et al., Nature 2016). Data: JEODPP server, `https://jeodpp.jrc.ec.europa.eu/ftp/jrc-opendata/GSWE/` — YearlyClassification, Aggregated/change, MonthlyHistory, and max-extent/occurrence products; tile lon 70–80, lat 10–20. Data Users Guide v4 (downloaded with the data).
- Ramachandra, T.V., Bharath H. Aithal, Uttam Kumar. "Conservation of Wetlands to Mitigate Urban Floods." wgbis.ces.iisc.ac.in/energy/water/paper/teri_urbanfloods/results.htm — Greater Bengaluru water 2,324 ha (1973) → 617 ha (2010); 207 → 93 water bodies.
- Ramachandra, T.V. et al. "Pathetic status of wetlands in Bangalore", ENVIS Technical Report 93, IISc, June 2015 — 79% decline, 54% encroached, 66% sewage-fed, 72% catchment loss.
- Ramachandra, T.V. et al. "Conservation of Bellandur Wetlands", ENVIS Technical Report 55, IISc, May 2013 — Bellandur water spread area 361 ha.
- Lake outlines: OpenStreetMap via Nominatim (simplified polygons; the measurement itself comes from JRC pixels, not polygon area).

## Files (in `lakes-pilot/`)

- `lakes-pilot.md` — this note.
- `results_final.csv` — per-lake numbers (the table above).
- `results.json` — per-lake numbers at 150 m and 300 m buffers (note: its January columns are wrong — see below — use `results_final.csv` for January).
- `measure2.py` — the measurement script (yearly + change product). Its January columns are wrong: it read the full monthly tiles instead of the Bengaluru window. The corrected January values are in `results_final.csv`, computed by re-cropping the monthly tiles to the window.
- `measure.py` — first (superseded) measurement script; crashed partway and its numbers are not used.
- `lakes_nominatim.json` — the 14 lake polygons from Nominatim.
- `gsw_guide.pdf` — JRC Data Users Guide v4.
- `yearly_YYYY.tif` (1988, 1989, 1990, 2000, 2001, 2002, 2019, 2020, 2021), `change.tif`, `extent.tif`, `occurrence.tif`, `monthly_1988_01/02/03.tif`, `monthly_2020_01/02/03.tif` — Bengaluru windows (lon 77.40–77.90, lat 12.80–13.20).
- `full_*.tif` — the downloaded 10°×10° JRC tiles (lon 70–80, lat 10–20) these were cropped from.
- `fetch_windows.py` — the window-cropping script.
