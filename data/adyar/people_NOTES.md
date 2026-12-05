# Adyar — TOWNS/PEOPLE layer: notes

Built 2026-11-29. Output: `people.csv` (63 towns) + `people.geojson` (63
features, 1:1 with the CSV), built by
`work/towns/build_people_adyar.py` (re-run: `python3 build_people_adyar.py`).
Header is byte-identical to `../../cooum/people.csv` (CRLF); GeoJSON
property value types match Cooum/Ghaggar exactly (population_2011 and
sex_ratio ints, everything else strings; no lat/lon properties — coordinates
live in geometry only).
**Census 2011 population sum: 7,056,998 (all 63 in-corridor; 0 flagged
basin towns — see §7 for why none qualifies). MLAs verified 63/63, all
Tamil Nadu Assembly Election 2026.**
Featured (7): Chennai, Tambaram, Pallavaram (M + OG) (Part), Alandur,
Maraimalainagar, Guduvancheri, Pammal. No blank cells — every row has
population, area, literates, MLA and coordinates.

## 1. Sources

- **Population / M / F / children 0–6 / literates / area:** Census 2011 DCHB
  Part B town PCA, downloaded from NADA (censusindia.gov.in). PDFs +
  `pdftotext -layout` extracts in `work/towns/raw/dchb/`:
  Thiruvallur (`DH_2011_3301_PART_B_DCHB_THIRUVALLUR.pdf`, catalog 45348),
  Chennai (`DH_2011_3302_PART_B_DCHB_CHENNAI.pdf`, catalog 45344),
  Kancheepuram (`DH_2011_3303_PART_B_DCHB_KANCHEEPURAM.pdf`, catalog 45356)
  — the same three 2011 districts the Cooum build used (Chengalpattu
  district did not exist in 2011; its towns are in the 2011 Kancheepuram
  DCHB). Parsed by `work/towns/parse_dchb_adyar.py` (the Cooum parser
  unchanged apart from names) into `raw/dchb_towns.json` (134 towns) and
  `raw/districts_parsed.json`; the parse is byte-identical to the Cooum
  parse of the same files (verified by diff), all 3 district
  worker-arithmetic assertions pass, and the literacy sanity check
  (literates <= population − children) passes for all 63 rowed towns after
  the one correction below. Effective literacy = literates /
  (population − children 0–6) × 100; sex ratio = females per 1,000 males;
  density = population / area. All three are computed in the build script
  from the raw DCHB figures, never copied from secondary sites.
  One population_basis quirk, inherited from the Cooum code (which copies
  the DCHB parenthetical groups verbatim): Puzhithivakkam reads
  "Census 2011 (Ullagaram) (M)" — "(Ullagaram)" is a name disambiguator
  in the DCHB name, not a status; it is carried verbatim, not an error.
