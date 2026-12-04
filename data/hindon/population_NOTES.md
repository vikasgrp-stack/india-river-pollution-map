# Hindon corridor population — notes

## What this file is

`population.json`: the population living within 10 km of the Hindon
centreline, from the GHSL GHS-POP R2023A 2020 epoch, with a WorldPop 2020
cross-check attempted honestly (see below). Built by
`work/build_population_hindon.py` (adapted from the Sabarmati
`build_population_sabarmati.py`).

## Method

- 10 km buffer (Lambert Azimuthal Equal-Area, centred 77.4905°E/29.2141°N)
  around the Hindon centreline: OSM relation 10303405 (Shakumbhari Devi
  Range, Saharanpur district, Uttar Pradesh to the Yamuna at Sector-150,
  Noida, 323.9 km). Buffer area: **4,439 km²**.
- GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via `/vsis3/`
  from the JRC AWS open-data mirror (`s3://jrc-ghsl`), window 77.3–77.7°E /
  28.3–30.1°N; cells whose CENTRE falls inside the buffer are summed
  (`rasterio.features.rasterize`, `all_touched=False`).

## Result

- **Corridor population (GHSL 2020): 10,505,559** (5,822 cells in buffer).
- This is a large corridor because the 10 km buffer around the lower Hindon
  covers dense Ghaziabad / Noida / Greater Noida urban area as well as
  Saharanpur, Muzaffarnagar, Meerut and Shamli. For scale: the district
  sewage-generation figures behind the drains dataset (UPPCB, July 2024)
  total 943.63 MLD across the seven basin districts.

## WorldPop cross-check — PENDING (not faked)

- The remote `/vsicurl` read of WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`) failed with **"Range downloading not
  supported by this server!"** — the same failure the Sabarmati build hit.
- The local copy in `../sabarmati/work/worldpop_ind_2020.tif` is incomplete
  (463,478,845 of 1,650,056,866 bytes), so it was not used.
- The cross-check is recorded as `pending` with this reason in
  `population.json`. Re-run `work/build_population_hindon.py` once a
  complete WorldPop India 2020 file is available; the script prefers a
  complete local file and falls back to the remote read with a 240 s timeout.
- No WorldPop figure is quoted anywhere here or in `population.json`.

## Towns array — EMPTY, for the assembler to fill

- `people.csv` did not exist when this file was built (the towns worker was
  still running), so `"towns": []` with a `towns_note` saying so. No town
  populations are invented here. Re-run `work/build_population_hindon.py`
  once `data/hindon/people.csv` exists; it reads Census 2011 populations
  from that file exactly as the Sabarmati script does.
