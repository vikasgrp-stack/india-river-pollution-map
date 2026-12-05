# Brahmani — Coverage and Gaps

SHORT entry, built 2026-11-29. Second wave, rank 4. The drain layer is
almost empty by design: no flow figure is published for any Brahmani
drain in any source checked.

## Headline totals

- **River:** OSM relation 8829511, centreline 503.5 km (Vedvyas
  confluence of the Sankh and South Koel → Dhamra mouth, Bay of
  Bengal). Published 480 km for the Brahmani proper; 799 km total
  including the Sankh and South Koel (541 km of it in Odisha) — NOT
  comparable with this line. 10 km corridor, 8,704 km².
- **Drains:** 2 rows, both unmeasured, both untapped, 0.00 MLD /
  0.00 TPD. Guradih Nallah, Rourkela (BOD 5.4 mg/l, 2019 avg) and
  Kisindajhor, Talcher (BOD 1.1 mg/l, 2019 avg). No measured drain, no
  estimated drain, no drain course (0 courses — no published geometry).
- **STPs:** 3 rows / 72 MLD, all operational. Rourkela Ruptala-Balughat
  40 MLD (SBR, utilised 17.1 MLD), SAIL Rourkela township 30 MLD
  (MBBR, inaugurated 27 Aug 2025, utilisation unknown), Talcher
  Mandapal WWTP 2 MLD (WSP, utilised 2 MLD, 2021 vintage). Utilised
  19.1 MLD of 42 MLD assessed capacity (45.5%). NGT/MoEFCC compliance:
  null on all 3 — no per-plant grade is published anywhere.
- **Budgets:** 1 of 3 discloses (SAIL ~₹96 crore reported project
  cost, not a government sanction; alternate ₹96.63 crore via
  ProjectX India, not re-verified). Rourkela and Talcher disclose
  nothing. No funds-released/utilised figure for any plant.
- **Water quality:** 43 stations (20 main stem BRM-01..20 + 23
  tributary BRM-21..43), CPCB NWMP 2024 annual means/medians/minima
  only — no multi-year series anywhere. Worst by BOD: South Koel at
  Manoharpur (BRM-24, tributary), 5.3 mg/l. Worst main stem: Panposh
  D/s (BRM-02), BOD 4.1 mg/l, FC median 22,000 MPN/100 ml (8.8×).
  DO never below 4.0 mg/l on annual minima (lowest 4.1, Panposh D/s).
  Only 3 of 43 stations exceed 3 mg/l BOD; only 2 of 39 with FC data
  exceed 2,500 MPN/100 ml.
- **Priority:** Priority V in both CPCB editions. Headline max BOD:
  PRS 2022: 5.6 → PRS 2025: 5.7 (rose 0.1 — it did NOT ease).
  Annual maxima (MPR Annexure-7(a)): 2022: 5.7, 2023: 5.3, 2024: 4.3,
  2025: 4.8, Jan–Jun/Jul 2026: 4.4. Remark: "No Improvement".
- **Towns:** 19 (14 in-corridor + 5 flagged basin), Census 2011 sum
  988,514 (in-corridor 772,595; flagged 215,919). All 19 MLAs verified
  (Odisha Assembly Election 2024). 9 featured.
- **Corridor population:** GHSL GHS-POP R2023A 2020: 4,270,081;
  WorldPop 2020 100 m UN-adjusted cross-check: 4,058,147 (computed,
  −5.0%).
- **Industries:** 15 rows, 0 with an effluent figure. No basin total.
  Only quantified figure: NALCO consented cap 2.64 MLD (rainy season
  only) — a cap, not a discharge.

## What is covered

- Full WQ layer: 43 NWMP 2024 stations with annual means/medians/
  minima, BOD/DO/pH/FC/FS where published, plus June/July 2026
  single-month MPR readings in the per-row `source` strings.
