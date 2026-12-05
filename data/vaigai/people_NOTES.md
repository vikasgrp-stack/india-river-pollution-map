# Vaigai towns — notes

## What this file is

`people.csv` / `people.geojson`: **7 towns**, Census 2011
town-proper populations, MLAs verified against **MyNeta Tamil Nadu
2026 winners** (`data/cauvery/work/myneta_winners.json`, 'tn' key;
208 constituencies). Sum: **1,290,099**.

| Town | Pop 2011 | Constituency | MLA (2026) | Party |
|------|----------|--------------|------------|-------|
| Madurai | 1,017,865 | Madurai Central | Madhar Badhurudeen S | Tamilaga Vettri Kazhagam |
| Theni | 94,453 | Periyakulam | Sabari Iyngaran G | Tamilaga Vettri Kazhagam |
| Andipatti | 27,287 | Andipatti | Maharajan.A | DMK |
| Usilampatti | 35,219 | Usilampatti | Vijay. M | Tamilaga Vettri Kazhagam |
| Ramanathapuram | 61,440 | Ramanathapuram | Katharbatcha Muthuramalingam | DMK |
| Manamadurai | 32,257 | Manamadurai (SC) | Elangovan.D | Tamilaga Vettri Kazhagam |
| Sholavandan | 22,578 | Sholavandan (SC) | Karuppaiah.M.V | Tamilaga Vettri Kazhagam |

Party picture corroborated by the ADR report on the Tamil Nadu
Assembly Elections 2026 (09.05.2026): TVK 108 seats, DMK 59.
MyNeta name spellings are used as printed (e.g. "Vijay. M",
"Maharajan.A", "Elangovan.D", "Karuppaiah.M.V").

## Population sources and traps

- **Madurai 1,017,865** is the Municipal Corporation town-proper
  figure (Wikipedia infobox, Census 2011). The urban agglomeration
  (1,465,625) is recorded in `population.json` separately and NOT
  summed — the Kosi/Gandak town-proper rule.
- **Theni 94,453** is Theni Allinagaram municipality (Wikipedia;
  Theni District Statistical Handbook 2017-18 confirms 94,453).
- **Andipatti 27,287** is Andipatti Jakkampatti Town Panchayat
  (Census 2011; citypopulation.de; Census 2011 site). Trap: some
  listings give 17,959 — that is the Andipatti *village*, not the
  town panchayat. Not used.
- **Usilampatti 35,219, Ramanathapuram 61,440, Manamadurai 32,257,
  Sholavandan 22,578**: Wikipedia town coordinates + Census 2011
  infobox populations.
- Areas/densities are filled only where a citable area exists
  (Madurai 147.97 km², Andipatti 5.89 km²); the rest are blank, not
  estimated. Literacy/sex-ratio/urban-rural splits are blank — no
  DCHB Part B parse was done for this short entry.

## Constituency traps

- **There is NO Theni Assembly constituency.** Theni district has
  only four ACs (Andipatti 198, Periyakulam 199, Bodinayakkanur 200,
  Cumbum 201). Periyakulam AC "includes the two major towns Theni
  and Periyakulam" (Wikipedia, Periyakulam Assembly constituency).
  Theni town's MLA is therefore Sabari Iyngaran G (TVK, 2026),
  corroborated independently by the ADR TN 2026 youngest-winners
  list (Periyakulam, age 28) and IndiaVotes/indiavotekar.
- **Madurai city spans four ACs** (Central, East, South, West). The
  town row uses Madurai Central (MLA Madhar Badhurudeen S, TVK) —
  the central-city seat — and says so on the row. The other three
  Madurai MLAs (East: Karthikeyan S, South: M.M.Gopison, West:
  Thangapandi Sr — all TVK, 2026, per the same MyNeta file) are not
  given rows; the town has one row.
- **Manamadurai and Sholavandan are (SC) reserved seats**; Periyakulam
  is also (SC). Noted on the rows.
- **Bodinayakkanur / Chinnamanur / Periyakulam (STP towns)** have no
  people rows: Bodinayakkanur's MLA is Panneerselvam.O (DMK, 2026)
  and Periyakulam town's is Sabari Iyngaran G (same as Theni's row),
  but the brief's town list is the six named towns plus Sholavandan
  (the PRS-stretch start). Adding three more STP-town rows would
  have duplicated the Theni-district coverage without adding a
  river town the brief asked for; the STP towns are covered in
  `stps.csv`. Chinnamanur town's population (42,305, Census 2011)
  is preserved here for a future fuller build.

## Distances from the centreline (OSM relation 11546811)

Madurai 0.48 km, Sholavandan 0.63 km, Theni 3.66 km,
Ramanathapuram 4.48 km off-line (nearest-point measurement along
the chained line). All seven towns are within ~5 km of the river;
no flagged far-basin towns were needed, unlike Kosi/Gandak.

## Not rowed

- **Chakkudi** (downstream end of the PRS stretch, Solavandan to
  Chakkudi): not a Census 2011 town — no row, no invented
  population (Kosi Kursela precedent).
- **Kambam / Cumbum, Uthamapalayam, Gudalur**: Vaigai-basin towns
  in Theni district, but not on the main stem in the brief's list
  and not needed for a short entry.
