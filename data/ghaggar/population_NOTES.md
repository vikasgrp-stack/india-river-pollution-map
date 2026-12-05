# Ghaggar corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Ghaggar centreline (**SOURCE TO OTTU BARRAGE ONLY**), plus an EMPTY
towns list (see "Towns" below).
Built by `build_population_ghaggar.py` (adapted from the
Kosi `build_population_kosi.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **4,021,768 people (2020)** inside the 10 km buffer (buffer area
  6,592 km2, centreline 417.3 km), i.e. ~610 people/km2 — plausible
  for a corridor running through the Panchkula–Ambala–Sirsa belt
  (Haryana's statewide density is ~573/km2 and Punjab's ~551/km2,
  Census 2011); for scale, the Kosi corridor was ~1,082/km2 across
  the densely settled North Bihar plains and the Son corridor
  508/km2 through sparsely settled MP headwaters. The Ghaggar
  corridor sits between the two, as its geography suggests.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 74.7–77.3E / 29.3–30.9N, covering the whole source-to-Ottu
  stretch with margin (river spans 74.89–77.12E / 29.49–30.77N; the
  10 km buffer extends ~0.09 deg beyond the line on every side, still
  inside the window). Cells summed only where the **cell centre**
  falls inside the buffer (`all_touched=False`): **8,878 cells** in
  the buffer.
- LAEA projection centred 76.1102E / 30.0560N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.
- Caveat: the corridor is drawn around the Ghaggar ONLY to Ottu
  barrage. The desert Ghaggar Channel / Hakra downstream of Ottu —
  including the Hanumangarh reach — is NOT in this corridor, so the
  ~4.02 million counts nobody living along the desert channel. A
  coordinator who extends the scope past Ottu would need a new
  buffer and a new count; do not add Channel-reach population to
  this figure by hand.
- A second caveat: at the top end the 10 km buffer reaches into the
  Shivalik foothills around the line start (which sits ~10–15 km
  downstream of Dagshai/Parwanoo), and at the bottom end it reaches
  across the Ottu reservoir area — fringes of foothill and
  reservoir-side settlement are inside the corridor by the buffer
  definition, exactly as the Gandak and Son corridors include their
  mouth fringes. That is the corridor definition working as
  specified, not an error.

## WorldPop cross-check — COMPUTED

- **4,218,077 people (2020)**, 888,062 cells in the buffer —
  **4.9% ABOVE the GHSL total** (4,021,768), a close cross-check
  (the Kosi cross-check was 5.1% above GHSL; the Gandak cross-check
  was 4.5% below GHSL; the two sources bracket each other at this
  scale).
- Source: WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`), read from the COMPLETE local copy at
  `../godavari/work/worldpop_ind_2020.tif` — 1,650,056,866 bytes,
  verified readable with rasterio 29 Nov 2026 (EPSG:4326,
  35,075 × 34,497). The Sabarmati copy
  (`../sabarmati/work/worldpop_ind_2020.tif`, 443 MB, incomplete)
  was not needed. The Godavari copy was found by searching
  `~/workspace` for `worldpop_ind_2020.tif`, as instructed, and the
  script prefers it automatically (Godavari first, Sabarmati second,
  remote last).
- The remote `/vsicurl` read was therefore never attempted for this
  river.
- `build_population_ghaggar.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — EMPTY (to be filled at assembly)

- `people.csv` does not exist yet for the Ghaggar (the towns worker
  builds it), so the `towns` array in `population.json` is an **empty
  list** with a note, per the task brief. No town population is
  invented here.
- Fill the towns array at assembly, row for row from `people.csv`
  (Census 2011 town-proper figures), as in the Gandak
  `population.json`, and replace the towns_note.
- Corridor-membership flags for the towns worker (distances from the
  OSM centreline, source to Ottu barrage, 29 Nov 2026, Nominatim
  points in `work/river/raw/`):
  - **INSIDE the 10 km corridor:** Panchkula 2.1 km, Ambala
    4.2 km, Sirsa 6.1 km.
  - **OUTSIDE the corridor:** Patiala 15.1 km, Kaithal 24.4 km,
    Parwanoo 10.5 km (just outside), Dagshai ~10.9 km (just
    outside — Nominatim returned only a graveyard point for
    Dagshai, so treat the distance as approximate).
  - **Hanumangarh city is 60.1 km from this line** — it stands on
    the desert Ghaggar Channel reach downstream of Ottu, NOT on
    the Ghaggar as mapped here. Do NOT row it as a
    Ghaggar-corridor town unless the coordinator extends the
    scope past Ottu (see "The Hanumangarh trap" in
    `river_NOTES.md`).
  - Do NOT assume a basin-town list is the corridor list: Patiala
    is a major Punjab city in the basin and Kaithal is where the
    Markanda joins, but neither stands on the Ghaggar main stem
    within 10 km.
