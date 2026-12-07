# Ghaggar — second-wave verification (RESEARCH ONLY, no dataset built)

- **River:** Ghaggar (Ghaggar-Hakra), intermittent / monsoon-fed. Rises in the Shivalik Hills near Dagshai/Parwanoo, Himachal Pradesh; flows ~320 km through Haryana and Punjab into Rajasthan, ending at Ottu barrage (Sirsa) and drying into the Thar Desert. Source: Britannica, "Ghaggar River".
- **States:** Himachal Pradesh, Haryana, Punjab, Rajasthan + UT Chandigarh (via Sukhna Choe / N-Choe).
- **Verified:** 28–29 Nov 2026. No dataset files created; no app code touched.
- **Standing rule applied:** every figure below traces to a named public source; computed totals are labelled as my arithmetic from a cited table; where two sources disagree, both are recorded.

## 1. CPCB Priority class + stretch + BOD (PRS 2022 vs PRS 2025)

**The Ghaggar is Priority I in BOTH editions, on two separate state stretches. It was NOT delisted and its priority did NOT drop.**

| Edition | Haryana stretch | Max BOD (Haryana) | Punjab stretch | Max BOD (Punjab) | Priority |
|---|---|---|---|---|---|
| PRS 2018 (351 stretches, 2016–17 data) | not retrieved for Haryana | — | Mubarakpur to Sardulgarh | **380 mg/l** | I |
| PRS 2022 (Nov 2022, 2019+2021 data) | Bhagwanpur to Surajpur; along Kala Amb, along Chandrapura, along Sirsa | **206.0 mg/l** | Mubarakpur to Sardulgarh | **210.0 mg/l** | I (both) |
| PRS 2025 (Oct 2025, 2022–23 data) | retained Priority I (stretch name / max BOD **not retrieved** — see gap below) | not retrieved | Mubarakpur to Sardulgarh, retained Priority I | not retrieved | I (both) |

Sources:
- PRS 2022: CPCB, "Polluted River Stretches for Restoration of Water Quality – 2022" (Nov 2022), Table 11 (Haryana) and Table 25 (Punjab) — https://nmcg.nic.in/pdf/CPCB Report _PollutedStretches-2022.pdf
- PRS 2018 Punjab figure (380 mg/l): CPCB reply in NGT OA 1229/2024 (reply dated 29.01.2025), which tabulates Punjab PRS for 2018 and 2022.
- PRS 2025 retention: Central Monitoring Committee minutes, 21st meeting Part-I, 02.03.2026 (NMCG) — "The stretches of River Ghaggar and Satluj still remain in Priority-I" (Punjab, §1.1) and "Stretches of River Ghaggar and River Yamuna remain in Priority-I" (Haryana, §7.1); Punjab River Rejuvenation Committee proceedings 28.10.2025 (filed in NGT OA 413/2025) — "as per the latest report of CPCB (Sept. 2025) there are now only 2 Priority-I polluted river stretches in the Punjab namely Ghaggar (Mubarkpur to Sardulgarh) and Sutlej (Ludhiana to Harike)"; Ministry of Jal Shakti, Rajya Sabha Starred Q. 253, answered 16.03.2026 — PRS 2025: 296 stretches on 271 rivers, 37 Priority I.
- Context: PRS totals fell 351 (2018) → 311 (2022) → 296 (2025); Punjab's PRS count fell 5 (2022) → 2 (2025) and Haryana's rose 3 → 4 — the Ghaggar survived both cuts in both states. That is a strong severity signal: it is one of only 37 Priority I stretches nationally in 2025.

**Gap — PRS 2025 max BOD not retrieved in this pass.** The full CPCB October 2025 PRS report PDF (with the per-stretch max-BOD table) was not located via search in this pass; only the retention of Priority I is confirmed through the CMC minutes and Punjab RRC proceedings above. A full build MUST pull the PRS 2025 table for the 2025 max-BOD figure before writing the river's headline BOD. Do not carry the 2022 figures (206/210) forward as "2025" values.

