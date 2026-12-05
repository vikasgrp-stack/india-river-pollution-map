# Bharathapuzha corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Bharathapuzha centreline (Bharathapuzha proper only, Parli
confluence to Ponnani mouth, 98.8 km), plus an EMPTY towns list (see
"Towns" below). Built by `build_population_bharathapuzha.py`
(adapted from the Brahmani `build_population_brahmani.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **2,445,185 people (2020)** inside the 10 km buffer (buffer area
  1,971 km², centreline 98.8 km), i.e. ~1,241 people/km² — plausible
  for a corridor running west from Parli through the densely settled
  Palakkad Gap towns (Ottappalam, Shoranur, Pattambi, Kuttippuram)
  and the Malappuram lowlands to Ponnani: Kerala's statewide density
  is ~860/km², and the corridor's urban nodes lift it well above the
  state figure. At ~1,241/km² it is denser than the Kosi corridor's
  ~1,082/km² across the North Bihar plains — consistent with Kerala
  being far more densely settled than Bihar, and with this corridor
  being short and almost entirely town-fringed rather than running
  through long empty stretches.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 75.8–76.7E / 10.6–11.0N, covering the whole line with margin
  (river spans 75.91–76.56E / 10.74–10.87N; the 10 km buffer extends
  ~0.09 deg beyond the line on every side, still inside the window).
  Cells summed only where the **cell centre** falls inside the buffer
  (`all_touched=False`): **2,346 cells** in the buffer.
- LAEA projection centred 76.2167E / 10.7917N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.
- Caveat: at the mouth the 10 km buffer reaches across the Ponnani
  estuary (azhi) toward Padinjarekkara on the northern bank, so
  fringes of settlement outside the strict Bharathapuzha floodplain
  are inside the corridor by the buffer definition — exactly as the
  other rivers' corridors include their mouth fringes. That is the
  corridor definition working as specified, not an error. A second
  caveat specific to the Bharathapuzha: the corridor is drawn around
  the **Parli → Ponnani proper** centreline (see `river_NOTES.md` —
  the Chittur → Parli reach is NOT in the line), so the corridor does
  not cover the Kannadipuzha valley east of Parli; a coordinator who
  wants that strip counted would need the other reach's line.

## WorldPop cross-check — COMPUTED

- **2,334,556 people (2020)**, 234,548 cells in the buffer —
  **4.5% BELOW the GHSL total** (2,445,185), a close cross-check
  (the Brahmani cross-check was 5.0% below GHSL; the Gandak
  cross-check was 4.5% below; the Kosi cross-check was 5.1% above;
  the two sources bracket each other at this scale).
- Source: WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`), read from the COMPLETE local copy at
  `../godavari/work/worldpop_ind_2020.tif` — 1,650,056,866 bytes,
  verified readable with rasterio 29 Nov 2026 (EPSG:4326,
  35,075 × 34,497). The Sabarmati copy
  (`../sabarmati/work/worldpop_ind_2020.tif`) was not needed. The
  Godavari copy was found by checking the path the Kosi/Tapi builds
  used, as instructed, and the script prefers it automatically
  (Godavari first, Sabarmati second, remote last).
- The remote `/vsicurl` read was therefore never attempted for this
  river.
- `build_population_bharathapuzha.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — FILLED at the river build (29 Nov 2026)

- `people.csv` exists and is complete (17 towns, verified by the towns
  worker 29 Nov 2026), so per the river task brief the `towns` array
  in `population.json` is **filled here, row for row from
  `people.csv`** (Census 2011 town-proper figures), in the Gandak
  `population.json` schema (town, state, population_2011, basis,
  source, urban_agglomeration_2011 — null on every row, town-proper
  only; the Palakkad UA figure 293,533 is NEVER used). No town
  population is invented here. Filled by
  `fill_towns_bharathapuzha.py`, which also performs the corridor
  measurement the towns worker deferred on every row ("Distance from
  the Bharathapuzha centreline: PENDING — the river line is not
  ready"): each town point's distance to the OSM centreline in the
  same LAEA projection as the river build, and whether the point
  falls inside the 10 km buffer polygon (the two tests agree on all
  17 rows).
- **14 in-corridor towns** (point inside the buffer), Census 2011
  town-proper sum **444,079**: Thrithala 0.32 km, Ottappalam
  0.52 km, Shoranur 0.55 km, Cheruthuruthi 0.60 km, Kuttippuram
  0.77 km, Thirumittacode-II 1.09 km, Pattambi 1.17 km, Ongallur-I
  2.30 km, Ongallur-II 2.30 km, Irimbiliyam 2.34 km, Ponnani
  2.86 km, Vaniyamkulam-II 3.65 km, Muthuthala 4.66 km, Edappal
  5.37 km.
- **3 flagged basin towns** (point outside the buffer): Palakkad
  11.31 km, Perinthalmanna 19.67 km, Mannarkkad 23.66 km.
  Palakkad is just outside — a point call, and the town sits on the
  headwaters (Kannadipuzha/Kalpathipuzha near Parli), not on the
  mapped main stem; its edge may straddle the buffer, test the town
  polygon, not just the point. Mannarkkad (on the Kunthipuzha /
  Thuthapuzha) and Perinthalmanna (Thuthapuzha valley) are
  tributary-valley towns, as the towns worker already flagged.
- Chittur town is NOT in `people.csv` at all; measured here at
  28.5 km from the centreline (Nominatim point), it would be a
  flagged basin town if the towns worker adds it. Do NOT assume a
  basin-town list is the corridor list.
