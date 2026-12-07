# Famous Temples & Pilgrimage Places on Rivers — Research Backlog

**Site:** https://india-river-pollution-map.vercel.app · **Repo:** vikasgrp-stack/india-river-pollution-map
**Written:** 27 Nov 2026 · **Status:** research backlog only. Do not edit `app.js`, `index.html`, or any existing river dataset on the strength of this file. Do not edit `INDIA_RIVERS_BACKLOG.md` (a sibling agent owns it).
**Scope:** every faith's major river-side holy places. ISKCON temples are covered separately by a sibling agent (`ISKCON_TEMPLES_BACKLOG.md`); where a place is ISKCON-covered it is noted as such and not re-researched here.

## Standards used throughout

- Bathing-water limits (CPCB): **BOD < 3 mg/L**, **faecal coliform (FC) < 500 MPN/100 ml**. A place is "bad" only if a published reading breaks one of these at or near the temple town.
- CPCB polluted-stretch priority classes: I = BOD > 30, II = 20–30, III = 10–20, IV = 6–10, V = 3–6 mg/L.
- **Every number traces to a named public source.** Where no station data is published for the river near a temple, that is stated plainly and the place is NOT ranked on a guess. Stale numbers are flagged with their year — a 2009 or 2014 reading is not presented as current.
- Map status is checked against the live datasets in this repo (`ganga/`, `yamuna/`, `sabarmati/`, `cauvery/`, `godavari/`), not against memory.

## Verdicts at a glance

- **Ranked (bad river, §B): 14 places** — see `FAMOUS_TEMPLES_RANKED.md` for the ready-to-paste list.
- **Checked, river not bad on current evidence (§C): 12 places** — clean or compliant at the temple town.
- **Checked, no usable water-quality data or no river (§D): 19 places** — short notes only, no backlog item.
- **Already covered / in progress (§A): 10 places** — do not duplicate.

---

## A. Already covered or in progress — do not duplicate

| Place | Town | River | Status |
|---|---|---|---|
| Kashi Vishwanath | Varanasi | Ganga | **Live.** River + town + WQ stations on map. Ganga WQ 2025: U/S Varanasi BOD 2.5, FC 810; D/S (Malviya Bridge) BOD 3.51, FC 7,916. Source: project `ganga/water_quality.csv` (Gyaan Ganga/CPCB NWMP). |
| Sangam / Kumbh | Prayagraj | Ganga + Yamuna | **Live.** Both rivers + town on map. Ganga WQ 2025: Sangam BOD 2.8, FC 1,969. Yamuna WQ 2025: Prayagraj D/S (Balua Ghat) BOD 2.7, FC 2,533. Sources: project `ganga/` + `yamuna/water_quality.csv` (Rajya Sabha Q.2649 annexure). |
| Har Ki Pauri / Kumbh | Haridwar | Ganga | **Live.** BOD 1.9–2.13, FC 124–145 (2025) — within bathing limits. Source: project `ganga/water_quality.csv`. |
| Triveni Ghat / ashrams | Rishikesh | Ganga | **Live.** BOD 1.0, FC 33–38 (2025) — clean. Source: project `ganga/water_quality.csv`. |
| Trimbakeshwar / Ramkund (Kumbh) | Nashik | Godavari | **Being built.** Godavari dataset in progress (sibling agent). CPCB older data: Godavari at Nashik/Ramkund fails bathing criteria. |
| Srirangam (Ranganathaswamy) | Tiruchirappalli | Cauvery | **Being built.** Cauvery dataset in progress. Nearest published station data is **stale (2009)**: Tiruchirapalli BOD 15.7, Trichy Grand Anicut BOD 8.4, DO 3.3 — do not quote as current. Source: CPCB *Status of Water Quality in India* (via project `cauvery/water_quality.csv`). A 2021–22 Kumbakonam–Thanjavur study found the Cauvery/Coleroon "acceptable water quality appropriate for human consumption" (Adv. Bioresearch, Jan 2025). Erode citizen monitoring 2025: BOD 4.2 at Erode (Bharathiar University via nammanadi.org). |
| Kumbakonam temples | Kumbakonam | Cauvery | **Being built.** Same Cauvery dataset; same stale-2009 caveat. See Srirangam row. |
| Thanjavur (Brihadeeswara) | Thanjavur | Cauvery (Vennar) | **Being built.** Same Cauvery dataset. 2021–22 study (above) covers the Kumbakonam–Thanjavur delta. |
| Chidambaram (Nataraja) | Chidambaram | Coleroon (Kollidam) | **Being built** (Cauvery delta). CPCB 2010-era: Coleroon conductivity 16,260 µmhos/cm, DO 2.6 — estuarine/saline signal, not a sewage reading; no recent BOD/FC retrieved. |
| Jambukeswarar (Tiruvanaikovil) | Tiruchirappalli | Cauvery | **Being built.** Same Trichy stretch as Srirangam. |
| Mayapur, Vrindavan | Nadia / Mathura dist. | Ganga / Yamuna | **ISKCON-covered — skip.** Sibling agent's file. Context only: Yamuna at Vrindavan Kesi Ghat BOD 10.9, FC 21,583 (2025, Rajya Sabha Q.2649 annexure). |
| Basara (Gnana Saraswati) | Nirmal dist. | Godavari | **Being built** (Godavari). Nearest reported number: Godavari at Nizamabad FC 160,000 MPN/100 ml (CWC, Aug 2026, via Times of India) — 320× the limit — **UNVERIFIED: same unretrieved CWC bulletin as the Suryapet figure (Nov 27, 2026 Krishna build; see `data/krishna/wq_NOTES.md`). Do not quote until the bulletin is in hand.** |
| Kaleshwaram (Triveni Sangam) | Jayashankar Bhupalpally | Godavari + Pranahita | **Being built** (Godavari). Same CWC Aug 2026 basin FC context as Basara — **also UNVERIFIED, same bulletin.** |

