# Pennar — water quality notes

## Stations: 4 (all CPCB NWMP, monthly)
| Code | NWMP stn | Station | Lat, Lon | 2024 BOD mean | 2024 DO min | 2024 FC median |
| PEN-01 | 1255 | Pennar B/C with Chitravathi, Tadipatri | 14.857118, 78.084301 | 2.0 (n=3) | 4.9 | 57 |
| PEN-02 | 1256 | Pennar A/C with Papagni, Pushpagiri | 14.594604, 78.759193 | 1.8 (n=11) | 5.2 | 189 |
| PEN-03 | 30 | Pennar at Siddavatam | 14.464372, 78.959568 | 1.8 (n=9) | 5.3 | 94 |
| PEN-04 | 1257 | Pennar A/C with Cheyyuru, Somasila | 14.49097, 79.30666 | 2.0 (n=12) | 6.2 | 14 |

Station order in the file is upstream-to-downstream by OSM centreline
chainage (Tadipatri 0.496, Pushpagiri 0.661, Siddavatam 0.715, Somasila
0.793) — note Pushpagiri sits UPSTREAM of Siddavatam along the line: the
river loops north past the Papagni confluence before turning east to
Siddavatam. Coordinates are the NWMP-2024 published coordinates, identical
in the APPCB NWMP station list (work/drains_wq/raw). (An older Scribd
compilation gives different coordinates for stn 30 and a plainly wrong
coordinate for stn 1255 — 14.150574, 77.822711, ~90 km west of Tadipatri —
and is NOT used.)

## The finding: clean on every criterion in 2024
- **BOD**: worst 2024 annual mean 2.0 mg/l (PEN-01, PEN-04 tied) — **0 of
  4 stations above the 3 mg/l bathing criterion**. Worst 2024 maximum 2.9
  (PEN-04). The PRS 2025 listing (max BOD 3.2 at stn 1256, 2022-23) is a
  2022-23 exceedance; the same station's 2024 BOD is 2.6 (PRS 2025
  Annexure XIV) and its 2024 annual mean is 1.8.
- **DO**: lowest 2024 annual minimum 4.9 mg/l (PEN-01 Tadipatri) — above
  the 4 mg/l criterion at every station; 0 stations with DO nil.
- **Faecal coliform**: worst 2024 median 189 MPN/100 ml (PEN-02) — 0.08x
  the 2,500 criterion; **0 of 4 stations exceed it**. The Pennar is
  unusually clean on FC for an Indian river with towns of this size on it
  (compare Kosi: 15,950; Gandak: 17,000). The likeliest reason is
  hydrological, not treatment: the Pennar is seasonal and the Somasila
  reservoir system upstream of PEN-04 regulates flow — but that is an
  interpretation, not a sourced claim, and is stated as such.
- **pH**: no annual mean is published for any station in NWMP 2024 (ranges
  only: 7.0-8.3 across stations); `ph_latest` is therefore blank
  throughout, per the Kosi convention.

## Series, not snapshots — with a 10-year gap
Each station has a genuine sparse series: CPCB ENVIS annual means for
2012, 2013, 2014 + NWMP 2024. (2013 has no row for stn 1255 — it was not
published that year.) BOD means:
- PEN-01 (1255): 2.5 (2012), — (2013), 2.6 (2014), 2.0 (2024): -20.0%,
  "improving".
- PEN-02 (1256): 2.3, 2.2, 2.6, 1.8: -21.7%, "improving".
- PEN-03 (30): 2.4, 2.2, 2.2, 1.8: -25.0%, "improving".
- PEN-04 (1257): 0.5, 0.7, 0.6, 2.0: +300.0%, "worsening" — but from a
  very low base (0.5-0.7 in 2012-14) to a still-compliant 2.0; the trend
  label is arithmetic, not a breach. The 2012-14 Somasila means (0.5-0.7)
  are strikingly low next to the 2024 mean and next to the other stations;
  no explanation is published. Recorded, not smoothed over.
`bod_trend` uses the Godavari-file vocabulary (improving/worsening/stable).
`do_YYYY` columns hold the annual MINIMUM each year (Kosi convention);
2014 minima: 6.7, 6.5, 6.8, 4.0. 2012/2013 DO minima are in the source
text of each row, not in columns (no do_2012/do_2013 columns exist).

## FC: means vs medians — never mixed
Pre-2024 FC values in the CPCB ENVIS tables are annual MEANS (min/max/
mean); NWMP 2024 FC values are MEDIANS. The file puts only the 2024
medians in `fc_latest`/`fc_2024`. The old means live in the `source` text
of each row (e.g. PEN-02: 162 in 2012, 173 in 2013, 24 in 2014) so the
reader can see them without mistaking them for medians. The same applies
to FS: only PEN-04 publishes an FS median in 2024 (2 MPN/100 ml, n=4);
the other three stations have no FS value at all in NWMP 2024. E. coli is
not published for any Pennar station in NWMP 2024.

## Thin samples
PEN-01 (Tadipatri) 2024 is based on **n=3** observations only (BOD and
FC alike) — the thinnest sample in the file. Its 2.0 mean and 57 median
rest on three samples; treat them as indicative, not robust. The other
stations have n=9-12.

## Worst stretch
"River Pennar A/C with Papagni, Pushpagiri (V), Vallur (M)" — Priority V
(PRS 2025, max BOD 3.2 mg/l, 2022-23). The same stretch's 2024 BOD is
2.6 mg/l (PRS 2025 Annexure XIV). The Pennar does NOT appear among the 8
polluted stretches the AP MPR Feb 2026 monitors (see river_NOTES.md for
the delisting question, which the MPR leaves unanswered because it does
not name the 5 delisted stretches).

## Gaps
- No NWMP station at the mouth (Utukuru/Nellore) or on the headwater
  reach; the lowest station (Somasila, PEN-04) is ~35 km upstream of the
  mouth by river.
- No NWMP 2023 table was retrievable (same timeout as the Betwa/Son/
  Gandak/Kosi builds) — the series jumps 2014 to 2024.
- No station on the Papagni or Chitravathi tributaries is rowed (they are
  separate water bodies; the Kundu, a Pennar sub-basin river, has its own
  NWMP station 2351 at Nandyal, BOD mean 2.0 in 2024 — recorded here, not
  rowed, because it is not the Pennar main stem).
