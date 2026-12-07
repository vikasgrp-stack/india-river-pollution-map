# STP location corrections — satellite-verified

Working notes by vikas.singh.76, verified 2026-11-27. The satellite-verification
record behind PR #1 (Ganga, 33 plants on 24 sites) and PR #3 (Godavari,
15 plants on 10 sites): every coordinate below was checked on Google Maps
satellite + OpenStreetMap. Old plot for every plant was the town centroid;
new coords are the actual plant footprint.

Unconfirmed plants stay at their town centroid — no coordinate is invented.
Wrong pins that must not be used are called out explicitly.

## Nashik, Godavari — verified 2026-11-27
Old centroid for all 15 Nashik plants: 20.0112475, 73.7902364

| Site | Plants | New lat, lon | Confidence | Distance from centroid | Evidence |
|---|---|---|---|---|---|
| Tapovan | 78 + 52 MLD | 19.9984256, 73.8180127 | HIGH | 3.23 km | Google place "Sewage Treatment Plant", rectangular basins + circular tanks, east/left bank of Godavari just downstream of Kapila-Godavari Sangam. Second label "Tapovan stp" 250 m NW at the road (20.0007858, 73.816742). OSM same pink industrial parcel. |
| Chehedi | 22 + 21 MLD | 19.9359437, 73.864706 | HIGH | 11.43 km | Google place "Sewage Treatment Plant", WVP7+9V, Chehedi. Circular clarifier, rectangular structures, ponds east of NH-60, north of Darna River, near Chehedi village. |
| Panchak | 7.5 + 21 + 32 MLD | 19.9854, 73.8581 (site centre) | HIGH | 7.65 km | Two labelled pins in one complex on west bank of Godavari: "21 MLD Panchak" 19.9845234, 73.8587039 and "STP 32 MLD" 19.9862282, 73.8574462. Multiple circular clarifiers + long rectangular basins. 7.5 MLD unit not separately labelled, presumably in same complex. |
| Agar Takali | 70 + 40 MLD | 19.984996, 73.8287102 | HIGH | 4.97 km | Google place "70 MLD STP, Agar Takali", XRMH+XFW. Six+ circular clarifiers, rectangular basins, round digesters, west bank of Godavari near Sant Ramdas Swami Math. OSM labels polygon "sewage treatment plant" centre ~19.9865, 73.8277. |
| Gangapur | 18 MLD | 20.0325836, 73.7195693 | MEDIUM | 7.75 km | Google place "18 MLD STP at Nashik", 2PM9+2RP, Gangapur. Rectangular basins, circular clarifier, dark tank/pond at eastern edge of Gangapur Gaon, west bank of Godavari. OSM shows same rectangular parcel without STP label; tank cluster ~100 m NE of pin. Worth a field check. |

Note: the new Kumbh 2027 plants (Tapovan 180, Agartakli 97, Chehedi 64, Panchak 75 MLD) are under construction / proposed — do not move them to these operating-plant footprints without a separate check.

## Ganga — first batch verified 2026-11-27
User priority: fix Ganga first. 20 of 22 plants located, on 16 distinct
sites; 2 unconfirmed, no coordinate invented for them.
Old centroids: Prayagraj 81.8338005, 25.4381302; Varanasi 83.0076292,
25.3356491; Kanpur 80.3217588, 26.4609135.

### Prayagraj — 8 of 10, 7 sites
- Salori 29 MLD — 25.4582538, 81.8774084 — HIGH site, MEDIUM 29/14 split. Bakshi Bandh STP complex, east of Bakshi Bandh Rd.
- Salori Bakshi Bandh 14 MLD — 25.4576517, 81.8776945 — HIGH site, MEDIUM split. Same complex, eastern circular clarifiers, ~150 m from the 29 MLD pin.
- Rajapur 60 MLD — 25.4918699, 81.8413606 — HIGH. Rectangular basins, north Prayagraj near Ganga. (Separate "STP Rajapur - II 90 MLD" NE of it is not in this batch.)
- Ponghat 10 MLD — 25.4606114, 81.7590835 — HIGH. 2-3 circular clarifiers, west Prayagraj.
- Kodra 25 MLD — 25.4646055, 81.7766395 — HIGH. Ganga south bank at Kandhaipur, west Prayagraj.
- Naini 80 MLD — 25.4181134, 81.8551662 — HIGH. 6-7 circular clarifiers, south bank of Yamuna, Naini.
- Naini 2, 42 MLD — 25.4176673, 81.871632 — HIGH. Long rectangular compound, Arail Rd, Naini.
- Numayadhai 50 MLD — 25.3829579, 81.781786 — HIGH. Two very large black circular clarifiers, farmland south of Yamuna; footprint centre ~100 m NE of pin.
- Phaphamau 14 MLD — UNCONFIRMED. Google pin 25.5238536, 81.8510468 sits in dense housing, no tanks/basins at 18z; no OSM STP. Do NOT use that pin.
- Jhunsi 16 MLD — UNCONFIRMED. No Jhunsi STP place; "Trivenipuram STP" 25.4216124, 81.9311763 sits in dense housing, no footprint. Do NOT use that pin.