- **Pallavaram (M + OG) (Part) literates — CORRECTED (the Cooum build's
  open parse caveat, now resolved).** The parser took 14,558 (effective
  literacy 7.5%, plainly wrong). The DCHB town-wise literates table
  actually prints the split municipality twice: the town-total row for
  this (Part) is literates **179,375** (M 92,585 / F 86,790; SC 34,199;
  ST 1,031), and the 42 ward rows under it sum to exactly 179,375. The
  14,558 row is the OTHER part of the split municipality (Ward 43 alone,
  pop 18,567, children 2,210 — the part outside this DCHB's (Part) row).
  Cross-checks close exactly: 179,375 + 14,558 = 193,933 = the full
  municipality's literates in the District PCA table, and
  215,417 + 18,567 = 233,984 = its full population. The build script
  applies the correction as `LIT_OVERRIDE` (effective literacy 92.86%).
  The same split-town pattern explains Meenambakkam (TP + OG) (Part):
  the full town's literates are 19,490 (District PCA table); this (Part)
  is 5,543, verified by the exact sum of its 13 ward rows
  (5,543 + 13,947 = 19,490 — the other part's literates are 13,947,
  wards 14–15). Meenambakkam's parsed value (5,543) was already correct.
  A district-PCA first-occurrence cross-check of all 134 towns' literates
  against the town-wise parse found exactly one mismatch — Pallavaram —
  now fixed; every other rowed town matches both tables.
- **District urban% and worker shares:** the three DCHB Part B District PCA
  rows, extracted and arithmetically verified by `parse_dchb_adyar.py`
  and saved to `work/towns/raw/districts_parsed.json` (with raw worker
  counts). Livelihoods are the 4-category district shares (cultivators /
  agricultural labourers / household industry / other workers), same
  structure as Cooum/Kosi/Gandak/Son/Ghaggar. Shares in the CSV are
  computed from the raw counts to 1 decimal place: Thiruvallur 4.8 / 17.6 /
  3.8 / 73.8 (urban 65.1%), Chennai 0.8 / 0.8 / 2.1 / 96.4 (urban 100.0%;
  the four shares sum to 100.1 by rounding), Kancheepuram 5.3 / 16.3 / 3.3 /
  75.1 (urban 63.5%).
- **MLAs:** MyNeta Tamil Nadu Assembly Election 2026 winners
  (`data/cauvery/work/myneta_winners.json`, 'tn' key; source HTML
  `data/cauvery/work/myneta_TamilNadu2026.html`). **The file covers only
  208 of the 234 seats** — 26 ACs are missing from it, including four
  Adyar ACs (Maduravoyal, Harbour, Tambaram, Chengalpattu). Those four
  were verified against three independent ECI-based 2026 results lists
  each (IndiaVotes Tamil Nadu MLA list, tnupdates.com 2026 winners list,
  mapsofindia.com 2026 results — all three agree on all four winners;
  see §6) AND against the ECI's own List of Successful Candidates,
  State Election 2026, Tamil Nadu (saved as
  `work/towns/raw/eci_tn2026_successful_candidates.pdf`), which confirms
  all 11 Adyar ACs. MyNeta name spellings are used as printed (e.g.
  "Prakasam.R", "R.Ramesh Kumar", "Thennarasu.K", "Ecr P Saravanan",
  "M.Harish", "J.Kamatchi"); for the ECI3 rows the lists' spellings are
  used ("D.Sarathkumar", "S. Thiyagarajan", "Rhevanth Charan",
  "P. K. Sekarbabu"). The 2026 winners are used throughout — NOT the
  2021 winners. The 2026 election was held 23 April 2026, results 4 May
  2026; C. Joseph Vijay (TVK, Perambur) is Chief Minister. Vacancy check
  (29 Nov 2026): the seats vacant after resignations/death are
  Tiruchirappalli (East), Perundurai, Ambasamudram, Viralimalai, Karur
  and Kolathur, and the October 2026 by-elections were in Madurantakam
  and Dharapuram — **none of the 11 Adyar ACs is affected**; all 11 have
  sitting 2026 MLAs.
- **Constituency mapping:** ECI Delimitation Order 2008, Schedule XXVI
  (Tamil Nadu), Table A — Assembly Constituencies and Their Extent. Every
  one of the 63 mappings was read from the Order's extent paragraphs
  (transcribed in `work/towns/raw/delimitation_table_a_excerpts.md`), not
  from taluk guesswork. AC numbers are from the Order. The Order spells
  AC 27 "Shozhinganallur"; "Sholinganallur" is used here (MyNeta /
  standard spelling). Non-same-name mappings the Order settles (see §6
  and the excerpts file): Koilambakkam, Medavakkam, Vengavasal,
  Puzhithivakkam (Ullagaram), Perungudi, Kottivakkam, Palavakkam,
  Neelankarai, Oggiyamduraipakkam, Pallikaranai, Madipakkam,
  Jalladiampet → Sholinganallur (27), NOT Tambaram or Velachery;
  Moovarasampettai → Alandur (28); Padappai, Madambakkam (CT), Mangadu,
  Sikkarayapuram, Sirukalathur, Kundrathur → Sriperumbudur (SC) (29);
  Vandalur, Urapakkam, Guduvancheri, Maraimalainagar, Singaperumalkoil,
  Nedungundram → Chengalpattu (32); Thiruneermalai → Pallavaram (30);
  Chitlapakkam (TP) → Tambaram (31) although "Chittalapakkam" village
  is in Sholinganallur (27); Kattupakkam (CT) → Poonamallee (SC) (5)
  although "Kattupakkam" village is in Sriperumbudur (29); Nandambakkam
  (TP) → Alandur (28) although "Nandambakkam" village is in
  Sriperumbudur (29). Velachery (26) is wards only (Chennai M Corp.
  wards 151–155) — no DCHB town falls in it, so no Adyar row uses it.
- **Coordinates:** Wikipedia town coordinates (45 towns), Nominatim points
  (12), Wikidata coordinate locations P625 (6) — `work/towns/raw/coords_final.json`
  (all 134 DCHB towns have a coordinate; the file is the Cooum towns
  worker's merge, copied here, with exactly one correction — see §5).
  Preference order is Wikipedia > Nominatim > Wikidata, following the
  Vaigai/Cooum precedent.
- **River line:** OSM relation 8336182 ("Adyar River", wikidata Q2825422,
  wikipedia en:Adyar River), fetched whole by the OSM API
  (`work/river/raw/osm_adyar_relation.xml`, 5 ways, 573 nodes) and
  chained by `work/towns/chain_adyar.py` into
  `raw/adyar_centreline.json` (**50.46 km**, from (79.9821856, 12.8437178)
  near Guduvancheri to (80.2774629, 13.0126145) at the Bay of Bengal
  mouth) with a 572-segment soup (`raw/adyar_segment_soup.json`). All 5
  member ways (383852846, 202471872, 23110069, 178105896 — a 2-point
  tunnel way — 178105900) chain by EXACT endpoint matching into a single
  chain; no tolerance joins. Distances are point-to-segment on an
  equirectangular local projection (Ghaggar method). Published length is
  ~42–42.5 km (Wikipedia; NPTEL/IIT Madras course material); the OSM
  line is 50.46 km — the difference is a line-vintage/simplification
  matter for the river worker, not this layer; the alternate is recorded,
  not filled. The river worker's published line (`../adyar_river.geojson`,
  119 points, a vertex-subset simplification of this same chain, 50.4 km)
  was re-measured on 2026-11-29 and gives the identical 63-town set
  (see §8). Upstream check (OSM API map bbox 79.90–79.99E, 12.80–12.88N,
  `raw/adyar_upstream.xml` — Overpass was unreachable from here, 406 /
  timeouts): three UNNAMED waterway=river ways (642880082 +
  1149490087 culvert + 1149490086) chain exactly onto the relation's
  start and extend it ~0.9 km southwest to (79.9751182, 12.835349).
  Following the Cooum precedent (no unnamed stream adopted), they are
  NOT in the centreline — but they are recorded here, and they change no
  town's in/out status (nearest affected town, Singaperumalkoil, is
  8.98 km from the line either way). A separate named river in the bbox,
  Ninjalamadu (way 202471891), flows south away from the Adyar and is
  not part of the line. The Buckingham Canal is a canal, not part of
  this line.

