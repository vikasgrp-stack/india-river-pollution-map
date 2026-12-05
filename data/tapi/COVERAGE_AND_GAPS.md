# Tapi — Coverage and Gaps

## Headline totals (all recomputed from the files; see analysis.json)

- **River:** OSM centreline 792.9 km (relation 6048892, Multai → Gulf of Khambhat near Hazira/Dumas); published 724 km (Wikipedia infobox + CWC / India-WRIS Tapi Basin report) — the +68.9 km gap is flagged in river_NOTES.md, not resolved. Waterwaymap.org independently lists the OSM Tapi at 793 km.
- **Drains: 66** — 9 measured / 57 estimated / 0 unmeasured; measured 14.50 MLD / 0.67 TPD (all Nepanagar–Burhanpur, MP May 2019); estimated 381.14 MLD / 95.32 TPD (Gujarat 50 drains 370.15 MLD, Bhusawal 7 nalas 10.99 MLD); tapped 0 / partial 7 / untapped 59.
- **STPs: 84 rows, 87 physical plants, 2,777.39 MLD** — 44 operational (2,111.15 MLD) / 1 under trial run (51.72 MLD) / 5 under construction (96.60 MLD) / 34 proposed (517.92 MLD); utilised 1,387.09 MLD = 66.1% of assessed capacity (operational + trial rows with a known utilisation, 2,098.29 MLD); NGT 0 meet / 0 fail / 84 not assessed; MoEFCC same; budgets 3 of 84 disclosed (₹335.35 crore).
- **Water quality: 34 stations** (16 main stem + 18 tributary/coastal); worst by BOD TAP-19 Purna at Dhupeshwar 7.3 mg/l (2024 annual mean, n=6); highest main-stem mean Bhusawal 5.7 mg/l; worst by FC Amravati at Dadhal 43 MPN/100 ml median (n=10; the raw max Kukurmunda 170 rests on n=1); lowest DO Burai 2.3 mg/l; worst stretch Pedhi, Priority III (PRS 2025); Gujarat Tapi delisted by PRS 2025.
- **Towns: 38**, Census 2011 sum 6,222,517; MLAs 38/38 verified (20 BJP, 2 Shiv Sena — 22 distinct MLAs).
- **Corridor population (GHSL 2020): 11,381,919**; WorldPop cross-check COMPUTED 11,216,301 (1.5% below GHSL) — the first river where the WorldPop check computed (complete copy found in the Godavari work dir; the Sabarmati copy is still incomplete).
- **Industries: 22 rows**; only 1 carries a reported discharge figure (Reliance Hazira, 44.702 MLD); no basin total.
- **Drain courses: 0.**

## The story in one line

This is the "what good management looks like, and where it still fails" river: Surat runs 11 operational plants at 1,812.50 MLD and treats two-thirds of what they receive, the Gujarat and MP reaches sit at 1.0–2.0 mg/l BOD — yet 59 of 66 drains are untapped, a third of STP capacity is still only proposed, no plant anywhere has a published pass/fail grade, and the pollution that exists sits in the Maharashtra middle reach (Bhusawal–Ajnad–Ubad) and the Purna/Burai/Mor tributaries. The wiring text must lead with that contrast, not with a single worst number.

## Gaps — drains

1. **No per-drain BOD for the 50 Gujarat drains** — the Gujarat Revised Action Plan's Tables 3/4/5 (drain particulars, drain water quality, sub-tributary effluent) are known to exist but the RAP could not be downloaded (Docslib JS-gated). If retrieved, some or all Gujarat rows could become measured.
2. **Maharashtra beyond Bhusawal is blank**: no named drain on the Tapi main stem for Raver, Faizpur, Savda, Muktainagar, Nandurbar, Shahada; Jalgaon drains to the Girna (tributary, excluded). No Khandwa/Multai drain data either.
3. **The 8th Bhusawal nala is unnamed** (study says eight, Table 2.2 lists seven) — if named, the 11.00 MLD must be re-apportioned across 8, not added on top.
4. **Abrama/Uttaran (Surat)** discharge untreated effluent per the QUAL2Kw study but have no published flow — no rows; the 165.0 MLD treated Surat discharge is unassigned to any drain (STP-layer figure).
5. **Vintages are old**: Gujarat Feb 2022, MP May 2019, Bhusawal nala inventory Dec 2013 — no later MPR was retrieved; a later Gujarat/Maharashtra MPR could re-vintage rows.
6. **Burhanpur tapped status is a judgement call** (Partially tapped): the 2008 NRCP interception scheme exists, but the same plan calls the old treatment system non-functioning and lists interception as work in progress; scheme capacity 6 MLD < 11 MLD nalla flow. Flip to Untapped or Tapped if a later source settles it.

## Gaps — STPs