### Varanasi — 6 of 6, 5 sites
- Dinapur 80 + 140 MLD — one site, centre 25.3472, 83.0470 — HIGH site, MEDIUM 80/140 split. Large complex north of Dinapur Rd. Do NOT use Google pins 25.3441863, 83.049154 / 25.3457422, 83.0470987 — they lie 400-900 m SE in fields.
- Ramanna 50 MLD — 25.2438693, 83.0049852 — HIGH. Four rectangular basins, south of Ganga, Ramna.
- Bhagwanpur 9.8 MLD — 25.2699785, 83.0057219 — HIGH. Circular clarifiers + solar-covered basin, south Varanasi.
- Goithaha 120 MLD — 25.3871257, 82.9971412 — HIGH. Huge rectangular basin complex, north Varanasi; footprint extends ~200 m east of pin.
- BLW 12 MLD — 25.2901142, 82.9655396 — MEDIUM. Labelled inside BLW/DLW campus, footprint obscured by trees/cloud, may be lagoon-type.

### Kanpur — 6 of 6, 4 sites
- Jajmau 130 MLD — 26.4166847, 80.4208291 — HIGH. ~15 circular clarifiers, east Kanpur near Ganga.
- Jajmau 43 MLD — same site 26.4166847, 80.4208291 — HIGH site, MEDIUM split. No separate place; plausibly a phase within the 130 MLD complex.
- Jajmau 5 MLD — same site 26.4166847, 80.4208291 — HIGH site, MEDIUM split. Only other 5 MLD result is Shuklaganj across the Ganga, rejected.
- Bingawan 210 MLD — 26.3709728, 80.3144934 — HIGH. Gridded rectangular basins, south Kanpur.
- Pankha 30 MLD — 26.4669793, 80.2061228 — HIGH. Circular tank + SBR basins, west Kanpur north of Pandu River.
- Sajari 42 MLD — 26.3660815, 80.3879295 — HIGH. Five circular clarifiers, SE Kanpur farmland.

Not assigned: "Central Sewage Treatment Plant" Kanpur 26.4743817, 80.2358753, generic Panki STP 26.4790062, 80.2285867, and Jajmau CETPs (tannery effluent, not municipal STP).

## Ganga — next
Patna (6 plotted + 2 with no geometry: Kankarbagh, Digha) and Haridwar
(5 plants: Jagjeetpur, Sarai/Jawalapur) next, then apply all Ganga
corrections on a branch + PR, updating both stp_accountability.geojson
and stp_accountability.csv, with coord_accuracy = satellite-verified
and a location source per plant. Unconfirmed plants stay at town-centroid.

