# Kosi corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Kosi centreline (INDIAN STRETCH ONLY), plus an EMPTY towns list
(see "Towns" below).
Built by `build_population_kosi.py` (adapted from the
Gandak `build_population_gandak.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **4,913,297 people (2020)** inside the 10 km buffer (buffer area
  4,540 km2, centreline 224.5 km), i.e. ~1,082 people/km2 — dense,
  but plausible for a corridor running entirely across the densely
  settled North Bihar plains (Supaul/Saharsa/Khagaria/Katihar belt);
  for scale, Bihar's statewide density is ~1,100/km2, and the
  Gandak corridor (which ends at the Patna urban edge) was
  ~1,518/km2, while the Son corridor was 508/km2 because most of
  its 828 km runs through sparsely settled MP headwaters. The Kosi
  corridor sits between the two, as its geography suggests.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 86.3–87.4E / 25.3–26.7N, covering the whole Indian stretch
  with margin (river spans 86.44–87.26E / 25.41–26.53N; the 10 km
  buffer extends ~0.09 deg beyond the line on every side, still
  inside the window). Cells summed only where the **cell centre**
  falls inside the buffer (`all_touched=False`): **5,885 cells** in
  the buffer.
- LAEA projection centred 86.7218E / 25.8570N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.
- Caveat: at the mouth the 10 km buffer reaches across the Ganga
  toward the Katihar/Kursela side and at the top it reaches across
  the border toward the barrage area, so fringes of riverside
  settlement outside the strict Kosi floodplain are inside the
  corridor by the buffer definition — exactly as the Gandak and Son
  corridors include their mouth fringes. That is the corridor
  definition working as specified, not an error; a coordinator who
  wants a river-side-only count would need a different buffer rule.
- A second caveat specific to the Kosi: the corridor is drawn around
  the *current* OSM main channel, but the Kosi has avulsed across a
  120 km-wide fan in 250 years and its embankments sit 12–16 km
  apart — the population *between the embankments* is the
  flood-exposed population, and a 10 km buffer around one channel
  vintage is only an approximation of it. The figure is a
  corridor population by the standard method, not a flood-exposure
  count; do not present it as one.

## WorldPop cross-check — COMPUTED

- **5,161,684 people (2020)**, 588,813 cells in the buffer —
  **5.1% ABOVE the GHSL total** (4,913,297), a close cross-check
  (the Gandak cross-check was 4.5% below GHSL; the two sources
  bracket each other at this scale).
- Source: WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`), read from the COMPLETE local copy at
  `../godavari/work/worldpop_ind_2020.tif` — 1,650,056,866 bytes,
  verified readable with rasterio 28 Nov 2026 (EPSG:4326,
  35,075 × 34,497). The Sabarmati copy
  (`../sabarmati/work/worldpop_ind_2020.tif`) was not needed. The
  Godavari copy was found by searching `~/workspace` for
  `worldpop_ind_2020.tif`, as instructed, and the script prefers it
  automatically (Godavari first, Sabarmati second, remote last).
- The remote `/vsicurl` read was therefore never attempted for this
  river.
- `build_population_kosi.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — EMPTY (to be filled at assembly)

- `people.csv` does not exist yet for the Kosi (the towns worker
  builds it), so the `towns` array in `population.json` is an **empty
  list** with a note, per the task brief. No town population is
  invented here.
- Fill the towns array at assembly, row for row from `people.csv`
  (Census 2011 town-proper figures), as in the Gandak
  `population.json`, and replace the towns_note.
- Corridor-membership flags for the towns worker (distances from the
  OSM centreline, 28 Nov 2026, Nominatim points in
  `work/river/raw/`):
  - **INSIDE the 10 km corridor:** Bhimnagar 3.7 km, Kursela
    3.5 km, **Khagaria 4.2 km** — Khagaria is the largest town
    actually inside the corridor and the towns worker should test
    it first.
  - **OUTSIDE the corridor:** Supaul town 10.1 km (just outside —
    a 100 m call either way on the town point; the town's eastern
    edge may touch the buffer, test the town polygon, not just the
    point), Saharsa 16.6 km, Madhepura 33.3 km, Katihar 42.7 km.
  - Do NOT assume a basin-town list is the corridor list: Saharsa
    is the Kosi division HQ and Madhepura/Katihar are the belt's
    big towns, but none of the three stands on the Kosi main stem
    within 10 km.
