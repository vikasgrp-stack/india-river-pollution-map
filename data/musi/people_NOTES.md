# Musi — Towns / People: notes

Build: `work/build_people_musi.py` → `people.csv` + `people.geojson`
(30 rows; Census 2011 population sum 7,894,946; 6 featured).
Date: 27 Nov 2026. Data vintage: "Census 2011; MLA as of Nov 2026".

## Method

- **Centreline.** Worker 1's `data/musi/musi_river.geojson` (1 LineString,
  460 points; file says 295.7 km, recomputed from coordinates 290.9 km;
  my working OSM copy is 296.1 km). All three differ from Wikipedia's
  published ~256 km — the discrepancy is recorded here, not resolved.
- **Buffer test.** Point-to-segment distance from each candidate town
  centroid to the centreline (equirectangular approximation, 111.32 km/deg).
  Rounds: `work/buffer_test.py`, `buffer_test2.py` (working centreline),
  `buffer_test3.py` (worker 1's geometry), `buffer_test4.py` (the three
  newly-located places + Neredcherla re-check). Rounds 2 and 3 agree to
  within rounding on every town.
- **Inclusion rule.** Census 2011 towns within 10 km of the centreline,
  plus two Tier-2 district headquarters outside the buffer (Bhongir
  11.67 km, Nalgonda 30.70 km) — both are task-named major towns and
  district HQs, so they are included and flagged `featured=True` with the
  distance stated in their row notes. Villages on the corridor are
  included where a Census 2011 village figure is verified (Hindon
  precedent); Hyderabad neighbourhoods/suburbs with no separate 2011 town
  status (Uppal Kalan, Saroornagar, Malkajgiri, Manikonda, Hayathnagar,
  Tirumalagiri) are excluded.
- **Population.** Census 2011 town-proper figure, never the urban
  agglomeration. Sources, in order: District Census Handbook (DCHB) Part B
  town/village PCA (`raw/dchb_hyderabad_2011.pdf`, `raw/dchb_rangareddy_2011.pdf`,
  `raw/dchb_nalgonda_2011.pdf` — the primary source for 26 of 30 rows),
  then census2011.co.in / populationindia.com / citypopulation.de where the
  DCHB row was not extracted (Vikarabad, Nalgonda, Suryapet, Miryalaguda,
  Ghatkesar literacy only; Jalpally and Tellapur populations — see gaps).
- **Literacy.** Effective literacy = literates ÷ (population − child 0–6).
  For DCHB towns the literates column is used directly. For DCHB villages
  the literates figure is derived as population − illiterates (the PCA
  "Illiterates / Total workers / Main workers" table, header read in each
  case); Dameracherla's figure is confirmed twice — the SC/ST/Literates
  table also gives 7,030. Where the DCHB literates were not extracted, the
  census2011.co.in effective-literacy figure is used and the row note says so.
- **Sex ratio.** Females per 1,000 males, computed from the DCHB M/F
  counts (never the census2011.co.in "sex ratio" meta field — every one of
  those repeats the Telangana state average 993, a template bug).
- **Urban/rural + livelihoods.** Town-level splits are unpublished, so the
  2011-geography district shares are used (populationindia.com district
  PCA): Hyderabad district urban 100.0%, workers cult/agri/household/other
  2.0/1.6/3.3/93.1; Rangareddy urban 70.2%, workers 12.3/15.9/3.3/68.5;
  Nalgonda urban 19.0%, workers 18.7/49.5/2.6/29.2; Medak urban 24.0%,
  workers 24.5/39.6/4.7/31.2. `livelihoods` is the Yamuna-style 4-category
  JSON with a plain-language line; `urban_rural_basis` names the district.
- **Coordinates.** Wikipedia town centroids where available, else Nominatim
  (stated per row in `coord_source`). Two rows use a mandal-HQ or combined-
  article point because no separate town centroid was found (Medipalle,
  Jillelaguda — see per-town notes).

## Hyderabad population — resolved against the DCHB

