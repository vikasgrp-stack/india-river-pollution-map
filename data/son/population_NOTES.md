# Son corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Son centreline, plus the towns list (EMPTY for now — see
"Towns" below).
Built by `build_population_son.py` (adapted from the
Betwa `build_population_betwa.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **7,712,448 people (2020)** inside the 10 km buffer (buffer area
  15,166 km2, centreline 827.7 km), i.e. ~508 people/km2 — plausible
  for a corridor that runs from the sparsely settled Maikal
  headwaters (Anuppur, Shahdol) through the Sidhi–Singrauli belt
  and then down the densely settled Bihar plains (Dehri-on-Sone,
  Arwal, Daudnagar, Nasriganj) to the Ganga confluence at Maner,
  on the edge of the Patna urban area.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 80.8–85.1E / 22.5–25.9N, covering the whole river with
  margin (river spans 81.00–84.87E / 22.73–25.71N; the 10 km buffer
  extends ~0.09 deg beyond the line on every side, still inside the
  window). Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **19,404 cells** in the buffer.
- LAEA projection centred 82.5891E / 24.2458N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.
- Density sanity: 508/km2 sits above the Betwa corridor (330/km2,
  largely rural Bundelkhand) and is consistent with a corridor
  that ends in the Bihar plains; it is far below a purely urban
  corridor, as most of the 828 km is rural.

## WorldPop cross-check — COMPUTED

- **7,904,293 people (2020)**, 1,942,237 cells in the buffer —
  **2.5% above the GHSL total** (7,712,448), a close cross-check.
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
- `build_population_son.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — NOT filled yet (to be filled at assembly)

- `people.csv` does not exist yet for the Son (the towns worker
  builds it in `../towns/`; that directory contains only `raw/` as
  of 28 Nov 2026), so the `towns` array in `population.json` is
  **empty** and `towns_note` says so. Fill it at assembly, row for
  row from `people.csv` (Census 2011 town-proper figures), as in
  the Subarnarekha `population.json`. No town populations are
  invented here.
- One flag for the towns worker / coordinator (see also
  `river_NOTES.md`): **Maner, Bihar** — the Son's mouth town —
  is already rowed in `ganga/people.csv` (Nagar Parishad,
  40,068, Census 2011). Whether the Son `people.csv` duplicates
  it or references the Ganga row is the coordinator's call; do
  not silently duplicate it.
