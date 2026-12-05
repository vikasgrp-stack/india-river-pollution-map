# Damodar river — towns notes

## ⚠️ Coordinator's note — West Bengal MLAs are 2026, not 2021

**The task text said West Bengal Assembly 2021. The build uses West Bengal
Assembly 2026 instead, and this must be confirmed by the coordinator.**

Evidence (found 27 Nov 2026): the 2026 West Bengal Legislative Assembly
election has taken place. Khokan Das's Wikipedia bio says "In office 2 May
2021 – 7 May 2026; Succeeded by Moumita Biswas Mishra"; the Wikipedia
"Bardhaman Dakshin Assembly constituency" article shows a 2026 result (BJP
Moumita Biswas Mishra 107,754, 52.61%; AITC Khokan Das 77,284, 37.73%).
MyNeta (ADR) serves a **West Bengal 2026 winners list** (263 rows fetched
27 Nov 2026, `work/myneta_westbengal2026_rows.json`). The 2021 winners no
longer hold office, and `data_vintage` is "MLA as of Nov 2026", so
`mla_election_year` is **2026 for all 51 West Bengal towns**. The 2021
winners list was still fetched (`work/myneta_westbengal2021_rows.json`,
285 rows) for comparison — 9 of the 13 Damodar WB seats flipped party in
2026 (Asansol Uttar, Barabani, Durgapur Purba, Galsi, Jamalpur, Jamuria,
Memari, Raniganj to BJP; Bardhaman Dakshin to BJP). **Do not revert to
2021 without a coordinator decision.**

## Centreline and inclusion rule

- Centreline: OSM relation **12559153 ("Damodar")**, fetched 27 Nov 2026
  from `https://api.openstreetmap.org/api/0.6/relation/12559153/full`
  (`raw/osm_damodar_relation.xml`: 1,964 nodes, 17 ways, all with empty
  role — no `main_stream` tagging; all 17 chained). Built by
  `work/build_centreline_damodar.py` → `work/damodar_centreline.json`:
  **1,963 points, 560.9 km**, start (upstream) 23.65230, 84.69985 (near
  Chandwa, Latehar), end (mouth) 22.35538, 88.09429. Published Damodar
  length is ~592 km — **~31 km shortfall**: the uppermost reach and/or the
  mouth distributary may be missing from the relation. Distances are
  Haversine to the nearest centreline vertex (Chambal method), recomputed
  from the centreline on every build run.
- Tier 1: every Census 2011 town (municipal town, census town) whose
  centroid is **within 10 km** of the centreline. **124 towns.**
- Tier 2: district headquarters just outside the buffer, kept as the
  administrative centre for the basin stretch (Chambal precedent):
  **Dhanbad (11.06 km) and Latehar (21.04 km). 2 towns.**
- Total: **126 towns. Census 2011 population sum 5,092,472**
  (Tier 1: 3,903,019; Tier 2: 1,189,453).
- Featured (6): Dhanbad, Bokaro Steel City, Asansol, Durgapur, Raniganj,
  Bardhaman. **Purulia is NOT featured and NOT a row** — Purulia town is
  50.72 km from the centreline; it is not a Damodar town and not a
  Damodar-basin district HQ. The task's suggested featured list said
  "adjust only if the data says otherwise" — the data says otherwise.
  Bardhaman (district HQ, 4.83 km, major city) takes its place.
- Population = Census 2011 **town proper, never the urban agglomeration**.
  Literacy = **effective rate (age 7+)**, computed as literates /
  (population − age 0–6). Area and density come from the DCHB where given.
  Blank where unverified, never guessed.
- Livelihoods: qualitative only (Chambal convention) — a JSON object with
  basis "Qualitative only — no worker-category split compiled for Damodar
  towns; see people_NOTES.md." plus a plain-language one-liner per town.
  No worker-category splits were compiled or invented.
- Coordinates: Nominatim geocode first; Wikipedia article infobox / map
  mark / Wikidata where Nominatim has no usable hit. Every coordinate's
  source is recorded per row (`coord_source`). Geocode results are saved
  in `work/` for reproducibility.

### Tier 1 — 124 towns (distance in km, nearest first)

Jharkhand (73) — Latehar: Chandwa 0.03, Alaudia 2.58. Ranchi: Khalari
3.42. Ramgarh: Rajrappa 0.10, Sirka 1.08, Hesla 1.07, Chitarpur 1.41,
Patratu 1.83, Barkakana 2.05, Sewai 2.18, Lapanga 2.85, Saunda 2.93,
Sanri Alias Tilaiya 3.41, Ramgarh Cantonment 2.69, Marar 4.08, Balkundra
4.83, Seota 3.86, Jainagar 2.68, Bongabar 6.01, Kuju 8.19, Orla 8.87.
Bokaro: Jaridih Bazar 0.14, Tenu 0.61, Amlabad 0.98, Phusro 1.08, Bermo
1.61, Kathhara 1.69, Dugda 2.33, Termi 2.35, Chandrapura 2.78, Saram
3.14, Lalpania 3.47, Bhojudih 1.29, Bokaro 5.30, Bokaro Steel City 6.40,
Chas 8.43, Gomia 7.88, Hasir 5.74, Kurpania 4.31, Bursera 4.14, Narra
4.45, Sijhua 4.96, Tanr Balidih 7.62, Telo 9.40, Bandh Dih 9.58, Jena
8.05. Dhanbad: Panchet 1.33, Bardubhi 1.41, Dumarkunda 3.13, Sansikhara
2.84, Aralgoria 4.48, Sialgudri 5.41, Pondarkanali 6.21, Chirkunda 6.46,
Mera 7.59, Siuliban 7.67, Egarkunr 8.03, Panchmahali 5.70, Marma 7.94,
Maithon 9.22, Mahuda 3.63, Malkera 6.93, Phulwartanr
6.93, Barora 8.66, Harina 9.54, Bhim Kanari 9.52, Dumra 7.36, Kharkhari
8.18, Madhuban 6.70, Matigara 5.64, Nandkharki 6.49, Sahnidih 7.50,
Alagdiha 8.30.

