# Musi drain courses — notes

## What this file is

`drain_courses.geojson` is an **empty FeatureCollection** (and
`drain_courses.csv` has headers only). No Musi drain course can be drawn
honestly from the sources available on this VM. This is the same convention
as the Hindon and Sabarmati drain courses (also 0 rows): the file exists so
the app's loader finds it, with zero features.

## What was checked (2026-11-27)

1. **Nominatim name search — 8 names, 0 hits.** Kukatpally nala, Balkapur
   nala, Banjara nala, Picket nala, Saroornagar nala, Hussain Sagar surplus
   channel, Kokapet drain and Golconda nala were each searched on
   Nominatim: no result for any of them as a named feature. No Musi nala
   is indexed as a named waterway. (Results cached in
   `work/nominatim_nalas.json`.)
2. **Overpass is unreachable from this VM.** overpass-api.de returns HTTP
   406 via the egress proxy — established by an earlier worker
   (yamuna/work/repull/repull_NOTES.md) and re-confirmed here for the
   Hyderabad bbox (17.30–17.50 N, 78.35–78.55 E). No basin-wide named-way
   search was therefore possible.
3. **No published course geometry exists for these drains.** The TSPCB
   report that names the 7 GHMC drains gives names only — no map, no
   coordinates, no lengths. The HMDA/JICA Hussain Sagar documents give
   inflow tables, not courses. Drawing a course from a locality centroid
   to the river would be invention, not data.

## What would unblock this

- A working Overpass query for `waterway=*` ways named `*nala*` /
  `*nalla*` in the Hyderabad bbox, or the GHMC storm-water drain GIS
  (16 storm-water zones), or the MRDCL drone survey / DEM of the Musi
  corridor (Osman Sagar / Himayat Sagar to Gowrelli, ORR East), any of
  which could supply honest course geometry. Until one of those is in
  hand, this file stays empty.