**Related / trap — the Markanda is a separate Priority entry, not Ghaggar BOD:**
- PRS 2022: Markanda "along Naraingarh" max BOD 29.0 mg/l, **Priority II** (CPCB PRS 2022, Table 11).
- The historic extreme Kala Amb figures — Markanda at Kala Amb D/S **590 mg/l** (CPCB PRS criteria/status document, Jan 2010 table) and **1,025 mg/l** (CPCB "Status of Water Quality in India 2010/2011" trend table; 535 mg/l in 2011) — are for the **Markanda tributary at Kala Amb**, NOT the Ghaggar main stem. They must never be quoted as Ghaggar BOD. The Markanda joins the Ghaggar at Kaithal (Haryana) and should be a separate course/tributary row in a build.
- Current Markanda sampling (HPSPCB ATR, NGT OA 515/2022, Jan 2026): BOD 16.0 mg/l at Kala Amb entry into Haryana; Jattanwala Nallah BOD 135 mg/l, load 1,736.1 kg/day; Markanda BOD 18 after the confluence, 25 re-entering Haryana at Kurukshetra, 28 before the Ghaggar confluence at Kaithal.

**Other severity markers (not PRS headline figures):**
- NGT order 11.04.2019 (OA 138/2016 + 139/2016, "Stench Grips Mansa's Sacred Ghaggar River"): "included by CPCB in 351 polluted river stretches … priority–I category … having BOD more than 30 mg/l as against the prescribed standard of 3 mg/l"; joint inspection of 14 sampling locations: DO 0.3–7.6 mg/l (11 of 14 not complying with bathing criteria), BOD 2–94 mg/l (13 of 14 not complying), highest BOD 94 mg/l after confluence of Patiala drain/nadi; Faecal Coliform 200–3,40,000 MPN/100ml (9 of 13 monitored locations not complying).
- Punjab MPRs (2020, 2026): Ghaggar water-quality class "D to E" (Punjab MPR Mar 2020; Punjab MPR Apr 2026: "Ghaggar (Sardulgarh to Mubarkpur): D to E (Priority-I)").

## 2. Per-drain inventory — YES, exists (two state MPR annexures + an HP interim report)

A per-drain inventory with named drains, flow, BOD and faecal coliform exists for BOTH main states. This is unusually complete for a second-wave river.

### Punjab side — 12 drains (Punjab MPR Feb 2020, Annexure-I Table 2, "Details of drains contributing to pollution in River Ghaggar", stretch Mubarakpur to Sardulgarh, Priority I)

| # | Drain | Flow (MLD) | Avg BOD (mg/l) | Avg FC (MPN/100ml) |
|---|---|---|---|---|
| 1 | Sukhna Choe (from Chandigarh UT) | 1.23 | 62.7 | 84,755 |
| 2 | Dera Bassi Choe | 3.832 | 43.16 | 43,733 |
| 3 | Jharmal Choe | 4.532 | 61.77 | 24,455 |
| 4 | Basauli Drain | 0.5 | 53.22 | 20,033 |
| 5 | Pachisdara Drain (Dakansu Choe) | 55.054 | 24.57 | 9,820 |
| 6 | Patiala Nadi | 94.520 | 38.55 | 12,911 |
| 7 | Sagarpara Drain (from Haryana) | 0.028 | 67.88 | 13,788 |
| 8 | Kaithal Drain (from Haryana) | 2.641 | 25.22 | 7,188 |
| 9 | Jhambowali Choe | 33.385 | 24.75 | 10,977 |
| 10 | Lehragagga Main | 9.016 | 18.55 | 10,566 |
| 11 | Sirhind Choe | 102.862 | 9.5 | 894 |
| 12 | Miranpur Choe | 2.753 | 16 | 4,866 |
| | **Total (my arithmetic from the table)** | **310.35 MLD** | — | — |
| | **BOD load (my arithmetic: Σ flow×BOD)** | **≈ 7.63 TPD** | | |

Biggest by flow: Sirhind Choe (102.86 MLD, low BOD 9.5) and Patiala Nadi (94.52 MLD, BOD 38.55 — the largest BOD load, ~3.64 TPD on its own). Highest BOD: Sagarpara 67.88, Sukhna Choe 62.7, Jharmal 61.77. Note the vintage: Feb 2020 — a build should check whether a newer Punjab MPR republishes this table (Punjab MPRs Mar/Apr/Aug 2026 were found but their drain annexures were not extracted in this pass).

### Haryana side — 12 major drains (Haryana MPR Feb 2025, §XIII(a), "Water quality and flow of major drains joining river Ghaggar")