West Bengal (51) — Barddhaman: Ballavpur 0.96, Baska 0.67, Sahebganj
1.00, Andal 1.27, Andal(Gram) 1.27, Egara 2.13, Raghunathchak 2.16,
Amkula 2.28, Chelad 2.41, Dignala 2.63, Murgathaul 2.82, Baktarnagar
2.96, Raniganj 3.06, Belebathan 3.15, Palashban 3.40, Gangpur 3.61,
Ratibati 3.85, Goda (P) 3.89, Kajora 4.13, Harishpur 4.60, Chapui
4.71, Nari (P) 4.78, Bardhaman 4.83, Jemari (J.K. Nagar Township)
5.08, Amlajora 5.10, Prayagpur 5.14, Kulti 5.29, Sehara 5.75, Bongabar
6.01, Debipur 6.07, Banshra 6.23, Bamunara 6.32, Asansol 6.82, Kanksa
6.93, Bahir Sarbamangala (P) 6.96, Dakshin Khanda 6.96, Durgapur 7.24,
Kunustara 7.71, Mahira 7.71, Budbud 7.95, Gopalpur 8.25, Sukdal 8.61,
Arra 8.77, Raipur 8.89, Mirzapur 8.91, Ichhapur 8.92, Parasia 9.12,
Topsi 9.12, Khandra 9.37, Memari 9.68, Siduli 9.78, Majiara 9.87.

### Tier 2 — 2 towns

- Dhanbad (M Corp.), 11.06 km — district HQ for the lower Damodar.
  Dhanbad M Corp extends south to Jharia (5.38 km), so the city is kept
  as Tier 2. Population 1,162,472.
- Latehar (NP), 21.04 km — district HQ for the upper Damodar (source
  district). Population 26,981.

## Excluded (with reasons — not silently dropped)

### Near-misses, 10–25 km (51 — including the two Tier-2 towns above)

Baliapur 10.15, Nirsa 10.34, Mahlidih 10.46, Ara 10.54, Jhinghipahari
10.68, Ukhra 10.81, Topa 11.11, Panrra 11.23, Bahula 11.27, Muraidih
11.33, Sarpi 11.33, Bhamal 11.43, Bandhgora 11.77, Nagri Kalan 12.13,
Bhanowara 12.19, Kenda 12.23, Chhora 12.33, Pangachhiya 12.64, Baua
Kalan 12.82, Sankarpur 12.88, Gopinathpur 13.21, Haripur 13.70, Nabgram
14.06, Domohani 14.19, Nabaghanapur 14.19, Konardihi 14.29, Chinchuria
14.56, Bhandra 14.92, Gunghasa 15.06, Barughutu 15.18, Gomoh 15.82,
Kedla 16.52, Mandu 16.62, Rajbhita Alias Rajganj 16.93, Sirsha 17.09,
Nimsa 17.59, Jangalpur 17.67, Topchanchi 17.74, Hindusthan Cables Town
17.85, Dalurband 18.01, Bilpahari 18.16, Mahal 18.94, Mandarbani 19.26,
Chittaranjan 19.43, Baidyanathpur 19.56, Ramnagar 19.81, Gobindpur
20.47, Panuria 20.92, Taping 21.23. (Dhanbad 11.06 and Latehar 21.04
are Tier 2, above.)

Closest near-misses: Galsi 10.02 km and Gola 10.07 km (Gola is a
village, the Gola CD block HQ in Ramgarh district — not a DCHB town;
its distance comes from the Gola, Ramgarh article infobox 23.536944,
85.716944). Baua Kalan is out on every published point: Wikipedia map
mark 12.82 km, Wikipedia infobox 11.18 km, mapsofindia 10.17 km.
Hindusthan Cables Town (DCHB "Town", code 318540, pop 22,599) is
17.85 km on the Wikipedia map mark — the round-3 Nominatim hit was a
dam point (16.55 km, "Hindustan Cables Township Dam, Chittaranjan"),
not the town; either way it is outside 10 km.

### Far outside, >25 km (14)

Guskara 26.96, Dhatrigram 34.26, Uttar Goara 35.25, Piarinagar 36.32,
Kalna 36.85, Nasaratpur 38.30, Sashpur (P) 38.66, Hatsimla 38.85,
Jaluidanga 40.60, Srirampur 42.65, Dainhat 51.90, Panuhat 53.79, Katwa
54.73, Barwadih 62.24.

### No verified coordinate (5)

Alipur, Banagram, Hariharpur, Karmatanr, Suranga. Each has only a
wrong-place Nominatim hit (Alipur — Greater Kolkata; Banagram — South
24 Parganas; Hariharpur — Domchanch, Kodarma; Karmatanr — Borio,
Sahibganj; Suranga — Suranga Pahar, Palamu) and no article/Wikidata
point for the Damodar town. No coordinate was invented for them.

### Not Census 2011 towns (no row, by design)

- **Jharia, Katras, Sindri, Loyabad** — merged into Dhanbad Municipal
  Corporation in 2006; they do not appear as separate towns in the
  Dhanbad DCHB Urban PCA (46 towns) and have no separate 2011 town
  figure. They are covered by the Dhanbad M Corp row (pop 1,162,472).
  The figures in circulation for them (Jharia 81,979; Katras 51,182;
  Loyabad 32,695; Sindri 76,827) are **2001, not 2011** (Wikipedia
  infobox `population_as_of = 2001`; Wikipedia prose mislabels Katras
  51,182 as 2011). mapsofindia's "Jharia Census 2011 Pop 52,886, code
  801775" is wrong — code 801775 is Dhanbad (M Corp.). "Katras" in the
  Dhanbad DCHB text appears only as a police-station / sub-district name
  ("Baghmara-Cum-Katras"), never as a town row — checked 27 Nov 2026.
