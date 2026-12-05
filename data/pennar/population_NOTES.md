# Pennar — population notes

## Corridor (10 km buffer, GHSL 2020): 3,664,626
Method (mirrors the Kosi build): 10 km buffer (Lambert Azimuthal
Equal-Area, centred 78.3153E/14.5323N) around the OSM Pennar centreline
(relation 3757421, 578.9 km; the line starts 39.7 km straight-line from
the published source point — the headwater reach is missing from OSM, see
river_NOTES.md — so the corridor is the corridor of the mapped line, not
of the full 597 km published course). GHSL GHS-POP R2023A, epoch 2020,
30 arc-second grid, via /vsis3/ from the JRC AWS mirror; cells whose
CENTRE falls inside the buffer are summed. 13,026 cells in the buffer.
Buffer area 10,784 km2.

## Cross-check (WorldPop 2020, 100 m, UN-adjusted): 3,623,175 — COMPUTED
Complete local copy in data/godavari/work/worldpop_ind_2020.tif
(1,650,056,866 bytes, verified size). 1,302,154 cells in the buffer.
WorldPop is 41,451 (-1.1%) below GHSL — close agreement; no pending
status, no remote read needed.

## Towns (filled at assembly from people.csv)
9 towns, Census 2011 town-proper sum 1,871,317. The town sum is NOT the
corridor population: the corridor counts everyone within 10 km of the
river, including hundreds of villages and the rural population; the town
sum counts only the 9 rowed towns (and 3 of them — Anantapur, Pulivendula,
Dharmavaram — lie OUTSIDE the corridor, so part of the town sum is not
in the corridor total at all, while most of the corridor total is rural).

## Reproducibility
work/river/build_population_pennar.py (geo venv). GHSL read is remote
(/vsis3/); re-running needs network access to the JRC mirror.
