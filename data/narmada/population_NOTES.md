# Narmada corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Narmada centreline, plus a (currently empty) towns list.
Built by `work/build_population_narmada.py` (adapted from the
Brahmaputra `build_population_brahmaputra.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **7,215,292 people (2020)** inside the 10 km buffer (buffer area
  24,429 km2, centreline 1,382.7 km), i.e. ~295 people/km2 — plausible
  for a corridor running through the Jabalpur–Indore–Bharuch belt with
  long rural stretches between the cities.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 72.4–81.9E / 21.4–23.3N, covering the whole river with
  margin. Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **30,884 cells** in the buffer.
- LAEA projection centred 77.5914E / 22.5280N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly (13 s), so the ~1.65 GB India
  file was never downloaded. The GHSL figure is computed, not pending.

## WorldPop cross-check — PENDING (not faked)

- Status recorded in `population.json` as pending. Two attempts failed,
  exactly as for the Brahmaputra build:
  1. Remote `/vsicurl` read of
     `https://data.worldpop.org/GIS/Population/Global_2000_2020/2020/IND/ind_ppp_2020_UNadj.tif`
     failed: **"Range downloading not supported by this server!"**
     (the WorldPop server does not support the HTTP range requests
     rasterio needs for a windowed read).
  2. Local copy `../sabarmati/work/worldpop_ind_2020.tif` is **incomplete:
     463,478,845 of 1,650,056,866 bytes** (~28%), so the local read was
     skipped, as instructed.
- Re-run `work/build_population_narmada.py` once a complete WorldPop
  India 2020 file is available; the script picks it up automatically
  when its size reaches 1,650,056,866 bytes.

## Towns — EMPTY, for the assembler

`people.csv` did not exist when this file was built (towns worker still
running), so the towns array is empty with a `towns_note` to that
effect. The coordinator fills it from `people.csv` at assembly. No town
populations are invented here.
