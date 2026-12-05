# Brahmani corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Brahmani centreline (Brahmani proper only, Vedvyas confluence to
Dhamra mouth, 503.5 km), plus an EMPTY towns list (see "Towns" below).
Built by `build_population_brahmani.py` (adapted from the
Kosi `build_population_kosi.py`). Run with
`~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **4,270,081 people (2020)** inside the 10 km buffer (buffer area
  8,704 km2, centreline 503.5 km), i.e. ~491 people/km2 — plausible
  for a corridor running from the Rourkela steel town south through
  the Talcher coal belt and the Dhenkanal/Jajpur agricultural plain
  to the thinly settled Bhitarkanika delta coast: Odisha's statewide
  density is ~270/km2, and the corridor's urban nodes (Rourkela,
  Talcher, Dhenkanal, Jajpur Road) lift it well above the state
  figure while the long rural middle and the mangrove delta hold it
  far below the Kosi corridor's ~1,082/km2 across the densely settled
  North Bihar plains.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 84.6–87.2E / 20.35–22.4N, covering the whole line with margin
  (river spans 84.80–87.00E / 20.50–22.24N; the 10 km buffer extends
  ~0.09 deg beyond the line on every side, still inside the window).
  Cells summed only where the **cell centre** falls inside the buffer
  (`all_touched=False`): **10,899 cells** in the buffer.
- LAEA projection centred 85.6530E / 21.1031N (the centreline centroid).
- No full-tile download was needed: the windowed `/vsis3/` read of the
  GHSL global tile succeeded directly. The GHSL figure is computed,
  not pending.
- Caveat: at the mouth the 10 km buffer reaches across the Dhamra
  estuary toward Dhamra town (9.6 km from the line, just inside) and
  along the Bhitarkanika coast, so fringes of settlement outside the
  strict Brahmani floodplain are inside the corridor by the buffer
  definition — exactly as the other rivers' corridors include their
  mouth fringes. That is the corridor definition working as
  specified, not an error. A second caveat specific to the Brahmani:
  the corridor is drawn around the **Dhamra-mouth** centreline (see
  `river_NOTES.md` — the relation's southern distributary arm to
  20.5020N is NOT in the line), so the corridor does not cover the
  Maipara-arm riverside strip south of the delta fork; a coordinator
  who wants that strip counted would need the other arm's line.

## WorldPop cross-check — COMPUTED

- **4,058,147 people (2020)**, 1,089,832 cells in the buffer —
  **5.0% BELOW the GHSL total** (4,270,081), a close cross-check
  (the Kosi cross-check was 5.1% above GHSL; the Gandak cross-check
  was 4.5% below; the two sources bracket each other at this scale).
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
- `build_population_brahmani.py` records the WorldPop status as
  "computed" in `population.json`.

## Towns — EMPTY (to be filled at assembly)

- `people.csv` does not exist yet for the Brahmani (the towns worker
  builds it), so the `towns` array in `population.json` is an **empty
  list** with a note, per the task brief. No town population is
  invented here.
- Fill the towns array at assembly, row for row from `people.csv`
  (Census 2011 town-proper figures), as in the Gandak
  `population.json`, and replace the towns_note.
- Corridor-membership flags for the towns worker (distances from the
  OSM centreline, 29 Nov 2026, Nominatim points in
  `work/river/raw/`):
  - **INSIDE the 10 km corridor:** Rourkela 5.2 km, Talcher
    3.2 km, Dhenkanal 4.0 km, Dharmasala 3.1 km, Jajpur Road
    9.2 km, Pattamundai 1.1 km, **Dhamra town 9.6 km** (just
    inside — a point call; the town's edge may straddle the
    buffer, test the town polygon, not just the point),
    Rengali Dam 0.1 km, Vedvyas 2.0 km.
  - **OUTSIDE the corridor:** Chandbali town 11.9 km (just
    outside).
  - **NOT VERIFIED:** Bonaigarh — Nominatim returned a road
    hit near Kuchinda, not the town, so no distance is claimed;
    geocode it properly before claiming membership.
  - Do NOT assume a basin-town list is the corridor list:
    Angul town, for example, is a Brahmani-basin town but was
    not tested here and sits off the main stem (the verification
    note lists it "via tributaries"); the towns worker should
    test it rather than assume it in or out.
