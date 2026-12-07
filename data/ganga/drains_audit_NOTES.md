# Ganga drains — location audit (s.advitya, 2026-11-28)

Status: claimed and triaged; batch 1 (the 52 main-stem drains
>2 km from the Ganga) checked against OpenStreetMap waterways;
river line corrected at Fatua, 4 Fatua courses shipped
(41 → 45 courses), Chetawala and Lal Darwaja marked.
No drain coordinates have been moved yet.

## What the data is

- 609 drains in `drains.csv` + `drains.geojson` (in lockstep), all from
  one source: CPCB Pre-Monsoon 2023. No `coord_accuracy` field on any
  drain. `coords_corrected` is False for 608, True for 1 (Hapur city
  drain, Kali East tributary).
- `river` field: Ganga 410, tributaries 199 (Kali East 29, Alaknanda
  22, Yamuna 21, Ramganga 19, Varuna 19, Sone 14, Mansahaita 12,
  Pandu 9, Jargo 9, others). `group`: main stem 437, tributary 172.
- Data status: measured 374, unmeasured 171, estimated 64.
  BOD load is known for 371 drains (total 1,050.6 tpd).

## Triage (computed 2026-11-28, distance to the Ganga main-stem line
## in `ganga_river.geojson`; the river is 300–700 m wide, so a pin
## <500 m from the centreline is in the bank zone)

- <100 m: 13 | <500 m: 236 | <1 km: 92 | <2 km: 43 | <5 km: 49 |
  <10 km: 38 | >10 km: 133.
- Main-stem drains (`river` = Ganga, 410): <500 m 249, 500 m–1 km 84,
  1–2 km 25, 2–5 km 28, >5 km 24.
- Tributary drains (199): 147 are >5 km from the main stem, as
  expected — they discharge to a tributary, not the Ganga. They
  cannot be audited against the main-stem line; they need the
  tributary river lines, which are not in the repo.
- No drain pin exactly matches its town's coordinate in
  `people.geojson` (0 of 609), so the pins are not copies of the
  town file — they are geocoded place-name points, and the audit
  must check each one against its own receiving watercourse.

## CORRECTION to the first triage (2026-11-28, same day)

Distance to the Ganga line misleads. Most of the 52 "inland"
main-stem drains are NOT town centroids: checked against OSM
waterways, 38 of the 52 are within 500 m of a mapped channel and
21 are within 100 m — the CPCB pin sits on the drain's own
channel (or on its receiving tributary), and the channel runs
some distance before it meets the Ganga. The pin is a CPCB
measurement point on the channel, not the outfall into the
Ganga. So the fix for those 38 is to map the course from the
pin to the river (as the existing 20 courses in
`drain_courses.geojson` already do for the top-20 drains), not
to move the pin. Only 14 of the 52 are genuine misses (below).

## Method that works (2026-11-28)

- Overpass API is unreachable from this environment (all three
  public endpoints time out). The OSM API map call works:
  `https://api.openstreetmap.org/api/0.6/map?bbox=...` — use
  small bboxes (dense cities such as Prayagraj hit the 50,000
  node limit; use ±0.008° boxes there).
- For each drain: nearest OSM waterway (`drain`/`stream`/
  `river`/`canal`) to the pin. <100 m = on the channel;
  100–500 m = near the channel, check on satellite; >500 m or
  no waterway in a ±1.5 km box = genuine miss.
- Esri World Imagery tiles cross-check the channel where OSM
  is thin. Never move a pin to a guessed point: move it only
  where the channel/outfall is visible, otherwise mark it
  `town-centroid` and leave the pin.
- Record per drain, in GeoJSON + CSV in lockstep:
  `coord_accuracy` (satellite-verified / town-centroid),
  `coord_source` (Esri World Imagery + OpenStreetMap, verified
  <date> by s.advitya), `coord_confidence` (HIGH / MEDIUM).
  HIGH only where the outfall/channel is clearly visible.

## Batch 1 — the 52 main-stem drains >2 km from the Ganga

Checked 2026-11-28 against OSM waterways (nearest channel):
<100 m: 21 | 100–500 m: 17 | >500 m: 10 | no waterway in box: 4.

