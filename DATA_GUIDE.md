# Data guide — how to pull and correct data in this repo

This is the working reference for anyone (human or Muse account) adding or
correcting data in the India River Pollution Map. The repo's data is manual
research from government publications — there are no live sensors and no
API. Accuracy matters more than completeness: a blank is better than a
guess, and a plant left at its town centroid is better than an invented
coordinate.

## Golden rules

**Do**
- Use government publications as sources: CPCB, NMCG, state pollution
  control boards, Census 2011, NEERI reports, monthly progress reports
  (NGT OA 673/2018), state board annexures. Keep the source next to every
  number (`coord_source`, `as_of`).
- Keep measured, estimated and unmeasured loads separate. Unmeasured
  counts as 0, not a guess.
- Verify a location on satellite before moving a plant (see below).
- Keep GeoJSON and CSV in lockstep — every change touches both files.
- Run `scripts/validate_data.py` on every data batch (see below).
- Record negative results. "No footprint found" is a finding, not a
  failure — Mancherial and Ramagundam both came back negative on
  satellite, and that is recorded, not retried blindly.
- Write PR descriptions with data references (see below).
- Sign backlog entries with your account id (e.g. `vikas.singh.76`).

**Don't**
- Never invent a coordinate, a capacity, a flow or a status. If it is not
  published and not visible on satellite, leave the row as it is and flag
  it.
- Never move a plant to a labelled place or a locality name alone. A plant
  named after a locality is not proof it sits there.
- Never fill a missing generation figure with an estimate. The blank is
  the story (see the treatment-gap rules).
- Never merge or push on your own say-so. Branches and PRs stay open
  until the user explicitly says merge / push.
- Don't duplicate work assigned elsewhere: the Vercel Analytics dashboard
  setup is handled separately, and styling is handled separately — this
  account works on data.

## Finding an STP's correct location

1. **Start from the official source.** Maharashtra is the best case: the
   MPCB Monthly Progress Report (NGT OA 673/2018) Annexure-II "STP
   details" table publishes lat/long for every STP, and the coordinates
   are identical across editions (checked Aug 2023, Mar 2026, Aug 2026).
   Quote the edition and serial number. Andhra Pradesh and Telangana
   MPRs publish **no** coordinates — there, a labelled place or a
   documented locality is the starting point, and satellite is the
   proof.
2. **Verify on satellite (Google Maps, 17z–18z).** Only a satellite-visible
   footprint or a labelled STP place counts. Learn the morphology:
   ASP = rectangular aeration basins + circular clarifiers; WSP =
   ponds/lagoons; UASB = reactors + sludge drying beds + polishing
   pond; MBBR = compact tank compound. If the record says one
   technology and the satellite shows another (e.g. Nanded Bondar:
   records say ASP, satellite shows ponds), flag the mismatch — do not
   change the technology field on satellite evidence alone.
3. **Record confidence honestly.** HIGH = official coordinate + footprint
   + (where present) labelled place all agree. MEDIUM = official point
   but the specific block is not identified, or a footprint with no
   label. LOW = a lead only. Say what would change the confidence.
   Imagery carries no capture date, so satellite alone cannot date a
   construction — a plant reported under construction may look finished
   or unfinished depending on the imagery vintage.
4. **Shared campus: one coordinate.** Plants on one site share one
   coordinate (Nabadwip, Rajahmundry Hukumpet, Hinganghat precedents).
