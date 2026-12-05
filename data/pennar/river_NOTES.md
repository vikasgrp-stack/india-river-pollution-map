# Pennar — river notes

## Identity
The Pennar (Penna, Penneru, Pinakini, Uttara Pinakini) is an independent
east-flowing peninsular river: it rises in the Nandi Hills, Chikkaballapur
district, Karnataka, flows north and east through Karnataka and Andhra
Pradesh, and meets the Bay of Bengal near Utukuru, Nellore district
(Wikipedia, en:Penna River; Britannica). Published length **597 km**,
drainage basin 55,213 km2 (6,937 km2 Karnataka, 48,276 km2 Andhra Pradesh).
It is a seasonal, rain-fed river in the Eastern Ghats rain shadow (~500 mm
average rainfall). Main tributaries: Jayamangali, Kunderu, Sagileru (left);
Chitravathi, Papagni, Cheyyeru (right) — the Chitravathi and Papagni matter
for this file because Anantapur/Dharmavaram drain via the Chitravathi and
Pulivendula sits in the Papagni sub-basin. Major projects on the river:
Somasila, Mylavaram, Gandikota dams. Do NOT confuse with the Then Pennai
(South Pennar), a separate river flowing south into Tamil Nadu.

## OSM centreline
OSM relation **3757421** ("Penna", wikidata Q1877489), fetched via the OSM
API relation/full, 2026-11-29 (raw/osm_penna_relation.xml in work/river/raw/,
1,028,907 bytes). 26 member ways, ALL role=main_stream; they chain into ONE
continuous line by exact endpoint matching (no gaps, no reversals needed),
5,199 points, **578.9 km** — 18.1 km (-3.0%) short of the published 597 km.

The shortfall is explained, not hidden: the line starts at
(77.3140E, 13.6016N), 39.7 km straight-line from the published source point
(13.39N, 77.61E, Wikipedia infobox; the article text gives 13.25N, 77.41E,
40.4 km away). The relation itself carries the fixme: "Pennar origin to
Jayamangali tributary junction is not captured, Then Jayamangali role should
become tributary". The headwater reach from the Nandi Hills to the
Jayamangali confluence is therefore missing from OSM, and the ~18 km
channel shortfall is consistent with that missing reach. No geometry was
invented to fill it. The mouth end is exact: the line ends at
(80.1932E, 14.5805N), 0.3 km from the published mouth (14.5794N, 80.1956E,
near Utukuru).

## Corridor
10 km buffer (LAEA, centred 78.3153E/14.5323N) around the 578.9 km line:
buffer area **10,784 km2**. Corridor population (GHSL GHS-POP R2023A, 2020):
**3,664,626**; WorldPop 2020 UN-adjusted cross-check: **3,623,175** (-1.1%
vs GHSL — close agreement). See population_NOTES.md.

## Towns on the river (Wikipedia, Penna River, "Cities" list)
Chikkaballapur, Manchenahalli, Gauribidanuru, Hindupuram, Ananthapuram,
Tadipatri, Proddaturu, Jammalamadugu, Kadapa, Nellore. Of these, this file
rows 9 towns (people.csv): Nellore, Kadapa, Tadipatri, Proddatur,
Jammalamadugu, Hindupur (in-corridor) + Anantapur, Pulivendula, Dharmavaram
(flagged basin towns). NOT rowed: Chikkaballapur (source town, 11 km from
the source point, not on the river), Manchenahalli and Gauribidanuru
(Karnataka, small towns on the upper reach — no STP/WQ/drain source ties
them to the file and no Census/MLA verification was done for this short
entry; recorded here, not invented).

## Polluted-stretch history — the finding
- CPCB 2015 (MINARS/37/2014-15): Pennar, Tadpatri to Nellore, BOD 3.1-6.0,
  Priority V; towns Jammalamadugu (listed).
- CPCB PRS 2025 (2022-23 data): Pennar — "RIVER PENNAR A/C WITH PAPAGNI,
  PUSHPAGIRI (V), VALLUR (M)", Priority V, max BOD **3.2 mg/l** at NWMP stn
  1256. PRS 2025 Annexure XIV (2024 data): the same station's BOD is
  **2.6 mg/l** — below the 3 mg/l criterion in 2024.
- AP MPR Feb 2026, section III(F): CPCB "newly identified 3 Nos. Polluted
  River Stretches i.e. Gosthani, Upputeru & Vasishta in Andhra Pradesh and
  also delisted 5 Polluted River Stretches, previously listed out." The 8
  stretches the MPR monitors in 2026 are Godavari, Krishna, Tungabhadra,
  Nagavali, Kundu, Gostani, Upputeru, Vasishta — **the Pennar is NOT among
  them**. The MPR does NOT name the 5 delisted stretches, so this file does
  NOT assert the Pennar was formally delisted; it records only that the
  Pennar is absent from the 2026 monitoring list while still listed
  Priority V in PRS 2025. Its current listed/delisted status is an open
  question for the next CPCB assessment, stated as a gap in
  COVERAGE_AND_GAPS.md.

## Overlap check (Ganga file)
`grep -i "pennar\|penna" data/ganga/*.csv` on 2026-11-29: **zero hits**. No
Pennar-mouth row exists in the Ganga file (the Pennar meets the Bay of
Bengal, not the Ganga, so none was expected). Nothing moved, nothing edited.

## Gaps
- No published per-drain inventory for the Pennar anywhere retrieved.
- No per-town sewage-generation figure for any Pennar town in the MPR or
  the 2021 inventory (statewide AP figures only).
- No published inventory of Pennar-basin water-polluting industries with a
  basin split (MPR gives statewide totals only).
- No NWMP station at the mouth (Utukuru/Nellore) or at the source reach;
  the lowest station is Somasila (1257), ~35 km upstream of the mouth by
  river.
- The OSM headwater reach (source to Jayamangali confluence) is missing.
