# Chambal corridor population — notes

## What this file is

`population.json`: the population living within 10 km of the Chambal
centreline, from the GHSL GHS-POP R2023A 2020 epoch, with a WorldPop 2020
cross-check attempted honestly (see below). Built by
`work/build_population_chambal.py` (adapted from the Hindon
`build_population_hindon.py`).

## Method

- 10 km buffer (Lambert Azimuthal Equal-Area, centred 76.6166°E/25.1731°N)
  around the Chambal centreline: OSM relation 8385364 (Janapav hills near
  Mhow, Madhya Pradesh to the Yamuna near Sahon village, Etawah district,
  Uttar Pradesh, 1,014.3 km). Buffer area: **17,648 km²**.
- GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via `/vsis3/`
  from the JRC AWS open-data mirror (`s3://jrc-ghsl`), window 75.0–79.5°E /
  22.2–27.1°N; cells whose CENTRE falls inside the buffer are summed
  (`rasterio.features.rasterize`, `all_touched=False`).

## Result

- **Corridor population (GHSL 2020): 6,146,302** (22,771 cells in buffer).
- This is a large corridor because the 10 km buffer around a 1,014 km
  river covers Kota (1,001,694) and the dense Malwa / Hadoti belt as well
  as the Chambal ravine towns. For scale: the nine provisional towns in
  this file sum to 1,699,062 (Census 2011).

## WorldPop cross-check — PENDING (not faked)

- The remote `/vsicurl` read of WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`) failed with **"Range downloading not
  supported by this server!"** — the same failure the Hindon and Sabarmati
  builds hit.
- The local copy in `../sabarmati/work/worldpop_ind_2020.tif` is incomplete
  (463,478,845 of 1,650,056,866 bytes), so it was not used.
- The cross-check is recorded as `pending` with this reason in
  `population.json`. Re-run `work/build_population_chambal.py` once a
  complete WorldPop India 2020 file is available; the script prefers a
  complete local file and falls back to the remote read with a 240 s timeout.
- No WorldPop figure is quoted anywhere here or in `population.json`.

## Towns array — PROVISIONAL, for the coordinator to reconcile

- `people.csv` did not exist when this file was built (the towns worker
  was still running), so the towns array is filled from
  `work/towns_provisional.csv` — towns identified by this worker — and
  `population.json` carries a `towns_note` flagging it as provisional.
  Re-run `work/build_population_chambal.py` once `data/chambal/people.csv`
  exists; the script prefers `people.csv` and overwrites the provisional
  list. No town populations are invented here.
- Inclusion rule used here: the town's centre (Nominatim geocode, see
  `work/town_geocodes.json` and `work/geocode_towns.py`) lies within
  10 km of the OSM centreline, i.e. inside the corridor buffer.
  Distances (LAEA, Nominatim centre to centreline):
  Rawatbhata 0.89, Keshoraipatan 0.58, Nagda 2.18, Kota 2.62, Dholpur
  4.63, Mhow 8.41, Ambah (Morena) 9.76, Pinahat 2.09, Etawah 9.79 km.
- Provisional towns (Census 2011; sum 1,699,062): Mhow 81,702 (Mhow
  Cantt CB — the Wikipedia infobox total 85,023 is a different town
  definition and was NOT used), Nagda 100,039, Kota 1,001,694 (city =
  urban agglomeration), Rawatbhata 37,699, Keshoraipatan 24,627,
  Dholpur 133,075 (City + OG; the municipal-board-only figure 125,989
  in one Wikipedia list version was NOT used), Ambah 47,177, Pinahat
  16,211, Etawah 256,838.
- Etawah is borderline: Nominatim puts its centre 9.79 km from the
  line (inside), while the sibling towns worker's coordinate
  (26.77°N, 79.03°E) puts it 10.97 km out. Etawah is on the Yamuna at
  the confluence, not on the Chambal itself — the coordinator should
  decide whether it belongs in people.csv.
- Ambah correction: a first geocode of "Ambah, Madhya Pradesh" hit the
  wrong Ambah (22.79°N, 77.20°E, 157.6 km away); re-geocoding "Ambah,
  Morena, Madhya Pradesh" gives 26.71079°N, 78.23716°E, 9.76 km — the
  correct Ambah, matching the sibling towns worker's coordinate.
- NOT included (with verified Census 2011 populations, for the
  coordinator): Morena 200,482 (18.34 km from the line), Sheopur 71,951
  (M + OG; town proper 68,820; 25.03 km), Bhind 197,585 (42.34 km),
  Ratlam 264,914 (M Corp.; 40.61 km), Sabalgarh 40,333 (11.55 km),
  Joura 42,153 (18.93 km), Shamgarh 17.43 km (population not verified),
  Bah (NPP, Agra; 7.97 km — town population NOT verified, so not
  included), Mandrail (4.73 km — a village of 8,590 in Census 2011, not
  a statutory town, so not included), Janapav (6.45 km — village at the
  source, population not verified). The sibling towns worker's
  `work/town_distances.json` lists further near-corridor places
  (Indergarh 10.73 km, Suwasra 12.42 km, Sitamau 13.25 km, Khandar
  13.3 km, Porsa 13.7 km, Rajakhera 14.71 km, Talera …) — none verified
  here; reconcile against people.csv.
- `urban_agglomeration_2011` is filled only for Kota (1,001,694 — its
  UA consists of the city only); null elsewhere, as in the Hindon file.