### Patna — 8 of 8, 5 sites, verified 2026-11-27
Old centroid: 85.1235252, 25.6093239. Coordinates below are tank-centre,
to 4 decimal places (~11 m).
- Beur Old 35 MLD (non-operational) + Beur New 43 MLD — 25.5748, 85.0972 — HIGH. One walled compound west of Beur Jail Rd, dark rectangular basins + circular green tank. Google pins differ: "Beur Sewage Treatment Plant" 25.5756862, 85.0981353 (likely office/entrance) and "43 MLD STP BEUR" 25.5743972, 85.0976253. OSM shows parcel as Beur Jail, no STP feature — boundary vs jail is the one uncertainty, tank centre is clear.
- Karmali Chak 37 MLD — 25.5728, 85.2321 — HIGH. 2x2 grid of dark rectangular basins + circular tank, south of NH31 Bypass, farmland at Paijawa. Google place 25.5733625, 85.2323906 is ~70 m NE, at site entrance.
- Pahari New 60 MLD + Kankarbagh 30 MLD (new, was no geometry) — 25.5797, 85.1950 — HIGH for Pahari, MEDIUM for Kankarbagh attribution. One contiguous compound east of NH31/Zero Mile, Pahari Village: square basins west, dark basins + two white digesters east, green lagoon south. Google "PAHARI SEWAGE TREATMENT PLANT" 25.5799677, 85.1948122. Kankarbagh has no separate place/footprint; NMCG document says the 30 MLD Kankarbagh STP shares premises with the existing Pahari STP, so report it at Pahari, do not invent a separate point.
- Saidpur 60 MLD + Saidpur Old 45 MLD (non-operational) — 25.6111, 85.1647 — HIGH. OSM Way 388210969 man_made=wastewater_plant, bounded by RK Ave / Saidpur Rd / Nala Rd. Google "Sewage Treatment Plant, Saidpur" 25.6106498, 85.1646749. Dark rectangular basins at NW corner. Old and new share this polygon, cannot be separated on imagery.
- Digha 100 MLD (new, was no geometry) — 25.6439, 85.1089 — HIGH. Google "100 MLD Digha Sewage Treatment Plant (STP)" 25.6439084, 85.1088648. Two large white circular clarifiers + grid of rectangular basins east of JP Ganga Path, on Ganges bank NE of St Michael's High School. OSM has no feature here.

### Haridwar — 5 of 5, 3 sites, verified 2026-11-27
Old centroid: 78.1452985, 29.9384473.
- Jagjeetpur 27 + 68 + 18 MLD — site 29.9006, 78.1372 — HIGH. One large walled compound west of Ganges, south of canal/barrage. Circular clarifiers + two white digesters north/centre, six large dark rectangular basins south. Sub-points: 18 MLD 29.9016299, 78.1376423; 27 MLD 29.9006401, 78.137204; 68 MLD office 29.9015692, 78.1371051. Southern six-basin cluster ~29.8996, 78.1387 is likely 68 MLD but no label ties it, so report compound as one site.
- Sarai (Jawalapur) 14 MLD — 29.8953, 78.0892 — HIGH. Google "14 MLD STP Sarai" 29.8952786, 78.0891922, photo shows plant sign. Four dark rectangular basins, circular tank north, in Sarai waste complex. WARNING: second Google place "14 MLD Sewage Treatment Plant" 29.9042636, 78.1079763 is WRONG — empty farmland, no tanks. Do NOT use it.
- Sarai (Jawalapur) 18 MLD — ~29.8936, 78.0893 — MEDIUM. Second footprint ~300 m south of 14 MLD in same Sarai complex: one very large circular clarifier (~60 m) + long rectangular basins. No label ties it to 18 MLD; it is the only other STP footprint at Sarai and NMCG records 18 MLD Sarai as completed, so likely 18 MLD — but could be a leachate unit for the solid-waste facility.

Ganga STP totals for the 5 towns: 35 plants, 33 located on 24 distinct sites, 2 unconfirmed (Phaphamau, Jhunsi — stay town-centroid).
OSM note: only Saidpur is tagged wastewater_plant in OSM; Beur, Karmali Chak, Digha, Jagjeetpur, Sarai have no OSM wastewater_plant feature.

## All layers — audit 2026-11-27 (Ganga)
User scope expanded: fix all locations, not just STPs.
- STPs: 151 features, 145 town-centroid, 63 distinct coords, 7 null geometry. Worst layer.
- Drains: 609 Point, 603 distinct coords, 0 null. No coord_accuracy field; sample has coords_corrected=False. Mostly distinct, but are they true outfalls or town offsets? Needs audit.
- Water quality: 115 features, 110 Point, 5 null geometry, 68 distinct coords. coord_source=geocoded, geocode_place is a town/place (e.g. Koilwar, Bakhtiyarpur). Stations geocoded to a place name, not the exact river station.
- Towns (people): 494 Point, 454 distinct coords. coord_source per town (Wikipedia infobox / Nominatim town centre, cross-checked). Town centre is correct by definition — mostly fine, check the 40 duplicates.
- Industries: 25 Point, 25 distinct coords. coord_status=approximate; notes say exact site not published, plotted at town / in an area (e.g. Al Faheem, Meerut; Modi Distillery, Modinagar).
- Drain courses: 20 LineString, 0 null. Best layer: OSM waterway ways, verified against Esri satellite 2026-11-23. But only 20 of 609 drains have a course.