- **Burnpur** — part of Asansol MC; no separate 2011 town figure
  (Wikipedia gives only ward-basis 2011 data for pre-2015 Asansol MC).
  Covered by the Asansol M Corp row (pop 563,917).
- **Barakar, Neamatpur, Sitarampur, Dishergarh** — neighbourhoods inside
  the old Kulti municipality (Asansol Municipal Corporation wards;
  Barakar is AMC wards 66–69, Vidhan Sabha Kulti), not Census 2011
  towns. They do not appear in the Barddhaman DCHB at all. Covered by
  the Kulti (M) row (pop 313,809).
- **Saktigarh** — a railway locality / station area, not a Census 2011
  town (zero hits in the Barddhaman DCHB). No population figure exists.
- **Jamalpur** — the Jamalpur CD block HQ; no separate Census 2011 town
  row in the Barddhaman DCHB (only block-level totals). No verified town
  figure.
- **Panagar** — a village in Kanksa block (DCHB Village Directory, code
  318854, pop 5,510, area 606.22 ha = 6.06 km², literates 3,836,
  effective literacy 78.93%), not a census town. The sweep is DCHB
  Urban PCA towns (Chambal precedent); villages were not swept. Noted
  here so the coordinator can decide whether to add villages.
- **Kendra Khottamdi (Part), Chak Bankola (Part), Parashkol (Part)** —
  DCHB census towns (pop 3,875 / 1,965 / 845) with no verified
  coordinate: Nominatim returns nothing for any of them (checked
  27 Nov 2026, saved in `work/geocode_part_cts.json`), and no
  article/Wikidata point was found. Their neighbours (Kenda 12.23 km,
  Bankola area 12.19 km) suggest they sit outside the 10 km buffer, but
  that is not proven — they are excluded for lack of a coordinate, not
  on a measured distance.
- **Baghmara** — the Baghmara CD block HQ is a **village, not a Census
  2011 town** (Wikipedia "Baghmara, Dhanbad": village, pop 1,587; DCHB
  Village Directory code 361419, pop 1,587, M 852, F 735). The Baghmara
  CD block article lists the block's 18 census towns (Matigara,
  Bhimkanari, Nadkharki, Madhuban, Barora, Dumra, Harina, Muraidih,
  Rajganj, Mahlidih, Kharkhari, Sahnidih, Malkera, Nagri Kalan, Baua
  Kalan, Phulwartanr, Jhinghipahari, Mahuda) — Baghmara itself is not
  among them. The Nominatim point (23.789329, 86.2041444, 7.31 km) is
  the village/block-HQ locality. It is not a "large village" either
  (1,587 people). The Baghmara Assembly constituency is named after
  it, and its towns (Mahuda, Malkera, etc.) are in the CSV with
  Baghmara AC — but there is no Baghmara town row.
- **Hirapur** — no Nominatim result; likely part of Asansol MC in 2011.
  Not a row.
- **Kalipahari** — a railway locality / station area (Kalipahari-Damodar
  freight bypass, Kalipahari station at km 101 on the Bardhaman–Asansol
  section), not a DCHB town and not in the Raniganj-block village list.
  No population figure exists.
- **Purulia** — 50.72 km from the centreline; not a Damodar town and not
  a Damodar-basin district HQ. Excluded (see the featured note above).

## Per-town source trace

Populations are DCHB Part B Urban PCA rows (population pages +
literates pages), parsed by `work/parse_dchb.py` into
`work/dchb_towns.json` (187 towns: Dhanbad 46, Bokaro 26, Ramgarh 23,
Barddhaman 92) and `work/dchb_latehar.json` (4 towns), except where
noted. Effective literacy = literates / (population − age 0–6);
sex ratio = females / males × 1000. The full per-row trace (population
basis, coord source, constituency, MLA source) is in `people.csv`;
the table below lists the towns whose source differs from the plain
DCHB + Nominatim path.

| Town | Population source | Coordinate source | AC / MLA source |
|---|---|---|---|
| Chandwa (CT) 12,046 | Latehar DCHB Part B (code 367615) | Nominatim (Chandwa, Latehar) | Latehar (SC) / MyNeta JH 2024 |
| Alaudia (CT) 4,943 | Latehar DCHB Part B (code 367614) | Nominatim (Alaudia, Latehar) | Latehar (SC) / MyNeta JH 2024 |
| Latehar (NP) 26,981 | Latehar DCHB Part B (code 801787) | Nominatim (Latehar) | Latehar (SC) / MyNeta JH 2024 |
| Khalari (CT) 20,010 | Wikipedia "Khalari" demographics (Census 2011); Ranchi DCHB not parsed; area not found | Wikipedia article coordinates | Kanke (SC) / MyNeta JH 2024 |
| Phusro (NP) 89,178 | Bokaro DCHB Part B, Urban PCA pp. 30–31 (code 801777), hand-verified — the parser missed it (type label wraps) | Nominatim (Phusro, Bermo, Bokaro) | Bermo / Wikipedia + ECI 2024 (Tier 2) |
| Rajrappa (village) — blank | No Census 2011 figure found | Wikipedia map mark | Ramgarh / MyNeta JH 2024 |
| Dhanbad (M Corp.) 1,162,472 | Dhanbad DCHB Part B | Nominatim (Dhanbad) | Dhanbad / MyNeta JH 2024 |
| Bardhaman (M) 314,265 | Barddhaman DCHB Part B (code 801678) | Nominatim town point 23.2495714, 87.8681751 (generic district point discarded) | Bardhaman Dakshin / Wikipedia + ECI 2026 (Tier 2) |
| Chas (NP) 141,640 | Bokaro DCHB Part B (code 801778) | Wikipedia map mark (6 articles agree) — Nominatim point is southern Chas | Bokaro / MyNeta JH 2024 |
| Memari (M) 41,451 | Barddhaman DCHB Part B | Nominatim (9.68 km) — infobox point is 12.83 km | Memari / MyNeta WB 2026 |
| Maithon (CT) 18,830 | Dhanbad DCHB Part B | Wikipedia map mark (9.22 km) — infobox point is 10.34 km | Nirsa / MyNeta JH 2024 |
| Sehara (CT) 7,858 | Barddhaman DCHB Part B | Wikidata Q60817648 — nearest published Sehara point, NOT the CT itself (see Gaps) | Raina (SC) / MyNeta WB 2026 |
| All other 117 towns | DCHB Part B Urban PCA row for that town (see `work/dchb_towns.json`) | Nominatim, Wikipedia infobox, Wikipedia map mark or Wikidata — per-row `coord_source` in `people.csv` | Per-row `constituency` / `mla_source` in `people.csv` |

