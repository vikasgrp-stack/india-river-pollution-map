# Bharathapuzha — Industries layer — NOTES

Build date: 29 Nov 2026. Builder: subagent (industries worker, short-entry
build). Working directory: `data/bharathapuzha/work/industries/`. The final
`data/bharathapuzha/industries.csv` and `industries.geojson` are copies of
the files built here; this file documents the working layer.

## 1. Headline numbers

- **1 row**: United Breweries Ltd (UBL) — brewery, Kanjikode West,
  Palakkad. The only named industrial discharge to the Bharathapuzha
  system found in any public source checked.
- **Rows with an `effluent_mld` figure: 1** — 0.4 MLD, and it is a
  **2016-era total discharge as published, not a measured river
  discharge and not current** (see §2).
- **NO basin total.** There is nothing to sum: one row, one 2016
  vintage figure, partly superseded by a later no-discharge statement
  in the same judgment. No basin industrial total is claimed anywhere
  in this file, in `industries.csv`, or in `industries.geojson`.

## 2. The single row — United Breweries Ltd, and why it carries two dates

The spine source is NGT (Southern Zone) OA 16/2016 (SZ), Suo Motu —
health hazards from pollution of the Bharathapuzha river; judgment
28.04.2022 (Indian Kanoon, https://indiankanoon.org/doc/159696316/).
The judgment contains TWO UBL statements, six years apart, and the row
records both:

| Vintage | What the source says | Where in the judgment |
|---|---|---|
| 2016 | KSPCB report: UBL "violating the prescribed norms which is serious. The quantity of discharge of nearly 4,00,000 litres/day and the unit is re-using about 2,50,000 litres/day after treatment and Reverse Osmosis (RO) and only remaining is discharged into the river and the parameters particularly pH, BOD are violating the norms." | Quoted in the NGT's 23.05.2016 judgment, reproduced in the 28.04.2022 judgment, §4 |
| 2016 (July) | The NGT committee inspected the industries on the bank of the Korayar in Kanjikode industrial area, including UBL, on 12–14 July 2016. | Committee inspection report dated 27.09.2016, filed 26.04.2022, §§6.1, 4.0 |
| 2022 | KSPCB action-taken report (20.04.2022): "United Breweries are not discharging any effluent to the river. They have implemented reverse osmosis and multiple effect evaporators to help maximum reuse of effluent and minimum discharge for irrigation." Same report directs the Kanjikode industries on the banks of the Korayar and Walayar, including UBL, to maintain Zero Liquid Discharge (ZLD), and records KSPCB continuous surveillance of the Kanjikode industrial area since January 2017. | KSPCB report dated 20.04.2022, quoted in the 28.04.2022 judgment, §7 |

Consequences for the row:

- `effluent_mld` = **0.4** — the total discharge as published in 2016
  (~4,00,000 L/day). The ~0.25 MLD reuse figure is recorded verbatim
  in `effluent_source`; **the remainder is NOT computed** — the source
  says only "only remaining is discharged into the river". 0.4 − 0.25
  = 0.15 MLD appears nowhere in this file as a figure, because the
  source never states it and the 2022 record says the river discharge
  had stopped.
- `as_of` = **2016**. The figure is 2016-era. It must never be
  presented as a current discharge: the 2022 KSPCB statement in the
  same judgment says the unit was not discharging any effluent to the
  river at that date.
- The row is an **industrial effluent, not a municipal drain**. It
  belongs to the industries layer, never to the drains layer.

## 3. Route caveat — which river receives it is not settled by the sources

- The 2016 KSPCB finding says only "discharged into the river" —
  it does not name the receiving water.
- The NGT committee inspected "the industries located on the bank of
  river Korayar in Kanjikode Industrial area including M/s UB
  Breweries Ltd." — so the Korayar (a Bharathapuzha tributary) is
  the route as described in the NGT record, and `drain_name` reads
  "Korayar River → Bharathapuzha River" with the caveat attached.
- A 2013–14 academic study of the same brewery ("Effect of Brewery
  Wastewater Discharge on Surface and Groundwater Quality", J.
  Industrial Pollution Control; received 20 Dec 2013, accepted
  15 Jan 2014) states the treated brewery wastewater was discharged
  into the **Narugampally River** near the plant, and monitored that
  river upstream/downstream of the discharge points.
- The two namings are **not reconciled** here: the Narugampally may
  be a local name / reach of the Korayar system, or a different
  watercourse. No source read settles it, so neither naming is
  presented as the correction of the other. The row notes flag it.
- Do not present the UBL discharge as a main-stem Bharathapuzha
  outfall. It reaches the Bharathapuzha, if at all, via a tributary.

## 4. Other sources checked — what was found and why nothing else is rowed

### KSPCB MPRs to NGT OA 673/2018 (Jan 2025, Jun 2025, Dec 2025, via NMCG)
Checked in the verification pass (see
`data/second_wave_verification/bharathapuzha_chaliyar.md` §2): the MPRs
state only generically that "polluting sources including drains
contributing to river pollution were already identified and according
to that action plans were prepared and submitted to CPCB". **No
industry is named and no industrial discharge volume is given** in
any MPR checked. No row can be built from them.

### KSPCB Bharathapuzha action plan (23-Jul-2019)
Listed as item 35 of 50 on kspcb.kerala.gov.in/action-plan
("Action Plan for the Rejuvenation of Polluted River Stretch —
BHARATHAPUZHA", 23-Jul-2019). Re-checked in this build (29 Nov 2026):
the page still lists title + date only; **the PDF link text is still
not exposed, so its contents — including any industry/drain table —
were not retrieved**. This remains the single most valuable
follow-up document for this river: if it names further industrial
dischargers with volumes, they belong here. Until it is read, the
UBL row stands alone.

### NGT OA 16/2016 — the five other Kanjikode industries (checked, NOT rowed)
The KSPCB action-taken report (20.04.2022) quoted in the same
judgment names five further Kanjikode (NIDA) industries and states
only that "all these five industries are operating complying with
conditions of consent. Monthly monitoring done by Boards
surveillance team (for the Kanjikode Industrial area) in these
industries to ensure compliance":

1. M/s APJ Grease & Allied Products, NIDA Kanjikode, Palakkad-678621
2. M/s APJ Refineries Pvt. Ltd, NIDA Kanjikode, Palakkad-678621
3. M/s Best Smelters, NIDA Kanjikode, Palakkad-678621
4. M/s Minar Alloys & Forgings Pvt. Ltd, NIDA Kanjikode, Palakkad-678621
5. M/s Palakkad Rubber Pvt Ltd, NIDA Kanjikode, Palakkad-678621

They are **not rowed**: no discharge volume is published for any of
them, no river discharge is stated for any of them, and the only
published fact about them is consent compliance. The same report
also names large Kanjikode units that "have installed STP" — United
Breweries, Saint Gobain, Kairali Steels, Indian Telephone Industries,
Precot Meridian and Patspin — but an installed STP is not a river
discharge, and no volume or receiving water is given for any of
them. The Walayar tributary carries a 2024 academic WQ study
("Evaluating industrial wastewater's impact on Walayar river: A GIS
approach", IJES 13(3), 2024) naming further Kanjikode-area units
(Manjalyco Industries, Boss Rubber Industries, Innotek Industries,
Precot Meridian, Malabar Cements, Lemax Industries, Mother Agro
Industries, Emirates Cements) — a water-quality study with no
per-unit discharge figure; not rowable. If a later builder obtains
KSPCB consent files for any of these units, re-check them here.

### NGT OA 01/2021 — sand mining (context, NEVER a row or a load)
NGT OA 01/2021 (SZ), Suo Motu ("30 lakh cubic metre of sand can be
taken from Bharathapuzha", disposed 24.06.2021): a 2020 Mathrubhumi
report cited **81.45 lakh m³** of sand accumulated in a 29 km
stretch, of which **30.03 lakh m³** was said to be mineable; the
joint-committee report (18.06.2021) was accepted, with directions
per the Sustainable Sand Mining Guidelines 2016 / EMGSM 2020.
Kerala's 2026 plan to resume sand mining lists 189 potential sites
on 14 rivers including the Bharathapuzha (The Hindu, Nov 2026) —
**no per-river extraction figure**. These are accumulation /
mineable / site-count figures, not pollution loads: they are
recorded here as context only, never as an industry row, never as
an effluent figure, and never summed into anything.

### NGT OA 15/2020 — burning banks (no industry content)
Suo Motu on burning riparian grassland (judgment 24.02.2022);
accepted a Master Plan for Conservation of Riparian Biodiversity.
No industrial discharger is named. Not a source for this layer.

### Guruvayur-area industry — NOT attributed
Per the verification pass: the Guruvayur 3 MLD STP (Thrissur;
operational, utilisation 0.5 MLD per Dec 2025 MPR) is nearby but
its receiving waterbody is not established as the Bharathapuzha in
any source checked, and Nov 2026 press reports link its sewage to
the Balakrishnan Chakkikadavu river instead. It is a municipal STP
in any case, not an industry. Left out entirely.

### KWA Sewerage Plan figures — NOT industry
The Kerala Water Authority Sewerage Plan (PER, base year 2023)
proposes an ultimate sewerage load of 2,827 MLD, 534 STPs + 135
septage plants, at an estimated ₹80,351 crore — a proposal for
funds, not built capacity, and municipal sewerage, not industrial
effluent. Not rowed, not quoted as an industry figure.

## 5. Coordinates

Geocoded 29 Nov 2026 with the map geocoder:

| Point used | Coordinates |
|---|---|
| United Breweries Limited, Service Road, Kanjikode, Palakkad 678621 (plant point — full-address hit) | 10.79145, 76.72295 |

The point lies in the Kanjikode industrial area, Palakkad district,
in the upper Bharathapuzha basin (Korayar/Walayar tributary country).
No plant-gate coordinates are published; the full-address geocoder
hit is flagged in `coord_status`, per the Brahmani convention.

## 6. Method and schema

- Header byte-identical to `data/brahmani/industries.csv` (same 14
  columns, same order, CRLF line endings — verified with a direct
  header comparison).
- GeoJSON features match CSV rows exactly (1 = 1); per the Ghaggar
  convention the GeoJSON carries **no lat/lon properties** — the
  point lives in `geometry` only. `effluent_mld` is a JSON number
  (0.4) in the GeoJSON.
- Every row carries `source_name` + `source_url` + `as_of`.
- `effluent_mld` is filled ONLY where a source publishes an actual
  discharge volume. A consented cap, a withdrawal, a generation
  figure, a treatment capacity, a ZLD claim or a reuse figure is NOT
  a discharge and is recorded in `effluent_source` labelled by its
  basis. The 0.25 MLD reuse figure is a reuse figure, not a
  discharge, and is never subtracted from the 0.4 to manufacture a
  river-discharge number.
- No basin total is summed or claimed anywhere.

## 7. Sources (full list)

- NGT (Southern Zone), OA 16/2016 (SZ), Suo Motu — health hazards
  from pollution of Bharathapuzha river; judgment 28.04.2022
  (quoting the 23.05.2016 judgment and the 2016 KSPCB report; the
  NGT committee inspection report 27.09.2016; the KSPCB
  action-taken report 20.04.2022):
  https://indiankanoon.org/doc/159696316/
  (read in full in this build, 29 Nov 2026)
- NGT (Southern Zone), OA 01/2021 (SZ), sand mining, disposed
  24.06.2021 — context only (via the verification file; WWF India
  summary).
- NGT (Southern Zone), OA 15/2020 (SZ), burning banks of
  Bharathapuzha, judgment 24.02.2022 — checked, no industry content:
  https://indiankanoon.org/doc/164597146/
- KSPCB action-plan list, kspcb.kerala.gov.in/action-plan — item 35,
  Bharathapuzha action plan, 23-Jul-2019 (title + date only; PDF
  not retrievable): https://kspcb.kerala.gov.in/action-plan
- KSPCB MPRs to NGT OA 673/2018 (Jan 2025, Jun 2025, Dec 2025, via
  NMCG) — via the verification file; no industry named.
- "Effect of Brewery Wastewater Discharge on Surface and
  Groundwater Quality", J. Industrial Pollution Control (received
  20 Dec 2013; accepted 15 Jan 2014) — Narugampally River naming:
  https://www.icontrolpollution.com/articles/effect-of-brewery-wastewater-discharge-onsurface-and-groundwater-quality-.php?aid=45318&view=mobile
- "Evaluating industrial wastewater's impact on Walayar river: A
  GIS approach", Int. J. Engineering and Science 13(3), 2024 —
  Walayar WQ study, no per-unit discharge figure:
  https://mail.theijes.com/papers/vol13-issue3/J130395107.pdf
- Kerala Water Authority, Sewerage Plan PER (base year 2023) —
  context only, not industry: kwa.kerala.gov.in/en/sewerage-plan
- Verification briefing:
  `data/second_wave_verification/bharathapuzha_chaliyar.md`
  (28 Nov 2026) and `data/SECOND_WAVE_VERIFICATION.md` §5 —
  UBL ~0.4 MLD (2016-era); sand-mining context; Guruvayur trap;
  KWA figures trap.
- Schema/template reference (read-only):
  `data/brahmani/industries.csv` + `industries_NOTES.md`;
  `data/periyar/industries.csv` + `industries_NOTES.md`
  (Kerala precedent for the KSPCB/MPR source family).

## 8. Files in this directory

- `industries.csv` — 1 row, generated by `build_industries.py`
  (header byte-identical to Brahmani's).
- `industries.geojson` — 1 feature, generated by the same script.
- `build_industries.py` — reproducible build script (row embedded;
  run `python3 build_industries.py`).
- `industries_NOTES.md` — this file.
- `raw/` — empty; no raw downloads were made in this build (the NGT
  judgment was read via the live web fetch; no PDFs were downloaded).

## 9. Verification

- Header comparison against `data/brahmani/industries.csv`:
  byte-identical.
- `python3 build_industries.py`: 1 row written, 1 with
  `effluent_mld`.
- CSV re-parsed with Python `csv` module: 1 data row; exactly 1
  non-blank `effluent_mld` (0.4); row has `source_name` +
  `source_url` + `as_of` + `notes` + `coord_status`; latitude
  10.79145, longitude 76.72295 (Kanjikode, Palakkad).
- GeoJSON re-parsed: 1 feature; CSV/GeoJSON counts match; no
  `latitude`/`longitude` keys in properties; geometry Point
  [76.72295, 10.79145].
- No basin total is summed or claimed anywhere in this file, in
  `industries.csv`, or in `industries.geojson`.
- No file outside `data/bharathapuzha/` was touched. No app code
  touched. Nothing pushed.

## 10. Gaps / what still needs doing

- **Current UBL discharge:** the only published figure is 2016-era,
  and the 2022 KSPCB statement says the unit was not discharging to
  the river at that date. No post-2022 discharge (or confirmed
  zero-discharge) figure is published anywhere found. A current
  KSPCB consent for UBL Kanjikode (krocmms.nic.in) would settle
  whether any river discharge exists today — the single most
  valuable next pull for this layer.
- **The KSPCB Bharathapuzha action plan PDF (23-Jul-2019)** remains
  unretrieved (link not exposed on the KSPCB page). It is the only
  document that may name further industrial dischargers with
  volumes. If obtained, re-check this layer first.
- **Receiving-water naming:** Korayar (NGT record) vs Narugampally
  (2013–14 study) is unresolved. A KSPCB consent or the action
  plan would settle which watercourse the brewery outfall reaches.
- **The five consent-compliant Kanjikode units** (§4) have no
  published discharge volume or river route. Their KSPCB consents
  would settle whether any of them discharges to the Korayar /
  Walayar at all.
- **No basin industrial inventory exists** for the Bharathapuzha in
  any public source checked. This layer is one 2016-era row by
  design, not by omission — but it must be presented as such, and
  the map must not imply a surveyed industrial load where none
  exists.
