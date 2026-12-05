# Betwa corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Betwa centreline, plus the towns list (EMPTY for now — see
"Towns" below).
Built by `build_population_betwa.py` (adapted from the
Tapi `build_population_tapi.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **3,629,202 people (2020)** inside the 10 km buffer (buffer area
  11,002 km2, centreline 628.1 km), i.e. ~330 people/km2 — plausible
  for a corridor that runs through a largely rural Bundelkhand belt
  (Vidisha, Orchha, Lalitpur, Hamirpur and the Mandideep industrial
  fringe, plus the eastern edge of the Bhopal urban area near
  Bhojpur/Mandideep) with long sparsely settled stretches between
  the towns and through the Vindhya foothills at the headwaters.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 77.2–80.6E / 22.7–26.3N, covering the whole river with
  margin (river spans 77.58–80.21E / 23.03–25.92N; the 10 km buffer
  extends ~0.09 deg beyond the line on every side, still inside the
  window). Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **14,154 cells** in the buffer.
- LAEA projection centred 78.6289E / 24.8645N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.

## WorldPop cross-check — COMPUTED

- **3,587,047 people (2020)**, 1,415,151 cells in the buffer —
  **1.2% below the GHSL total** (3,629,202), a close cross-check.
- Source: WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`), read from the COMPLETE local copy at
  `../godavari/work/worldpop_ind_2020.tif` — 1,650,056,866 bytes,
  verified readable with rasterio 28 Nov 2026 (EPSG:4326,
  35,075 × 34,497). The Sabarmati copy
  (`../sabarmati/work/worldpop_ind_2020.tif`) is still incomplete
  (463,478,845 of 1,650,056,866 bytes, ~28%, checked 28 Nov 2026)
  and was NOT used. The Godavari copy was found by searching
  `~/workspace` for `ind_ppp_2020_UNadj.tif` /
  `worldpop_ind_2020.tif`, as instructed, and the script prefers it
  automatically (Godavari first, Sabarmati second, remote last).
- The remote `/vsicurl` read was therefore never attempted for this
  river. (For reference, on the Mahanadi/Periyar/Subarnarekha builds
  it failed with "Range downloading not supported by this server!".)
- `build_population_betwa.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — NOT filled yet (to be filled at assembly)

- `people.csv` does not exist yet for the Betwa (the towns worker
  builds it in `../towns/`; that directory contains only build
  scripts and `raw/` as of 28 Nov 2026), so the `towns` array in
  `population.json` is **empty** and `towns_note` says so. Fill it at
  assembly, row for row from `people.csv` (Census 2011 town-proper
  figures), as in the Subarnarekha `population.json`. No town
  populations are invented here.