---

## B. Ranked — holy places on dirty rivers (14)

Full entries, evidence, map status and video angles are in `FAMOUS_TEMPLES_RANKED.md`. Summary:

| # | Place | Town | River | Worst published evidence |
|---|---|---|---|---|
| 1 | Shri Krishna Janmabhoomi | Mathura | Yamuna | BOD 11.5–12.7, FC 24,250–28,417 (2025) |
| 2 | Dakshineswar (+ Kalighat) | Kolkata | Hooghly (Ganga) | FC 45,458, BOD 2.62 (2025) |
| 3 | Mahakaleshwar | Ujjain | Shipra (Kshipra) | BOD 7, FC 920 (MPPCB Aug 2026); CPCB Priority I, BOD 4–38 |
| 4 | Vitthal Rukmini | Pandharpur | Bhima (Chandrabhaga) | BOD 9–14 D/S (MPCB 2005–06); 10.5 (CPCB 2011) |
| 5 | Kamakhya | Guwahati | Brahmaputra | Bharalu BOD 38, DO nil (Assam MPR Jul 2020); city ~154 MLD untreated sewage |
| 6 | Sabarimala (Ayyappa) | Pamba | Pamba | Polluted stretch; Kerala HC Nov 2026 KSPCB findings; pilgrimage-season FC in tens of thousands |
| 7 | Meenakshi Sundareswarar | Madurai | Vaigai | BOD 4.5–22.5 (2025 study); 2015 BOD 24–32, DO 0.9–1.5 |
| 8 | Dnyaneshwar / Tukaram samadhis | Alandi–Dehu | Indrayani | BOD 13.0 (CPCB 2011); 7.5–22 at Alandi ghat (MPCB 2004); NGT OA 111/2024 |
| 9 | Mankameshwar | Agra | Yamuna | BOD 8.1–8.9, FC 3,633–5,833 (2025) |
| 10 | Vindhyavasini (Shakti Peetha) | Mirzapur (Vindhyachal) | Ganga | D/S Mirzapur BOD 3.63, FC 7,779 (2025) |
| 11 | Takht Sri Harmandir Sahib (Patna Sahib) | Patna | Ganga | BOD ~1.6, FC 2,565–4,459 (2025) |
| 12 | Brahmavarta ghat / Valmiki ashram | Bithoor | Ganga | BOD 3.31, FC 2,922 (2025) |
| 13 | Ram Mandir | Ayodhya | Sarayu (Saryu) | BOD 2.6–2.8 (2023); FC 4,600 at bathing ghat (CPCB 2009); TC ~7,108 (UPPCB 2018) |
| 14 | Ramghat (Kamadgiri) | Chitrakoot | Mandakini (Paisuni) | BOD 5.8 (CPCB 2018); Ramghat BOD 5.6 (2026 study); MPPCB 2020 said <3 — conflicting |

