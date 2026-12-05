# Adyar population — notes

## Corridor population

- **GHSL GHS-POP R2023A, 2020 epoch: 8,331,739** in the 10 km
  corridor (1,148 km², 1,377 cells), computed by
  `work/river/build_population_adyar.py` (geo venv): 10 km buffer
  (LAEA, centred 80.1227E/12.9540N) around the OSM Adyar
  centreline (relation 8336182, 5 member ways, source end near
  Adhanur / Malaipattu tank to Bay of Bengal mouth at the Adyar
  estuary, 50.4 km), cells summed by centre-inside-buffer.
- **WorldPop India 2020, 100 m, UN-adjusted: 7,743,115**
  (137,763 cells) — **computed**, from the complete local copy in
  `data/godavari/work/worldpop_ind_2020.tif` (1,650,056,866
  bytes). WorldPop is 7.1% below GHSL; the two rasters agree
  within ~7%, which is the normal range for this method (the
  Cooum pair agreed within 5%).
- The corridor is dominated by Chennai city and its southern
  fringe (Tambaram, Pallavaram, Chromepet side) plus the
  Kancheepuram / Sriperumbudur headwater villages. The corridor
  figure is a 2020 modelled raster total, not a Census count,
  and must not be confused with any summed town population.
- The buffer extends a short way into the Bay of Bengal at the
  mouth (sea cells carry ~zero population); neither that nor the
  estuary is material to the total.
- **Do NOT add the Adyar and Cooum corridor totals.** The two
  rivers run parallel ~5–8 km apart through Chennai and their
  10 km buffers overlap heavily across the city, so the same
  Chennai population is counted in both corridors (Cooum GHSL
  8,447,869; Adyar GHSL 8,331,739). Summing them would
  double-count most of Chennai.

## Towns

Filled at assembly row for row from `people.csv` (Census 2011
town-proper figures). No town populations are invented here.
Corridor-membership flags for the towns worker (distances from
the OSM centreline, 2026-11-29): Tambaram town centre 2.80 km
off-line (inside the 10 km corridor); Thiruneermalai 0.44 km
(inside); Ekkattuthangal 0.31 km (inside); Nandanam 0.58 km
(inside). Chennai itself is on the line for its last ~10 km.
Do NOT assume a basin-town list is the corridor list.