The earlier working figure 6,993,262 (citypopulation.de, "Municipal
Corporation with Outgrowth") is **not reproduced by the DCHB and is NOT
used**. The DCHB Part B town rows give GHMC (M Corp.+OG) in two district
parts — Hyderabad district: 3,718,651 (area 190.28 km², literates
2,720,358); Rangareddy district: 3,136,529 (area 751.01 km², literates
2,290,268) — summing to **6,855,180** (area 941.29 km², literates
5,010,626, effective literacy 82.96%, sex ratio 955). The arithmetic is
confirmed by the Hyderabad district total: 3,718,651 (GHMC part) +
217,910 (Secunderabad CB) + 6,762 (Osmania University CT) = 3,943,323,
exactly the district total. Competing figures recorded, not used:
citypopulation.de 6,993,262 (area 976.5 km²); Wikipedia city 6,809,970;
globemetrics.org "GHMC city proper" 6,731,790. The 6,993,262 figure
differs from the DCHB sum by 138,082 and no DCHB row accounts for it.
Secunderabad 217,910 is the Cantonment Board figure (area 22.81 km²);
Wikipedia's 213,698 is rejected.

## Buffer test — included (28 in-buffer + 2 Tier-2)

In (≤10 km): Hyderabad 0.98, Secunderabad 5.97, Suryapet 6.15, Miryalaguda
6.40, Shankarpalli 0.82, Moinabad 6.05 (row omitted — see gaps), Valigonda
0.36, Ramannapeta 7.85, Mothkur 9.90 (Wikipedia coords; Nominatim point
7.12), Damarcherla 3.41, Pedda Amberpet 7.21, Jalpally 8.76, Tellapur
8.57, Ghatkesar 4.89, Kothapet 1.52, Boduppal 2.70, Badangpet 7.98,
Meerpet 5.39, Narsingi 0.51, Bandlaguda Jagir 1.86, Bibinagar 6.68,
Kismatpur 4.19, Peerzadiguda 0.88, Pochampally 5.49, Osmania University
3.32, Omerkhan Daira 0.51, Medipalle 3.65, Jillelaguda 6.22.
Tier 2 (outside buffer, district HQ, included): Bhongir 11.67, Nalgonda
30.70. Suryapet is Tier 1 (6.15 km) despite being a district HQ.

## Buffer test — excluded (with distances)

Bhongir/Nalgonda are the only out-of-buffer inclusions. All others out:
Chevella 13.08, Parigi 16.37, Choutuppal 13.13, Nakrekal 10.54
(borderline), Chityala 12.09 (Wikipedia coords; Nominatim's 16.6278,
79.4669 is a different Chityal), Ibrahimpatnam 20.64, Alair 31.52,
Turkayamjal 10.99 (borderline), Shamshabad 11.88, Tandur 36.10,
Devarakonda 72.28, Huzurnagar 23.79, Munugode 31.54, Haliya 35.15,
Kattangur 21.34, Medchal 27.18, Alwal 12.97, Dundigal 22.66, Adibatla
16.00, Maheshwaram 25.31, Yadagirigutta 21.51, Kodada 36.74, Vijayapuri
North 38.80, Chandur 41.22, Ameenpur 15.69, Narsapur 36.13, Jawaharnagar
13.72, Nagaram 11.31, Kompally 13.46, Bachupally 18.13, Navandgi 55.04,
Raghunathpur 30.99, Kondamallapalle 68.58, Neredcherla 21.73.
Excluded Hyderabad neighbourhoods (no separate 2011 town status): Uppal
Kalan 0.04, Saroornagar 2.22, Malkajgiri 7.52, Manikonda 3.04, Hayathnagar
6.64, Tirumalagiri 9.82.

## Corrections made during this build (supersede earlier working notes)

- **Neredcherla / Nereducherla.** There is one place in the corridor:
  Neredcherla, the mandal-HQ town in Suryapet district (2011: Nalgonda
  district), at 16.8321, 79.4356 — 21.73 km OUT, excluded. The earlier
  "Nereducherla 3.26 km IN" came from a bad Nominatim point (16.9062,
  79.6673, near the Musi mouth, not the town), and the "Nereducherla
  village, pop 1,924" is a different village in Peapully mandal, Nandyal
  district, Andhra Pradesh — wrong state, excluded. Neredcherla is NOT a
  2011 Census Town in the Nalgonda DCHB (no "(CT)" row); the village
  record is 13,897 and Wikipedia's town figure is 25,678.
- **Moinabad.** No revenue village named "Moinabad" exists in the Census
  2011 Rangareddy PCA: the Moinabad mandal village list (codes
  574251–574276) sums exactly to the mandal total 56,205 with no Moinabad
  row (the 26th village is Nagireddiguda, 1,829). The "1,490" figure from
  a mapsofindia PIN page belongs to Tolkatta village (code 574265), not
  Moinabad. The mandal-HQ locality has no separate 2011 village
  population, so no Moinabad row is written. (The Moinabad municipality's
  27,370 figure on Wikipedia is the later ULB population, not a 2011
  village figure.)
- **Pedda Amberpet.** In Census 2011 it was an outgrowth (OG) of GHMC,
  not a separate town. The row uses the DCHB OG-ward figure 8,541
  (M 4,292 / F 4,249, 0–6: 932, literates 5,587, effective literacy
  73.43%). Wikipedia's 27,813 is the later municipality population, not
  the 2011 figure. OG-ward area is not published, so area/density are blank.
- **Jalpally.** In Census 2011 an outgrowth (OG) of GHMC, not a separate
  town. The row uses the revenue-village figure 3,863 (M 1,999 / F 1,864,
  area 10.71 km², onefivenine.com mirror of Census 2011); the DCHB
  village-PCA row could not be located. Literacy and child 0–6 not found.
- **Shankarpalli literacy.** DCHB illiterates 4,469 → literates 7,578,
  effective literacy 72.79%. census2011.co.in's 10,001 literates (83.01%,
  crude) is NOT reproduced by the DCHB and is not used. (The 83.01% is
  literates ÷ total population, not the effective rate.)
