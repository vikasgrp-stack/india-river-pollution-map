# Ghaggar — drains layer NOTES

Worker: drains layer only. Outputs: `drains.csv`, `drains.geojson` (25 rows, 1:1).
No app code touched, nothing pushed. Built 2026-11-29.

## Headline figures

| Scope | Rows | Measured flow (MLD) | BOD load (TPD) |
|---|---|---|---|
| Punjab (Feb 2020 table) | 12 measured | 310.35 | 7.63 |
| Haryana drains, excl. Markanda (Feb 2025 table) | 11 measured | 225.73 | 16.58 |
| Markanda River (tributary, Feb 2025 §XIII(a) row 6) | 1 measured | 60.15 | 1.38 |
| Haryana incl. Markanda | 12 measured | 285.88 | 17.96 |
| **All drains, excl. Markanda** | **23 measured** | **536.08** | **24.21** |
| All rows incl. Markanda | 24 measured | 596.23 | 25.59 |
| Bagna Drain (unmeasured) | 1 unmeasured | — | — |
| **Total rows** | **25** | | |

Loads are my arithmetic: `flow_mld × bod_mg_l / 1000`, rounded to 2 dp per row.
Totals are computed from full-precision source flows; the CSV `flow_mld` column is
written to 2 dp, so summing that column gives 310.34 / 7.64 for Punjab (0.01 rounding
drift) instead of 310.35 / 7.63. The 0.01 differences are rounding artefacts, not
source disagreements.

Counts: measured 24, estimated 0, unmeasured 1. Tapped ("True") 2 — both are STP
effluent discharges (see below); all other rows "False" / "Untapped".

Biggest drains by flow: Sirhind Choe 102.86 MLD (BOD 9.5); Patiala Nadi 94.52 MLD
(BOD 38.55); Singh Nallah Choe 60.00 MLD (BOD 102); Markanda River 60.15 MLD (BOD 23,
tributary, not a drain); Pachisdara Drain 55.05 MLD (BOD 24.57).
Biggest by BOD load: Singh Nallah Choe 6.12 TPD; MDC Drain 4.14 TPD; Patiala Nadi
3.64 TPD; Ambala Drain 3.47 TPD; Ghail Drain 1.44 TPD. Highest BOD: Ambala Drain
110 mg/l; Singh Nallah 102; MDC Drain 92; Ghail 80; Sagarpara (Punjab) 67.88.

## Sources used (all public, all named per row)

1. **Punjab MPR Feb 2020, Annexure-I Table 2** — "Details of drains contributing to
   pollution in River Ghaggar" (stretch Mubarakpur to Sardulgarh, Priority I), 12 rows
   with flow + avg BOD + avg Faecal Coliform. Local copy:
   `work/drains/raw/punjab_mpr_feb2020.pdf`, transcription
   `work/drains/raw/punjab_mpr_feb2020_table2.txt`.
   URL: https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/2_Punjab MPR Feb-2020.pdf
2. **Haryana MPR Feb 2025, §XIII(a)** — "Water quality and flow of major drains
   joining river Ghaggar" (HSPCB letter I/271997/2025 dated 27-05-2025), 12 rows with
   flow + BOD + F. Coli (rows 1–5 have no F. Coli — column blank in the PDF) and a
   latitude/longitude per row. Local copy:
   `work/drains/raw/haryana_mpr_feb2025.pdf`, transcription
   `work/drains/raw/haryana_mpr_feb2025_section_xiii_a.txt`.
   URL: https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/42_Haryana - MPR Feb 2025.pdf
3. **HPSPCB / NGT Executing Committee Interim Report, 28 Jan 2019** (NGT OA 138/2016
   & 139/2016), Table 2 — "List of 13 major drains directly discharging into river
   Ghaggar". Direct download from `https://hppcb.nic.in/NGT/IREC.pdf` **failed from
   this VM** (curl returns 000, even with a browser User-Agent); the table was
   transcribed from the search crawler's cached copy of the PDF (crawled 2026-02-12),
   saved as `work/drains/raw/hpspcb_interim_jan2019_table2_transcription.txt`. No local
   PDF copy could be saved. Table 2 gives approx. discharge only (no BOD), so it
   contributes exactly one row (Bagna Drain, unmeasured) plus confluence villages used
   for Punjab plotting (see below). **Correction to the task brief: Table 2 is the
   PUNJAB list of 13 drains, not an HP list.** The report's HP discussion (§2.1) is
   qualitative only (Markanda / Jattan Wala Drain, Kala Amb); it contains no HP drain
   table with flows.

