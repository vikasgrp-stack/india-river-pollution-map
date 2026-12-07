# Cooum & Adyar — data-availability verification (second wave)

**Scope:** RESEARCH ONLY. No dataset built, no files created under `data/cooum/` or `data/adyar/`.
**Verified:** 28–29 Nov 2026 (browser search + direct PDF reads).
**Rivers:** Cooum (~72 km) and Adyar (~42.5 km), Chennai, Tamil Nadu. Both are urban-drain rivers
flowing through Chennai to the Bay of Bengal. The Buckingham Canal runs between/parallel to them
and shares their STP/outfall accounting in places — it is a canal, not a PRS river, and must not be
merged into either river's rows.

**Headline:** both rivers are Priority I in BOTH CPCB editions, with no change of class. The
temples-backlog figure **Cooum BOD 345 (115×) is VERIFIED** — it is the CPCB PRS 2022 stretch
maximum (2019 + 2021 data), the highest BOD among the 603 rivers assessed in 2022. It is a
**maximum, not a mean**, and it is now superseded: the 2022–23 maximum is 180 mg/l and the 2024
maximum is 54 mg/l. Any script must date it ("CPCB 2022, max") and never present it as current.

---

## 1. CPCB Priority class + stretch + BOD — PRS 2022 vs PRS 2025

| River | PRS 2022 (data 2019 & 2021) | PRS 2025 (data 2022 & 2023) | Change |
|---|---|---|---|
| **Cooum** | **Priority I**, stretch **Avadi to Sathya Nagar** (31.70 km), **max BOD 345.0 mg/l** | **Priority I**, stretch **Poonamalle to near Central Jail**, **max BOD 180 mg/l** (Arumbakkam station) | Class unchanged; stretch redefined (start moved upstream to Poonamallee, end to Central Jail); max BOD fell 345 → 180 |
| **Adyar** | **Priority I**, stretch **Tambaram to Nandanam** (30.10 km), **max BOD 40.0 mg/l** | **Priority I**, stretch **Ekkattuthangal to near Boat Club**, **max BOD 62 mg/l** (Kotturpuram Bridge station) | Class unchanged; stretch redefined (now the urban reach only, Ekkattuthangal → Boat Club); max BOD ROSE 40 → 62 |

**Sources:**
- PRS 2022: CPCB, *Polluted River Stretches for Restoration of Water Quality – 2022* (Nov 2022),
  311 stretches on 279 rivers; values confirmed in the Lok Sabha Starred Q.15 reply table,
  22.07.2024 (sansad.in) — Adyar "Tambaram to Nandanam 40.0 I", Cooum "Avadi to Sathya Nagar
  345.0 I". Stretch lengths (31.70 km / 30.10 km) from TN MPR June 2026 gist (nmcg.nic.in).
- PRS 2025: CPCB, *Polluted River Stretches for Restoration of Water Quality – 2025* (Oct 2025),
  296 stretches on 271 rivers; Table 3.27 (Tamil Nadu) for class + stretch; Annexure II
  (state-wise max BOD 2022 & 2023) for per-station maxima; Annexure IV (Priority I list) confirms
  Cooum 180 / Adyar 62, both class I.
- Context: TN went from 10 PRS (2022) to 9 (2025) — Amaravathi and Palar delisted, Vaigai added
  (Priority V), Sarabanga deteriorated to Priority I. Source: CMC 21st meeting minutes,
  09.04.2026 (nmcg.nic.in); TN MPR Aug 2026.
- Priority bands (CPCB): I = BOD > 30 mg/l; II = 20–30; III = 10–20; IV = 6–10; V = 3–6.
  Bathing criterion BOD < 3 mg/l. So Cooum 345 = 115×, Cooum 180 = 60×, Adyar 62 = ~21×,
  Adyar 40 = ~13× the bathing standard.