1. **No compliance evidence at all** — 84/84 ungraded; no per-plant lab value, no inspection date anywhere. Surat's MPR "Compliance" flags are unverifiable and recorded as artefacts, not grades.
2. **81 of 84 budgets undisclosed**; no funds released/utilised or contractor figure is published for any plant except one contractor (Surjit Construction, Chopda, work order 04.10.2024). Scheme-level costs that exist but cannot be attributed to one plant (NRCD ₹971.25 cr, SUDA DPR ₹591.67 cr, Dhule ₹721.69 cr, Surat NZ ₹108.91 cr, Bhesan ₹58.38 cr, Jalgaon other projects ₹382.5 + ₹292.82 cr, Jal Hi Amrit ₹100.55 cr incentive) are in stp_budgets_NOTES.md only.
3. **A third of capacity (517.92 MLD) is still proposed**, concentrated in Surat itself (6 plants, 470 MLD) plus Maharashtra towns with no working plant.
4. **Khadsad 100 MLD vanished** from the Aug 2026 Gujarat MPR with no explanation; **Tarsadi 9 MLD's basin is unresolved** (likely Kim, not Tapi) — both excluded and documented.
5. **Utilisation swings wildly month-to-month** with no explanation — Dhoran Pardi collapsed 10.42 → 0.19 MLD between Jul and Aug 2026; Asarama 32.45 → 19.00.
6. **Maharashtra data is a year older** (Jul 2025) than Gujarat/MP; Dhule's Apr 2026 and Amalner/Pachora's Dec 2025 completion dates have passed with no newer MPR to confirm them.
7. **The 15 village plants (Tapi Suddhikaran clusters 1–4, 12.86 MLD, STP-TAP-035…054)** exist in one MPR table only — no utilisation, technology, or budget published. They are operational but excluded from the utilisation denominator (66.1% is of assessed capacity, 2,098.29 MLD); the STP worker's 65.7% used full operational capacity (2,111.15 MLD) instead. The STP worker's NOTES say "14 village plants" — a miscount; the file has 15 rows.
8. **Khandwa stays in the Narmada file, not here** — do not add it to Tapi.

## Gaps — water quality

