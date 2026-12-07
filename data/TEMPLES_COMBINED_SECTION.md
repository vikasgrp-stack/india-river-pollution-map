## Temples — holy places on dirty rivers (combined ISKCON + all famous temples)

**Full evidence files:** `data/ISKCON_TEMPLES_BACKLOG.md` (47 ISKCON temples checked) and `data/FAMOUS_TEMPLES_BACKLOG.md` (71 famous temples and pilgrimage places checked). This section lists ONLY the places whose nearby river is bad, ranked worst-first. Read the evidence files before building or scripting anything here.

**Ranking rule:** worst-first by the worst multiple of the bathing limit (BOD ÷ 3 mg/L, or faecal coliform ÷ 500 MPN/100 ml, whichever is worse) measured at or near the temple town. The metric is stated in each item. Where the worst figure comes from a basin station rather than the temple town's own station, or from an academic study rather than a board, that is stated — the ranking is a working order, not a precision instrument.

**Order of work for every item below — fixed: MAP FIRST (river/town data onto the map), THEN VIDEO (the Short). No Short scripts until the river is on the map.**

**How this combined list was made (27 Nov 2026):** the ISKCON pass produced 21 ranked items + 4 unranked Tier B; the famous-temples pass produced 14 ranked items. Merged into one list of **31 ranked items + 4 Tier B**. Three pairs were the same town and river and are merged into one item each: Ujjain (ISKCON + Mahakaleshwar, Shipra), Pandharpur (ISKCON + Vitthal Rukmini, Bhima), Guwahati (ISKCON + Kamakhya, Bharalu/Brahmaputra). Two corrections were made while merging, per the ranking rule: **Gorakhpur was re-ranked from 11× to ~87×** — the ISKCON pass ranked it on BOD alone, but its UPPCB 2022 faecal-coliform average (43,250) is 87× the limit, and the rule takes the worse of the two; **Madurai was promoted out of Tier B into the ranked list** — the famous-temples pass found a 2025 study with BOD up to 22.5 mg/L. One demotion: **Sabarimala (Pamba) moved from ranked to Tier B** — no current station BOD/FC number was retrieved, so it cannot be ranked on the multiple; the KSPCB Sabarimala report 2023-24 must be mined first.

**Already covered — do NOT duplicate:** Vrindavan (Yamuna, Short 6 done); Mayapur (Bhagirathi/Jalangi — Short being built now; note Mayapur town itself is NOT on the map yet, though Nabadwip across the river is); Varanasi (Kashi Vishwanath), Prayagraj (Sangam), Haridwar, Rishikesh, Delhi, Kanpur (Ganga/Yamuna live); Ahmedabad (Sabarmati live); Nashik/Trimbakeshwar (Godavari in progress); Mysuru, Tiruchirappalli (Cauvery in progress); Nabadwip (town on Ganga map). Note: Patna town and Kolkata town are live on the map, but Patna Sahib (#19) and Dakshineswar/Kalighat (#4) ARE ranked items — the river is live, only the temple layer is missing.
**Char Dham — clean at the river station, no ranking:** Badrinath (Alaknanda BOD 1.0, FC 1.8), Kedarnath (Mandakini 1.0), Gangotri (Bhagirathi 1.0), Yamunotri (1.0) — all 2025. BUT Badrinath's own STPs fail catastrophically (0.01 MLD plant effluent BOD 1,237, FC 2.7×10¹¹, CPCB NGRBA Apr–Jul 2023, verified in the project's `stp_accountability.csv`) — recorded as an accountability note, not a bad-river ranking. Badrinath/Kedarnath/Gangotri towns are NOT in `ganga/people.csv` (stations are) — small gap-fill.
**Not applicable — no item:** Puri, Amritsar, Chandigarh (no river at the temple); Tirupati (Swarnamukhi "medium" WQI 67.25, 2024 study — not bad on published evidence); Visakhapatnam, Mangalore, Kurukshetra (no usable water-quality data found); Omkareshwar/Maheshwar (Narmada BOD ~1.2, 2014 CPCB — old, flag to re-check); Kolhapur Panchganga (MPCB 2017–19 mostly complying); Sringeri/Tunga, Dharmasthala/Netravati, Srisailam (no station values retrieved); Bodh Gaya/Falgu (seasonal river, no station BOD/FC anywhere), Dwarka Gomti creek, Dakor, Deoghar/Ajay, Tarapith, Somnath/Hiran (upstream BOD 4.8 only, no FC), Gangapur/Bhima, Ranakpur, Palitana, Ambaji, Chidambaram (recent data not retrieved).

### Ranked worst-first (31)

