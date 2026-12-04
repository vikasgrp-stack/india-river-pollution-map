# Gomti corridor population — notes

## What this file is

`population.json`: the population living within 10 km of the Gomti
centreline, from the GHSL GHS-POP R2023A 2020 epoch, with a WorldPop 2020
cross-check attempted honestly (see below). Built by
`work/build_population_gomti.py` (adapted from the Hindon
`build_population_hindon.py`).

## Method

- 10 km buffer (Lambert Azimuthal Equal-Area, centred 81.3790°E/26.8125°N)
  around the Gomti centreline: OSM relation 325822 (Gomat Taal, Pilibhit
  district, Uttar Pradesh to the Ganga at Kaithi, Ghazipur district,
  902.3 km). Buffer area: **11,345 km²**.
- GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via `/vsis3/`
  from the JRC AWS open-data mirror (`s3://jrc-ghsl`), window 80.0–83.3°E /
  25.4–28.5°N; cells whose CENTRE falls inside the buffer are summed
  (`rasterio.features.rasterize`, `all_touched=False`).

## Result

- **Corridor population (GHSL 2020): 14,747,956** (14,843 cells in buffer).
- This is a large corridor because the 10 km buffer around the lower Gomti
  covers dense Lucknow urban area (2.88 million in the city alone) as well
  as Jaunpur, Sultanpur, Barabanki, Sitapur and Hardoi districts. For scale:
  the 36 mapped towns sum to 3,704,748 (Census 2011) — the corridor figure
  counts everyone in the buffer, not just the mapped towns.

## WorldPop cross-check — PENDING (not faked)

- The remote `/vsicurl` read of WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`) failed with **"Range downloading not
  supported by this server!"** — the same failure the Sabarmati and Hindon
  builds hit.
- The local copy in `../sabarmati/work/worldpop_ind_2020.tif` is incomplete
  (463,478,845 of 1,650,056,866 bytes), so it was not used.
- The cross-check is recorded as `pending` with this reason in
  `population.json`. Re-run `work/build_population_gomti.py` once a
  complete WorldPop India 2020 file is available; the script prefers a
  complete local file.

## Towns

The `towns` array in `population.json` is read from `people.csv` (36 rows:
35 distinct towns + Lucknow as two Census rows, M Corp. and Cantonment
Board). See `people_NOTES.md` for the town method, the buffer test, and
the 13 Census towns that could not be geocoded.