1. **No multi-year annual-mean series anywhere** — no trend for any station; the 2013 comparison is two points, 11 years apart, with 2013 n= unpublished (in wq_NOTES.md only).
2. **No NWMP 2024 station at the Multai origin, in the estuary below ONGC Bridge, or at Prakasha** (30044, stretch max 9.6) / Ajnad-duplicate (30043) — the two PRS 2025 stations.
3. **No 2024 station for Denwa** (2013 BOD 2.4) **or Morna** (2013 BOD mean 26.6, max 78 — the basin's highest 2013 mean; current state unknown).
4. **FS is at the 2 MPN/100 ml reporting floor** at all 28 stations where published (range 2–2 at 26 of them) — effectively uninformative; FS unpublished for 6 stations.
5. **No MP MPR single-month readings** found in usable published form for the Nepanagar–Burhanpur–Hatnur stations; no NWMP 2023 bulletin parsed.
6. **CPCB and MPCB disagree on several stretch priorities** (Tapi III vs IV, Purna III vs V, Pedhi IV vs III) — the file follows CPCB; disagreements are in wq_NOTES.md.

## Gaps — towns

1. **Four flagged district HQs fail the 10 km corridor test** and are included on the Mahanadi Raipur precedent: Jalgaon 12.16 km, Betul 15.71 km, Nandurbar 16.19 km, Vyara 16.21 km.
2. **Athner → Betul AC** rests on delimitation-order text rather than a town-level list; **Surat West** is a judgement call (city spans 7 seats). Both should be confirmed against a town-level AC list if one surfaces.
3. **Baben (CT) at 10.03 km** could flip in on a buffer-polygon re-measure (sources disagree 10.03–11.75 km); Chopda 10.39 km, Shahade 10.81 km, Faizpur 11.06 km, Uchchhal 11.95 km, Bardoli 12.34 km (Mindhola, not Tapi), Nawapur 15.15 km, Dhule 39.84 km, Khandwa 43.51 km (Narmada town) are excluded.
4. **Chhanera's coordinate is unresolved** (~40 km discrepancy between sources) but the town is excluded on either reading.
5. **Anomalies recorded, not smoothed**: Akkalkuwa sex ratio 344 / literacy 94.99%, Mora 253 / 96.10%, Limla 97.61% — all DCHB-verified across three Part B repeats.

## Gaps — industries

1. **Zero published actual discharge volumes for every unit except Reliance** — AM/NS's pre-ZLD estuary discharge volume is unknown (biggest single gap); nothing for ONGC, KRIBHCO, NTPC Kawas, HWP Hazira, Bhusawal, Jalgaon, or any Surat unit.
2. **No per-unit effluent table for the Maharashtra stretch** in any MPR/action plan read; Khandwa/Nandurbar and the Purna/Girna tributary catchments not inventoried; the Jalgaon nala→Girna link unverified.
3. **Gujarat MPR itself leaves statewide industrial effluent generation blank** ("Details are being prepared", Nov 2021). CETP figures are c.2016–18 vintage; SIEL capacity conflict (50 vs 100 MLD); Baleshwar Creek outfall route unverified.
4. **AM/NS post-ZLD position rests on the company's own compliance claim** vs an unverified Oct 2026 activist complaint alleging ongoing untreated discharge.
5. **Three source PDFs could not be downloaded via curl** (Reliance EAC minutes Feb 2017, ONGC Hazira EC compliance, AMNS Dec 2023 compliance) — figures from them rely on indexed text and are flagged as such in the notes; the Gujarat Tapi RAP Table 2 (industries in the watershed) was likewise not retrievable in full.

## Gaps — river / population

1. **River length unresolved**: OSM centreline 792.9 km vs published 724 km (+68.9 km, +9.5%). Not a chaining error (exact endpoint matching, no connectors); waterwaymap.org independently lists the OSM Tapi at 793 km.
2. **WorldPop cross-check computed** (11,216,301, 1.5% below GHSL) from the complete copy in the Godavari work dir — the first river where it computed. The Sabarmati copy remains incomplete (463 MB of 1.65 GB).

## Traps caught

- **The Surat trap**: Surat's five textile CETPs (322.2 MLD load on 355.5 MLD capacity) do NOT discharge to the Tapi — they discharge to khadis (Bhedwad, Unn, Kadodara, Baleshwar) meeting the Mindhola estuary and the Gulf of Khambhat. They are in the file as boundary markers with blank volumes. GPCB's claim of "no industrial wastewater discharge into the Tapi" is true for the CETPs but conflicts with Reliance's 44.702 MLD estuary discharge and AM/NS's pre-29 Jul 2023 estuary discharge.
- **Nepa Ltd's only published discharge (81.2 MLD, c.1994 paper) was excluded** — ~30 years old, pre-closure/modernisation, and the mill halted production again 18 Oct 2026 (coal exhausted).
- **Bhusawal corrected**: the population formula (187,421 × 185 × 0.8 = 27.74 MLD) was rejected — the Maharashtra MPR Sep 2021 gap table publishes Bhusawal sewage generation as 11.00 MLD with 0.00 treatment. The rejected computation is auditable on the rows.
- **Khandwa is a Narmada town** (43.51 km from the Tapi centreline) — it stays in the Narmada file.
- **Vadodara excluded** (Vishwamitri, not Tapi). **Bardoli excluded** (Mindhola, not Tapi). **Tarsadi excluded** (basin unresolved, likely Kim).
- **Hajira trap**: the town is Hajira (INA) 5,562; the 16,724 figure is the revenue village, a different Census unit.
- **Songadh AC abolished 2008** — Songadh town is in Nizar (ST), proven from ECI Delimitation Order No. 33 (Gujarat) 2008. Yawal AC also abolished 2008 (→ Raver); Parola AC abolished.
- **Bhusawal TPS consented cap (7.0 MLD) is not a discharge**: the consent requires full reuse/plantation — no river outfall authorised.
- **Kukurmunda FC 170 rests on n=1** (single reading, not a median) — the file's FC maximum by value; the maximum median is Amravati at Dadhal, 43 (n=10).

## Overlaps

**None.** Zero "tapi" matches in `data/ganga/`. STP ids use the fresh STP-TAP-001…084 prefix — no collision.

## Verification

`work/verify_tapi.py` exits 0: **80 pass / 0 fail / 2 findings**. The two findings are towns named in drains.csv / stps.csv / industries.csv with no people.csv row (villages and industrial localities, plus STP towns beyond the 10 km corridor test — Amalner, Bardoli, Chopda, Dhule, Kamrej, Pachora, Shirpur — all documented as exclusions in people_NOTES.md, no rows added silently). The coordinator independently recomputed every headline figure from the files before writing analysis.json — all match the workers' reports except the utilisation denominator (66.1% of assessed capacity vs the STP worker's 65.7% of full operational capacity; see Gaps — STPs #7) and the village-plant count (15 rows in the file vs "14" in stps_NOTES.md).

## Wiring notes (for the next worker)

- Extend `loadRiverData`'s `stp_budgets.csv` load to Tapi.
- The story is the contrast — Surat's working plants vs the untapped drains, the Maharashtra middle reach and the Purna/Burai/Mor tributaries — not a single worst number. Lead with it, and state plainly that no plant has a published pass/fail grade.
- Industries have **no single effluent total** — do not sum the bases. Do not present the Surat CETP 322.2 MLD as a Tapi load (Mindhola estuary/sea).
- WQ per-year columns are 2024 snapshots only; the per-year chart will show "—" with the caveat.
- Utilisation 66.1% is of assessed capacity (2,098.29 MLD); the 15 village plants (12.86 MLD, no published utilisation) are excluded from that denominator.
- Never present the shut-down or proposed plants as operating capacity (6 Surat plants, 470 MLD, are proposed).
