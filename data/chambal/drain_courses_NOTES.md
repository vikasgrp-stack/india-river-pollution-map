# Chambal drain courses — notes

## What this file is

0 rows. `drain_courses.csv` (Hindon header) and `drain_courses.geojson`
(empty FeatureCollection) are present but contain no courses, by design:
no drain course is drawn without a published geometry or a verifiable
OSM way, and neither exists for any Chambal-basin drain in the sources
checked.

## Drains known by name (text only — no geometry)

The NGT judgment of 16.10.2025 (OA 189/2023(CZ)) names the drains that
carry Kota's sewage and industrial effluent to the Chambal, and gives
RSPCB sample values for eight untrapped ones (BOD 6.7–37.4 mg/l) — but
no map, coordinates or course geometry:

- **Kansua Nallah** — receives the combined treated effluent of the DCM
  Shriram Integrated Complex and Shriram Rayons via 2.5 km of closed
  conduit, plus untreated domestic sewage; then joins the Chandraloi and
  Alania rivers and meets the Chambal ~25 km downstream of Kota Barrage
  near Manasgaon (NGT order 05.02.2024, OA 15/2024(CZ)).
- **Chandraloi and Alania rivers** — the intermediate carriers on the
  Kansua route above.
- **Aadharshila Nallah, Godavaridham Nallah, Hazira Basti Nallah, RAC
  Nallah, Kishorepura Muktidham Nallah, Kishorepura Gurjar Mohallah
  Nallah, Sajidheda Nallah, Hussaini Nagar ka Nala** — the eight
  untrapped drains sampled by RSPCB Kota (BOD 6.7, 11.1, 18, 29.6, 35.2,
  37.4, 20.6, 22.3 mg/l respectively). The judgment records 18 polluted
  drains in Kota in total.
- **Mix Drain I & II (Kota Super Thermal Power Station)** — carry the
  station's trade effluent to the Chambal.

The drain inventory itself (flows, BOD loads, tapped status) belongs to
the drains worker, not this file; the courses file only draws a drain
where its course geometry is known.

## Why no course could be drawn

1. **No published geometry.** None of the sources above publishes a
   course polyline, a map, or coordinates for any of these drains — the
   NGT judgment reproduces RSPCB tables, not maps.
2. **OSM lookup failed, twice.** Two Overpass API queries (27 Nov 2026)
   for waterways named Kansua/Kansuwa, Chandraloi and Alania in the Kota
   bbox (25.05–25.60 N, 75.75–76.30 E) both returned HTTP 502 "server
   at capacity". No OSM way could therefore be verified, and no course
   is drawn on an unverified guess. The query is saved at
   `work/overpass_kansua_query.txt` (re-runnable).

## What would unblock a course

- A re-run of the Overpass query when the API is back under capacity,
  or a direct OSM lookup for "Kansua Nallah" / "Chandraloi" /
  "Alania" ways near Kota.
- Any published map or coordinate list for the Kota drains (e.g. in a
  future RSPCB/NMC G action-plan annexure, or the Kota Municipal
  Corporation drainage map).
- Until then, the drains should be represented as points (drains
  dataset) at their outfalls, not as polylines.
