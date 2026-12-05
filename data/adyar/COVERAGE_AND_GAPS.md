# Adyar — coverage and gaps

Built and verified 2026-11-29 (coordinator + 6 workers; `work/verify_adyar.py`).
Data only: nothing wired into `app.js`/`index.html`, nothing pushed.

## Headline totals

- River: OSM relation 8336182, centreline **50.4 km** (published 42.5 km, +7.9 km / +18.5%, recorded honestly, no clip applied; alternate infobox 42 km). 10 km corridor 1,148 km²; GHSL corridor population **8,331,739** (2020); WorldPop cross-check computed — **7,743,115** (−7.1%).
- Drains: **0 rows** — no named Adyar drain/outfall with a published flow exists in any public source checked. Outfall counts only: **369** (TN MPR July 2026 §X, confirmed unchanged Aug 2026); 605 "wet outfalls" (CRRT PPP scope) is an irreconcilable alternate.
- STPs: **6 rows, 158.6 MLD** — all 6 operational, utilised **152.48 MLD = 96.1%** of capacity (highest utilisation of any river built so far); **NGT 0 meet / 0 fail / 6 not assessed**; budgets **0 of 6 disclose**.
- Water quality: **5 NWMP 2024 stations** — worst BOD annual mean **Boat Club 17.8 mg/l** (5.9× the 3 mg/l bathing criterion); all 5 means exceed 3; worst FC median **Boat Club 744** (1.5× the 500 criterion); DO minimum 0.3 mg/l at 4 of 5 stations. Worst stretch: Tambaram→Nandanam, Priority I (PRS 2022, max BOD 40.0) / Ekkattuthangal→near Boat Club, Priority I (PRS 2025, max BOD 62 at Kotturpuram Bridge — the headline max ROSE 40 → 62).
- Towns: **63** (all in-corridor, 0 flagged basin towns), Census 2011 sum **7,056,998**, MLAs **63/63** (Tamil Nadu 2026, 11 ACs — 62 TVK, 1 DMK).
- Industries: **2 rows, NO basin total** — 0.775 MLD reach-only second-hand aggregate (A6–A9 lower urban reach, vintage unknown) + Pallavaram Tanners CETP with a blank figure (routing NGT-confirmed, no measured discharge).
- Drain courses: **0** — no published geometry; nothing fabricated.

## Biggest gaps

1. **No drain inventory at all** — 0 named drains with flows; 369 outfalls counted, unnamed. The Adyar DPR (2026 global-tender programme) is being finalised with no start date as of 18 Oct 2026; if published it should contain the first named per-outfall table and would supersede most of `drains.csv`. Re-check at next build. The WAPCOS Manapakkam Channel per-outfall inspection table exists somewhere (OA 41/2020); only its wet/dry summary is public — check the greentribunal.gov.in filing.
2. **The 2023 WQ series was NOT pulled.** The CPCB reply in NGT OA 250/2024 carries it as Annexure-1 (filed 05.03.2025), but a direct fetch of the greentribunal.gov.in PDF failed in this pass; the OA 46/2025 reply carries the same table as Annexure-2 — that is the first copy to try next (needs a live-browser pull). A NWMP 2023 PDF was also not located. The dataset is therefore a 2024-only snapshot, exactly like Cooum; no `bod/do/fc_2023` values were invented.
3. **Budgets 0/6 disclose; no per-plant NGT/MoEFCC grade; no per-plant lab values.**
4. **No current industrial discharge figure** — only a reach-only, second-hand, vintage-unknown aggregate; the CETP has no measured discharge, and its NGT-directed diversion to Perungudi STP (due 31.12.2021) may have ended the Adyar discharge — unconfirmed; re-check next build. The Cooum/Adyar action plans (RRC-approved 2025) have no public PDF; no CPCB river-tagged industry inventory exists for the Adyar.
5. **Length discrepancy +7.9 km unresolved** — the extra length sits in a ~10 km headwater reach southwest of the published Malaipattu tank source; source naming unresolved (Adanur Tank / Malaipattu tank / Adhanur Lake — possibly variant spellings of one tank, unverified). No geometry was invented or removed.
6. **The 23 MLD Nesapakkam unit's fate is unexplained** — non-operational/under rehab in Sept 2024, gone without note by July 2026; re-check at each re-pull. Tambaram 30 MLD and Pammal & Anagaputhur 27 MLD (trial run) sit in the Adyar catchment but are not river-tagged to the Adyar in §IV — re-check at next MPR pull.
7. **Marginal towns:** Puthagaram (9.95 km) and Thirumazhisai (9.80 km) sit just inside the 10 km line within coordinate error; mirrors outside are Ambattur (10.50 km — the largest near-corridor town at 466,205, a Cooum-side town) and Ayappakkam (10.79 km). Any future line revision should re-measure these first.
8. **A 1 MLD modular STP at the Adyar–Buckingham Canal intersection, Kotturpuram, inaugurated 19 Nov 2026** — needs a primary document to confirm its river assignment before rowing.
9. **No FS/E.coli values; no per-drain tapped status post-2023 plugging** (21 Adyar outfalls plugged per CMC 19th minutes; 39 targeted by CMWSSB's share of CRRT's 56 sub-projects — no names/flows).
10. **Do NOT sum Adyar + Cooum corridor populations** — their 10 km buffers overlap heavily across Chennai (Cooum GHSL 8,447,869 vs Adyar 8,331,739); adding them double-counts most of the city. Cooum/Adyar corridor overlap is 33 towns.