5. **One row = one site.** A row covering several sites (e.g.
   Rajahmundry's decentralised 4.25 MLD row: four sites) cannot be moved
   to a single point. Splitting it is a data decision for the user.
6. **Watch for phantom pins and lookalikes.** A labelled place can be
   wrong: the Katheru "Sewage Treatment Plant" place is a vacant
   tree-covered plot — no plant there. Do not confuse water treatment
   plants, faecal sludge treatment plants (FSTP), airport STPs or
   industrial ETPs with the municipal STP. Check the label against the
   footprint, not the other way round.

## The town-centroid trap

Before trusting a town centroid, check it against `data/<river>/people.csv`.
Several "town centroids" were Nominatim admin-boundary points in faraway
villages, not the town at all:

- Nanded: old centroid ~20 km east, at Hajapur Tanda, Mudkhed.
- Chandrapur: old centroid ~27 km north-east, at Peth, Zari.
- Siddipet: old centroid ~11.69 km south-east of the city.

When the centroid is wrong, re-centroid the unplaced plants to the repo's
true town coordinate from `people.csv`, still flagged `town-centroid`,
and note the old point in `coord_source`. The same wrong point is often
shared by other layers (drains, water-quality stations) — those are
separate batches, not part of an STP batch. Some centroids are genuine
town points (Rajahmundry, Hinganghat) — check, don't assume.

## File formats and lockstep rules

- `data/<river>/stps.csv` and `data/<river>/stps.geojson` are the same data
  in two forms. Change both, every time, and check they agree.
- `stps.geojson` round-trips with `json.dumps(obj, ensure_ascii=False,
  indent=1)`, no trailing newline. CSVs round-trip with the Python `csv`
  module defaults.
- Verified plants carry `coord_source` + `coord_confidence` in both files,
  inserted after `as_of` in the GeoJSON properties. Leave
  `geocode_display_name` unchanged.
- `coord_accuracy` values: `town-centroid` (unverified, at the town
  point), `satellite-verified` (footprint confirmed), `null` geometry
  where there is genuinely no location.

## The validator

`scripts/validate_data.py` (stdlib only, takes an optional repo-root
argument) checks: CSV/GeoJSON parse, GeoJSON↔CSV parity per layer with
composite ids, coordinates in range with geometry matching lat/lon
properties (0.001° tolerance), duplicate ids, numeric sanity, town
references, and that every file `app.js` loads exists. It exits 1 on any
error. Run it on every data batch.

- One error on main is the known pre-existing Meerut error (a town in
  `people.geojson` but missing from `people.csv`) — fixed by PR #32, not
  by your batch.
- Warnings are informational, not failures: plants running above installed
  capacity (real CPCB data), stations with no code, shared town-centre
  coordinates by design, town-name variants between layers, empty
  drain-course layers, known null geometries.

## Treatment-gap data rules

`data/treatment_gap.json` is built by `scripts/build_treatment_gap.py`
from `data/treatment_gap_sources.csv` — rerun the script after any
plant-file update, and never hand-edit the JSON.

- `installed_mld` excludes "proposed" plants.
- `treated_measured` is false where no plant reports a flow, or where
  every reporting plant's flow exactly equals its capacity (a placeholder,
  not a measurement). No gap is computed from those.
- Generation figures come only from published sources. Only 39 of 228
  towns have one — the other 189 stay blank. Conflicting published
  figures are kept as alternates, never averaged away.
- Traps seen in the wild: a dumpsite **area** in acres is not sewage
  generation (Mancherial "21.07" was a dumpsite area, not MLD); MPR
  solid-waste tables look like sewage tables — check the table title;
  MPR utilisation columns can carry copy errors — cross-check the
  summary table.

## Branches, PRs and the shared backlog

- One batch = one branch + one PR. Branch names look like
  `vikas.singh.76/<town>-stp-locations`.
- `MUSE_BACKLOG.md` at the repo root is the shared handoff between the
  Muse accounts. Put a log entry in for every batch, at a **distinct
  inter-entry boundary** in the Log section — before an entry that no
  other open PR is using as its insertion point, separated from every
  merged entry's insertion point by at least one full entry (13+ lines),
  so git's hunks never overlap. Never insert at a shared anchor (the
  old mid-file anchor made every PR insert at the same spot, so each PR
  conflicted as soon as the previous one merged). Never append at the
  tail either (the tail is a race with concurrent merges). Before
  pushing, verify with `git diff origin/main..branch` that
  `MUSE_BACKLOG.md` has **0 deletions**, and test-merge the branch
  into a local copy of current main — if it conflicts, reposition the
  entry to another boundary and re-test.
- If main moves between branching and pushing, the push commit can end up
  parented on the new main while the file contents are stale — the PR
  diff then shows the other account's merged changes as deletions.
  Always re-fetch main and rebase / re-apply before pushing when main
  has moved.
- Pushes need the user's approval on a card, and approvals time out. Do
  not retry a timed-out push until the user asks again.
- `/tmp` is wiped on service restarts. Keep apply scripts, research notes
  and evidence in the persistent workspace (`~/workspace/
  india-river-pollution-map/`), and rebuild the clone when needed — the
  work is safe as long as the scripts and evidence survive.
- The GitHub integration cannot write `.github/workflows/` files (push
  rejected 403). Paste workflow contents into the PR description for
  someone with push access to add.

## What a good PR description contains

- What moved or changed, with coordinates and capacities.
- The source: document name, edition/date, table and serial number, URL
  where possible.
- The satellite evidence: what the footprint looks like, the zoom, the
  confidence, and what is still uncertain.
- What was **not** done and why (plants not found, rows left at the
  centroid, proposed plants untouched).
- Flags and discrepancies, flagged not changed (status disputes, year
  mismatches, technology mismatches, utilisation conflicts).
- The validator result (errors / warnings, and which are pre-existing).

## Research notes and evidence

- Keep a per-town research note in `research_notes/` and the running
  evidence record in the workspace `STP-location-corrections.md`.
- A batch is not done when the satellite check is done — it is done when
  the evidence, the branch, the validator run and the backlog entry are
  all in place.
