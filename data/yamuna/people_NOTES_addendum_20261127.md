# Yamuna towns expansion — addendum to `people_NOTES.md`

**Date:** 2026-11-27. **Built by:** `build_people_new.py` in this directory (reproducible; re-run it to regenerate `people_new.csv` and `people_new.geojson`).

## Summary

- **Before:** 45 towns. **After:** 120 towns (45 old + 75 new).
- **Corridor population (sum of town populations, 2011):** 28,665,980 — old 45 towns 27,246,277; new 75 towns 1,419,703. (Prayagraj is kept at the Ganga file's 1,112,544 for cross-river consistency — see the Prayagraj note under Corrections; the populationindia.com M Corp + OG row is 1,168,385 and was not used.) (This is the sum of town populations only, not the whole corridor population including villages.)
- **New towns by state:** Uttar Pradesh 68, Haryana 5, Uttarakhand 2. No new towns in Himachal Pradesh or Delhi (Nahan, Paonta Sahib area and the Delhi towns were all outside the buffer; see the excluded list).
- **Featured:** unchanged — the same 13 towns are `featured=True` (Agra, Delhi, Etawah, Faridabad, Firozabad, Mathura, Noida, Prayagraj, Yamunanagar, Panipat, Sonipat, Karnal, Ghaziabad). All 75 new towns are `featured=False`.
- **Blank population:** 5 towns, as before — Bateswar, Hanuman Chatti, Kalsi, Naugaon, Yamunotri. **Gokul is no longer blank:** its 2011 population was found (4,916, Gokul NP, populationindia.com town row 800791) — the task brief said the 6 towns with no 2011 figure stay blank, but Gokul does have a published figure, so it is filled. The other five genuinely have no published 2011 town figure.
- **Blank MLA:** Delhi only (one row for the whole NCT, by design).
- **Corrections to the existing 45:** 182 logged in `CORRECTIONS_LOG.md` (see "Corrections" below).

## Method (same as Ganga v2)

1. **Candidate enumeration:** every Census 2011 town (statutory + census town) in Uttarakhand, Himachal Pradesh, Haryana, Delhi and Uttar Pradesh, from the citypopulation.de state/district pages (2011 boundaries) plus the DCHB district town lists — 287 candidates in `candidates.json`.
2. **Buffer test:** town centre inside the 10 km corridor buffer (`yamuna_corridor_buffer.geojson`) tested with shapely; distance to the centreline in km via a local equirectangular projection at the town's latitude (NOT EPSG:3857, which inflates distances ~15% — the v1 distances in the old notes were EPSG:3857-based and have been re-measured). Results in `buffer_test.json`: **75 in, 181 out, 31 no coordinates**.
3. **Population:** town proper (MC/NPP/NP/CB/CT) Census 2011, never UA. Source of first choice is the populationindia.com town PCA row (Primary Census Abstract: total, M/F, children 0–6, literates 7+). 74 of the 75 new towns have a PI town row; Rampura (Jalaun) does not — its population is the citypopulation.de Census 2011 town figure (12,944).
4. **Literacy:** EFFECTIVE rate (literates aged 7+ / population aged 7+), never the crude rate. **Sex ratio** recomputed from the PCA M/F counts wherever they conflict with a published figure.
5. **Density:** pop / area, recomputed wherever the population changed. Areas are filled for only 20 of 120 rows (6 of them new: Jhusi 5.5, Jhusi Kohna 2.0, Arail Uparhar 7.22, Baswar 6.34, Chak Imam Ali 0.28 sq km from the Ganga v2 file, and Khora 4.261 sq km from khulee). All other rows leave area/density blank rather than guessing.
6. **Urban/rural + livelihoods:** DISTRICT-level Census 2011. Livelihoods are the district main+marginal worker shares in 4 categories (cultivators / agricultural labourers / household industry / other workers) summing to 100%, stored as JSON in `livelihoods` with a plain-language line. The old 45 rows' livelihoods were qualitative-only (a documented gap in the v1 notes) and have been upgraded the same way — this is a systematic change, not a per-town correction.
7. **District figures** come from the populationindia.com district PCA pages (`pi_district_data.json`, 35 districts, 2011 geography), NOT from globemetrics. Two consequences worth knowing:
   - **Ghaziabad district urban share is 67.6%**, not 82.3%: the 82.3% figure is the post-Hapur-split district; 2011 geography (Ghaziabad + Hapur, pop 4,681,645, urban 3,162,547) gives 67.6%, matching the old file's 67.00% and Ganga v2's 67.55%.
   - **Muzaffarnagar district (2011 geography, pop 4,143,512) includes Shamli**, which split off in September 2011. Kairana and Jhinjhana use these figures, with a note to that effect. Their district literacy is 69.12% and sex ratio 889.
   - Delhi's livelihoods/urban figures are the NCT aggregate (9 district PCA rows summed): workers 5,587,049, shares cultivators 0.6 / agricultural labourers 0.7 / household industry 3.3 / other 95.4; urban 97.5%.
8. **Coordinates:** Nominatim (1 req/sec, User-Agent `MuseAgent-GangaMap/1.0`), cross-checked vs the Wikipedia infobox where available; Wikidata (P625, verified by the P131 district chain) and Maps of India village pages as fallbacks. Overpass was tried twice and failed (HTTP 502/504, 0 hits) — not used. Photon was unreliable and not used. Every row's `coord_source` names its source. **No coordinates were invented.**
9. **MLA, two tiers.** Tier 1: MyNeta/ADR winners lists (Delhi 2025, Haryana 2024, UP 2022, Uttarakhand 2022, HP 2022) — `mla_tier1_norm.json`. Tier 2: the ECI-compiled full winners tables (topanalytica.in) — `mla_tier2.json` (UP 403/403, Haryana 90/90, Delhi 70/70, Uttarakhand 70/70, HP 68/68). The MyNeta winners tables are themselves incomplete (every 9th serial number missing from the raw HTML — e.g. UP has 369 of 403; Baraut, Manikpur and Rai are among the missing), so Tier 2 fills the gaps and `mla_source` says which tier was used. **New towns: Tier 1 = 72, Tier 2 = 3** (Kundli → Rai, Bah → Bah, Rajapur → Manikpur). **Constituency mapping:** high confidence where the town is named in the ECI Delimitation Order 2008 extent for the constituency (via the constituency article) or is the constituency HQ (56 new towns); medium where mapped by tehsil/geography, flagged in notes as "confirm against the ECI delimitation schedule" (19 new towns). The old 45 rows now also carry a constituency-confidence statement in their notes.
10. **Delhi stays one row** for the whole NCT (pop 16,787,941, no single MLA).

## Sources

- Population: populationindia.com town PCA rows (`pi_towns.json`, `pi_towns_new.json`, `pi_towns_old2.json`, `pi_towns_fixes.json`); citypopulation.de Census 2011 town lists (for Rampura only, and for the candidate enumeration); DCHB Allahabad Part A (Prayagraj town list and populations).
- District figures: populationindia.com district PCA pages (`pi_district_data.json`); DCHB Sonipat, Karnal and Faridabad for the urban-share corrections.
- Coordinates: Nominatim, Wikidata, Wikipedia infobox coordinates, Maps of India village pages, Ganga v2 file coordinates (for the Prayagraj towns).
- MLAs: MyNeta/ADR winners lists; ECI-compiled full winners tables (topanalytica.in); Wikipedia assembly-constituency articles (extents) and the ECI Delimitation Order 2008 text for the contested mappings.
- Drains/STPs (Tier 2 reasons): the existing `people_NOTES.md` and `drains.csv`.

## Towns added (75)

| Town | State | Pop 2011 | Assembly constituency | MLA (party) |
|---|---|---|---|---|
| Herbertpur | Uttarakhand | 9,782 | Vikasnagar | Munna Singh Chauhan (BJP) |
| Jiwangarh | Uttarakhand | 11,870 | Vikasnagar | Munna Singh Chauhan (BJP) |
| Badhi Majra | Haryana | 9,188 | Jagadhri | Akram Khan (INC) |
| Buria | Haryana | 10,903 | Jagadhri | Akram Khan (INC) |
| Hassan Pur | Haryana | 11,569 | Hodal | Harinder Singh (BJP) |
| Kundli | Haryana | 21,633 | Rai | Krishna Gahlawat (BJP) |
| Tilpat | Haryana | 20,514 | Badkhal | Dhanesh Adlakha (BJP) |
| Agarwal Mandi | Uttar Pradesh | 13,873 | Baghpat | Yogesh Dhama (BJP) |
| Agra Cantonment | Uttar Pradesh | 53,053 | Agra Cantt. | Dr. G S Dharmesh (BJP) |
| Allahabad Cantonment | Uttar Pradesh | 26,944 | Allahabad West | Sidharth Nath Singh (BJP) |
| Arail Uparhar | Uttar Pradesh | 12,190 | Allahabad South | Nand Gopal Gupta (Nandi) (BJP) |
| Artauni | Uttar Pradesh | 6,061 | Etmadpur | Dr. Dharmpal Singh (BJP) |
| Aurangabad Bangar | Uttar Pradesh | 15,792 | Mathura | Shrikant Sharma (BJP) |
| Bad | Uttar Pradesh | 14,559 | Goverdhan | Meghshyam (BJP) |
| Baghpat | Uttar Pradesh | 50,310 | Baghpat | Yogesh Dhama (BJP) |
| Bah | Uttar Pradesh | 16,211 | Bah | Rani Pakshalika Singh (BJP) |
| Bahuwa | Uttar Pradesh | 11,031 | Khaga | Krishna Paswan (BJP) |
| Bajna | Uttar Pradesh | 8,991 | Mant | Rajesh Chaudhary (BJP) |
| Bakalpur Mathura | Uttar Pradesh | 14,455 | Mathura | Shrikant Sharma (BJP) |
| Bakewar | Uttar Pradesh | 14,965 | Bharthana | Raghvendra Kumar Singh (SP) |
| Baldeo | Uttar Pradesh | 11,813 | Baldev | Puran Prakash (BJP) |
| Banthla | Uttar Pradesh | 5,766 | Loni | Nandkishor (BJP) |
| Baswar | Uttar Pradesh | 5,552 | Allahabad West | Sidharth Nath Singh (BJP) |
| Birjapur | Uttar Pradesh | 8,862 | Mathura | Shrikant Sharma (BJP) |
| Chak Babura Alimabad | Uttar Pradesh | 4,876 | Karachhana | Piyush Ranjan Nishad (BJP) |
| Chak Imam Ali | Uttar Pradesh | 4,641 | Allahabad South | Nand Gopal Gupta (Nandi) (BJP) |
| Chaumuhan | Uttar Pradesh | 13,173 | Chhata | Laxmi Narayan (BJP) |
| Chhaprauli | Uttar Pradesh | 18,970 | Chhaprauli | Ajay Kumar (RLD) |
| Chilkana Sultanpur | Uttar Pradesh | 19,501 | Nakur | Mukesh Choudhary (BJP) |
| Dankaur | Uttar Pradesh | 13,520 | Dadri | Tejpal Singh Nagar (BJP) |
| Dayalbagh | Uttar Pradesh | 2,830 | Agra North | Purushottam Khandelwal (BJP) |
| Dehtora | Uttar Pradesh | 16,020 | Etmadpur | Dr. Dharmpal Singh (BJP) |
| Deoretha | Uttar Pradesh | 12,335 | Etmadpur | Dr. Dharmpal Singh (BJP) |
| Ekdil | Uttar Pradesh | 11,310 | Etawah | Sarita Bhadauriya (BJP) |
| Etmadpur | Uttar Pradesh | 21,897 | Etmadpur | Dr. Dharmpal Singh (BJP) |
| Farah | Uttar Pradesh | 10,412 | Baldev | Puran Prakash (BJP) |
| Fatehabad | Uttar Pradesh | 23,278 | Fatehabad | Chhotey Lal Verma (BJP) |
| Gangoh | Uttar Pradesh | 59,279 | Gangoh | Kirat Singh (BJP) |
| Haqiqatpur Urf Khudawas | Uttar Pradesh | 15,324 | Sahibabad | Sunil Kumar Sharma (BJP) |
| Isapur Banger | Uttar Pradesh | 6,280 | Mant | Rajesh Chaudhary (BJP) |
| Jasra | Uttar Pradesh | 5,483 | Bara | Vachaspati (Apna Dal (Soneylal)) |
| Jaswantnagar | Uttar Pradesh | 28,164 | Jaswantnagar | Shivpal Singh Yadav (SP) |
| Jhinjhana | Uttar Pradesh | 18,740 | Thana Bhawan | Ashraf Ali Khan (RLD) |
| Jhusi | Uttar Pradesh | 13,878 | Phaphamau | Guru Prasad Maurya (BJP) |
| Jhusi Kohna | Uttar Pradesh | 20,023 | Phaphamau | Guru Prasad Maurya (BJP) |
| Kairana | Uttar Pradesh | 89,000 | Kairana | Nahid Hasan (SP) |
| Kaulakha | Uttar Pradesh | 5,438 | Etmadpur | Dr. Dharmpal Singh (BJP) |
| Khandauli | Uttar Pradesh | 8,625 | Etmadpur | Dr. Dharmpal Singh (BJP) |
| Khekada | Uttar Pradesh | 48,676 | Baghpat | Yogesh Dhama (BJP) |
| Khora | Uttar Pradesh | 190,005 | Sahibabad | Sunil Kumar Sharma (BJP) |
| Kurara | Uttar Pradesh | 13,408 | Hamirpur | Dr. Manoj Kumar Prajapati (BJP) |
| Lakhna | Uttar Pradesh | 10,902 | Bharthana | Raghvendra Kumar Singh (SP) |
| Mahaban | Uttar Pradesh | 10,995 | Baldev | Puran Prakash (BJP) |
| Manjhanpur | Uttar Pradesh | 16,457 | Manjhanpur | Indrajeet Saroj (SP) |
| Mathura Cantonment | Uttar Pradesh | 25,681 | Mathura | Shrikant Sharma (BJP) |
| Nainana Jat | Uttar Pradesh | 12,941 | Agra Rural | Baby Rani Maurya (BJP) |
| Nainana-Brahman | Uttar Pradesh | 4,500 | Agra Rural | Baby Rani Maurya (BJP) |
| Nakur | Uttar Pradesh | 22,712 | Nakur | Mukesh Choudhary (BJP) |
| Pali Khera | Uttar Pradesh | 8,632 | Mathura | Shrikant Sharma (BJP) |
| Patholi | Uttar Pradesh | 7,884 | Etmadpur | Dr. Dharmpal Singh (BJP) |
| Rajapur | Uttar Pradesh | 13,439 | Manikpur | Avinash Chandra Dwivedi (Apna Dal (Soneylal)) |
| Rajpur Bangar | Uttar Pradesh | 8,683 | Mathura | Shrikant Sharma (BJP) |
| Rampura | Uttar Pradesh | 12,944 | Madhaugarh | Mool Chandra Singh (BJP) |
| Ranchi Bangar | Uttar Pradesh | 12,536 | Mathura | Shrikant Sharma (BJP) |
| Raya | Uttar Pradesh | 21,344 | Baldev | Puran Prakash (BJP) |
| Rohta | Uttar Pradesh | 12,063 | Agra Rural | Baby Rani Maurya (BJP) |
| Runkata | Uttar Pradesh | 15,582 | Fatehpur Sikri | Babulal (BJP) |
| Salarpur Khadar | Uttar Pradesh | 13,600 | Dadri | Tejpal Singh Nagar (BJP) |
| Sarsawa | Uttar Pradesh | 18,956 | Nakur | Mukesh Choudhary (BJP) |
| Sirsa | Uttar Pradesh | 12,686 | Meja | Sandeep Singh (SP) |
| Swamibagh | Uttar Pradesh | 2,039 | Agra North | Purushottam Khandelwal (BJP) |
| Tundla | Uttar Pradesh | 50,423 | Tundla | Prem Pal Singh Dhangar (BJP) |
| Tundla Kham | Uttar Pradesh | 7,079 | Tundla | Prem Pal Singh Dhangar (BJP) |
| Tundla Railway Colony | Uttar Pradesh | 7,404 | Tundla | Prem Pal Singh Dhangar (BJP) |
| Umri | Uttar Pradesh | 9,248 | Madhaugarh | Mool Chandra Singh (BJP) |

Election years: UP 2022, Haryana 2024, Uttarakhand 2022. Party names are as in the source lists (BJP = Bharatiya Janata Party, SP = Samajwadi Party, INC = Indian National Congress, RLD = Rashtriya Lok Dal).

## Towns considered and excluded

### 181 candidates outside the 10 km buffer (town, distance from centreline in km)

Sarai Aquil 10.1, Rabupura 10.3, Babarpur Ajitmal 10.3, Uncha Siwana 10.4, Kandhla 10.6, Mussoorie 10.8, Sasauli 11.1, Kansepur 11.6, Sumerpur 11.8, Landaur 11.8, Chail 12.0, Shamsabad 12.1, Khaga 12.2, Bilaspur 12.2, Tindwari 12.4, Kherli Hafizpur 12.5, Ugra Kheri 12.5, Dhanauli 12.8, Kadaura 12.8, Achhnera 13.0, Pinahat 13.1, Chhata 13.2, Panipat Taraf Makhdum Zadgan 13.5, Farakhpur 13.5, Ailam 13.6, Dadri 13.7, Kosi Kalan 13.8, Shankargarh 13.8, Karari 13.9, Sirsaganj 14.1, Kheri Nangal 14.2, Hodal 14.5, Chakrata 14.6, Kailashpur 14.6, Baghola 14.6, Kiraoli 14.7, Bihka Urf Pura Mufti 14.8, Jewar 14.9, Baberu 15.6, Chipyana Buzurg 15.6, Baraut 15.6, Shikohabad 15.7, Behat 15.7, Madhogarh 15.8, Shamli 15.8, Radhakund 16.1, Bindki 16.4, Panipat Taraf Rajputan 16.6, Kachrauli 16.7, Panipat Taraf Ansar 16.8, Titron 16.9, Chhapraula 17.0, Garhi Pukhta 17.5, Central Hope Town 17.6, Phulpur 18.0, Kabri 18.4, Aminagar Sarai 18.8, Dehradun Cantonment 18.8, Tikri 19.8, Uttarkashi 20.1, Banat 20.3, Saharanpur 20.9, Kora Jahanabad 21.0, Sikanderpur 21.2, Dehradun 21.3, Fatehpur 21.3, Bharthana 21.5, Doghat 21.6, Jahangirpur 21.7, Saunkh 21.9, Achhalda 22.0, Soraon 22.5, Mustafabad 22.8, Bilaspur 22.8, Nandgaon 23.1, Basantpur Saitli 23.2, Dibiyapur 23.5, Phaphund 23.7, Sirathu 23.8, Kasiya 24.0, Fariha 24.2, Ajhuwa 24.3, Raipur 24.7, Asan Khurd 25.0, Nanauta 25.3, Hathin 25.5, Fatehpur Sikri 25.8, Muradnagar 25.8, Ordinance Factory Muradnagar 27.1, Bharwari 27.3, Chinyalisaur 27.3, Rampur Maniharan 27.4, Dasna 27.6, Abupur 27.6, Jalaun 27.6, Clement Town 27.7, Thana Bhawan 27.9, Barsana 28.0, Jalalabad 28.8, Maudaha 29.3, Karwi Mafi 29.6, Chhutmalpur 29.6, Handia 29.9, Mau Aima 29.9, Bharatpur 30.1, Budhana 30.1, Sisauli 30.3, Jasrana 30.6, Bisanda Buzurg 30.9, Chitrakoot Dham 30.9, Nahan 31.4, Azizpur 31.9, Sikri Kalan 32.2, Sadaura 32.5, Barara 32.5, Lal Gopalganj Nindaura 33.2, Manikpur Sarhat 33.6, Bisokhar 33.6, Begumabad Budhana 33.6, Modinagar 33.7, Niwari 34.2, Ambehta 34.5, Aurangabad Gadana 35.2, Bidhuna 36.0, Banda 36.2, Kaman 36.3, Sarila 36.6, Rori 36.9, Faridnagar 37.2, Orai 37.8, Shahpur 38.1, Doiwala 39.5, Nadigaon 41.1, Pilkhuwa 41.3, Naraingarh 43.2, Charthawal 44.7, Gangotri 45.4, Oran 45.5, Kheragarh 45.5, Deoband 47.3, Atarra 48.0, Babugarh 48.8, Jagner 50.2, Konch 50.5, Koraon 50.7, Bharatganj 51.1, Gohand 51.6, Mataundh 52.0, Dholpur 52.9, Muzaffarnagar 53.0, Rishikesh 53.6, Rishikesh CT 53.6, Virbhadra 54.4, Gumaniwala 54.5, Khatauli Rural 55.0, Nadbai 55.5, Kotra 56.1, Khatauli 56.2, Rajgarh 56.4, Naraini 58.0, Pratitnagar 58.0, Rath 58.9, Haripur Kalan 59.3, Rajakhera 59.6, Buxer 63.8, Purquazi 65.2, Bayana 67.4, Bayana CT 67.4, Weir 69.1, Bari 71.6, Jansath 72.8, Miranpur 76.4, Bhokarhedi 77.5, Bhusawar 78.3, Sarmathura 95.8, Patala 114.9, Kasba Khanpur 137.5, Kalwari 156.5, Un 174.8, Kishunpur 221.3, Malhipur 226.1.

Notes on the near misses and the ones a reader might expect to see:
- **Sarai Aquil (10.1 km), Rabupura (10.3), Babarpur Ajitmal (10.3), Uncha Siwana (10.4), Kandhla (10.6), Mussoorie (10.8)** — just outside the buffer; excluded by the 10 km rule, not by judgement.
- **Bihka Urf Pura Mufti (14.8 km), Haripur Kalan (59.3), Gumaniwala (54.5)** — Ganga towns, not Yamuna towns; they belong to the Ganga layer.
- **All Rajasthan towns are out:** Bharatpur 30.1, Dholpur 52.9, Bayana 67.4, Kaman 36.3, Rajakhera 59.6, Sarmathura 95.8, Nadbai 55.5, Bhusawar 78.3, Weir 69.1, Bari 71.6. (Rajasthan was not in the brief's state list, and none of its towns falls in the buffer anyway.)
- **Hodal (14.5 km) and Hathin (25.5 km)** are out, but Hassan Pur (in Hodal AC) and Tilpat are in.
- **Saharanpur (20.9 km), Muzaffarnagar (53.0 km), Shamli (15.8 km), Dehradun (21.3 km), Rishikesh (53.6 km), Uttarkashi (20.1 km), Nahan (31.4 km)** — the big district towns near the river are all outside the 10 km corridor; only their smaller neighbours made it in.
- **Chitrakoot Dham (30.9 km)** and **Banda (36.2 km)** are out; the Chitrakoot-district towns that are in are Rajapur and Bahuwa.

### 31 candidates with no coordinates found (cannot be buffer-tested, cannot be included)

Almaspur, Atasu, Badh Malak, Bayyanpur, Fazalpur, Gagalhedi Must., Hathgram, Jamuhan, Khanupur, Kharak mafi, Kukra, Mahewa Patti Pashchim Uparhar, Mahmudpur Taluka Madpur Sult, Makhanpur, Mehu Wala Mafi, Muradgram Pur Pursi, Natthan Pur, Natthuwa Wala, Nivi, Palwal Rural, Patadi, Piala, Pura Pandey, Ramdaspur Urf Nagal, Sarai Abdulmalik, Sarai Lahur Urf Lahurpur, Sarwat, Sector 11 & Sector 12 Part II, Shaha Urf Pipalgaon, Shahbudinpur, Shekhpura.

These are mostly small census towns around Prayagraj (Nivi, Pura Pandey, Sarai Abdulmalik, Sarai Lahur Urf Lahurpur, Shaha Urf Pipalgaon, Mahewa Patti Pashchim Uparhar — all in the DCHB Allahabad 25-town list, so they exist as Census 2011 towns) and around Palwal/Sonipat. Nominatim, Wikidata, Wikipedia and Maps of India all returned nothing usable for them. **Their coordinates must be found (e.g. from the Census town directory or a gazetteer) before they can be tested — never guess a point.** Several of them are very likely inside the buffer (the Prayagraj ones sit within a few km of the Yamuna), so the true town count is probably above 120.

### Towns considered and deliberately NOT added

- **Purola, Mori (Uttarkashi)** — villages in Census 2011, not towns (Purola village pop 2,394; the "33,792" figure is the Puraula tehsil total). **Naugaon** is also a village in 2011 (pop 2,516) but it is one of the existing 45, so per the brief it is kept with a blank population and a flag in its notes — not filled with the village figure.
- **Kurukshetra, Meerut** — not adjacent to the Yamuna; not tested.
- **Sahaspur, Tiuni (Dehradun)** — not Census 2011 towns (the DCHB Dehradun lists 22 towns; neither is among them).
- **Loni, Noida, Greater Noida** — already in the old 45; not candidates.

## Corrections to the existing 45 (182 logged in `CORRECTIONS_LOG.md`)

By field: literacy 35, constituency (title-case normalisation only) 34, sex ratio 32, urban_pct 22, mla_source 10, population 13, density 7, mla_name 6, notes (population) 2, notes (distance) 19, notes (drain name) 1, area_km2 1.

The substantive ones:

- **Population (13):** Ghaziabad 1,729,000 → 1,648,643 (the old figure was the Wikipedia infobox provisional; the MC final count is 1,648,643); Mathura 441,894 → 349,909 (Wikipedia figure; the NPP town row is 349,909); Prayagraj **stays 1,112,544** — the populationindia.com town row is Allahabad (M Corp + OG) = 1,168,385, but the Ganga file uses the Municipal Corporation within its 2011 limits (1,112,544, 82 sq km), and Prayagraj is the one town in both river files, so the Yamuna row keeps the Ganga figure (area corrected 365.00 → 82 sq km, density 3,048.1 → 13,568); Greater Noida 107,676 → 102,054 (provisional → CT row); Karnal 286,974 → 302,140 (MC alone → MC+OG); Sonipat 277,053 → 289,333 (MC alone → MC+OG); Panipat 294,150 → 295,970 (MC alone → MC+OG); Firozabad 603,797 → 604,214; Yamunanagar 216,628 → 217,071; Samalkha 40,000 → 39,710; Gharaunda 30,179 → 37,816 (old figure was 2001); Nilokheri 16,405 → 17,938 (old figure was 2001); Taraori 25,945 → 25,944 (1 person); **Gokul blank → 4,916** (newly found). Agra stays 1,585,704 (the MC row; the build initially used the Cantonment row 53,053 by a slug collision — caught in validation and fixed).
- **Literacy / sex ratio (67):** the old file mostly carried district figures or Wikipedia figures; they are now the town-level PCA figures (effective literacy 7+, sex ratio recomputed from M/F) wherever a populationindia.com town row exists. Largest moves: Gannaur literacy 76.12 → 83.56 and sex ratio 856 → 875; Goverdhan literacy 62.00 → 75.19; Asandh literacy 70.90 → 76.69; Gharaunda literacy 81.07 (town) vs the old district figure; Mathura literacy 72.65 → 74.97 and sex ratio 858 → 881.
- **Urban share (22):** Sonipat district 22.17% → 31.27% (DCHB Sonipat: urban 453,364 / 1,450,001; affects Sonipat, Gannaur, Gohana, Kharkhoda); Karnal district 26.00% → 30.21% (DCHB Karnal: urban 454,810 / 1,505,324; affects Karnal, Gharaunda, Indri, Nilokheri, Taraori, Nissing, Asandh); Ghaziabad district 67.00% → 67.6% (PI district PCA, 2011 geography); Uttarkashi district blank → 7.4% (PI district PCA, urban 24,305 / 330,086; affects Barkot, Yamunotri, Hanuman Chatti, Naugaon, Kalsi); Faridabad district blank → 79.51% (DCHB Faridabad; affects Faridabad, Ballabhgarh); Dehradun district blank → 55.5% (PI district PCA; affects Dakpathar, Vikasnagar).
- **MLA names (6):** Nilokheri/Taraori/Nissing "Bhagwan Das KabirPanthi" → "Bhagwan Dass" (MyNeta and Tier 2 agree); Gokul "Pooran Prakash" → "Puran Prakash"; Etawah "Sarita" → "Sarita Bhadauriya"; Hamirpur "Dr. Manoj Kumar" → "Dr. Manoj Kumar Prajapati". The two full-name corrections also apply to the new towns in those ACs (Ekdil, Kurara). Agra North keeps the Tier 1 spelling "Purushottam Khandelwal" (Tier 2 spells it "Purshottam").
- **MLA sources (10):** the Wikipedia-AC-article fallbacks (Bateswar, Kalsi, Yamunanagar, Gharaunda, Nilokheri, Taraori, Nissing, Kharkhoda, Gokul, Auraiya) are now verified against Tier 1 MyNeta or the Tier 2 ECI-compiled table; `mla_source` names the tier.
- **Panipat drain name (parent correction):** notes now say "Panipat Drain (858.88 MLD, 61.84 TPD BOD)" — the old "Panipat Drain No. 6" was a conflation; Drain No. 6 is a different drain at Sonipat (13.45 MLD, 0.7 TPD), which the Sonipat row names correctly. Verified against `drains.csv`.
- **Distances (19):** all Tier 2 distances re-measured with the local equirectangular projection (v1 used EPSG:3857, ~15% high). E.g. Panipat 17.8 → 15.52 km, Nissing 41.9 → 35.68 km, Asandh 41.9 → 36.45 km.
- **Densities (7):** recomputed from the corrected populations and the existing areas (Agra, Mathura, Karnal, Sonipat, Firozabad, Ghaziabad, Greater Noida; Prayagraj from the corrected 82 sq km area, population unchanged).
- **Constituency display (34):** ALL-CAPS → title case only (no seat changed). "Agra Cantt." keeps its period.
- **Livelihoods (all 45):** upgraded from qualitative-only text to the 4-category district worker shares (see Method §6). Not logged per row in `CORRECTIONS_LOG.md` (systematic change, listed here instead).
- **Population basis:** every old row with a PI town row now says "Census 2011, <town> town row (populationindia.com Primary Census Abstract)" instead of "Wikipedia infobox (Census 2011)".

## Known gaps, flags and things still unavailable

1. **31 NOCOORD towns** (listed above) cannot be buffer-tested and are not in the file. Several Prayagraj ones are very likely inside the buffer. Coordinates must come from a gazetteer or the Census town directory — never guessed.
2. **Dakpathar and Ballabhgarh have no populationindia.com town row** found (no matching slug in the PI sitemap). Their population, literacy and sex ratio stay as in v1 (Wikipedia infobox / district figures); the notes say so.
3. **Rampura (Jalaun) has no populationindia.com town row.** Its population is the citypopulation.de Census 2011 town figure (12,944); literacy and sex ratio are the Jalaun district figures. Also: the PI slug "rampura" resolves to a different Rampura (Neemuch, Madhya Pradesh, pop 18,364) and "rajapur" first resolved to a different Rajapur (Ratnagiri, Maharashtra, pop 9,753) — both were caught and not used; the correct Rajapur row is PI 801060, Chitrakoot, pop 13,439.
4. **Jhinjhana AC — resolved, but note the conflict.** The Kairana AC article lists Jhinjhana, but the ECI Delimitation Order 2008 extent for Thana Bhawan AC explicitly names "Jhinjhana T.A., Jhinjhana pargana", and an ICBSE listing for Jhinjhana NP also says Thana Bhawan. The file uses Thana Bhawan (Ashraf Ali Khan, RLD) with high confidence; the Jhinjhana notes record the conflict. If the parent has the ECI schedule to hand, a 30-second check would settle it definitively.
5. **Jhusi / Jhusi Kohna AC — flagged, not fully resolved.** Both towns are in Phulpur tehsil but are mapped to Phaphamau AC following the Ganga v2 file; the Phulpur/Phaphamau boundary here needs confirmation against the ECI delimitation schedule. The notes flag this.
6. **Baswar coordinates — two sources disagree.** The Ganga v2 file point (25.36998, 81.81697) is used and is inside the Yamuna buffer (1.72 km); the Maps of India point for Baswar falls outside the Ganga buffer. Flagged in the notes.
7. **Khora area conflict.** Area 4.261 sq km is the khulee figure (density 44,591.65 in that source); Wikipedia gives 10 sq km. The file uses 4.261 sq km per the Ganga method and flags the conflict.
8. **Old rows' areas** (Agra 121.00, Mathura 39.00, Karnal 87.00, Sonipat 181.00, Firozabad 35.49, Ghaziabad 210.00, Greater Noida 380.00, Prayagraj 365.00 sq km, etc.) are carried from v1 (Wikipedia infobox areas) and were not independently re-verified against a single source; densities are arithmetically consistent with them, but the areas themselves are the weakest field in the old rows.
9. **Urban-share rounding:** old rows keep their v1 two-decimal district figures (e.g. Prayagraj 24.75%, Agra 45.81%, Mathura 29.68%) while new rows use the PI district PCA one-decimal figures (24.7%, 45.8%, 29.7%). Same district, 0.01–0.05 point difference — immaterial for the map, but don't be surprised by it.
10. **DCHB Allahabad Statement I areas** could not be extracted cleanly (pdftotext layout breaks the table), so no new areas were added for the Prayagraj towns beyond the six Ganga v2 areas.
11. **Medium-confidence AC mappings (19 new towns + 6 old towns)** are flagged in notes as "confirm against the ECI delimitation schedule": new — Haqiqatpur Urf Khudawas (Sahibabad), Ranchi Bangar (Mathura), Dayalbagh/Swamibagh (Agra North), Nainana Jat/Nainana-Brahman/Rohta (Agra Rural), Artauni/Kaulakha/Patholi (Etmadpur), Ekdil (Etawah), Kurara (Hamirpur), Rajapur (Manikpur), Bahuwa (Khaga), Buria (Jagadhri), Tilpat (Badkhal), Hassan Pur (Hodal), Allahabad Cantonment (Allahabad West), Runkata (Fatehpur Sikri); old — Barkot, Bateswar, Dakpathar, Hanuman Chatti, Kalsi, Naugaon, Greater Noida, Nissing, Taraori.
12. **Naugaon stays flagged:** it is a village in Census 2011 (pop 2,516), not a town, but it is one of the existing 45 and the brief says not to drop it — it stays with a blank population and a flag in its notes. Purola and Mori (also villages) were never in the file and are excluded.
13. **The MyNeta winners lists are incomplete** (every 9th serial number missing from the raw HTML). Where a constituency was missing from MyNeta, Tier 2 was used and `mla_source` says so. If a future MyNeta re-pull fills the gaps, the Tier 2 rows for Baraut, Manikpur and Rai (and any others) should be re-checked against Tier 1.
