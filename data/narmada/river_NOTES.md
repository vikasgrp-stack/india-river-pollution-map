# Narmada river line — notes

## What this file is

The Narmada centreline (`narmada_river.geojson`, single LineString)
and the 10 km corridor buffer (`narmada_corridor_buffer.geojson`, single
Polygon), built from OpenStreetMap relation **5405552**.

## How it was built

- Nominatim search "Narmada River" returns osm_id 5405552 (relation,
  type=waterway, waterway=river, name "Narmada", alt_name "Reva",
  wikidata Q234004). Bounding box 21.59–23.14N / 72.60–81.76E.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/5405552/full`
  — HTTP 200, 1,358,620 bytes, **36 ways, 6,890 nodes**, saved as
  `raw/osm_narmada_relation.xml`. (Overpass returned HTTP 406 for
  earlier river builds, so the OSM API is the established route;
  Overpass was not retried for this river.)
- Build script `work/build_river_narmada.py` (adapted from the
  Brahmaputra `build_river_brahmaputra.py`): parses the XML, chains the
  **35 main_stream** member ways by shared endpoints, projects to
  Lambert Azimuthal Equal-Area centred on the line centroid
  (77.5914E / 22.5280N), builds the 10 km buffer.
  Result: **one continuous chain of 33 ways, 6,863 points**, from
  Amarkantak to the Gulf of Khambhat. Stats in `work/river_stats.json`.

## Mapped stretch — whole river, no clipping

The relation covers the whole river, so the full chained line IS the
mapped stretch — no latitude-proxy clipping was needed (unlike the
Brahmaputra build):

- **FROM** — (81.7595E, 22.6726N), at Amarkantak, Anuppur district,
  Madhya Pradesh (Narmada Kund, the source).
- **TO** — (72.5963E, 21.5930N), in the Gulf of Khambhat near Bharuch,
  Gujarat (the mouth). Wikipedia gives the mouth at 21.6511N,
  72.8119E; the OSM line runs ~0.2 deg further west into the estuary,
  i.e. the line ends in the Gulf itself rather than at Bharuch town.
  No connectors invented.

## Length discrepancy — recorded honestly

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Whole river (mapped) | **1,382.7 km** | **~1,312 km** | +70.7 km (+5.4%) |

- Published figure: "1,312 km (815 mi) approx." — Wikipedia "Narmada
  River" infobox and article text; also Vajiram & Ravi "Narmada River
  System" ("flows for about 1,312 km"). The basin area is given as
  ~98,796 km2 (same sources). The published number is rounded ("approx.")
  and its measurement convention (which channel, how smoothed, where
  exactly the estuary ends) is not stated.
- Why OSM is longer: the `main_stream` thread follows every meander
  at full OSM node density, while the published figure measures a
  smoothed course — and the OSM line extends into the Gulf of Khambhat
  estuary past Bharuch, which the 1,312 km figure may not count. The
  +5.4% gap is in the same range as the other rivers' OSM-vs-published
  gaps (Brahmaputra India stretch +3.9%) and the two figures are
  measuring essentially the same reach.

## Excluded, honestly

- The relation has **1 side_stream member** (way 798529774), excluded:
  a tributary/anabranch segment, not the main stem.
- A second chain of **2 main_stream ways, 21 points** did not join the
  main chain: it is a short (~0.5 km) stub at the source
  (81.7648E, 22.6715N to 81.7593E, 22.6731N), essentially a duplicate /
  alternate headwater thread at Amarkantak, starting ~0.5 km east of
  the main chain's start. It is NOT drawn; excluding it loses at most
  ~0.5 km of length and changes nothing downstream. (Way ids in
  `work/river_stats.json` under `other_chains`.)
- Simplification: 6,863 raw points -> 1,533 points
  (simplify tolerance 0.0005 deg, as in the Brahmaputra build).

## Corridor buffer

10 km buffer around the centreline in LAEA: **24,429 km2**.
Used for the corridor population in `population.json`.
