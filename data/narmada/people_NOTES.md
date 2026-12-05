# Narmada — people (towns): notes

Built 27–28 Nov 2026. Files: `people.csv` + `people.geojson` (30 rows),
build script `work/build_people_narmada.py`, district source
`work/district_pca_populationindia.json`.

## Headline numbers

- **30 towns**, downstream order, Amarkantak → Sinor.
- **Census 2011 population sum: 2,415,798** (town-proper rows only; no
  district figure substituted anywhere).
- **Featured = True for exactly 6:** Jabalpur, Khandwa, Hoshangabad,
  Mandla, Bharuch, Ankleshwar. Omkareshwar is NOT featured.
- **MLAs verified for all 30 rows** — 25 distinct constituencies,
  parties BJP 25 / INC 5, election years 2023 (MP, 24 rows), 2022
  (Gujarat, 5 rows + Sinor/Karjan), 2024 (Budhni by-election only).
- **States:** Madhya Pradesh (24 towns), Gujarat (6 towns). **No
  Maharashtra towns:** no Census town on the main stem in Maharashtra
  was found.
- **Areas:** only 2 towns have one — Nemawar village 7.56 km²
  (density 790.7), Dhamnod 13.74 km² (density 2,335.7). The other 28
  are blank, never back-calculated (Brahmaputra precedent).
- Sex ratios 864–977; literacy 69.84–90.11%; urban+rural = 100% for
  all rows; livelihoods percentages sum to ~100% for all rows; no
  empty cells except area/density.

## Inclusion rule

Towns on the Narmada main stem + major basin towns, with a Census 2011
row (town, UA, or village — stated in `population_basis`, never
silently substituted). `population_basis` states the exact Census row
used: NP / M / M Corp. / M+OG / CT / village.

