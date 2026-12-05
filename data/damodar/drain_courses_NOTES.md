# Damodar drain courses — notes

## What this file is

0 rows. `drain_courses.csv` (Hindon header) and `drain_courses.geojson`
(empty FeatureCollection) are present but contain no courses, by design:
no drain course is drawn without a published geometry or a verifiable
OSM way, and neither exists for any Damodar-basin drain in the sources
checked.

## Overpass lookups attempted (27 Nov 2026)

Five lookups, queries saved in `work/overpass_drains_*.ql`, responses in
`work/overpass_drains_*.json`:

1. All names at once (`Joriya|Singar|Tamla|Nunia|Garga|Katri|Vasudev`,
   bbox 23.3–24.1, 85.0–87.4) — POST failed HTTP 406 (wrong request
   shape); the same query by GET failed HTTP 502 (server at capacity).
2. `Joriya` in the Dhanbad bbox (23.6–23.9, 86.2–86.6) —
   overpass-api.de HTTP 200, **0 elements**.
3. `Singar|Tamla|Nunia|Garga` in the Chas–Asansol bbox (23.5–23.8,
   86.0–87.1) — overpass-api.de HTTP 200, **2 elements, both the Garga
   river** (ways 117858834, 115 nodes; 117858844, 154 nodes). No
   Singar Joriya, Tamla or Nunia way.
4. `Joria|Katri|Vasudev|Matkuria|Baliapur` in the Dhanbad bbox —
   HTTP 502, then HTTP 200 on retry, **1 element: the Katri river**
   (way 277424132, 379 nodes). No Joria/Joriya, Vasudev, Matkuria or
   Baliapur way.
5. overpass.kumi.systems (alternate endpoint) — read timed out once.

Overpass itself is flaky from this machine (HTTP 502 on 2 of 5
attempts, one timeout), but three queries did return HTTP 200, so the
"no way" result for the drains is a real negative, not just a failed
lookup.

## Why the two river matches are NOT courses

The Garga and the Katri are tributary rivers, not drains. Drawing
either as a drain course would mislabel a river as a drain, and river
lines belong to the river dataset (the sibling river worker), not to
drain courses. The Garga carries the 16 Chas drains; the Katri carries
Dhanbad's sewage as a polluted river that JUIDCO treats as a drain to
intercept — but on OSM it is mapped as a river, and the drains file
already rows it as a drain point.

## Drains known by name (text only — no geometry)

No published course geometry exists for any of these, and OSM carries
no named way for them in the bboxes searched:

- **Joriya Nalla / Joriya Nala (Dhanbad)** — 42.102 + 10.521 MLD,
  the biggest Dhanbad drains (DC Dhanbad report, Aug 2025). Flows past
  Ekda/Loyabad; exact channel not mapped on OSM under either spelling.
- **Singar Joriya Nallah (Chas)** — 12 MLD (NEERI, 2020), merges into
  the Garga at Parsabera, ward 4. No OSM way.
- **Tamla Nala (Asansol)** — industrial wastewater channel into the
  Damodar near Mujher Mana Village. No OSM way.
- **Nunia Nallah (Asansol)** — tributary turned open drain. No OSM way.
- **Matkuria System, Vasudev River, Baliapur Govindpur Nala
  (Dhanbad)** — no OSM way for any of them.
- **Bodhi, Ghityatand, Joriya (Phusro)** — no OSM way.
- **The 25 Ramgarh nallahs** — coded names (A17-0, A23-3, …) with no
  published geometry; no OSM lookup attempted for coded names.
- **The 11 Damodar + 7 Barakar outfall channels (Asansol/Durgapur,
  WB ADDA MPR June 2020)** — counted but not named in the source, so
  no lookup is even possible.

## What would change this

A future worker with a stable Overpass connection could re-run the
saved queries; if OSM later gains named ways for Joriya Nallah,
Singar Joriya, Tamla Nala or Nunia Nallah, their courses can be drawn
from those ways. A DPR or JUIDCO I&D drawing showing the Dhanbad
drain alignments would be a better source than OSM, if one is ever
published.
