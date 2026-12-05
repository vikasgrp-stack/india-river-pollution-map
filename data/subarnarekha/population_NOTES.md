# Subarnarekha corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Subarnarekha centreline, plus the towns list (filled row for row from
`people.csv` — unlike the Narmada build, where people.csv did not
exist yet).
Built by `work/build_population_subarnarekha.py` (adapted from the
Periyar `build_population_periyar.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **7,118,127 people (2020)** inside the 10 km buffer (buffer area
  8,402 km2, centreline 489.3 km), i.e. ~847 people/km2 — plausible
  for a long corridor that runs through two million-plus urban
  agglomerations (Ranchi UA 1,126,741; Jamshedpur UA 1,337,131)
  and the dense rural belts of East Singhbhum, Paschim Medinipur
  and Baleshwar, with sparser stretches on the Ranchi plateau and
  in the Dhalbhum valley.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 85.0–87.5E / 21.4–23.6N, covering the whole river with
  margin. Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **10,626 cells** in the buffer.
- LAEA projection centred 86.3825E / 22.6463N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly, so the ~1.65 GB India file was
  never downloaded. The GHSL figure is computed, not pending.
- Sanity check: the 17 towns in `people.csv` sum to 2,481,667
  (Census 2011), of which Ranchi (1,073,427) is 43% and Jamshedpur
  (677,350) 27% — 35% of the 2020 corridor total. The rest is the
  two urban agglomerations outside the town-proper limits (Ranchi UA
  1,126,741 vs town 1,073,427; Jamshedpur UA 1,337,131 vs NAC+OG
  677,350 — the UA roughly doubles the Jamshedpur town figure
  alone) plus the corridor's CTs, villages and rural population,
  which is consistent with a corridor that covers two UAs and three
  densely settled districts.

## WorldPop cross-check — PENDING (not faked)

- Status recorded in `population.json` as pending. Two attempts failed,
  exactly as for the Periyar build:
  1. Remote `/vsicurl` read of
     `https://data.worldpop.org/GIS/Population/Global_2000_2020/2020/IND/ind_ppp_2020_UNadj.tif`
     failed: **"Range downloading not supported by this server!"**
     (the WorldPop server does not support the HTTP range requests
     rasterio needs for a windowed read).
  2. Local copy `../sabarmati/work/worldpop_ind_2020.tif` is
     **incomplete: 463,478,845 of 1,650,056,866 bytes** (~28%; checked
     28 Nov 2026, unchanged since Nov 27), so the local read was
     skipped, as instructed.
- Re-run `work/build_population_subarnarekha.py` once a complete WorldPop
  India 2020 file is available; the script picks it up automatically
  when its size reaches 1,650,056,866 bytes.

## Towns — filled from people.csv

`people.csv` existed when this file was built, so the towns array is
filled row for row (17 towns, Census 2011 town-proper figures, sum
2,481,667). No town populations are invented here. No
`urban_agglomeration_2011` figure is recorded for any town in this
file (the Jamshedpur UA 1,337,131 and Ranchi UA 1,126,741 are noted
in `people_NOTES.md` only, not used here). Balasore is excluded from
`people.csv` (see `people_NOTES.md` — it is ~44 km from the river,
on the Budhabalanga, not the Subarnarekha) and so is not in this
towns list either.