**1. Bhubaneswar — Gangua (Mahanadi tributary/drain) — 320× the FC limit**
- Temple/town: ISKCON Bhubaneswar, IRC Village. River: Gangua.
- Evidence: faecal coliform **160,000 MPN/100 ml** at Rajdhani station, Dec 2023 (DO 1.3, BOD 8.3, non-conforming) — Odisha MPR to NGT OA 673/2018. Max BOD 16.0 (2022) → 18.0 (2023) → 20.0 (2025, Jan–Feb 2026) — Odisha MPR Feb 2026. 10 named drains (Patia 17 MLD, BOD 160; Ghatikia 28.8 MLD, BOD 60) — Odisha MPR Annexure-2.
- Map status: river NOT on map; town NOT on map. Build inside the Mahanadi entry (backlog #11 folds Gangua in) — do not create a separate Gangua river.
- Video angle: "The capital's own drain" — FC 320× the limit, and the water flows on to the Daya and Chilika lake.

**2. Vijayawada — Krishna (main stem) — 320× the FC limit (basin station) — FIGURE UNVERIFIED, see caveat**
- Temple/town: ISKCON Vijayawada. River: Krishna.
- Evidence: faecal coliform **160,000 MPN/100 ml** at Suryapet, 92,000 at Bhadrachalam/Mancherial — **UNVERIFIED: reported as CWC monthly bulletin, Aug 2026, but the bulletin itself could not be retrieved (secondary reporting only, Trity Enviro 26 Oct 2026; see `data/krishna/wq_NOTES.md`). NOT in the Krishna dataset.** CPCB 2022 lists the main stem Priority V on BOD (3.2–3.6) — the FC story is the real one; NIT Warangal 2024 basin study: most urban settlements release untreated sewage directly.
- Map status: river NOT on map; town NOT on map. Build inside the Krishna entry (backlog #6).
- Caveat: the 160,000 reading is a basin station (Suryapet), not Vijayawada town — and CPCB 2024 found the FC median at Vijayawada itself is 14 (clean locally). Pull the Vijayawada station reading before scripting; the Short must not present Suryapet's number as Vijayawada's. **And as of Nov 27, 2026 the 160,000 figure itself is UNVERIFIED (bulletin not retrieved) — do not script on it at all until the CWC bulletin is in hand.** Verified context instead: NWMP Mattepally (Suryapet district) FC median 6 in 2024; worst verified FC in the Krishna dataset is a five-way Karnataka tie at 920.
- Video angle: "The river that gives Hyderabad its drinking water, at 320× the faecal limit upstream." **[HOLD — angle depends on the UNVERIFIED 160,000 figure; do not use until the CWC bulletin is retrieved.]**

**3. Chennai — Cooum + Adyar — 115× the BOD limit**
- Temple/town: ISKCON Chennai, Injambakkam (coastal). Rivers: Cooum, Adyar.
- Evidence: Cooum max BOD **345.0 mg/L**, Adyar **40.0 mg/L**, both Priority I (CPCB 2022). Adyar, Oct 2024 (TNPCB via CPCB reply to NGT OA 46/2025): FC 1,026 MPN/100 ml, **DO nil**, BOD 30, COD 136; fish kill at Adyar Eco-Park, June 2024.
- Map status: rivers NOT on map; town NOT on map. River backlog second wave already lists Cooum & Adyar as a city-rivers mini-batch.
- Caveat: temple is on the coast ~8–12 km from the river mouths, not on either bank — say so in the Short.
- Video angle: "India's most polluted urban river stretch" — Cooum at 345 mg/L BOD is 115× the bathing limit.

**4. Dakshineswar (+ Kalighat) — Hooghly (Ganga) — 91× the FC limit**
- Temple/town: Dakshineswar Kali Temple (+ Kalighat), Kolkata. River: Hooghly.
- Evidence: Hooghly at Dakshineswar — BOD 2.62 mg/L (passes) but FC **45,458 MPN/100 ml** (2025; Ganga dataset, Gyaan Ganga/CPCB NWMP) — **91× the bathing limit**. Nearby: Shivpur (Howrah) FC 29,541; Serampore FC 24,616 (2025). Kalighat has no dedicated station; Dakshineswar/Howrah are the nearest readings.
- Map status: river live on the map; town Kolkata on the map; WQ stations live. Missing: the temple layer, and a Kalighat-specific station.
- Video angle: "The Ganga at Kolkata passes the BOD test and fails the germ test 91 times over — at the ghats where thousands bathe." The invisible-pollution story: why BOD alone misleads.

**5. Gorakhpur — Rapti (Ghaghara tributary) — ~87× the FC limit**
- Temple/town: ISKCON Gorakhpur. River: Rapti.
- Evidence: UPPCB monthly monitoring 2022: downstream of Gorakhpur **avg BOD 32.5 mg/L (range 24–40), avg FC 43,250 (up to 48,000)**; Domingarh avg BOD 21.5 mg/L, avg FC 29,500; class "Below E". NGT imposed ₹120 crore compensation on UP (13 Sept 2022, OA 116/2014) for 55 MLD sewage. Jan 2026 UPPCB sheet still BOD 16.0–18.0.
- Map status: river NOT on map; town NOT on map. River backlog files the Ghaghara inside the Ganga dataset, but Gorakhpur/Rapti data is not there today — needs a Ganga-tributary pass or a Rapti entry.
- Caveat: CPCB 2022 (2019–21 data) gives the Rapti max BOD 6.0, Priority V — sharply at odds with UPPCB's 2022 monthly table. Ranked on the UPPCB FC figure (board data); resolve the discrepancy before scripting. (Re-ranked while merging: the ISKCON pass ranked this 11× on BOD alone; the rule takes the worse of BOD÷3 or FC÷500.)
- Video angle: "₹120 crore fine, river still failing" — fined in 2022, still 5–6× the BOD limit in 2026.

**6. Mumbai (Juhu) — Mithi — 83× the BOD limit**
- Temple/town: ISKCON Juhu, Mumbai. River: Mithi.
- Evidence: Mithi, Powai to Dharavi: BOD **250.0 mg/L**, Priority I (CPCB 2022, via PIB annexure PRID 1848461).
- Map status: river NOT on map; town NOT on map. The Mithi is NOT in the river backlog — a Mithi build is a new river entry.
- Caveat: temple is on the Juhu coast, ~10 km from the Mithi's mouth at Mahim Bay — say so in the Short.
- Video angle: "Mumbai's river is 83× the limit — and it flows past the city's most famous temple town."

**7. Salem — Vasishta + Thirumanimuthar (Cauvery tributaries) — 77× the BOD limit**
- Temple/town: ISKCON Salem. Rivers: Vasishta, Thirumanimuthar.
- Evidence: Vasishta max BOD **230.0 mg/L**, Thirumanimuthar **56.0 mg/L**, both Priority I (CPCB 2022, via TN statement citing CPCB 2022). Sarabanga at Edapadi (same area): BOD 36 rising to 80 in 2024, Priority I (Neer Vazhvu atlas, CPCB Oct 2025).
- Map status: rivers NOT on map as entries. Town name appears in the Cauvery dataset's population file (basin town) — builder must confirm whether tributary WQ/drains/STPs are actually in the in-progress Cauvery dataset. Fold into Cauvery (river backlog folds Sarabanga in; Vasishta/Thirumanimuthar belong there too).
- Video angle: "Two rivers, one city, both Priority I" — the only temple town in this file with two Priority-I rivers.

**8. Nagpur — Nag — 72× the BOD limit (academic)**
- Temple/town: ISKCON Nagpur, Khamla. River: Nag.
- Evidence: BOD up to **216.28 mg/L** at Yashwant Stadium, WQI up to 6,440 ("unfit for all practical uses") — Feb 2023 pre-monsoon sampling, 9 stations (Bramhankar et al., Applied Water Science, Springer, 2026). Cause: untreated municipal sewage + industrial effluent.
- Map status: river NOT on map; town NOT on map. The Nag is NOT in the river backlog — new small river entry (pairs with a city-rivers batch).
- Caveat: headline number is academic (peer-reviewed 2026), not a CPCB station figure — quote it as the study's finding.
- Video angle: "The river Nagpur turned into a sewer" — BOD 216 in the city centre.

**9. Mathura (Shri Krishna Janmabhoomi) — Yamuna — ~57× the FC limit**
- Temple/town: Shri Krishna Janmabhoomi, Mathura. River: Yamuna.
- Evidence: Yamuna at Mathura — Vishram Ghat BOD **11.9 mg/L**, FC **26,167 MPN/100 ml**; Mathura U/S (Gau Ghat) BOD 11.5, FC 24,250; Mathura D/S (Shamshan Ghat) BOD 12.7, FC 28,417 (2025; Rajya Sabha Unstarred Q.2649, 16.03.2026 annexure — Yamuna water quality 2021–2025). BOD ~4× the bathing limit, FC ~57×. The birthplace of Krishna, on a river where devotees bathe at Vishram Ghat.
- Map status: river live on the map; town on the map; WQ stations live. Missing: the temple layer, and Yamuna plant cards have no accountability sections (no named operator, no annual budget, no party lines — unlike Ganga).
- Video angle: "Krishna was born on this river's bank — devotees bathe in water with 26,000 faecal coliform." Show Vishram Ghat readings vs the 500 limit, then who treats Mathura's sewage and whether it works.

**10. Noida — Hindon — 42× the BOD limit**
- Temple/town: ISKCON Noida, Sector 33. River: Hindon.
- Evidence: Hindon BOD **54–126 mg/L**, DO zero in most parts (CPCB reply to NGT OA 1338/2024). ~943 MLD domestic sewage + 72,170 KLD industrial effluent; >220 MLD untreated (river backlog #1).
- Map status: river NOT on map. Town "Noida" IS in the Yamuna dataset — but that is the Yamuna town entry, not Hindon data. Hindon is river backlog #1 (build next after Cauvery, Sprint A).
- Video angle: "Delhi-NCR's other river" — the worst-BOD river in the country, past Noida's doorstep.

**11. Guwahati (Kamakhya + ISKCON) — Bharalu + Brahmaputra — 17× the BOD limit**
- Temple/town: Kamakhya Shakti Peetha (Nilachal Hill) + ISKCON Guwahati. Rivers: Bharalu (city drain-river), Brahmaputra.
- Evidence: Bharalu BOD **52.0 mg/L**, Priority I; Borsola 34.0, Silsako 34.0, both Priority I (CPCB 2022). Guwahati generates ~154 MLD sewage with effectively no citywide sewerage or functional STPs. Bharalu near Pragjyotish College: BOD 38.0, DO nil, July 2020 (Assam MPR, NGT OA 673/2018). IIT Guwahati 2025–26: BOD₅ 83.62 ± 36.40 mg/L at sewage discharge points. PCBA data via a Guwahati case study puts Bharalu BOD up to 65 and FC 240,000 — second-hand, noted here, NOT used for the ranking.
- Map status: rivers NOT on map; town NOT on map. Build inside the Brahmaputra entry (backlog #7 folds Bharalu/Borsola/Silsako in as Guwahati urban drains); build as an honest-gaps dataset — the absence of Guwahati sewerage IS the finding. Kamakhya sits on Nilachal Hill above the river; the Ambubachi Mela draws lakhs.
- Video angle: "The city with no sewerage" — at the feet of Kamakhya, one of the most powerful Shakti Peethas; "India's largest river by discharge, and its biggest northeastern city treats almost none of its sewage."

**12. Mirzapur (Vindhyavasini) — Ganga — ~16× the FC limit**
- Temple/town: Vindhyavasini Shakti Peetha, Vindhyachal, Mirzapur. River: Ganga.
- Evidence: Ganga at Mirzapur — D/S BOD **3.63 mg/L**, FC **7,779 MPN/100 ml** (2025; Ganga dataset); U/S Vindhyachal BOD 2.6, FC 870. The river passes the bathing limit upstream of the town and fails ~16× on faecal coliform downstream of it.
- Map status: river live on the map; town on the map; WQ stations live. Missing: the temple layer only.
- Video angle: "The river is bathable above Vindhyachal and 16× over the germ limit below it — what Mirzapur puts in between." A clean before/after in one town.

**13. Indore — Khan (Kshipra tributary) — ~15× the BOD limit**
- Temple/town: ISKCON Indore. River: Khan.
- Evidence: Khan, Indore to Sanwer: max BOD **46.0 mg/L**, Priority I (CPCB 2022, Table 17). Stations: Kabit Khedi 40.0, Sakkar Khadi 46.0, Sanwer 36.0.
- Map status: river NOT on map; town NOT on map. Fold into the Chambal entry (backlog #4 folds the Khan in).
- Video angle: "India's cleanest city, its dirtiest river" — Indore tops Swachh Survekshan while the Khan runs 15× the limit.

**14. Pune — Mula + Mutha — ~14× the BOD limit**
- Temple/town: ISKCON Pune, Katraj–Kondhwa Road. Rivers: Mula, Mutha.
- Evidence: Mula BOD **33–35 mg/L**, Priority I; Mutha BOD **5.0–42.5 mg/L**, Priority I (CPCB 2022). CPCB reply in NGT OA 214/2024 (Mula fish kill, Sept 2024): both 2023 NWMP locations failed bathing criteria for DO and BOD.
- Map status: rivers NOT on map; town NOT on map. NOT in the river backlog — builder to decide: fold into Krishna/Bhima (backlog #6) or stand alone.
- Video angle: "The river that dies inside the city" — clean at Khadakwasla dam, 14× the limit leaving Pune; dead fish in the Mula, Sept 2024.

**15. Ujjain (Mahakaleshwar + ISKCON) — Shipra/Kshipra — ~13× the BOD limit**
- Temple/town: Mahakaleshwar Jyotirlinga + ISKCON Ujjain. River: Shipra (Kshipra, Chambal tributary).
- Evidence: CPCB Priority I, BOD 4–38 (max 38). MPPCB Aug 2026: BOD **7 mg/L**, FC **920** at Siddhavat Ghat; July 2026 total coliform 28,000 (Dainik Bhaskar English, Oct 2026, citing MPPCB). 2023 study: BOD 2.7–10.5 at Ram Ghat/Triveni/Siddhwat/Gau Ghat. ISKCON pass stations: Siddhawat 18.0, Ramghat 12.8, Gaughat 9.0, Triveni Sangam 7.0 (CPCB 2022). About 110 MLD of Ujjain wastewater is generated and roughly half is discharged directly into the river (IJSART review, Aug 2024). Next Simhastha (Kumbh) is 2028.
- Map status: river NOT on map; town NOT on map. Missing: everything (drains, STPs, WQ, population). Build via the Chambal entry (river backlog #4 — Shipra/Kshipra and Khan are its tributaries).
- Video angle: "One of the 12 Jyotirlingas, one of the 4 Kumbh cities — and its river is Priority I. Simhastha 2028 is coming; will the Shipra be bathable?" The ₹18 cr (2014) + ₹436 cr (2017) + ₹92 cr (2023) already spent, and the drains still flowing in.

**16. Agra (Mankameshwar) — Yamuna — ~12× the FC limit**
- Temple/town: Mankameshwar, Agra. River: Yamuna.
- Evidence: Yamuna at Agra — U/S BOD **8.1 mg/L**, FC 3,633; D/S BOD **8.9**, FC 5,833 (2025; Rajya Sabha Q.2649 annexure). BOD ~3× the limit, FC ~12×. Mankameshwar, one of Agra's oldest Shiva temples, sits on the Yamuna bank; the Taj Mahal shares the same stretch.
- Map status: river live on the map; town on the map; WQ stations live. Missing: the temple layer, and Yamuna plant accountability sections.
- Video angle: "The Yamuna at Agra fails at the temple ghat and at the Taj — same river, same sewage." A two-landmark, one-river short.

**17. Siliguri — Mahananda — ~10× the BOD limit**
- Temple/town: ISKCON Siliguri. River: Mahananda.
- Evidence: max BOD **31 mg/L**, Priority I along Siliguri (CPCB 2022, via Lok Sabha Q. 2610, 16.03.2023). 2018 assessment: 6.5–25, Priority II — it got worse. 2026 WQI study: "medium" to "very poor" by season/discharge point.
- Map status: river NOT on map; town NOT on map. NOT in the river backlog — new river entry (Ganga tributary, but the Siliguri stretch is a distinct town story).
- Video angle: "North Bengal's drinking-water river, 10× the limit."

**18. Ayodhya (Ram Mandir) — Sarayu — ~9× the FC limit (old reading)**
- Temple/town: Ram Mandir, Ayodhya. River: Sarayu (Saryu).
- Evidence: Sarayu at Ayodhya — BOD **2.6 U/S, 2.8 D/S** mg/L, DO 8.6 (URMP 2023, UPPCB data) — just inside the limit; but FC **4,600 MPN/100 ml** at the main bathing ghat (CPCB 2009) and total coliform ~7,108 (UPPCB 2018). UP JJM portal (June 2026): Ayodhya's 12 MLD and 6 MLD STPs report effluent FC 5,400 against a 1,000 design standard (only the 33 MLD plant reports FC 33).
- Map status: river NOT on map (Sarayu/Ghaghara belongs in a Ganga-tributaries pass — not split out in the river backlog). Town NOT on the map. Missing: everything; the UP JJM portal has STP/drain tables to mine.
- Caveat: the FC reading is old (2009) — a fresh bathing-ghat FC series is needed before scripting.
- Video angle: "The Ram Mandir's river looks fine on oxygen — but two of Ayodhya's three sewage plants discharge germs at 5× their own standard." The new-temple, new-city, old-sewage story.

**19. Patna Sahib — Ganga — ~9× the FC limit**
- Temple/town: Takht Sri Harmandir Sahib (Patna Sahib), Patna. River: Ganga.
- Evidence: Ganga at Patna — BOD 1.45–1.79 (passes) but FC **2,565–4,459 MPN/100 ml** across seven Patna stations (2025; Ganga dataset) — 5–9× the bathing limit. Guru Gobind Singh's birthplace sits on a river that looks clean on BOD and fails on bacteria, like Kolkata.
- Map status: river live on the map; town on the map; WQ stations live. Missing: the temple layer only.
- Video angle: "Guru Gobind Singh was born on this bank — the Ganga here passes one test and fails the germ test 9 times over." Pairs with the Dakshineswar entry as the "BOD passes, FC fails" pattern.

**20. Madurai (Meenakshi) — Vaigai — 7.5× the BOD limit**
- Temple/town: Meenakshi Sundareswarar, Madurai. River: Vaigai.
- Evidence: 2025 academic study (Aug 2015 vs Aug 2025): BOD **4.5–22.5 mg/L** in 2025, still above safe levels downstream (2015 was worse: BOD 24–32, DO 0.9–1.5; 2025 DO 4.3–9.6). CPCB lists the Vaigai along Madurai at BOD >6. TNPCB bulletin 2018: Vaigai BOD 6.3, "Not satisfactory". A Madurai Nature Cultural Foundation survey found 28 of 36 samples in the worst ('E') class (NGO source).
- Map status: river NOT on map (Vaigai is river-backlog #18, deprioritised — thin per-drain data). Town NOT on the map. Missing: everything; per-drain/per-plant data is thin.
- Caveat: the river is seasonal and runs dry for much of its length — say so in the video. Note: the ISKCON pass had this as unranked Tier B (no station BOD found); the 2025 study supplies the number, so it is ranked here.
- Video angle: "Madurai's goddess sits on a river that was nearly dead in 2015 (DO under 1.5) — it has improved, but the downstream stretch still fails. What changed, and what didn't?" A rare improvement story with the receipts.

**21. Vadodara — Vishwamitri — 7× the BOD limit (improving)**
- Temple/town: ISKCON Vadodara, Gotri Road. River: Vishwamitri.
- Evidence: BOD **6–21 mg/L**, Priority II (CPCB 2022). Improvement reported Oct 2025: BOD down from over 30 mg/L (2018) to **8 mg/L** after ~1.7 crore litres/day of sewage was stopped (CPCB figure via press, Nov 2026) — still ~3× the limit, 12 discharge points still targeted.
- Map status: river NOT on map; town NOT on map. NOT in the river backlog — small new entry (pairs with the Mahi build, backlog #14).
- Video angle: "The river that is actually getting better — and still fails" — a verifiable before/after (30+ → 8 mg/L).

**22. Lucknow — Gomti — ~6× the BOD limit**
- Temple/town: ISKCON Lucknow. River: Gomti.
- Evidence: BOD **2.25–17.33 mg/L** (UPPCB action plan, Sitapur–Kaithi). Lucknow: ~546.77 MLD sewage generated, ~880.70 MLD discharged; 28 of 45 drains untapped/partially tapped (~260 MLD). Live drain portal: GH Canal 209.72 MLD, Kukrail 86.72 MLD (partially tapped) (river backlog #2).
- Map status: river NOT on map; town NOT on map. River backlog #2 (Gomti) — Sprint B.
- Video angle: "The riverfront and the sewer" — an 8-km beautified riverfront while the Kukrail and GH Canal drains still flow in.

**23. Raipur — Kharun (Shivnath/Mahanadi tributary) — ~6× the BOD limit (academic)**
- Temple/town: ISKCON Raipur. River: Kharun.
- Evidence: BOD₅ seasonal means **16.2–17.4 mg/L** (2025–26 study, 49 observations/season; NRFHH journal). 2025 Ravishankar University study: all parameters above WHO/UNEP limits, "not safe to use without treatment". Eight big canals carry Raipur's industrial sewage to the river, "almost all… without any treatment" (Patrika 2016, quoted in IOSR-JAC 2019).
- Map status: river NOT on map; town NOT on map. NOT in the river backlog — rides inside the Mahanadi entry (backlog #11; Kharun is a Shivnath tributary in the Mahanadi basin).
- Caveat: no CPCB station figure found (Kharun is NOT in the CPCB 2022 report) — headline number is academic; check the Chhattisgarh MPR for a board figure.
- Video angle: "The river the Smart City forgot" — Raipur's industrial canals, untreated, into the Kharun.

**24. Bithoor — Ganga — ~6× the FC limit**
- Temple/town: Brahmavarta ghat / Valmiki ashram, Bithoor. River: Ganga.
- Evidence: Ganga at Bithoor — BOD **3.31 mg/L**, FC **2,922 MPN/100 ml** (2025; Ganga dataset). Just over the BOD limit, ~6× on FC. Nearby Kanpur bathing ghats: BOD 3.54–3.65, FC 3,422–4,822; Kanpur D/S (Jajmau pumping station) BOD 3.81, FC 47,090.
- Map status: river live on the map; town on the map; WQ station live. Missing: the temple layer only.
- Video angle: "The Ganga at Valmiki's ashram — where the Ramayana was written — carries 6× the safe germ load, and Kanpur's drain makes it 94× just downstream."

**25. Surat — Tapi — ~5× the BOD limit**
- Temple/town: ISKCON Surat. River: Tapi.
- Evidence: Surat stretch BOD averages ~3 mg/L, max **16 mg/L** (river backlog #12). CPCB lists the Surat-city stretch as polluted; NGT OA 50/2018.
- Map status: river NOT on map; town NOT on map. River backlog #12 (Tapi).
- Video angle: "The well-run city with a river that still fails" — mildest item on this list; build late.

**26. Pandharpur (Vitthal Rukmini + ISKCON) — Bhima/Chandrabhaga — ~5× the BOD limit**
- Temple/town: Vitthal Rukmini + ISKCON Pandharpur. River: Bhima (Chandrabhaga channel).
- Evidence: Chandrabhaga at Pandharpur — MPCB 2005–06: BOD **7.4–12.0 U/S, 9–14 D/S** of the town; CPCB NWMP 2011: BOD 10.5; CAG audit 2011 lists Chandrabhaga at Pandharpur in the BOD 10–20 class. Near-town stations: Pargaon 8.0, Narsingpur 11.0, Takli 8.5. Downstream corroboration: Bhima at Jewargi (Karnataka) FC 3,900–49,000 (KSPCB 2022–23). Lakhs walk the Wari to Pandharpur twice a year and bathe in this river.
- Map status: river NOT on map; town NOT on map. Missing: everything. Build via the Krishna entry (river backlog #6 — Bhima is its tributary).
- Caveat: the Pandharpur numbers are old — the MPCB *Action Plan for Chandrabhaga 2025* (Pandharpur to Shegaon Dhumala) must be mined for current figures before the video is scripted. Never quote the Pune max (38) for Pandharpur.
- Video angle: "Lakhs of Warkaris walk hundreds of kilometres to bathe in the Chandrabhaga — the river at Pandharpur has carried BOD 3–5× the limit for 20 years." The Wari as the frame, the 2025 action plan as the accountability check.

**27. Alandi–Dehu — Indrayani — ~4× the BOD limit**
- Temple/town: Dnyaneshwar / Tukaram samadhis, Alandi–Dehu. River: Indrayani (Bhima tributary).
- Evidence: CPCB NWMP 2011: BOD **13.0 mg/L**; MPCB Dec 2004: BOD **7.5–22.0** at Alandi ghat. CAG 2011 lists the Indrayani (Alandi to Bhima confluence) among stretches with BOD >6 on all occasions. NGT OA 111/2024 (WZ) is live on the river's toxic foam; thick white foam returned 5 Nov 2026, days before the Sant Dnyaneshwar Sanjeevan Samadhi ceremony (press). A pilgrimage-impact study found 1.75% of Alandi locals and 1.53% at Dehu suffered acute gastroenteritis, worse during pilgrimage periods.
- Map status: river + towns NOT on map. Missing: everything. Fold into the Krishna/Bhima build (Indrayani → Bhima → Krishna).
- Caveat: the BOD numbers are old — the NGT case file is the source for current figures.
- Video angle: "The river of Sant Dnyaneshwar and Sant Tukaram foams white before their own samadhi ceremony — and the NGT is already on the case." The foam is the visual; the NGT docket is the accountability.

**28. Jamshedpur — Subarnarekha — ~3× the BOD limit (metals/fish-kill story)**
- Temple/town: ISKCON Jamshedpur. River: Subarnarekha.
- Evidence: downstream Jamshedpur (Tata Nagar) max BOD **10.0 mg/L**, Priority IV (CPCB 2022). The BOD is mild; the story is metals and fish kills: mass fish kill **1 Apr 2026** at Babudih (NGT application 2026, Pratik Sharma vs State of Jharkhand) and a second in May 2026 (SANDRP review, Nov 2026); 2024 sampling found lead/chromium several times above safe limits, arsenic ~0.24 mg/kg in edible fish (river backlog #10).
- Map status: river NOT on map; town NOT on map. River backlog #10 (Subarnarekha).
- Video angle: "The river that kills its fish" — BOD only 3× the limit, but the fish died twice in two months.

**29. Hyderabad — Musi (Krishna tributary) — ~3× the BOD limit (volume-led)**
- Temple/town: ISKCON Hyderabad, Abids. River: Musi.
- Evidence: Priority I (CPCB 2022). Hyderabad discharges **700–800 MLD of untreated sewage into the Musi daily**; DO 1.28 mg/L at Valigonda, BOD 9 mg/L (state PCB, 2026). Musi rejuvenation Phase 1 approved at **₹7,345.12 crore** (July 2026), target Dec 2027 (river backlog #3).
- Map status: river NOT on map; town NOT on map. River backlog #3 (Musi) — Sprint B.
- Caveat: ranked on BOD multiple only because the BOD figure is mild — the volume (700–800 MLD untreated) is the real severity. No CPCB 2022 max-BOD figure was pulled in this pass; confirm it before scripting.
- Video angle: "₹7,345 crore to fix the river the city uses as a sewer" — the before/after arc the channel can return to.

**30. Ranchi — Subarnarekha — ~2× the BOD limit**
- Temple/town: ISKCON Ranchi. River: Subarnarekha.
- Evidence: Ranchi (Tatisilwai) BOD **5.8 mg/L**, Namkum Road Bridge 6.8 mg/L (CPCB 2022). Same river as Jamshedpur (#28) — the fish kills and metals are downstream.
- Map status: river NOT on map; town NOT on map. River backlog #10 — same river build as Jamshedpur; build once, two Shorts.
- Video angle: "Where the poison starts" — the river leaves Ranchi already failing.

**31. Chitrakoot — Mandakini — ~2× the BOD limit (conflicting readings)**
- Temple/town: Ramghat (Kamadgiri), Chitrakoot. River: Mandakini (Paisuni).
- Evidence: CPCB 2018: Priority V, BOD **5.8 mg/L**; a 2026 study found Ramghat BOD 5.6 and DO as low as 2.4; a 2015 study found faecal coliform higher on Amavasya and called the water "not safe for pilgrims' health". But MPPCB's 2020 monitoring reported BOD <3 (Rajya Sabha Q.1389, 14.03.2022) — the official and academic readings conflict, and the video must say so. A 4.7 MLD STP was built for ₹6.20 cr (same reply). Amavasya bathing at Ramghat draws huge crowds.
- Map status: river NOT on map; town NOT on map. Missing: everything. The MPPCB Mandakini action plan (2019, NGT OA 673/2018) is the source to mine.
- Video angle: "The government says Chitrakoot's river is fine; the researchers say Ramghat's BOD is nearly double the limit — who is right, and what do the Amavasya bathers drink in?" A data-conflict story, honestly framed.

### Tier B — bad river, not ranked (no published station BOD/FC found)

Build the map entry by first finding the board monitoring table (source named in each item). Do not script a Short until a station figure exists.

**B1. Bangalore — Vrishabhavathi (Arkavathi → Cauvery).** NGT suo motu OA 185/2020: the state itself told the Tribunal the river "has become a sewage nallah". CSIR-NEERI (May 2021): treatment capacity 265 MLD working + 80 MLD under construction, "insufficient to treat the domestic waste". No CPCB station BOD — the Vrishabhavathi is NOT in the CPCB 2022 report at all. Map: river/town NOT on map; check whether the in-progress Cauvery dataset contains the Vrishabhavathi/Arkavathi. Angle: "The river Bangalore turned into a sewer."

**B2. Jaipur — Dravyavati.** ₹1,677 crore rejuvenation (47.5 km, 170 MLD STP capacity, 11 STPs, inaugurated 2018) — built because the river had become an untreated-sewage nallah. NIUA 2019 (citing CPCB 2015): Delwas STP bypassed ~30% of sewage, effluent failing standards, faecal coliform above permissible. NGT joint committee (OA 133/2024, Nov 2024): water to Chandlai lake "is polluted"; ~1,255 Sanganer textile units discharge into the river. No published in-river station BOD found. Map: NOT on map; NOT in the river backlog — new small entry. Angle: "₹1,677 crore, and the river is still a drain" — verify current state on the ground first.

**B3. Coimbatore — Noyyal (Cauvery tributary).** CPCB older record: BOD **>26 mg/L** near Tirupur (pre-2022 — do NOT present as current; the Noyyal is NOT in the CPCB 2022 report). Supreme Court, 6 Oct 2009: dyeing effluent made the water "neither fit for irrigation nor potable". TNPCB, Nov 2026: 8 dyeing units shut in Tirupur, effluent TDS 10,500 ppm, CETP power cut. Map: town name appears in the Cauvery dataset's population file, but Noyyal data is unconfirmed — builder to check. Angle: "The river that dyes your clothes and poisons your water."

**B4. Sabarimala (Ayyappa) — Pamba.** The Pamba is a CPCB polluted stretch (KSPCB Revised Action Plan, 15 Feb 2020; KSPCB Sabarimala Consolidated Report 2023-24). Kerala High Court, Nov 2026: a KSPCB inspection found the Pamba STPs need urgent de-sludging, cleaning and repair of all components, and the incinerator needs a comprehensive overhaul; ₹5,000 spot fines for dumping clothes/waste in the river. Pilgrimage-season faecal coliform runs into the tens of thousands per 100 ml (press summaries of KSPCB/independent studies), and DO dips below 3 mg/L at Triveni on the heaviest bathing days. No current station BOD/FC number was retrieved in this pass — the KSPCB Sabarimala report 2023-24 must be mined for it before ranking or scripting. Map: river NOT on map and NOT in the river backlog at all; town NOT on map. Missing: everything, plus the fresh KSPCB numbers. Angle: "Crores of Ayyappa devotees must take a holy dip in the Pamba — while the High Court is fining people ₹5,000 for polluting it and ordering its STPs overhauled." Pilgrimage-season timing makes this urgent now. (Moved here from the ranked list: without a retrieved station number it cannot be ranked on the multiple, per the ranking rule.)

### Rivers this section adds to the river backlog

These rivers appear in the temples list but not in the river backlog above — add them there before building: **Mithi** (Mumbai), **Mahananda** (Siliguri), **Nag** (Nagpur), **Dravyavati** (Jaipur), **Pamba** (Sabarimala), **Sarayu** (Ayodhya — Ganga-tributaries pass), **Mandakini** (Chitrakoot), **Vishwamitri** (Vadodara — pairs with Mahi). Fold-ins to confirm: Gangua → Mahanadi; Kharun → Mahanadi; Bharalu/Borsola/Silsako → Brahmaputra; Khan + Kshipra → Chambal; Bhima + Indrayani → Krishna; Mula–Mutha → Krishna/Bhima or standalone (decide at build time); Vasishta/Thirumanimuthar/Sarabanga/Noyyal → Cauvery (check the in-progress dataset); Rapti → Ganga-tributaries pass or standalone.
