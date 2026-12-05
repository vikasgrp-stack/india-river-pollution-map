# Krishna drain courses — notes

## What this file is

0 rows. `drain_courses.csv` (Chambal header) and `drain_courses.geojson`
(empty FeatureCollection) are present but contain no courses, by design:
no drain course is drawn without a published geometry or a verifiable
OSM way, and neither exists for any Krishna-basin drain in the sources
checked.

## Drains known by name (text only — no geometry)

The Maharashtra Pollution Control Board's 2019 action plan for the
Krishna (Tables 8 & 9) names 32 drains falling into the river between
Wai and Sangli/Miraj, with discharge, length, width and depth for each —
but no map, coordinates or course geometry:

- **Sheri Nalla, Sangli** (27 MLD, 2.60 km) — outfall near Vasantdada
  Patil Samadhi; plugged, effluent pumped downstream of the K.T. weir.
- **Sidharth Nagar Nalla, Sangli** (5 MLD, 0.30 km) and **Haripur
  Nalla, Sangli** (20 MLD, 0.74 km) — both downstream of Sangliwadi
  Bandhara.
- **Miraj Nalla, Miraj** (20 MLD, 10.00 km) — near Miraj Ghat.
- **Mhaishal, Dhavali, Dhamani, Padmale-Mouje Disgraj, Brahmnal,
  Sukhawadi, Sarali (Chopadewadi), Bhilawadi, Anugdewadi, Dudhondi,
  Takari, Dudhari, Rethareharnax, Yedemachindra (Bicud), Narshingpur,
  Kasegaon, Bahe, Farnewadi, Borgaon, Hal (Walwa), Nagthane, Mardwadi,
  Tung, Kasabe Digraj nallas** (0.2–3.8 MLD each) — village nallas of
  Miraj, Palus and Walwa talukas, Sangli district.
- **Wai Municipal Council Nalla** (length ~1.5 km), **Ranmala Nalla**
  (4.23 km, to the Venna river at Satara), **Malkapur Municipal Council
  Nalla** (~1.0 km) and **Podacha Odha, Karad** (1.4 km) — BOD ranges
  only, no discharge.

The Karnataka State Pollution Control Board (MPR July 2020) names 3
more drains on the Asangi-Krishna stretch, with no dimensions at all:
**Rabakavi-Banahatti Nala, Terdal Nala, Jamakhandi Nala**.

At Vijayawada, the **Budameru Diversion Channel** (monitored at
Keesarapalli, CPCB NWMP station 3051) carries Budameru water into the
Krishna upstream of Prakasam Barrage; and the **Guntathippa drain**
(CPCB NWMP station 3052, Ramavarappadu) discharges into the Ryves
canal — excluded from the drains file because the canal is a
distributary whose return to the Krishna is unverified (see
drains_NOTES.md).

The drain inventory itself (flows, BOD loads, tapped status) belongs to
the drains worker, not this file; the courses file only draws a drain
where its course geometry is known.

## Why no course could be drawn

1. **No published geometry.** None of the sources above publishes a
   map, coordinates or course line for any drain. The MPCB plan gives
   lengths (e.g. Miraj Nalla 10.00 km, Kasegaon Nalla 10.00 km, Bahe
   Nalla 12.00 km) but no start/end points, so a line cannot be
   reconstructed from the length alone.
2. **No verifiable OSM way.** The village nallas of Sangli district are
   not mapped as named ways in OpenStreetMap at a level that could be
   matched to the MPCB names with confidence; the Ryves canal way could
   not be retrieved either (Overpass returned 406; Nominatim has no
   Ryves Canal way), so even the one canal-adjacent course could not
   be verified.
3. **Only one published point exists.** Sheri Nalla has a published GPS
   (16°50'54.01"N 74°39'12.87"E) — a point, not a course — and it is
   recorded in `drains.csv`/`drains.geojson`, not here.

## What would unblock a course

- A Sangli–Miraj–Kupwad Municipal Corporation drainage map, or the
  Maharashtra Jeevan Pradhikaran KRAP scheme drawings (collection
  system for Sheri/Haripur nallas), would give the two biggest drains
  (Sheri 27 MLD, Haripur 20 MLD, Miraj 20 MLD) a drawable course.
- OSM tracing of the larger nallas (Miraj 10 km, Bahe 12 km, Kasegaon
  10 km, Padmale-Mouje 8 km, Dudhondi 7.3 km) from satellite imagery,
  matched against the MPCB's village locations, is the practical route
  for the rest — but it needs a worker to verify each way against the
  published outfall village before drawing it.