**PRS 2025 per-station max BOD, 2022–23 (CPCB PRS 2025, Annexure II):**
- Cooum (7 stations): Poonamallee 45, Anna Nagar 121, Arumbakkam **180**, Amanjikarai 156,
  College Road 74, Napier Bridge 91, Central Jail 110.
- Adyar (5 stations): Ekkattuthangal 37, Jaferkhanpet 36, Maraimalai Bridge 32, Kotturpuram
  Bridge **62**, Boat Club 38.

**2024 per-station max BOD (CPCB PRS 2025, Annexure XIV — "Maximum value of BOD observed
during 2024"):**
- Cooum: Poonamallee 24, Anna Nagar 33, Arumbakkam 39, Amanjikarai 26, College Road 42,
  Napier Bridge 38, Central Jail **54**.
- Adyar: Ekkattuthangal 20, Jaferkhanpet 46, Maraimalai Bridge **52**, Kotturpuram Bridge 50,
  Boat Club 44.

---

## 2. Per-drain inventory — does one exist?

**Short answer: NO public per-drain inventory with names + flows exists for either river.
Outfall COUNTS exist and are current; named flows do not.**

**What exists (counts only, no names/flows):**
- TN MPR July 2026, Section X ("Identification of polluting sources including drains"):
  **Cooum 325 outfalls, Adyar 369 outfalls**, grand total 839 across TN's 9 PRS (Vaigai 36).
  Source: TN Monthly Progress Report, NGT OA 673/2018, July 2026 (nmcg.nic.in). This is the
  authoritative current count. Section XI gives river WQ ranges only — no drain flows.
- CMWSSB filing in NGT OA 171/2021 (SZ): **385 outfalls** into Cooum + Adyar + Buckingham Canal
  and associated drains to be dealt with in phase 1; on the Cooum alone 37 outfalls to be plugged
  once listed works finished, plus 61 more identified between Paruthipattu and the mouth.
  Source: summarised in Spirit of Chennai, "Chennai Sewage Treatment Capacity" (checked against
  official sources 23 Oct 2026).
- Adyar: CRRT approved 56 short-term sub-projects (~₹555 cr); CMWSSB's share was expected to
  plug **39 outfalls within Chennai**. Source: NGT (SZ) order 30.03.2022 (Indian Kanoon) /
  Spirit of Chennai, "Adyar and Cooum Restoration" (18 Oct 2026).
- Adyar PPP project (CRRT status report filed 16 Apr 2026, via India Environment Portal):
  **interception/diversion of 605 wet outfalls**, 89 km trunk sewer on both banks, 14 STPs of
  110 MLD. Note: 605 "wet outfalls" is a project-scope count (includes drains/odais), NOT
  reconcilable with the MPR's 369 — record as an alternate, do not merge.
- Cooum 27.3 km DPR (Paruthipattu Bridge → sea, tender Nov 2026, ₹9.89 cr, Chennai Rivers
  Transformation Company Ltd): brief cites **325 sewage outfalls counted in a joint survey**.
  Source: Spirit of Chennai, Nov 2026. The DPR itself is not yet published — when it is, it may
  contain the first named per-outfall table. FLAG for the build team to re-check.

**Conflicting historical counts — record as alternates, do not pick one:**
- Cooum: 118 outfalls (CRRT initial enumeration, in LKS India *Integrated Cooum River
  Eco-Restoration Plan* executive summary, Nov 2014, via CAG); 127 identified / 85 in use
  (Wikipedia, citing The Hindu); 128 in Chennai metro area / 116 in city (Wardrop Engineering
  for CMDA + TNPCB, 1995); 139 metro / 125 city (PWD/TNPCB/CMDA/CMWSSB joint study, 2005);
  ~178 (CMWSSB MD, quoted c. 2013, TNIUS News). The count has grown with each survey because
  the survey area and the definition (direct outfall vs storm-drain outfall) changed — it is not
  evidence the river got worse by that ratio.
- Adyar: 97 infalls, of which 58 sewage discharge points (NPTEL/IIT Madras course material,
  Prof. B. S. Murthy — older, undated); 369 (MPR July 2026); 605 wet outfalls (CRRT 2026 PPP
  scope). Same definitional caveat.

**Closest thing to a per-inlet flow table:**
- Nethaji Mariappan et al. (2017), summarised by Neer Vazhvu (open-source Chennai water
  platform, citing PWD data): **31 sewage inlets along the Cooum sub-basin, total discharge
  30,708 m³/day (~30.7 MLD)**, largest Elephant Gate Bridge 3,039 m³/day and Annai Kasthuriba
  Nagar 2,651 m³/day. Academic, partial (sub-basin only), and I could NOT pull the Mariappan
  paper itself in this pass — treat as a lead to verify at build time, not as a sourced row.
- NGT OA 41/2020 (SZ) Joint Committee material names Adyar feeder drains — Manapakkam Channel
  (20 outfalls identified by WAPCOS consultant; 16 wet, 4 dry — CMWSSB report 02.08.2022),
  Manickam Odai, Karima Nagar odai, Nattu Kalvoi — but gives no per-drain flows.

**Implication for a build:** drains cannot be rowed name-by-name with measured flows from any
public source found. The honest options (coordinator's call): (a) estimated rows apportioned
from Chennai sewage totals with the method stated, as done on other rivers; or (b) count-only
drain reporting (325 / 369) with no invented rows — the Vaigai precedent (0 drains, method
cannot be applied) does not apply here because a city sewage total DOES exist (680 MLD, see §3).
Do NOT present the 325/369 counts as "drains with flows".

---

## 3. STP list — does one exist?

**YES — a river-tagged, plant-by-plant list exists and is current. Best source is the TN MPR,
not the CPCB 2021 inventory (which is older and not river-tagged).**

**TN MPR July 2026 (NGT OA 673/2018), Section IV — "Details of each existing STP":**
- **Cooum: 6 rows, 226.2 MLD total capacity, 181.35 MLD utilised.** Koyambedu Zone–III
  60 + 120 MLD (56.75 + 113.59 utilised, Operational, Complied); CRRT–Chetpet MSTP 1.0;
  CRRT–Nungambakkam MSTP 1.2; CRRT–Langs Garden TTUF 10; plus Koyambedu Zone–III 34 MLD
  **non-operational, flow diverted** to the 120 + 60 MLD units in the same compound.
  (So 5 operating + 1 non-operational row.)
- **Adyar: 6 rows, 158.6 MLD total, 152.48 MLD utilised, all Operational.** Nesapakkam
  Zone–IV 40 + 54 + 50 MLD; Nesapakkam TTUF 10; CRRT–Todd Hunter Nagar MSTP 4; CRRT–
  Kotturpuram MSTP 0.6. All marked "Complied" (TNPCB MPR compliance status — NOT a published
  NGT grade; no BOD/COD/FSS discharge values are given per plant, so NGT compliance cannot be
  independently graded from this document).
- Context: TN state total 122 STPs / 2,382.71 MLD; 28 PRS STPs / 503.41 MLD. All 28 PRS STPs
  shown "Complied", 121 of 122 operational. Utilisation 71.61% statewide.
- Caveat: the river assignment moves between MPR editions. In MPR Sept 2024 the same plants
  were Cooum 226.2 MLD but Adyar **181.6 MLD** (including a 23 MLD Nesapakkam unit then
  non-operational / under study for rehab); by July 2026 that 23 MLD unit has dropped out of the
  Adyar list entirely. A build must cite the edition used and not mix editions.
- The Buckingham Canal plants (Kodungaiyur 2×120, Perungudi 60+54+60, Sholinganallur 18,
  Thiruvottriyur 31, Villivakkam 5 — 588 MLD in July 2026) are listed separately and belong to
  the canal, NOT to either river. Do not add them to Cooum/Adyar totals.

**City-wide cross-checks (alternates, do not merge):**
- CMWSSB Annual Performance Report 2023–24: **899.8 MLD installed** across 5 clusters
  (Kodungaiyur 350, Koyambedu 214, Nesapakkam 154, Perungudi 126, Thiruvottriyur 31) + 4 modular
  units 6.8 MLD. Source: CMWSSB APR 2023–24, via Spirit of Chennai (checked 23 Oct 2026).
  Note the same APR repeats an older 727 MLD figure in a later section — internal inconsistency,
  flag it, use 899.8 as the APR's headline table.
- CMWSSB report to NGT OA 171/2021: 727 MLD across 12 plants (2021). Older; superseded by APR.
- CPCB *National Inventory of Sewage Treatment Plants in India – 2021* (March 2021, cpcb.nic.in)
  EXISTS and has a Tamil Nadu chapter (§4.30, p. 49) plus a Chennai case study (§3.4.1). I did
  NOT pull its Chennai rows in this pass — the MPR list above is newer, river-tagged and
  sufficient; the 2021 inventory is a fallback, not the lead source.
- Chennai sewage generation: **680 MLD** (CMWSSB corrected estimate, TN MPR Feb 2021 — based on
  water consumption of the whole GCC population). PRS sewage generation for all 9 TN PRS:
  695.71 MLD (MPR July 2026). No river-split sewage generation figure is published for Cooum
  vs Adyar separately.
- Press-reported (NOT government-published, do not use as a dataset figure): *The New Indian
  Express*, 10 July 2026 — 15–18 crore litres/day (150–180 MLD) of untreated sewage leaks
  through damaged pipelines into storm drains reaching the Cooum/Adyar/Buckingham Canal; 835 MLD
  pumped to STPs but only 650–680 MLD arrives. Useful context only.

**Operators / contractors:** operator is CMWSSB for the large plants and CRRT for the modular
STPs — both named in the MPR. No private contractor names or contract amounts were found in
the MPR for these plants; do not invent any. (Adyar PPP concessionaire P&C Adyar Water Projects
Pvt Ltd is named in the CRRT Apr 2026 status report — that is the *restoration project*, not
the existing STPs.)

---

## 4. WQ stations — count + worst values; BOD 345 verdict

**Cooum: 7 NWMP stations (CPCB codes 10040–10046). Adyar: 5 NWMP stations (10034–10036,
10038–10039).** Confirmed three ways: CPCB PRS 2025 Annexures II & XIV; TN MPR July 2026
§XI (Cooum 7 locations, Adyar 5); CPCB reply in NGT OA 250/2024 (SZ), which names Adyar's 5:
Ekkattuthangal, Jaferkhanpet, Maraimalai Bridge, Kotturpuram Bridge, Boat Club.

**Worst BOD (maxima, mg/l):**

| River | PRS 2022 max (2019–21) | PRS 2025 max (2022–23) | 2024 max (PRS 2025 Ann. XIV) | Latest monthly range (TN MPR) |
|---|---|---|---|---|
| Cooum | **345** (stretch max; station max 345 at Amanjikarai per CPCB via Neer Vazhvu; 320 at Arumbakkam) | **180** (Arumbakkam) | **54** (Central Jail) | Jun 2026: 7–69; Jul 2026: 16.2–51; Aug 2026: 9–30 (7 stations) |
| Adyar | **40.0** (stretch max) | **62** (Kotturpuram Bridge) | **52** (Maraimalai Bridge) | Jun 2026: 5–13; Jul 2026: 9–15.6; Aug 2026: 6–10 (5 stations) |

**Worst FC / DO (secondary compilations — use with attribution, not as primary):**
- Neer Vazhvu 2024 station profiles (compilation of CPCB NWMP data, open-source platform):
  Cooum near Central Jail (10045): DO 0.3 mg/l, BOD 35 mg/l (12×), **FC 1,139 MPN/100 ml**
  (2× the 500 bathing limit). Adyar at Ekkattuthangal (10034): DO 2.9, BOD 12 (4×), FC 439.
  Adyar at Jaferkhanpet (10035): DO 2.6, BOD 26 (9×), FC 595.
- NGT OA 46/2025 (SZ), suo motu on DT Next 06.01.2025 headline "Adyar has 10X fecal coliform
  than normal and nil dissolved O2" — a live docket, not a measured dataset value.
- TNPCB study reported Jan 2023 (IANS via WebIndia123): DO not found at 41 locations across
  Cooum, Adyar and Buckingham Canal; "faecal matter 70–300 mg/l in every sample" (units as
  reported — suspect, do not reuse); BOD "much above 56" near Nesapakkam and Perungudi STPs.
  Weak/secondary — context only.
- **NOT verified / do not use:** Usthadian Academy article claiming Adyar FC 1,026 MPN/100 ml,
  BOD 133 mg/l, COD 136, total nitrogen 57.74 mg/l (June 2024 fish kill at Adyar Eco-Park).
  Exam-prep site, no source document cited. The fish kill itself (June 2024, Adyar Eco-Park)
  is real and is the subject of NGT OA 250/2024 (SZ); the numbers are not traceable. The CPCB
  reply in OA 250/2024 carries Annexure-1 (Adyar 2023 WQ data) — that annexure is the correct
  primary source to pull at build time.

**BOD 345 verdict: VERIFIED, with three qualifications.**
1. It traces to CPCB PRS 2022 (max BOD, 2019 + 2021 data, stretch Avadi → Sathya Nagar) and
   was the highest BOD among all 603 rivers assessed in 2022. Corroborated by the Lok Sabha
   reply table (22.07.2024) and multiple reports (Ground Report, EcoHubMap, EnergyTracker Asia).
2. It is a **maximum single-station reading, not an annual mean and not a current reading**.
   The same CPCB programme's next maxima are 180 (2022–23) and 54 (2024). The river is still
   Priority I, but the 345 figure is 2019–21 vintage.
3. The temples-backlog line "Chennai–Cooum BOD 345 (115×)" is therefore **usable as a dated
   headline** ("CPCB 2022 max, 115× the 3 mg/l bathing standard") and must NOT be scripted as
   today's level. For a Short, the honest hook is "India's worst river in 2022" + the fall to
   180/54 — or keep 345 with the year on screen. Note also that the 115× multiple is exact
   (345/3), and the 2022–23 max 180 is 60×.

---

## 5. Single most valuable follow-up source (per river)

**Both rivers — first pull (already located, no search needed):**
1. **TN MPR July 2026** (nmcg.nic.in, "28_Tamil Nadu - MPR July 2026.pdf") — river-tagged STP
   table (§IV), outfall counts (§X), monthly WQ ranges (§XI). Re-pull the newest month at build
   time; MPRs are monthly and the STP river-assignment moves between editions.
2. **CPCB PRS 2025 full PDF** (Oct 2025; mirror read in this pass at devgatha.in) — Table 3.27,
   Annexure II (2022–23 per-station max BOD) and Annexure XIV (2024 per-station max BOD).
   This is the source for every station row.

**Cooum — the one document that could unlock drains:**
- **Chennai Rivers Transformation Company Ltd DPR for the 27.3 km Paruthipattu → sea stretch**
  (tender Nov 2026, ₹9.89 cr for DPR preparation; brief requires mapping every outlet).
  Not published yet — re-check at build time. Fallback: CMWSSB filing in **NGT OA 171/2021
  (SZ)** (385 outfalls; 37 + 61 Cooum) and the LKS India **Integrated Cooum River
  Eco-Restoration Plan executive summary (Nov 2014)** via CAG (118 outfalls, 16 km interception
  pipelines, 6 modular STPs 14.6 MLD proposed).

**Adyar — the one document that could unlock drains:**
- **CPCB reply + Annexure-1 in NGT OA 250/2024 (SZ)** (filed 05.03.2025, greentribunal.gov.in)
  — Adyar water-quality data for 2023 at all 5 stations, the primary FC/BOD series. Plus the
  **CRRT status report filed 16 Apr 2026** (India Environment Portal summary) — Adyar PPP scope
  (605 wet outfalls, 89 km trunk sewer, 14 STPs / 110 MLD, concessionaire P&C Adyar Water
  Projects Pvt Ltd). Plus **NGT OA 41/2020 (SZ)** Joint Committee reports for named feeder
  drains (Manapakkam Channel, Manickam Odai, Karima Nagar odai, Nattu Kalvoi).

**Also needed at build time (not verified here):** Census 2011 populations for the riverside
towns (Chennai, Avadi, Poonamallee on the Cooum; Tambaram, Pallavaram, Pammal, Chennai on the
Adyar); 2026 Tamil Nadu MLA winners for those towns (a new government — CM C. Joseph Vijay —
took office in 2026 per Nov 2026 reporting; verify, do not assume); OSM river-line lengths
(Cooum published 72 km vs CRRT ~65 km; Adyar 42–42.5 km — record the alternate, do not fill
gaps); Buckingham Canal handling (canal, not a river — keep out of river rows).

---

## 6. Recommendation

| River | Recommendation | Reason |
|---|---|---|
| **Cooum** | **BUILD (full entry)** | Priority I in both CPCB editions — worst class, stable; holds the highest BOD ever recorded in the PRS programme (345, 2022) and still 180 in 2022–23; 7 NWMP stations with per-station maxima publishable for three vintages; river-tagged STP list complete (6 rows / 226.2 MLD); outfall count current (325). The only gap is per-drain flows — same gap class as other built rivers, handled by the stated estimation method or count-only reporting. Severity + data availability both clear the bar. |
| **Adyar** | **BUILD (full entry)** | Priority I in both editions; max BOD ROSE 40 → 62 between editions (the only one of the two rivers getting worse on the headline number); 5 NWMP stations with per-station maxima; river-tagged STP list complete (6 rows / 158.6 MLD, all operational); outfall count current (369); live NGT dockets (OA 250/2024, OA 46/2025, OA 41/2020) give accountability material. Same drain-flow gap as Cooum; same handling. |

**Neither river is a short entry and neither should be deprioritised.** Together with Vaigai
(already built) they form a coherent "Tamil Nadu / Chennai city rivers" mini-batch with a
strong Tamil audience hook: Chennai's two rivers are both Priority I, and the Cooum was
officially India's most polluted river stretch in 2022. Suggested build order within the batch:
Cooum first (strongest headline, most sources), Adyar second (shared STP/outfall sources, much
of the legwork reuses Cooum's). Budget/accountability notes for the build: Cooum restoration
₹735.08 cr admin sanction (CRRT Integrated Cooum project, ~32 km Paruthipattu → mouth;
₹735 cr also reported as spent since 2015 — sanctioned vs spent is unresolved, record both);
Adyar restoration ₹744.60 cr admin sanction (CRRT, 42 km origin → mouth) plus the 2026 PPP
project; a further ₹7,500 cr in-principle Union approval under the Urban Challenge Fund for
Cooum + Adyar + Buckingham Canal was reported June 2026 (Bharat Horizon — secondary, verify
before use). None of these is a per-plant STP budget; no STP build-cost figures were found in
the MPR — the build must not invent any.

---

## Source list (all documents consulted)

1. CPCB, *Polluted River Stretches for Restoration of Water Quality – 2025*, Oct 2025 (Tables
   3.27, Annexures II, IV, XIV) — via devgatha.in mirror PDF.
2. CPCB, *Polluted River Stretches for Restoration of Water Quality – 2022*, Nov 2022
   (nmcg.nic.in PDF) + Lok Sabha Starred Q.15 reply table, 22.07.2024 (sansad.in).
3. TN Monthly Progress Report, NGT OA 673/2018, **July 2026** (nmcg.nic.in) — §§ IV, X, XI.
   Cross-checked against MPR Sept 2024, Aug 2024, May 2024, Feb 2021, May 2021, July 2021.
4. TN MPR gist, June 2026 and Aug 2026 (nmcg.nic.in) — monthly WQ ranges, stretch lengths.
5. CPCB, *National Inventory of Sewage Treatment Plants in India – 2021* (March 2021,
   cpcb.nic.in) — existence + Chennai case study confirmed; Chennai rows not pulled.
6. CMWSSB Annual Performance Report 2023–24 (STP capacity table 899.8 MLD) — via Spirit of
   Chennai, "Chennai Sewage Treatment Capacity" (checked 23 Oct 2026).
7. NGT (SZ) OA 171/2021 — CMWSSB outfall filing (385 outfalls) — via Spirit of Chennai summary.
8. NGT (SZ) OA 41/2020 — Adyar feeder drains, WAPCOS Manapakkam Channel survey (Indian Kanoon).
9. NGT (SZ) OA 250/2024 — CPCB reply 05.03.2025, Adyar 5 NWMP stations + Annexure-1 2023 WQ
   (greentribunal.gov.in).
10. NGT (SZ) OA 46/2025 — suo motu on DT Next 06.01.2025 "Adyar has 10X fecal coliform"
    (greentribunal.gov.in).
11. CRRT status report, 16 Apr 2026 (Adyar PPP: 605 wet outfalls, 89 km trunk sewer, 14 STPs /
    110 MLD) — via India Environment Portal.
12. LKS India, *Integrated Cooum River Eco-Restoration Plan*, executive summary, Nov 2014
    (118 outfalls) — via CAG.
13. Neer Vazhvu (neervazhvu.org), Chennai rivers pages — CPCB NWMP compilations for Cooum
    (10040–10046) and Adyar (10034–10039); Mariappan et al. (2017) Cooum inlets summary.
14. Ground Report, "Restoring Chennai's 'Dead' Cooum River faces ongoing challenges" (CPCB 2022
    BOD 345, highest of 603 rivers; 118 outfalls; ₹735 cr spent since 2015).
15. Spirit of Chennai, "Adyar and Cooum Restoration in Chennai" (18 Oct 2026) and "Consultants
    Sought for a 27.3-km Plan to Clean Up the Cooum" (Nov 2026, 325 outfalls, ₹9.89 cr DPR).
16. NPTEL/IIT Madras course material, Prof. B. S. Murthy (Adyar: 42.5 km, 97 infalls / 58 sewage
    points, ~8 MLD domestic sewage — older, undated).
17. CMC meeting minutes 15th (10.01.2023), 19th (30.09.2024), 20th (17.07.2025), 21st Part-II
    (09.04.2026) (nmcg.nic.in) — PRS counts and plugged-outfall status (1 Cooum + 21 Adyar
    outfalls plugged, per 19th CMC minutes).
18. Wikipedia, Cooum River / Adyar River — lengths (72 km / 42 km), catchments; used only for
    basic geography, with alternates noted.

## Gaps / things NOT established in this pass

- No named per-drain flow table for either river in any public source found.
- No per-plant STP build cost, contractor, or NGT-grade compliance for Cooum/Adyar plants.
- No published river-split sewage generation (Cooum vs Adyar separately); only the 680 MLD
  Chennai-city total and the 695.71 MLD all-TN-PRS total.
- No FC maxima in the CPCB PRS reports (BOD only); FC figures come from secondary
  compilations (Neer Vazhvu) or untraceable press/exam sites — pull CPCB OA 250/2024 Annexure-1
  at build time for Adyar FC.
- Town populations and 2026 MLAs not verified — build-time work.
- OSM river lengths not measured — build-time work.
