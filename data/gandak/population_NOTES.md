# Gandak corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Gandak centreline (INDIAN STRETCH ONLY), plus a PROVISIONAL towns
list (see "Towns" below).
Built by `build_population_gandak.py` (adapted from the
Son `build_population_son.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **8,820,663 people (2020)** inside the 10 km buffer (buffer area
  5,810 km2, centreline 298.6 km), i.e. ~1,518 people/km2 — very
  dense, but plausible for a corridor that runs entirely across the
  densely settled North Bihar plains (Valmikinagar, Bagaha, Bettiah
  side, Gopalganj, Saran, Sonepur/Hajipur) and ends at the edge of
  the Patna urban area. For scale: Bihar's statewide density is
  ~1,100/km2 and the corridor includes the Sonepur/Hajipur urban
  edge; the Son corridor, by contrast, was 508/km2 because most of
  its 828 km runs through sparsely settled MP headwaters.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 83.7–85.4E / 25.5–27.6N, covering the whole Indian stretch
  with margin (river spans 83.89–85.20E / 25.65–27.43N; the 10 km
  buffer extends ~0.09 deg beyond the line on every side, still
  inside the window). Cells summed only where the **cell centre**
  falls inside the buffer (`all_touched=False`): **7,583 cells** in
  the buffer.
- LAEA projection centred 84.5111E / 26.5763N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.
- Caveat: at the mouth the 10 km buffer reaches across the Ganga
  toward Patna's northern edge (Danapur side), so a fringe of Patna
  urban cells is inside the corridor by the buffer definition —
  exactly as the Son corridor included the Maner/Patna edge. That
  is the corridor definition working as specified, not an error;
  a coordinator who wants a river-side-only count would need a
  different buffer rule.

## WorldPop cross-check — COMPUTED

- **8,424,919 people (2020)**, 757,914 cells in the buffer —
  **4.5% BELOW the GHSL total** (8,820,663), a close cross-check.
- Source: WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`), read from the COMPLETE local copy at
  `../godavari/work/worldpop_ind_2020.tif` — 1,650,056,866 bytes,
  verified readable with rasterio 28 Nov 2026 (EPSG:4326,
  35,075 × 34,497). The Sabarmati copy
  (`../sabarmati/work/worldpop_ind_2020.tif`) is still incomplete
  and was NOT used. The Godavari copy was found by searching
  `~/workspace` for `ind_ppp_2020_UNadj.tif` /
  `worldpop_ind_2020.tif`, as instructed, and the script prefers it
  automatically (Godavari first, Sabarmati second, remote last).
- The remote `/vsicurl` read was therefore never attempted for this
  river.
- `build_population_gandak.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — PROVISIONAL ONLY (to be replaced at assembly)

- `people.csv` does not exist yet for the Gandak (the towns worker
  builds it), so the `towns` array in `population.json` holds the
  **7 towns named in the task brief with population_2011 NULL** and
  a provisional basis. No town population is invented here.
- **Corridor membership is UNVERIFIED for all seven brief towns.**
  The brief's list is a basin list, not a corridor list:
  Muzaffarpur and Motihari stand on the **Burhi Gandak**,
  Gorakhpur on the **Rapti**, and Deoria on the **Chhoti Gandak**
  system — the towns worker must test each against the 10 km
  corridor (and against the river it actually stands on) before
  any of them is rowed in `people.csv`. Do NOT assume the brief
  list is the corridor list.
- Fill the towns array at assembly, row for row from `people.csv`
  (Census 2011 town-proper figures), as in the Subarnarekha
  `population.json`, and DELETE the provisional rows.
- One flag for the towns worker / coordinator: the Gandak has
  **zero presence in the Ganga dataset** (grep, 28 Nov 2026) —
  Sonepur and Hajipur are not already rowed in the Ganga file on
  a Gandak basis, so there is nothing to de-duplicate against;
  whether the Gandak `people.csv` rows Sonepur/Hajipur is the
  coordinator's call.
