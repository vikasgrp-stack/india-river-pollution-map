# Betwa — Coverage and Gaps

## Headline totals (all recomputed from the files; see analysis.json)

- **River:** OSM centreline 628.1 km (relation 6100712, Jhirri village, Sehore district, MP → Yamuna confluence near Hamirpur, UP); published 590 km (Wikipedia infobox + NWDA Ken-Betwa link report + WII-GACMC 2025; 232 km MP / 358 km UP) — the +38.1 km gap is flagged in river_NOTES.md, not resolved. The MPPCB Betwa Action Plan (2019) itself says ~654 km.
- **Drains: 13** — 5 measured / 7 estimated / 1 unmeasured; measured 25.30 MLD / 0.18 TPD (25.00 MLD of it is Piliya Nallah's monsoon-maximum storm flow; the 4 Mandideep drains total 0.30 MLD / 0.00 TPD); estimated 32.80 MLD / 8.23 TPD (Vidisha 10.00, Lalitpur 20.00, Hamirpur 2.80); tapped 0 / partial 1 (Jatrapura Nalla) / untapped 12.
- **STPs: 24 rows, 26 physical plants, 126.00 MLD** — 2 operational (48.25 MLD) / 2 under construction (12.10 MLD) / 20 proposed (65.65 MLD); utilised 33.20 MLD = 68.8% of operational capacity; NGT 0 meet / 0 fail / 24 not assessed; MoEFCC same; budgets 1 of 24 disclosed (₹22.00 crore, Vidisha AMRUT whole-town scheme).
- **Water quality: 13 stations** (11 Madhya Pradesh + 2 Uttar Pradesh); worst by BOD BET-13 Hamirpur 3.4 mg/l (2024 annual mean, n=11) — the only station above the 3 mg/l bathing criterion on annual means; worst by FC BET-09 Kanjia road bridge 6,400 MPN/100 ml median (n=4, range 2–350,000); lowest DO BET-05 Vidisha intake well 4.3 mg/l (no station below the 4 mg/l criterion); worst stretch Kanjia road bridge → D/S after mixing of Bais at Vidisha, Priority II (CPCB PRS 2025); no multi-year series anywhere.
- **Towns: 24**, Census 2011 sum 1,255,750; MLAs 24/24 verified (12 distinct constituencies: 7 MP 2023, 5 UP 2022).
- **Corridor population (GHSL 2020): 3,629,202**; WorldPop cross-check COMPUTED 3,587,047 (1.2% below GHSL).
- **Industries: 27 rows**; ZERO carry a published actual discharge figure; no basin total.
- **Drain courses: 0.**

## The story in one line

The smallest river so far, and the most human-scale: one town's five drains, two working plants out of 24 rows, a water-quality contest where the board and the court-appointed inspection disagree — and a headline "improvement" (20.4 → 4.2) that is max-to-max, not mean-to-mean. The wiring text must lead with that, not with a single worst number.

## Verification

`work/verify_betwa.py` exits 0: **80 pass / 0 fail / 2 findings**. Findings (expected, documented): drains town Nayapura has no people.csv row (a village, not a Census town — two Nayapura villages exist in Raisen district); 10 STP towns have no people.csv row (Baldeogarh 71.99 km, Begumganj/Begamganj 47.38 km, Bina 13.63 km, Gairatganj 43.18 km, Khurai, Mauranipur 45.12 km on the Dhasan, Rahatgarh 42.88 km, Tikamgarh — all excluded on distance in people_NOTES.md §3 — plus Baruasagar and Ganj Basoda, which are spelling variants of Barua Sagar and Basoda, both covered).

## Gaps — drains

1. **No named drains** found for Orchha, Bhojpur, Raisen, Jalaun, or the Betwa–Yamuna mouth.
2. **Jhansi's ~1.4 MLD "Babedi Nala" (UPPCB 2019 plan) is unverifiable** — §3.1 could not be retrieved (Docslib JS-gated), and JJM 2026 lists zero Betwa drains for Jhansi (its drains are on the Pahuj tributary). No row built from it.
3. **NGT 2024 suo motu OA number/order date not retrieved**; the order's content is cited via Ground Report (6 Feb 2026).
4. **Kaliasot tributary excluded** (100 MLD is river flow at a bridge, not a drain discharge); **Parichha 3 MLD treated industrial effluent excluded** (no named drain/BOD); **Hamirpur's Pataleshwar Nala (1.40 MLD) is a Yamuna drain, not Betwa** — flagged for the Yamuna worker.
5. **MPPCB plan datasheets carry impossible coordinate seconds** (e.g. 77°53'67.14"E) — those coordinates were discarded, not "corrected", and the drains plotted at town/village points. Drains 1–2 share identical location blocks; Patel Nagar sheet flow (0.05 MLD) vs narrative max (0.4 MLD) recorded.
6. **Piliya Nallah's measured flow is a monsoon maximum** — the measured total (25.30 MLD) is dominated by one wet-weather number; the 4 Mandideep drains total 0.30 MLD.
7. **The 0.03 TPD estimated-total rounding artefact** is recorded in drains_NOTES.md (loads use half-up rounding because Python float round() mis-rounds exact .xx5 cases).

## Gaps — STPs

1. **No compliance evidence at all** — 24/24 ungraded; no per-plant lab value, no inspection date anywhere. Vidisha's MPR "Compliant" and Jhansi's "Not-Achieving" flags are recorded as artefacts, not grades.
2. **23 of 24 budgets undisclosed**; no funds released/utilised or contractor figure is published for any plant. One unused figure flagged: an AMRUT "Sewerage System" Rs 374.41 crore project whose city cannot be identified from the published record (budgets NOTES only).
3. **20 of 24 rows (65.65 MLD) are still proposed**, including all 5 Mandideep plants (10 MLD, DPR approved, SBM 2.0) at the head of the Priority II stretch.
4. **Bhopal's 15 operational STPs (178.53 MLD) + 3 under construction (95 MLD) are excluded as a group** — the biggest open scope item. The city straddles the Betwa/Narmada divide (Kaliasot/Halali → Betwa; Kolar → Narmada) and no per-plant discharge routing is published. The full 15-plant list is in stps_NOTES.md; it needs MPPCB discharge points or a DEM check.
5. **Sagar 43 MLD operational is Ken, not Betwa** (Bewas → Sonar → Ken) — excluded; the file's main trap, same pattern as Khandwa/Tapi.
6. **Unresolved basin-attribution exclusions** (Tarsadi precedent): Chhatarpur 23.4 MLD (2 plants; district split Ken 70% / Dhasan 30%), Ashoknagar 12 MLD, Rath 6.78, Mahoba 10.01, Chirgaon/Baragaon/Ranipur, all 9 Jalaun-district SBM towns (Kalpi excluded positively — it stands on the Yamuna), Sironj, Shamshabad, Obedullaganj (most likely to belong — flag for DEM check first), Chanderi, Mungaoli, Isagarh, Shadora, Garhi/Bada Malhera, Bijawar, Ghuwara. Datia (12 MLD) and Guna (22.25 MLD) excluded as Sindh basin; Sehore, Gotegaon, Bareli, Silwani, Udaipura as Narmada basin; Deori/Rehli/Ajaigarh/Shahgarh/Ratangarh/Sagar Cantt as Ken basin.
7. **Lalitpur town (district HQ) has no STP row anywhere in the UP MPR** — recorded as a gap.
8. **UP rows are Sep 2024 vintage** (no newer UP MPR found on NMCG); MP rows Jul 2026. CPCB 2021 was read via text-fetch cache (cpcb.nic.in unreachable by curl); the MPPCB action plan likewise (no local PDF copy in `raw/`).
9. **Brief corrections — three claims from the backlog brief could NOT be verified and are NOT used as row data:** (a) no Vidisha-specific 2024 NGT order was located; (b) the MPR says Vidisha's AMRUT connections are 18,406 proposed / 18,406 done (balance 0), not "25,000 houses unconnected"; (c) the 22.25 MLD Vidisha plant is listed operational in the Jul 2026 MPR, not "shut for years / often non-functional". All three are recorded as unverified in stps_NOTES.md.
10. **Jhansi conflict (Dasna precedent):** classified operational (22 MLD utilisation published), but the same UP MPR also lists it "commissioned & under trial" and dates it 2024 vs 2021 in Annexure-1 — both recorded as alternates.
11. **Vidisha utilisation discrepancy:** 12.2 MLD reaching the plant (NGT Aug 2024 inspection) vs 11.2 MLD utilised (MP MPR Jul 2026) — two vintages, both recorded; the file uses 11.2 (newer, MPR).

## Gaps — water quality

1. **No multi-year annual-mean series anywhere** — no trend for any station. **NWMP 2023 was NOT retrievable** (CPCB's 2023 PDF timed out on fetch and was not retried) — a 2023 parse is the top follow-up: it would verify the 20.4 max and supply the missing half of a two-year series.
2. **MPPCB Betwa Action Plan PDF not retrievable** (mppcb.mp.gov.in unreachable by download and browser fetch); its two indexed-text figures are quoted in wq_NOTES.md only, unattributed to a sampling point, never in a cell.
3. **PRS 2025 Annexure II is column-shifted**; the five MP 2022–23 maxima are attributed in reading order (30080→3.6, 2119→5, 2124→20.4, 1614→5, 2125→16.8), corroborated by Annexure X and Ground Report for the 20.4.
4. **THE WATER QUALITY CONTEST:** MPPCB 2023–24 says Category B, average BOD ~3 mg/l at Charnteerth Ghat (as reported by Ground Report, 6 Feb 2026); the NGT inspection of Aug 2024 disagreed (only 12.2 MLD reaching the 22.25 MLD Jatrapura STP, ~10 MLD untreated entering the river, Chorghat/Gaushala/cemetery drains named). Both are shown in the file and wq_NOTES.md, with the NWMP 2024 annual mean at the same station (2.1 mg/l, n=10) as a third independent figure. No winner is picked.
5. **The 20.4 → 4.2 "improvement" is max-to-max, NOT mean-to-mean:** 20.4 = PRS 2025 Annexure II station maximum at Charantirghat (NWMP 2124) during 2022–23; 4.2 = PRS 2025 Annexure XIV station maximum at 2124 during 2024, identical to the NWMP 2024 BOD range maximum (annual mean 2.1, n=10). No 2022–23 annual mean is published, so no mean-to-mean trend exists. The Ground Report article presents the same numbers without the word "maximum" — the file corrects that everywhere.
6. **No station** at the origin, Bhopal reach, Ganj Basoda, Rajghat/Parichha, or on the Bina river; no Govind Sagar station in NWMP 2024 (PRS 2022 only).
7. **Coordinate tensions kept as published:** NWMP 2107 prints District=Sagar/State=MP but its coordinates fall in the Orchha–Hamirpur reach; NWMP 30079 longitude (78.942306) disagrees with the dam's published ~78.49–78.54E.

## Gaps — towns

1. **Two flagged district HQs fail the 10 km corridor test** and are included on the Mahanadi Raipur precedent: Jhansi 11.28 km, Lalitpur 13.83 km.
2. **Banguwan Kalan (CT) and Deori Singhpura (CT):** no town point found anywhere (Wikipedia/Nominatim/mapsofindia), so corridor status is unverified — excluded, recorded as gaps.
3. **Borderline rows most sensitive to a centreline change:** Prithvipur 9.93 km, Babina 8.90 km, Raisen 8.91 km, Kurara 8.17 km, Talbehat 8.26 km. (Towns and river workers both used OSM relation 6100712, so the line is consistent.)
4. **Weakest AC mappings:** Swaroop Nagar → Basoda (3-vs-1 iCBSE conflict) and Deogarh → Lalitpur (single secondary source) — re-verify against ECI delimitation text or CEO voter lists if certainty is needed.
5. **Nayapura ambiguity:** the drain + WQ station near Mandideep is a village, not a Census town — two Nayapura villages exist in Raisen district (the likely match is Nayapura Mewati, pop 1,206, 1.74 km from the Betwa); the drains/WQ workers do not say which one they mean. A village row could be added on request.
6. **48 exclusions documented** in people_NOTES.md §3, including Tondi Fatehpur (21.83 km; the earlier 7.99 km figure was Tahrauli village, not the town), Sironj, Berasia, Tikamgarh, Chhatarpur (98.46 km), Mauranipur (on the Dhasan, not the Betwa), Bhopal (23.73 km, catchment town only), Rahatgarh (42.88 km).

## Gaps — industries

1. **Zero published actual discharge volumes for any unit** — every industrial volume is a claim, a capacity, a generation figure, or an estimate. Current MPPCB consent files are the single most valuable next pull.
2. **MPPCB Annexure 2 is "17 types" of industries, not 17 units**, and its contents are unretrievable (image-only pages; MPPCB PDF unreachable via curl); the plan text comes from the Scribd copy. If the PDF is obtained, Annexure 2 should be compared against the 24 units rowed here.
3. **A 2011–12 CPCB study directly contradicts the 2019 zero-discharge claim** ("effluent… is being discharged in river Betwa") — both are recorded; the zero-discharge assertion is a claim, never a measured 0.
4. **No CETP exists in the stretch.** HEG Ltd's only published water number is a 2,500 KLD (2.5 MLD) river withdrawal at its Bhojpur stop-dam, not a discharge.
5. **Bhopal's runoff reaches the Betwa** via Patra Nala → Halali (d/s of Vidisha) and Kaliasot (before Bhojpur) — recorded in NOTES, no Bhopal row.

## Traps caught (assembly)

- **Sagar 43 MLD is Ken, not Betwa** — excluded (same pattern as Khandwa/Tapi).
- **Bhopal's 15 STPs excluded as a group** — the city straddles the Betwa/Narmada divide; no per-plant routing published.
- **The 20.4 → 4.2 "improvement" is max-to-max**, not mean-to-mean (see WQ gaps §5).
- **The brief's Vidisha STP / AMRUT claims are unverified** — recorded, not used as row data (see STP gaps §9).
- **Jhansi's drains are on the Pahuj**, not the Betwa — no Jhansi drain row.
- **Kanjia FC 6,400 median rests on n=4 with a 350,000 extreme** — flagged, not smoothed.
- **Piliya 25 MLD is a monsoon maximum** — the measured drain total is dominated by one wet-weather number.
- **Spelling traps:** Begumganj (MPR) = Begamganj (Nominatim); Baruasagar/Ganj Basoda (MPR) = Barua Sagar/Basoda (Census); Tondi Fatehpur's 7.99 km figure belongs to Tahrauli village, not the town.
- **Prithvipur density 48,878/km² is the published DCHB figure** for a 0.55 km² town, not an error.

## Overlaps

**None.** `grep -ri betwa` over `data/yamuna/` and `data/ganga/` returns zero matches in either directory — no file mentions "Betwa" at all, so nothing is duplicated there. The Betwa joins the Yamuna near Hamirpur; the Yamuna file has no Betwa-mouth row. STP ids use the fresh STP-BET-001…024 prefix — no collision.

## Wiring notes (for the next worker)

- Extend `loadRiverData`'s `stp_budgets.csv` load to Betwa.
- Lead with the human-scale story — five Vidisha drains, two working plants out of 24 rows, the unresolved water-quality contest — not a single worst number. State plainly that the 20.4 → 4.2 improvement is max-to-max and that the contest (MPPCB Category B ~3 mg/l vs NGT Aug 2024 inspection) is unresolved.
- Industries have **no discharge figures at all** — do not present the zero-discharge claim as a measured 0, and do not sum generation/capacity bases.
- WQ per-year columns are 2024 snapshots only; the per-year chart will show "—" with the caveat.
- Never present the 20 proposed plants (65.65 MLD) as operating capacity; never present Bhopal's STPs as Betwa plants.
- The 12.2 vs 11.2 MLD Vidisha utilisation figures are two vintages (Aug 2024 inspection vs Jul 2026 MPR) — use 11.2 (the file value) and note the 12.2 in the card text if the contest is mentioned.

## Assembly corrections (logged here)

- `population.json` towns array filled from `people.csv` at assembly (24 rows); corridor total unchanged (GHSL 3,629,202; WorldPop 3,587,047).
- `analysis.json` built by `work/assemble_betwa.py`, recomputed from the files (not hand-typed): drains 13 (5/7/1), STPs 24 rows / 26 physical plants / 126.00 MLD, WQ 13 stations, towns 24 (pop 1,255,750), industries 27 rows / 0 discharge figures.
- No sourced figure was changed during assembly or verification. The two verify findings (Nayapura; 10 STP towns) are expected and documented above.