---

## C. Checked — river NOT bad on current evidence (not ranked)

### C1. Badrinath — Alaknanda (Ganga headwater)
- **River at the temple: clean.** Alaknanda at Badrinath: BOD 1.0, FC 1.8 (2025). Source: project `ganga/water_quality.csv` (Gyaan Ganga/CPCB NWMP).
- **But the town's own STPs fail catastrophically** — worth an accountability note, not a bad-river ranking: Badrinath 0.01 MLD STP effluent BOD **1,237 mg/L**, FC **2.7×10¹¹ MPN/100 ml**; 0.26 MLD plant BOD 196, FC 1.7×10⁷; 1.0 MLD plant FC 1.1×10⁶ — all fail NGT norms (CPCB NGRBA report, Apr–Jul 2023, via project `ganga/stp_accountability.csv`; project cost ₹18.23 cr, operator Uttarakhand Peyjal Nigam).
- **Map status:** WQ station IS in the Ganga dataset; all three STP rows ARE in the Ganga dataset (town-centroid coords). **Town Badrinath is NOT in `ganga/people.csv`** — adding the town is a small gap-fill, not a river build.

### C2. Kedarnath — Mandakini (Ganga headwater)
- **River clean.** Mandakini at Kedarnath: BOD 1.0, FC 1.8 (2025). Source: project `ganga/water_quality.csv`.
- **Map status:** station IS in the Ganga dataset; town Kedarnath is NOT in `ganga/people.csv`. Gap-fill only.

### C3. Gangotri — Bhagirathi (Ganga source)
- **River clean.** Bhagirathi at Gangotri: BOD 1.0, FC 1.8 (2025). Source: project `ganga/water_quality.csv`.
- **Map status:** station IS in the Ganga dataset; town Gangotri is NOT in `ganga/people.csv`. Gap-fill only.

### C4. Yamunotri — Yamuna (source)
- **River clean.** Yamunotri: BOD 1.0, FC 2.0 (2025). Source: Rajya Sabha Unstarred Q.2649 (16.03.2026) annexure, via project `yamuna/water_quality.csv`.
- **Map status:** river live, town IS on the Yamuna map, station IS in the dataset. Nothing to add.

### C5. Omkareshwar (Jyotirlinga) — Narmada
- **River at the temple meets bathing BOD on published data.** CPCB 2014: Narmada D/S Omkareshwar BOD mean 1.2 (max 1.8), FC mean 4; Maheshwar (C6) BOD mean 1.2 (max 1.5), FC mean 127 (max 210). MPPCB May 2018 Narmada WQI report: BOD 0.9–2.0 across Narmada stations. A 2017–18 Omkareshwar case study says water quality is deteriorating and parameters exceed limits (no numbers in the abstract) — the station data above is the harder evidence, but it is **old (2014/2018)** and should be re-checked before anyone claims the river is clean. Narmada is river-backlog #8, so the river build will refresh this.
- **Map status:** river NOT on map; town NOT on map. No temple backlog item — the Narmada build carries it.

### C6. Maheshwar (Ahilya Bai Holkar ghats) — Narmada
- Same evidence as C5 (CPCB 2014: BOD mean 1.2, FC mean 127). Not ranked. Narmada backlog #8.