## 2. Inclusion rule and included towns

Town-centre point within 10 km of the Adyar centreline, same test as
Kosi/Gandak/Son/Ghaggar/Cooum. **No flagged basin town is included:**
Chengalpattu (17.91 km, district HQ) and Kancheepuram (30.22 km) are
Palar-basin towns; Sriperumbudur (13.90 km, taluk HQ) is a Cooum-basin
town; Avadi (13.43 km) is Cooum-basin; and the Adyar rises near
Guduvancheri, which is itself in-corridor (3.66 km) — so no
Ghaggar/Cooum-style flagged town qualifies for the Adyar. Rows are
ordered downstream by nearest centreline segment; two rows share the
clean name "Pallavaram" (CB and M + OG (Part) — distinct DCHB towns
sharing one town point, as on the Ganga, which has four such duplicate
clean names) and two share "Madambakkam" (CT and TP — distinct towns at
different coordinates). They are distinguished by population_basis,
notes (with DCHB codes) and coordinates.

| Town | District | Basis | Population 2011 | Constituency | Dist. (km) | Status |
|---|---|---|---|---|---|---|
| Singaperumalkoil | Kancheepuram | Census 2011 (CT) | 13,566 | Chengalpattu | 8.98 | in corridor |
| Maraimalainagar | Kancheepuram | Census 2011 (M) | 81,872 | Chengalpattu | 7.38 | in corridor |
| Madambakkam | Kancheepuram | Census 2011 (CT) | 11,673 | Sriperumbudur (SC) | 2.44 | in corridor |
| Padappai | Kancheepuram | Census 2011 (CT) | 14,063 | Sriperumbudur (SC) | 1.98 | in corridor |
| Guduvancheri | Kancheepuram | Census 2011 (TP) | 44,098 | Chengalpattu | 3.66 | in corridor |
| Urapakkam | Kancheepuram | Census 2011 (CT) | 29,122 | Chengalpattu | 2.93 | in corridor |
| Nedungundram | Kancheepuram | Census 2011 (CT) | 14,390 | Chengalpattu | 5.74 | in corridor |
| Vandalur | Kancheepuram | Census 2011 (CT) | 16,852 | Chengalpattu | 2.41 | in corridor |
| Perungalathur | Kancheepuram | Census 2011 (TP) | 37,342 | Tambaram | 2.59 | in corridor |
| Peerkankaranai | Kancheepuram | Census 2011 (TP + OG) | 29,250 | Tambaram | 2.71 | in corridor |
| Tambaram | Kancheepuram | Census 2011 (M) | 174,787 | Tambaram | 1.33 | in corridor |
| Madambakkam | Kancheepuram | Census 2011 (TP) | 31,681 | Tambaram | 7.82 | in corridor |
| Vengavasal | Kancheepuram | Census 2011 (CT) | 13,671 | Sholinganallur | 9.05 | in corridor |
| Chitlapakkam | Kancheepuram | Census 2011 (TP) | 37,906 | Tambaram | 4.29 | in corridor |
| Thiruneermalai | Kancheepuram | Census 2011 (TP) | 30,702 | Pallavaram | 0.50 | in corridor |
| Sembakkam | Kancheepuram | Census 2011 (TP) | 45,356 | Tambaram | 7.17 | in corridor |
| Kundrathur | Kancheepuram | Census 2011 (TP + OG) | 54,986 | Sriperumbudur (SC) | 2.78 | in corridor |
| Sirukalathur | Kancheepuram | Census 2011 (CT) | 6,117 | Sriperumbudur (SC) | 4.77 | in corridor |
| Sikkarayapuram | Kancheepuram | Census 2011 (CT) | 10,187 | Sriperumbudur (SC) | 4.34 | in corridor |
| Nazarathpettai | Thiruvallur | Census 2011 (CT) | 8,660 | Poonamallee (SC) | 7.67 | in corridor |
| Thirumazhisai | Thiruvallur | Census 2011 (TP) | 19,733 | Poonamallee (SC) | 9.80 | in corridor |
| Anakaputhur | Kancheepuram | Census 2011 (M) | 48,050 | Pallavaram | 0.52 | in corridor |
| Pammal | Kancheepuram | Census 2011 (M) | 75,870 | Pallavaram | 1.63 | in corridor |
| Kovur | Kancheepuram | Census 2011 (CT) | 10,961 | Alandur | 2.49 | in corridor |
| Poonamallee | Thiruvallur | Census 2011 (M + OG) | 60,607 | Poonamallee (SC) | 7.24 | in corridor |
| Polichalur | Kancheepuram | Census 2011 (CT) | 21,906 | Pallavaram | 0.87 | in corridor |
| Mangadu | Kancheepuram | Census 2011 (TP) | 38,188 | Sriperumbudur (SC) | 5.78 | in corridor |
| Paraniputhur | Kancheepuram | Census 2011 (CT) | 15,225 | Alandur | 3.03 | in corridor |
| Kattupakkam | Thiruvallur | Census 2011 (CT) | 23,910 | Poonamallee (SC) | 5.21 | in corridor |
| Senneerkuppam | Thiruvallur | Census 2011 (CT) | 16,237 | Poonamallee (SC) | 7.19 | in corridor |
| Gerugambakkam | Kancheepuram | Census 2011 (CT) | 11,551 | Alandur | 1.82 | in corridor |
| Ayyappanthangal | Kancheepuram | Census 2011 (CT) | 23,808 | Alandur | 4.57 | in corridor |
| Tiruverkadu | Thiruvallur | Census 2011 (M + OG) | 64,698 | Avadi | 8.63 | in corridor |
| Pallavaram | Kancheepuram | Census 2011 (CB) | 43,795 | Pallavaram | 2.98 | in corridor |
| Pallavaram | Kancheepuram | Census 2011 (M + OG) (Part) | 215,417 | Pallavaram | 2.98 | in corridor |
| Koilambakkam | Kancheepuram | Census 2011 (CT) | 27,374 | Sholinganallur | 4.28 | in corridor |
| Tirusulam | Kancheepuram | Census 2011 (CT) | 14,086 | Pallavaram | 2.01 | in corridor |
| Mugalivakkam | Kancheepuram | Census 2011 (CT) | 25,117 | Alandur | 1.74 | in corridor |
| Meenambakkam | Kancheepuram | Census 2011 (TP + OG) (Part) | 7,070 | Pallavaram | 1.55 | in corridor |
| Moovarasampettai | Kancheepuram | Census 2011 (CT) | 9,672 | Alandur | 3.66 | in corridor |
| Puzhithivakkam | Kancheepuram | Census 2011 (Ullagaram) (M) | 53,322 | Sholinganallur | 4.18 | in corridor |
| Madippakkam | Kancheepuram | Census 2011 (CT) | 35,752 | Sholinganallur | 4.75 | in corridor |
| Pallikaranai | Kancheepuram | Census 2011 (TP) | 43,493 | Sholinganallur | 8.41 | in corridor |
| Medavakkam | Kancheepuram | Census 2011 (CT) | 29,710 | Sholinganallur | 9.55 | in corridor |
| Jalladiampet | Kancheepuram | Census 2011 (CT) | 19,100 | Sholinganallur | 9.65 | in corridor |
| Alandur | Kancheepuram | Census 2011 (M) | 164,430 | Alandur | 2.38 | in corridor |
| Karambakkam | Thiruvallur | Census 2011 (CT) | 21,376 | Maduravoyal | 3.61 | in corridor |
| Porur | Thiruvallur | Census 2011 (TP) | 46,690 | Maduravoyal | 4.44 | in corridor |
| Manapakkam | Kancheepuram | Census 2011 (CT) | 13,344 | Alandur | 0.34 | in corridor |
| Nandambakkam | Kancheepuram | Census 2011 (TP) | 11,239 | Alandur | 0.57 | in corridor |
| Ramapuram | Thiruvallur | Census 2011 (CT) | 52,295 | Maduravoyal | 1.21 | in corridor |
| Valasaravakkam | Thiruvallur | Census 2011 (M) | 47,378 | Maduravoyal | 2.89 | in corridor |
| Vanagaram | Thiruvallur | Census 2011 (CT) | 19,208 | Maduravoyal | 4.50 | in corridor |
| Maduravoyal | Thiruvallur | Census 2011 (M) | 86,195 | Maduravoyal | 5.53 | in corridor |
| Nerkunram | Thiruvallur | Census 2011 (CT) | 59,790 | Maduravoyal | 4.84 | in corridor |
| Nolambur | Thiruvallur | Census 2011 (CT) | 21,973 | Maduravoyal | 6.02 | in corridor |
| Puthagaram | Thiruvallur | Census 2011 (CT) | 10,263 | Madhavaram | 9.95 | in corridor |
| Oggiyamduraipakkam | Kancheepuram | Census 2011 (CT) | 76,600 | Sholinganallur | 8.24 | in corridor |
| Chennai | Chennai | Census 2011 (M Corp.) | 4,646,732 | Harbour | 7.13 | in corridor |
| Perungudi | Kancheepuram | Census 2011 (TP) | 43,111 | Sholinganallur | 5.54 | in corridor |
| Palavakkam | Kancheepuram | Census 2011 (CT) | 26,766 | Sholinganallur | 6.73 | in corridor |
| Kottivakkam | Kancheepuram | Census 2011 (CT) | 20,217 | Sholinganallur | 4.89 | in corridor |
| Neelankarai | Kancheepuram | Census 2011 (CT) | 28,458 | Sholinganallur | 7.17 | in corridor |