On the channel (<100 m): Loni River/Drain, Unnao (13 m, river);
Green belt canal, Haldia (5 m, canal); Bans Ghat Drain, Patna
(10 m, stream); Pandey Wala Drain, Haridwar (8 m, stream);
Kassavan Drain, Haridwar (4 m, river); Rajapur Drain, Patna
(1 m, drain); Drain at Haldia (6 m, canal); Khanua Nala,
Chapra (73 m, Ghaghara river); Champa Nala-1, Bhagalpur
(74 m, Champa Nala); Jagjeetpur STP Drain, Haridwar (87 m);
NTPC Drain, Dalmau (25 m, canal); Hathiya Nala near Tilak
Manjhi, Bhagalpur (3 m, stream); Raghopur Dugar Nala,
Baktiyarpur (68 m); Koyal Ghat Drain, Bhagalpur (97 m, Champa
Nala); Kuppa Ghat, Bhagalpur (90 m, Champa Nala); Saklichand
Drain, Bhagalpur (57 m, Champa Nala); Phuldera Drain, Hapur
(20 m, canal); Bagad Drain, Bijnor (4 m, Bagad River);
Awas Vikas Nala, Haridwar (1 m, drain); Adampur Nala,
Bhagalpur (61 m, Champa Nala); Lal Mandir Nala, Haridwar
(61 m, Ganga Canal).

100–500 m (near a channel, needs a satellite look before
calling it): Tapaswi Ghat Nala, Mokama (199 m); Kamaleshwari
Asthan Drain, Mokama (298 m); Champa Nala-2, Bhagalpur
(112 m); Khirni Ghat, Bhagalpur (163 m); Lakkar Ghat STP
Drain, Rishikesh (238 m); Chaudhary Ghat, Mokama (334 m);
Sahebganj Miyabari Nala, Bhagalpur (384 m); Sarkikal Drain,
Bhagalpur (162 m); Hathiya Nala near intake well, Bhagalpur
(130 m); Kalighat, Fatua (257 m, Punpun); Kataiya Ghat,
Fatua (381 m, Punpun); Devanti Ghat, Fatua (315 m, Punpun);
Matra Sadan Drain, Haridwar (322 m); Ponghat Drain,
Prayagraj (167 m, canal); Gopalpul Nallah, Sahebganj
(497 m); DN Singh Drain, Bhagalpur (724 m — over 500 m,
see misses).

Genuine misses — >500 m from any mapped channel, or no
waterway in a ±1.5 km box (14): Rooma Drain, Kanpur
(1,176 m, nearest canal); Shankarpur Road Nala, Dighwara
(1,134 m); Sadar Bazar Nala, Prayagraj (1,020 m, canal);
Near milan telecome nala, Swargashram (1,552 m, stream);
Dargah shareef Drain, Chunar (1,303 m, nearest Paisuni
river); Mumfordganj Drain, Prayagraj (856 m, canal); Kodra
Drain, Prayagraj (771 m); Chetawala Drain, Hastinapur (no
waterway in box); Lal Darwaja Drain, Munger (none);
Hathikhana Drain, Farrukhabad (none); ITC Drain, Munger
(none); Makshudpur drain (East) and (West), Fatua (508 m
and 534 m from an OSM way named Ganga — see discrepancy
below); DN Singh Drain, Bhagalpur (724 m, Champa Nala).

Also checked earlier by satellite tile: Gola Ghat Drain,
Varanasi (0.26 km) is on the riverfront at the ghats
(plausibly right, outfall not visible — MEDIUM at best);
Pagal Baba Masjid Drain, Varanasi sits ON the Varuna
channel; Sadar Bazar Drain, Varanasi (5.03 km from the
Ganga line) is 29 m from the Varuna river way — again, a
tributary drain, not a town centroid.

## Open discrepancies

- Fatua: the two Makshudpur drains are ~10.8 km from the
  repo's Ganga line but only ~0.5 km from an OSM way named
  Ganga. Either the repo's `ganga_river.geojson` line is off
  by ~10 km there, or the OSM way is a side channel with the
  wrong name. Do not move anything until this is resolved
  on satellite imagery.
- Several Fatua drains sit near the Punpun river, not the
  Ganga, although their `river` field says Ganga. The
  `river` field may mean "Ganga basin" for these, or it may
  be wrong — check against the CPCB inventory.
- Dargah shareef Drain, Chunar is 81.34 km from the Ganga
  line; its nearest waterway is the Paisuni, 1.3 km away.
  Likely a tributary drain with a wrong `river` field, or a
  wrong pin — needs a closer look.

## Batch 1 — course mapping (2026-11-28)

21 new courses added to `drain_courses.geojson` (20 → 41 lines).
Each course was traced by Dijkstra shortest path on the OSM
waterway graph, from the channel's upstream end through the CPCB
pin to the Ganga confluence; gaps up to 200 m bridged straight.
Every shipped course was verified: the pin lies within 500 m of
the line and the end lies 0–75 m from the repo Ganga line.
`app.js` Data-tab label updated 20 → 41 lines.

