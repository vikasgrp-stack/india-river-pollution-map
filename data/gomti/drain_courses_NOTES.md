# Gomti drain courses — notes

## What this file is

`drain_courses.geojson` is an **empty FeatureCollection** (and
`drain_courses.csv` has headers only). No Gomti drain course can be drawn
honestly from the sources available on this VM. This is the same convention
as the Hindon drain courses (also 0 rows) and the Sabarmati drain courses:
the file exists so the app's loader finds it, with zero features.

## What was checked (2026-11-27)

1. **Overpass is unreachable from this VM.** overpass-api.de returns
   HTTP 406 via the egress proxy, and the kumi / private.coffee / nchc
   mirrors fail the same way — established while fetching the river
   relation itself (see river_NOTES.md; failed query saved as
   `raw/overpass_gomti_relation.json`). No basin-wide search for
   `waterway=drain` ways named `* Nala / * Drain` was therefore possible.
2. **Nominatim name search — 8 names, 1 hit.** The Gomti plan's drain
   names were each searched on Nominatim:
   - Kukrail drain / Kukrail Nala (Lucknow): 0 hits.
   - Sarkata drain (Lucknow): 0 hits.
   - Bharwara drain (Lucknow): 0 hits.
   - Behta drain (Hardoi): 0 hits.
   - Loni drain (Lucknow): 0 hits.
   - Haider Canal (Lucknow): 0 hits.
   - Kadu Nala (Jagdishpur): 1 hit — see candidate below.
3. **OSM main API — 1 way fetched.** Way 975185062 ("Kadu nala",
   `waterway=stream`, 571 nodes) was fetched via
   `api.openstreetmap.org/api/0.6/way/975185062/full`, saved as
   `raw/osm_kadu_nala_way.xml`.

## One candidate channel found — and why it was not drawn

### "Kadu nala", Jagdishpur (Amethi)

Way 975185062, `waterway=stream`, **named "Kadu nala"**, 571 nodes,
(81.5664, 26.4515) → (81.6622, 26.4655), in exactly the corridor where
the UPPCB plan puts the Jagdishpur industrial drain (BHEL, HAL Korwa
and Indogulf Fertilizer all discharge via "Industrial drain / Kadu
Nala").

Rejected, for three independent reasons:

- It is tagged **`stream`, not `drain`** — a natural watercourse, not a
  drain — so it does not belong in the drain-courses file.
- Its ends stop **~7 km and ~14 km short of the Gomti centreline**
  (nearest centreline point 6,954 m from the east end, 13,827 m from
  the west end), so no continuous course to the river can be drawn
  without inventing a connector.
- **No published BOD load or flow exists for the Kadu Nala** in the
  sources used: the UPPCB plan names it only as the receiving channel
  for the three Jagdishpur units. A course row without a flow or BOD
  load would be an unanchored line.

## What would add courses

- **Overpass access or a planet extract.** A basin-wide search for
  `waterway=drain` ways named after the plan's 68 drains (Kukrail,
  Sarkata, Bharwara, Haider Canal, Loni, Behta, Jamuria, Goan, Garra,
  Gandasanar, Pirai, Reth) would settle whether any named Gomti drain
  way exists in OSM; the check here covered only name search plus one
  fetched way.
- **A published flow/BOD for the Kadu Nala** plus a verified connection
  to the Gomti would let the Kadu chain be drawn — as a `stream`
  tributary course, not a drain course, unless a source calls it a drain.
- The tributaries (Sai, Sarayan, Reth, Kathina) are rivers, not drains,
  and belong in the river layer, not here.