## 3. Featured towns

- **Chennai** (4,646,732) — the megacity at the mouth; the river's whole
  urban story ends here. Row uses Harbour AC (see §4).
- **Tambaram** (174,787) — PRS 2022 stretch start town (Tambaram to
  Nandanam, Priority I); largest Adyar-basin town after Pallavaram.
- **Pallavaram (M + OG) (Part)** (215,417) — largest corridor town after
  Chennai.
- **Alandur** (164,430) — third-largest corridor town; 2.38 km from the
  centreline.
- **Maraimalainagar** (81,872) — largest town of the southern (origin)
  reach.
- **Guduvancheri** (44,098) — origin town; the Adyar rises near here.
- **Pammal** (75,870) — south-bank municipality on the river itself,
  1.63 km from the centreline.

## 4. The Chennai row — there is no single "Chennai" MLA

Chennai city spans **16** Assembly constituencies (Delimitation Order
2008, Schedule XXVI, Table A, nos. 11–26): Dr. Radhakrishnan Nagar (11),
Perambur (12), Kolathur (13), Villivakkam (14), Thiru-Vi-Ka-Nagar (SC)
(15), Egmore (SC) (16), Royapuram (17), Harbour (18),
Chepauk-Thiruvallikeni (19), Thousand Lights (20), Anna Nagar (21),
Virugampakkam (22), Saidapet (23), Thiyagarayanagar (24), Mylapore (25),
Velachery (26). The town row uses **Harbour** — the constituency
containing the published town coordinate (13.0825, 80.275, Fort/George
Town area, north of the Cooum; the Order gives Harbour as Chennai (M
Corp.) wards 23–30, 43, 44, 48, 49 and 80). Its MLA is **P. K. Sekarbabu
(DMK, 2026)**. Same row as the Cooum build (same town, same coordinate,
same AC). Note the Adyar distance is 7.13 km, not 0.51 km as for the
Cooum: the city-centre point sits north of the Adyar mouth (the Adyar
reaches the sea at 13.01N, ~7 km south of Fort); the river mouth itself
is in Chennai. Alternates (all 2026, MyNeta unless noted): Perambur —
C. Joseph Vijay (TVK, also Chief Minister); Kolathur — V. S. Babu (TVK);
Villivakkam — Aadhav Arjuna (TVK); Thiru-Vi-Ka-Nagar (SC) — M. R. Pallavi
(TVK); Egmore (SC) — Rajmohan (TVK); Royapuram — K. V. Vijay Damu (TVK);
Chepauk-Thiruvallikeni — Udhayanidhi Stalin (DMK); Thousand Lights —
Prabhakar J. C. D (TVK); Anna Nagar — V. K. Ramkumar (TVK); Virugampakkam
— Sabarinathan.R (TVK); Saidapet — Arul Prakasam. M (TVK);
Thiyagarayanagar — Anand N (TVK); Mylapore — Venkataramanan. P (TVK);
Velachery — Kumar. R (TVK); Dr. Radhakrishnan Nagar — N. Marie Wilson
(TVK). Note: Kolathur's MLA V. S. Babu died in November 2026, so that seat
is vacant — it is not an Adyar row, so no row is affected.

