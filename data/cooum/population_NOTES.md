# Cooum population — notes

## Corridor population

- **GHSL GHS-POP R2023A, 2020 epoch: 8,447,869** in the 10 km
  corridor (1,622 km², 1,935 cells), computed by
  `work/river/build_population_cooum.py` (geo venv): 10 km buffer
  (LAEA, centred 80.0354E/13.0777N) around the OSM Cooum
  centreline (relation 11901885 member ways plus Cooum-named way
  164799200 upstream, 73.1 km), cells summed by
  centre-inside-buffer.
- **WorldPop India 2020, 100 m, UN-adjusted: 8,062,978**
  (194,429 cells) — **computed**, from the complete local copy in
  `data/godavari/work/worldpop_ind_2020.tif` (1,650,056,866
  bytes; the Sabarmati copy at 463,478,845 bytes is incomplete
  and was not used). WorldPop is 4.6% below GHSL; the two
  rasters agree within 5%, which is the normal range for this
  method.
- The corridor is dominated by Chennai city and its western
  fringe (Avadi, Poonamallee, Thiruvallur side). The corridor
  figure is a 2020 modelled raster total, not a Census count,
  and must not be confused with any summed town population.
- The buffer extends a short way into the Bay of Bengal at the
  mouth (sea cells carry ~zero population) and covers the
  Island Grounds / Fort St George area; neither effect is
  material to the total.

## Towns

Filled at assembly row for row from `people.csv` (Census 2011
town-proper figures). No town populations are invented here.
Corridor-membership flags for the towns worker (distances from
the OSM centreline, 2026-11-29): Avadi town centre 1.77 km
off-line (inside the 10 km corridor); Poonamallee 2.96 km
(inside); Sathya Nagar 4.10 km (inside). Chennai itself is on
the line for its last ~16–18 km. Do NOT assume a basin-town
list is the corridor list.