## The two re-reads (Haryana §XIII(a) rows 1 and 6) — done in the PDF itself

The verification pass warned that text extraction scrambles column order on rows 1
and 6. I re-read both rows with `pdftotext -bbox` (exact word x-coordinates against
the header columns: Flow ≈ x400, BOD ≈ x457, F. Coli ≈ x504) on the downloaded PDF.

- **Row 6, Markanda River, Bhagal Bridge — verification pass CONFIRMED.** Bbox:
  flow "60.15" at x≈400, BOD "23" at x≈459, F. Coli "45,000" at x≈504. Flow 60.15
  MLD, BOD 23 mg/l. Consistent with HPSPCB's Jan 2026 Markanda BOD of 28 mg/l before
  the Ghaggar confluence.
- **Row 1, Discharge of STP Sec-28 Panchkula — verification pass CORRECTED.** Bbox:
  "8.50" sits at x≈403 (the Flow column) and "12" sits at x≈460 (the BOD column).
  The PDF's own layout says **flow 8.50 MLD, BOD 12 mg/l** — the verification pass
  had the two values swapped (12 MLD / BOD 8.5). Independent corroboration: the
  Haryana MPR July 2020 drain table lists this same STP discharge at flow **8.50**
  MLD (BOD 3.8 in that vintage), and the Dec 2018 Haryana Ghaggar action plan's
  monthly flows for the STP discharge are 8–9.8 MLD. The row is therefore recorded
  as flow 8.50, BOD 12. (The swap does not change the load: 8.5 × 12 = 12 × 8.5 =
  0.10 TPD either way; it does lower the Haryana flow total by 3.5 MLD, from the
  verification pass's ≈289.4 to 285.88 MLD including Markanda.)
- All other Haryana rows were also checked against the bbox positions: flow values
  sit at x≈400, BOD at x≈457, F. Coli at x≈504 in every row. Rows 1–5 have **no**
  F. Coli word anywhere in the PDF (the column is blank), confirming the verification
  pass's "do not use" instruction — no FC is recorded for Haryana rows 1–5.

## The Markanda-as-tributary decision

§XIII(a) row 6 is the **Markanda River at Bhagal Bridge** — a river, not a drain.
It is rowed as `group=Markanda` (tributary), `river=Ghaggar`, with a `flow_raw` note
stating it is a tributary, and **its 60.15 MLD / 1.38 TPD must never be counted as a
drain load**. The headline drain totals above exclude it; the "incl. Markanda" line
is given only so the table can be reconciled to the source. Never quote Markanda
BOD figures (historic 590/1,025 mg/l at Kala Amb; current 16–28 mg/l) as Ghaggar
figures — see the verification pass §1.

## Coordinates — a correction to the brief's premise

The task brief said no drain-mouth coordinate is published for any Ghaggar drain and
to plot everything at town centroids. That is true for the **Punjab** rows, but
**false for the Haryana rows: the Feb 2025 MPR prints a latitude/longitude for every
one of its 12 rows** (sampling-point coordinates, e.g. "MDC drain before entering
into Punjab area near Raipur Kalan Temple"). I used those published coordinates for
all 12 Haryana rows rather than inventing town-centroid plots — they are real
published numbers, and they are the drain's own monitoring point. This is flagged
here so the orchestrator can overrule it; reverting to town centroids would discard
published data. Details and traps found in the MPR's coordinates:

- Rows 1–5, 10–12 print decimal degrees in lat/long order; rows 6, 8, 9 print
  **degrees-minutes** (e.g. row 6: Longitude 76°26.218′, Latitude 30°05.025′), and
  rows 6–9 print **longitude first** in the table cell. All were converted to
  decimal lat/long (76.436967/30.083750; 76.187483/29.882933; 76.113850/29.845517)
  and sanity-checked against the river's course (§XIII(b) gives Markanda at Chiali
  30.128250/76.432900 and Ghaggar-after-Markanda at Dhandota 30.090167/76.376183 —
  consistent).
- Row 7 (Cheeka) prints longitude first in its cell ("76.232452/ 30.064188"); stored
  in correct lat/long order.
- Row 10 (Ratia) prints a parenthetical with **swapped labels** ("(Longitude
  29.711468 and Latitude 75.551894)"); the table column and Ratia's real position
  (~29.71N 75.55E) agree the values are lat 29.711468, lon 75.551894.
- Row 11 (Jakhal): the table column (29.787241/75.827388) and the parenthetical in
  the drain name (29.786392, 75.826893) differ by ~100 m; the table column is used,
  the difference noted in `flow_raw`.
- Punjab rows use Nominatim place nodes (full lookup log in
  `work/drains/raw/nominatim_punjab_towns.txt`): Dera Bassi, Basauli, Bara Dhakansu
  (for "Dakansu Choe"), Patiala city node, Lehragaga, Sirhind, Miranpur (Patiala
  Tahsil — the Jalandhar Miranpur was rejected as far from the Ghaggar), Nanheri
  (Bagna). Substitutions where the drain's own village did not resolve in Nominatim:
  Jharmal → Tiwana (confluence village per HP Table 2); Jhambowali → Chandu village,
  Moonak Tahsil (confluence village per HP Table 2); Sukhna Choe → Chandigarh city
  node (origin city per the Punjab table; its confluence village Bhankharpur /
  Bankarpur does not resolve in Nominatim); Miranpur's confluence village Khambera
  does not resolve either. Sagarpara and Kaithal (Punjab rows) reuse the Haryana
  MPR's published Sagra / Khanauri sampling-point coordinates (same drains — see
  double-counting note below). `coords_corrected` is "False" throughout, following
  the Kosi convention (place-node / as-published coordinates, not corrected values);
  every substitution is spelled out in the row's `flow_raw`.

