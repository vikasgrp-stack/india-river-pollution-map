# Brahmaputra corridor population — notes

## What this file is

`population.json`: the 2020 population inside the 10 km corridor around
the Brahmaputra India-stretch centreline, plus a provisional towns list.
Built by `work/build_population_brahmaputra.py` (adapted from the Krishna
`build_population_krishna.py`). Run with `~/workspace/.venvs/geo/bin/python`.

## Corridor total (GHSL)

- **6,852,383 people (2020)** inside the 10 km buffer (buffer area
  17,491 km2, centreline 951.4 km), i.e. ~392 people/km2 — plausible for
  the densely settled Assam valley.
- Source: GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via
  `/vsis3/` from the JRC AWS open-data mirror
  (`s3://jrc-ghsl/ghs-pop/r2023a/4326/30asec/2020/...`).
- Window: 89.5–95.4E / 25.6–29.4N, covering the whole India stretch with
  margin. Cells summed only where the **cell centre** falls inside the
  buffer (`all_touched=False`): **22,438 cells** in the buffer.
- LAEA projection centred 93.4241E / 27.1471N (the India-stretch centroid).

## WorldPop cross-check — PENDING (not faked)

- Status recorded in `population.json` as pending. Two attempts failed:
  1. Remote `/vsicurl` read of
     `https://data.worldpop.org/GIS/Population/Global_2000_2020/2020/IND/ind_ppp_2020_UNadj.tif`
     failed: **"Range downloading not supported by this server!"**
     (the WorldPop server does not support the HTTP range requests
     rasterio needs for a windowed read).
  2. Local copy `../sabarmati/work/worldpop_ind_2020.tif` is **incomplete:
     463,478,845 of 1,650,056,866 bytes** (~28%), so the local read was
     skipped, as instructed.
- Re-run `work/build_population_brahmaputra.py` once a complete WorldPop
  India 2020 file is available; the script picks it up automatically when
  its size reaches 1,650,056,866 bytes.

## Towns — PROVISIONAL

`people.csv` did not exist when this file was built (towns worker still
running), so the towns array is a provisional list of 7 towns directly on
the India stretch, in downstream order, from `work/towns_provisional.csv`.
Every figure is Census of India 2011, town (municipal) basis; the urban
agglomeration (UA) figure is given alongside where one exists (>= 1 lakh).
No town populations are invented. The coordinator reconciles this list
against `people.csv` at assembly; do not treat it as final.

| Town | State | Population 2011 (town basis) | Urban agglomeration 2011 |
|---|---|---|---|
| Sadiya (Chapakhowa Town CT) | Assam | 10,305 | — |
| Dibrugarh (M Corp) | Assam | 145,488 | 154,296 |
| Jorhat (M Board) | Assam | 126,736 | 153,889 |
| Tezpur (M Board) | Assam | 75,540 | 102,505 |
| Guwahati (M Corp) | Assam | 962,334 | 968,549 |
| Goalpara (M Board) | Assam | 53,430 | — |
| Dhubri (M) | Assam | 63,388 | — |

Sources: Census 2011 Primary Census Abstract town directory
(reproduced in the populationindia.com Assam towns directory: Dhubri
63,388; Dibrugarh 145,488; Goalpara 53,430; Guwahati 962,334);
Chapakhowa Town CT 10,305 (Assam Urban Development Dept. / Census 2011,
also Wikipedia "Sadiya": "the only town under Sadiya assembly
constituency is Chapakhowa town, with 10305 number of total population");
Jorhat town 126,736 and Tezpur town 75,540 (Census 2011 city figures);
UA figures from the Census 2011 "List of cities in Assam by population"
(Guwahati UA 968,549; Jorhat UA 153,889; Dibrugarh UA 154,296;
Tezpur UA 102,505, corroborated by APSC previous-year-questions material).

Deliberately NOT included (for the towns worker / coordinator to decide):
- **Tuting** (Arunachal Pradesh, at the entry point) — a small town whose
  Census 2011 town figure was not verified in this pass; do not guess it.
- **North Guwahati** — a separate town committee across the river from
  Guwahati; not listed separately here (Guwahati UA covers the urban area).
- **Dhemaji, Bongaigaon, Bilasipara, Tinsukia** — not on the Brahmaputra
  main stem (inland or on tributaries).