## Overlaps

**None.** `grep -ri adyar` over `data/ganga/` returns zero matches. `data/yamuna/work/towns_expansion/pi_town_index.json` contains an "adyar" town-index entry (a town named Adyar in a population-India town list) — a town name, not a river row. STP ids use the fresh `STP-ADY-001…006` prefix — no collision. WQ codes ADY-01…05. No Cooum rows built here; no Buckingham Canal rows anywhere in this dataset.

## Traps caught (full detail in the NOTES files)

- **Buckingham Canal kept out everywhere** — its 588 MLD of plants, its outfalls, its industries never merged into Adyar rows.
- **The 23 MLD Nesapakkam unit** (Sept 2024: non-operational, Not Complied, 0 utilised) vanished from the July 2026 MPR without note — not rowed, edition cited throughout, editions never mixed.
- **MPR "Complied" is not an NGT grade** — ngt_compliant/moefcc_compliant are blank on every row.
- **50 MLD unit utilised 52.11 MLD (104.2% of capacity) as published** — recorded as-is, not corrected.
- **Neer Vazhvu's Adyar figures are (min+max)/2 midpoints**, not CPCB means/medians — proved arithmetically, not rowed (same finding as Cooum).
- **Exam-site numbers excluded** (FC 1,026, BOD 133, COD 136, TN 57.74): FC 1,026 and COD 136 do match the TNPCB October report as quoted in CPCB's OA 46/2025 reply, but that filing quotes BOD as 30, not 133, and total nitrogen 57.74 is untraceable — BOD 133/TN 57.74 are out entirely; FC 1,026/COD 136 are context-only single monthly readings, never rowed.
- **PRS 2022 stretch max 40.0 was recorded at Nandambakkam (NWMP 10033)**, a station now retired along with 10037 (Before Golf Course, 25.0) — the current stations' 2019+2021 maxima were only 23–30.
- **Mariappan et al. 2017 Table 1 was NOT reused** (Cooum-sub-basin only); its row 30, Annai Kasthuriba Nagar, was examined and excluded (no waterway label, paper's scope excludes the Adyar).
- **Gowri et al. 2008 is NOT the source of the Adyar industrial figure** — Saravanan et al. 2019 publishes it; Gowri is cited only for the Cooum 0.4 MLD.
- **The ₹7,500 cr Urban Challenge Fund figure is an in-principle approval for the whole CMIUTM first phase**, not a ring-fenced allocation for the three waterways; the ₹735.08 cr / ₹744.60 cr figures are scheme-level, never plant budgets.
- **Pallavaram literates corrected** (14,558 → 179,375, proved by the exact sum of its 42 ward rows); **Madambakkam (CT) coordinate corrected** (Wikidata Q110635752).
