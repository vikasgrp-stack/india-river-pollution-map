# Drain courses — Mahanadi

No Mahanadi drain course can be drawn honestly from the sources available: no published drain-course geometry was found for any drain in the basin.

- The Odisha MPR Annexure-2 (Mar–Apr 2020) gives drain names, flows, BOD and faecal coliform, but no course geometry.
- Later MPRs report only monthly BOD/FC at monitoring points, with no geometry.
- No OSM way was found for any named drain (Gangua, Kathajodi, Daya tributary drains, Sambalpur nallahs) that could be verified as the drain's course rather than a nearby waterway.

`drain_courses.csv` therefore has 0 rows and `drain_courses.geojson` is an empty FeatureCollection, matching the Subarnarekha precedent. If a published drain-course geometry appears in a future source, add rows here with `course_status`, `course_length_km`, `source`, `as_of` and `method` filled per row.
