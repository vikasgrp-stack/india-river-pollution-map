# Hindon drain courses — notes

## What this file is

`drain_courses.geojson` is an **empty FeatureCollection** (and
`drain_courses.csv` has headers only). No Hindon drain course can be
drawn honestly from the sources available on this VM. This is the same
convention as the Sabarmati drain courses (also 0 rows): the file exists
so the app's loader finds it, with zero features.

## What was checked (2026-11-27)

1. **Nominatim name search — 19 names, 0 hits.** The CPCB drain names
   (Jawli/Jawali, Hindon Vihar, Karedha, Sahibabad, Dasna, Arthala,
   Kaila, Chhijarsi, Rahul Vihar, Sardhana, Dhandera, Titawi, Kinauni,
   Mansoorpur, Raj Nagar Extension) and the tributaries (Dhamola,
   Krishni, Kali-West) were each searched on Nominatim: no result for
   any of them. No named Hindon drain is indexed as an OSM way.
   (Results cached in `work/nominatim_drains.json`; the build script
   re-runs this check and refuses to write empty files if a name newly
   resolves to a waterway.)
2. **Overpass is unreachable from this VM.** overpass-api.de returns
   HTTP 406 via the egress proxy, and the kumi / private.coffee mirrors
   time out or refuse connections — established by an earlier worker
   (yamuna/work/repull/repull_NOTES.md) and re-confirmed here. No
   basin-wide named-way search was therefore possible.
3. **OSM main API tiles — 7 tiles, no named drain way.** The check was
   done tile-by-tile through `api.openstreetmap.org/api/0.6/map`
   (which works), across the corridors of the biggest drains (tiles in
   `work/osm_tile_*.xml`):
   - Hindon Vihar, Ghaziabad (77.40–77.44 E, 28.66–28.70 N): only the
     Hindon itself and three short unnamed canal fragments near
     (77.41, 28.668) that stop ~0.5 km short of the river.
   - Jawli / Tronica–Bhenara Khurd (77.30–77.42 E, 28.71–28.77 N):
     see candidate (a) below.
   - Sardhana, Meerut (77.59–77.63 E, 29.13–29.17 N): two long unnamed
     irrigation canals only.
   - Karedha / south Ghaziabad (77.40–77.44 E, 28.60–28.64 N): see
     candidate (b) below.
   - Sahibabad (77.35–77.375 E, 28.65–28.675 N): short unnamed
     culverted ditches/canals only, no continuous course.

## Two candidate channels found — and why neither was drawn

### (a) Jawli drain corridor chain (~10.5 km, unnamed)

Two OSM ways share the node (77.3377, 28.7567) and form one continuous
channel in exactly the Jawli corridor (Tronica City → Bhenara Khurd →
Hindon):

- way 662206584, `waterway=drain`, 11 nodes, (77.3879, 28.7402) →
  (77.3377, 28.7567);
- way 81056414, `waterway=canal`, 85 nodes, (77.3377, 28.7567) →
  (77.2866, 28.7096);
- plus a 15-node canal tributary (way 910577368) joining at the same
  node from (77.3452, 28.7747).

Rejected, for four independent reasons: the western segment is tagged
`canal` (irrigation), not `drain`, so the channel may not be the Jawli
drain at all; its west end is **8.4 km** from Tronica City, far beyond
any defensible gap; its east end stops **1.67 km** short of the Hindon
through Bhenara Khurd village (unmapped/culverted); and CPCB could not
measure the Jawli drain's flow ("flow could not be measured because
depth measurement not possible/less flow"), so **no BOD load exists
for a course row** — the parallel drains dataset
(`data/hindon/drains.csv`, 2026-11-27) records the Jawli drain with no
flow and no BOD load, only BOD 33–55 mg/l and COD 107–221 mg/l.

### (b) "Bhuriya Nala", south Ghaziabad (named OSM way)

Way 296633331, `waterway=drain`, **named "Bhuriya Nala"**, 105 nodes,
(77.4768, 28.6249) → (77.4378, 28.6233), node-joined there to unnamed
drain way 296633330 (42 nodes, → (77.4219, 28.6066)) and way 678674805
(6 nodes, from (77.4450, 28.6351)). This is the only named drain way
found in the basin tiles. Rejected: **"Bhuriya Nala" appears in none of
the CPCB/NGT/UPPCB texts and is not one of CPCB's 55 inventoried
Hindon drains** (nor in `data/hindon/drains.csv`), so it has no
published BOD or flow, and its identity against the CPCB drains in
that area (Karedha? Sahibabad? Dasna?) cannot be resolved from any
source used — guessing would invent a mapping. Its west end also stops
**1.55 km** short of the Hindon.

## What would add courses

- **Satellite verification of the Jawli chain.** If aerial imagery
  confirms the channel is the Jawli drain (not an irrigation canal)
  and traces its two ends, the chain above can be drawn as one
  `approximate` course — but it still needs a flow measurement before a
  BOD load can be attached; until then the row would carry blank
  `bod_load_tpd`/`flow_mld`, which the drains dataset already reflects.
- **A published identity for Bhuriya Nala** (UPPCB/CPCB drain list or
  a gazetteer tying it to a CPCB drain name), plus its flow/BOD.
- **Overpass access or a planet extract.** A basin-wide search for
  `waterway=drain` ways named `* Nala/* Drain` would settle whether
  any other named Hindon drain way exists; the tile-by-tile check here
  covered only the biggest drains' corridors.
- The tributaries (Dhamola, Kali-West, Krishni) are rivers, not drains,
  and belong in the river layer, not here.