Shipped (21): Bans Ghat Drain and Rajapur Drain (Patna);
Pandey Wala Drain, Lal Mandir Nala, Awas Vikas Nala
(Haridwar); NTPC Drain (Dalmau); Lakkar Ghat STP Drain
(Rishikesh); Gopalpul Nallah (Sahebganj); Green belt canal
(Haldia, ends on the Hooghly); and 12 Bhagalpur drains on
the shared Champa Nala channel — Champa Nala-1/-2, Khirni
Ghat, Koyal Ghat Drain, Kuppa Ghat, Sarkikal Drain, Hathiya
Nala near Tilak Manjhi, Hathiya Nala near intake well,
Sahebganj Miyabari Nala, Saklichand Drain, STP Nala
Bhagalpur, Adampur Nala. The Champa courses overlap along
the shared lower reach (15.97 km from the nala's upstream
end to the confluence) — that is the real shared channel,
not a tracing error.

Did NOT map (17):
- Mokama 3 (Tapaswi Ghat Nala, Kamaleshwari Asthan Drain,
  Chaudhary Ghat): the OSM path to the Ganga is 97 km — the
  channel connection is missing in OSM, so the graph route
  goes the long way round. Not shipped.
- Khanua Nala (Chapra), Jagjeetpur STP Drain and Matra Sadan
  Drain (Haridwar), Raghopur Dugar Nala (Baktiyarpur),
  Phuldera Drain (Hapur): paths 41–60 km, same wandering
  problem. Not shipped.
- Loni River/Drain (Unnao), Kassavan Drain (Haridwar),
  Bagad Drain (Bijnor): no path in OSM at all — the channel
  does not connect to the Ganga in the data. The Loni river
  may join another river system, not the Ganga.
- Fatua 4 (Mastana Ghat, Kalighat, Kataiya Ghat, Devanti
  Ghat): the traced path ends at an OSM way named Ganga
  10.6 km from the repo Ganga line — the Fatua discrepancy,
  still unresolved. Not shipped.
- Ponghat Drain (Prayagraj): OSM API fetch failed (dense
  city, 50,000-node limit even on a small box).

Also: OSM names the Bihar stretch of the river "Ganges"
and the Haldia stretch "Hooghly" — the tracer now accepts
Ganga / Ganges / Hooghly as the target river.

## The 14 genuine misses — still open

Rooma Drain, Kanpur (1,176 m, 2.64 tpd — the highest-BOD
miss); Shankarpur Road Nala, Dighwara (1,134 m);
Sadar Bazar Nala, Prayagraj (1,020 m); Near milan telecome
nala, Swargashram (1,552 m); Dargah shareef Drain, Chunar
(1,303 m); Mumfordganj Drain, Prayagraj (856 m); Kodra
Drain, Prayagraj (771 m); DN Singh Drain, Bhagalpur
(724 m); Chetawala Drain, Hastinapur; Lal Darwaja Drain and
ITC Drain, Munger; Hathikhana Drain, Farrukhabad (no
waterway in a ±1.5 km box); Makshudpur East/West, Fatua
(Fatua discrepancy). Next: check each on satellite imagery
for a channel OSM lacks; if none is visible, mark
`town-centroid` in the drains data (GeoJSON + CSV in
lockstep) and leave the pin. Do not move a pin to a
guessed point.

## Batch 1 — the 14 misses, checked on satellite (2026-11-28)

Esri World Imagery, zoom 15, pin marked. Result: 4 of the 14
were not misses at all.

**On a river bank after all (4) — no data change, notes only:**
- Kodra Drain, Prayagraj — pin on the south bank of the
  Yamuna (the river field says Ganga; the Yamuna is the
  receiving river here, worth a look at the river field).
- Lal Darwaja Drain, Munger — pin on the south bank of the
  Ganga, ~200 m from the water.
- Makshudpur drain (East) and (West), Fatua — pins on the
  south bank of the Ganga, ~100 m from the water.

**Repo river line is wrong (big finding):** the nearest
repo-line point to Makshudpur East is 10.98 km away, to Lal
Darwaja 3.65 km away — but the real river is 100–200 m from
the pins. The repo `ganga_river.geojson` line does not
follow the river's bend at Fatua (it stays ~11 km too far
north) and is ~3.6 km off at Munger. This resolves the
Fatua discrepancy: OSM's "Ganga" way is the real river.
Consequences: the triage distances (all computed against
the repo line) are unreliable around Fatua and Munger, and
the 4 Fatua courses from batch 1 should be re-traced once
the line is corrected. The line needs a correction pass
before the 25 drains at 1–2 km are worked.