Canonical name mapping (DCHB → CSV): "Ondal" → Andal; "Gumia" →
Gomia; "Chitar Pur" → Chitarpur; "Barddhaman" → Bardhaman; "Jai Nagar"
→ Jainagar; "Town" (code 318540) → Hindusthan Cables Town; "Township)"
(code 318657) → Jemari (J.K. Nagar Township); "(P)" (code 320102) →
Bahir Sarbamangala (P). Blank-name DCHB rows resolved by code: 361605
= Rajbhita Alias Rajganj (CT, pop 8,820); 801789 = Ramgarh Cantonment
(CB, pop 88,781). "(P)" in Goda (P), Nari (P), Sashpur (P) is a
genuine "(Part)" name.

## MLA verification

Two-tier method. Tier 1: MyNeta (ADR) winners lists, fetched 27 Nov
2026 and saved in `work/` (`myneta_jharkhand2024_winners.html` +
`myneta_jharkhand_rows.json`, 75 of 81 seats served;
`myneta_westbengal2026_winners.html` +
`myneta_westbengal2026_rows.json`, 263 of 294 served). Tier 2 (only
where MyNeta has no usable row): Wikipedia constituency articles citing
ECI results. **126/126 towns verified: 110 MyNeta (60 Jharkhand 2024 +
50 West Bengal 2026), 16 Wikipedia/ECI (15 Bermo + 1 Bardhaman
Dakshin).**

### Jharkhand 2024 (MyNeta Tier 1, 60 towns)

| Constituency | MLA | Party | Towns |
|---|---|---|---|
| Baghmara | Shatrughan Mahto | BJP | Mahuda, Malkera, Phulwartanr, Barora, Harina, Bhim Kanari, Dumra, Kharkhari, Madhuban, Matigara, Nandkharki, Pondarkanali, Sahnidih, Sansikhara |
| Barkagaon | Roshan Lal Choudhary | BJP | Patratu, Barkakana, Lapanga |
| Bokaro | Shwettaa Singh | INC | Bokaro Steel City, Chas |
| Chandankiyari (SC) | Uma Kant Rajak | JMM | Amlabad, Bhojudih |
| Dhanbad | Raj Sinha | BJP | Dhanbad |
| Gomia | Yogendra Prasad | JMM | Gomia, Hasir, Kathhara, Lalpania, Saram, Tenu |
| Jharia | Ragini Singh | BJP | Alagdiha, Aralgoria, Bardubhi, Sialgudri |
| Kanke (SC) | Suresh Kumar Baitha | INC | Khalari |
| Latehar (SC) | Prakash Ram | BJP | Chandwa, Alaudia, Latehar |
| Mandu | Nirmal Mahto | AJSU Party | Kuju |
| Nirsa | Arup Chatterjee | CPI(ML)(L) | Chirkunda, Panchet, Dumarkunda, Egarkunr, Marma, Mera, Panchmahali, Siuliban, Maithon |
| Ramgarh | Mamta Devi | INC | Ramgarh Cantonment, Chitarpur, Hesla, Jainagar, Marar, Saunda, Balkundra, Bongabar, Orla, Sewai, Sirka, Rajrappa, Sanri Alias Tilaiya, Seota |

### Jharkhand 2024 (Tier 2 — MyNeta served table omits the seat, 15 towns)

| Constituency | MLA | Party | Towns | Tier-2 evidence |
|---|---|---|---|---|
| Bermo | Kumar Jaimangal Singh | INC | Phusro, Bermo, Dugda, Telo, Chandrapura, Jaridih Bazar, Kurpania, Bokaro, Bandh Dih, Bursera, Jena, Narra, Sijhua, Tanr Balidih, Termi | 90,246 votes, 40.34%; runner-up Jairam Kumar Mahato (JLKM) 60,871. Corroborated by Wikipedia "2024 Jharkhand Legislative Assembly election", Wikipedia "Bermo Assembly constituency", IndiaVotes, and his bio page. Use full name "Kumar Jaimangal Singh" (MyNeta spells him "Kumar Jaimangal"). |

### West Bengal 2026 (MyNeta Tier 1, 50 towns)