## 5. Coordinate traps caught and fixed

The coordinate file is the Cooum towns worker's hand-checked merge
(45 Wikipedia / 12 Nominatim / 6 Wikidata for the 63 rowed towns); the
Cooum traps that also govern Adyar rows were carried over (Nandambakkam
rejection, Nazarathpettai Wikidata point, Ramapuram Chennai point,
Manali/Nolambur Wikipedia points — see Cooum §5). One new fix, made in
this build:

- **Madambakkam (CT)**: the Cooum merge shared one point for both
  Madambakkams — the Tambaram one (Wikipedia 12.903848, 80.15861). The
  (CT) is the Sriperumbudur-taluk village: Wikidata Q110635752
  "Madambakkam (Kanchipuram)", village in Kanchipuram district, P625
  (12.84722222, 80.03611111). Corroborated three ways: the DCHB
  code-neighbourhood (629356, beside Padappai 629355 and Polichalur
  629371, all Sriperumbudur-taluk CTs); the Guduvancheri–Madambakkam
  Road (OSM way 32067475, ref O1521) running through Neelamangalam /
  Kundrathur at (12.85, 80.046–80.053); and the Delimitation Order
  listing "Madambakkam" village under 29 Sriperumbudur (SC). The fix
  moves it from 7.82 km to 2.44 km from the centreline; it stays
  in-corridor either way. The (TP) keeps the Tambaram point (12.903848,
  80.15861) — the two towns are different places and now have different
  coordinates.
