# Vaigai population — notes

## Corridor population

- **GHSL GHS-POP R2023A, 2020 epoch: 4,351,242** in the 10 km
  corridor (5,637 km², 6,681 cells), computed by
  `work/river/build_population_vaigai.py` (geo venv): 10 km buffer
  (LAEA, centred 78.0633E/9.7661N) around the OSM Vaigai centreline
  (relation 11546811, 304.7 km), cells summed by centre-inside-buffer.
- **WorldPop India 2020, 100 m, UN-adjusted: 4,138,469** (668,508
  cells) — **computed**, from the complete local copy in
  `data/godavari/work/worldpop_ind_2020.tif` (1,650,056,866 bytes).
  WorldPop is 4.9% below GHSL; the two rasters agree within 5%,
  which is the normal range for this method.
- The corridor is dominated by Madurai (1,017,865 town-proper;
  UA 1,465,625) and the Theni–Madurai–Sivaganga belt. The corridor
  figure is a 2020 modelled raster total, not a Census count, and
  must not be confused with the summed town population (1,290,099).

## Towns

Filled at assembly row for row from `people.csv` (Census 2011
town-proper figures). Madurai's UA figure (1,465,625) is recorded
in the towns array as `urban_agglomeration_2011` and NOT summed.
No town populations are invented. Chakkudi is not a Census 2011
town — no row.