**Marked `coord_accuracy` in `drains.csv` + `drains.geojson`
(9 drains; new column, empty for the other 600; no
coordinates moved):**
- town-centroid (8): Rooma Drain, Kanpur (farmland, a
  meandering channel 1.2 km east — not at the pin);
  Shankarpur Road Nala, Dighwara (fields south of town);
  Sadar Bazar Nala and Mumfordganj Drain, Prayagraj (dense
  urban, no visible channel); DN Singh Drain, Bhagalpur
  (urban); ITC Drain, Munger (urban, Ganga 1.5 km north);
  Hathikhana Drain, Farrukhabad (town edge, river 1.5 km
  east); Near milan telecome nala, Swargashram (forest; a
  dry seasonal stream bed ~150 m west of the pin).
- unlocated (1): Dargah shareef Drain, Chunar — pin in
  forest, 81.34 km from the Ganga line, no town and no water
  in the tile. A bad coordinate; needs CPCB outfall data,
  satellite cannot place it.

**Not marked yet (1):** Chetawala Drain, Hastinapur — a
dark winding band (a possible unmapped channel) runs
east-west through the pin area and joins a straight canal
to the south-east. OSM has no waterway there. Needs a
closer look (zoom 16–17) before deciding.

**Pre-existing lockstep quirk (not from this audit):**
"Muni Khali Khal (Akhra Ferry Ghat)" has town '' (empty
string) in `drains.csv` and null in `drains.geojson`.
Flagged for the data-validation check.

## River line correction — Fatua fixed, Munger checked, Chetawala closed (2026-11-29)

Approved by John 2026-11-28. The repo `ganga_river.geojson`
line was wrong at Fatua and the Fatua discrepancy is now
resolved — but the Munger half of the story changed on
re-check (see below).

**Fatua — line replaced.** Repo main-line vertices 1125–1146
(22 vertices, 43.3 km, lon 85.245–85.596) cut straight across
a southward bend; the line sat ~11 km north of the real
river. Replaced with OSM way 729102325 ("Ganga", 141 points,
45.3 km). West anchor matches the repo vertex exactly (0 m);
east anchor is 298 m from repo vertex 1146 — the draft keeps
the repo vertex, so the splice closes with a 298 m segment.
Verification: 95 of 104 centreline points in the overlap
range lie inside the OSM water polygon (way 44447507); the 9
outside are where polygon coverage ends. Recomputed drain
distances: Kalighat Samaspur 10,672 → 459 m; Mastana Ghat
11,344 → 736 m; Devanti Ghat 11,505 → 796 m; Kataiya Ghat
11,621 → 816 m; Makshudpur West 10,858 → 537 m; Makshudpur
East 10,825 → 511 m. Makshudpur pins are 23–41 m from the
water-polygon edge (the bank) — 511–537 m from the
centreline is expected for a ~1 km-wide river. Punpun
confluence (85.31757, 25.51702) is 0 m from the new line
(it was 10,673 m from the old line). Patna drains
unchanged. New line: 1,335 → 1,454 main-line points.

Why this OSM way and not the other one: OSM carries two
centrelines through the Fatua bend. Way 197526030
("Ganges") tracks the OLD repo line within 126 m and has
0 of 98 points inside the water polygon — it follows the
old, now-dry course. Way 729102325 has 96 of 141 points
inside the polygon. The splice follows the water. Any
future re-check of this stretch should keep both ways in
view.

**Munger — no splice needed (premise checked and
reversed).** Fresh OSM extracts (lon 86.35–86.62, Nov
2026-11-29) show the repo line at Munger IS the OSM
centreline: repo vertices 1300–1369 deviate at most 0.6 m
from OSM ways 197526030 + 155336052 (66 of 70 under
0.5 m). The line was never wrong here — the river is
braided, ~4 km wide with sandbanks, and the pin sits on a
side channel. Lal Darwaja Drain (86.49061, 25.39535) is
3,473 m from the centreline but only 268 m from the
southern-channel water polygon (way 911479842, 2.53 km²,
shares 4 nodes with the main 60.18 km² polygon) — its
southern edge at lon 86.494 is ~180 m north of the pin.
Satellite confirms a dark water band immediately north of
the pin. Marked `coord_accuracy` "on south bank of
southern channel" in `drains.csv` + `drains.geojson`
(pin NOT moved). ITC Drain, Munger stays town-centroid
(4,100 m from the centreline, 1,568 m from the southern
channel) — a different drain, do not conflate.

Lesson for the audit: distance-to-centreline misleads at
braided stretches (Munger, and anywhere the river splits
around sandbanks). Where a water polygon exists, distance
to the polygon edge is the honest check.

**Chetawala — closed.** Closer satellite look (Esri,
enlarged crop): a continuous dark vegetated channel runs
SW–NE straight through the pin, a second branch joins from
the west, continuing SE to a pale flooded area; no open
water in the band. OSM Hastinapur file (±1.5 km, 226
nodes) has 0 waterway ways — the channel is unmapped in
OSM, not absent on the ground. Verdict: NOT a
town-centroid miss. Marked `coord_accuracy` "on unmapped
channel" in `drains.csv` + `drains.geojson` (pin NOT
moved). A course trace needs the channel mapped or a CPCB
outfall coordinate. Distance to the Ganga line 3,842 m;
channel runs SE toward the river.