| Constituency | MLA | Party | Towns |
|---|---|---|---|
| Asansol Dakshin | Agnimitra Paul | BJP | Jemari (J.K. Nagar Township), Baktarnagar, Egara, Ballavpur, Chelad, Murgathaul, Sahebganj, Raghunathchak, Belebathan, Amkula, Banshra |
| Asansol Uttar | Krishnendu Mukherjee | BJP | Asansol |
| Barabani | Arijit Roy | BJP | Majiara |
| Bardhaman Uttar (SC) | Nisith Kumar Malik | AITC | Bahir Sarbamangala (P), Gangpur, Goda (P), Nari (P), Mirzapur, Raipur |
| Durgapur Paschim | Lakshman Chandra Ghorui | BJP | Durgapur |
| Durgapur Purba | Chandra Sekhar Banerjee | BJP | Amlajora, Gopalpur, Arra, Bamunara |
| Galsi (SC) | Raju Patra | BJP | Kanksa, Budbud, Sukdal, Prayagpur |
| Jamuria | Dr. Bijan Mukherjee | BJP | Kunustara, Topsi, Parasia, Chapui, Ratibati, Ichhapur |
| Kulti | Ajay Kumar Poddar | BJP | Kulti |
| Memari | Manab Guha | BJP | Memari, Debipur |
| Raina (SC) | Subhash Patra | BJP | Sehara |
| Raniganj | Partha Ghosh | BJP | Raniganj, Andal, Andal(Gram), Baska, Kajora, Siduli, Khandra, Mahira, Dakshin Khanda, Dignala, Harishpur, Palashban |

### West Bengal 2026 (Tier 2 — MyNeta served table omits the seat, 1 town)

| Constituency | MLA | Party | Towns | Tier-2 evidence |
|---|---|---|---|---|
| Bardhaman Dakshin | Moumita Biswas Mishra | BJP | Bardhaman | 107,754 votes, 52.61%; AITC Khokan Das 77,284, 37.73%. Wikipedia "Bardhaman Dakshin Assembly constituency" 2026 result; IndiaVotes lists Khokan Das's most recent election as "2026 assembly election in Bardhaman Dakshin, AITC, placed 2". |

### Constituency extents — how each town was assigned

- **Jharkhand: Delimitation Order 2008, Schedule XIII (ECI).** The
  order lists the police stations / Gram Panchayats per seat, and the
  assignments follow it, not the CD block alone. Barkagaon (seat 22) =
  Barkagaon PS + 19 named GPs in Ramgarh PS (Terpa, Patratu, Koto,
  Palani, Hapuhua, Harikarpur, Gegda, Deoria, Bargama, Pali, Salgo,
  Sanki, Jabo, Chaingari, Chikor, Lapanga, Ghutua, Barkakana,
  Sidhwar-Kalan) — so Patratu, Barkakana and Lapanga are Barkagaon, and
  the rest of Patratu block falls in Ramgarh (seat 23 = Ramgarh PS
  excluding those GPs + Gola PS). Mandu (seat 24) = Mandu + Bishnugarh
  PS (so Kuju, in Mandu block, is Mandu — and Khalari is NOT Mandu).
  Gomia (seat 34) = Gomia PS + Petarbar PS excluding 6 GPs. Bermo
  (seat 35) = Jaridih + Bermo PS + those 6 Petarbar GPs. Bokaro
  (seat 36) = Chas PS excluding 9 GPs. Sindri (seat 38) = Sindri,
  Baliapur, Gobindpur PS. Nirsa (seat 39) = Nirsa + Chirkunda PS.
  Dhanbad (seat 40) = Dhanbad, Putki, Kenduadih PS. Jharia (seat 41) =
  Jharia + Jorapokhar PS. Tundi (seat 42) = Tundi PS + Topchanchi PS +
  7 GPs in Katras PS. Baghmara (seat 43) = Baghmara PS + Katras PS
  excluding those GPs + Jogta PS. Khalari → Kanke (SC): Khalari polling
  stations (Janta H.S. Khalari, Cooperative Society Jehlitanr Khalari,
  A.C.C. M.S. Khalari Bukbuka, D.A.V. H.S. Khalari) are in the Kanke
  voter list.
- **West Bengal: Delimitation Commission Order No. 18** (Wayback
  Machine copy of the CEO West Bengal gazette,
  `raw/delimitation_wb_gazette123.pdf` + `work/delimitation_wb_gazette123.txt`).
  Bardhaman Dakshin (260) = Bardhaman (M) only. Raina (SC) (261) =
  Raina-II block + Hijalna, Natu, Palsona, **Sehara**, Narugram,
  Shyamsundar, Rayna GPs of Raina-I. Jamalpur (SC) (262) = Jamalpur
  block + Mugura GP of Raina-I. Memari (265) = Kuchut, Satgachhia-II
  GPs of Memari-II + Memari (M) + Memari-I block. Bardhaman Uttar (SC)
  (266) = Burdwan-II block + Belkash, Bandul-I, Rayan-I, Rayan-II,
  Saraitikar, Baghar-I, Baghar-II GPs of Burdwan-I. Bhatar (267) =
  Bhatar block + Kurman-I, Kshetia GPs of Burdwan-I. Purbasthali
  Dakshin (268) = listed GPs incl. **Nasratpur**. Katwa (270) = Katwa
  (M) + Dainhat (M) + Katwa-II block + listed GPs. Galsi (SC) (274) =
  Galsi-I block + Galsi, Kurkuba GPs of Galsi-II + Kanksa,
  Trilokchandrapur, Bankati, Bidbehar GPs of Kanksa block. Pandabeswar
  (275) = Pandabeswar + Faridpur Durgapur blocks. Durgapur Purba (276)
  = DMC wards 1–10, 23–28 + Amlajora, Gopalpur, Molandighi GPs of
  Kanksa block. Durgapur Paschim (277) = DMC wards 11–22, 29–43.
  Raniganj (278) = Ondal block + Raniganj (M). Jamuria (279) = Jamuria
  (M) + Jamuria block + Ratibati GP of Raniganj block. Asansol Dakshin
  (280) = listed AMC wards + Amrasota, Egra, Ballavpur, Jemari, Tirat
  GPs of Raniganj block. Asansol Uttar (281) = listed AMC wards.
  Kulti (282) = Kulti (M). Barabani (283) = Barabani + Salanpur blocks.
