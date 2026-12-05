# Musi corridor population — notes

## What this file is

`population.json`: the population living within 10 km of the Musi
centreline, from the GHSL GHS-POP R2023A 2020 epoch, with a WorldPop 2020
cross-check attempted honestly (see below). Built by
`work/build_population_musi.py` (adapted from the Hindon
`build_population_hindon.py`).

## Method

- 10 km buffer (Lambert Azimuthal Equal-Area, centred 78.8988°E/17.2786°N)
  around the Musi centreline: OSM relation 11083180 (Ananthagiri Hills,
  Vikarabad district, Telangana to the Krishna at Vadapally/Wazirabad,
  Nalgonda district, 295.7 km). Buffer area: **5,646 km²**.
- GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via `/vsis3/`
  from the JRC AWS open-data mirror (`s3://jrc-ghsl`), window 77.8–79.8°E /
  16.6–17.6°N; cells whose CENTRE falls inside the buffer are summed
  (`rasterio.features.rasterize`, `all_touched=False`).

## Result

- **Corridor population (GHSL 2020): 8,500,352** (6,904 cells in buffer).
- This is a large corridor because the 10 km buffer around the Musi covers
  much of Hyderabad (the river runs through the city, dividing the Old City
  from the newer parts) as well as the Vikarabad–Ranga Reddy–Nalgonda
  corridor towns downstream to the Krishna confluence.

## WorldPop cross-check — PENDING (not faked)

- The remote `/vsicurl` read of WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`) failed with **"Range downloading not
  supported by this server!"** — the same failure the Sabarmati and Hindon
  builds hit.
- The local copy in `../sabarmati/work/worldpop_ind_2020.tif` is still
  incomplete (463,478,845 of 1,650,056,866 bytes, checked 2026-11-27), so
  it was not used.
- The cross-check is recorded as `pending` with this reason in
  `population.json`. Re-run `work/build_population_musi.py` once a complete
  WorldPop India 2020 file is available; the script prefers a complete
  local file and falls back to the remote read with a 240 s timeout.
- No WorldPop figure is quoted anywhere here or in `population.json`.

## Towns array — EMPTY, for the towns worker to fill

- `people.csv` did not exist when this file was built (the towns worker was
  still running), so `"towns": []` with a `towns_note` saying so. No town
  populations are invented here. The towns worker / assembler fills the
  array from `people.csv` once available.
