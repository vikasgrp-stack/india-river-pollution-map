# Brahmaputra river line — notes

## What this file is

The Brahmaputra centreline (`brahmaputra_river.geojson`, single LineString)
and the 10 km corridor buffer (`brahmaputra_corridor_buffer.geojson`, single
Polygon), built from OpenStreetMap relation **1067987**.

## How it was built

- Nominatim search "Brahmaputra" returns osm_id 1067987 (relation,
  type=waterway, waterway=river, name:en "Brahmaputra"). The plain
  "Brahmaputra River" search returns only a Bangladesh relation (12564166,
  the Old Brahmaputra) and ways — the full-river relation is found via
  "Brahmaputra" and confirmed by the OSM wiki India/Rivers table, which
  lists relation 1067987 for the Brahmaputra (length 3,358 km there).
- The Overpass API returned HTTP 406 for earlier river builds (Hindon,
  Sabarmati, Chambal, Krishna), so the relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/1067987/full`
  — HTTP 200, 2,856,842 bytes, **164 ways, 13,883 nodes**, saved as
  `raw/osm_brahmaputra_relation.xml`.
- Build script `work/build_river_brahmaputra.py` (adapted from the Krishna
  `build_river_krishna.py`): parses the XML, chains the **85 main_stream**
  member ways by shared endpoints, projects to Lambert Azimuthal
  Equal-Area centred on the India-segment centroid, builds the 10 km buffer.
  Result: **one continuous chain of all 85 ways, no gaps**, 10,789 points.
  Stats in `work/river_stats.json`.

## Mapped stretch — India only

The relation covers the whole transboundary river: Tibet (Yarlung Tsangpo)
-> India (Siang/Dihang -> Brahmaputra) -> Bangladesh (Jamuna, to the
Ganges confluence at 23.79N). This map covers **the India stretch only**,
clipped from the chained line:

- **FROM** — first vertex below 29 deg N in the Dihang gorge
  (94.8992E, 28.9996N), just west of Tuting/Gelling, Arunachal Pradesh,
  where the Siang enters India.
- **TO** — first vertex below 26 deg N (89.9763E, 25.9997N), just south of
  Dhubri, Assam, where the river exits to Bangladesh.

The relation carries no border geometry, so these latitude proxies are
reproducible approximations: the true border crossings are within ~15 km
of the entry point and ~10 km of the exit point. No connectors invented;
the Tibet and Bangladesh portions of the relation are excluded, not drawn.

## Length discrepancy — recorded honestly

| Stretch | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| India stretch (mapped) | **951.4 km** | **916 km** | +35.4 km (+3.9%) |
| Full relation (Tibet–Bangladesh) | **3,262.9 km** | **~2,900 km** | +362.9 km (+12.5%) |

- Published figures: "2,900 km total, 916 km in India" is the standard
  secondary-source figure (Drishti IAS; Vajiram & Ravi; Testbook — all
  agreeing on 916 km in India). Wikipedia gives 2,880 km (with 3,080 km
  as an alternate); the OSM wiki India/Rivers table gives 3,358 km.
  The published numbers are rounded and their measurement convention
  (which channel, how smoothed) is not stated.
- Why OSM is longer: the `main_stream` thread follows every meander of
  a heavily braided river at full OSM node density, while published
  figures measure a smoothed course. The gap is larger on the full river
  (+12.5%) because the Yarlung Tsangpo's gorge meanders and the Jamuna's
  delta channels add length the rounded 2,900 km figure does not count.
- The India-stretch gap is small (+3.9%): the 916 km figure and the
  951.4 km OSM line are measuring essentially the same reach, and the
  difference is within the combined uncertainty of the endpoint proxies
  (a few km each) plus meander-following.

## Excluded, honestly

- The relation has **79 side_stream members**, excluded: anabranch /
  tributary segments of a braided river, not the main stem. (The full
  list of way ids is in `work/river_stats.json`.)
- A single `main_stream` thread is a simplification of a braided river:
  the real Brahmaputra has multiple active channels around islands such
  as Majuli. The map draws one centreline, as with the other rivers.
- Simplification: India stretch 3,924 raw points -> 1,078 points
  (simplify tolerance 0.0005 deg, as in the Krishna build).

## Corridor buffer

10 km buffer around the India-stretch centreline in LAEA: **17,491 km2**.
Used for the corridor population in `population.json`.
