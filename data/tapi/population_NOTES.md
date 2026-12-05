# Tapi corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Tapi centreline, plus the towns list (EMPTY for now — see
"Towns" below).
Built by `build_population_tapi.py` (adapted from the
Mahanadi `build_population_mahanadi.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **11,381,919 people (2020)** inside the 10 km buffer (buffer area
  14,283 km2, centreline 792.9 km), i.e. ~797 people/km2 — plausible
  for a corridor that runs through the Surat metropolitan area
  (~4.5M+ in/near the corridor) plus Jalgaon, Bhusawal, Burhanpur,
  Khandwa and the dense agricultural belts of Khandesh and south
  Gujarat, with sparser stretches in the Satpura hills at the
  headwaters and around the Ukai reservoir.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 72.2–78.6E / 20.7–22.2N, covering the whole river with
  margin (river spans 72.66–78.20E / 21.05–21.82N; the 10 km buffer
  extends ~0.09 deg beyond the line on every side, still inside the
  window). Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **17,904 cells** in the buffer.
- LAEA projection centred 75.4893E / 21.4131N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.

## WorldPop cross-check — COMPUTED (first river where the local file was complete)

- **11,216,301 people (2020)**, 1,791,450 cells in the buffer —
  **1.5% below the GHSL total** (11,381,919), a close cross-check.
- Source: WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`), read from the COMPLETE local copy at
  `../godavari/work/worldpop_ind_2020.tif` — 1,650,056,866 bytes,
  verified readable with rasterio 28 Nov 2026 (EPSG:4326,
  35,075 × 34,497). The task brief's warning was about the Sabarmati
  copy (`../sabarmati/work/worldpop_ind_2020.tif`), which is still
  incomplete (463,478,845 of 1,650,056,866 bytes, ~28%, checked
  28 Nov 2026) — that copy was NOT used. The Godavari copy was found
  by searching `~/workspace` for `ind_ppp_2020_UNadj.tif` /
  `worldpop_ind_2020.tif`, as instructed, and the script prefers it
  automatically (Godavari first, Sabarmati second, remote last).
- The remote `/vsicurl` read was therefore never attempted for this
  river. (For reference, on the Mahanadi/Periyar/Subarnarekha builds
  it failed with "Range downloading not supported by this server!".)
- `build_population_tapi.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — NOT filled yet (to be filled at assembly)

- `people.csv` does not exist yet for the Tapi (the people worker
  builds it in `../towns/`; that directory contains only `raw/`
  as of 28 Nov 2026), so the `towns` array in `population.json`
  is **empty** and `towns_note` says so. Fill it at assembly, row
  for row from `people.csv` (Census 2011 town-proper figures),
  exactly as the Subarnarekha `population.json` was filled
  (17 towns, sum 2,481,667). No town populations are invented here.
- Expected corridor towns (for the assembler to check against
  people.csv — NOT figures, just the list): Multai, Betul,
  Shahpur, Burhanpur, Nepanagar, Khandwa, Nandurbar, Shirpur,
  Chopda, Yawal, Faizpur, Raver, Bhusawal, Jalgaon, Amalner,
  Dharangaon, Erandol, Savda, Varangaon, Songadh, Vyara, Ukai,
  Mandvi, Surat, Bardoli, Sachin and Kadodara — the towns whose
  populationindia pages the towns worker has already gathered in
  `../towns/raw/populationindia_towns/`. No population figure for
  any of them is recorded in this file.
