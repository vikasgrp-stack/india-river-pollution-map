# Yamuna — coverage and gaps (updated 27 Nov 2026 audit + re-pull)

What the public record actually covers for the Yamuna, what this dataset
holds, and what is genuinely unavailable. Read with
`AUDIT_NOTES_20261127.md` (what the audit verified/fixed) and the
per-dataset NOTES in `~/workspace/yamuna-river-pollution-map/data/`.

## Counts — before vs after the 27 Nov 2026 audit + re-pull

| File | Before | After | What changed |
|---|---|---|---|
| drains (rows) | 50 | **56** | +6 (4 CPCB-2026 Haryana drains, 2 Delhi drains). Gocchi Drain confirmed present. |
| drains — measured / estimated / unmeasured | 38 / 2 / 10 | **41 / 2 / 13** | Measured 4,664.41 MLD / 358.42 TPD → **4,961.64 / 368.07**. |
| STPs (rows) | 115 | **117** | +2 NEW-* plants approved 12 Nov 2026 (Rithala 159 MLD, Sen Nursing Home Drain 91 MLD — null geometry, not yet built). |
| STPs — capacity / operational | 5,226.56 MLD / 113 | **5,506.56 MLD / 113** | +250 MLD approved, 0 operational yet. |
| STPs — NGT compliant | 3 of 115 | **3 of 117** | The 2 new plants are not assessed. |
| STPs — by state | Delhi 37, Haryana 36, UP 40, HP 2 | **Delhi 37, Haryana 41, UP 35, HP 2** | Audit fix: 5 Gurugram plants were mis-filed as UP (see AUDIT_NOTES). |
| water quality stations | 35 | **35** | Verified against the RSQ annexure (33) + NGT Table 1 (2). No additional published series found. |
| towns | 45 | **120** | Census-town sweep DONE 27 Nov 2026 (work/towns_expansion/): +75 towns (UP 68, Haryana 5, Uttarakhand 2); corridor town population 28,665,980 (2011). 182 corrections to the old 45 logged. 31 candidates still lack coordinates — true count likely above 120. |
| drain courses | 2 | **3** | Najafgarh extended to 122.48 km; Shahdara added (12.54 km, approximate — visual satellite check still wanted). |
| industries (plotted / total rows) | 4 / 5 | **17 / 18** | All 13 Delhi CETPs added as individual rows. `industries.csv` (18 rows) added to the Vercel copy. |
| budgets — disclosed / partial / undisclosed | 2 / 36 / 77 | **4 / 36 / 77** | +2 disclosed (the new plants); 10 rows' project status → completed (JICA Oct 2026 inaugurations). |

(All workstreams have now landed; no rows are TBD.)

## Why Yamuna still has fewer points than Ganga — the honest explanation

The gap is real and mostly reflects the public record, not the build:

1. **Drains — 50 vs Ganga 609.** The Ganga figure comes from a single
   CPCB Pre-Monsoon 2023 inventory that lists every drain on the Ganga
   and its tributaries (437 main stem + 172 tributary). **No equivalent
   CPCB drain inventory exists for the Yamuna.** The Yamuna's 50 are
   the 29 drains in the CPCB Dec 2023 NGT status report (Delhi 24 +
   Haryana 5, the ones with published flow/BOD) plus the 21
   Prayagraj/Fatehpur drains from the Ganga inventory's Yamuna section.
   The Supreme Court (4 Nov 2026, NOIDA v. State of UP) recorded that
   **520 drains** discharge wastewater into the Yamuna — the other ~470
   are mostly small, unnamed or unmeasured drains with no published flow
   data. They are a gap in the public record, not an omission by choice.
   Delhi alone has 22 drains (18 monitored by DPCC); the NGT report
   covers the ones with published figures.
2. **Towns — 120 vs Ganga 493.** The Ganga 493 came from a full
   Census-2011 town sweep (every statutory + census town within 10 km
   of the river, state by state). The Yamuna file now has the same
   sweep (27 Nov 2026, work/towns_expansion/): 120 towns, every
   Census 2011 town whose centre falls inside the 10 km buffer, plus
   the 19 existing Tier 2 towns outside it. The remaining gap is real:
   the Ganga main stem is longer (2,125 km + Hooghly 480 km vs Yamuna
   1,504 km) and passes more towns; and **31 Census 2011 towns could
   not be buffer-tested because no coordinates were found for them**
   (mostly around Prayagraj and Palwal/Sonipat — several are very
   likely inside the buffer), so the true Yamuna count is above 120.
   The sweep also corrected 182 fields in the old 45 (populations,
   literacy, sex ratio, urban shares, MLA names/sources, distances;
   see people_NOTES_addendum_20261127.md).
