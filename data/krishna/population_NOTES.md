# Krishna corridor population — notes

## What this file is

`population.json`: the population living within 10 km of the Krishna
centreline, from the GHSL GHS-POP R2023A 2020 epoch, with a WorldPop 2020
cross-check attempted honestly (see below). Built by
`work/build_population_krishna.py` (adapted from the Chambal
`build_population_chambal.py`).

## Method

- 10 km buffer (Lambert Azimuthal Equal-Area, centred 77.0951°E/16.5992°N)
  around the Krishna centreline: OSM relation 337204 (Mahabaleshwar,
  Maharashtra to the Bay of Bengal near Hamsaladeevi, Andhra Pradesh,
  1,362.9 km). Buffer area: **23,926 km²**.
- GHSL GHS-POP R2023A, epoch 2020, 30 arc-second grid, read via `/vsis3/`
  from the JRC AWS open-data mirror (`s3://jrc-ghsl`), window 73.5–81.3°E /
  15.6–18.1°N; cells whose CENTRE falls inside the buffer are summed
  (`rasterio.features.rasterize`, `all_touched=False`).

## Result

- **Corridor population (GHSL 2020): 9,476,354** (29,173 cells in buffer).
- This is a large corridor because the 10 km buffer around a 1,363 km
  river covers Vijayawada (1,034,358), the Sangli–Miraj–Kupwad
  corporation (502,793) and the dense Krishna-delta belt as well as the
  Mahabaleshwar–Karad upper reach. For scale: the 17 provisional towns
  in this file sum to 2,214,445 (Census 2011).

## WorldPop cross-check — PENDING (not faked)

- The remote `/vsicurl` read of WorldPop India 2020, 100 m, UN-adjusted
  (`ind_ppp_2020_UNadj.tif`) failed with **"Range downloading not
  supported by this server!"** — the same failure the Hindon, Sabarmati,
  Chambal, Musi and Damodar builds hit.
- The local copy in `../sabarmati/work/worldpop_ind_2020.tif` is incomplete
  (463,478,845 of 1,650,056,866 bytes), so it was not used.
- The cross-check is recorded as `pending` with this reason in
  `population.json`. Re-run `work/build_population_krishna.py` once a
  complete WorldPop India 2020 file is available; the script prefers a
  complete local file and falls back to the remote read with a 240 s timeout.
- No WorldPop figure is quoted anywhere here or in `population.json`.

## Towns array — PROVISIONAL, for the coordinator to reconcile

- `people.csv` did not exist when this file was built (the towns worker
  was still running), so the towns array is filled from
  `work/towns_provisional.csv` — 17 towns identified by this worker —
  and `population.json` carries a `towns_note` flagging it as
  provisional. Re-run `work/build_population_krishna.py` once
  `data/krishna/people.csv` exists; the script prefers `people.csv` and
  overwrites the provisional list. No town populations are invented here.
- Inclusion rule used here: the town's centre (Nominatim geocode, see
  `work/town_geocodes_provisional.json` and
  `work/town_distances_provisional.json`) lies within 10 km of the OSM
  centreline (LAEA distance from the Nominatim centre to the built
  main-stem line), i.e. inside the corridor buffer.
  Distances: Mahabaleshwar 5.81, Wai 1.35, Karad 1.22, Malkapur 3.55,
  Islampur 6.92, Ashta 5.74, Sangli 2.67 (corrected coordinate — see
  below), Jamkhandi 7.44, Rabakavi-Banahatti 3.32, Terdal 6.55, Gadwal
  5.30, Alampur 8.48, Vijayapuri North 1.13, Jaggayyapeta 7.74,
  Vijayawada 2.35, Amaravati 6.52, Mangalagiri 8.81 km.
- Provisional towns (Census 2011; sum 2,214,445): Mahabaleshwar 13,393
  (MCI), Wai 36,025 (M Cl), Karad 53,879 (M Cl), Malkapur 31,671 (M Cl),
  Islampur 67,391 (M Cl), Ashta 37,105 (M Cl), Sangli 502,793
  (Sangli-Miraj-Kupwad M Corp; UA 513,961), Jamkhandi 68,938 (CMC),
  Rabakavi-Banahatti 77,004 (CMC), Terdal 26,088 (TMC), Gadwal 63,177
  (M), Alampur 12,609 (village), Vijayapuri North 15,887 (CT),
  Jaggayyapeta 53,530 (M), Vijayawada 1,034,358 (M Corp; UA 1,476,931),
  Amaravati 13,400 (town), Mangalagiri 107,197 (M+OG).
- `urban_agglomeration_2011` is filled only for Sangli (513,961) and
  Vijayawada (1,476,931); null elsewhere. Unlike Chambal, where the
  field was null for every town, the two UA figures here were verified
  against Census 2011 UA tables.
