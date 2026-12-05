# Damodar corridor population — notes

## What this file is

`population.json`: the population living within 10 km of the Damodar
centreline, from the GHSL GHS-POP R2023A 2020 epoch, with a WorldPop 2020
cross-check attempted honestly (see below). Built by
`work/build_population_damodar.py` (adapted from the Chambal
`build_population_chambal.py`).

## Method

- 10 km buffer (Lambert Azimuthal Equal-Area, centred 86.6110°E/23.4213°N)
  around the Damodar centreline: OSM relation 12559153 (Chulhapani,
  Latehar district, Chota Nagpur Plateau, Jharkhand to the Hooghly
  River, Howrah district, West Bengal, 560.5 km). Buffer area:
  **10,102 km²**.
- GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via `/vsis3/`
  from the JRC AWS open-data mirror (`s3://jrc-ghsl`), window 84.5–88.3°E /
  22.2–24.0°N; cells whose CENTRE falls inside the buffer are summed
  (`rasterio.features.rasterize`, `all_touched=False`).

## Result

- **Corridor population (GHSL 2020): 13,450,094** (12,833 cells in buffer).
- This is a very large corridor for a 560 km river because the 10 km
  buffer covers the dense Dhanbad–Asansol–Durgapur coal/steel belt
  (Asansol UA 1,243,414; Dhanbad MC 1,162,472 just outside the buffer)
  and the Bardhaman–Howrah plain. For scale: the 23 provisional towns
  in this file sum to 2,960,720 (Census 2011, two towns blank).

## WorldPop cross-check — PENDING (not faked)

