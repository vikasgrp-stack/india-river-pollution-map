# Mahi corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Mahi centreline, plus the towns list (EMPTY for now — see
"Towns" below).
Built by `build_population.py` (adapted from the
Betwa `build_population_betwa.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **4,842,584 people (2020)** inside the 10 km buffer (buffer area
  10,215 km2, centreline 555.3 km), i.e. ~474 people/km2 — plausible
  for a corridor that runs through the Banswara–Lunawada–Kadana belt,
  past the northern outskirts of Vadodara, through Anand district and
  to Khambhat, with long rural stretches in the Vindhya foothills at
  the headwaters and the Vagad region of Rajasthan between the towns.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 72.5–75.3E / 22.0–24.1N, covering the whole river with
  margin (river spans 72.77–75.03E / 22.21–23.92N; the 10 km buffer
  extends ~0.09 deg beyond the line on every side, still inside the
  window). Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **12,966 cells** in the buffer.
- LAEA projection centred 74.0576E / 23.1455N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.

## WorldPop cross-check — COMPUTED

- **5,094,746 people (2020)**, 1,296,724 cells in the buffer —
  **5.2% above the GHSL total** (4,842,584). A wider gap than the
  Betwa cross-check (1.2%) but the same direction of agreement and
  within the range seen across rivers; the corridor includes the
  Vadodara urban fringe, where the two rasters allocate urban
  population differently. Neither figure is adjusted to match the
  other; both are recorded as computed.
- Source: WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`), read from the COMPLETE local copy at
  `../godavari/work/worldpop_ind_2020.tif` — 1,650,056,866 bytes,
  verified readable with rasterio 28 Nov 2026 (EPSG:4326,
  35,075 × 34,497). The Sabarmati copy
  (`../sabarmati/work/worldpop_ind_2020.tif`) is still incomplete
  (463,478,845 of 1,650,056,866 bytes, ~28%, checked 28 Nov 2026)
  and was NOT used. The script prefers the Godavari copy
  automatically (Godavari first, Sabarmati second, remote last).
- The remote `/vsicurl` read was therefore never attempted for this
  river.
- `build_population.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — NOT filled yet (to be filled at assembly)

- `people.csv` does not exist yet for the Mahi (the towns worker
  builds it in `../towns/`), so the `towns` array in
  `population.json` is **empty** and `towns_note` says so. Fill it at
  assembly, row for row from `people.csv` (Census 2011 town-proper
  figures), as in the Subarnarekha `population.json`. No town
  populations are invented here.
