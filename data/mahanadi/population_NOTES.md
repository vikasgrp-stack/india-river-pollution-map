# Mahanadi corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Mahanadi centreline, plus the towns list (EMPTY for now — see
"Towns" below).
Built by `build_population_mahanadi.py` (adapted from the
Subarnarekha `build_population_subarnarekha.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **7,964,406 people (2020)** inside the 10 km buffer (buffer area
  17,292 km2, centreline 903.7 km), i.e. ~461 people/km2 — plausible
  for a long corridor that runs through three large urban centres
  (Raipur, Sambalpur, Cuttack) and the dense rural belts of the
  Chhattisgarh plains and the Odisha delta, with sparser stretches
  in the Satkosia Gorge and the upper forested hills.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 81.3–87.0E / 20.0–22.0N, covering the whole river with
  margin (river spans 81.45–86.71E / 20.29–21.73N; the 10 km buffer
  extends ~0.09 deg beyond the line on every side, still inside the
  window). Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **21,582 cells** in the buffer.
- LAEA projection centred 83.7155E / 20.9466N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly, so the ~1.65 GB India file was
  never downloaded. The GHSL figure is computed, not pending.

## WorldPop cross-check — PENDING (not faked)

- Status recorded in `population.json` as pending. Two attempts failed,
  exactly as for the Periyar and Subarnarekha builds:
  1. Remote `/vsicurl` read of
     `https://data.worldpop.org/GIS/Population/Global_2000_2020/2020/IND/ind_ppp_2020_UNadj.tif`
     failed: **"Range downloading not supported by this server!"**
     (the WorldPop server does not support the HTTP range requests
     rasterio needs for a windowed read).
  2. Local copy `../sabarmati/work/worldpop_ind_2020.tif` is
     **incomplete: ~443 MB of 1,650,056,866 bytes** (~27%; checked
     28 Nov 2026, unchanged since Nov 27), so the local read was
     skipped, as instructed.
- Re-run `build_population_mahanadi.py` once a complete WorldPop
  India 2020 file is available; the script picks it up automatically
  when its size reaches 1,650,056,866 bytes.

## Towns — NOT filled yet (to be filled at assembly)

- `people.csv` does not exist yet for the Mahanadi (the people worker
  builds it), so the `towns` array in `population.json` is **empty**
  and `towns_note` says so. Fill it at assembly, row for row from
  `people.csv` (Census 2011 town-proper figures), exactly as the
  Subarnarekha `population.json` was filled (17 towns, sum
  2,481,667). No town populations are invented here.
- Expected corridor towns (for the assembler to check against
  people.csv — NOT figures, just the list): Raipur, Dhamtari,
  Rajim, Sambalpur, Sonepur, Boudh, Banki, Cuttack, Paradeep and
  the smaller corridor towns. No population figure for any of
  them is recorded in this file.
