# Brahmani River (Odisha) — Second-wave data-availability verification

**Date:** 28 Nov 2026 · **Type:** RESEARCH ONLY — no dataset built, no files created outside this note.
**River:** Brahmani — formed at Vedvyas near Rourkela by the confluence of the Sankh and South Koel; 799 km total length, ~480 km in Odisha; flows through Sundargarh, Angul, Dhenkanal, Jajpur, Kendrapara districts to Dhamra/Bay of Bengal (with the Baitarani). Second-largest river in Odisha. Source: Odisha Dept. of Water Resources, "River System & Basin Planning" (Annual Report 2019-20) / dowr.odisha.gov.in; Wikipedia "Brahmani River" (same 799 km figure).
**Towns on the course (for a future build):** Rourkela, Bonaigarh, Rengali, Talcher, Angul (via tributaries), Dhenkanal, Jajpur Road, Pattamundai/Dharmasala. Source: Odisha MPR June 2026 Annexure-7(c) station list; Wikipedia course description.

---

## 1. CPCB Priority class + stretch + BOD (PRS 2022 vs PRS 2025)

| Edition | Stretch as listed | Priority | BOD max (mg/l) | Basis |
|---|---|---|---|---|
| **PRS 2022** (CPCB "Polluted River Stretches for Restoration of Water Quality — 2022") | Brahmani **along Rourkela** | **Priority V** | **5.7** | Max BOD observed 2019 & 2021 (2020 excluded, pandemic) — per Odisha MPR June 2026, §XXIII |
| **PRS 2025** (CPCB "Polluted River Stretches for Restoration of Water Quality — 2025") | Brahmani **along Rourkela** | **Priority V** | **4.8** | Max BOD observed 2022 & 2023 — per Odisha MPR July 2026, §XIII |
| Later tracking (same MPR series) | Brahmani along Rourkela | Priority V | 5.3 (2023), 4.3 (2024), 4.8 (2025), **4.4 (Jan–Jul 2026)** | Odisha MPR July 2026, "Status of Polluted river stretches identified during 2025" table |

**Change between editions: NONE in class or stretch name.** Priority V in both; BOD max eased 5.7 → 4.8. Odisha's PRS count fell 7 stretches (2022) → 6 (2025) because Kuakhai went Clean; Brahmani was not delisted. Source: Odisha MPR July 2026 (nmcg.nic.in) — the only source found that reproduces the PRS 2025 table; the CPCB PRS 2025 PDF itself was not directly located, so the 2025 figures are via the MPR's reproduction of them.

**Longer history (Odisha MPR June 2026, Annexure-7(a), annual max BOD, Brahmani Rourkela→Biritol):** 2017: 4.3 (Priority V) · 2018: 4.8 (IV) · 2019: 6.0 (V) · 2020: 7.6 (IV) · 2021: 5.3 (V) · 2022: 6.3 (V) · 2023: 5.6 (V) · 2024: 5.7 (V) · 2025: 5.3 (V) · Jan–Jun 2026: 4.4 (V). Remark in the table: "No Improvement". **Discrepancy flagged, not resolved:** Annexure-7(a) gives 2024 max 5.7 and 2025 max 5.3, while the PRS-status table in the same MPR gives 2024 max 4.3 and 2025 max 4.8. Both are OSPCB tabulations in the same document; a build must pick one series and note the alternate.

**Earlier editions (for context, not the headline):** CPCB 2014-15 report (MINARS/37/2014-15, 2009–2012 data) listed the Rourkela stretch as Priority IV; the OSPCB "Action Plan for Restoration of Polluted River Stretch of River Brahmani and Guradih Nallah" (rrcodisha.org, mirrored on docslib.org) also calls it Priority IV on 2009–2017 data (max BOD 5.5–6.6 mg/l at Panposh D/s, 4.4–5.4 at Rourkela D/s). So the class moved **IV → V** between the 2017-era assessment and PRS 2022. The action plan was approved by CPCB and is under implementation (per MPR tables).

**Stretch naming:** the full stretch is **"Rourkela to Biritol / Biritola"** (MPR Annexure-7(a); Lok Sabha reply via Sambad English). The PRS tables shorten it to "along Rourkela". The monitored polluted reach runs Panposh D/s (Deogaon) → Biritola.

