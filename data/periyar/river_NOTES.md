# Periyar river line — notes

## What this file is

The Periyar centreline (`periyar_river.geojson`, single LineString)
and the 10 km corridor buffer (`periyar_corridor_buffer.geojson`, single
Polygon), built from OpenStreetMap relation **11778217**.

## How it was built

- Nominatim search "Periyar River" returns osm_id 11778217 (relation,
  type=waterway, waterway=river, name "Periyar", wikidata Q2634049,
  wikipedia en:Periyar River). Bounding box 9.287–10.196N /
  76.163–77.316E.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/11778217/full`
  — HTTP 200, 389,752 bytes, **25 ways, 1,928 nodes**, saved as
  `raw/osm_periyar_relation.xml`. (Overpass returned HTTP 406 for
  earlier river builds, so the OSM API is the established route.)
- Build script `work/build_river_periyar.py` (adapted from the
  Narmada `build_river_narmada.py`): parses the XML, chains the
  member ways, projects to Lambert Azimuthal Equal-Area centred on
  the line centroid (76.8760E / 9.8258N), builds the 10 km buffer.
  Result: **one continuous chain of 24 ways, 1,803 points**, from the
  Sivagiri hills to the Arabian Sea near Munambam. Stats in
  `work/river_stats.json`.

## Two chaining facts, recorded honestly

1. **The 10 m node gap (joined, disclosed).** The relation's ways
   fall into a headwaters chain (8 ways, 67.1 km, from 77.258E /
   9.287N to 77.146E / 9.531N) and a lower chain (16 ways, 193.6 km,
   from 77.146E / 9.531N to the mouth). The two chains' endpoints
   differ by **10.0 m** (77.1461121E/9.5311719N vs
   77.1460215E/9.5311598N) — an OSM node gap, not a real break in the
   river. The build joins them with a 0.0002 deg (~22 m) endpoint
   tolerance. The join adds no river length beyond the 10 m gap
   itself; the joined line is 260.7 km. (The Narmada build used exact
   node matching; exact matching here would have silently dropped the
   entire 67 km headwaters reach, so the tolerance — and this note —
   is the honest choice.)
2. **Periyar members carry no role tags.** Unlike the Narmada
   relation (35 main_stream + 1 side_stream), all 25 Periyar member
   ways have empty roles, so there is no role-based main/side split
   to apply. The one excluded way is excluded on geometry, not role
   (see below).
3. Simplification: 1,803 raw points -> 434 points
   (simplify tolerance 0.0005 deg, as in the Narmada build).

## Mapped stretch — whole river, no clipping

The relation covers the whole river, so the full chained line IS the
mapped stretch:

- **FROM** — (77.2580E, 9.2867N), in the Sivagiri hills / Periyar
  Tiger Reserve area, Idukki district (the source). This is the
  headwaters end of the 8-way upper chain, south of Vandiperiyar.
- **TO** — (76.1628E, 10.1769N), in the Arabian Sea near Munambam,
  Ernakulam district (the mouth, at the northern end of Vembanad
  Lake's sea opening).

## Length discrepancy — recorded honestly

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Whole river (mapped) | **260.7 km** | **~244 km** | +16.7 km (+6.9%) |

- Published figure: "~244 km" — Wikipedia "Periyar River" (Kerala's
  longest river). The published number is rounded ("approx.") and its
  measurement convention (which channel, how smoothed, where exactly
  the source and the estuary end) is not stated.
- Why OSM is longer: the chained thread follows every meander at
  full OSM node density — including the steep, highly meandering
  67 km headwaters reach in the Western Ghats — while the published
  figure measures a smoothed course. The +6.9% gap is in the same
  range as the other rivers' OSM-vs-published gaps (Narmada +5.4%)
  and the two figures are measuring essentially the same reach.
  (For reference: the lower 16-way chain alone is 193.6 km and the
  headwaters chain alone is 67.1 km; neither alone matches the
  published figure, which supports joining them.)

## Excluded, honestly

- **Way 204216861 (29.3 km, "Periyar River")** — a southern
  distributary, excluded: it leaves the main line exactly at Aluva
  (76.3575E, 10.1155N) and runs south to Vembanad Lake near Kochi
  (76.2588E, 9.9754N). It is a genuine second arm of the lower
  Periyar, not the main stem to Munambam. **Flag for the drains/STPs
  layer:** the Eloor–Edayar industrial belt sits on/near this
  southern arm, so industrial discharges mapped to "the Periyar"
  below Aluva may belong to this distributary rather than the
  Munambam main stem — the drains worker should check which arm each
  outfall is on rather than assuming the centreline.
- No other way was excluded; all 24 remaining member ways are in the
  drawn line.

## Corridor buffer

10 km buffer around the centreline in LAEA: **4,500 km2**.
Used for the corridor population in `population.json`.