| # | Drain / discharge point | Flow (MLD) | BOD (mg/l) | F. Coli (MPN/100ml) |
|---|---|---|---|---|
| 1 | Discharge of STP Sec-28, Panchkula at Vill. Kakrali, Punjab | 12 | 8.5 | (not read) |
| 2 | MDC Drain before entering Punjab (Raipur Kalan) | 45 | 92 | (not read) |
| 3 | Singh Nallah Choe before entering Punjab (Panchkula) | 60 | 102 | (not read) |
| 4 | Ambala Drain near Motor Market, Ambala City | 31.53 | 110 | (not read) |
| 5 | Ghail Drain at Samaspur, Ambala | 17.95 | 80 | (not read) |
| 6 | Markanda River, Bhagal Bridge (tributary, not a drain) | 60.15 | 23 | 45,000 |
| 7 | Cheeka Drain / Old Ghaggar Creek | 14.5 | 20 | 42,000 |
| 8 | Sagarpara Drain before mixing, Vill. Sagra | 0.00 | 22 | 58,000 |
| 9 | Kaithal Drain before mixing at Khanauri | 39.25 | 22 | 42,000 |
| 10 | Discharge of Ratia town through drain | 4.00 | 23 | 25,000 |
| 11 | Discharge of Jakhal | 3.00 | 10 | 2,200 |
| 12 | Discharge of 7.5 MLD STP PHED, Ellenabad (Sirsa) | 2.00 | 18 | 18,000 |
| | **Total flow (my arithmetic)** | **≈ 289.4 MLD** | | |
| | **BOD load (my arithmetic: Σ flow×BOD)** | **≈ 18.0 TPD** | | |

Caveats: the Feb 2025 PDF text extraction scrambles column order on rows 1 and 6 (STP Sec-28 and Markanda) — flow/BOD as tabulated above are my best reading (treated STP effluent 12 MLD at BOD 8.5; Markanda river 60.15 MLD at BOD 23, consistent with the HPSPCB Jan 2026 Markanda BOD of 28 before the Ghaggar confluence). A build MUST re-read these two rows directly in the PDF. F. Coli values for rows 1–5 were not legibly extracted; do not use.
- Alternate count: Haryana MPR Apr 2020 names **11** major drains in Haryana (Sukhna Nallah, Jatton Wala Nallah, STP Panchkula, MDC Drain, Sukhna Choe, Ambala Drain, Ghail Drain, Markanda River, Sagarpara (Saraswati) Drain, Kaithal Drain, Ratia Drain). The Feb 2025 list of 12 adds Cheeka, Jakhal and Ellenabad and drops Jatton Wala / Sukhna Nallah as separate rows. Record both; use Feb 2025 as the newer list.
- Haryana river-gradient snapshot, same MPR §XIII(b) (23 sampling points, BOD only — flow/FC columns scrambled in extraction, not used): Ghaggar BOD 4.8 mg/l at the HP border (Morni) → 20 after Ambala Drain → 21 after Markanda → 23 after Kaithal Drain. The river enters Haryana nearly clean and degrades stepwise at each drain — a good map story.

### Himachal Pradesh side
- HPSPCB Interim Report, Jan 2019 (NGT OA 138/2016): "List of 13 major drains directly discharging into river Ghaggar" (Table 2) and "Sources of Effluent and Sewage discharging into River Ghaggar" (Table 1). The list itself was not extracted in this pass — a build should pull it. Named sources include Sukhna Nalla (Parwanoo), Markanda River (Jattanwala Nallah), Jharmal Choe (Derabassi/Lalru/Zirakpur), Dhakansu Drain (Mohali/Chandigarh/Rajpura), Patiala River / Patiala Ki Rao, Samsabad Drain (Sirsa), Baltana Drain (Mohali/Zirakpur/Chandigarh).

**Verdict on drains: YES — a named, quantified per-drain inventory exists in public MPR annexures for Punjab (12 drains, 2020) and Haryana (12 drains, 2025). No single all-India drain PDF (like a CPCB drain inventory) covers the Ghaggar in one place; the build must stitch the two state MPR tables plus the HP interim report.**

## 3. STP list — YES, exists (state MPRs, river-split; CPCB National Inventory 2021 does NOT split by river)