- **Pallavaram (CB) and Pallavaram (M + OG) (Part)** share the Pallavaram
  town point (Wikipedia 12.9675, 80.1491) — correct: the Cantonment Board
  area sits inside the Pallavaram town area; both are 2.98 km out. They
  are distinct DCHB towns (codes 803350 / 803356) with distinct
  populations.
- **Vengavasal, Koilambakkam, Ayyappanthangal, Oggiyamduraipakkam,
  Nazarathpettai**: Wikidata P625 points (no Wikipedia coordinates for
  the right places); each checked against its taluk/AC geography —
  Vengavasal (12.8992, 80.1689) by Medavakkam, Koilambakkam (12.9583,
  80.1667) by Pallavaram, Ayyappanthangal (13.0375, 80.1353) by Porur,
  Oggiyamduraipakkam (12.9417, 80.24) on the coast by Sholinganallur,
  Nazarathpettai (13.0422, 80.0787) by Poonamallee.
- **Nedungundram, Sirukalathur, Paraniputhur, Senneerkuppam, Tiruverkadu,
  Porur, Puthagaram, Moovarasampettai, Puzhithivakkam, Madippakkam,
  Nandambakkam, Singaperumalkoil**: Nominatim points, each checked
  against the town's taluk and the DCHB code-neighbourhood; none is a
  wrong-place hit of the kind the Cooum build caught (all sit in the
  expected Tambaram / Sriperumbudur / Chengalpattu taluk areas).

