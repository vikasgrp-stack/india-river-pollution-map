# Vaigai drains — notes

## What this file is

`drains.csv` / `drains.geojson` are EMPTY (header only / empty
FeatureCollection). That is the honest result, not a missing build:
no per-drain flow or BOD is published for the Vaigai in any source
retrieved.

## What the sources do say

- **TN MPR Aug 2026** (Tamil Nadu Monthly Progress Report in NGT OA
  673/2018, August 2026; full text in
  `../cauvery/raw/tamilnadu_mpr_aug2026.txt`, Vaigai passages excerpted
  in `work/raw/tn_mpr_aug2026_vaigai_excerpt.txt`):
  - Table "Total No of Outfalls" (p.45): **Vaigai — 36 outfalls**,
    out of 839 across Tamil Nadu's 9 polluted rivers (Cooum 325,
    Adyar 369, Cauvery 40, Thamirabarani 25, Vasista 20, Sarabanga 9,
    Bhavani 9, Thirumanimutharu 6).
  - No names, no towns, no flows, no BOD values are given for any of
    the 36. The MPR's drain detail section (XI, "Latest water quality
    of polluted river, its tributaries, drains with flow details")
    carries no Vaigai drain table.
- **No MPR-grade per-drain table exists for the Vaigai.** The Bihar
  MPR Annexure-10 style inventory that carries the Kosi/Gandak/Son
  drain rows has no Tamil Nadu equivalent retrieved: the TN MPRs
  (Feb 2021, Aug 2026) report state-level STP counts and river-level
  outfall counts only.
- **CPCB polluted-river-stretch documents** name the polluted stretch
  and its BOD class, not drains. The old NRCP listing gives "Vaigai
  along Madurai — vicinity of Madurai, BOD >6 mg/l, industrial &
  domestic wastewater" with no drain rows.

## Why no estimated drains were modelled

The Ganga v1.1 estimation method (town population × 185 lpcd × 0.8,
apportioned equally across a town's unmeasured drains) needs a
per-town drain count. The 36 outfalls have no town-wise split, so
any apportionment would invent the split. Nothing was modelled.
The Kosi precedent applies in reverse: there, zero estimated rows
was deliberate because no town sewage total existed to apportion;
here, no drain count per town exists to apportion across.

## Figures NOT quoted

- **Madurai sewage generation (~200+ MLD)** — mentioned in the brief
  as unverified. It is NOT quoted anywhere in this dataset. The only
  published generation figures found are old academic ones (84.46 MLD
  average daily generation in 2014, IJCIET 2015; 162.80 MLD in 2014,
  IJCRAR 2016) — mutually inconsistent and 12 years old, so neither
  is rowed or used as an estimation basis. A current, citable Madurai
  sewage-generation figure is a gap for a follow-up, not a number to
  guess.
- The **177 discharge locations** (Madurai Nature Cultural Foundation
  survey, via the Madras HC suo motu proceedings, Jan 2025) are a
  count of locations across five districts, not drains with flows —
  recorded in `industries_NOTES.md`, not rowed here.

## Overlap check

- **Ganga file grep (2026-11-28): zero hits for "Vaigai"** in
  `data/ganga/` (drains.csv, stp_accountability.csv and all other
  files). No Vaigai-mouth rows exist there, nothing to move, no
  double count. The Vaigai does not join the Ganga system at all —
  it discharges to the Ramnad Big Tank / Palk Strait — so no overlap
  was expected, and none was found.

## What would close the gap

A TNPCB/TN MPR annexure listing the 36 outfalls by town with flow
and BOD (the Bihar Annexure-10 equivalent), or the WRD's Vaigai
rejuvenation action plan (in preparation after the 25.02.2026 PPR)
if it publishes an outfall inventory. The Madras HC's Jan 2025
direction for a comprehensive pollution-source report may produce
one; as of this build it has not been located in the public record.