- Karad / Islampur / Ashta / Malkapur populations are as stated in the
  MPCB Krishna action plan (June 2019) town table; they match the
  Census 2011 town figures (Karad 53,879 and Satara 120,195 cross-check
  against citypopulation.de's Census 2011 tables).

## Corrections and flags

- **Sangli — wrong Nominatim hit, corrected:** Nominatim's first hit
  for "Sangli, Maharashtra" is 17.1727°N, 74.5868°E, 21.02 km from the
  centreline — the wrong Sangli. The town proper is at 16.8524°N,
  74.5817°E (Wikipedia), 2.67 km from the line. The corrected
  coordinate is used (and is also the coordinate in
  `industries.csv`). Same class of error as Chambal's wrong Ambah.
- **Miraj — borderline, excluded:** Nominatim puts Miraj centre
  11.74 km from the line (outside); the Wikipedia coordinate
  (16.83°N, 74.7109°E) puts it 9.72 km (inside). Miraj is part of the
  Sangli-Miraj-Kupwad corporation, so its population is inside the
  Sangli 502,793 figure anyway. The coordinator should decide whether
  Miraj belongs in people.csv as a separate town.
- **Kurnool — OUT, and why:** Kurnool city centre is 18.44 km from the
  Krishna main stem. Kurnool sits on the Tungabhadra, south of the
  Krishna–Tungabhadra confluence at Sangameshwaram; the main stem
  passes ~18 km north of the city. It is a confluence town, not a
  main-stem corridor town under the 10 km rule. If the towns worker
  includes Kurnool via the Tungabhadra, that is a tributary call, not a
  main-stem one.
- **Terdal — KSPCB figure wrong:** the KSPCB action plan (Jan 2019)
  table 2.2 lists Terdal TMC population as 5,548, but the Census 2011
  figure for Terdal (TMC) is 26,088 (censusindia2011.com Jamkhandi
  taluk town list). 26,088 is used here; the KSPCB 5,548 is treated as
  an error in that plan.
- **Jamakhandi — variant figure:** Wikipedia's article text says
  68,398, but the infobox, citypopulation.de and censusindia2011.com
  all give 68,938 (CMC, Census 2011). 68,938 is used.
- **Amaravati — town, not capital region:** 13,400 is the Amaravathi
  town figure (Census 2011). The "103,000" figure in some sources is
  the planned Amaravati capital-city region, not the town — it is NOT
  used.
- **Mangalagiri — definition:** 107,197 is Mangalagiri (M+OG); the
  town-proper figure excluding outgrowths is 73,613. 107,197 is used
  with the basis stated.
- **Gadwal — definition:** 63,177 is the 2011 Census municipal figure
  (Wikipedia). The 96,877 figure in some lists is a 2015 figure, not
  Census 2011 — it is NOT used.
- NOT included (with verified Census 2011 populations, for the
  coordinator): Satara 120,195 (M Cl; 14.58 km from the line), Miraj
  (borderline, see above), Athani 10.66 km (population not verified),
  Nandikotkur 11.42 km (population not verified), Guntur (28.49 km),
  Tenali (14.29 km), Suryapet (38.67 km — on the Musi, not the
  Krishna), Miryalaguda (22.42 km — on the Musi), Raichur (41.66 km),
  Atmakur (58.20 km — the geocoded Atmakur is the Nandyal one, far
  from the river; the Atmakur near the Krishna was not resolved).
- **Cross-check against the towns worker (2026-11-27):** the towns
  worker's `work/town_distances.json` agrees with the distances above
  to within ~0.1 km for every shared town, except Amaravati (5.57 km
  in theirs vs 6.52 km here — different geocode hits; both inside
  10 km, so inclusion is unaffected). Two warnings from that
  comparison: (a) the towns worker used the SAME wrong Nominatim hit
  for Sangli (21.06 km) — if their people.csv lists Sangli as out of
  the corridor, it needs the corrected coordinate above (2.67 km);
  (b) their wider candidate list found 17 further towns within 10 km
  that this provisional list does not cover — Madhavnagar 3.36,
  Kirloskarwadi 4.68, Koregaon 5.02, Kudalasangama 2.46, Yadgir 5.14,
  Muddebihal 8.10, Kollapur 7.10, Srisailam 2.21, Nagarjuna Sagar 0.51,
  Tadepalli 1.33, Repalle 5.99, Avanigadda 1.75, Nagayalanka 1.46,
  Challapalli 5.12, Ibrahimpatnam 2.97, Kondapalli 6.71, Bhattiprolu
  8.05 km — plus Ashta, Rabakavi-Banahatti, Terdal and Vijayapuri
  North, which are in this file but absent from theirs. The re-run
  against people.csv (which the build script prefers) will reconcile
  all of this; the provisional towns sum above is therefore a
  lower-bound subset, not the final corridor-town total. The GHSL
  corridor total (9,476,354) is unaffected — it does not depend on the
  towns list.