- The remote `/vsicurl` read of WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`) failed with **"Range downloading not
  supported by this server!"** — the same failure the Hindon, Sabarmati
  and Chambal builds hit.
- The local copy in `../sabarmati/work/worldpop_ind_2020.tif` is incomplete
  (463,478,845 of 1,650,056,866 bytes, checked 2026-11-27), so it was not used.
- The cross-check is recorded as `pending` with this reason in
  `population.json`. Re-run `work/build_population_damodar.py` once a
  complete WorldPop India 2020 file is available; the script prefers a
  complete local file and falls back to the remote read with a 240 s timeout.
- No WorldPop figure is quoted anywhere here or in `population.json`.

## Towns array — PROVISIONAL, for the coordinator to reconcile

- `people.csv` did not exist when this file was built (the towns worker
  was still running), so the towns array is filled from
  `work/towns_provisional.csv` — towns identified by this worker — and
  `population.json` carries a `towns_note` flagging it as provisional.
  Re-run `work/build_population_damodar.py` once `data/damodar/people.csv`
  exists; the script prefers `people.csv` and overwrites the provisional
  list. No town populations are invented here.
- Inclusion rule used here: the town's centre (Nominatim geocode, see
  `work/town_geocodes.json` and `work/geocode_towns.py`) lies within
  10 km of the OSM centreline, i.e. inside the corridor buffer.
  Distances (LAEA, Nominatim centre to centreline) and along-line
  position (km from source) were computed in the towns build; the CSV is
  ordered upstream → downstream by along-line distance.
- Distances: Chandwa 0.01, Phusro 0.82, Andal 1.21, Panchet 1.26,
  Bagnan 1.83, Amta 2.11, Raniganj 3.05, Tenughat 3.60, Bermo 4.02,
  Burnpur 4.30, Bardhaman 4.79, Panagarh 4.96, Ramgarh 5.18, Kulti
  5.27, Jamalpur 5.38, Chirkunda 6.44, Asansol 6.85, Durgapur 7.22,
  Gomia 7.86, Uluberia 8.32, Bokaro Steel City 8.59, Memari 9.69,
  Galsi 9.98 km.
- Provisional towns (Census 2011; sum 2,960,720 over 21 towns with
  figures; Burnpur and Jamalpur blank): Chandwa 12,046 (Chandwa CT),
  Ramgarh 88,781 (Ramgarh Cantonment; UA 132,441), Tenughat 22,080
  (Tenudam-Cum-Kathhara CT — the dam town; the "Tenughat" Nominatim hit
  is the same place), Gomia 48,141 (Gumia CT), Bermo 17,401 (Bermo CT),
  Phusro 89,178 (Phusro M Corp; UA 186,139 Phusro–Bermo–Bokaro
  Thermal), Bokaro Steel City 414,820 (Bokaro Steel City CT; UA
  563,417), Panchet 7,296 (Panchet CT), Chirkunda 45,508 (Chirkunda NP;
  UA 118,822), Kulti 313,809 (Kulti M), Burnpur — no separate 2011
  figure (merged into Asansol MC 1994; absent from the Census PCA towns
  directory), Asansol 563,917 (Asansol MC; UA 1,243,414 per
  citypopulation.de — the Wikipedia WB list says 1,243,008), Raniganj
  129,441 (Raniganj M), Andal 19,924 (Ondal CT; citypopulation.de),
  Durgapur 566,517 (Durgapur MC, PCA directory; the Wikipedia MC table
  says 566,937; UA 580,990 citypopulation.de / 581,409 Wikipedia list),
  Panagarh 5,510 (Panagarh village, Kanksa CD block), Bardhaman 314,265
  (Bardhaman M; UA 346,639 citypopulation.de / 347,016 Wikipedia list),
  Galsi 10,700 (Galsi village, Galsi II CD block), Jamalpur — village,
  2011 figure not verified, Memari 41,451 (Memari City;
  citypopulation.de), Amta 16,699 (Amta CT), Bagnan 10,996 (Bagnan CT),
  Uluberia 222,240 (Uluberia M; M+OG 235,345).
- Sources: town figures are Census 2011 PCA units, taken from the
  populationindia.com Census 2011 towns directories (Jharkhand and West
  Bengal, reproducing the national PCA workbook) and cross-checked
  against Wikipedia town pages and the Wikipedia "List of cities in
  Jharkhand/West Bengal by population" pages and citypopulation.de.
  Where two reputable sources disagree on a UA total (Asansol,
  Durgapur, Bardhaman), the figure used is named above and the variant
  is recorded here.
- Andal caution: populationindia.com lists a smaller "Andal" unit of
  6,177 (code 318692) alongside the Ondal CT figure of 19,924 used
  here (citypopulation.de; Wikipedia Andal). The 6,177 unit was NOT
  used; the coordinator should confirm which PCA unit the towns worker
  used.
- NOT included (with verified Census 2011 populations, for the
  coordinator): Dhanbad MC 1,162,472 (UA 1,195,298; centre 11.04 km
  from the line — just outside, but the MC area reaches the river:
  Jharia and Sindri are wards of Dhanbad MC, not separate 2011 towns,
  so they have no standalone 2011 figures and are NOT listed
  separately; Jharia/Sindri geocodes were 5.37/3.87 km), Nirsa 14,794
  (10.30 km — just outside), Maithon 18,830 (14.68 km — the Nominatim
  hit is Maithon Power Plant; the town sits on the Barakar, north of
  the Damodar), Hazaribagh 142,489 (45.23 km), Arambagh 66,175
  (16.65 km — on the Mundeswari/Dwarakeswar, not the OSM centreline),
  Shyampur (Howrah) — the Nominatim hit was the wrong Shyampur (South
  24 Parganas, 31.43 km); the Howrah Shyampur near the mouth was not
  separately geocoded, and citypopulation.de lists a Shyampur town of
  22,024 without a district tag — leave to the towns worker.
- `urban_agglomeration_2011` is filled only where a UA total was
  verified (Ramgarh, Phusro, Bokaro Steel City, Chirkunda, Asansol,
  Durgapur, Bardhaman); null elsewhere.
