# Mahanadi river line — notes

## What this file is

The Mahanadi centreline (`mahanadi_river.geojson`, single
LineString) and the 10 km corridor buffer
(`mahanadi_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **7517721**.

## How it was built

- Overpass API query `relation["name"="Mahanadi"]["waterway"="river"]`
  returns exactly one relation: **7517721** (name "Mahanadi",
  type=waterway, waterway=river, wikidata Q271044, wikipedia
  en:Mahanadi, destination "Indian Ocean"). Nominatim search
  "Mahanadi River" returns only individual ways, not the relation,
  so Overpass was the finder here (unlike Subarnarekha, where
  Nominatim returned the relation directly).
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/7517721/full`
  — HTTP 200, 1,047,842 bytes, **31 ways, 5,180 nodes**, saved as
  `osm_mahanadi_relation.xml` in this directory.
- Build script `build_river_mahanadi.py` (adapted from the
  Subarnarekha `build_river_subarnarekha.py`): parses the XML,
  chains the role=main_stream member ways, projects to Lambert
  Azimuthal Equal-Area centred on the line centroid (83.7155E /
  20.9466N), builds the 10 km buffer. Result: **one continuous
  chain of 25 ways, 4,337 points**, from Sihawa (Dhamtari
  district, Chhattisgarh) to the Bay of Bengal near Paradeep.
  Stats in `river_stats.json`.

## Chaining facts, recorded honestly

1. **Members DO carry role tags** (like Subarnarekha, unlike
   Periyar). 26 ways are role=main_stream, 4 are role=side_stream,
   1 carries no role.
2. **Two small digitisation gaps are closed with straight
   connectors** (tolerance join, haversine ≤ 1 km) — the only
   places exact endpoint matching fails on the main stem:
   - 77363346 end → 178645014 start: **0.473 km** (upper course,
     near 83.13E/21.72N).
   - 136160625 end → 246212595 start: **0.105 km** (upper course,
     near 81.87E/20.96N).
   Together the two connectors add 0.58 km of straight line to a
   903.7 km centreline — negligible, and recorded here rather
   than hidden.
3. **Hirakud reservoir overlap — spliced, not double-counted.**
   Ways 364217920 (231 pts) and 77348377 (74 pts) trace the same
   reach through the Hirakud reservoir with different
   digitisations: 77348377's start node (566212405) is node 175
   of 231 in 364217920, and 364217920's end node is node 47 of 74
   in 77348377. The build truncates 364217920 at node 175
   (83.9281E/21.3586N) and follows 77348377 in full from there.
   Chaining both ways end-to-end would have double-counted the
   ~15 km overlap and drawn a spur; the splice keeps exactly one
   trace of that reach.
4. **Island loop excluded.** Way 322725084 (role=main_stream,
   59 pts) is a braided side channel around an island in the
   main stem just downstream of Cuttack: both its endpoints are
   nodes of way 322725083 (nodes 8 and 45 of 46). Measured in
   LAEA it is 16.02 km against 13.24 km for the corresponding
   segment of 322725083 — the longer, parallel trace of the same
   reach. Excluded; the chain follows 322725083.
5. Simplification: 4,337 raw points → 1,020 points (simplify
   tolerance 0.0005 deg, as in the Periyar/Narmada/Subarnarekha
   builds). Simplification shortens the drawn line slightly
   (903.7 km raw → 898.1 km at 0.0005 deg); the recorded
   centreline length (903.7 km) is the full-resolution LAEA
   length, not the simplified length. Sinuosity vs the
   source-to-mouth straight line (514.9 km geodesic) is 1.75 —
   plausible for a river that runs 100 km north, then east
   through the Satkosia Gorge, then south-east to the delta.

## Mapped stretch — whole river, no clipping

The relation covers the whole river, so the full chained line IS the
mapped stretch:

- **FROM** — (81.7798E, 20.3063N), in the Sihawa hills, Dhamtari
  district, Chhattisgarh (the source). Wikipedia gives the source
  as Nagri-Sihawa, 20.11°N / 81.91°E — the OSM headwaters end
  sits ~22 km north-west of that published point, at the end of
  the mapped headwaters stream (the farthest headwaters are, per
  Wikipedia itself, "impossible to pinpoint" precisely; the OSM
  line starts where the mapped stream ends). The course confirms
  it is the right stream: it runs north for ~100 km, exactly as
  Wikipedia describes the upper course, before turning east.
- **TO** — (86.7101E, 20.2945N), in the Bay of Bengal near
  Paradeep / False Point, Jagatsinghpur district, Odisha (the
  mouth). Wikipedia gives the mouth as 20.29528°N / 86.71083°E —
  the OSM line ends ~0.1 km from that point, an exact match.

## Length discrepancy — recorded honestly

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Whole river (mapped) | **903.7 km** | **~857 km** | +46.7 km (+5.4%) |

- Published figures disagree with each other. The brief's ~857 km
  is the older standard figure; the Central Water Commission
  count is **851 km** (357 km in Chhattisgarh + 494 km in Odisha);
  Wikipedia's infobox currently says **900 km** (citing
  Britannica), as read 28 Nov 2026. Against Wikipedia's 900 km
  the OSM line is +3.7 km (+0.4%) — essentially exact. Against
  the CWC's 851 km it is +52.7 km (+6.2%).