### The Nandira Jhor correction — the brief's "Priority III" is STALE
- **Nandira Jhor (D/s of Talcher)** was Priority III in the CPCB 2018 list (max BOD **13.0 mg/l in 2017**). It is **NOT in PRS 2022 and NOT in PRS 2025**. Annual max BOD since: 2018: 3.5 (Priority V) · 2019–2026: 1.9, 1.9, 1.9, 1.8, 2.0, 2.7, 2.1, 1.9 — **Clean every year from 2019**. Source: Odisha MPR June 2026, Annexure-7(a) row 11; June 2026 snapshot BOD 1.6, FC 230 at Nandira D/s, Dasanali — Conforming. **Do not label Nandira Priority III in any build.**
- **Guradih nallah (along Rourkela, Brahmani tributary):** Priority III in 2017 (max BOD **11.3**), Priority IV 2018–2024, Priority V Jan–Jun 2026 (max BOD **5.8**) — "reduced from III to V (Improved)". It is still tracked among Odisha's 19 legacy stretches but is **not** a PRS 2022/2025 stretch and is **not the main stem**. Source: same Annexure-7(a) row 8.

---

## 2. Per-drain inventory — NO (with one narrow exception)

**No per-drain inventory with flows exists in any public source found.** Specifically:

- **Odisha MPR June 2026, "Characteristic of Drain falling on Brahmani River (June, 2026)"** — the MPR's own drain table for this river — contains **exactly ONE row, and it is not a drain at all**: "Outlet of STP of Rourkela Municipal Corp by OWSSB (40 MLD), Rourkela — pH 7.3, BOD 3.8, COD 19.0, TSS 14.0, TC <1.8, FC <1.8". **No flow column, no MLD, no named municipal/industrial drain.** (The same pattern holds for the Mahanadi table: 1 row, STP outlet only. Only three such drain tables exist in the whole June 2026 MPR: Mangala, Brahmani, Mahanadi.) A standard drains.csv (named drain + flow MLD + BOD → TPD) **cannot** be built from this.
- **No CPCB drain PDF for the Brahmani was found** (no equivalent of the Ganga/Yamuna drain inventories). The Brahmani action plan (rrcodisha.org) covers sources of pollution in prose (Rourkela city section) but the copy retrieved contains no drain-by-drain flow table.
- **What IS documented — the industrial conduits, without flows:** CPCB's 108-page report to the Odisha High Court (PIL on Brahmani pollution) blames industries discharging through four rivulets — **Bangaru Nullah, Nandira Nullah, Damasala Nullah and Ganda Nullah** — plus effluents from **11 NACs/urban localities** along the river. Source: Sambad English, "CPCB blames industries for pollution of Brahmani river in Odisha" (secondary reporting of the CPCB report; the full 108-page report was not located). Older literature corroborates the routing: MCL/NTPC draw ~25 crore litres/day from the Brahmani and release waste water via the Nandira at Talcher (Panda, Sept 2005, via Yumpu); NALCO, FCI and TTPS effluents reach the Brahmani via the Nandira (Bhitarkanika water-quality study, Academia.edu). **No per-unit discharge (MLD) figures for NALCO Angul, NTPC Talcher, Tata Steel Meramandali, JSPL Angul or MCL Talcher were found in any public source checked.** Any industrial load would be narrative + station evidence, not quantified drains.
- **Talcher/Angul inheritance (confirmed from the repo):** the Mahanadi dataset's `drains_NOTES.md` states: "Brahmani basin — excluded. Guradih nallah (Rourkela), Nandira Jhor / Kisindajhor (Talcher — the Nandira is a tributary of the Brahmani), Banguru nallah and Kusumi (Talcher) are all Brahmani-system, not Mahanadi. Talcher/Angul drains were checked against this rule and excluded on geography, not on missing data." A Brahmani file would inherit exactly those four items — but note they were excluded as *stretches/stations*, and none of them carries a flow figure in the MPR either (Banguru and Kusumi are "No drain" cases in the Mahanadi notes). **Caveat:** the MPR places Kusumi "Along Tangi" — its exact routing needs re-check at build time before claiming it as Brahmani.

---

## 3. STP list — YES, but tiny