3. **Water quality — 35 vs Ganga 115.** The Ganga series runs 2014–2025
   from the Ganga Knowledge Portal. **No usable 2014–2020 annual Yamuna
   series exists publicly** (the Portal carries Ganga files, not Yamuna
   files — checked 23 Nov 2026). The 35 are the 33 stations in the
   Rajya Sabha Q.2649 annexure (2021–2025) + 2 from the NGT report.
   DO values are midpoints of reported min–max ranges, not measured
   means.
4. **Drain courses — 3 vs Ganga 20.** Najafgarh (122.48 km), Barapulla
   (2.76 km) and Shahdara (12.54 km, approximate) are the only courses
   drawn. The other big Delhi drains (Delhi Gate, Sarita Vihar, …) are
   drains in the ground but not named waterways in OSM, and the unnamed
   ways for them could not be verified to the same standard in this
   pass. The Ganga file drew 18 of its 20 courses from unnamed OSM ways
   verified against satellite imagery; the Shahdara course added here
   has not had that satellite check yet.
5. **Industries — 17 plotted vs Ganga 25.** The 13 Delhi CETPs are now
   individual rows; the remaining plotted rows are the Panipat and
   Yamunanagar clusters, Mathura Refinery and the Delhi CETP aggregate
   (kept alongside the individual rows). CPCB inspects GPIs and
   publishes aggregate counts (189 inspected in 2024, 49 uncompliant)
   but **no per-unit list with locations or effluent figures** — the
   189-GPI aggregate row therefore stays unplotted.
6. **Budgets — 60 of 100 undisclosed.** The only per-project source is
   NMCG "at a Glance" (Jul 2020): 20 Yamuna projects, ₹4,205.08 crore
   sanctioned, 1,839.07 MLD. It publishes no funds released/utilised,
   contractor, award date or completion dates — for any plant. A
   post-2020 disclosure search (NMCG/DJB/DPCC) is in progress.
7. **No party attribution for Yamuna plants.** The Ganga file's
   built-under / managed-now party lines come from a dedicated research
   pass (build years + state governments) that was never done for the
   Yamuna's 100 plants. The lines are omitted, never guessed.
8. **Towns: no religion shares, no 20-year ruling history.**
   Livelihoods now carry the district 4-category worker shares
   (cultivators / agricultural labourers / household industry / other
   workers) for all 120 towns, compiled in the 27 Nov 2026 expansion.
   Religion shares and the 20-year ruling history are still not
   compiled; the flyout says so plainly.

## What is genuinely unavailable in public sources (not just un-built)

- A CPCB Yamuna drain inventory equivalent to the Ganga's 609-drain PDF.
- Per-drain flow/BOD for the ~470 smaller Yamuna drains (SC: 520 total).
- Per-plant effluent (BOD/COD/TSS/FC) values for most Yamuna STPs beyond
  the NGT report's 2023 monitoring rounds; no per-plant TN value
  published anywhere.
- Plant-site coordinates for any Yamuna STP (all points are town
  centroids by necessity).
- Funds released vs utilised, contractor names, award/completion dates
  for Yamuna STP projects (beyond the 2 disclosed + 36 partial
  sanctioned costs).
- Operator names per Yamuna plant.
- A continuous pre-2021 Yamuna water-quality series.
- A geocoded, per-unit list of the 189 grossly polluting industries.
- Religion shares / 20-year ruling history for Yamuna towns (not
  compiled; Ganga towns have them). Worker-category livelihood splits
  ARE now compiled (district shares, 27 Nov 2026 expansion).
- Coordinates for 31 Census 2011 towns (mostly around Prayagraj and
  Palwal/Sonipat) — no geocodable source found in Nominatim, Wikidata,
  Wikipedia or Maps of India; several are very likely inside the 10 km
  buffer, so the true town count is above 120.

## Open decisions for the parent (not taken unilaterally)

1. **Prayagraj STPs:** all 10 stay in the Ganga file, including
   Numayadahi 50 MLD (discharges to the Yamuna). Moving it to the
   Yamuna file would also move its budget/operator/party rows (Ganga
   145 → 144 plants, Yamuna 115 → 116). Drains follow the
   receiving-river rule; STPs currently do not. Decide before push.
2. **Ganga drain count change:** the overlap fix moves Ganga 609 → 588.
   The CPCB published totals still describe the full 609-row inventory;
   the file now holds the 588 Ganga-discharging rows. The app.js
   hardcoded numbers are listed in
   `data/ganga/drains_NOTES_addendum_20261127.md`.
