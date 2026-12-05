# Cooum — drains notes

## Result: 17 measured rows (no estimated, no unmeasured, 0 tapped)

`drains.csv` / `drains.geojson` contain **17 drains, all measured, all
Untapped**: 17 measured, 0 estimated, 0 unmeasured, 0 tapped, 17 untapped.
Measured flow total **10.80 MLD** (10,800 m³/day, exact sum of the printed
per-inlet values; the `flow_mld` column rounds each inlet to 2 dp, so its
column sum is 10.82 MLD — the 0.02 is a rounding artefact, not a second
total). **No BOD total**: no per-inlet BOD is published anywhere (see below),
so `bod_mg_l` and `bod_load_tpd` are blank on every row.

## The Mariappan lead — RETRIEVED, and it changes the headline

The one lead to a per-inlet flow table was retrieved in full, from the
primary paper itself:

- V. E. Nethaji Mariappan et al. (2017), "Water Quality Studies of Cooum Sub
  Basin, Chennai", *Nature Environment and Pollution Technology*, Vol. 16,
  No. 3, pp. 969–974, Table 1 (PWD, Chennai data). PDF + text extraction +
  rendered p. 971 in `work/drains/` (`mariappan_2017_nept16_3_pp969-974.pdf`,
  `mariappan_2017.txt`, `mariappan_p3-3.png`); full 31-row transcription in
  `work/drains/mariappan_2017_table1_transcription.txt`. Every flow value was
  checked by eye against the rendered page, including rows 9 (194) and 17 (24).

What the paper actually contains is **31 inlets across FOUR waterways, not 31
Cooum inlets**. The paper says so itself (p. 971): "The sewage inlets in the
Cooum river, Otteri nalla canal, Arumpakkam odai and Buckingham canal are
given in Table 1", and its Methods (p. 970) sample "four locations, namely
Cooum, Buckingham North Canal, Buckingham South Canal and Otteri Nullah".
Neer Vazhvu's summary ("31 sewage inlets along the Cooum sub-basin") is true
only in the loose "sub-basin" sense — and its stated total of **30,708
m³/day does NOT reproduce from the printed table** (printed values sum to
**30,524 m³/day**; difference 184 m³/day, 0.6%; the paper itself states no
total). The 30,708 figure is not used anywhere in this file.

### Which rows are Cooum, and how that was decided

The paper does not label rows by waterway, so assignment is by its own
published coordinates plus its own geography text — documented row by row in
the transcription file:

- **Rowed (17): Table 1 rows 1–17.** Their coordinates form a continuous
  west→east sequence along the Cooum main stem, Thirumangalam causeway
  (80°11'E) to the Cooum mouth (80°17'E), lat 13°3'40"–13°4'50"N. Rows 6–7
  are the Arumbakkam odai, which the paper states "joins Cooum river at
  Metha Nagar" (p. 970) — its flow reaches the Cooum, so both odai rows are
  included with `group` = "Arumbakkam Odai" (Ghaggar Markanda precedent:
  tributary rows carry the tributary as group, river as Cooum). All other
  rowed rows have `group` = "Cooum". Name spellings are the paper's own
  ("Chetput Mundro Bridge", "Com.in chief Bridge", "Harries Bridge", etc.).