- **Raniganj-block GP list (villageinfo.in, Census 2011 LGD data)** —
  this resolves the Asansol Dakshin vs Jamuria question for the 13
  Raniganj-block CTs: Amkula → Egra GP, Baktarnagar → Ballavpur GP,
  Ballavpur → Ballavpur GP, Banshra → Amrasota GP, Belebathan →
  Jemeri GP, Chelad → Tirat GP, Egara → Egra GP, Jemari → Jemeri GP,
  Murgathaul → Tirat GP, Raghunathchak → Ballavpur GP, Sahebganj →
  Egra GP — all five GPs (Amrasota, Egra, Ballavpur, Jemeri, Tirat)
  are Asansol Dakshin GPs, so all 11 go to Asansol Dakshin. Chapui →
  Ratibati GP and Ratibati → Ratibati GP, and Ratibati GP is assigned
  to Jamuria AC, so those two go to Jamuria.
- **Medium-confidence mappings (63 towns, tagged in the CSV notes).**
  Where a town's Gram Panchayat was not directly verified against the
  Delimitation Order GP list, the mapping rests on the police-station /
  CD-block extent and is tagged medium-confidence: all Dhanbad-district
  towns assigned by PS area (Jharia / Baghmara / Nirsa), all
  Bokaro-district towns assigned by block (Bermo / Gomia /
  Chandankiyari), the Ramgarh-district towns assigned by block (Ramgarh
  / Barkagaon / Mandu), and Asansol (city-centre ward → Asansol Uttar),
  Bamunara (Durgapur Purba, Durgapur UA basis), Debipur (Memari,
  Memari-I block basis), Nari (P) / Mirzapur / Raipur (Bardhaman Uttar,
  Burdwan-I/II block basis), Ichhapur (Jamuria, Jamuria block basis).
  The high-confidence mappings (GP named in the delimitation order,
  infobox, or GP list) carry no tag.
- **Wikipedia infoboxes that are wrong (do not re-introduce):**
  Patratu and Barkakana infoboxes say "Ramgarh" — the Delimitation
  Order GP list puts both in Barkagaon. The Barkagaon article's
  "consists of three blocks namely Barkagaon, Keredari and Patratu" is
  a simplification that is wrong at town level (Patratu block is split
  by GP). Dishergarh is in Barabani block but its infobox says Kulti —
  the infobox was followed (Dishergarh is not a row; Kulti AC is the
  infobox value). onefivenine town pages carry stale MLAs (Amba Prasad
  for Patratu, Rajendra Pd. Singh, Hareram Singh, Lambodar Mahto) —
  never use onefivenine for MLAs.
- **Durgapur ward split:** Durgapur City Centre is Ward 22 (Apollo
  Pharmacy address: "Ward No-22, Nazrul Sarani, Central Park, City
  Centre, Durgapur"), and Gazette No. 18 seat 277 puts wards 11–22 in
  Durgapur Paschim — so Durgapur (M Corp.) → Durgapur Paschim.
- **Saktigarh → Bhatar (hypothesis, not a row):** Saktigarh is in
  Burdwan-I block but is in neither the Bardhaman Uttar GP list nor
  Bardhaman municipality; the remaining Burdwan-I GPs (Kshetia,
  Kurman-I) are assigned to Bhatar AC by Gazette No. 18 seat 267, and
  Saktigarh's GP is most plausibly Kshetia. Unverified — and moot,
  since Saktigarh is not a Census town (see Excluded).
- **Goda (P) → Bardhaman Uttar:** villageinfo.in Burdwan-I list shows
  "Goda (P) (Ct) — Gram Panchayat Belkash"; Belkash GP is in the
  Bardhaman Uttar list (Gazette No. 18, seat 266). The ECI
  polling-station list for Bardhaman Dakshin naming "Goda, Ward No.
  26, Burdwan Municipality" is a different Goda (a municipal ward
  locality), not the Goda (P) CT.
- **Sehara → Raina (SC):** Gazette No. 18 seat 261 lists Sehara GP of
  Raina-I in Raina (SC); villageinfo.in Raina-I list confirms "Sehara
  (Ct) — Gram Panchayat Sehara".
- **Nasaratpur → Purbasthali Dakshin:** Gazette No. 18 seat 268 lists
  Nasratpur GP of Purbasthali-I in Purbasthali Dakshin. Nasaratpur is
  38.30 km out, so it is excluded regardless.