### C7. Mahalakshmi — Kolhapur, Panchganga
- **River mostly complies at Kolhapur on MPCB's own tables.** MPCB Priority-V action plan (2019): U/S Kolhapur BOD 2.0–2.6, FC 2–17; D/S Kolhapur BOD 2.0–2.8, FC up to 23 (2017–19) — "Complying" in almost every month. NGT OA 988/2018 record: Kolhapur generates 96 MLD sewage, 90 MLD treated. The Panchganga's problem is sugar-industry load and the Jayanti nallah, not temple bathing water at the town's stations. **Not ranked** — the honest finding is that the published board data does not support a "dirty river at the temple" claim. Re-check with post-2019 MPCB data before any video says otherwise.
- **Map status:** river NOT on map (Panchganga is a Krishna tributary — fold into Krishna backlog #6); town NOT on map.

### C8. Sringeri Sharada Peetham — Tunga
- **River complies at the nearest downstream station.** KSPCB 2022–23: Tunga D/S Shimoga BOD 2.5–3.0, FC 70–94. (2019–20 was worse: BOD 3–4, FC 1,100–7,000 — FC failed then; it has improved since.) Sringeri is upstream of Shimoga, in the hills, with less load. Not ranked.
- **Map status:** river NOT on map (Tunga → Tungabhadra → Krishna backlog #6); town NOT on map.

### C9. Dharmasthala (Manjunatha) — Netravati; Kukke Subramanya — Kumaradhara
- **River at/near the limit, FC passes.** KSPCB 2022–23: Netravati U/S Uppinangady BOD 3, FC 22–47; Thumbe intake BOD 2, FC 20–40. Kumaradhara (Kukke) BOD 2, FC 68–78. A 2008 study found coliform (MPN) above tolerable limits at almost all Netravati stations — stale, superseded by the 2022–23 board data. Not ranked (borderline-clean).
- **Map status:** rivers NOT on map (Netravati/Kumaradhara not in the river backlog — would need a new small entry if ever built); towns NOT on map.

### C10. Bhimashankar (Jyotirlinga) — Bhima (origin)
- **Clean at the source; dirty downstream.** The Bhima rises at Bhimashankar in forested hills — no town load at the temple. The same river fails badly downstream at Pandharpur (ranked #4). Not a separate item; the Pandharpur entry carries the Bhima story.
- **Map status:** river NOT on map (Bhima → Krishna backlog #6).

### C11. Kanaka Durga — Vijayawada, Krishna
- **Mixed evidence — not ranked.** CPCB NWMP 2024: Krishna at Vijayawada town FC median 14 (min 9, max 21), i.e. within the 500 limit. Telangana PCB 2026: Krishna BOD 3.6 mg/L between Gadwal bridge and Wadapally — just over the 3 limit. But CWC Aug 2026 reportedly found FC **160,000 at Suryapet** (upstream, same river) and 92,000 at Bhadrachalam/Mancherial (Godavari) — **UNVERIFIED: the bulletin itself could not be retrieved (Nov 27, 2026 Krishna build; secondary reporting only — see `data/krishna/wq_NOTES.md`). Do not quote either figure.** A Vijayawada bathing-ghat FC series is needed before ranking; do not present the Suryapet number as a Vijayawada number.
- **Map status:** river NOT on map (Krishna backlog #6); town NOT on map.

### C12. Mallikarjuna (Jyotirlinga) — Srisailam, Krishna
- **No Srisailam-specific numbers retrieved.** A CPCB station "Krishna D/S of Srisailam" (stn 3083) exists but its values were not obtained in this pass. Basin context only: CWC Aug 2026 FC 160,000 at Suryapet (**UNVERIFIED — bulletin not retrieved, Nov 27, 2026; see `data/krishna/wq_NOTES.md`**); NIT Warangal 2024 basin study — "most urban settlements along the Krishna release untreated sewage directly into the river". The temple sits on the Srisailam reservoir (impounded Krishna), not on a free-flowing town stretch. **Not ranked** — the Krishna build must pull stn 3083 values first.
- **Map status:** river NOT on map (Krishna backlog #6); town NOT on map.

---

## D. Checked — no usable water-quality data, or no river (not ranked)

### D1. Somnath (Jyotirlinga) — Hiran, Veraval
- Weak evidence only: a 2022–23 academic study at Umrethi (upstream of Somnath) found BOD mean 4.8 (pre-monsoon 5.41, monsoon 4.25, post-monsoon 4.80) and called the Hiran "moderately polluted" — but there is **no FC data and no station at Somnath town itself**. Not ranked; the builder would need a Somnath-town station. Source: Int. J. Advanced Academic Studies 2024; 6(5): 144–146.
- Map status: river NOT on map (Hiran not in river backlog); town NOT on map.

### D2. Tirupati (Venkateswara) — Swarnamukhi
- **No surface-water station data found.** Best available: E3S Web of Conferences 2024 WQI study at Chandragiri/Tirupati (winter, 7 locations) — average NSF WQI 67.25, "medium" quality. CPCB NWMP 2024 groundwater borewell near the Swarnamukhi at Srikalahasti: BOD 1.0, FC 1.8 — **groundwater, not river water**, so it says nothing about the river. Not ranked.
- Map status: river NOT on map (Swarnamukhi not in river backlog); town NOT on map.

### D3. Kanchipuram (Kamakshi / Ekambareswarar) — Vegavathi / Palar
- Borderline only: TNPCB Water Quality Bulletin 2018 — Palar DO 6.3, BOD 4.4, FC <1.8, TC 230, WQI "Not satisfactory". FC passes; BOD mildly fails. The famous tannery/chromium story (Supreme Court 1996, *Vellore Citizens Welfare Forum*; ~38 MLD tannery effluent; 35,000 ha farmland affected) is centred on **Vellore/Ambur/Ranipet downstream**, not at Kanchipuram. Not ranked.
- Map status: river NOT on map (Palar not in river backlog); town NOT on map.

### D4. Bodh Gaya (Mahabodhi) — Falgu (Niranjana)
- **No usable station BOD/FC found.** The Falgu is seasonal — mostly dry sand for much of the year. BSPCB's Ganga conservation plan notes the Falgu (Niranjana + Mohana join below Bodh Gaya) and Vishnupad temple at Gaya, but publishes no Falgu WQ numbers. A petition reported drain effluents entering the Falgu riverbed at 24 points (Times of India, via India Environment Portal), and foam on the Falgu at Bodh Gaya was filmed in July 2026 (social media — unverified, no lab data). A Mar 2026 academic study (JATIR) assesses WQI/heavy metals but no BOD/FC figures were retrieved. **Not ranked — this is a data gap, not a clean bill.**
- Map status: river NOT on map (Falgu not in river backlog; it joins the Punpun, a Ganga tributary — would need a new small entry); town NOT on map (Gaya/Bodh Gaya absent from `ganga/people.csv`).

### D5. Dwarka (Dwarkadhish) + Nageshwar (Jyotirlinga) — Gomti creek / Arabian Sea
- No water-quality data found for the Gomti creek at Dwarka. The temple town sits on a tidal creek and the sea coast, not a bathing river. Not ranked.
- Map status: river NOT on map; town NOT on map.

### D6. Dakor (Ranchhodrai) — Gomti (Gujarat)
- No water-quality data found for the Gomti river at Dakor. Not ranked.
- Map status: river NOT on map; town NOT on map.

### D7. Vaidyanath (Jyotirlinga) — Deoghar, Ajay river
- Nearest river is the Ajay; **no CPCB/station data for the Deoghar stretch was found in this pass**. Not ranked — data gap.
- Map status: river NOT on map; town NOT on map.

### D8. Tarapith (Shakti Peetha) — Dwarka river (West Bengal)
- CPCB lists the Dwarka (WB) among West Bengal's polluted river stretches (Lok Sabha Unstarred Q.165 annexure, 21.06.2019) but **no BOD/FC value was retrieved in this pass**. Not ranked — data gap.
- Map status: river NOT on map; town NOT on map.

### D9. Gangapur (Dattatreya) — Bhima (Karnataka)
- Strong hint, no Gangapur-specific station: KSPCB 2022–23 — Bhima at the Jewargi town sewage-disposal point FC **3,900–49,000**, BOD 2–4. The Karnataka Bhima is faecally gross even where BOD passes. Gangapur sits on this stretch, but the station is at Jewargi, not Gangapur — **needs a Gangapur-specific check before ranking**. Not ranked.
- Map status: river NOT on map (Bhima → Krishna backlog #6).

### D10. Narsobawadi / Kurundwad / Karad / Sangli (Krishna, Maharashtra)
- Old evidence only: CPCB *Status of Water Quality in India* (2010-era) — "River Krishna does not meet the water quality criteria at Sangli, Krishna Bridge, Karad…, Kurundwad…". **No recent station numbers retrieved.** These towns ride on the Krishna build (backlog #6); not separately ranked. (Narsobawadi/Narsinhwadi is the Krishna–Panchganga confluence; Kurundwad is at the Krishna–Panchganga confluence too.)
- Map status: river NOT on map; towns NOT on map.

### D11. Ranakpur (Jain) — Maghai river
- No water-quality data found. Not ranked. River NOT on map; town NOT on map.

### D12. Palitana (Jain) — Shatrunjaya river
- No water-quality data found. Not ranked. River NOT on map; town NOT on map.

### D13. Amarnath — Lidder / Amaravati stream
- No station data; high-altitude glacial stream with no town sewage load documented. Not applicable, no evidence of pollution. Not ranked.

### D14. Hemkund Sahib (Sikh) — Hemkund lake / Lakshman Ganga stream
- No station data; high-altitude lake/stream, no sewage load documented. Not applicable. Not ranked.

### D15. Vaishno Devi — Banganga (Trikuta stream)
- Seasonal hill stream; no board water-quality data found. Not ranked.

### D16. Amritsar (Golden Temple) — sarovar, no river
- The Golden Temple's holy water is the Amrit Sarovar (temple tank), not a river. **Not applicable.** Not ranked.

### D17. Rameshwaram (Jyotirlinga) — sea
- Sea-front temple (Agni Theertham is the sea); no river at the temple. **Not applicable.** Not ranked.

### D18. Puri (Jagannath) — sea
- Sea-front temple; nearest river Bhargavi is a few km away with no bathing-ghat link to the temple. **Not applicable.** Not ranked.

### D19. Grishneshwar (Jyotirlinga) — no river at site
- Temple near Ellora; no perennial river at the temple site. **Not applicable.** Not ranked.

### D20. Shirdi / Pushkar / Kurukshetra / Konark / Velankanni — no river
- Shirdi: no river at the town. Pushkar: Pushkar lake, no river. Kurukshetra: tanks (Brahma Sarovar), no flowing river. Konark: sea. Velankanni: sea (Vellayar river nearby, no temple bathing link). **Not applicable.** Not ranked.

### D21. Sarnath (Buddhist) — Ganga / Varuna, near Varanasi
- River live and town effectively covered by the Varanasi entry (§A). No separate item.

### D22. Gokul (Krishna) — Yamuna
- Same Yamuna stretch as ranked Mathura (#1) and ISKCON-covered Vrindavan: nearest station Vrindavan Kesi Ghat BOD 10.9, FC 21,583 (2025). Town IS on the Yamuna map. Not separately ranked — the Mathura entry carries this stretch.

### D23. Ambaji (Shakti Peetha) — Saraswati river (Gujarat)
- The Saraswati originates near Ambaji; no water-quality data found for the temple stretch. Not ranked — data gap.

---

## E. Data gaps — places where no usable water-quality data could be found

These are the honest "we don't know" cases. Do not rank them, do not claim them clean, and do not build a video on them until a board station reading exists.

| Place | River | What is missing |
|---|---|---|
| Bodh Gaya | Falgu | Any published BOD/FC station reading for the Falgu at Bodh Gaya/Gaya |
| Dwarka / Nageshwar | Gomti creek | Any WQ reading for the creek |
| Dakor | Gomti (Gujarat) | Any WQ reading |
| Vaidyanath, Deoghar | Ajay | Any station reading for the Deoghar stretch |
| Tarapith | Dwarka (WB) | BOD/FC value (stretch is CPCB-listed, number not retrieved) |
| Srisailam | Krishna | Values for CPCB station "Krishna D/S of Srisailam" (stn 3083) |
| Vijayawada (Kanaka Durga) | Krishna | A bathing-ghat FC series at the Prakasam Barrage ghats (town station 2024 reads clean; upstream Suryapet is *reported* at 160,000 — **UNVERIFIED, bulletin not retrieved** — so the gap is not yet a verified story) |
| Tirupati | Swarnamukhi | Any surface-water station reading (only a 2024 WQI study and groundwater data exist) |
| Somnath | Hiran | FC data + a station at Somnath town (only an upstream 2022–23 BOD study exists) |
| Gangapur | Bhima | A Gangapur-specific station (Jewargi FC 3,900–49,000 is nearby, not at Gangapur) |
| Ranakpur / Palitana | Maghai / Shatrunjaya | Any WQ reading |
| Ambaji | Saraswati (Gujarat) | Any WQ reading for the temple stretch |
| Chidambaram | Coleroon | Any recent BOD/FC (only 2010-era conductivity/DO) |
| Pamba / Sabarimala | Pamba | **Current station BOD/FC numbers** — the KSPCB *Sabarimala Consolidated Report 2023-24* (28 May 2024) and the *Revised Action Plan of polluted river stretch of Pamba* (15 Feb 2020) exist and must be mined; the ranked entry currently rests on polluted-stretch status + Nov 2026 HC/KSPCB findings + older coliform studies |
| Pandharpur | Bhima (Chandrabhaga) | Current station figures — the MPCB *Action Plan for Chandrabhaga 2025* (Pandharpur to Shegaon Dhumala) exists and must be mined; the ranked entry currently rests on 2005–06 MPCB + 2011 CPCB numbers |
| Srirangam / Kumbakonam / Thanjavur | Cauvery | Fresh TN-side station data — the in-progress Cauvery dataset's Tamil Nadu stations are 2009; TNPCB's stretch-wise series stops Dec 2023 (per Neer Vazhvu Cauvery atlas) |

---

## Sources consulted (27 Nov 2026)

- Project datasets in this repo: `ganga/water_quality.csv`, `ganga/stp_accountability.csv`, `ganga/people.csv`; `yamuna/water_quality.csv`, `yamuna/people.csv`; `sabarmati/water_quality.csv`; `cauvery/water_quality.csv` (in progress); `INDIA_RIVERS_BACKLOG.md` (river statuses, Chambal/Narmada/Krishna/Brahmaputra/Vaigai entries).
- Rajya Sabha Unstarred Q.2649 (16.03.2026) annexure — Water Quality Data of River Yamuna 2021–2025 (via project Yamuna dataset).
- CPCB NWMP 2024 — River physico-chemical + bacteriological data (cpcb.gov.in/wqm/2024): Krishna at Vijayawada FC median 14; Godavari/Krishna basin tables.
- CPCB *Status of Water Quality in India* (2010-era) — Cauvery (Trichy BOD 15.7, Erode 17.0, Grand Anicut 8.4), Krishna (Sangli/Karad/Kurundwad non-compliant), Vaigai, Coleroon, Chandrabhaga (BOD 10.5).
- CWC monthly water-quality bulletins, Aug 2026 (via Times of India / NewsPoint, Oct 2026): Krishna at Suryapet FC 160,000; Godavari at Mulugu/Nizamabad FC 160,000; Bhadrachalam/Mancherial FC 92,000. **UNVERIFIED: bulletin itself not retrieved, Nov 27, 2026 Krishna build; see `data/krishna/wq_NOTES.md`.**
- Telangana PCB BOD report 2026 (via Hyderabad Mail, Nov 2026): Krishna BOD 3.6 Gadwal–Wadapally; Manjeera BOD 12; Musi BOD 9.
- MPPCB / Dainik Bhaskar English (Oct 2026): Shipra at Siddhavat Ghat, Ujjain — FC 920, BOD 7 mg/L (Aug 2026); July 2026 total coliform 28,000. Madhya Bharti J. Science 2023 (Shipra BOD 2.7–10.5). IJSART review Aug 2024 (Ujjain ~110 MLD wastewater, ~half direct to river).
- MPCB: Chandrabhaga (Bhima) station data 2005–06 (BOD 7.4–12 U/S, 9–14 D/S Pandharpur); *Action Plan for Clean-up of Polluted Stretch of Chandrabhaga River 2025*; Panchganga Priority-V action plan 2019 (Kolhapur BOD 2.0–2.8, FC ≤23, 2017–19); NGT OA 988/2018 record (Kolhapur 96 MLD sewage, 90 MLD treated).
- CAG audit report (Maharashtra, 2011): Indrayani Alandi–Bhima confluence and Chandrabhaga at Pandharpur among stretches with BOD >6 on all occasions. CPCB NWMP 2011: Indrayani BOD 13.0. MPCB Pune / Wilbur Smith Alandi concept plan (MPCB Dec 2004): Indrayani at Alandi ghat BOD 7.5–22.0. NGT OA 111/2024 (WZ) — Indrayani toxic foam; foam returned 5 Nov 2026 (NN360 News).
- Assam MPR July 2020 (NGT OA 673/2018, nmcg.nic.in): Bharalu near Pragjyotish College BOD 38.0, DO nil. Dialogue Earth (2021): FC high at Pandu (Brahmaputra) on 4 occasions in 2017 (PCBA data). PCBA via Guwahati case study: Bharalu BOD up to 65, FC 240,000 (secondary source — flagged).
- KSPCB: *Revised Action Plan of polluted river stretch of Pamba* (15 Feb 2020); *Sabarimala Consolidated Report 2023-24* (28 May 2024); Kerala HC proceedings Nov 2026 (PTI via The Samaja / The420): KSPCB inspection — Pamba STPs need urgent de-sludging/cleaning/repair, incinerator overhaul; ₹5,000 spot fines for dumping clothes/waste. Kerala Assembly environment committee review, Nov 2026 (Urban Acres): high coliform flagged. NIT Calicut study: Pamba BOD/FC "dangerously above tolerance" post-monsoon. 2000 Pamba study: coliform up to 46,000 MPN/100 ml (stale).
- IJRSR (2025): Vaigai, Madurai — Aug 2015 BOD 24–32, DO 0.9–1.5; Aug 2025 BOD 4.5–22.5, DO 4.3–9.6. TNPCB Water Quality Bulletin 2018: Vaigai BOD 6.3; Palar BOD 4.4, FC <1.8. Madurai Nature Cultural Foundation via Earth5R: 28 of 36 Vaigai samples class 'E' (NGO — flagged).
- UPPCB 2018 (Saryu at Ayodhya): BOD avg 2.95, total coliform avg 7,108. Ayodhya URMP 2023 (NIUA/IndiaRCA): Sarayu BOD 2.6 U/S, 2.8 D/S, DO 8.6, CPCB Category C. CPCB 2009: Saryu at Ayodhya main bathing ghat BOD 3.5, FC 4,600. UP JJM portal (June 2026): Ayodhya STPs — 12 MLD effluent FC 5,400 (design 1,000), 6 MLD effluent FC 5,400, 33 MLD effluent FC 33.
- Rajya Sabha Unstarred Q.1389 (14.03.2022): Mandakini/Chitrakoot CPCB 2018 Priority V BOD 5.8; MPPCB 2020 BOD <3; 4.7 MLD STP, ₹6.20 cr. IJMT 2026: Mandakini Ramghat BOD 5.6. ISCA 2015: FC higher on Amavasya, "not safe for pilgrims' health".
- CPCB 2014 river water data: Narmada D/S Omkareshwar BOD mean 1.2, FC mean 4; Maheshwar BOD mean 1.2, FC mean 127. MPPCB May 2018 Narmada WQI: BOD 0.9–2.0.
- KSPCB Karnataka 2022–23 polluted-stretch data: Tunga D/S Shimoga BOD 2.5–3.0, FC 70–94; Netravati U/S Uppinangady BOD 3, FC 22–47; Kumaradhara BOD 2, FC 68–78; Bhima at Jewargi FC 3,900–49,000, BOD 2–4.
- Int. J. Advanced Academic Studies 2024; 6(5): Hiran at Umrethi BOD mean 4.8 (2022–23).
- E3S Web of Conferences 559 (2024): Swarnamukhi at Chandragiri/Tirupati NSF WQI 67.25 ("medium"). CPCB NWMP 2024 groundwater: borewell near Swarnamukhi at Srikalahasti BOD 1.0, FC 1.8.
- Adv. Bioresearch 16(1), Jan 2025: Cauvery/Coleroon at Kumbakonam–Thanjavur "acceptable water quality" (Jul 2021–Jun 2022). Neer Vazhvu Cauvery Basin (TN) Atlas: TNPCB stretch series stops Dec 2023; Thirumanimutharu (Cauvery tributary, Salem) Priority I, BOD 60 (2022–23) rising to 120 (2024). Nammanadi.org (Bharathiar University, 2025): Cauvery at Erode BOD 4.2.
- Lok Sabha Unstarred Q.165 (21.06.2019) annexure: CPCB 2018 — 351 polluted stretches on 323 rivers, incl. Dwarka (WB).
- BSPCB *Action Plan for Conservation of River Ganga in Bihar*: Falgu (Niranjana + Mohana join below Bodh Gaya); Vishnupad temple on the Falgu at Gaya.
