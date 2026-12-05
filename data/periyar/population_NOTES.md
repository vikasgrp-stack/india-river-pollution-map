# Periyar corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Periyar centreline, plus the towns list (filled row for row from
`people.csv` — unlike the Narmada build, where people.csv did not
exist yet).
Built by `work/build_population_periyar.py` (adapted from the
Narmada `build_population_narmada.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **2,999,672 people (2020)** inside the 10 km buffer (buffer area
  4,500 km2, centreline 260.7 km), i.e. ~667 people/km2 — plausible
  for a short corridor that runs through the Kochi metropolitan area
  (Kochi UA 2,119,724) and the dense Ernakulam midlands, with a
  sparsely populated Idukki headwaters reach.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 76.0–77.5E / 9.2–10.3N, covering the whole river with
  margin. Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **5,329 cells** in the buffer.
- LAEA projection centred 76.8760E / 9.8258N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly, so the ~1.65 GB India file was
  never downloaded. The GHSL figure is computed, not pending.
- Sanity check: the 15 towns in `people.csv` sum to 1,077,284
  (Census 2011), of which Kochi (633,553) is 59% — 36% of the 2020
  corridor total. The rest is the Kochi UA outside the corporation
  limits plus the corridor's CTs, villages and rural population,
  which is consistent with the UA total (2,119,724) sitting mostly
  inside the corridor.

## WorldPop cross-check — PENDING (not faked)

- Status recorded in `population.json` as pending. Two attempts failed,
  exactly as for the Narmada build:
  1. Remote `/vsicurl` read of
     `https://data.worldpop.org/GIS/Population/Global_2000_2020/2020/IND/ind_ppp_2020_UNadj.tif`
     failed: **"Range downloading not supported by this server!"**
     (the WorldPop server does not support the HTTP range requests
     rasterio needs for a windowed read).
  2. Local copy `../sabarmati/work/worldpop_ind_2020.tif` is
     **incomplete: 463,478,845 of 1,650,056,866 bytes** (~28%; checked
     28 Nov 2026, unchanged since Nov 27), so the local read was
     skipped, as instructed.
- Re-run `work/build_population_periyar.py` once a complete WorldPop
  India 2020 file is available; the script picks it up automatically
  when its size reaches 1,650,056,866 bytes.

## Towns — filled from people.csv

`people.csv` existed when this file was built, so the towns array is
filled row for row (15 towns, Census 2011 town-proper figures, sum
1,077,284). No town populations are invented here. Kochi's
`urban_agglomeration_2011` is the Kochi UA total (2,119,724) for
reference; the town row itself uses the M Corp. + OG figure
(633,553), not the UA. All other towns have no urban agglomeration
figure recorded (null).