- **Domohani → Barabani:** confirmed via the Domohani article ("census
  town in the Barabani CD block", infobox Vidhan Sabha = Barabani).
  Domohani is 14.19 km out, so it is a near-miss, not a row.

## The crude-vs-effective trap

Literacy in this dataset is always the **effective** rate (literates /
population aged 7+). Several public sources publish the **crude** rate
(literates / total population) without saying so, or compute it from
the wrong denominator. Worked examples (all from the DCHB rows):

- Durgapur (M Corp.): literates 439,225; population 566,517; age 0–6
  55,906. Effective = 439,225 / (566,517 − 55,906) = **86.02%**.
- Kulti (M): literates 209,952; effective **75.41%**. Wikipedia's
  88.72% uses a wrong denominator.
- Raniganj (M): literates 88,299; effective **77.65%**. Wikipedia's
  87.85% is wrong.
- Gomia (CT): literates 32,968; effective **78.12%**. Wikipedia's
  "38,968 (92.34%)" is a digit-transposition error (confirmed at DCHB
  Urban PCA line 11037).
- Khelari (Khalari) (CT): literates 13,045; population 20,010; age 0–6
  2,750. Effective = 13,045 / (20,010 − 2,750) = **75.58%**.
  censusindia2011.com's 65.19% and census2011.co.in's 65.19% are the
  crude rate (13,045 / 20,010).
- Latehar (NP): literates 17,878; effective **77.85%**.
  censusindia2011.com's 66.26% is the crude rate.
- Bermo (CT): literates 11,152; population 17,401; age 0–6 2,238.
  Effective = 11,152 / 15,163 = **73.55%**. Wikipedia's 73.99% is wrong.

## Source errors corrected (do not re-introduce)

- Durgapur (M Corp.) **566,517** (M 294,255, F 272,262, 0–6 55,906,
  area 154.20 km², literates 439,225, eff 86.02%, SR 925) — Wikipedia's
  581,409 is wrong.
- Asansol (M Corp.) **563,917** (area 125.23, eff 83.30%, SR 929) —
  not 564,491.
- Kulti (M) eff literacy **75.41%** (literates 209,952) — Wikipedia's
  88.72% uses a wrong denominator.
- Raniganj (M) eff literacy **77.65%** (literates 88,299) — Wikipedia's
  87.85% is wrong.
- Gomia (CT) literates **32,968**, eff **78.12%** — Wikipedia's "38,968
  (92.34%)" is a digit-transposition error.
- Bokaro Steel City (CT) **414,820** (area 162.91, M 219,646, F
  195,174, 0–6 50,882, literates 303,783, eff 83.47%, SR 889) —
  Wikipedia's 413,934 is wrong by 886. The 297,770 figure in
  circulation is **non-workers** (pop 414,820 − total workers 117,050),
  not literates — confirmed at DCHB line 1194.
- Bermo eff literacy **73.55%** (11,152 / 15,163) — Wikipedia's 73.99%
  is wrong.
- Dhanbad (M Corp.) 1,162,472 (area 33.05, M 614,722, F 547,750, 0–6
  148,220, literates 805,982, eff 79.47%, SR 891). Use the M Corp
  figure, not the urban agglomeration.
- Ramgarh Cantonment (CB) 88,781 (M 48,110, F 40,671, literates 64,795,
  eff 84.01%, SR 845; area 37.69).
- Chandwa is a Census Town, not a village: Chandwa (CT) 12,046 (M
  6,191, F 5,855, 0–6 1,852, literates 7,906, eff 77.56%, SR 946; area
  4.48). censusindia2011.com's ward table showing 4,943 is the *other*
  Chandwa CT, Alaudia — do not confuse; Alaudia (CT) is 4,943, eff
  74.75%, SR 903; Barwadih (CT) 7,888, eff 83.29%, SR 896.
- Jharia / Katras / Loyabad / Sindri 2001 figures (81,979 / 51,182 /
  32,695 / 76,827) are **not** 2011 — see Excluded. mapsofindia's
  "Jharia Census 2011 Pop 52,886, code 801775" is wrong (code 801775 is
  Dhanbad M Corp.). censusindia2011.com's 3,890 for Baua Kalan
  conflicts with the DCHB (9,489) and was not used.
- Wikipedia Patratu / Barkakana infoboxes ("Ramgarh") are wrong —
  Delimitation Order GP list puts both in Barkagaon (see MLA
  verification). onefivenine MLAs are stale (Amba Prasad, Rajendra Pd.
  Singh, Hareram Singh, Lambodar Mahto) — never use onefivenine for
  MLAs.
- Kalipahari: do NOT use the Wikipedia Kalipahari page (a Rajasthan
  town, 28°8′18″N 75°30′12″E). Sahebganj: do NOT use the Wikipedia
  Sahebganj page (Sahebganj district town, 25.25°N 87.65°E) — the
  Damodar Sahebganj CT is at 23.589167, 87.105833 (Wikipedia map mark).
- **Coordinate-table bug (v2/v3, fixed in v4):** the v2 and v3 distance
  tables stored rows that were internally inconsistent — latitude /
  longitude from one town, distance / source from another (e.g.
  Hindusthan Cables Town at Hesla's coordinates; Sirsha / Siuliban at
  Sirka's; Sehara at Saunda's point). Root cause was a patch that added
  the sweep source and rewrote the candidate-choice block. **Do not use
  `coord_table2.json`, `coord_table3.json`, `town_distances2.json`,
  `town_distances3.json`.** The v4 table (`coord_table.json`) was
  rebuilt with a clean candidate-selection pass and post-choice
  validation, and the build script recomputes every distance from the
  centreline on every run.
- **Centreline join bug (fixed):** the Chambal centreline script's
  `elif pts[-1] == line[0]` branch prepended the reversed line, which
  created a 73.88 km false gap before one way; the Damodar builder uses
  the corrected form and a tolerance join (0.01°) because way joints
  share node IDs but float equality failed.

## Distance sensitivities (flagged, not hidden)

- **Bardhaman:** town point 23.2495714, 87.8681751 = 4.83 km; the
  generic district point 23.25, 87.75 = 1.30 km was discarded.
- **Dhanbad:** Wikipedia infobox 23.7998, 86.4305 = 11.47 km; bulk
  Nominatim point 11.06 km — either way Tier 2, not Tier 1.
- **Chas:** map mark 23.645556, 86.173611 = 8.43 km vs Nominatim
  southern Chas 23.5975274, 86.1679581 = 13.65 km. Large NP straddling
  the buffer — the mark (6 articles agree) is used as the town centre.
- **Memari:** Nominatim 23.17773, 88.09662 = 9.68 km vs infobox 23.2,
  88.12 = 12.83 km. Town straddles the buffer — Nominatim used.
- **Maithon:** map mark 23.77, 86.808333 = 9.22 km vs infobox 23.78,
  86.81 = 10.34 km. Town straddles the buffer — mark used.
- **Sehara:** Wikidata point 23.23338, 87.95241 = 5.75 km, but it is a
  Sehara *village* in Burdwan II block, not the Raina-I CT Sehara
  itself — the true CT point may differ by a few km. Tier 1 on this
  point; flagged in the row notes.
- **Baua Kalan:** out on every published point (Wikipedia mark 12.82
  km, infobox 11.18 km, mapsofindia 10.17 km).
- **Majiara:** map mark 23.718611, 87.0175 = 9.87 km (borderline Tier 1).
- **Domohani:** infobox / map mark 23.756944, 87.025556 = 14.19 km
  (near-miss).

## Gaps and open items

- **West Bengal 2026 vs 2021** — the headline deviation (top of this
  file). Coordinator to confirm that 2026 is the right vintage.
- **Rajrappa population blank** — no Census 2011 figure found for the
  village; one more check of the Ramgarh DCHB Village Directory could
  settle it, but the village may simply not be a Census town.
- **Khalari area blank** — no area found for Khelari CT (Ranchi DCHB
  not parsed). Density is blank. The Ranchi DCHB Part B could be
  downloaded and parsed the same way as the other four districts.
- **Sehara coordinate uncertainty** — the point used is a nearby Sehara
  village, not the CT itself (see Distance sensitivities).
- **63 medium-confidence AC mappings** — tagged in the CSV notes. The
  biggest cluster is the Dhanbad-district PS-area assignments (Jharia /
  Baghmara / Nirsa) and the Bokaro-district block assignments. A
  GP-level check (voter-list parts per town) would raise these to
  high-confidence.
- **Centreline ~31 km short** of the published ~592 km — the uppermost
  reach and/or mouth distributary may be missing from OSM relation
  12559153. If the river worker extends the centreline, distances near
  Chandwa (upstream) and the mouth should be re-checked; no Tier-1
  town is within 1 km of the buffer edge at the upstream end except
  Chandwa (0.03 km, on the river itself).
- **Kendra Khottamdi (Part), Chak Bankola (Part), Parashkol (Part)** —
  no verified coordinate (see Excluded). If a coordinate is found, all
  three sit near the 10–12 km band and need a distance check.
- **Panagar village** — not swept (villages were not in scope); see
  Excluded. If the coordinator wants villages added, the DCHB Village
  Directories for the four districts would need a full sweep.
- **Asansol city-centre ward** — assigned to Asansol Uttar on the
  Gazette ward lists (medium-confidence); a ward map would confirm
  which AMC ward the city centre falls in.

## Files

- `people.csv` — 126 towns, exact Chambal header.
- `people.geojson` — 126 point features, same properties, no booleans.
- `people_NOTES.md` — this file.
- `work/build_people_damodar.py` — reproducible build script (loads
  `work/coord_table.json` + `work/dchb_latehar.json`, recomputes
  distances from the centreline on every run, writes
  `work/town_distances.json`, `people.csv`, `people.geojson`; asserts
  126 rows, pop sum 5,092,472, 124 Tier 1 / 2 Tier 2, 6 featured, all
  MLAs verified, no JSON booleans). Re-run verified byte-identical
  (md5) 27 Nov 2026.
- `work/coord_table.json` — definitive v4 coordinate table (193 towns;
  Tier 1 123 + Phusro added at build; 10–25 km 51; >25 km 14; no coord
  5). Do NOT use `coord_table2.json` / `coord_table3.json`. The older
  `coord_table4.json` / `town_distances4.json` are the same v4 content
  *before* the Banagram NO-COORD override; `coord_table.json` (written
  by the re-run of `work/analyse_distances4.py` after the override) is
  the definitive one.
- `work/town_distances.json` — recomputed distances for the 126 rows.
- `work/damodar_centreline.json` — 1,963 points, 560.9 km (OSM
  relation 12559153).
- `work/build_centreline_damodar.py` — centreline builder.
- `work/geocode_all.json` (233 records), `work/geocode_refined.json`
  (90), `work/geocode_round3.json` (13), `work/geocode_damodar.json`
  (77), `work/geocode_part_cts.json` (6) — Nominatim runs.
- `work/dchb_towns.json` — parsed DCHB Part B towns (187: Dhanbad 46,
  Bokaro 26, Ramgarh 23, Barddhaman 92); `work/dchb_latehar.json` —
  Latehar DCHB (4 towns); `work/parse_dchb.py` — the parser.
- `work/myneta_jharkhand2024_rows.json` (75 rows),
  `work/myneta_westbengal2026_rows.json` (263 rows),
  `work/myneta_westbengal2021_rows.json` (285 rows) + the served
  winners HTML files — MLA Tier 1 sources.
- `work/wiki_coords.json`, `work/wiki_mark_lookup.json` (500 labels),
  `work/wiki_towns*.json`, `work/wiki_ac_*.json` — Wikipedia
  infobox / map-mark / constituency-article fetches.
- `raw/osm_damodar_relation.xml` — OSM relation 12559153 (full).
- `raw/dchb_dhanbad_B.pdf`, `raw/dchb_bokaro_B.pdf`,
  `raw/dchb_ramgarh_B.pdf`, `raw/dchb_barddhaman_B.pdf`,
  `raw/dchb_latehar_B.pdf` — District Census Handbook Part B PDFs
  (censusindia.gov.in / censusindia.mha.gov.in NADA).
- `raw/delimitation_wb_gazette123.pdf` +
  `work/delimitation_wb_gazette123.txt` — Delimitation Commission
  Order No. 18 (West Bengal), Wayback Machine copy of the CEO West
  Bengal gazette.
- `/tmp/pca_tv_bard.html` — PCA Town/Village code list (catalog 6526),
  used to resolve the wrapped DCHB names.