- **Mothkur literacy.** DCHB illiterates 4,522 → literates 8,094,
  effective 70.54%. Wikipedia's 64.2% is the Nalgonda district figure,
  not the village figure; its "female literacy 27.5%" is not used.
- **Ananthagiri (Musi source).** The village exists (Wikipedia:
  "Ananthagiri, Vikarabad district" — village and panchayat in Vikarabad
  mandal; the Musi rises in the Ananthagiri Hills), but its 2011
  population is NOT in the Rangareddy DCHB Part B (zero hits for any
  "Ananthagiri" spelling) and no secondary village page for the Vikarabad
  Ananthagiri could be found (all indexed "Ananthagiri" villages are in
  other districts/states: Suryapet 13,738; Alluri Sitharama Raju 1,522;
  Rajanna Sircilla 2,450; Nizamabad 1,008). No row is written; the gap is
  recorded here. Do NOT use any of those four figures for the Musi source.

## MLA verification

Telangana Assembly election 2023; by-elections since (Secunderabad
Cantonment, 13-05-2024, Sri Ganesh, INC — no Musi town maps to that seat).
Two-tier check: MyNeta (ADR) 2023 winners list first (Tier 1); where
MyNeta's served table of 107 omits a seat, the Telangana Government
legislature page (`telangana.gov.in/legislature/members-of-legislative-assembly/`,
fetched 27 Nov 2026, all 119 current MLAs) is Tier 2. Counts: Tier 1 =
23 rows, Tier 2 = 7 rows (Ibrahimpatnam, Maheshwaram, Musheerabad seats).