**4 Fatua courses shipped (41 → 45 lines).** The held-back
Fatua courses (Mastana Ghat, Kalighat Samaspur, Kataiya
Ghat, Devanti Ghat) were re-validated against the
corrected line, NOT re-traced — their ends already sat on
the true river. Verified: pins 197–383 m from the course
line (limit 500 m), ends 0 m from the corrected Ganga
line (limit 75 m). All four share the 5.2 km Punpun
channel (same geometry, like the Bhagalpur Champa Nala
courses). `app.js` Data-tab label updated 41 → 45 lines.
The corridor buffer (10 km, built off the old line) and
any distance-based triage figures around Fatua should be
re-checked after this fix — the buffer itself is unchanged
here.

**`coord_accuracy` markings now total 11** (9 from PR #16
+ Chetawala + Lal Darwaja). No coordinates moved.

## Batch 2 — the 25 main-stem drains 1–2 km from the Ganga (2026-11-29)

Same method as batch 1 (OSM API map call, nearest
waterway, Dijkstra trace on the waterway graph). River
reference is the corrected line (Fatua splice); none of
the 25 sits in the Fatua/Munger error zones, so the
correction does not change their verdicts. No pin moved.

**17 of the 25 sit on or near a mapped channel** (≤500 m):
7 within 100 m, 10 at 100–500 m — the same pattern as
batch 1. **16 courses verified and shipped** (45 → 61
lines; every shipped course passes pin ≤500 m from the
course line and end 0–75 m from the corrected Ganga
line, re-checked independently). Shipped courses cover
6.46 of the batch's 8.79 tpd BOD.

Shipped (16): City Jail Drain, Unnao (3.18 tpd, 3.83 km);
Kurzi Drain, Patna (1.68, 2.69 km); Kowa Drain, Kahalgaon
(0.99, 2.16 km); Kathal Drain, Balia (2.79 km); Padwa
Drain Muraibagh + Bada Math aur Chhota math ke beech ka
naala, Dalmau (same CPCB pin, same 4.45 km course —
two features, one geometry); Danapur Cantt Drain
(3.84 km); 4 Bhagalpur drains on the shared Champa Nala
channel (Barari Ghat, Neel Kothi, Pipalli Dham drain-1
and nalla-2 — geometry identical to the batch-1 shipped
Champa course, 15.97 km); 3 Rajmahal drains on a shared
10.80 km channel (Kasimbazar, Mahajan Toli, Nilkothi);
Jharna Nallah, Sahebganj (9.85 km, Samda Nadi); Devpura
Nala, Haridwar (15.93 km, Ganga Canal — same head and
confluence as the batch-1 Lal Mandir course).
`app.js` Data-tab label updated 45 → 61 lines.