Order by impact: STPs (in progress) → water-quality stations → drains outfalls → industries. Add coord_accuracy / coord_source to every layer so the map can show confidence.

## Nagpur, Godavari — verified 2026-11-27
7 of 12 plants located, on 6 sites; 5 unconfirmed, no coordinate invented.
Old centroid for all 12: 79.0820556, 21.1498134. Browser task ran 14:05–14:12 PST.
Note: none of these plants is on the Godavari itself; they sit on Nagpur's
Nag River, Pili Nadi and local drains, which drain via the Kanhan to the Godavari.

- Bhandewadi 200 MLD — 21.1378729, 79.1549182 — HIGH. Google "200 MLD Sewage Treatment plant", Bidgaon Rd, Pardi. Large complex of rectangular aeration basins + circular clarifiers north of Bidgaon Rd, east of Bhandewadi landfill; pin at southern edge of basins.
- Bhandewadi 130 MLD (KTPS) — 21.1378452, 79.1590066 — HIGH. Google "KTPS 130 MLD Sewage or Wastewater Treatment Plant, Pardi". Distinct unit ~440 m east of the 200 MLD pin in the same Bhandewadi complex; pin on black rectangular aeration basins, large circular clarifiers south/east, admin/lab building + water tank beside Bidgaon Rd.
- Somalwada-1 / Somalwada-2, 20 MLD each — two adjacent units, which is -1 and which is -2 cannot be determined from maps. East unit 21.087217, 79.0748666 (Google pin; footprint centre ~21.0873, 79.0751) — HIGH for the site. Google "Sewage Treatment Plant", Shyam Nagar, Somalwada; dark rectangular basins north of Nag River, east of New Manish Nagar Rd. West unit ~21.0882, 79.0715 — MEDIUM-HIGH, footprint-centred (no Google label), ~320 m west across the road, two large dark rectangular basins + light rectangular tank, also on the Nag River. Apply east/west as Somalwada-1/2 with MEDIUM confidence on the split, or leave the split unassigned — do not guess which is which.
- Kachimet 1 MLD — 21.1520625, 79.0199404 — MEDIUM. Google "Vision Earthcare 1 MLD CAMUS type STP Kachimet", Vayusena Nagar. Small compact structure + small rectangular basin south of Amravati Rd (AH46) beside AKSTA Golf Course; a 1 MLD CAMUS plant has no large circular clarifiers to confirm visually.
- Sonegaon 0.3 MLD — 21.099714, 79.0496195 — LOW. Google "Sonegaon STP 0.3 MLD", Parate Nagar, Sonegaon, 4.0 stars. Pin sits in dense housing west of Sonegaon Lake with no visible tanks/basins at full zoom — a 0.3 MLD unit may be a small packaged/underground plant, but the footprint cannot be verified from satellite and the pin may be misplaced. Needs ground verification. Do NOT apply as satellite-verified; at most apply as low-confidence / labelled-place-only, or leave at town-centroid.
- UNCONFIRMED — no coordinate: Mankapur 5, Mokshadham 5, Hazari Pahad 4, Ambazari 3.2, Dabha 5, Ittabhatti 10 MLD. No labelled place on Google Maps and none in OSM by name or as a tagged wastewater plant; satellite scans of Mankapur/Pioli River area (21.192, 79.062), Ambazari Lake outflow/VNIT area (21.122, 79.055) and Pili Nadi/Bharatwada area (21.182, 79.148) found no identifiable clarifier/basin footprint.
- Unidentified STP footprint, Hingna — 21.1205224, 78.9744285 (OSM way 848874330, man_made=wastewater_plant): walled compound in scrubland south of Amravati Rd, Hingna, near Sanvijay Rolling Unit, 3–4 large black circular clarifiers, rectangular basins, green pond. No Google label — do NOT assign to any of the six unconfirmed names; may be one of them or a non-NMC (e.g. MIDC) plant.
- False matches to exclude: OSM wastewater_plant 21.1914380, 79.0488001 on Gorewada Rd is the labelled "NMC Water Treatment Plant" (drinking water, circular clarifiers + solar panels on Pioli River) — not a sewage plant. Generic Google pin "Nagpur Sewage Treatment Plant" 21.1392632, 79.152384 is a misplaced duplicate of Bhandewadi sitting on bare landfill ground, not on any tanks. Do NOT use either.