- **Excluded (14), 19.724 MLD:**
  - Rows 18–23 (ICF, Sathia Nagar, V O C Nagar, New Avadi Road, Otteri
    Bridge, Dr. Ambedkar Bridge) — a NW–SE line at 13°5'11"–13°6'23"N
    through Padi/Villivakkam/Perambur: the Otteri Nullah. The paper: Otteri
    Nullah "starts as a small drain from the surplus water of Padi and
    Villivakkam tanks and runs through north Chennai City for a distance
    about 10.8 km and discharges into Buckingham canal near Basin Bridge
    power house." It discharges to the Buckingham Canal, not the Cooum.
  - Rows 24–25 ("Buchinham canal", "Captain Cotton canal") — named canals.
  - Rows 26–27 (Dr. Radhakrishnan Road, Chepauk) — south of the Cooum on the
    Buckingham South Canal line. Chepauk is the one genuinely ambiguous row
    (~400 m south of the river centreline just upstream of the mouth, on the
    canal's line where it runs south from the Cooum); excluded as probable
    South Canal rather than risk merging a canal outfall into Cooum rows.
  - Row 28, **Elephant Gate Bridge, 3,039 m³/day — the paper's LARGEST
    inlet — is a Buckingham Canal inlet** (the bridge spans the canal by
    Chennai Central, ~2.7 km north of the Cooum at that longitude), not a
    Cooum inlet. The verification pass's "largest Cooum inlet" gloss was
    wrong; corrected here.
  - Row 29, Basin Bridge, 784 — Buckingham Canal at Basin Bridge.
  - Row 30, **Annai Kasthuriba Nagar, 2,651 m³/day — the paper's
    SECOND-largest inlet — sits at 13°0'24"N, ~8 km south of the Cooum**,
    in the Adyar / Buckingham South Canal zone; not the Cooum.
  - Row 31, Ennore, 1,242 — Ennore Creek / Buckingham North Canal.

Net effect: the Cooum-attributable flow in the only published per-inlet table
is **10.80 MLD across 17 inlets**, not ~30.7 MLD across 31. The two inlets
the secondary literature calls the largest belong to the canal system.

### Vintage, BOD, and tapped-status caveats (stated on every row's `flow_raw`)

- **Vintage:** 2017 publication; surface-water samples collected 2011; the
  PWD inflow-data vintage is not stated in the paper. These are 2011-era
  flows, not current flows. `as_of` = 2017 (publication year).
- **BOD:** the paper's Table 2 gives BOD only as four aggregate
  sampling-point values (Cooum midpoint 71.00, Buckingham North 16.33,
  Buckingham South 375.33, Otteri Nullah 161 mg/l; 2011 pre-monsoon grab
  samples). Those are river/canal water samples, not inlet effluent BODs, so
  none is attached to any row and **no BOD load is computed**. Any future
  load estimate must not use 71 mg/l as an inlet BOD.
- **Tapped:** all rows `tapped` = False / "Untapped" **as at source vintage**.
  CMWSSB's later interception & diversion programme plugged 37 Cooum outfalls
  by Nov 2023 (CMWSSB status report, NGT OA 164/2014, 30.11.2023; also "37
  out of 40 sewage inlets" in the NGT OA 359/2024 summary), but CMWSSB
  outfalls use a different ID system (CL/CR codes) that cannot be mapped to
  these named inlets, so no per-inlet tapped status can be stated. Do not read
  "Untapped" as a 2026 claim that these 17 inlets still flow.
- **Coordinates:** the paper's published DMS coordinates, converted to
  decimal — no Nominatim, no place-node approximation. `coords_corrected` =
  False (no correction was needed).
- **Source type:** blank on every row — the paper describes the inflow as
  mixed domestic + industrial sewage with no per-inlet split.

## The outfall count (what exists instead of a full inventory)

No public per-drain inventory with names + flows exists for the Cooum beyond
the 17 Mariappan inlets above. What exists is COUNTS:

- **Authoritative current count: 325 outfalls.** TN MPR July 2026 (NGT OA
  673/2018), Section X ("Identification of polluting sources including
  drains"): Cooum 325 outfalls, Adyar 369, grand total 839 across TN's 9 PRS.
  The same 325 appears in the brief for the 27.3 km DPR (Paruthipattu Bridge
  → sea, tender Nov 2026, ₹9.89 cr, Chennai Rivers Transformation Company
  Ltd), described as "325 sewage outfalls counted in a joint survey"
  (Spirit of Chennai, Nov 2026). The DPR itself is not yet published — when
  it is, it may contain the first named per-outfall table. **FLAG: re-check
  the DPR at the next build.**
- CMWSSB filing in NGT OA 171/2021 (SZ): **385 outfalls** into Cooum + Adyar
  + Buckingham Canal and associated drains (phase 1 scope); on the Cooum
  alone **37 outfalls to be plugged** once listed works finished, **plus 61
  more identified between Paruthipattu and the mouth**. (Via Spirit of
  Chennai summary, checked against official sources 23 Oct 2026.)
- CMWSSB status report, NGT OA 164/2014, 30.11.2023: **37 Cooum outfalls
  plugged**; 10 more from Nerkundram to be arrested on completion of the UGSS
  (expected Mar 2024). NGT OA 359/2024 (Apr 2024, suo motu on a Times of
  India report) records the same as "37 out of 40 sewage inlets" plugged, at
  a cost of ₹193.25 cr.
- CMC minutes: **1 Cooum outfall plugged** (19th CMC, 30.09.2024; the same
  minutes record 21 Adyar outfalls plugged). This conflicts on its face with
  CMWSSB's 37 — the two counts evidently cover different programmes/windows,
  and neither document reconciles them. Both are recorded here; neither is
  treated as the plugged total.

### Historical alternates (do not pick one)

- **118** outfalls — CRRT initial enumeration, in LKS India, *Integrated
  Cooum River Eco-Restoration Plan*, executive summary, Nov 2014 (via CAG).
- **127 identified / 85 in use** — Wikipedia, citing The Hindu.
- **128 in Chennai metro area / 116 in city** — Wardrop Engineering for CMDA
  + TNPCB, 1995.
- **139 metro / 125 city** — PWD/TNPCB/CMDA/CMWSSB joint study, 2005.
- **~178** — CMWSSB MD, quoted c. 2013 (TNIUS News).
- **330** — Minister K. N. Nehru, 2021: "330 sewage outfalls have been
  identified" — but that figure covers the Adyar basin + Buckingham Canal +
  Cooum **combined**, not the Cooum alone (Water Today, 2021). Do not cite it
  as a Cooum count.

**Definitional caveat (applies to the whole series):** the count has grown
with each survey because the survey area and the definition changed (direct
river outfall vs storm-drain outfall; city limits vs metro area; whether
canal/drain outfalls are counted). The rise 118 → 325 is **not** evidence the
river got worse by that ratio. The 325 (MPR July 2026) is the count to use;
the rest are history.

## Why no estimates were modelled

The 680 MLD Chennai-city sewage total (CMWSSB corrected estimate, TN MPR Feb
2021, from GCC water consumption) was **not** apportioned across invented
drain rows: the Ganga v1.1 estimation method needs NAMED drains to apportion
across, and beyond Mariappan's 17 there are no named Cooum drains — the 325
outfalls are a count, not names, and no river-split sewage generation figure
(Cooum vs Adyar separately) is published. Inventing 308 drain names to carry
the remaining flow would be fabrication. The gap is therefore stated, not
filled: 17 inlets carry 10.80 MLD of 2011-vintage measured flow; the other
~308 counted outfalls have no published flow, and the file does not pretend
otherwise.

## Drain courses

`drain_courses.csv` / `drain_courses.geojson`: **0 rows.** No published
drain-course geometry exists for any Cooum drain (Mariappan's Fig. 2 is a
schematic inlet-location map, not a course geometry, and it was not traced).
Nothing fabricated.

## What the gap means

The Cooum's counted load is 325 outfalls, but only 17 inlets — 5% of the
count, 10.80 MLD of 2011-vintage flow — have a published name, location and
flow. The map can show where those 17 entered the river in 2011; it cannot
show where the other ~308 outfalls enter it, what they carry, or which of the
17 still flow after the 2023 I&D plugging. The single most valuable
follow-up is the 27.3 km DPR (Paruthipattu → sea): if published, it should
contain the first named per-outfall table for the Cooum and would supersede
most of this file.

## Overlap / boundary checks

- **Buckingham Canal:** a canal, not a PRS river. Its inlets (Mariappan rows
  24–29, plus the Otteri Nullah rows 18–23 that discharge to it) are excluded
  from this file and must not be merged into Cooum rows. The canal's own
  plants (Kodungaiyur, Perungudi, Sholinganallur, Thiruvottriyur,
  Villivakkam) likewise belong to the canal, not the Cooum.
- **Adyar:** separate dataset, not built here. Mariappan row 30 (Annai
  Kasthuriba Nagar) sits in the Adyar/south-canal zone and is excluded, not
  rowed as Adyar either — this file makes no Adyar rows.
- **Ganga file:** no Cooum overlap possible (different basin); no check needed.

## Sources checked (raw copies in work/drains/)

- `mariappan_2017_nept16_3_pp969-974.pdf` (+ `mariappan_2017.txt`,
  `mariappan_p3-3.png`, `mariappan_2017_table1_transcription.txt`) —
  Mariappan et al. (2017), NEPT Vol. 16 No. 3, pp. 969–974, Tables 1–2.
- Neer Vazhvu (neervazhvu.org), Chennai rivers + about pages — Mariappan
  summary and the 30,708 total (checked, does not reproduce; see above).
- Verification pass: `data/second_wave_verification/cooum_adyar.md` — lead
  source list for the counts, alternates, CMWSSB/NGT/CMC figures, and the
  680 MLD city sewage total (all figures above are as established there;
  re-quoted, not re-pulled).
- Build script: `work/drains/build_drains.py` (DMS conversion, MLD rounding,
  CSV + GeoJSON generation).