**Municipal STPs (Odisha MPR June 2026, §III — "Details of each existing STP in the State"):**
- State total: **12 STPs / 373.50 MLD** in 5 sewered cities; utilisation 188.2 MLD; **0 under construction, 0 proposed** (both "Nil").
- **Brahmani basin — 1 municipal STP: Rourkela, Ruptala–Balughat, 40 MLD**, partly commissioned Feb 2021, utilised **17.1 MLD**, O&M by WATCO from June 2022, "Running Smoothly". (The same 40 MLD plant is the single row in the Brahmani drain table above.)
- **Talcher WWTP: 2 MLD** grey-water treatment plant (non-sewered city), listed separately from the 12 STPs.
- **Angul, Dhenkanal: NO municipal STP.** Both are covered by FSTPs (state: 120 FSTPs / 2.087 MLD) and grey-water management; Angul and Dhenkanal are among the 11 "lighthouse" ULBs for grey-water outfall intervention, and Dhenkanal was one of the two grey-water pilot ULBs (with Jatni). Timeline for grey-water scale-up in all 110 non-sewered ULBs: Dec 2028.
- **Rourkela sewage generation: 44.95 MLD** (MPR June/July 2026, §II) — so the 40 MLD plant is slightly short of generation even before utilisation (17.1 MLD actually treated) is considered.