- Full STP layer for the basin's three plants, with the SAIL township
  plant (absent from the MPR's state list) found via Ministry of Steel
  / Newsmantra.
- Full town layer with Census 2011 populations, MLAs (2024), and
  centreline distances measured at assembly.
- River line + 10 km corridor + GHSL/WorldPop populations, both
  computed (WorldPop is a real computation, not a placeholder).

## Biggest gaps

1. **No drain inventory exists.** The MPR drain table has exactly one
   row and it is the Rourkela STP outlet, not a drain. No CPCB drain
   PDF for the Brahmani was found. The two named drains carry BOD
   only — no flows, no loads, no courses. Any future MPR with a drain
   table would change this layer completely.
2. **No STP budgets for the two municipal plants.** Rourkela 40 MLD
   and Talcher 2 MLD disclose no sanctioned cost, funds, contractor
   or dates. The SAIL ₹96 crore is a reported project cost, not a
   sanction.
3. **No NGT/MoEFCC compliance grade for any plant.** The Rourkela
   outlet lab values (BOD 3.8, FC <1.8) are effluent readings, not a
   grade — recorded as such, not converted.
4. **No multi-year WQ series.** Every station is a 2024 snapshot;
   `bod_trend` is null everywhere. The only history is the
   Annexure-7(a) stretch-level annual-max series (2017–2026).
5. **8 MPR-only stations have no NWMP row** (incl. Guradih nallah —
   FC 160,000, June 2026 single-month, 64×, tributary only). They are
   preserved in `wq_NOTES.md`, not rowed.
6. **SAIL township STP discharge unproven.** Whether its treated
   effluent reaches the Brahmani is not stated in any source — no
   discharge point assumed.
7. **No per-unit industrial discharge anywhere.** NALCO, NTPC
   Talcher, Tata Steel Meramandali, JSPL Angul, MCL Talcher: no MLD
   figure in any public source checked. The four-rivulet industrial
   route (Bangaru, Nandira, Damasala, Ganda Nullahs) is attested only
   via the CPCB report to the Odisha High Court, whose full 108-page
   text was not located.
8. **Angul and Dhenkanal have no STP** — stated, not a data gap in
   the file, but the basin's two big towns without treatment.
9. **Byasanagar (Jajpur Road) is borderline**: 10.19 km from the
   centreline, 0.19 km outside the corridor, within simplification
   noise. Kept flagged on the measured figure.

## Corrections made at assembly (all verified against the source text)

- **Annexure-7(a) series:** the verification brief's series was
  misaligned by two years. Correct series (June 2026 MPR, read
  positionally by the assembler): 2017: 6.0 (V), 2018: 7.6 (IV),
  2019: 5.3 (V), 2020: 6.3 (IV), 2021: 5.6 (V), 2022: 5.7 (V),
  2023: 5.3 (V), 2024: 4.3 (V), 2025: 4.8 (V), Jan–Jun 2026: 4.4 (V).
  The alleged Annexure-vs-status-table discrepancy does NOT exist —
  both give 2024: 4.3 and 2025: 4.8.
- **PRS headline maxima:** the brief's "BOD eased 5.7 → 4.8" is wrong
  twice over. PRS 2022 max is **5.6** (Odisha chapter table + stretch
  list; Annexure I station maxima Panposh D/s 5.6, Rourkela D/s 5.3,
  Attaghat 4.6), PRS 2025 max is **5.7** (Annexure II station maxima
  2022–23: Panposh D/s 5.7, Rourkela D/s 5.3, Attaghat 4.8; Annexure
  VIII stretch list 5.7 V). The 4.8 is the 2025 annual maximum in the
  MPR tracking table, not the PRS 2025 headline max. The worker's
  "5.7 in both" and "identical triple" claims were also wrong and
  were corrected in `wq_NOTES.md` and in the BRM-02/BRM-04 `source`
  strings (PRS 2022 maxima 5.7 → 5.6 and 4.8 → 4.6). The corrected
  PRS 2022 triple (5.6/5.3/4.6) IS consistent with Annexure-7(a).
- **Town classifications:** measured at assembly; Dhenkanal (7.92 km)
  and Sayadpur (7.65 km) flip IN; Rajgangpur (21.45 km), Angul
  (16.25 km) and Byasanagar (10.19 km) flip OUT. See
  `people_NOTES.md`, assembly appendix.
- **Kusumi inheritance withdrawn:** the MPR places Kusumi "Along
  Tangi" and the Kusumi River in Nayagarh merges with the Mahanadi —
  not a Brahmani drain, not rowed. See `drains_NOTES.md`.
- **Bonaigarh town point confirmed:** 1.64 km from the centreline —
  the real town on the upper reach, closing the river worker's
  road-hit flag.

## Overlaps checked

- **Ganga file:** no Brahmani rows and no Brahmani mentions at all
  (recursive grep over `data/ganga/`, 2026-11-29). Nothing to move.
- **Mahanadi file:** excludes the Talcher/Angul cluster as
  Brahmani-system in its NOTES (not as rows); the Brahmani file
  inherits Guradih, Kisindajhor and Banguru from that exclusion.
  Banguru is a "No drain" case; Kusumi's inheritance is withdrawn
  (above). No rows were moved or duplicated.
- **Brahmani vs Brahmaputra ids:** this file uses STP-BRM-001…;
  STP-BRA belongs to the Brahmaputra file. No collision.
- **Do NOT sum Brahmani + Mahanadi corridor populations** — the
  buffers are adjacent in the delta and overlap around the
  Kharasrota/Brahmani confluence zone; adding them double-counts.

## Traps honoured

- Nandira Jhor: Priority III only in 2017 (max BOD 13.0); Clean
  every year since 2019; NOT a PRS 2022/2025 stretch; never label it
  Priority III.
- Guradih nallah: Priority III 2017 (11.3), IV 2018–2024, V Jan–Jun
  2026 (5.8); a legacy tracked stretch, NOT a PRS 2022/2025 stretch,
  NOT the main stem. Its FC 160,000 (June 2026 single-month) must
  never be presented as a main-stem reading.
- "BOD up to 39" press claim: excluded as unverified (contradicts
  the whole OSPCB series, max ever 7.6).
- Manoharpur (BRM-24) BOD 5.3 is a skewed mean (range 1.0–12.2) with
  no bacteriological row — its FC is unknown.
- SAIL RSP lagoon polishing pond is the stated Brahmani discharge,
  not the SAIL township STP.
- NALCO 2.64 MLD is a consented cap (rainy season only), not a
  discharge volume.
- The 799 km published length includes the Sankh and South Koel;
  the Brahmani proper is ~480 km (OSM centreline 503.5 km).