CORRECTION 2026-11-27: the totals line that used to be here ("Nashik 15/15, 22 located") was wrong. Nashik has 15 plants in the data file, but only 10 of them sit on the 5 verified sites above (Tapovan 2, Chehedi 2, Panchak 3, Agar Takali 2, Gangapur 1). The other 5 were never verified: Pimpalgaon Baswant 32 MLD (no site found) and the 4 Kumbh 2027 plants (Tapovan 180, Agartakli 97, Chehedi 64, Panchak 75 — under construction). Nagpur: 6 plants located to sites, but Sonegaon is LOW and was held, so 5 moved. PR #3 applied 15 plants in total (Nashik 10 + Nagpur 5) on 10 sites; Godavari distinct STP coords 63 → 73. PR #3: https://github.com/vikasgrp-stack/india-river-pollution-map/pull/3, branch vikas.singh.76/godavari-stp-locations, commit 7ddc4806, merged 2026-11-27 (merge commit a8b69d2b). Ganga PR #1 was merged 2026-11-27 (merge commit 739023c1).

## Nizamabad (Godavari) — 2026-11-29

Ninth town of the Godavari remainder batch, picked first among the untouched towns because it settles the pending Siddipet decision: the 15 MLD "Yellamagutta" plant listed under Siddipet (STP-TS-003) is, on the Siddipet research, Nizamabad's plant. Research (see workspace nizamabad-stp-research.md): every Telangana MPR 2021–2026 lists the 15 MLD Yellammagutta plant under Nizamabad (utilisation 3.5 MLD), a tender confirms a "15.00 MLD STP at Yellammagutta … in Nizamabad Municipal Corporation", and the only geocoded Yellammagutta is Nizamabad's (18.6772492, 78.1110368). Telangana MPRs publish no coordinates. Satellite check on Google Maps 2026-11-29 (21:27–21:30 UTC):

- Yellammagutta 15 MLD (not a repo row) — 18.678226, 78.116415 — HIGH. Labelled "Sewage Treatment Plant", ~0.6 km east of the geocoded Yellammagutta point, just south of the railway line east of the Yellammagutta residential area, beside a stream/nala to the west. Two large dark circular clarifiers ~30–40 m across (one with a central rotating bridge/arm), a third smaller light-brown circular tank ~30 m to the south, smaller rectangular inlet/aeration structures and a square light-roofed building to the north; footprint ~130 × 110 m in dense scrub/trees. Capacity 15 MLD is NOT verified from the imagery — it rests on the MPRs + tender, not the satellite view.
- Dubba 31.5 MLD (STP-TS-002) — 18.701731, 78.096577 — HIGH. Labelled "Sewage Treatment Plant 31.5MLD" at the pin, matching the repo row's capacity. One very large dark circular basin ~55–65 m across with a central rotating arm, two smaller mottled circular tanks ~35–40 m to its south, four narrow rectangular channels east of the large basin, smaller rectangular basins/buildings and a dark D-shaped pond in the south-east; tree-lined compound ~200 × 180 m, farmland west, scrub/forest and a large green waterbody east/south-east, access road from the north-east.
- Two distinct plants, ~3.3 km apart, different layouts and sizes — not one plant listed twice. Town-wide scan (zoom 14 + Maps search) found no other STP tank block in Nizamabad; "STP 3 Pump house" (18.6945005, 78.132301) is houses/apartment blocks under construction, no basins — a pump house, not a treatment plant. Other hits were water plants/services, not sewage plants.
- Morphology flag (not changed): both plants are dominated by circular clarifier basins; neither shows a large rectangular MBBR-style tank block, although the repo records both Dubba and Yellammagutta as MBBR. Same pattern as Nanded Bondar (records say ASP, satellite shows lagoons) — the technology field may be wrong; flag, do not change on satellite evidence alone.
- Decision taken (clean move, 2026-12-01 — user delegated the pick): remove STP-TS-003 (15 MLD Yellamagutta) from the Siddipet rows and add it as STP-TS-080 under Nizamabad at 18.678226, 78.116415; move STP-TS-002 Dubba to 18.701731, 78.096577. Siddipet installed capacity falls 35.25 → 20.25 MLD, Nizamabad rises 31.5 → 46.5 MLD; Godavari satellite-verified goes 29 → 31. Branch vikas.singh.76/nizamabad-stp-batch.