**Non-municipal (NOT in the MPR's 12-STP list — do not add to the municipal total):**
- **SAIL Rourkela Steel Plant township STP: 30 MLD**, MBBR technology, Sector-14, cost ~**₹96 crore** (₹96.63 crore per ProjectX India), contract June 2023 to consortium M/s B. G. Patel + M/s Oasis EPC Solution Ltd (5-year O&M), **inaugurated 27 Aug 2025** by Shri Alok Verma. Sources: Ministry of Steel Instagram post 31 Aug 2025 ("30 MLD Sewage Treatment Plant Inaugurated for a Cleaner, Greener Township"); Newsmantra ("Sewage Treatment Plant of SAIL, Rourkela Steel Plant nearing completion", ~₹96 cr, 90% civil works, MBBR). Whether its treated effluent reaches the Brahmani is **not stated** in the sources found — record as a gap, do not assume a discharge point. SAIL's own site notes RSP targets Zero Liquid Discharge with a lagoon polishing pond discharging to the Brahmani (SAIL RSP facilities page).

**Cross-check (alternate, older):** CPCB National Inventory of STPs, March 2021 (state-level table via PIB): Odisha sewage generation **1,282 MLD**, installed capacity **378 MLD**, **14 STPs**, operational capacity **55 MLD**. Capacity roughly matches the MPR's 373.50 MLD; the count (14 vs 12) and operational figure differ by vintage — record both, do not reconcile by fiat.

**NRCP funding (unresolved alternate):** A Lok Sabha reply reported by Sambad English says the Centre sanctioned **₹279.9 lakh** for Brahmani pollution abatement and "a STP having capacity of 2 MLD has been created". That 2 MLD does not match the 40 MLD Rourkela plant (2021) or the 2 MLD Talcher WWTP — vintage/scope unclear. PIB (2021) separately says NRCP projects in 5 Odisha towns including Talcher totalled ₹92.74 crore with 50 MLD created (all five towns combined, not Brahmani alone). **Do not quote ₹279.9 lakh / 2 MLD as the Brahmani STP position without the caveat.**

---

## 4. WQ stations — YES, extensive (47 in the Brahmani system)

**Odisha MPR June 2026, Annexure-7(c) ("Water quality of Rivers in Odisha during June, 2026") — Brahmani River system: 47 stations.**
- **Main stem Brahmani: 20 stations**, Panposh U/s → Pottamundai: Panposh U/s, Panposh D/s (Deogaon), Rourkela D/s (Jalda), Rourkela FD/s (Attaghat), Rourkela FFD/s (Biritola), Bonaigarh, Rengali, Samal, Talcher FU/s, Talcher U/s, Mandapal, Talcher D/s, Talcher FD/s, Dhenkanal U/s, Dhenkanal D/s, Bhuban, Kabatabandha, Dharmasala U/s, Dharmasala D/s, Pottamundai.
- **Tributaries: 27 stations** — Kharasrota 3 (Khanditara, Binjharpur, Ali), Nandira 3 (U/s, D/s, Paranga MIP), Kisindajhor 1, Sankh 2, Koel 2, Guradih 1, Gohira 1, Tikera 1, Badajhor 1, Damsala 1, Gandanallah 1, Karo 1, Lingira 3, Ramiala 1, Banguru 1, Singadajhor 1, Tikira 2, Bangurusingadajhor 1.
- State context: 152 river WQ stations in Odisha, 150 monitored June 2026, 136 conforming to bathing quality.
- Older count (superseded): OSPCB 2015 via ENVIS — 19 stations Panposh→Dharmasala-Pottamundai + 7 tributary stations. Prefer the June 2026 count of 47.

**Worst values — June 2026 snapshot (single month, not annual means):**
- **Main stem worst: Panposh D/s at Deogaon — BOD 3.6 mg/l, DO 5.3, TC 92,000, FC 54,000 MPN/100 ml — Non-Conforming.** Rourkela D/s at Jalda — BOD 3.2, FC 35,000 — Non-Conforming. Attaghat (BOD 2.8, FC 230) and Biritola (BOD 1.2, FC 130) conform. So **only 2 of 20 main-stem stations were NC in June 2026**. FC 54,000 = **21.6×** the 2,500 MPN/100 ml bathing criterion.
- **Basin worst (tributary, NOT main stem): Guradih nallah at Rourkela (before confluence with Brahmani) — BOD 5.6, DO 3.1, TC 160,000, FC 160,000 — Non-Conforming.** FC 160,000 = **64×** the bathing criterion. This is the sharpest current number in the basin and must be attributed to the Guradih, never to the Brahmani main stem.
- Nandira D/s (Talcher, Dasanali): BOD 1.6, FC 230 — Conforming. Banguru nallah (Talcher): BOD 1.4, FC 700 — Conforming.
- **Annual-max BOD (from §1):** PRS 2022 pub 5.7 · PRS 2025 pub 4.8 · Jan–Jul 2026 4.4 (MPR July 2026). Bathing limit is 3.0, so the main stem runs ~1.5–1.9× the limit at worst — low severity versus Gangua (20.0) or the Mahanadi's Gangua FC 160,000.
- **NWMP 2024 annual means were NOT pulled in this pass** — the MPR gives monthly snapshots + annual-max series, not NWMP annual means. That is a gap for a full build.
- **Do NOT use:** a secondary press piece (GyanHiGyan, "Brahmani River Faces Pollution Crisis") claiming Brahmani BOD "fluctuated between 1.8 and a staggering 39 mg/l" — it contradicts the entire OSPCB annual-max series (highest ever 7.6, in 2020) and cites an unnamed "annual report". Unverified; excluded.

---

## 5. Single most valuable follow-up source for a full build

**The Odisha Monthly Progress Report series to NGT OA 673/2018 on nmcg.nic.in — specifically the July 2026 MPR** (carries the PRS 2025 table, the latest stretch status to Jan–Jul 2026, the full STP table, sewage generation, and the Annexure-7(a) 2017–2026 history in one document). The June 2026 MPR is its near-twin and carries the Annexure-7(c) 47-station table quoted above. Both are already the working sources for the Mahanadi file, so a Brahmani build reuses the same retrieval.

Second, for the industrial story (the real differentiator): **CPCB's 108-page report to the Odisha High Court** on Brahmani pollution (four rivulets + 11 ULBs) — so far only known via the Sambad English summary; the full report was not located in this pass and would need to be requested/located before any per-industry rows are written. Without it (or CPCB NWMP annual data), the industrial load stays narrative.

---

## 6. Recommendation: BUILD AS SHORT ENTRY

**Reason.** Severity is low and the drain layer — the map's core — cannot be built honestly:
- **For a short entry:** WQ coverage is excellent (47 stations, monthly series + 10-year annual-max history in hand); the STP list is small but fully documented (1 municipal STP 40 MLD + Talcher 2 MLD WWTP + SAIL 30 MLD township plant); towns are identifiable from the station list; the Mahanadi exclusion hands over Guradih/Nandira/Banguru/Kusumi as inherited tributary items; and there is one sharp hook — Guradih FC 160,000 (64×) at Rourkela, plus the Rourkela steel-town / Talcher coal-belt industrial narrative. A Kosi/Pennar/Vaigai-pattern short entry (WQ + STPs + towns + industries narrative, drains honestly shown as ~0–1 rows with no invented flows) is feasible with sources already in hand and pairs naturally with the Mahanadi/Odisha sprint (same MPR source).
- **Against a full BUILD:** (a) no drain inventory with flows exists anywhere found — the MPR's Brahmani drain table is a single STP-outlet row with no flow; (b) main-stem severity is Priority V, improving (BOD max 5.7 → 4.8 → 4.4), with only 2 of 20 stations non-conforming in June 2026 and the Talcher tributaries (Nandira, Banguru) now Clean; (c) no per-industry discharge figures exist in public sources, so the steel/coal story cannot be quantified per plant. A full build would either be mostly empty or force estimates — both violate the standing rule.
- **No ranking is assigned** (per instructions — ranking must follow from verified severity + availability, and no cross-river ranking was done in this pass). On severity alone it sits well below the Priority I–III rivers already built; on data availability it sits above rivers with no WQ network at all.

---

## Traps / do-not-use list (for the future build)
1. **Nandira Jhor is NOT Priority III** — that was 2017 (BOD 13.0). Clean since 2019; absent from PRS 2022 and PRS 2025.
2. **Guradih's FC 160,000 / BOD 5.6 belongs to the Guradih nallah**, a Rourkela tributary — never attribute it to the Brahmani main stem (main-stem worst FC is 54,000 at Panposh D/s).
3. **Do not add the SAIL 30 MLD township STP to the municipal 12-STP / 373.50 MLD total**; it is a separate township plant and its discharge point to the Brahmani is unverified.
4. **Do not use the "BOD up to 39 mg/l" press figure** (GyanHiGyan) — contradicts the OSPCB series (max 7.6, 2020).
5. **Length: 799 km total, ~480 km in Odisha** — do not present 480 km as the total length.
6. **"Panposh hotspot" is real but modest:** Panposh D/s is still the worst main-stem station (BOD 3.6, FC 54,000, June 2026) — a 1.2× BOD exceedance, not a crisis number.
7. **NRCP ₹279.9 lakh / 2 MLD figure** (Lok Sabha reply) is an unresolved alternate against the 40 MLD Rourkela plant — quote only with the caveat, or not at all.
8. **2024/2025 annual-max BOD has two OSPCB values** (PRS-status table: 4.3 / 4.8; Annexure-7(a): 5.7 / 5.3) — pick one series at build time and note the alternate.
9. **Kusumi routing needs re-check** (MPR: "Along Tangi") before inheriting it from the Mahanadi exclusion note.
10. **"Rourkela to Biritol"** is the stretch name; "Biritola" is the station spelling — same place, keep both spellings as found.

## Sources consulted
- Odisha MPR June 2026, NGT OA 673/2018 (nmcg.nic.in) — PRS 2022 status table; §II sewage generation (Rourkela 44.95 MLD); §III STP table (12 STPs / 373.50 MLD; Rourkela 40 MLD; Talcher WWTP 2 MLD); "Characteristic of Drain falling on Brahmani River"; Annexure-7(a) 2017–2026 annual-max series; Annexure-7(c) 47-station Brahmani system table.
- Odisha MPR July 2026, NGT OA 673/2018 (nmcg.nic.in) — PRS 2025 table (6 Odisha stretches; Brahmani Priority V, BOD 4.8; Jan–Jul 2026: 4.4).
- Odisha MPRs Aug 2023 / Mar 2023 / May 2025 / Apr 2026 (nmcg.nic.in) — corroboration of PRS 2022 values and Nandira/Banguru conforming status.
- OSPCB, "Action Plan for Restoration of Polluted River Stretch of River Brahmani and Guradih Nallah" (rrcodisha.org, via docslib.org) — Priority IV on 2009–2017 data; 5 Brahmani + 2 tributary stations; Panposh D/s max BOD 5.5–6.6.
- Odisha Dept. of Water Resources, "River System & Basin Planning" (Annual Report 2019-20) — Brahmani 799 km, 45 tributaries incl. Nandira, Bangaru.
- Sambad English — "19 rivers in Odisha contaminated: Union Minister" (Rourkela→Biritol Priority V; NRCP ₹279.9 lakh / 2 MLD); "CPCB blames industries for pollution of Brahmani river in Odisha" (108-page CPCB report to Odisha HC; four rivulets + 11 NACs/ULBs).
- Ministry of Steel Instagram, 31 Aug 2025; Newsmantra; ProjectX India — SAIL RSP 30 MLD township STP (~₹96–96.63 cr; inaugurated 27 Aug 2025; MBBR; BG Patel + Oasis EPC).
- SAIL RSP facilities page (sail.co.in) — ZLD target, lagoon discharge to Brahmani.
- PIB — CPCB National Inventory of STPs March 2021 (Odisha 1,282 MLD generation / 378 MLD / 14 STPs / 55 MLD operational); NRCP 5 towns incl. Talcher (₹92.74 cr / 50 MLD).
- Repo check: `data/mahanadi/drains_NOTES.md` — Talcher/Angul (Guradih, Nandira/Kisindajhor, Banguru, Kusumi) excluded as Brahmani-system.
- ENVIS/ISRO (ismenvis.nic.in, 2015) — older 19+7 station count; superseded by June 2026.