### Haryana Ghaggar catchment (Haryana MPR Feb 2025, §III + town table)
- **75 STPs, 594.7 MLD installed capacity; 461.6 MLD reaching STPs (77.6% utilisation).** Sewage generation in the Ghaggar catchment: **298.24 MLD**; catchment population **27.6 lakh**.
- Town highlights (capacity MLD): Hisar 102, Panchkula 88.5, Sirsa 55, Ambala 54, Kaithal 40.5, Thanesar 40, Jind 37, Fatehabad 33, Narwana 14, Shahbad 11.5, Tohana 10, Pehowa 8, Ellenabad 7.5, Ratia 6.5, Mandi Dabwali 16.5, Kalanwali 9.5, Rania 6.
- Under construction: 6 STPs, 42.7 MLD (incl. 2× 12 MLD Ambala, 7.5 MLD Shahpur, 5 MLD Adampur, 4 MLD Siwan). Proposed: 6 STPs, 34 MLD.
- Compliance discrepancy to resolve at build: the MPR summary says "2 STPs are not meeting the prescribed parameters", but the town table names non-complying plants at Ambala (3 MLD Devi Nagar), Fatehabad (8 MLD Bhuna), Hisar (4 MLD Kaimri Road), Jind (5 MLD) and Pehowa — i.e. at least 5. (The Oct 2023 Haryana MPR said 19 of 72 Ghaggar-catchment STPs non-complying; the Feb 2025 figure of 2 looks like a reporting change, not a real improvement — flag, do not pick a winner here.)
- Industries in the Ghaggar catchment (same MPR §IV): **419 industries, 19.1 MLD effluent, 346 with ETPs, 73 connected to CETPs.**

### Punjab Ghaggar catchment
- Lok Sabha reply, Dec 2024 (MoS Jal Shakti, citing PPCB; reported by Daily World, 9 Dec 2024): **28 STPs of 291.7 MLD installed** in the Ghaggar catchment towns of Punjab, plus **15 STPs of 97 MLD under construction**. (Same reply: Haryana 588 MLD created under the Ghaggar Action Plan — consistent with the ~594.7 MLD in the Feb 2025 MPR.)
- Punjab MPRs Mar/Apr/Aug 2026 give statewide totals only in the excerpts seen (189–194 STPs, 2,382–2,436 MLD statewide; 137–141 in "river towns") — no Ghaggar split extracted. Named Ghaggar-catchment plants under construction in Punjab MPR Mar 2026: Patiala 26 MLD (Badi Nadi & Chhoti Nadi project), Sangrur 11 MLD, Dhuri 5 MLD, Sanour 4 MLD, Cheema 2.5 MLD, Lalru 3.5 + 3 MLD.
- Older gap analysis (NGT Executing Committee report, 28.02.2019, in OA 138/2016): Punjab sewage-treatment gap 75.92 MLD (175.92 MLD including 389 catchment villages); Haryana gap 42.9 MLD; Chandigarh gap 23.225 MLD; HP gaps Parwanoo 569 KLD, Kala Amb 1,046 KLD.

### Rajasthan (Hanumangarh) + HP + Chandigarh
- Hanumangarh (Rajasthan MPR June 2026, Annexure-2): **2 STPs, 5.0 MLD (near railway bridge over Ghaggar river, SBR) + 7.5 MLD (Jodkiya Phatak, WSP) = 12.5 MLD.**
- HP: Parwanoo and Kala Amb — small; Kala Amb has a CETP (NGT OA 515/2022 ATR, Jan 2026). No Ghaggar-split STP capacity figure for HP was found.
- Chandigarh: 6 STPs, 53.85 MGD (~244 MLD) treating ~54 MGD wastewater (Executing Committee minutes, 13th meeting, 18.07.2019) — discharges reach the Ghaggar via N-Choe / Sukhna Choe. Context only; not counted in the catchment totals below (different accounting boundary).

### Assembled basin STP total (mixed vintages — label as such, not a single-source figure)
- Haryana 594.7 (Feb 2025) + Punjab 291.7 (Dec 2024) + Hanumangarh 12.5 (June 2026) = **≈ 898.9 MLD installed** in the Ghaggar basin, excluding HP and Chandigarh. A build should re-derive this from one vintage of MPRs if possible.
- CPCB National Inventory of STPs, March 2021: state-level only (Haryana 153 STPs / 1,880 MLD; Punjab 119 / 1,781 MLD; Rajasthan 114 / 1,086 MLD; HP 78 / 136 MLD) — **no river split, not usable as the Ghaggar STP source.** The river-split source is the state MPRs above.

**Verdict on STPs: YES — a river-split STP list exists (75 plants Haryana + 28 Punjab + 2 Hanumangarh, with town-level capacities in the Haryana MPR town table). Operator/contractor/budget figures were NOT found in the sources read — a build must not invent them; check MPR annexures for any budget rows before claiming accountability fields.**