Excluded with reasons: Mundi and Sohagpur (not on main stem — absent
from Wikipedia's Narmada city list); Shahpura (Dindori), Itarsi,
Patan, Sihora, Sendhwa, Anjad, Rajpur, Bhilakhedi, Hatwas, Chhanera,
Barwaha Kasba CT, Nainpur, Bichhiya, Dediapada, Sagbara, Selamba,
Pithampur, Dhar, Manawar, Kukshi, Badnawar (inland / tributary /
already covered).

## Per-town table

Population = Census 2011, town-proper (basis in brackets). Literacy =
effective (age 7+) unless flagged. MLA = current assembly.

| Town | Pop. 2011 | Basis | Literacy % | MLA | Party | Constituency | Year |
|---|---|---|---|---|---|---|---|
| Amarkantak | 8,416 | NP | 80.20 | Phundelal Singh Marko | INC | Pushprajgarh (ST) | 2023 |
| Dindori | 21,323 | NP | 84.94 | Omkar Singh Markam | INC | Dindori (ST) | 2023 |
| Mandla | 55,133 | M+OG | 90.11 | Sampatiya Uikey | BJP | Mandla (ST) | 2023 |
| Narsinghpur | 59,966 | M+OG | 89.69 | Prahlad Singh Patel | BJP | Narsinghpur | 2023 |
| Jabalpur | 1,081,677 | M Corp.+OG | 87.28 | Abhilash Pandey | BJP | Jabalpur North | 2023 |
| Bhedaghat | 6,657 | NP | 76.27 | Neeraj Singh Lodhi | BJP | Bargi | 2023 |
| Hoshangabad | 117,988 | M | 87.01 | Dr. Sita Saran Sharma | BJP | Hoshangabad | 2023 |
| Babai | 16,741 | NP | 80.89 | Vijaypal Singh | BJP | Sohagpur | 2023 |
| Budhni | 16,808 | NP | 83.52 | Ramakant Bhargava | BJP | Budhni | 2024 |
| Harda | 74,268 | M+OG | 87.47 | Dr. Ram Kishore Dogne | INC | Harda | 2023 |
| Nemawar | 5,978 | village | 74.15 | Aashish Govind Sharma | BJP | Khategaon | 2023 |
| Khandwa | 200,738 | M Corp. | 86.14 | Kanchan Mukesh Tanve | BJP | Khandwa (SC) | 2023 |
| Omkareshwar | 10,063 | NP | 70.47 | Narayan Patel | BJP | Mandhata | 2023 |
| Barwaha | 26,459 | M | 87.27 | Sachin Birla | BJP | Badwaha | 2023 |
| Sanawad | 38,740 | M | 85.07 | Sachin Birla | BJP | Badwaha | 2023 |
| Maheshwar | 24,411 | NP | 81.21 | Rajkumar Mev | BJP | Maheshwar (SC) | 2023 |
| Mandleshwar | 12,343 | NP | 81.53 | Rajkumar Mev | BJP | Maheshwar (SC) | 2023 |
| Kasrawad | 22,750 | NP | 74.10 | Sachin Subhashchandra Yadav | INC | Kasrawad | 2023 |
| Dharampuri | 16,363 | NP | 77.01 | Kalusingh Thakur | BJP | Dharampuri (ST) | 2023 |
| Dhamnod | 32,093 | NP | 77.63 | Kalusingh Thakur | BJP | Dharampuri (ST) | 2023 |
| Barwani | 55,504 | M | 82.10 | Rajan Mandloi | INC | Barwani (ST) | 2023 |
| Khargone | 116,150 | M+OG | 80.94 | Balkrishn Patidar | BJP | Khargone | 2023 |
| Rajpipla | 34,845 | M | 89.40 | Dr. Darshna Chandubhai Deshmukh (Vasava) | BJP | Nandod (ST) | 2022 |
| Kevadia | 6,788 | CT | 89.81 | Dr. Darshna Chandubhai Deshmukh (Vasava) | BJP | Nandod (ST) | 2022 |
| Jhagadia | 5,446 | village | 74.94 * | Riteshkumar Ramanbhai Vasava | BJP | Jhagadia (ST) | 2022 |
| Ankleshwar | 89,457 | M+OG | 89.02 | Ishwarsinh Thakorbhai Patel | BJP | Ankleshwar | 2022 |
| Bharuch | 169,007 | M | 87.27 | Rameshbhai Narandas Mistry | BJP | Bharuch | 2022 |
| Dabhoi | 51,240 | M | 82.94 | Shaileshbhai Kanaiyalal Mehta (Shailesh Sotta) | BJP | Dabhoi | 2022 |
| Karjan | 30,405 | M | 85.99 | Akshaykumar Ishvarbhai Patel | BJP | Karjan | 2022 |
| Sinor | 8,041 | village | 69.84 * | Akshaykumar Ishvarbhai Patel | BJP | Karjan | 2022 |

\* Jhagadia and Sinor literacy: crude vs effective basis NOT confirmed
(see Gaps). All other literacy figures are effective (age 7+).

Notes on the population rows:
- Jabalpur uses M Corp. + OG (1,081,677); M Corp. alone is 1,055,525
  and the UA is 1,268,848 — the UA was NOT used.
- Mandla M+OG 55,133 (M alone 49,463); Narsinghpur M+OG 59,966;
  Harda M+OG 74,268; Khargone M+OG 116,150 (M alone 106,454);
  Ankleshwar M+OG 89,457 (the INA 24,789 is separate, not used);
  Bharuch M 169,007 (the INA 3,332 is separate, not used).
- Village-basis rows: Nemawar (Census village code 474332, Khategaon
  tehsil, Dewas; M 3,131 / F 2,847, sex ratio 909, area 7.56 km²);
  Jhagadia village 5,446; Sinor village 8,041 (M 4,135 / F 3,906, sex
  ratio 945, Census village code 521250, Sinor taluka, Vadodara;
  1,806 households).
- Hoshangabad is the town name used in the file; the district/town
  was renamed Narmadapuram — the file keeps Hoshangabad as the
  commonly used town name.

## Sources

- **Populations:** Census 2011 town figures via citypopulation.de,
  verified 27–28 Nov 2026. Full M/F, literacy and town codes are
  encoded in `work/build_people_narmada.py`.
- **Literacy / sex ratio:** populationindia.com town pages (fetched
  28 Nov 2026). Town-page slug corrections made: Amarkantak is code
  **802421** (802420 is Jaithari, 8,396); Bhedaghat is code **802362**
  (490245 404s). census2011.co.in town pages give population + wards
  only (no literacy/sex ratio); its district pages list subdistricts,
  not towns. The old indiaindata.online district pages no longer exist
  (site is now a news/charts blog as of 28 Nov 2026) —
  populationindia.com is the replacement source.
- **District data (urban/rural split, livelihoods):**
  populationindia.com district pages, fetched 28 Nov 2026, saved in
  `work/district_pca_populationindia.json` (16 districts). Urban%:
  Anuppur 27.39, Dindori 4.59, Mandla 12.34, Narsimhapur 18.64,
  Jabalpur 58.46, Hoshangabad 31.42, Harda 20.92, Sehore 18.95, Dewas
  28.89, Khandwa (East Nimar) 19.80, Khargone (West Nimar) 15.96, Dhar
  18.90, Barwani 14.72, Narmada 10.48, Bharuch 33.85, Vadodara 49.59.
  District pages give population, rural/urban split, literacy and
  worker splits (main + marginal) — the exact inputs for `urban_pct` /
  `rural_pct` / `livelihoods`. Example verified: Mandla district pop
  1,054,905, urban 130,189 (12.34%), workers 559,649, cultivators
  148,931, agri labourers 318,909, household industry 9,453, other
  82,356.
- **Coordinates:** Wikipedia geocoordinates API for 24 towns;
  Nominatim (OpenStreetMap) for 6 — Babai (22.7049, 77.933; Babai
  Tahsil, Narmadapuram, PIN 461661), Nemawar (22.5042, 76.9829),
  Omkareshwar (22.2452, 76.1636), Jhagadia (21.7157, 73.1497),
  Ankleshwar (21.6293, 72.9945), Sinor (21.9112, 73.3384). GeoJSON lon
  range 72.993–81.7595, lat range 21.6293–23.1667. An earlier Nominatim
  hit for 'Babai Khurd' (22.5445, 77.7300) is a different village and
  was rejected.

## MLA verification

All 30 rows verified against Tier 1 sources (MyNeta / ECI) for the
current assembly — MP 2023, Gujarat 2022, Budhni by-election 2024.
No party was assumed.

- **MyNeta MP 2023 winners list** (`work/myneta_mp2023_rows.json`,
  212 rows; `work/myneta_mp2023_winners.html` + alternate sorts
  `work/myneta_mp2023_sort_{edu,party,default,criminal}.html`): 14
  rows MyNeta-only, 12 rows MyNeta + ECI.
- **MyNeta Gujarat 2022 winners list**
  (`work/myneta_gujarat2022_rows.json`, 173 rows): all 6 Gujarat
  towns.
- **ECI List of Successful Candidates, MP Assembly Election 2023**
  (`raw/eci_mp2023_successful_candidates.pdf` + `.txt`): 3 rows
  ECI-only (Narsinghpur, Jabalpur North, Barwani) + 12 cross-checks.
  Note: the 2023 MP election used Hindi-transliterated names in the
  ECI PDF ("Jabalpur Uttar/Purba/Paschim", "Narsingpur", "Badwah",
  "Badwani", "Bagali") — match on those variants when grepping.
- **Budhni 2024 by-election:** Ramakant Bhargava, BJP, won the
  13 Nov 2024 by-poll (107,478 votes, margin 13,901 over Rajkumar
  Patel, INC) after Shivraj Singh Chouhan resigned on election to Lok
  Sabha from Vidisha. Chouhan won Budhni in 2023 (164,951 votes) but
  is NOT the current MLA. Sources: MyNeta 'BUDHNI: BYE ELECTION ON
  13-11-2024' row + ECI by-poll result + IANS / Wikipedia Budhni
  constituency page.
- **MyNeta serving gap:** the winners tables are missing every 9th
  row (Sno 9, 18, 27…): MP missing 25 of 230, Gujarat missing 20 of
  182. This is a gap in the served table, not a data gap; the ECI PDF
  and alternate sorts filled it.

Constituency mappings (Delimitation Order 2008; Gujarat Delimitation
Order No. 33, 2006):
- Rajpipla town is in **Nandod (ST)** — the old Rajpipla AC was
  abolished in 2008 and merged into Nandod. Kevadia (Nandod taluka)
  is also Nandod (ST).
- Omkareshwar NP in **Mandhata** (175). Sanawad (M) in **Badwaha**
  (182). Bhedaghat (NP) in **Bargi** (96). Nemawar in Khategaon
  tehsil → **Khategaon** (173). Babai tehsil → **Sohagpur** (138).
  Dhamnod in Dharampuri tehsil → **Dharampuri (ST)**. Amarkantak in
  **Pushprajgarh (ST)**. Sinor Taluka in **Karjan** (147).
- Jabalpur city spans 4 seats; North is shown as the city-centre seat,
  with the other three named in the Jabalpur notes field: East (SC)
  Lakhan Ghanghoria, INC; Cantonment Ashok Rohani, BJP; West Rakesh
  Singh, BJP.

## Traps caught — do not re-introduce

- JagranJosh's 2023 winners list mixes 2018 winners — Kasrawad
  "Atmaram Patel, BJP" and Harda "Kamal Patel, BJP" are 2018, NOT
  2023.
- Jabalpur North was NOT Vinay Saxena (INC, 2018) — 2023 winner
  Abhilash Pandey, BJP. Khargone was NOT Bala Bachchan (INC) — 2023
  winner Balkrishn Patidar, BJP (Bachchan won Rajpur ST). Barwaha was
  NOT INC — Sachin Birla won 2023 as BJP (switched from INC after
  2018). Maheshwar was NOT INC — Rajkumar Mev, BJP.
- Wikipedia infobox populations are generally unreliable here: Mandla
  71,579 is wrong (correct 55,133 M+OG); Bhedaghat shows the 2001
  figure 1,840; Barwaha 61,973; Dhamnod "About 100k"; Harda 370,625
  (district figure); Sinor 11,267 is a 2010 estimate, not Census 2011.
  Do not use infobox figures.
- `work/town_codes.json` is empty and should be ignored.
  `work/wiki_extracts.json`, `work/wiki_wikitext.json`,
  `work/wiki_full.json` — demographics mostly absent, stubs.
  `work/cp/*.html` (16 citypopulation.de district pages) and
  `work/census/*.html` (16 census2011.co.in district pages) already
  saved.

## Gaps

- **Jhagadia literacy (74.94%) and Sinor literacy (69.84%)** — crude
  vs effective basis NOT confirmed; flagged in the table above and in
  the CSV notes fields.
- **Town areas: 28 of 30 blank** (only Nemawar, Dhamnod verified); no
  area source was found for the other towns.
- **No Maharashtra towns** — no Census town on the main stem in
  Maharashtra was found; the river's Maharashtra stretch (a short
  border reach) has no riverside Census town in the file.
- **populationindia.com returns 403 to curl** — its pages must be
  fetched with the browser tool; the district JSON is saved in
  `work/district_pca_populationindia.json` so the values are
  reproducible without re-fetching.