## 6. MLAs — 2026 winners, by constituency

| Constituency (AC no.) | MLA (2026) | Party | Rows | Source |
|---|---|---|---|---|
| Poonamallee (SC) (5) | Prakasam.R | Tamilaga Vettri Kazhagam | 5 | MyNeta TN 2026 |
| Avadi (6) | R.Ramesh Kumar | Tamilaga Vettri Kazhagam | 1 | MyNeta TN 2026 |
| Maduravoyal (7) | Rhevanth Charan | Tamilaga Vettri Kazhagam | 8 | ECI-based lists (MyNeta omits) |
| Madhavaram (9) | M.L.Vijayprabhu | Tamilaga Vettri Kazhagam | 1 | MyNeta TN 2026 |
| Harbour (18) | P. K. Sekarbabu | DMK | 1 | ECI-based lists (MyNeta omits) |
| Sholinganallur (27) | Ecr P Saravanan | Tamilaga Vettri Kazhagam | 12 | MyNeta TN 2026 |
| Alandur (28) | M.Harish | Tamilaga Vettri Kazhagam | 9 | MyNeta TN 2026 |
| Sriperumbudur (SC) (29) | Thennarasu.K | Tamilaga Vettri Kazhagam | 6 | MyNeta TN 2026 |
| Pallavaram (30) | J.Kamatchi | Tamilaga Vettri Kazhagam | 8 | MyNeta TN 2026 |
| Tambaram (31) | D.Sarathkumar | Tamilaga Vettri Kazhagam | 6 | ECI-based lists (MyNeta omits) |
| Chengalpattu (32) | S. Thiyagarajan | Tamilaga Vettri Kazhagam | 6 | ECI-based lists (MyNeta omits) |

62 of 63 rows are TVK, 1 (Chennai/Harbour) is DMK. The 2021 winners were
NOT used anywhere: e.g. Tambaram was DMK (S. R. Raja) in 2021 and is TVK
(D.Sarathkumar) in 2026; Chengalpattu was DMK (M. Varalakshmi) in 2021
and is TVK (S. Thiyagarajan) in 2026; Maduravoyal was DMK in 2021 and is
TVK in 2026. The ECI List of Successful Candidates confirms every winner
above (including the four MyNeta omits). Note the Order/Delimitation
spelling "Shozhinganallur" (27) vs the MyNeta/ECI-list spelling
"Sholinganallur" used here; the ECI list spells the winner "Ecr P
Saravanan", as used here.

## 7. Not rowed

Near-misses (10–12 km, town point just outside the test — none flagged,
none presented as river towns):
Ambattur (M) 10.50, Ayappakkam (CT) 10.79, Injambakkam (CT) 10.93,
Kannapalayam (CT) 11.35. Closest of all is Ambattur (466,205) — the
largest town anywhere near the corridor, just 500 m outside the line; it
is a Cooum-side town (rowed as a Cooum town at 5.35 km from the Cooum
line) and is NOT an Adyar town. Sholinganallur (TP + OG) itself, the
town the AC is named after, is 12.55 km out — the AC's name town is not
in the Adyar corridor.

Major towns excluded, with reason:
- **Chengalpattu** (62,579, 17.91 km) — district HQ (Chengalpattu
  district), but a Palar-basin town, ~18 km away; not an Adyar town.
- **Kancheepuram** (164,384, 30.22 km) — district HQ, but a Palar-basin
  town, ~30 km away; not an Adyar town.
- **Sriperumbudur** (24,864, 13.90 km) — taluk HQ, but a Cooum-basin
  town (the upper Cooum rises in Sriperumbudur taluk); not an Adyar
  town. It is the Cooum build's flagged basin town and is not repeated
  here.
- **Avadi** (345,996, 13.43 km) — Cooum-basin town (PRS 2022 Cooum
  stretch start), not an Adyar town.
- **Madavaram** (119,105, 13.74 km), **Soorapattu** (12.60 km),
  **Kadhirvedu** (13.72 km), **Mevalurkuppam** (12.92 km) — all north /
  Cooum-side, outside the corridor.
- **Kotturpuram** — named in the brief as a major Adyar town, but it is
  NOT a Census 2011 town: it is a neighbourhood inside Chennai (M
  Corp.), covered by the Chennai row. The PRS 2025 maximum BOD station
  (Kotturpuram Bridge, 62 mg/l) sits there; no separate town row exists
  for it, and none was invented.