## 4. WQ stations — YES, 28 NWMP 2024 stations (plus state sampling networks)

### CPCB NWMP 2024 — "Water Quality data of Medium & Minor River Monitored Under NWMP-2024"
**28 Ghaggar stations counted in the 2024 table: 9 Haryana + 18 Punjab + 1 Rajasthan.** (Station codes as printed.)

Haryana (9): 1025 Gh-1 Sirsa–Dabwali Road; 1026 Gh-2 Chandarpur Syphon; 1884 Kala Amb D/S Markanda; 1885 D/S Surajpur; 1887 Before Ottu Weir; 30014 Parwanoo D/S (Amravati); 30017 Sirsa–Dabwali Road; 30018 Chandrapur Siphon; 30020 Ottu Weir.
Punjab (18): 1023 Mubarakpur Rest House (Patiala); 1024 100m D/S conf. with R. Saraswati (Patiala); 1295 near Bankarpur, Dera Bassi; 1473 Ratanheri, D/S Patiala Nadi; 1698 D/S Chhatbir; 1699 U/S Dhakansu Nallah; 1700 D/S Dhakansu Nallah; 1701 D/S Jharmal Nadi; 1702 U/S Jharmal Nadi; 1703 Moonak; 1704 D/S Sardulgarh; 1705 U/S Sardulgarh; 4159 U/S before mixing with Sagarpara Drain, Vill. Rasouli; 4160 D/S after mixing with Sagarpara Drain, Rasouli; 4162 confluence of Sukhana Choe with Ghaggar, Vill. Mubarakpur; 30015 Mubarakpur; 30016 Tiwana village; 30019 Sardulgarh.
Rajasthan (1): 30021 Sirsa–Hanumangarh Road.

### Worst 2024 values (min–max ranges as printed; BOD = 5th value-pair, FC = 7th — column order verified against station 1884, whose row parses cleanly)
- **Worst BOD (max): 142 mg/l at station 4162, confluence of Sukhana Choe with Ghaggar, Vill. Mubarakpur (Punjab)** — 47× the 3 mg/l bathing criterion. Next: 87 mg/l at 30015 Mubarakpur; 72 mg/l at 1884 Kala Amb D/S Markanda (Haryana); 47 mg/l at 1025 Gh-1 Sirsa; 36 mg/l at 1026 Gh-2 Chandarpur; 34 mg/l at 1885 D/S Surajpur; 27 mg/l at 1703 Moonak; 25 mg/l at 1024 D/S Saraswati confluence.
- **Worst FC (max, defensible readings): 210,000 MPN/100ml at 30014 Parwanoo D/S (Haryana)** — 84× the 2,500 bathing criterion; 170,000 at 4162 Sukhana Choe confluence; 54,000 at 30017 Sirsa–Dabwali Road; 43,000 at 30018 Chandrapur Siphon; 36,000 at 30020 Ottu Weir.
- **NOT used — apparent extraction artefacts:** stations 30015 (Mubarakpur) and 30016 (Tiwana) show FC/TC values in the tens of millions to billions (e.g. FC "1,700,000–110,000,000", TC "4,600,000–350,000,000"), which are not credible as printed and likely reflect column concatenation in the PDF text extraction. Do NOT quote them. A build must re-read those two rows directly in the PDF before using any FC figure for them. Their BOD maxima (87 and 34 mg/l) parse consistently and are used above.
- Lowest DO in 2024: 0.3 mg/l at 1884 Kala Amb D/S Markanda and 1885 D/S Surajpur; 0.3 mg/l at 4162 Sukhana Choe confluence — i.e. near-anoxic at the worst points.
- For comparison, 2013 NWMP data (CPCB, Medium & Minor River Data 2013): 18 Ghaggar stations (12 Punjab, 4 Haryana, 2 Rajasthan); BOD annual means up to 26.0 mg/l (D/S Sardulgarh), 24.8 (D/S Dhakansu), 24.3 (Moonak); FC means up to 31,750 (D/S Sardulgarh). The 2024 maxima are worse than the 2013 means, but max-vs-mean is not a like-for-like trend — do not present as a trend.