**9 failed — no course shipped.** Only one carries real
load: Allenganj Nala / Buxi Bund Nala, Prayagraj (1.60
tpd). Its pin is 22 m from a canal, but the canal is a
disconnected 350 m stub with no OSM path to the Ganga;
satellite (Esri z15/z16) shows a dark N–S channel just
east of the pin heading south, away from the Ganga —
likely Yamuna-side drainage, so the `river` field
(Ganga) is questionable, as with Kodra in batch 1. Needs
CPCB outfall data; NOT marked town-centroid yet (the pin
is on a real channel stub; the question is where that
channel goes). The other 8: Nehru Drain, Prayagraj
(545 m — just over the 500 m line, needs a satellite
look); Srinagar Drain (New) + Ravidas Nagar, Shuklaganj;
Bagher Khal, Kanchrapara; Jhikhurkhali, Haldia; Mavaiya
Drain, Prayagraj; Garh Drain, Garhmukhteshwar; Bargadia
Ghat Drain, Farrukhabad — no channel at the pins
(nearest waterway 949–1,714 m, mostly the Ganga itself).
None of the 8 was marked `coord_accuracy` — that step
needs the satellite look first, as in batch 1 (PR #16).

Caveat: 17 of the 25 have BOD 0.13 or 0 tpd; BOD 0 in
the CPCB file means unmeasured/zero, not clean. Do not
read the course count as a pollution ranking.

Data-quality flag (not fixed here): Padwa Drain and Bada
Math share identical CPCB coordinates (81.02847,
26.07065) — worth flagging upstream.

## What is still open

- Allenganj Nala (Prayagraj): CPCB outfall coordinate
  (or a wider satellite trace of the N–S channel south
  to the Yamuna confluence) before any course or
  `coord_accuracy` marking.
- Satellite look for Nehru Drain, then the 7 other
  no-channel drains from batch 2.
- Then the 199 tributary drains (needs tributary lines).
- The same audit is still unclaimed for water-quality
  stations (115 Ganga) and industries (25 Ganga), and for
  the other four rivers' drains.

## Nehru Drain + Allenganj Nala, Prayagraj — satellite look (2026-11-29)

Esri World Imagery z13–z17, pin marked; OSM waterways checked; no pin
moved. Full note + tiles in the audit working area
(`NEHRU_ALLENGANJ_NOTE.md`).

**Nehru Drain, Prayagraj (25.46991, 81.79313; BOD 0.05 tpd) — CLOSED.**
The pin sits exactly on a dark vegetated channel running SW–NE through
the town's northern edge. Its western ~849 m is mapped in OSM as
unnamed river way 825988597; the eastern part through the pin is
unmapped. Traced NE ~3.4 km to about (81.815, 25.493); the final
stretch to the Ganga's southern bank near Phaphamau is a pale dry scar
in these (dry-season) tiles — no visible confluence, so no outfall
coordinate and no course shipped. The Ganga main channel is 1,903 m
NW of the pin (repo line and OSM way agree). CPCB Pre-Monsoon 2022
row 64 gives the same coordinate to ~1 m (25.469912, 81.793133), so
CPCB's point is stable 2022 → 2023. Marked `coord_accuracy`
"on unmapped channel" (same value as Chetawala). Markings total 11 → 12.
Still open: course trace needs the last ~2 km to the Ganga mapped
(monsoon imagery or field check east of lon 81.815).

**Allenganj Nala / Buxi Bund Nala, Prayagraj (25.48433, 81.87996;
BOD 1.60 tpd) — STILL OPEN, not town-centroid.** The pin is on a real
channel system: the mapped 350 m E–W canal stub (OSM way 922814728,
pin 22 m away) meets an open-water N–S channel ~30–50 m east of the
pin. Traced south ~1.9 km: pin → stub meets N–S channel (81.8805,
25.4844) → open water south → pool (81.883, 25.473; a second unmapped
channel joins from the west) → visible channel ends in floodplain
fields (81.885, 25.4687), ~100 m short of the Ganga's west bank, no
visible confluence. No channel continues south (checked to the
Ganga–Yamuna Sangam, 25.428): it does NOT reach the Yamuna — the
batch-2 "Yamuna-side drainage" suggestion is refuted. The N–S channel
is unmapped in OSM (the nearby mapped river way 947948879 is the
Salori channel, ~500 m west — do not conflate). No `coord_accuracy`
marking applied: the receiving-water question is open, and no existing
value fits ("on unmapped channel" would be wrong — the stub the pin
sits on IS mapped — and would close the item prematurely).
`river` field (Ganga) unchanged but still questionable: CPCB 2022,
the repo 2023 file and the UP 2025 NGT filing all say Ganga, yet no
Ganga confluence is visible. New discrepancy: CPCB Pre-Monsoon 2022
row 81 lists this drain at 25.458907, 81.879148 — 2,828 m south of
the repo pin, on the bund of the Salori STPs (29 MLD STP-UP-073,
189 m west; 14 MLD Salori (Bakshi Bandh) STP-UP-074, 202 m west;
"Bakshi Bandh" = Buxi Bund), marked FCM (unapproachable site). Needs
CPCB outfall data — RTI wording in the full note (asks for the
sampling-point vs outfall coordinates, the 2022-vs-2023 difference,
the tapping STP, and the Annexure IV row). Do not trace a course or
change the river field until CPCB answers.

## Corridor buffer re-check after the Fatua line fix (2026-11-29)

**By s.advitya. The 10 km corridor buffer
(`data/ganga/ganga_corridor_buffer.geojson`) was rebuilt from the corrected river
line — the old buffer was built off the old line and was materially wrong. Width
unchanged at 10 km (that is John's open question). Rebuilt file ships in this PR as
`data/ganga/ganga_corridor_buffer.geojson`.**

Method (documented in `data/ganga/population.json`): 10 km buffer, Lambert
Azimuthal Equal-Area centred 83E/26N, shapely, resolution 16, round caps/joins,
around the union of the main + Hooghly features in `ganga_river.geojson`.
Calibration: rebuilding from the OLD line with this method reproduces the old
buffer's boundary to a median of 0–8 m in single-channel reaches (Varanasi,
Kanpur, Patna), so the method matches the original.

Findings: the old buffer was never built from the repo river file — it came from
OSM relation ways as-is (all braid channels, Padma included, Bhagirathi upstream
of Devprayag missing). Total change 6,827 km² (14.7% of the buffer): upstream
Bhagirathi +3,208 km² added, Padma in Bangladesh −1,288 km² removed, Fatua
window 231 km² removed (old northern edge 6–9 km too far north), braided reaches
narrowed by 2,091 km² to exactly 10 km from the displayed centreline. Area
46,308 → 46,392 km².

Membership: 6 drains OUT → IN, all Uttarkashi (Bhagirathi upstream — Tambakhani,
Post Office, Nagar palika nala, Valmiki Vasti, Tiloth Nalla, Kailash Ashram);
5 towns IN → OUT — Soron, Shamsabad, Achalganj, Patra (all 66–403 m past 10 km,
braid widening only) and Mahnar Bazar (48,293 people; 2,321 m from the OLD line,
11,533 m from the corrected line — the line fix itself). All 7 Fatua drains stay
in the corridor; their distances to the line fall from 10.6–11.6 km to 457–909 m.
Munger confirmed unaffected: 0 membership changes, old/new boundary median 0 m
apart in the window.

Effect: in `app.js` the corridor is display-only (shaded polygon, "10 km
corridor" layer) — no counts or lists depend on membership. But the corridor
population totals (GHSL 81.2M / WorldPop 74.2M, in the buffer properties,
`population.json`, and the "74–81M" KPI text in `app.js`) were summed over the
OLD buffer and are stale until re-summed over the new one; the rebuilt file keeps
the old values pending that decision. Open: whether a future braid-inclusive
buffer (from OSM ways) is wanted instead of the single-centreline buffer.

## Tributary drains audit, batch A (s.advitya, 2026-11-29)

Top 12 tributary drains by BOD (178.17 tpd of the 227.29 tpd uncoursed).
199 drains have river != Ganga; 11 already had courses, leaving 188.
Each drain checked against its OWN river (river field), never the Ganga line.
OSM API map call only; Dijkstra tracer, gaps up to 200 m bridged; every traced
course attributed segment-by-segment to its OSM way and checked against Esri
satellite imagery. No pins moved, no coordinates invented.

### Shipped (5 courses, 94.19 tpd; total courses 61 -> 66)

- Halwakhanda Drain, Kanpur, Pandu, 51.16 tpd, 0.55 km, approximate. Raw OSM
  trace was the Pandu itself (rejected). Esri z17 imagery shows a dark
  vegetated nala N-S from the town edge past the pin to the Pandu; not in OSM.
  Approximate waypoints read off imagery; pin 6 m from line, end 8 m from
  the Pandu way.
- Sasurkhaderi River/Drain, Prayagraj, Yamuna, 20.58 tpd, 1.32 km, mapped.
  Pin lies on the Sasur Khaderi River, 0.33 km above its Yamuna confluence;
  course follows OSM way 790910437 to its mouth on the Yamuna bank. Raw
  trace's final 307 m straight segment across open Yamuna water to the OSM
  centreline removed: the Yamuna is ~600 m wide here, its OSM way the
  centreline ~293 m from the bank, so the course ends at the water's edge.
- Nawabpura Drain-1, Moradabad, Ramganga, 16.43 tpd, 0.27 km, mapped. 0.10 km
  on unnamed drain way 561041913 + 0.17 km gap bridged in the city centre
  (same fragments as Nawabpura Drain-2). Pin 6 m, end on the Ramganga.
- Bindal Rao, Dehradun, Bindal, 3.16 tpd, 1.21 km, mapped. Pin on the Bindal
  Nala itself (OSM name 'Bindal Nala'); course follows it upstream through
  the pin, ending at the pin. Nala continues ~0.6 km south to the Rispana.
- Abu Nalla-1, Meerut, Kali East, 2.86 tpd, 1.58 km, mapped. Downstream reach
  only: pin south along canal way 44508431 to the Kali Nadi confluence. The
  13 km straight canal reach north of the pin is excluded (identity as the
  Abu Nala unconfirmed; cf. Kadrabad straight-canal rejection).

### Failed / review, no course (7 drains, 83.98 tpd)

- Drainat Gate No.9, Prayagraj, Yamuna, 20.58: pin on the Yamuna's north bank
  (the outfall); no drain channel in OSM within 600 m. Even a +/-0.015 deg
  OSM box exceeds the 50,000-node limit in Prayagraj centre.
- Chandausi Road left drain, Moradabad, Gangan, 16.43: traced line was the
  Gangan itself (rejected). Pin in the built-up area 204 m from the Gangan,
  no channel in OSM or imagery. Marked coord_accuracy town-centroid.
- Sadar Bazar Drain, Varanasi, Varuna, 14.78: traced 4.53 km line was the
  Varuna itself (rejected). Pin on the Varuna's south bank; no other waterway
  within 600 m. Not a miss.
- Pagal Baba Masjid Drain, Varanasi, Varuna, 14.78: traced 0.32 km line
  follows the Varuna's bank channel, not the drain (rejected). The drain from
  the town is the N-S stream way 486585813, whose mouth is 165 m west of the
  pin. Open: ship that N-S stream as the course or leave unshipped.
- Chhoiya drain, Hapur, Kali East, 9.73: pin on a short unnamed river
  segment; Kali East 4.73 km away, no mapped or visible connection.
- Durga/ Daniyal/ Lohtha Drain, Varanasi, Varuna, 3.94: pin 45 m from the
  E-W stream way 1362612227; the stream never reaches the Varuna (stays
  150-500 m south of it).
- Shailee drain, Kasganj, Kali East, 3.75: drain chain ends ~1.5 km short of
  the Kali Nadi, no mapped or visible connection.

### Lessons

- Pin-on-river trap: when the pin sits on the receiving river itself, the
  tracer's upstream walk follows the RIVER, not the drain (caught 3x in this
  batch by attributing every course segment to its OSM way). Always attribute
  before shipping.
- Wide rivers: the OSM way is the centreline; a course honestly ending at the
  bank of a ~600 m wide river reads ~300 m from the OSM way. Judge the end
  against the bank, and record the centreline distance.
- Straight canals are suspect as drains (Kadrabad precedent): ship only the
  verified reach (Abu Nalla-1: pin to confluence).

### Still open

176 uncoursed tributary drains remain (49.12 tpd). Next batch, ranks 13-24 by
BOD: Laksar Drain (Haridwar, Banganga), Aadil / Nishal Ghat / Behind Shanidev
Mandir / Devipura Drains (Bulandshahr, Kali East), Rispana (Dehradun),
Drain @Ara (Gangi) (Arah), Chamrautha Drain (Varanasi, Varuna), Chaubari Drain
(Bareilly, Ramganga), Central Jail Drain (Varanasi, Varuna), BasanBigha Drain
(Biharsharif, Panchane), Lalbagh Drain (Moradabad, Ramganga). After the
top-24, the remaining 164 are all <=1.39 tpd; untouched groups are Alaknanda
(22), Sone (14), Mansahaita (12), Jargo (9), BudiGhandhak (6), Bhagirathi (5),
Kiul (5).

### Coordinator decisions (2026-11-29)

- Sasurkhaderi: bank endpoint ACCEPTED. The course ends at the Yamuna's
  water edge; the ~293 m is the distance to the OSM centreline of a ~600 m
  wide river, not a missed confluence. The 0–75 m end rule is judged against
  the bank for wide rivers, with the centreline distance recorded.
- Pagal Baba Masjid Drain: LEFT UNSHIPPED. The N-S stream (way 486585813)
  mouth is 165 m west of the pin, but the course would not run through the
  pin and the drain's own channel from the town is not identified. Shipping
  a neighbouring stream's course would misrepresent the drain. Open for a
  future look (monsoon imagery / field check).

### Sone drains update (2026-12-06)

The 16 Ganga-file Sone / Sone-canal drains (river counts above: Sone 14 +
Sone canal 2) were re-valued from CPCB Pre-Monsoon 2023 to the Bihar MPR
August 2026 (NGT OA 673/2018), Annexure-10, "Details of Drains (Flowing
and Standing under ULBs in Bihar)" — branch
`vikas.singh.76/ganga-sone-drains-update`. The Aug 2026 annexure matches
the Jul 2025 table exactly for all 15 rows it shares with it. **16 Sone
rows: 25.68 MLD / 0.75 TPD → 59.45 MLD / 5.44 TPD.** Two further Arwal
drains on the Indrapuri barrage right canal were updated in place at the
same time (Baidrabad English 0.81 MLD / BOD 75; Dr. Hirala Galli 0.79 /
BOD 115) — all 18 updated rows 61.05 MLD / 5.59 TPD. Decisions: Burhwa
Mahadev updated to MPR row 239 (0.57 / BOD 62 — the Aug 2026 annexure
does have a counterpart, unlike Jul 2025); stale CPCB 2023 COD blanked
on all 18 rows (the MPR publishes no COD); `flow_raw` = `flow_mld`
(MPR publishes 2 dp); the Aug 2026 PDF is registered in
`data/source_documents.json` (`br-mpr-aug-2026`). Coordinates unchanged;
loads = flow × BOD / 1000, half-up to 2 dp. Caveat: MPR flows are
systematically larger and could reflect a different survey basis —
superseded by a newer published inventory, not proven wrong. Full
conflict table and the Chopan verdict (both Mallahi Tola rows kept —
UP JJM table re-checked Dec 2026, unchanged) are in
`data/son/drains_NOTES.md` and `data/son/COVERAGE_AND_GAPS.md` §2–§4.