- **North Thiruvallur towns** (Gummidipoondi, Ponneri, Minjur, Athipattu,
  Arani, Uthukkottai, Tiruttani, Pallipattu, Pothatturpettai, Nallur,
  Peddikuppam, Alamathi, Padianallur, Naravarikuppam, Theerthagiriyampattu,
  Kattivakkam, Edayanchavadi, Madaharpakkam, Kodivalasa, Vanganur,
  Ammavarikuppam, Srikalikapuram, Tiruvottiyur, Manali, Chinnasekkadu,
  Mathur) — all 12–80 km out, not rowed.
- **Kancheepuram-district south towns** (Thiruporur, Mamallapuram,
  Tirukalukundram, Madurantakam, Karunguzhi, Acharapakkam, Edakalinadu,
  Pudupattinam, Kovalam, Muthukadu, Uthiramerur, Sevilimedu, Walajabad,
  Nattapettai, Thenambakkam, Orikkai, Ayyampettai, Sirukaveripakkam,
  Konerikuppam, Alapakkam, Vallam, Chengalpattu, Thiruporur) — all
  13–57 km out, not rowed. (Chengalpattu and Vallam/Alapakkam are in
  AC 32 but outside the corridor.)
- **Cooum-basin south-bank towns already rowed as Cooum towns**
  (Alandur, Anakaputhur, Ayyappanthangal, Gerugambakkam, Karambakkam,
  Kattupakkam, Kovur, Kundrathur, Maduravoyal, Manapakkam, Mangadu,
  Meenambakkam, Mugalivakkam, Nandambakkam, Nazarathpettai, Nerkunram,
  Nolambur, Pammal, Paraniputhur, Polichalur, Poonamallee, Porur,
  Puthagaram, Ramapuram, Senneerkuppam, Sikkarayapuram, Sirukalathur,
  Thirumazhisai, Tirusulam, Tiruverkadu, Valasaravakkam, Vanagaram —
  plus Chennai itself) are rowed here too — **33 towns in both datasets**
  — not as Cooum towns, but because their town points fall within 10 km
  of the Adyar line as well, per the corridor rule. The two rivers'
  corridors overlap across Chennai, so a third of the Adyar set is shared
  with the Cooum set; each row is measured against its own river's line.

## 8. Biggest gaps / things to re-check

- **Puthagaram (9.95 km) and Thirumazhisai (9.80 km)** sit just inside
  the 10 km line within coordinate error. If the river worker's final
  centreline moves, either could flip; the rows carry the marginality
  note. Their mirrors outside are Ambattur (10.50 km) and Ayappakkam
  (10.79 km).
- **Chennai (7.13 km)** is in only because the city-centre point is
  used, per the rule; the Adyar mouth is ~7 km south of that point. If
  a future build uses a mouth-area point for Chennai, the distance
  changes but the row stays.
- **River line — cross-checked against the river worker's final line:**
  the towns layer was built against the full 573-point chain
  (`raw/adyar_centreline.json`, 50.46 km). The river worker's published
  line (`../adyar_river.geojson`, 119 points, a vertex-subset
  simplification of the same chain, 50.4 km LAEA) was re-measured on
  2026-11-29: **identical 63-town set, no flips, distances unchanged to
  2 dp** (max delta 0.05 km, a rounding artefact). Published length
  remains 42–42.5 km; the OSM line is ~8 km longer, with no clip applied.
  If a future line revision moves the line, the marginal towns above are
  the only ones that could flip, and the unnamed upstream extension
  (§1) changes no status.
- **Madambakkam (CT) coordinate** is a Wikidata P625 point (Q110635752),
  corroborated three ways (§5) but not by a Wikipedia article or a
  Nominatim place hit (OSM has no place node for it in the bbox —
  only the roads named after it). It is 2.44 km in, so even a ~1 km
  coordinate error cannot flip it out.
- **Vallam (CT) coordinate** is probable, not confirmed (Cooum §5); it
  is ~18 km out either way — the identification does not affect any row.
- **Chennai UA**: the row uses the Municipal Corporation town-proper
  population (4,646,732), not the 8,696,010 urban agglomeration — same
  town-proper rule as Kosi/Gandak/Vaigai/Cooum.
- **By-elections**: none of the 11 Adyar ACs is vacant as of 29 Nov 2026
  (§1), but Kolathur's vacancy (Nov 2026) shows seats can change fast —
  re-verify MLAs if this file is reused after any by-election.
- **Kotturpuram has no Census row** (§7) — any town-level display for
  the Kotturpuram Bridge WQ station must use the Chennai row, not an
  invented town.