### State sampling networks (beyond NWMP)
- Haryana MPR Feb 2025 §XIII(b): 23 river sampling points (before/after each drain confluence), monthly flow + BOD + FC measured by HSPCB.
- Punjab RRC / MPR: 4 standing Ghaggar WQ points reported to the RRC — Bhankharpur Bridge; D/S Sagarpara Drain (Khanuri Bridge); D/S Patiala Nadi (Ratanheri); D/S Sardulgarh (Sardulgarh Bridge).
- NGT joint inspection 2019: 14 sampling locations (see §1).

**Verdict on WQ: YES — 28 NWMP 2024 stations with min–max BOD/FC/DO, the densest station coverage of any second-wave candidate checked so far. Worst defensible 2024 values: BOD max 142 mg/l (Sukhana Choe confluence, Mubarakpur), FC max 210,000 MPN/100ml (Parwanoo D/S).**

## 5. Single most valuable follow-up source for a full build

**Haryana MPR, February 2025** — "Monthly Progress Report by State of Haryana regarding Ghaggar and Yamuna Action Plan for the month of February, 2025" (HSPCB letter I/271997/2025 dated 27-05-2025), NMCG: https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/42_Haryana - MPR Feb 2025.pdf

One document contains: the 75-STP town table with capacities and compliance (§III), under-construction/proposed STPs, the 419-industry count (§IV), the 12-drain flow/BOD/FC table (§XIII(a)), the 23-point river WQ gradient (§XIII(b)), and groundwater status (80 locations). Pair it with:
- **Punjab MPR Feb 2020** (Annexure-I Table 2 — the 12-drain Punjab table; NMCG: https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/2_Punjab MPR Feb-2020.pdf) — and check whether a 2025/2026 Punjab MPR republishes it.
- **CPCB PRS 2025 full report (Oct 2025)** — must-pull for the authoritative 2025 max-BOD figures (not retrieved in this pass; retention of Priority I is confirmed, the numbers are not).
- **CPCB NWMP 2024, Medium & Minor Rivers** (https://cpcb.gov.in/wqm/2024/Water_Quality_data_of_Med_Min_River_2024.pdf) — the 28-station table; re-read stations 30015/30016 directly in the PDF.
- **NGT OA 138/2016 + 139/2016** (Executing Committee report 28.02.2019; NGT orders 11.04.2019 / 20.01.2020) — the dedicated Ghaggar docket with the interstate gap analysis.
- **HPSPCB Interim Report, Jan 2019** (https://hppcb.nic.in/NGT/IREC.pdf) — the 13-drain HP list (Table 2).

## 6. Recommendation — BUILD, top 8

**BUILD — and it qualifies for the top 8.**

Reason, following the task's rule (ranking must follow from verified severity + data availability, not guessing):
1. **Severity is confirmed at the highest CPCB tier in both editions.** Priority I in PRS 2022 on two stretches (max BOD 206 Haryana / 210 Punjab — ~70× the 3 mg/l bathing standard) and Priority I retained in PRS 2025 in both states while the national Priority I count fell to 37 and Punjab's total PRS count fell from 5 to 2. The Ghaggar survived two delisting rounds that removed most other stretches. That is the same severity class as the Yamuna/Hindon tier already built.
2. **Data availability is unusually complete — better than several rivers already built.** A named per-drain inventory with flow + BOD + FC exists for both Punjab (12 drains, 310.35 MLD, ~7.6 TPD — computed) and Haryana (12 drains, ~289 MLD, ~18.0 TPD — computed, two rows to re-check); a river-split STP list exists (75 + 28 + 2 plants, ~899 MLD assembled); and 28 NWMP 2024 stations give min–max BOD/FC/DO, with worst BOD 142 mg/l and worst FC 210,000 MPN/100ml. No "no data" workaround (estimation, zero-drain file) is needed.
3. **Distinctive story for the map/video:** an interstate river that enters Haryana nearly clean (BOD 4.8 at the HP border) and degrades stepwise at each drain; the Kala Amb pharma/industrial belt on its Markanda tributary; the Patiala Nadi as the single biggest BOD load; a dedicated NGT docket (OA 138/2016, "Stench Grips Mansa's Sacred Ghaggar River") with an Executing Committee — accountability material (operators, budgets) is the one field not yet found and should be chased in the MPR annexures at build time.

**Caveats for the build (do not skip):**
- Stitch four states + Chandigarh; keep the Markanda as a separate tributary/course — never merge its BOD (590/1,025 historic; 16–28 current) into Ghaggar headline figures.
- Pull the PRS 2025 full PDF for the 2025 max-BOD numbers before writing headlines; do not present 2022 figures as 2025.
- Re-read Haryana MPR Feb 2025 drain rows 1 (STP Sec-28) and 6 (Markanda) and NWMP stations 30015/30016 directly in the PDFs — column order is scrambled/garbled in text extraction.
- Resolve the Haryana non-complying-STP discrepancy (summary says 2; town table names ≥5; Oct 2023 MPR said 19 of 72).
- No operator, contractor, or budget figures were found in the sources read — do not invent them; check MPR Annexures 1–3 at build time.
- Town populations (Census 2011) and the OSM river length were not pulled in this pass — needed for the towns table and course line. Published length ~320 km (Britannica) is a starting point, not a verified OSM length.

## Sources (all public, all named in-line above)

1. CPCB, "Polluted River Stretches for Restoration of Water Quality – 2022" (Nov 2022), Tables 11 & 25 — nmcg.nic.in PDF.
2. CPCB reply in NGT OA 1229/2024 (29.01.2025) — Punjab PRS 2018 (380 mg/l) and 2022 (210 mg/l) tables — greentribunal.gov.in.
3. Central Monitoring Committee minutes, 21st meeting Part-I, 02.03.2026 (NMCG) — PRS 2025 retention, Priority I, Punjab §1.1 / Haryana §7.1.
4. Punjab River Rejuvenation Committee proceedings 28.10.2025, filed in NGT OA 413/2025 — CPCB Sept 2025 report, 2 Priority I stretches in Punjab.
5. Ministry of Jal Shakti, Rajya Sabha Starred Q. 253, 16.03.2026 — PRS 2025: 296 stretches / 271 rivers / 37 Priority I.
6. NGT orders 11.04.2019 and 20.01.2020, OA 138/2016 + 139/2016 — cpcb.nic.in NGTMC PDFs; Executing Committee report 28.02.2019 (gap analysis).
7. Haryana MPR Feb 2025 (HSPCB I/271997/2025, 27-05-2025) — NMCG: 75 STPs / 594.7 MLD; 12-drain table §XIII(a); 23-point river WQ §XIII(b); 419 industries §IV.
8. Haryana MPR Apr 2020 — 11 major drains in Haryana (Docslib mirror of the NMCG filing).
9. Haryana MPR Oct 2023 (filed in NGT EA 35/2023, OA 673/2018) — 72 STPs / 553.5 MLD; 19 non-complying.
10. Punjab MPR Feb 2020, Annexure-I Table 2 — 12-drain table (flow/BOD/FC) — NMCG.
11. Punjab MPR Mar 2020 — Ghaggar class D–E; 22 major drains claimed (unverified detail).
12. Punjab MPR Mar/Apr/Aug 2026 (NMCG) — statewide STP totals; Ghaggar under-construction plants (Patiala 26 MLD, Sangrur 11 MLD, Dhuri 5 MLD, Sanour 4 MLD); Ghaggar class D–E (Apr 2026).
13. Rajasthan MPR June 2026 (NMCG) — Hanumangarh 2 STPs, 12.5 MLD.
14. Lok Sabha reply, Dec 2024 (MoS Jal Shakti, via Daily World 09.12.2024) — Punjab 28 STPs / 291.7 MLD + 15 under construction / 97 MLD; Haryana 588 MLD.
15. CPCB, "Water Quality data of Medium & Minor River Monitored Under NWMP-2024" — 28 Ghaggar stations (station codes listed in §4).
16. CPCB, Medium & Minor River Data 2013 — 18 Ghaggar stations, annual means.
17. CPCB, "Status of Water Quality in India" (2010/2011) — Markanda Kala Amb BOD 1,025 (2010) / 535 (2011); Ghaggar BOD ranges.
18. HPSPCB Interim Report, Jan 2019 (NGT OA 138/2016) — 13 major drains (Table 2) — hppcb.nic.in/NGT/IREC.pdf.
19. HPSPCB ATR, NGT OA 515/2022 (Dharamvir vs State of Haryana), Jan 2026 — Markanda drains, Jattanwala Nallah BOD 135 mg/l / 1,736.1 kg/day; Markanda BOD gradient 16 → 28.
20. CPCB, National Inventory of Sewage Treatment Plants, March 2021 (via PIB) — state-level STP totals only; no river split.
21. Britannica, "Ghaggar River" — ~320 km, Shivalik origin, dries in the Thar Desert.