Town → constituency (mandal basis, from Wikipedia constituency mandal
lists): Hyderabad → Charminar; Secunderabad → Secunderabad; Osmania
University → Musheerabad (Musheerabad mandal); Vikarabad → Vikarabad;
Shankarpalli → Chevella (Shankarpalli mandal); Bhongir, Bibinagar,
Pochampally, Valigonda → Bhongir (Bhongir / Bibinagar / Bhoodan
Pochampally / Valigonda mandals); Ramannapeta → Nakrekal (Ramannapeta
mandal merged into Nakrekal after 2009); Ghatkesar, Medipalle,
Peerzadiguda, Boduppal → Medchal (Ghatkesar / Medipally mandals);
Pedda Amberpet, Omerkhan Daira → Ibrahimpatnam (Abdullapurmet /
Hayathnagar mandals); Bandlaguda Jagir, Kismatpur, Narsingi →
Rajendranagar (Gandipet / Rajendranagar mandals); Kothapet → Lal Bahadur
Nagar (Saroornagar mandal part — LB Nagar constituency youth meeting at
Mohan Nagar, Kothapet, Jun 2026; Kothapet adjoins Dilsukhnagar, which is
in LB Nagar AC); Badangpet, Meerpet, Jillelaguda, Jalpally → Maheshwaram
(TPCC order 20 Jul 2026 listing the Maheshwaram AC division presidents,
including Jillelguda, Meerpet, Badangpet and Jalpally); Tellapur →
Patancheru (Ramachandrapuram mandal); Damarcherla, Miryalaguda →
Miryalaguda; Mothkur → Thungathurthi; Nalgonda → Nalgonda; Suryapet →
Suryapet.

Party note: Chevella MLA Kale Yadaiah (BRS, 2023) joined Congress on
29 Jun 2024, but the Assembly Speaker dismissed the disqualification
petitions on 15 Jan 2026 (ruling no evidence of defection; Telangana
High Court issued notices Mar 2026 challenging the ruling). Party is
recorded as BRS (election party + current official list, Nov 2026) with
the dispute noted in the row. The same treatment applies to the other
alleged defectors still listed BRS (T. Prakash Goud, Gudem Mahipal Reddy).

## Per-town source summary

DCHB Part B (town/village PCA + literates/illiterates tables) for:
Hyderabad, Secunderabad, Osmania University, Vikarabad (pop/M/F/area),
Bhongir, Nalgonda (pop/M/F/area), Suryapet (pop/M/F/area), Miryalaguda
(pop/M/F/area), Shankarpalli, Valigonda, Ramannapeta, Damarcherla,
Mothkur, Pedda Amberpet (OG ward), Ghatkesar (pop/M/F/area), Kothapet,
Boduppal, Badangpet, Meerpet, Narsingi, Bandlaguda Jagir, Bibinagar,
Kismatpur, Peerzadiguda, Pochampally, Omerkhan Daira, Medipalle,
Jillelaguda. Literacy from census2011.co.in (Census 2011) for Vikarabad,
Nalgonda, Suryapet, Miryalaguda, Ghatkesar. Jalpally population from
onefivenine.com (Census 2011 mirror). Tellapur population from Wikipedia
("Census 2011", citing the municipality site).

## Gaps / open items

- Ananthagiri (Musi source village): 2011 population not found — see above.
- Moinabad (mandal HQ locality): no separate 2011 village population — see above.
- Tellapur: M/F, child 0–6, area, literacy not found (Medak DCHB not consulted).
- Jalpally: child 0–6 and literacy not found; DCHB village-PCA row not located.
- Pedda Amberpet: OG-ward area not published (area/density blank).
- Medipalle, Jillelaguda: coordinates are a mandal-HQ point / combined-article point, not a verified town centroid.
- Vikarabad, Nalgonda, Suryapet, Miryalaguda, Ghatkesar literacy: secondary source (census2011.co.in), not re-extracted from the DCHB literates table.
- Centreline length: file 295.7 km vs recomputed 290.9 km vs working OSM copy 296.1 km vs Wikipedia ~256 km — unresolved; distances are computed against worker 1's geometry.
- Kothapet → Lal Bahadur Nagar AC rests on the LB Nagar constituency event evidence + geography, not the ECI delimitation village list; verify against the delimitation order if challenged.