## Tapped status — two STP effluent discharges

`tapped` is the string "True"/"False" throughout (never a boolean). Only two rows
are "True", both Haryana STP outfalls, with
`tapped_status` = "STP effluent discharge (treated)":

- Haryana row 1: discharge of STP Sec-28, Panchkula (8.50 MLD, BOD 12).
- Haryana row 12: discharge of the 7.5 MLD STP PHED, Ellenabad (2.00 MLD, BOD 18;
  7.5 MLD is the plant's capacity, 2 MLD the measured discharge).

These are treated effluent, not raw sewage reaching the river, so "Untapped" would
misrepresent them. This is a judgement call on the brief's wording ("Untapped
unless a source says a drain is intercepted/diverted to an STP") — an STP outfall
is not an intercepted drain, but it is post-treatment flow, and the distinction is
material for the map. Flagged here for the orchestrator to overrule. Every other
row is "False" / "Untapped": no interception/diversion of any Punjab or Haryana
drain to an STP is recorded in any source retrieved. Open question recorded, not
resolved: the July/August 2020 Haryana MPRs label the Ratia row "Ratia Drain
(STP)", but the Feb 2025 text just says "Discharge of Ratia Town through drain",
so Ratia stays Untapped.

## Alternate counts and tables (recorded, not used as rows)

- **Haryana MPR Apr 2020 / Jul 2020 — 11 major drains** (vs 12 in Feb 2025).
  Jul 2020 table downloaded and saved (`work/drains/raw/haryana_mpr_jul2020.pdf`,
  transcription `work/drains/raw/haryana_mpr_jul2020_drain_table.txt`; the Apr 2020
  list is identical per the verification pass and the Docslib mirror): Sukhna Nallah
  3.50 MLD BOD 11; Jatton Wala Nallah 15.00 BOD 290; STP Panchkula 8.50 BOD 3.8
  FC 580,000; MDC Drain 17.00 BOD 12; Sukhna Choe 100.00 BOD 92; Ambala Drain 39.75
  BOD 26; Ghail drain 17.95 BOD 19; Markanda River 24.05 BOD 24 FC 22,000; Sagarpara
  (Saraswati) Drain 28.57 BOD 7.5 FC 21,000; Kaithal Drain 30.25 BOD 42 FC 180,000;
  Ratia Drain (STP) 4.00 BOD 18 FC 48,000. (Aug 2020 varies some BODs: Sukhna Nallah
  36, Jatton Wala 160, Ambala 16, Ghail 12, Markanda 43, Kaithal 40, Ratia 20.)
  Feb 2025 adds Cheeka Drain, Jakhal and Ellenabad, drops Sukhna Nallah and Jatton
  Wala Nallah as separate rows, and renames "Drain of Panchkula" as MDC Drain /
  Singh Nallah Choe. The Feb 2025 list is used as the newer one.
- **HP Interim Report Jan 2019, Table 2 — 13 Punjab drains, approx. discharge only**
  (no BOD): Sukhna Choe 105; Dera Bassi Choe 17.5; Jharmal Choe 17.5; Basauli Drain
  12.5; Bagna Drain — (blank); Pachisdara (Dakansu) 125; Patiala Nadi 150; Sagarpara
  180; Kaithal Drain 15; Jhambowali 32.5; Lehragagga 82.5; Sirhind Choe 245; Miranpur
  Choe 125 MLD. These figures are **not used as flows**: they conflict sharply with
  the measured Feb 2020 flows (Sukhna 105 vs 1.23; Sagarpara 180 vs 0.028; Sirhind
  245 vs 102.862; Kaithal 15 vs 2.641) and read as channel/carrying capacities, not
  measured sewage flows. Only Bagna Drain (blank discharge) is carried into the
  dataset, as the single unmeasured row.
- **HP Interim Report §2.1 Haryana paragraph** — "11 major drains" but only 10 names
  listed (STP Panchkula, Drain of Panchkula, Sukhna Choe, Ambala Drain, Ghail drain,
  Markanda River, Sagarpara (Saraswati) Drain, Kaithal Drain, Ratia Drain, Sukhana
  Nalllah). Corroborates the 11-drain Haryana count with a slightly different
  composition from the Apr/Jul 2020 list.
- **Dec 2018 Haryana Ghaggar Action Plan** — 7 major drains (Sukhna Choe, Ghail,
  Markanda, Saraswati, Kaithal, Ratia, Sirsa) with Jul–Nov 2018 monthly flows
  (STP Panchkula 8–9.8 MLD — corroborates the 8.50 re-read; Sagarpara 240–257 MLD;
  Kaithal 2.1–535 MLD, wildly variable). Not used as rows; cited only as
  corroboration. Via search result (Docslib mirror), not downloaded.

## Exclusions (named in sources, deliberately NOT rowed)

- **Sukhna Nallah** (Haryana 2020 lists; 3.50 MLD, BOD 11–36) and **Jatton Wala /
  Jattan Wala Nallah** (15.00 MLD, BOD 160–290 — the highest BOD in any Haryana
  table): not in the Feb 2025 §XIII(a) list. Jatton Wala drains to the **Markanda**,
  not directly to the Ghaggar, which likely explains its absence; Sukhna Nallah's
  relationship to Sukhna Choe / Singh Nallah is unresolved (possible overlap /
  double-count). Mixing 2020 rows into a 2025 table was judged worse than omitting
  them; a future update should resolve whether either still flows and where.
- **"Drain of Panchkula"** (2020 lists; ~20–24 MLD in Dec 2018): apparently the
  same system as the Feb 2025 MDC Drain / Singh Nallah Choe rows; not rowed
  separately to avoid double-counting.
- **Samsabad Drain (Sirsa), Baltana Drain (Mohali/Zirakpur/Chandigarh), Attawala
  Nala, Sukhna Nalla (Parwanoo), Patiala Ki Rao / Jacob Drain, N-Choe (Chandigarh)**:
  named in HP Interim Report Table 1 or §2.1 with no flow or BOD published. Not
  rowed; they are candidates for the industries/other-workers' layers or a future
  unmeasured-row pass if a quantified source appears.
- **Rajasthan / Hanumangarh drains**: no quantified drain source was found for the
  Rajasthan stretch (Ghaggar enters Rajasthan at Talwara, Hanumangarh; the river is
  largely dry below Ottu barrage). Gap, not a zero.
- **"22 major drains" for the Ghaggar in Punjab**: the verification pass recorded
  this as an unverified claim from Punjab MPR Mar 2020. It is **wrong** — the "22"
  in Punjab MPR Feb 2020 (p.2) is the count of **STPs** in the Ghaggar catchment
  ("Total 88 STPs … Ghaggar (22)"), not drains. The tabulated Punjab drain count is
  12 (+ Bagna = 13 per the HP Table 2 list).

## Double-counting and cross-table discrepancies (do not silently sum)

- **Sagarpara Drain and Kaithal Drain each appear in BOTH state tables** (same
  drains, measured at different points/vintages). The combined 536.08 MLD / 24.21
  TPD therefore double-counts both. Sagarpara is immaterial (0.028 + 0.00 MLD);
  Kaithal is material (2.641 + 39.25 = 41.89 MLD counted for one drain).
- **Kaithal Drain flow disagrees 15× between the two tables** (Punjab Feb 2020:
  2.641 MLD; Haryana Feb 2025: 39.25 MLD at Khanauri; Jul 2020: 30.25 MLD). The
  Haryana figures are mutually consistent; the Punjab 2.641 looks like a different
  (possibly lean-season or partial) measurement. Unresolved — both rows are kept
  with their own sources.
- **Sukhna Choe flow disagrees ~80× between tables** (Punjab Feb 2020: 1.23 MLD;
  Haryana Jul 2020: 100.00 MLD, BOD 92; HP Table 2 approx: 105 MLD). The Punjab
  1.23 MLD may be a lean-season trickle at the Punjab-stretch sampling point vs a
  monsoon-influenced flow upstream; unresolved. Note the Feb 2025 Haryana table
  drops Sukhna Choe entirely (replaced by MDC Drain 45 MLD + Singh Nallah 60 MLD,
  which together ≈ 105 MLD — suspiciously close to the old Sukhna Choe 100 MLD;
  the Panchkula drainage may have been re-split into named rows).
- **Sagarpara BOD disagrees** (Punjab 67.88 vs Haryana 22 mg/l at 0.00 flow) and
  **Sirhind Choe flow** (Punjab 102.862 vs HP approx 245 MLD) — recorded, unresolved.
- **Punjab vintage**: Feb 2020 is six years old. The May and July 2026 Punjab MPRs
  were checked (downloaded: `work/drains/raw/punjab_mpr_may2026.pdf`,
  `punjab_mpr_jul2026.pdf`): **their §XIII no longer contains any per-drain
  flow/BOD table** — only the stretch water-quality classes (Ghaggar Sardulgarh to
  Mubarkpur: D to E, Priority I). No newer republication of Annexure-I Table 2 was
  found. The Feb 2020 table therefore stands as the latest quantified Punjab drain
  inventory, and its age is a stated limitation, not a reason to substitute the
  unmeasured HP approx discharges.

## Gaps

- No single all-India drain inventory covers the Ghaggar; the layer stitches two
  state MPR tables (different vintages: Punjab 2020, Haryana 2025) plus the HP
  interim report's name list.
- No drain-mouth coordinates are published for any Punjab-row drain (town /
  confluence-village place nodes used instead); Haryana rows use published
  sampling-point coordinates, which are not strictly drain mouths either.
- No COD published for any drain (column left blank throughout).
- F. Coli not published for Haryana rows 1–5; FC values that are published are
  recorded in `flow_raw` (there is no FC column in the schema).
- No interception / I&D scheme is recorded for any drain in the sources retrieved;
  "Untapped" means "no evidence found", not "proven untapped".
- No quantified Rajasthan (Hanumangarh) drains; no HP-quantified drains (HP sources
  are qualitative only).
- Town populations (Census 2011) are not attached to drain rows (left blank, as in
  the Kosi file — populations belong to the towns layer).
- No flow or BOD exists for Bagna Drain anywhere found; it is the only unmeasured
  row. No estimated rows were created — nothing was apportioned or modelled.

## Files

- `drains.csv` / `drains.geojson` — 25 rows / features, 1:1 (verified by script:
  identical header to `kosi/drains.csv`, identical properties, Point geometry,
  `tapped` always the string "True"/"False", loads recomputed from flow×BOD).
- `work/drains/raw/` — `punjab_mpr_feb2020.pdf` + `.txt` + `punjab_mpr_feb2020_table2.txt`;
  `haryana_mpr_feb2025.pdf` + `.txt` + `haryana_mpr_feb2025_section_xiii_a.txt` +
  `haryana_bbox.html` (bbox re-read evidence for rows 1 and 6);
  `haryana_mpr_jul2020.pdf` + `.txt` + `haryana_mpr_jul2020_drain_table.txt`;
  `punjab_mpr_may2026.pdf` + `.txt`; `punjab_mpr_jul2026.pdf` + `.txt` +
  `punjab_mpr_jul2026_section_xiii_note.txt`;
  `hpspcb_interim_jan2019_table2_transcription.txt` (no PDF — hppcb.nic.in
  unreachable from this VM, see above); `nominatim_punjab_towns.txt`.
- Build script: `/tmp/build_ghaggar_drains.py` (scratch, not part of the dataset).

## Tapped status — coordinator overrule at assembly (2026-11-29)

The two STP effluent discharge rows (STP Sec-28 Panchkula, 8.50 MLD; 7.5 MLD
STP PHED Ellenabad, 2.00 MLD) were first marked tapped="True" by the drains
worker. Overruled at assembly: tapped="False", tapped_status="STP effluent
discharge (treated)". In this project's convention "tapped" means a drain's
flow is intercepted/diverted to treatment before reaching the river. A
treatment plant's own treated effluent reaches the river by design — it is
not an intercepted drain. All 25 drain rows are therefore tapped="False";
the two STP-effluent rows are distinguished by tapped_status, not by the
boolean. The Markanda tributary row is likewise untapped (it is a river, not
a drain).
