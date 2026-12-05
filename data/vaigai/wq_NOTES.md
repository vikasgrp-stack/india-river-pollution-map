# Vaigai water quality — notes

## What this file is

`water_quality.csv` / `water_quality.geojson` are EMPTY (header only
/ empty FeatureCollection). That is the honest result: **no
station-level water-quality reading that can be rowed was found in
any government source retrieved.**

## What the sources do say

### 1. The official monitoring network returned "No Flow" (TN MPR Aug 2026)

The TN MPR Aug 2026 water-quality table (p.3) lists the Vaigai with
**2 monitoring locations, BOD "No Flow"** — the river was dry at
both stations when sampled. The two stations are not named in the
MPR, and no coordinates are published, so no station rows could be
built even with a zero reading. "No Flow" is itself the
water-quality story for a seasonal river, and it is stated as such
in `analysis.json` and `COVERAGE_AND_GAPS.md` — it is not hidden
behind a blank.

### 2. CPCB polluted-stretch listing (the worst stretch)

- **September 2025**: CPCB, on 2022–2023 water-quality data,
  identified the Vaigai as a **new Polluted River Stretch, Priority
  V**, stretch **Solavandan to Chakkudi, 42 km** (TN MPR Aug 2026,
  pp.5–6). It was not in the earlier PRS lists.
- The TN MPR records the follow-up: rejuvenation entrusted to the
  Water Resources Department; WRD's Preliminary Project Report
  25.02.2026, estimated cost Rs 917.00 crores; RRC meeting 10.08.2026
  reviewed progress.
- **Older listing**: CPCB's NRCP polluted-stretches annexure gives
  "Vaigai along Madurai — vicinity of Madurai, BOD >6 mg/l,
  industrial & domestic wastewater" (monitoring location: vicinity
  of Madurai). No year or station code is attached in that annexure.
- **TNPCB bulletin 2018** (via the temples backlog): Vaigai BOD 6.3,
  "Not satisfactory". Secondary reporting; not rowed.

### 3. The only quantitative BOD/DO figures: an academic study, ranges only

IJRSR (2025), "Comparative evaluation of water quality parameters
of Vaigai River, Madurai district, Tamil Nadu over a decade (2015 &
2025)", DOI 10.24327/ijrsr.20251609.0090 — five sampling sites in
Madurai district, sampled **August 2015 and August 2025** (single
months, not annual means):

- BOD: **24–32 mg/l (2015) → 4.5–22.5 mg/l (2025)**
- DO: **0.9–1.5 mg/l (2015) → 4.3–9.6 mg/l (2025)**
- TDS rose sharply at Kochadai (S5, the downstream station); pH
  largely neutral to mildly alkaline, with a decline at S5 in 2025.

Only the ranges and the S5 name (Kochadai) are published in the
abstract; per-site values are not in the accessible text, and the
sites are otherwise unnamed. Ranges across unnamed sites cannot
become station rows — they are recorded here, not rowed. These are
**single-month snapshots, not a series**: August 2015 vs August 2025
is two points ten years apart, and must never be presented as a
trend line. The improvement (BOD down, DO up) is real in the study's
terms but every 2025 downstream value is still above the 3 mg/l
bathing criterion.

### 4. NGO survey (not a station reading)

The Madurai Nature Cultural Foundation survey, reported via the
Madras HC suo motu proceedings (Jan 2025, Devdiscourse/GKToday):
**28 of 36 samples in the worst ('E') class**, sewage and industrial
waste including shrimp-farm effluent at **177 locations** across five
districts. An NGO survey is not a CPCB/TNPCB station series; it is
recorded here and in `industries_NOTES.md`, not rowed.

## What was NOT found

- **No CPCB NWMP 2024 Vaigai station table was retrievable.** The
  Kosi/Gandak/Son builds parse CPCB's NWMP 2024 physicochemical and
  bacteriological PDFs; no Vaigai station codes could be located in
  the NWMP tables retrieved, and the TN MPR's own table says the
  river's 2 stations had no flow. A live-browser check of the CPCB
  NWMP dashboard could in principle locate Vaigai stations — it is
  listed as a follow-up in `COVERAGE_AND_GAPS.md`, not assumed.
- No TNPCB MINARS/GEMS Vaigai series in the public record retrieved:
  TNPCB's water-quality page says Vaigai water is monitored "once in
  six months from the collection well of Thirubuvanam head works" —
  a single sampling point, no published series attached.
- No faecal-coliform reading from any government source. The
  temples-backlog "7.5× the BOD limit" line for Madurai/Meenakshi
  traces to the IJRSR ranges above (worst 2025 BOD 22.5 mg/l ≈ 7.5×
  the 3 mg/l criterion) — that is where the multiple comes from, and
  it is a single-month maximum, not an annual mean.

## Comparability statement

Per the task brief: the years here are **not a comparable series**.
There is no multi-year station series at all — only two
single-month academic snapshots (2015, 2025) and a "No Flow"
official return. The per-year columns in `water_quality.csv` are
therefore empty by design, not by omission.