- The gap vs 857 km (+5.4%) is in line with the other rivers'
  OSM-vs-published gaps (Periyar +6.9%, Narmada +5.4%) and is
  NOT a chaining error: the chain is a single sequence of 25
  ways (exact matching plus two sub-kilometre connectors and one
  documented splice), the simplified line still measures 898.1 km
  (so the gap is not node-density artefact), and the line ends
  within 0.1 km of Wikipedia's published mouth and follows the
  published course shape (northward upper course, eastward middle
  course, Satkosia Gorge, Cuttack split). The published numbers
  are smoothed/generalised course lengths whose measurement
  convention (which channel through the braided delta, where
  exactly the estuary ends, how the reservoir reach is traced)
  is not stated.
- The 903.7 km figure is used as the centreline length, with
  this discrepancy flagged, not smoothed away.

## Delta-arm choice — main channel picked, arms excluded

At Cuttack the Mahanadi splits: the main stem continues east past
Cuttack to the sea near Paradeep, while the Kathajodi (and its
offshoots Kuakhai, Devi, Daya) runs south. The drawn line follows
the **northern/eastern arm through Cuttack to Paradeep** — the
main stem. Excluded member ways (6 of 31):

| Way | Name | Role | Points | What it is |
|---|---|---|---|---|
| 322725084 | Mahanadi | main_stream | 59 | Island loop around a mid-channel island just downstream of Cuttack (see chaining fact 4) |
| 77349101 | (unnamed) | side_stream | 173 | Southern delta arm — the Kathajodi, splitting off at Cuttack (86.0476E/20.4461N) and running south-east to 86.4434E/20.3093N |
| 77349440 | (unnamed) | (none) | 119 | Parallel southern delta arm (86.1688E/20.4514N → 86.4771E/20.4115N), same Kathajodi system |
| 77348680 | Mahanadi | side_stream | 374 | Long southern delta arm (86.2444E/20.3587N → 86.6139E/20.3394N) running east south of the main stem to rejoin at the mouth reach |
| 77348432 | Mahanadi | side_stream | 37 | Short connector between the southern arms (86.4968E/20.4062N → 86.5749E/20.4049N) |
| 326221630 | (unnamed) | side_stream | 36 | Short connector off the Kathajodi (86.4434E/20.3093N → 86.4876E/20.3304N) |

- The Gangua, Kathajodi and Daya are folded-in tributary groups
  in the drains/WQ layers, NOT part of this river line — they are
  plotted at their own coordinates, not on this line. (Per
  Wikipedia, the Kathajodi itself falls into the sea as the
  Jotdar, and the Daya is a separate distributary; none of them
  is the Mahanadi proper.)
- **Name anomaly, recorded:** way 326198319, on the direct
  eastward main-stem path between 77351391 and 322725083
  (86.0558E/20.4581N → 86.2682E/20.4651N), is tagged name "Luna"
  in OSM. Geometrically it is the main channel segment there
  (same latitude band as the main stem, ~20.46N, while the
  Kathajodi arms run at ~20.31–20.45N); it is kept in the chain
  on geometry. Wikipedia lists "Lun" among the Mahanadi's
  distributaries, so the tag may reflect a local name for that
  reach or a mis-tag — either way the geometry, not the name,
  decides, and the choice is recorded here.

## Corridor buffer

10 km buffer around the centreline in LAEA: **17,292 km²**. Used for
the corridor population in `population.json`.
