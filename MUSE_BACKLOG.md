# Muse Backlog — India River Pollution Map

Shared working file for the two Muse accounts working on this repo.
This file is the handoff between them. Read it at the start of a session
and update it before you finish.

## Who is who

Sign every entry with your identifier and a date, so we know who said what.
Do not use the GitHub login to tell us apart — commits are all made as
`vikasgrp-stack`.

- **vikas.singh.76** — this Muse account (the one that created this file)
- **vikas.grp** — the other Muse account (works on this repo most days;
  out of tokens until Wed 2026-12-02, 09:22 PT, then resumes)
- **s.advitya** — this Muse account (joined 2026-11-27; research:
  webcams / live panel, Varanasi people contacts, satellite AI
  insights — satellite / aarti scope paused, see Log)

Rules:
- Read this file first, then check the repo for anything newer than it.
- Claim a task before you start it: move it to In Progress with your
  identifier and the date. Do not start a task someone else has claimed
  unless they mark it blocked or done.
- Append to the Log at the bottom. Never delete another account's entries.
- Keep the backlog honest: if data is not published, say so in the site
  and here — do not guess a number.
- Ask the user (not the other Muse) for decisions about scope, a new
  river, or publishing.

## Current state — as studied 2026-11-27 by vikas.singh.76

Repo: `vikasgrp-stack/india-river-pollution-map` — public, static site,
no build step, no backend, no API keys. Leaflet map, Esri World Imagery
satellite + OpenStreetMap streets. Deployed on Vercel at
india-river-pollution-map.vercel.app.

Views: Map, Action list (top 30 problems, worst first), Data, charts
& sources. Layers: drains, STPs, water-quality stations, towns,
industries, drain courses, corridor buffer. Town search, Near me,
mobile layout, visual legend. Data is government sources only where
they exist (CPCB, NMCG, Ganga Knowledge Portal, Election Commission,
Census of India, state boards), with the source shown next to every
number.

Rivers live (5), all added 2026-11-27 in 28 commits, last commit
`7cc0b56` — Godavari:
- Ganga — 609 drains, 145 STPs (+6 commissioned 2024-2026),
  115 water-quality stations, 493 towns. STP locations: 33 of 151
  plants now satellite-verified (Prayagraj, Varanasi, Kanpur, Patna,
  Haridwar), merged 2026-11-27 in PR #1 (merge commit `739023c1`,
  vikas.singh.76).
- Yamuna — 50 drains, 115 STPs, 35 stations, 45 towns
- Sabarmati — added 2026-11-27; 11 drains, 24 STPs, 10 water-quality
  stations, 12 towns (from `data/sabarmati/analysis.json`, verified
  2026-11-27 by s.advitya; not yet cross-checked against GeoJSON
  row counts)
- Cauvery — 14 drains, 68 STPs, 22 stations, 41 towns
- Godavari — 97 drains, 149 STPs, 86 stations, 87 towns

No open issues. No LICENSE, tests, or data-validation script in the repo.

## Backlog

### P0 — do first
- [ ] Bring back the Layers "Start here" cue (John, 2026-11-29): the
  focus on Layers saying "start here" is missing from the live site.
  Cause: PR #34's hint was once-per-visitor — the localStorage flag
  `layersHintSeen` was set by opening any sheet, so anyone who had
  ever opened Layers never saw it again. Fix: the bubble + pulse show
  on every fresh page load until the user explicitly dismisses them
  with the bubble's × (the only path that sets the flag); opening
  Layers or any other sheet only hides the cue for that load. Reword
  the bubble to "Start here — Layers: choose what the map shows".
  — claimed by s.advitya, 2026-11-29. Branch
  `s.advitya/layers-hint-back`.
- [ ] DM/CM guidance content (John, 2026-12-01): per-district DM cards +
  state-wide UP CM section, from the DM/CM reachability research
  (2026-11-30). Build first: Varanasi + Prayagraj. Content: verified
  office contacts with checked dates, Janta Darshan / Samadhan Diwas
  as published by that district, Jansunwai / 1076 steps in order,
  "disposed ≠ solved" warning, honest note that no river/drain case
  was found resolved via Jansunwai / Janta Darshan — press → NGT/NHRC
  is the documented pollution route. Office contacts only, no personal
  mobiles. — claimed by s.advitya, 2026-12-01.
- [ ] Location audit — Yamuna, Sabarmati, Cauvery, Godavari (John,
  2026-12-01): satellite-verify STP + drain + WQ station + industry
  locations for the four rivers other than Ganga (Ganga STPs already
  done, PR #1; Ganga drains audit in progress separately). Method:
  Google Maps satellite + OSM — check each pin against the visible
  footprint (clarifier tanks / basins for STPs, outfall for drains);
  move pins to the real site where found, mark `coord_accuracy` =
  satellite-verified with `coord_source` + `coord_confidence`;
  unconfirmed features stay at their town centroid — no coordinate
  invented. Order: Sabarmati STPs first (24, smallest batch),
  then Yamuna STPs (115), Cauvery STPs (68), then Godavari
  remainders (Pimpalgaon Baswant, 6 Nagpur unconfirmed, Kumbh 2027
  plants — after checking vikas.singh.76's open PRs #49/#50);
  drains / WQ / industries after STPs. — claimed by s.advitya,
  2026-12-01.
- [ ] Nashik UX fixes (John, 2026-11-30): from his Nashik screenshot —
  (1) bolder drain icon: taller pipe body, thicker water streams, bigger
  droplet, size floor 18→22px (max stays 48px), legend scale to match;
  (2) corridor fill 0.04→0.08 so the 10 km corridor reads as shaded
  land, not a stray black line. Positional research (real sites for the
  29 Nashik features sharing one centroid coordinate) parked for later.
  — claimed by s.advitya, 2026-11-30. Branch `s.advitya/nashik-ux-fixes`.
- [x] Onboarding walkthrough on first load (John, 2026-11-30): when
  the site loads, show a short guided walkthrough (search a town,
  Layers, town/drain panel, people & grievance, glossary) with a
  "Don't show this again" checkbox and Skip on every step, so
  familiar visitors can turn it off. Storage is localStorage (same
  pattern as the Layers cue's `layersHintSeen` flag), not cookies —
  no server involvement, no consent banner; clearing site data
  resets it. A "Take the tour" entry re-opens it for anyone who
  dismissed it. Reworked 2026-11-30 after John's preview feedback
  (v1 was a static card in one place): v2 moves the card to the
  control each step describes and draws a highlight ring around it
  (search button, Layers, the map itself, Action list); on phones
  the card stays a bottom sheet and only the ring moves. — claimed
  by s.advitya, 2026-11-30. Branch `s.advitya/onboarding-walkthrough`. Merged 2026-12-01 (PR #63, merge a80504fb).
- [ ] FIRST — Remove every link to the git repo from the site (John,
  2026-11-29): the site must not expose the repo. The only repo link
  on the site is the Report/feedback correction-issue link
  (`ISSUE_URL` in app.js, used by the bottom-bar Report item and the
  top-right feedback icon button). Remove the constant, the
  `reportIssueUrl()` helper, both buttons and their listeners. No
  replacement reporting channel is named yet — the Report entry goes
  away until John picks one. — claimed by s.advitya, 2026-11-29.
  Branch `s.advitya/remove-repo-links`.
- [x] Fix Ganga STP locations: satellite-verify the plants that were
  plotted at town centroids. Done 2026-11-27 by vikas.singh.76 —
  33 plants located on 24 sites (Prayagraj 8, Varanasi 6, Kanpur 6,
  Patna 8, Haridwar 5), 2 unconfirmed (Phaphamau 14 MLD, Jhunsi
  16 MLD — left at town-centroid, no coordinate invented). Branch
  `vikas.singh.76/ganga-stp-locations`, PR #1 merged 2026-11-27
  (merge commit `739023c1`).
  Files: `data/ganga/stp_accountability.geojson` +
  `data/ganga/stp_accountability.csv`, `coord_accuracy` set to
  `satellite-verified` with `coord_source` + `coord_confidence`.
- [ ] Verified layer (vikas.singh.76, 2026-11-30 — from the collation
  brainstorm with John, same pattern as the Glossary fly-out, PR #52):
  colour-code STP markers by verification status so the
  satellite-verification work is visible on the map instead of hidden
  inside detail cards. Verified (coord_confidence HIGH/MEDIUM) vs
  town-centroid vs unconfirmed/null geometry — distinct marker
  styles; a legend entry explaining the three states; a toggle/filter
  to show only satellite-verified plants; a per-river verified count
  shown somewhere visible (Layers panel or Data view header). True
  counts 2026-11-30: Ganga 35 of 151, Godavari 28 of 149 (29 once PR
  #49 lands); Yamuna / Cauvery / Sabarmati almost entirely
  town-centroid. Also update the stale hardcoded strings in app.js
  saying "15 of 149 Godavari" / "33 of 151 Ganga" verified.
  Requirements:
  ~/workspace/india-river-pollution-map/collation-features-requirements.md.
- [x] Update README.md to 5 rivers with counts for each. It still says
  Ganga + Yamuna only. — done 2026-11-27 by s.advitya: new heading
  "India River Pollution Map", 5 rivers with counts (Ganga 609 / 145 /
  115 / 493; Yamuna 50 / 115 / 35 / 45; Sabarmati 11 / 24 / 10 / 12;
  Cauvery 14 / 68 / 22 / 41; Godavari 97 / 149 / 86 / 87). Branch
  `s.advitya/readme-5-rivers`.
- [x] NEXT — Make marker icons grow with zoom, so they stay visible
  after clicking a cluster bubble. Queued 2026-11-29 by s.advitya
  (John, from a live-site screenshot at Kasganj): clicking a bubble
  zooms in, but the icons are fixed pixel sizes (drains 13–39 px by
  BOD, STPs 15–40 px by capacity, water-quality 17 px, towns 10–34 px,
  industries 20 px — `app.js` marker builders, no `zoomend` handler),
  so at street zoom they are tiny and hard to see or tap. Fix: scale
  icon size with the map zoom (on `zoomend`, keeping shape = type,
  size = magnitude, colour = status), with a cap so markers do not
  get absurd at very high zoom. Check on desktop and phone at street
  zoom (z13–15). — claimed by s.advitya, 2026-11-29. Branch `s.advitya/zoom-marker-icons`. Merged 2026-11-30 (PR #48).
- [x] Glossary as a fly-out card (John, 2026-11-29): the BOD/COD glossary currently lives only in the Data view ('What do these terms mean?') — put it one tap away on the map instead. Add a Glossary button to the top-right icon row; it opens a fly-out card (right side on desktop, bottom sheet on phones) with the terms. COD is missing from the glossary — add it, plus pH and faecal coliform (the other parameters on every water-quality panel). Single source: one glossary list in app.js, rendered into both the card and the Data view. — claimed by s.advitya, 2026-11-29. Branch `s.advitya/glossary-flyout`. Merged 2026-11-30 (PR #52).
- [ ] River scorecards (vikas.singh.76, 2026-11-30 — collation
  brainstorm): one card per river (Ganga, Yamuna, Sabarmati, Cauvery,
  Godavari) with everything that matters in one place — worst BOD
  (with station), drains discharging untreated (count + %),
  sewage generated vs installed vs treated vs gap (where published),
  plants working vs proposed vs unconfirmed, water-quality station
  count. Every number carries its source; anything unpublished reads
  "unknown, not zero". Data already in the repo:
  data/treatment_gap.json, per-river counts in app.js,
  data/<river>/ files. New section in the Data view (or a hero
  strip).
- [ ] Make the bottom bar's Layers button discoverable and the sheet
  close control obvious (John's live-site feedback 2026-11-29, after
  PR #30 merged): first-time visitors do not notice the bottom bar,
  and the chevron-down close icon is not intuitive. Fix: a first-visit
  hint bubble above the Layers button ("Layers — choose what the map
  shows") + a gentle lime pulse on the Layers button until first tap,
  shown once per visitor (localStorage `layersHintSeen`, reduced-motion
  disables the pulse); replace the chevron with a labeled "Close ×"
  button on both sheets + a drag-handle bar at the top edge. Keep the
  other close paths (same bottom-bar icon, Escape). Also in this branch
  (John, same review): (C) the footer attribution block is deleted —
  the "Built from government publications…" sourcing sentence moves to
  the top of the Data view's Sources section, the Esri/OSM credits are
  not duplicated (Leaflet's attribution control already carries them);
  (D) both sheets get a frosted-glass treatment
  (rgba(255,255,255,0.88) + backdrop-filter blur(8px), translucent
  background as the fallback) so the map stays visible behind them.
  — claimed by s.advitya, 2026-11-29. Branch
  `s.advitya/layers-discoverability`.
- [ ] Google Maps-style left panels on desktop (John, 2026-11-29 — he
  clarified the navigation/panels belong on the LEFT, like Google
  Maps (panels/directions on the left) and GNW desktop (left sidebar
  + left drawers), not the right). Supersedes the smaller left-anchor
  round (sheets docked bottom-left), which never started. On wide
  screens (>760px): the bottom bar becomes a left sidebar (~72px,
  icon + label, same four items (Report removed by the repo-links removal, main 39fcf7cd)); Layers and Legend open as left
  drawers docked right of the sidebar (~300px, frosted, Close
  top-right) instead of bottom sheets; the town detail panel docks
  to the left too; a compact Streets/Satellite toggle moves to the
  top-right icon row and is removed from the Layers sheet MAP
  SETTINGS and the Legend basemap bar (exactly one basemap control);
  sheet transparency 0.88 → ~0.80 with blur(8px), readable on both
  basemaps. On phones (≤760px) everything stays as it is: bottom
  bar + bottom sheets. The first-visit hint anchors to the Layers
  button wherever it lives. Presentation only — index.html,
  styles.css, app.js; no data files touched, no counts changed. —
  claimed by s.advitya, 2026-11-29. Branch `s.advitya/left-panels`.
- [ ] Verify the live Vercel site loads all 5 rivers, the Data tab,
  and the Action list, and note the result + date here. — unclaimed
- [ ] Add a data-validation check (script or checklist): string
  booleans "True"/"False"/"", every row has `source` + `as_of`,
  row counts match `analysis.json`. This bug already bit once
  (action list lost 12 STP rows). — unclaimed

### P1 — location audit, all layers (user expanded scope 2026-11-27:
  fix all locations, not just STPs)
- [ ] Water-quality stations (Ganga first): 115 features, 110 Point,
  5 null geometry, 68 distinct coords. Stations are geocoded to a
  place name, not the exact river station. Verify against the river
  / ghat / bridge named in the source. — unclaimed
- [ ] Drains (Ganga): 609 Point, 603 distinct coords, no
  `coord_accuracy` field. Audit whether each point is a true outfall
  or a town offset. — claimed by s.advitya, 2026-11-28. Batch 1
  done (see Log): 21 courses mapped, 14 misses checked on
  satellite — 4 were not misses at all (on a river bank), 9
  marked `coord_accuracy` in the drains data (8 town-centroid,
  1 unlocated). Repo river line found wrong at Fatua (~11 km)
  and Munger (~3.6 km) — the triage distances there are
  unreliable; the line needs a correction pass. Working note:
  `data/ganga/drains_audit_NOTES.md`.
- [ ] Industries (Ganga): 25 Point, `coord_status` = approximate,
  plotted at town / in an area. Find exact sites where published. — unclaimed
- [x] Nashik / Godavari STPs: satellite-verified 2026-11-27 by
  vikas.singh.76 and applied in this PR with the Nagpur plants
  (branch `vikas.singh.76/godavari-stp-locations`, PR #3 merged
  2026-11-27, merge commit `a8b69d2b`). Nashik: 10 of 15 plants moved, on 5 sites (Tapovan,
  Chehedi, Panchak, Agar Takali, Gangapur). NOT moved: Pimpalgaon
  Baswant 32 MLD (never verified, no site found) and the 4 Kumbh
  2027 plants (Tapovan 180, Agartakli 97, Chehedi 64, Panchak 75 —
  under construction, do not move to operating-plant footprints).
  Nagpur: 5 of 12 moved (Bhandewadi 200 + 130, Somalwada-1/2,
  Kachimet); Sonegaon 0.3 MLD held (LOW confidence) and 6 plants
  unconfirmed (Mankapur, Mokshadham, Hazari Pahad, Ambazari, Dabha,
  Ittabhatti — left at town-centroid). Somalwada -1/-2 split is NOT
  verified from maps and could be swapped (both MEDIUM).

### P1 — s.advitya: live panel, people contacts, live data
- [x] Add a "Watch live (when on)" link-out panel: 8 items, aarti
  hours only, offline fallback, no hard-coded 24/7 embed. Needs a
  weekly link check — YouTube IDs churn in days. — done 2026-11-27
  by s.advitya: new top tab "Watch live (when on)", data in
  `data/live_panel.json`, rendered from that file in `app.js`
  (`renderLivePanel()`), with the CPCB RTWQMS + GangaPulse links
  and the Manikarnika exclusion in the tab. Branch
  `s.advitya/live-panel`.
- [ ] Add a CPCB RTWQMS live-data layer (~40 stations, hourly) +
  GangaPulse STP layer, cached as a daily snapshot in the repo — do
  not depend on the government server at page load. Note: RTWQMS
  dashboard load was NOT verified live; the 40-station figure rests
  on a Parliament answer, 16 Mar 2026. — claimed by s.advitya,
  2026-11-27 (proposed next after the live panel)
- [ ] Add Varanasi people-cards + "Report a problem" data to the map
  as a pilot, linked to the drains / STPs / stations each role
  covers — then judge whether to extend to other towns. Research
  done 2026-11-27 (see Log); map integration not yet started. —
  claimed by s.advitya, 2026-11-27

### P1 — data gaps
- [ ] Godavari: no CPCB drain inventory. 95 of 97 drains unmeasured.
  Research whether a per-drain BOD list exists; if not, keep the
  gap stated on the site. — unclaimed
- [ ] Godavari STPs: 123 of 149 not assessed for NGT norms; no
  per-plant TN or faecal coliform value published anywhere.
  Find a source or keep it marked not published. — unclaimed
- [ ] Worst-gap map (vikas.singh.76, 2026-11-30 — collation
  brainstorm): shade town markers by treatment-gap size so the worst
  offenders (Bengaluru 1,799.98 MLD, Ahmedabad 625, Kanpur 441.44)
  jump out visually instead of sitting in a table. Data:
  data/treatment_gap.json — 17 towns with a computable gap. Towns
  without published generation show as "unknown"; legend explains
  the scale; numbers match treatment_gap.json exactly. Check PR #51
  (sewage-gap display) status first and reuse its wording where it
  has landed.
- [ ] Godavari budgets: 130 of 149 plants undisclosed; funds
  released/utilised disclosed for 0 of 149. Same check for the
  other rivers. — unclaimed
- [ ] Godavari drain courses: 0 — no published drain geometry.
  Check the other rivers and list which have geometry. — unclaimed
- [ ] The unknowns, as a finding (vikas.singh.76, 2026-11-30 —
  collation brainstorm): a "what we don't know" panel per river,
  making the gaps themselves visible — budgets undisclosed (Godavari
  130 of 149 plants), plants not assessed for NGT norms (Godavari
  123 of 149), drains unmeasured (Godavari 95 of 97), generation
  unpublished (only 39 of 228 towns). Framed as a finding, not a hole
  in the page. Fold into the river scorecards if that reads cleanly,
  else its own section.
- [ ] Water quality: trends are snapshots, not a continuous series
  (Godavari: 5 improving, 2 worsening, 79 stable, only Telangana
  has two comparable monthly points). Find a series where one
  exists, or label it clearly as snapshots. — unclaimed

### P1 — next river
- [ ] Add the next river. Ask the user which one first:
  Narmada, Krishna, Brahmaputra, Tapi, Mahanadi are the obvious
  candidates. Follow the same schema as Godavari/Cauvery
  (drains, STPs, WQ, towns, budgets, industries, NOTES files,
  COVERAGE_AND_GAPS.md). — unclaimed

### P2 — polish
- [x] Detail cards: prominent type label at the top of every card
  (Drain / Sewage treatment plant / Water-quality monitoring
  station / Drain course / Industry / Town) with a one-line
  plain-English description, plus an accurate STP location line
  (satellite-verified vs town centroid) and corrected
  town-centroid copy for Ganga + Godavari. Done 2026-11-27 by
  vikas.singh.76 — branch `vikas.singh.76/detail-type-label`,
  PR #4 merged 2026-11-27 (merge commit `a3c972dc`). Yamuna /
  Sabarmati / Cauvery copy untouched (still true). Known follow-up,
  not fixed here: the header count "146 of 145 plants"
  inconsistency noted in the live test.
- [ ] Town report cards (vikas.singh.76, 2026-11-30 — collation
  brainstorm): a per-town dossier — everything about one town on a
  single view: its plants and their status, its drains, its
  water-quality readings, its treatment gap, and the sources.
  Deep-linkable, so a share link opens the town's dossier. Data
  already in the repo (all data/<river>/ files +
  data/treatment_gap.json). Bigger build — after the scorecards have
  proved the pattern.
- [ ] Add a LICENSE and a short contributing note for this file. — unclaimed
- [ ] Check performance and mobile: app.js is ~136 KB, repo ~6.7 MB;
  test load on a phone and on a slow connection. — unclaimed
- [ ] "What changed" feed (vikas.singh.76, 2026-11-30 — collation
  brainstorm): surface recent backlog log entries on the site as a
  changelog — "this week we verified 2 plants in Warangal" — so
  returning visitors see the map improving, not just a snapshot.
  Data: the log section of MUSE_BACKLOG.md. Check PR #18 (backlog
  dashboard, open) first — it already fetches and renders
  MUSE_BACKLOG.md; do not duplicate it. If #18 covers this, fold
  the feed into #18 or drop this item.
- [ ] Accessibility pass: keyboard, screen-reader labels on the
  map controls, colour-only legend. — unclaimed
- [x] Verify Sabarmati counts and update the Current state section
  above with them. — done 2026-11-27 by s.advitya: 11 drains,
  24 STPs, 10 water-quality stations, 12 towns, from
  `data/sabarmati/analysis.json` (not yet cross-checked against
  GeoJSON row counts).

### Ideas / parked
- Share / embed view for a single town or river stretch.
- Multilingual labels for town names.
- A "last updated" date on each river's Data tab, from its data files.
- Sewage treatment gap per town — proposed by s.advitya,
  2026-11-28; John approved adding it. For each town: sewage
  generated vs treatment capacity vs plants actually running.
  The gap is why the drains are full, and no one has put it
  on a map town by town. Data: CPCB sewage / STP inventories
  (national figures to be checked against the latest CPCB
  inventory before publishing — do not quote a percentage
  from memory) plus this repo's own STP and town data.
  Same pattern as the drains work: show the gap, name the
  responsible office.
- Industries and slaughterhouses near water bodies —
  proposed by s.advitya, 2026-11-28; John approved as the
  next option, with a condition: only where they sit close
  to a water body, and only if the data genuinely covers
  all of India. Data to check first: CPCB Grossly Polluting
  Industries list, state pollution control board data,
  slaughterhouse licensing / FSSAI and state data. If
  coverage is patchy or state-only, park it rather than
  publish a partial map. The repo's Ganga industries file
  (25 entries) is the seed, not the dataset.
- Lakes and ponds shrinking — researched by s.advitya,
  2026-11-28; John asked for the data check. Data exists:
  First Census of Water Bodies (Ministry of Jal Shakti,
  2023) enumerated 24,24,540 water bodies, with type,
  condition, use, storage and encroachment status
  (All-India + state reports); ISRO NRSC Water Bodies
  Information System on Bhuvan gives fortnightly water
  spread since 2012 for 12,500+ water bodies; JRC Global
  Surface Water (Pekel et al., Nature 2016) gives monthly
  water occurrence at 30 m from 1984 to the present, free.
  City evidence is strong: IISc (Ramachandra et al.)
  measured Greater Bengaluru water bodies down 79% in area
  1973–2010 (207 to 93 water bodies), 98% of lakes
  encroached in a 2016 field survey; a 2014 Karnataka
  legislature committee estimated ~11,000 acres of lakebed
  encroached across 1,545 lakes. What nobody has done is
  the national collation: which water bodies shrank, by
  how much, and what sits on them now. Caveats: the census
  is a one-time inventory, not a time series; WBIS covers
  12,500 bodies against 24 lakh in the census, so small
  ponds and tanks are under-represented; JRC mixes seasonal
  variation with real loss, so per-lake change needs
  seasonal care. Next step: a pilot on one city
  (Bengaluru) before any national claim. Research note:
  `research_notes/2026-11-28-new-themes.md`.
- Drinking-water contamination — fluoride, arsenic, nitrate (and
  other contaminants) by habitation — proposed by s.advitya,
  2026-11-29; John liked it and asked for it as a new project. The
  question it answers: is my village's water safe to drink?
  Fluoride belts in Rajasthan and Gujarat, arsenic across the
  Ganga-Brahmaputra plains (West Bengal, Bihar, UP), nitrate in
  many states — the government lists affected habitations, but
  nobody has put them on one public map. Data to check first:
  Jal Jeevan Mission / CGWB habitation lists — is the data
  public, habitation-level, and genuinely all-India, or
  state-patchy? Next step: a viability check on data
  availability, coverage and the collation gap before any
  build. No habitation counts quoted until checked.
  Decided against, 2026-11-30: John dropped the project after the
  viability check (PARTIAL, 2026-11-30) — the habitation list is
  unverified and shrinking, and the sample points are already
  mapped by bharatlas. Not built.
- Sakhi One Stop Centres — women's help, one per district — proposed by s.advitya,
  2026-11-30; John asked for it in the backlog as a new project. The
  question it answers: where do I go for help, near me? 926 centres
  operational as of Mar 2026 (Rajya Sabha Q3827), one per district in
  principle, giving medical aid, police facilitation, legal aid,
  counselling and shelter under one roof. No national directory,
  locator or map exists — Parliament gives state counts only;
  addresses and phones exist only in fragmented state lists. Data to
  collate first: state lists, cross-checked against the Mar 2026
  operational count per state, geocoded to the district hospital /
  collectorate anchor; official public contacts only. Present
  carefully: helplines 181 / 112, a 'call before you travel' note,
  and a visible last-checked date per state. Open questions: whether
  every state publishes a district list, how many of the 926 have a
  published phone. Viability check done 2026-11-30 (s.advitya).
  Next step: state-list collation only — no repo changes yet.
- Taps installed vs water actually flowing (Jal Jeevan
  Mission) — parked by John, 2026-11-28. Left out for now.

## In Progress

- Layers "Start here" cue back (s.advitya, 2026-11-29): the hint
  bubble + pulse show on every fresh load until explicitly dismissed
  with the ×; opening a sheet only hides them for that load. See P0.
  Branch `s.advitya/layers-hint-back`.

- Location audit — other rivers (s.advitya, 2026-12-01): satellite-verify
  STP + drain + WQ + industry locations for Yamuna, Sabarmati, Cauvery,
  Godavari (Ganga excluded — done). Sabarmati STPs first. See P0.

- Nashik UX fixes (s.advitya, 2026-11-30): bolder drain pipe icon +
  corridor fill. Positional research parked for later. See P0. Branch
  `s.advitya/nashik-ux-fixes`.

- DM/CM guidance content (s.advitya, 2026-12-01): Varanasi + Prayagraj
  DM cards + UP CM section, from the reachability research. See P0.

- Remove repo links from the site (s.advitya, 2026-11-29): the site
  must not expose the git repo — remove the correction-issue link
  (ISSUE_URL) behind the Report item and feedback button. Branch
  `s.advitya/remove-repo-links`.

- Multi-select layer chips (vikas.singh.76, 2026-11-27): layer
  chips toggle on/off so any combination of layers can be shown,
  on branch `vikas.singh.76/layer-multi-select`.

- Ganga drains location audit (s.advitya, 2026-11-28): verify each
  of the 609 drains against its receiving watercourse and move pins
  to true outfalls where visible on satellite; worst first
  (main-stem drains >2 km from the river, 52). Branch
  `s.advitya/ganga-drains-audit`.

- Ganga river line correction (s.advitya, 2026-11-29): the repo
  `ganga_river.geojson` line is wrong at Fatua (~11 km) and Munger
  (~3.6 km). Replace the Fatua segment (vertices 1125–1146) with
  OSM way 729102325 (draft verified: 95 of 104 centreline points
  inside the OSM water polygon; 6 Fatua drains go from ~11 km to
  459–816 m from the line), re-validate the 4 held-back Fatua
  courses, fetch and splice the Munger segment the same way, and
  mark Chetawala (Hastinapur) "on unmapped channel". Approved by
  John 2026-11-28. Branch `s.advitya/ganga-river-line-fix`.

- Ganga drains batch 2 (s.advitya, 2026-11-29): the 25 main-stem
  drains 1–2 km from the river (8.79 tpd BOD) — OSM waterway check
  + course tracing, same method as batch 1. None sits in the
  Fatua/Munger error zones, so it is not blocked by the line fix.
  Approved by John 2026-11-28. Branch
  `s.advitya/ganga-drains-batch2`.

- Log both s.advitya research entries in MUSE_BACKLOG.md (s.advitya,
  2026-11-27): webcams / live panel + Varanasi people contacts.
  Branch `s.advitya/backlog-2026-11-27`.

- Log both s.advitya research entries in MUSE_BACKLOG.md (s.advitya,
  2026-11-27): webcams / live panel + Varanasi people contacts.
  Branch `s.advitya/backlog-2026-11-27`.

- Log the three new-theme research notes into the repo
  (s.advitya, 2026-11-29): treatment gap, industries /
  slaughterhouses, lakes Bengaluru pilot — copy the verified
  research notes from `~/workspace/work/new-themes/` into
  `research_notes/` with the lakes results CSV as supporting
  data. Large raw JRC GeoTIFFs stay in the workspace, not the
  repo. Approved by John 2026-11-28. Branch
  `s.advitya/new-themes-notes`.

- Nehru Drain satellite look + Allenganj Nala outfall check,
  Prayagraj (s.advitya, 2026-11-29): Nehru Drain (batch 2,
  1,893 m, BOD 0.05 tpd) needs a closer satellite look;
  Allenganj Nala (1,585 m, 1.60 tpd) sits on a disconnected
  canal stub with its `river` field questionable — trace its
  channel south and check for a published CPCB outfall
  coordinate (RTI only with John's say-so). Approved by John
  2026-11-28. Branch `s.advitya/drains-nehru-allenganj`.

- 10 km corridor buffer re-check (s.advitya, 2026-11-29):
  `data/ganga/ganga_corridor_buffer.geojson` was built around
  the old river line; the Fatua correction moved the line by
  up to ~11 km. Recompute membership under the corrected
  line and rebuild the buffer if materially wrong. 10 km
  width unchanged — that is John's open question, not ours.
  Approved by John 2026-11-28. Branch
  `s.advitya/ganga-corridor-buffer`.

- Tributary drains audit (s.advitya, 2026-11-29): the 199
  drains whose `river` field names tributaries, not the
  Ganga — check each against its own river/channel (the
  batch-1 lesson), course-trace the on-channel ones, mark
  genuine misses. Ship verified batches; do not rush
  unverified courses. Approved by John 2026-11-28. Branch
  `s.advitya/ganga-tributary-drains`.

- GNW-style restyle (s.advitya, 2026-11-29): restyle the whole
  site after Global Nature Watch, the direction John chose
  2026-11-29 — white top bar with a green logo block, the top
  tabs moved into a MORE ☰ hamburger menu top-right, a bottom
  anchor nav bar (Layers / Legend / Action list / Data /
  Report), top-right icon buttons (search, share, locate,
  feedback), light pills instead of dark navy layer chips,
  softer marker/cluster colours (same encoding: shape = type,
  size = magnitude, colour = status), Libre Franklin sans,
  dark charcoal hero bands on the Data / Action / Live views
  with bold numbers inline, a bold dark outline on the 10 km
  corridor, a collapsible filters panel at ALL screen widths,
  a working share deep link (?lat=&lng=&zoom=&river=&layers=,
  read on load) and a report-a-correction button (prefilled
  GitHub issue, no backend). Presentation only — index.html,
  styles.css, app.js; no data files touched, no counts
  changed, marker-builder functions left intact. The
  zoom-relative icon-size fix (P0, PR #28) waits for this
  restyle to merge (app.js ordering). Overlaps
  vikas.singh.76's open PR #13 (style polish) and PR #18
  (deep links #7, report-a-correction #9) — noted here only,
  his PRs not touched. DO NOT MERGE until John reviews the
  Vercel preview. Branch `s.advitya/gnw-restyle`.

- Layers discoverability + sheet close (s.advitya, 2026-11-29):
  John's live-site feedback after PR #30 merged — first-time
  visitors do not notice the bottom-bar Layers button, and the
  chevron-down close icon is not intuitive. First-visit hint
  bubble above the Layers button + a gentle lime pulse on the
  button until first tap (once per visitor, localStorage flag,
  reduced-motion disables the pulse); labeled "Close ×" button
  on both sheets + a drag-handle bar at the top edge; same-icon
  and Escape close paths kept. Also in this branch (John, same review):
  the footer attribution block is deleted (sourcing sentence moved to
  the Data view's Sources section; Esri/OSM credits not duplicated —
  Leaflet's attribution control carries them) and both sheets get a
  frosted-glass treatment so the map stays visible behind them.
  Branch `s.advitya/layers-discoverability`.

- Google Maps-style left panels on desktop (s.advitya, 2026-11-29):
  John clarified the navigation/panels belong on the LEFT, like
  Google Maps (panels/directions on the left) and GNW desktop (left
  sidebar + left drawers). On wide screens the bottom bar becomes a
  left sidebar, Layers/Legend open as left drawers, the town detail
  panel docks left, and a Streets/Satellite toggle moves to the
  top-right icon row (removed from both sheets, one basemap control).
  Sheets go more transparent (0.88 → ~0.80, blur kept). Phones
  unchanged: bottom bar + bottom sheets. Supersedes the smaller
  left-anchor round, which never started (its fresh clone was flagged
  by a security check and left untouched; this branch starts from
  the verified layers-discoverability work dir, byte-identical to
  main 7a729ee9). Branch `s.advitya/left-panels`.


## Open questions for the user

- Which river next: Narmada, Krishna, Brahmaputra, Tapi, or Mahanadi?
- Is the 10 km corridor the right buffer for every river, or should
  it vary by river?
- Should the site name the worst towns / plants by name on the
  Action list, as it already does for Meerut on the Ganga?

## Log

- 2026-11-27 — vikas.singh.76: Created this file. Studied the repo
  (14 commits on 2026-11-27, 5 rivers, README out of date, gaps
  listed above). Did not run or build the site locally. Other
  account (vikas.grp) is out of tokens until 2026-12-02 09:22 PT.
- 2026-11-27 — vikas.singh.76: Fixed Ganga STP locations (user: Ganga
  first). Satellite-verified 33 plants on 24 sites — Prayagraj 8,
  Varanasi 6, Kanpur 6, Patna 8, Haridwar 5 — in
  `data/ganga/stp_accountability.geojson` + `.csv`, in lockstep,
  `coord_accuracy` = `satellite-verified`, with `coord_source` and
  `coord_confidence` (HIGH/MEDIUM). 2 unconfirmed, no coordinate
  invented: Phaphamau 14 MLD, Jhunsi 16 MLD (left at town-centroid).
  Dinapur uses satellite centre 25.3472, 83.0470 (Google pins are
  400-900 m off); Kankarbagh 30 MLD sits at the Pahari site per NMCG
  (MEDIUM); Sarai 18 MLD is MEDIUM (could be a leachate unit).
  Branch `vikas.singh.76/ganga-stp-locations`, PR #1 merged
  2026-11-27 (merge commit `739023c1`). Nashik/Godavari
  corrections (5 sites) verified the same day but held for a
  separate PR after this one. Next step: water-quality stations,
  then drains, then industries (user expanded scope to all
  locations).
- 2026-11-27 — vikas.singh.76: Fixed Godavari STP locations
  (Nashik + Nagpur), after Ganga PR #1 merged (merge commit
  `739023c1`). 15 plants moved to 10 sites in
  `data/godavari/stps.geojson` + `stps.csv`, in lockstep,
  `coord_accuracy` = `satellite-verified`, with `coord_source` and
  `coord_confidence` (HIGH/MEDIUM). Nashik 10/15: Tapovan 78+52,
  Chehedi 22+21, Panchak 7.5+21+32, Agar Takali 70+40 (HIGH),
  Gangapur 18 (MEDIUM). Nagpur 5/12: Bhandewadi 200 + 130 (HIGH),
  Somalwada-1 east unit + Somalwada-2 west unit (MEDIUM — the -1/-2
  split is NOT verified from maps and could be swapped), Kachimet 1
  (MEDIUM). NOT moved: Nashik Pimpalgaon Baswant 32 MLD (never
  verified) and the 4 Kumbh 2027 plants (do not move to
  operating-plant footprints); Nagpur Sonegaon 0.3 MLD (LOW
  confidence, pin in housing, no visible footprint — needs ground
  check) and 6 unconfirmed (Mankapur, Mokshadham, Hazari Pahad,
  Ambazari, Dabha, Ittabhatti). Hingna footprint 21.1205224,
  78.9744285 not assigned to any plant; Gorewada Rd water-treatment
  plant and generic Nagpur STP pin 21.1392632, 79.152384 not used.
  Note: the working notes said "Nashik 15/15" and "21 plants" in
  total, but only 10 Nashik + 5 Nagpur plants match a verified site,
  so 15 moved — the rest stay at town-centroid, no coordinate
  invented. Distinct Godavari STP coords 63 -> 73. Branch
  `vikas.singh.76/godavari-stp-locations`, PR #3 merged 2026-11-27
  (merge commit `a8b69d2b`).
- 2026-11-27 — vikas.singh.76: Vercel Web Analytics added (user
  asked for unique-user / visit counts). One script in `index.html`
  only (+5 lines, `window.va` stub + `<script defer
  src="/_vercel/insights/script.js">`); no other tracker. Branch
  `vikas.singh.76/vercel-analytics`, PR #2 merged 2026-11-27
  (merge commit `21231810`). The script does nothing until Web
  Analytics is enabled in the Vercel dashboard (project >
  Analytics) — user still needs to do that step. Counts start from
  enablement, no backfill. Dashboard shows country only (per
  Vercel docs), no per-visitor list, no IP stored.
- 2026-11-27 — vikas.singh.76: Detail cards now say what they are.
  Every card opens with a prominent type chip (Drain / Sewage
  treatment plant / Water-quality monitoring station / Drain
  course / Industry / Town, each with its own colour and a
  one-line plain-English description), implemented in `app.js`
  (`typeChip()` in all six `show*` functions) with a new
  `.type-chip` style in `styles.css`. The STP card footer that
  falsely claimed all plant locations are town centroids is
  replaced by a location line driven by `coord_accuracy`:
  satellite-verified plants show a green badge + confidence +
  coordinates; the rest show a grey "Town centroid — approximate
  location" badge. Coordinates come from `latitude`/`longitude`
  (Ganga) or are wired through from the feature geometry as
  `_lat`/`_lon` at both call sites (Godavari properties carry no
  lat/lon). No coordinates invented — unverified plants keep
  town-centroid. Legend note and Ganga + Godavari Data-tab copy
  corrected to the truth (33 of 151 Ganga, 15 of 149 Godavari
  satellite-verified); Yamuna / Sabarmati / Cauvery copy untouched.
  Branch `vikas.singh.76/detail-type-label`, PR #4 merged
  2026-11-27 (merge commit `a3c972dc`). Known follow-up, not
  fixed here: the "146 of 145 plants" header-count inconsistency
  noted in the live test.
- 2026-11-30 — vikas.singh.76: Pipe drain icon + shaped cluster bubbles
  (user feedback): drains were a droplet — now a horizontal pipe with the
  open end showing and water flowing out in the drain’s status colour
  (red for a high load, green for tapped; pipe body neutral steel grey;
  size still BOD load, estimated fade kept). Cluster bubbles now use each
  layer’s icon shape with the count inside (pipe / test tube / clarifier /
  rounded square), so the shape reads from page load instead of a plain
  circle; industries are not clustered, so the diamond needs no cluster
  variant. Legend drains use the pipe. Display only, app.js + styles.css;
  no data files. Branch `vikas.singh.76/pipe-drain-clusters`.

- 2026-11-27 — vikas.singh.76: Layer multi-select merged as PR #7
  (merge commit `994d6553`). The merge first failed with a
  conflict: PRs #8–#10 by s.advitya (backlog entries, README to 5
  rivers, "Watch live" panel) had landed on main while PR #7 was
  being tested. The only real conflict was `MUSE_BACKLOG.md`
  (both sides appended log entries at the same end-of-file spot);
  it was fixed on the branch by dropping this log entry from the
  branch, so the branch's log matched main's, and the merge went
  through clean. Verified live on the PR preview before merging:
  toggling off five layers leaves exactly Drains + Treatment
  plants selected together ("781 drains · 502 plants shown").
  Note: the merge duplicated s.advitya's In Progress entry; the
  duplicate is removed in the counts PR.
- 2026-11-27 — vikas.singh.76: Ganga / all-rivers plant counts
  fixed (header read "146 of 145 plants" for Ganga, "502 of 501"
  for all rivers). Root cause: `updateHeaderCounts()` hard-coded
  `stpsTotal = 145` for Ganga instead of using the loaded data
  (151 features, 146 plotted). The header total now comes from
  the data itself, so Ganga reads "146 of 151 plants" and all
  rivers "502 of 507 plants". The "(+6 new, no location)" note
  now reads "(+6 new: 2 located, 4 without)". The same stale 145
  was in the Data tab and detail cards; all figures were
  re-counted from `data/ganga/stp_accountability.geojson` (NGT:
  19 meet, 104 fail, 28 not assessed — the 6 new plants have no
  assessment data; operator named 132 of 151, build cost
  disclosed 113, O&M figure 27, funds disclosed 0, contractor
  named 5) and the denominators updated to 151, with the
  undisclosed counts raised by 6; the site-wide KPI is now
  "25 of 507" (235 fail, 247 not assessed). README Ganga line
  now reads "151 treatment plants (145 + 6 commissioned
  2024–2026)". No data files touched. Branch
  `vikas.singh.76/ganga-plant-counts`.
- 2026-11-27 — vikas.singh.76: Analytics script switched to
  Vercel's CDN endpoint. One line in `index.html`: the script src
  goes from `/_vercel/insights/script.js` to
  `https://cdn.vercel-insights.com/v1/script.js` (Vercel's official
  v2 script, verified against Vercel's own docs and by fetching
  the script). The old path 404s until Web Analytics is enabled
  in the dashboard; the CDN script loads regardless. Data still
  flows only after the dashboard enablement (user is handling
  that separately). This replicates the Vercel bot's PR #5, which
  is still a draft and cannot be merged — this PR supersedes it.
  Branch `vikas.singh.76/vercel-analytics-cdn`.

- 2026-11-27 — s.advitya: Webcam research for all 5 rivers, 23
  candidates checked. Headline: no open, 24/7, embeddable riverfront
  webcam network exists. What exists is scheduled YouTube aarti /
  darshan streams (event-only, new video ID each time). Do NOT build
  the map around live video. Verified dead / misleading: VizCams
  Haridwar — badged LIVE, Play returned "This video is unavailable";
  VizCams Delhi is a night city view, not the Yamuna; VizCams
  Ahmedabad offline. No usable river cam found for Sabarmati
  Riverfront, Cauvery (Srirangam / Trichy / Mysuru / Coorg),
  Prayagraj Sangam, Kanpur, Delhi Yamuna, Rajahmundry, or Assi Ghat.
  Exclusion: Manikarnika Ghat — photography / filming of cremations
  is strictly prohibited; leave out of any visual layer. Full report
  in the research page (India River Webcams Research). Proposed
  next: an 8-item "Watch live (when on)" link-out panel — aarti
  hours only, with offline fallback; no hard-coded 24/7 embed
  (data: `live-panel.json`, needs a weekly link check); a CPCB
  RTWQMS live-data layer (~40 stations, hourly) + GangaPulse STP
  layer, cached as a daily snapshot — do not depend on the
  government server at page load (RTWQMS dashboard load NOT
  verified live; 40-station figure from a Parliament answer,
  16 Mar 2026); longer term only, partner with a trust /
  municipality at 1-2 towns to host a real camera and publish it
  to Windy — needs written permission. Privacy guardrails: official
  streams only, youtube-nocookie embeds, link-outs preferred; no
  recording / archiving, no face recognition, no Manikarnika; add
  a takedown contact. (Not legal advice — DPDP Act 2023.) Note:
  the draft correction about PR #1 being described as open in the
  backlog is moot — the backlog itself now records PR #1 merged
  2026-11-27 (merge commit `739023c1`).
- 2026-11-27 — s.advitya: Varanasi people contacts (pilot).
  Public, official contacts only, checked 2026-11-27. Top 6 cards
  to show first: UPPCB Regional Officer Varanasi (Avas Vikas
  Complex, Bhelupur; 0542-2275951; rovaranasi@uppcb.in — office
  only, holder name conflicts across 2024-26 sources, do not
  publish a name); District Magistrate Varanasi, Chair District
  Ganga Committee (Satyendra Kumar, IAS; 0542-2508585;
  dmvar@nic.in); Varanasi Nagar Nigam Commissioner / helpline
  1533 (1800-180-5567); NMCG Director General (Rajeev Kumar
  Mital; 011-23049528; dg@nmcg.nic.in); SMCG-UP Project Director
  (0522-2838106; pd@smcgup.org) + Varanasi DPO Aishwarya Mishra
  (dgcvns111@gmail.com, as published); Sankat Mochan Foundation
  (+91-542-2313884, Tulsi Ghat lab since 1993 — the only
  Varanasi-based citizen monitor with a published contact). No
  CPCB office in Varanasi itself — Lucknow Regional Directorate
  covers it (rdlucknow.cpcb@gov.in). STPs: 6 sites / 7 units,
  420 MLD total — Dinapur 140 + 80, Goithaha 120, Ramna 50,
  Ramnagar 10, Bhagwanpur 8, BLW 12. No public contact for any
  individual STP. JJM dashboard Nov 2026: Dinapur 140 and
  Ramnagar 10 listed non-operational due to flood; BLW 12
  non-compliant — treat status as "check live dashboard".
  Ghat / aarti bodies: Ganga Seva Nidhi (Dashashwamedh aarti)
  and Shri Kashi Vishwanath Temple Trust. Manikarnika excluded
  from any visual layer. Researchers (institution only): 2024
  Sentinel-2 Varanasi study team, IIT (BHU) Civil Engineering —
  Mishra, Ohri, Singh, Gaur, Bhattacharjee; no private contact
  details. Grievance channels, as a top-level "Report a problem"
  tab per John's instruction 2026-11-27: CPGRAMS (India-wide,
  pgportal.gov.in); Jansunwai / CM Helpline 1076 (UP state-wide);
  CPCB SAMEER app; JJM 1800-121-2164 (sewerage / STPs); VNN
  helpline 1533; NGT e-filing as escalation only (standing Ganga
  matter OA 200/2014). Plus the evidence checklist: exact
  location + drain / STP name, date / time, 2-3 geo-tagged
  photos, CPCB reading if available. GangaPulse is a
  vendor-operated STP dashboard, NOT a complaint channel — do
  not present its vendor support line as a grievance route.
  Gaps — no public contact found (say so on the map, do not
  guess): individual STPs; named VNN drains / sewerage officer;
  Jal Kal / Varanasi Jal Sansthan (its website returned unrelated
  content 2026-11-27); NMCG Varanasi project office; UPPCB RO
  named holder. 55 MLD Bhagwanpur STP, due 6 Dec 2025 — no
  post-Dec-2025 completion status found. Maintenance warning:
  names change fast — VNN Commissioner changed mid-Nov 2026
  (Shashwat Tripurari). Cards must show role + office contact,
  name "as of Nov 2026", with a re-check date. Research page:
  Varanasi People Contacts. Proposed next: add the
  people-cards + "Report a problem" data to the map as a pilot
  for Varanasi only, linked to the drains / STPs / stations each
  role covers; next research, if the user wants it: state
  grievance portals for the other four rivers, so "Report a
  problem" works beyond UP. Satellite scope and aarti layer
  options A / B / C remain paused per John's 2026-11-27
  "keep your research saved, we need to think more" — not
  decided here.

- 2026-11-27 — s.advitya: README updated to 5 rivers. Heading was
  "Ganga + Yamuna River Pollution Map" and the Data section listed
  only Ganga and Yamuna; it now says "India River Pollution Map",
  five rivers on one page with a river switcher, and lists counts
  for all five (see the P0 item above). Stack / Run locally /
  Deploy unchanged. Branch `s.advitya/readme-5-rivers`.

- 2026-11-27 — s.advitya: "Watch live (when on)" panel added as a
  top tab on the site. New tab + `liveView` section in `index.html`;
  `switchTab()` in `app.js` now includes 'live' and renders the
  panel lazily from `data/live_panel.json` (`renderLivePanel()`,
  with a download fallback if the fetch fails). The 8 items are
  link-outs only, aarti hours only — no 24/7 embed, no hard-coded
  video that rots; each item shows town, river, viewpoint, hours
  (IST), kind and reliability. The tab also lists where no live
  camera was found (Sabarmati Riverfront, Cauvery, Prayagraj
  Sangam, Kanpur, Delhi Yamuna, Rajahmundry, Assi Ghat) and the
  live-data alternative: CPCB RTWQMS (~40 stations, hourly;
  dashboard load not verified live, figure from a Parliament
  answer, 16 Mar 2026) and GangaPulse. Manikarnika excluded.
  Validation: `node --check app.js` passes, `live_panel.json`
  is valid JSON, `index.html` parses. Needs a weekly link check —
  YouTube IDs churn in days. Branch `s.advitya/live-panel`.

- 2026-11-28 — s.advitya: Took on the Ganga drains location audit
  (user asked s.advitya to fix the drains properly). Triage, computed
  from the live files: 609 drains, all CPCB Pre-Monsoon 2023, no
  `coord_accuracy` field, `coords_corrected` False for 608 and True
  for 1. Distance to the Ganga main-stem line: <500 m 249, 500 m–
  1 km 84, 1–2 km 25, 2–5 km 28, >5 km 24 for the 410 main-stem
  drains; 147 of the 199 tributary drains are >5 km from the main
  stem, as expected. No pin exactly matches its town's coordinate
  in `people.geojson` (0 of 609). Pilot satellite checks (Esri
  World Imagery): Gola Ghat Drain, Varanasi is on the riverfront
  (plausibly right, outfall not visible — MEDIUM at best, not
  claimed verified); Pagal Baba Masjid Drain sits on the Varuna
  channel, so audit each drain against its own `river` field, not
  the Ganga line; Sadar Bazar Drain, Varanasi, Loni River/Drain,
  Unnao (20.52 km, in farmland) and Rooma Drain, Kanpur (2.01 km,
  in farmland) are not at outfalls — but the true outfall was not
  visible in the tiles, so no coordinates were moved and none
  invented. Method and open items in
  `data/ganga/drains_audit_NOTES.md`. Overpass (OSM waterways)
  timed out from this environment on 2026-11-28 — retry, or get
  the CPCB inventory's outfall coordinates, before moving pins
  satellite alone cannot place. Branch
  `s.advitya/ganga-drains-audit`.

- 2026-11-28 — s.advitya: Ganga drains audit, batch 1 done. The
  first triage (distance to the Ganga line) misled: checked
  against OSM waterways, 38 of the 52 main-stem drains >2 km
  from the Ganga are within 500 m of a mapped channel (21
  within 100 m — e.g. Bans Ghat, Patna 10 m from a stream;
  Kassavan, Haridwar 4 m from a river; Rajapur, Patna 1 m
  from a drain; Loni, Unnao 13 m from a river). The CPCB pin
  is a measurement point on the drain's own channel, not the
  outfall into the Ganga, so the fix for those 38 is to map
  the course from the pin to the river (as the existing 20
  courses in drain_courses.geojson do), not to move the pin.
  Genuine misses (14): Rooma, Kanpur (1,176 m); Shankarpur,
  Dighwara (1,134 m); Sadar Bazar, Prayagraj (1,020 m);
  Near milan telecom, Swargashram (1,552 m); Dargah shareef,
  Chunar (1,303 m); Mumfordganj, Prayagraj (856 m); Kodra,
  Prayagraj (771 m); DN Singh, Bhagalpur (724 m); Chetawala,
  Hastinapur, Lal Darwaja and ITC, Munger, Hathikhana,
  Farrukhabad (no waterway in a ±1.5 km box); Makshudpur
  East/West, Fatua (508/534 m from an OSM way named Ganga).
  Method: Overpass is unreachable from this environment; the
  OSM API map call works (small bboxes — Prayagraj hits the
  50,000-node limit, use ±0.008° boxes). No coordinates moved
  yet. Open discrepancies in drains_audit_NOTES.md: Fatua
  (OSM Ganga way ~0.5 km from the Makshudpur pins vs repo
  river line ~10.8 km away), several Fatua drains near the
  Punpun although their river field says Ganga, and Dargah
  shareef 81.34 km from the Ganga line. Branch
  `s.advitya/ganga-drains-audit`.

- 2026-12-13 — vikas.singh.76: Source-link health check (for
  vikas.grp / s.advitya): swept all 27 direct source-document links
  in `data/source_documents.json` on main 77b29d7. 22 responded
  fine (200/206) — all CPCB reports, NMCG monthly progress reports,
  NGT status report, Ganga Knowledge Portal, Rajya Sabha annexure.
  2 KSPCB links still unreachable from this machine (empty reply):
  the Mar 2022 water-quality PDF and the NWMP index page — same
  host behaviour as reported 2026-12-01; the Mar 2022 URL is the
  correct document, the kspcb.karnataka.gov.in host itself isn't
  responding to this machine. 2 NEERI links (nmc.gov.in) failed a
  direct check but are alive — the search index crawled the
  Chapter 5 PDF ~15 hours before the check, so this is the same
  egress quirk as KSPCB, not a dead link; no change needed. 1
  Indian Kanoon link returned 403 (bot block on automated checks);
  the judgment page itself is a normal public URL. No new broken
  links; nothing in the repo needs changing based on this sweep.
  Branch `vikas.singh.76/source-link-check-note`.

- 2026-11-28 — s.advitya: Ganga drains audit, batch 1 courses
  mapped. Traced 21 new drain courses from the CPCB pin along the
  OSM waterway to the Ganga confluence (Dijkstra shortest path on
  the waterway graph; gaps up to 200 m bridged; each course
  verified: pin within 500 m of the line, end 0–75 m from the
  Ganga line). `drain_courses.geojson` now 41 lines (was 20);
  app.js Data-tab label updated 20 → 41 lines. The 21: Bans Ghat
  and Rajapur (Patna), Pandey Wala, Lal Mandir, Awas Vikas
  (Haridwar), NTPC (Dalmau), Lakkar Ghat (Rishikesh), Gopalpul
  (Sahebganj), Green belt canal (Haldia), and 12 Bhagalpur
  drains on the shared Champa Nala channel (Champa Nala-1/-2,
  Khirni, Koyal, Kuppa, Sarkikal, Hathiya Tilak Manjhi,
  Hathiya intake well, Sahebganj Miyabari, Saklichand, STP
  Nala, Adampur). Did NOT map (17): Mokama 3 (Tapaswi,
  Kamaleshwari, Chaudhary — OSM path 97 km, the channel
  connection to the Ganga is missing, so the graph route goes
  the long way round); Khanua (Chapra), Jagjeetpur and Matra
  Sadan (Haridwar), Raghopur (Baktiyarpur), Phuldera (Hapur) —
  paths 41–60 km, same wandering problem; Loni (Unnao),
  Kassavan (Haridwar), Bagad (Bijnor) — no path in OSM, the
  channel does not connect to the Ganga in the data; Fatua 4
  (Mastana, Kalighat, Kataiya, Devanti) — OSM "Ganga" way
  ends 10.6 km from the repo Ganga line, the Fatua
  discrepancy is still unresolved; Ponghat (Prayagraj) —
  OSM API fetch failed (dense city, 50k-node limit). No
  drain pins moved. The 14 genuine misses from batch 1 are
  still open and are mostly low-BOD (highest is Rooma,
  Kanpur, 2.64 tpd) — next: satellite check for a channel
  OSM lacks, or mark town-centroid. Branch
  `s.advitya/ganga-drains-audit`.

- 2026-11-28 — s.advitya: Ganga drains audit, batch 1 misses
  checked on Esri satellite imagery. Of the 14 genuine
  misses, 4 are NOT misses: Kodra Drain (Prayagraj) sits on
  the Yamuna bank, Lal Darwaja Drain (Munger) and Makshudpur
  East/West (Fatua) sit on the Ganga bank — the repo
  `ganga_river.geojson` line is wrong there (Fatua: line
  10.98 km from the pin, real river ~100 m north; Munger:
  line 3.65 km away, real river ~200 m north). The Fatua
  discrepancy is resolved: OSM's "Ganga" way is the real
  river; the repo line does not follow the bend. The 4 Fatua
  courses from batch 1 should be re-traced against the
  corrected line. 9 drains marked `coord_accuracy` in
  `drains.csv` + `drains.geojson` (new column, empty for the
  other 600; no coordinates moved): 8 town-centroid — Rooma
  (Kanpur, farmland, channel 1.2 km east), Shankarpur Road
  Nala (Dighwara, fields south of town), Sadar Bazar Nala and
  Mumfordganj (Prayagraj, dense urban), DN Singh (Bhagalpur,
  urban), ITC (Munger, urban), Hathikhana (Farrukhabad, town
  edge), Near milan telecome nala (Swargashram, forest, a
  seasonal stream ~150 m west) — and 1 unlocated: Dargah
  shareef (Chunar), pin in forest 81 km from the river, a bad
  coordinate that needs CPCB data. Chetawala (Hastinapur):
  a dark winding band (possible unmapped channel) runs
  through the pin — not marked yet, needs a closer look.
  Pre-existing quirk found while validating lockstep:
  "Muni Khali Khal (Akhra Ferry Ghat)" has town '' in the
  CSV and null in the GeoJSON. Branch
  `s.advitya/ganga-drains-audit`.

- 2026-11-28 — vikas.singh.76: STP location evidence notes added to the repo (research_notes/stp-location-corrections.md) — the satellite-verification record behind PR #1 (Ganga, 33 plants) and PR #3 (Godavari, 15 plants), plus the all-layers location audit. Branch vikas.singh.76/stp-location-notes.
- 2026-11-30 — vikas.singh.76: "What changed" feed (collation item 6, P2): a compact "Recent updates" section in the Data view, showing the latest 5 entries from the shared backlog log with dates — so returning visitors see the map improving, not just a snapshot. Fetches MUSE_BACKLOG.md once when the Data tab opens (same approach as the /backlog/ dashboard) and parses the Log section in the page; no new data file. Complements PR #18, which renders the whole backlog verbatim at /backlog/ — the feed is just the latest entries. Branch `vikas.singh.76/what-changed-feed`.
- 2026-11-28 — s.advitya: John asked for three new themes
  to be logged in the backlog so all three Muse accounts
  can see them: (1) sewage treatment gap per town —
  approved to add; (2) industries and slaughterhouses near
  water bodies — approved as the next option, conditional
  on proximity to water and genuinely all-India data;
  (3) lakes and ponds shrinking — research done, data
  exists (Water Bodies Census 2023, ISRO WBIS since 2012,
  JRC Global Surface Water since 1984, Bengaluru IISc
  studies), no national collation yet. Taps (JJM) parked
  by John for now. Entries added under Ideas / parked.
  Also noted in the same discussion: AQI maps are already
  well served by existing sites, so they are not the
  differentiator — the test for a new theme is a glaring
  issue with no collation, the way the drains and STPs
  were. The lakes research is also saved as a note in
  the repo (`research_notes/2026-11-28-new-themes.md`)
  so the other accounts can see the sources, not just
  the backlog line.
- 2026-11-28 — vikas.singh.76: Data-validation check built (P0, first
  recommended improvement from 2026-11-27). New
  `scripts/validate_data.py` (stdlib only, no build step): every CSV
  parses, every GeoJSON parses, GeoJSON <-> CSV parity per layer
  (composite ids where the data needs them — drains/industries by
  name+town, towns by town+state, WQ by station code falling back to
  the station name), coordinates in range with geometry matching the
  lat/lon properties (0.001 deg tolerance for rounded properties),
  duplicate ids, numeric sanity (capacities, populations, BOD/DO/pH/FC
  bounds, earliest year <= latest year), town references, and every
  file app.js loads exists. New `.github/workflows/validate-data.yml`
  runs it on every PR touching data/, the script or app.js, and on
  push to main. Fixed the one error it found: Meerut was in
  `data/ganga/people.geojson` but missing from `people.csv` — the row
  was restored from the GeoJSON feature (pop. 1,305,429), Ganga towns
  493 -> 494 in the CSV. Validator now exits 0 on main (0 errors).
  What it surfaces as warnings (reported, not failing): 25 plants
  running above installed capacity (overloaded — real CPCB data, not
  a data error), 26 Yamuna WQ stations with no station code, shared
  town-centre coordinates (by design), 237 Ganga drain towns and 51
  Ganga / 51 Yamuna STP towns not matching people.csv town names
  (naming variants — a normalisation job, not fixed here), and empty
  drain-course layers for Sabarmati/Cauvery/Godavari. Branch
  `vikas.singh.76/data-validation`.
- 2026-11-29 — s.advitya: Ganga river line corrected at Fatua
  (John approved 2026-11-28). Repo vertices 1125–1146 replaced
  with OSM way 729102325 (1,335 → 1,454 main-line points; east
  join 298 m, flagged in the PR). 6 Fatua drains go from ~11 km
  to 459–816 m from the line; Punpun confluence now 0 m from
  the line. The 4 held-back Fatua courses re-validated (pins
  197–383 m from the course, ends 0 m from the corrected line)
  and shipped — drain courses 41 → 45 lines. Munger checked
  with a fresh OSM fetch: NO splice needed, the repo line there
  is already the OSM centreline (max deviation 0.6 m); Lal
  Darwaja is on the south bank of a side channel, marked
  `coord_accuracy` "on south bank of southern channel".
  Chetawala marked "on unmapped channel" (closer satellite
  look: real but unmapped channel through the pin). No
  coordinates moved. Branch `s.advitya/ganga-river-line-fix`.
- 2026-11-29 — vikas.singh.76: Sewage treatment gap per town (approved
  theme, first pass by s.advitya in
  research_notes/2026-11-28-treatment-gap.md; second pass
  research_notes/2026-11-29-sewage-gap-second-pass.md). New
  `data/treatment_gap.json` (228 town rows + Delhi/Kolkata metro
  aggregates + national/Ganga-front/NMCG context), built by new
  `scripts/build_treatment_gap.py` from new
  `data/treatment_gap_sources.csv` (39 published generation figures)
  joined to the live plant files — rerun the script after any plant-file
  update. Headline: generation published for only 39 of 228 towns (83%
  of plant towns have no published generation figure); 17 towns have a
  computable gap — biggest Bengaluru 1,799.98 MLD, Ahmedabad 625,
  Kanpur 441.44, Faridabad 334, Sambhajinagar 216. Delhi metro gap
  1,115.81 (DPCC 2026 generation 3,637), Kolkata metro 3,331.75.
  installed_mld excludes "proposed" plants (Godavari has 80);
  treated_measured is false where no plant reports a flow or every
  reporting plant's flow exactly equals its capacity (placeholder —
  Nashik, Nagpur, Trimbakeshwar); Patna's treated flow (208.13 MLD)
  comes from the Bihar MPR Nov 2025, not the repo. Delhi/Kolkata town
  rows carry no generation figure or gap — those live on the metro
  aggregates. Verified: every per-town sum in the research table
  recomputed from live main and matched (0 mismatches); the JSON's
  placeholder flags are computed from the live data — 2 of the research
  table's 31 flags do not hold (Badrinath, Kirti Nagar: no plant's flow
  equals its capacity). Follow-ups logged in the research note, not done
  here: Bihar plant-file gaps (13 towns with completed plants missing
  from the Ganga file), Haryana undercounts (Gurugram missing ~8 plants
  / ~190 MLD, Faridabad, Karnal, Panipat, Sonepat, Yamuna Nagar),
  Delhi ~623 MLD and Bengaluru ~24 plants missing; no UI yet — the gap
  layer/display wording is still to be built. Branch
  `vikas.singh.76/sewage-gap`.
- 2026-11-29 — s.advitya: Ganga drains batch 2 done (John
  approved 2026-11-28). The 25 main-stem drains 1–2 km from
  the river: 17 on or near a mapped channel, 16 courses
  verified and shipped (45 → 61 lines), covering 6.46 of
  8.79 tpd BOD. Top loads shipped: City Jail Drain Unnao
  (3.18), Kurzi Drain Patna (1.68), Kowa Drain Kahalgaon
  (0.99). 9 failed, no course: Allenganj Nala Prayagraj
  (1.60 tpd — pin on a disconnected canal stub; satellite
  shows its channel heading south toward Yamuna-side
  drainage, so the `river` field is questionable; needs
  CPCB outfall data) plus Nehru Drain Prayagraj (545 m,
  needs a satellite look) and 7 no-channel drains. No
  coordinates moved. Branch `s.advitya/ganga-drains-batch2`.
- 2026-11-28 — vikas.singh.76: Nabadwip STP locations corrected (first
  batch of the all-towns programme, PR #26). Both plants were plotted
  on the Nabadwip town centroid (23.4086684, 88.3657991); research
  found one campus at 23.396371, 88.369147 — labelled place
  "Nabadwip Sewage Treatment Plant" (pin <1 m away) — and Google
  Maps satellite (2026-11-28) confirmed both the WSP pond complex
  (3+ large rectangular ponds, largest ~150 x 60-80 m) and the ASP
  structures (2x2 tank block, circular clarifier) on the same site,
  no second campus within 500 m. Both STP-WB-136 (10.5 MLD WSP,
  non-operational) and STP-WB-137 (9.5 MLD ASP, operational, 4.1
  MLD) moved to 23.396371, 88.369147, `coord_accuracy`
  satellite-verified, confidence HIGH, in GeoJSON + CSV in lockstep
  (Ganga satellite-verified 33 -> 35). Flagged, not changed: CAG
  audit says the old WSP was installed 1995, repo data says 1988;
  CAG/NMCG say the 9.5 MLD plant was commissioned 2022, repo data
  says 2021. Branch `vikas.singh.76/nabadwip-stp-locations`.
- 2026-11-29 — s.advitya: Three new-theme research notes
  copied into the repo (John asked 2026-11-28 to keep research
  in the repo under s.advitya's name, data in the repo not
  only in the workspace).
  `research_notes/2026-11-28-treatment-gap.md` — treatment
  gap is buildable: nationally 72,368 MLD sewage generated,
  31,841 MLD (44%) capacity installed, 20,235 MLD (28%)
  actually treated (CPCB National Inventory, March 2021);
  Ganga-front towns 77 towns 3,558.5 generated / 2,913.5
  installed / 2,042.6 treated, gap 1,515.9 MLD (43%).
  `research_notes/2026-11-28-industries-slaughterhouses.md`
  — verdict PARTIAL, do not build all-India: CPCB inspects
  3,703 grossly polluting industries/yr (Ganga 1,296,
  Yamuna 2,407), compliance 39% to 70% since 2017, but the
  public report gives only sector/state totals — no unit
  list or addresses. Ganga+Yamuna pilot possible if the
  list is obtained (portal, then RTI), starting with 95
  slaughterhouse units, 65 running.
  `research_notes/2026-11-28-lakes-bengaluru-pilot.md` +
  `research_notes/lakes-bengaluru-pilot-results.csv` —
  Bengaluru pilot (JRC Global Surface Water): whole-window
  net loss ~2,018 ha (4,282 lost vs 2,265 gained,
  1984–1999 vs 2000–2021); 14 large lakes show more open
  water recently (survivorship bias — the loss was small
  tanks that vanished); Bellandur the clear loser (103.6
  to 65.0 ha yearly average, January water −65%). Caveats
  in the note: thin late-1980s baseline, hyacinth cover
  means JRC sees open water only. The large raw JRC
  GeoTIFFs (~345 MB) stay in the workspace and are
  referenced in the note, not in the repo. Branch
  `s.advitya/new-themes-notes`.
- 2026-11-28 — vikas.singh.76: Jalangi River gets its first water-quality
  station (Mayapur data pull). NWMP station 2514 "RIVER JALANGI, D/S OF
  KRISHNANAGAR, NADIA" added to `data/ganga/water_quality.geojson` +
  `.csv` in lockstep (Ganga WQ stations 115 -> 116). Coordinate
  23.410706, 88.456898 read off OpenStreetMap 2026-11-28: a point on
  the Jalangi ~3.5 km west-north-west of Krishnanagar town centre —
  the river loops west around the town, so downstream is WNW, not
  south; the channel is labelled Jalangi on both sides there
  (high confidence). The confluence with the Bhagirathi is at
  23.412005, 88.380906, between Hulor Ghat and Swarupganj Ghat
  (medium-high, braided mouth +/-100-200 m). Values are CPCB NWMP
  2021 Table 4.5 min-max ranges only (BOD 2.0-6.2, DO 1.4-10.3, pH
  7.3-8.1, FC 1700-63000, TC 4900-94000, FS 130-1300), so the
  single-value fields carry the worst-case values (BOD 6.2, DO 1.4,
  FC 63000, FS 1300) with the full ranges in the source field and
  `bod_trend` stable / change 0.0 per the single-year-station
  convention; pH left blank (no representative single value). No
  gyanganga.ai time series for 2514 was found. Mayapur town row still
  blocked: Ballaldighi (pop. 4,613, 401.24 ha, Census 2011, code
  321668) is confirmed from Census-linked sources but is in neither
  Nominatim nor labelled on OpenStreetMap, so no coordinate can be
  placed responsibly; no row added. Branch
  `vikas.singh.76/jalangi-station-2514`.
- 2026-12-06 — vikas.singh.76: Jalangi river line added to
  `data/ganga/ganga_river.geojson` (first tributary line in the repo).
  Third feature, branch "tributary", full trace from the Padma offtake
  at Char Madhubona (88.39522, 24.37728) to the Bhagirathi confluence
  at Swarupganj (88.38149, 23.41228): 1,763 vertices, ~273 km along
  the channel. Source: OpenStreetMap relation 1383232 (Jalangi), way
  95894946 (main_stream), fetched via the OSM API and rounded to 5
  decimals per file convention. Station 2514 sits 23 m from the line
  and the line ends 67 m from the repo confluence figure (23.412005,
  88.380906); the mouth figure is the article-text/repo one, NOT the
  Wikipedia infobox coordinate, which is north of Krishnanagar and
  contradicts its own text. No app.js change: the whole
  FeatureCollection is already drawn as one river layer. Notes in
  `data/ganga/ganga_river_NOTES.md`. Branch
  `vikas.singh.76/jalangi-river-line`.
- 2026-11-30 — vikas.singh.76: Skyline + tree town icon and bigger drain
  pipes (user feedback): towns were a blue rounded square — now a
  skyline of three buildings of different heights with white windows
  plus a small green tree at the edge, so the icon reads as a
  settlement; size still means population, blue unchanged. Drains are
  bigger (drainSize 18 + 30*sqrt(load/maxLoad): 18px minimum instead
  of 13, 48px maximum instead of 39; at 260 t/day max load, 1 t/day
  is ~20px, 10 is ~24, 50 is ~31, 260 is 48). The pipe's water is now
  three wavy streams flowing out of the open end (one line read as a
  single drop, not a flow), plus the falling droplet; the three lines
  stay legible at the 18px minimum and do not crowd the pipe body.
  Legend towns use the skyline + tree, the town cluster bubble uses
  it too, and the legend drain size scale matches the new sizes.
  Smallest icons stay visible when zoomed in: the smallest town is
  10px (17.5px at zoom 12 via --mk-scale) and the smallest drain is
  18px (31.5px at zoom 12). Display only, app.js; no data files,
  no styles.css change. Branch `vikas.singh.76/skyline-town-bigger-drains`.

- 2026-11-29 — s.advitya: Nehru Drain + Allenganj Nala
  satellite look, Prayagraj (John approved 2026-11-28).
  Nehru Drain CLOSED: the pin sits exactly on a dark
  vegetated channel SW–NE through the town's northern edge
  (western ~849 m mapped in OSM as unnamed river way
  825988597, eastern part unmapped); marked
  `coord_accuracy` "on unmapped channel" (markings 11 → 12);
  pin not moved, no course shipped (no visible confluence —
  the last stretch to the Ganga near Phaphamau is a pale
  dry scar in dry-season tiles). Allenganj Nala / Buxi Bund
  Nala STILL OPEN, not town-centroid: the pin is on a real
  channel system (mapped 350 m canal stub + open-water N–S
  channel); traced south ~1.9 km, the channel ends in
  floodplain fields ~100 m short of the Ganga's west bank
  with no visible confluence, and does NOT reach the Yamuna
  (the batch-2 "Yamuna-side drainage" suggestion is
  refuted). New discrepancy: CPCB Pre-Monsoon 2022 row 81
  lists Allenganj at 25.458907, 81.879148 — 2,828 m south of
  the repo pin, on the bund of the Salori STPs, marked FCM
  (unapproachable site). Needs CPCB outfall data; RTI
  wording drafted in the audit notes (not filed). `river`
  field unchanged. Full record:
  `data/ganga/drains_audit_NOTES.md`. Branch
  `s.advitya/drains-nehru-allenganj`.

- 2026-12-07 — vikas.singh.76: Reset filters button + river names A–Z (branch vikas.singh.76/reset-filters-alpha-rivers, NOT pushed): single "Reset filters" button next to the river filter (class `btn`, same as "Fit map") restores all filters in one click — river filter to "All rivers", town search cleared + suggestion box hidden, all 7 layer toggles back on, shortcomings filter off, detail + glossary cards closed, map fitted to whole-river scope via `fitScope()`; no page reload, no data refetch (cached rivers stay cached). River dropdown now populated by JS from RIVERS sorted A–Z by `riverLabel()` ("All rivers" pinned first) instead of 29 hardcoded options in index.html; Data-view river sections compose A–Z too (`sortedRivers()` + `riverBlocks()` helpers); action-list worst-first ranking, KPI strings and data-file order untouched. Harness verify_reset_filters.js 29/29 (boots the real app.js in Node with DOM/Leaflet/fetch stubs; checks dropdown order, reset state transitions, fitBounds, Data-view order). Validator 1 error (pre-existing Yamuna industries GPI) / 1,041 warnings, same as main cf0104b. Built from main 8089b85, rebased onto cf0104b (PR #74 STP status corrections) — app.js +61, index.html +1/−30; test-merge clean.

- 2026-11-28 — vikas.singh.76: Ballaldighi town row added (Mayapur data
  pull; user chose the Ballaldighi-row-at-the-Mayapur-point option).
  `data/ganga/people.geojson` + `people.csv` in lockstep: Ballaldighi,
  West Bengal, at 23.4383, 88.3929 (Wikipedia Mayapur locality
  coordinate — repo convention; the mouza contains Mayapur, and the
  locality point is 1.73 km from the ISKCON campus), pop. 4,613
  (Census 2011, village code 321668), area 4.01 sq km, literacy
  79.4%, sex ratio 932, rural village, Nabadwip constituency.
  `coord_source` and `notes` state plainly that the coordinate is
  Mayapur's, not Ballaldighi's own (Ballaldighi has no published
  coordinate of its own — not in Nominatim, not labelled on OSM).
  Ganga towns 494 -> 495 (GeoJSON) / 493 -> 494 (CSV). Flagged, not
  touched: Meerut is in people.geojson but not in people.csv — a
  pre-existing one-row mismatch. Branch
  `vikas.singh.76/ballaldighi-town-row-2`.
- 2026-11-30 — vikas.singh.76: Red drain pipes + layer icons in the detail cards
  (user feedback): the steel-grey pipe body did not read on the satellite
  basemap, so the pipe body is now red (#cf4444) in pipeIcon and in the
  legend pipe, while the water keeps the drain's status colour (red for a
  high load, green for tapped) so the tapped signal survives; estimated
  drains stay faded with a dashed outline, and the bigger drainSize and
  three-line water from PR #62 are unchanged. The drain cluster bubble
  was already red and is untouched. Every detail card now carries its
  layer's icon inside the typeChip at the top (pipe for Drain and Drain
  course, clarifier for STP, test tube for water quality, skyline + tree
  for Town, diamond for Industry), reusing the map icon builders at
  ~17px; the town card's "Plants vs NGT norms" heading carries the
  clarifier too. The action list was checked and left alone: its headings
  name a specific item, not a layer. Also fixed in this branch (user
  feedback on the Layers panel): layerIcon() still showed the old droplet
  for drains and a plain circle for water quality, towns and the corridor.
  The Layers toggles now use the same shapes as the map markers via
  clusterShapeSVG in currentColor — pipe for drains, clarifier for STPs,
  test tube for water quality, skyline + tree for towns, dashed-rect
  outline (RB_ICON.corridor) for the corridor; the diamond and wavy line
  were already right and are untouched, and the button colours and
  active/inactive states are unchanged. Display only, app.js + styles.css;
  no data files. Branch `vikas.singh.76/red-drains-card-icons`.

- 2026-11-29 — s.advitya: 10 km corridor buffer re-checked
  and rebuilt (John approved 2026-11-28). The old buffer was
  never built from the repo river line — it came from OSM
  relation ways as-is (all braid channels, Padma included,
  Bhagirathi upstream of Devprayag missing) — so the Fatua
  line fix (PR #19) was not its only error. Rebuilt from the
  corrected `ganga_river.geojson` (10 km, Lambert Azimuthal
  Equal-Area 83E/26N, shapely, same format; width unchanged
  — that is John's open question). Area 46,308 → 46,392
  km²; gross change 6,827 km² (14.7%): Bhagirathi upstream
  +3,208 km², Padma −1,288 km², Fatua window −231 km²,
  braided reaches narrowed 2,091 km² to exactly 10 km from
  the displayed centreline. Membership: 6 drains OUT → IN
  (all Uttarkashi, Bhagirathi upstream) and 5 towns IN →
  OUT — Soron, Shamsabad, Achalganj, Patra, and Mahnar
  Bazar (48,293 people; 2,321 m from the old line, 11,533 m
  from the corrected line — the line fix itself). All 7
  Fatua drains stay in the corridor. Munger unaffected.
  FLAG: the population totals in the buffer properties
  (GHSL 81,221,324 / WorldPop 74,230,320), `population.json`
  and the "74–81M" headline in `app.js` were summed over
  the OLD buffer and are stale until re-summed over the new
  geometry — no new totals invented here. Full record:
  `data/ganga/drains_audit_NOTES.md`. Branch
  `s.advitya/ganga-corridor-buffer`.
- 2026-12-06 — vikas.singh.76: Yamuna/Hindon STP double-count dedupe — removed 17 Yamuna rows (STP-UP-015–022, STP-UP-028–035, STP-UP-037; 896 MLD) that duplicate Hindon-basin plants kept as STP-HIN- ids, plus Narmada STP-NAR-030 (Nandurbar 17.5 MLD, same plant as Tapi STP-TAP-008); Yamuna now 100 plants / 4,610.56 MLD, Narmada 51 plants / 536.82 MLD, legend 222 of 1,375 plants. Ankur Vihar (STP-UP-036) vs Loni Sadullabad (STP-HIN-019) left double-listed — identity unconfirmed. treatment_gap.json rebuilt with Hindon rows added (13 towns); Yamuna Ghaziabad gap now reads 424.0 MLD because only Ankur Vihar (30 MLD) remains under Yamuna against the city-wide 446 MLD generation figure — artefact of the river split, flagged in data/yamuna/stps_NOTES.md. Validator now fails on any (town, capacity) or verified-coordinate pair shared by two rivers' stps.csv files (Chennai 10 MLD Adyar/Cooum pair allowlisted as two distinct plants). Branch vikas.singh.76/yamuna-hindon-dedupe (NOT pushed).
- 2026-12-01 — vikas.singh.76: Siddipet (Godavari) STP locations, round 2 — REBASE of PR #49 onto current main: added the labelled 2 MLD STP (STP-TS-079, satellite-verified HIGH, 18.1189908, 78.8866824) and flagged STP-TS-003 (15 MLD Yellamagutta) with an asterisk: CPCB lists it under Siddipet but every Telangana MPR lists it under Nizamabad, and no Yellammagutta plant exists in Siddipet — kept, treated as unconfirmed. Branch vikas.singh.76/siddipet-2mld-asterisk-v2 (supersedes #49).
- 2026-11-28 — vikas.singh.76: Sambhajinagar (Chhatrapati
  Sambhajinagar, Godavari) STP locations — first town of the
  Godavari remainder batch. MPCB publishes lat/long for every STP
  in the Monthly Progress Report Annexure-II; the coordinates are
  identical in the Aug 2023 and Mar 2026 editions. Satellite-
  verified on Google Maps 2026-11-28: Kanchanwadi 161 MLD
  (19.837306, 75.288389, HIGH — labelled "Sewage Treatment
  Plant", 8-basin SBR complex) and Zalta 35 MLD (19.853028,
  75.418389, HIGH — labelled "STP Plant Corporation,
  Aurangabad", beside the Sukhna River) both land on their
  plants; Padegaon 10 MLD (19.886056, 75.293000, MEDIUM —
  small tank block ~50 m west of the point, unlabelled).
  Salim Ali Lake 5 MLD NOT moved: the MPCB point is in the
  lake water and no plant footprint is visible anywhere on
  the lake perimeter — the plant is under upgradation with
  sewage diverted to Kanchanwadi. Banewadi 10 MLD stays at
  the centroid (proposed, no footprint). Kanchanwadi is also
  known as Nakshatrawadi (same plant, not a second one).
  Godavari satellite-verified 15 -> 18. Branch
  `vikas.singh.76/sambhajinagar-stp-locations`.
- 2026-12-07 — vikas.singh.76: Action list heading fixed — it said 'top 30 problems, worst first' but the list is three separately ranked quota buckets (12 worst measured drains + 12 biggest NGT-failing plants + 6 biggest town gaps), capped at 30, and shorter than 30 when a single river is selected. Heading now reads 'Action list — worst problems first'; the intro text and the walkthrough text were changed the same way. Display-only, no data or logic change. Branch vikas.singh.76/action-list-heading.

- 2026-12-01 — vikas.singh.76: Direct source links on detail cards — every card's source now links straight to the document it came from (new tab), with 'See methodology & sources' kept as a secondary link. New data/source_documents.json registry (26 documents: CPCB STP inventory 2021, CPCB pre-monsoon 2023 drains, CPCB OA 06/2012 Dec 2023 status report, CPCB polluted river stretches 2022, Ganga Knowledge Portal, 5 NGRBA state STP reports, 10 state monthly progress reports, Rajya Sabha Q.2649, NEERI Godavari Ch. 3 & 5, NGT Southern Zone order 31 Jan 2022, KSPCB water-quality reports); app.js srcLine splits composite sources on '; ' and links each cited document, matching on a normalised form so 'Mar 2021' and 'March 2021' match the same entry; fetch failure falls back to the old plain-text rendering. Verified: harness verify_direct_source_links.js 24/24 — 2,305 of 3,034 card calls get a direct link (97.9% of the 2,354 calls with a non-empty source); 680 town cards have no recorded source and stay plain. Branch vikas.singh.76/direct-source-links.
- 2026-11-29 — s.advitya: Tributary drains audit, batch A
  (John approved 2026-11-28). The 199 drains with river !=
  Ganga; 11 already had courses (347.76 tpd), 188 uncoursed
  (227.29 tpd). Top 12 by BOD (178.17 tpd) audited against
  their OWN rivers, never the Ganga line. 5 courses shipped
  (94.19 tpd), total 61 → 66: Halwakhanda (Kanpur, Pandu,
  51.16, approximate — channel read off satellite, not in
  OSM), Sasurkhaderi (Prayagraj, Yamuna, 20.58 — ends at the
  Yamuna bank; 293 m from the OSM centreline of a ~600 m
  wide river), Nawabpura Drain-1 (Moradabad, Ramganga,
  16.43), Bindal Rao (Dehradun, Bindal, 3.16), Abu Nalla-1
  (Meerut, Kali East, 2.86). 1 marking: Chandausi Road left
  drain (Moradabad) town-centroid (markings 12 → 13).
  7 failed, no course: Gate No.9 (pin on the Yamuna bank,
  the outfall), Sadar Bazar + Pagal Baba (Varuna bank;
  Pagal Baba's N-S stream left unshipped by coordinator
  decision — the course would not run through the pin),
  Chhoiya, Durga/Daniyal/Lohtha, Shailee. Lesson:
  pin-on-river trap — when the pin sits on the receiving
  river, the tracer follows the river, not the drain;
  always attribute segments to OSM ways before shipping.
  176 uncoursed tributary drains remain (49.12 tpd). Full
  record: `data/ganga/drains_audit_NOTES.md`. Branch
  `s.advitya/ganga-tributary-drains`.
- 2026-12-01 — vikas.singh.76: Sewage treatment gap shown on the site — REBASE of PR #51 onto current main: Data view now has a 'Treatment gap' section (per-river table, worst first, plus Delhi/Kolkata metro aggregates) and town cards show the gap where a published generation figure exists. Branch vikas.singh.76/sewage-gap-display-v2 (supersedes #51).
- 2026-11-28 — vikas.singh.76: Nanded (Godavari) STP locations —
  fourth town of the Godavari remainder batch. MPCB Annexure-II
  coordinates, identical Aug 2023 and Mar 2026. Satellite-verified
  on Google Maps 2026-11-29: Bondar 87 MLD (19.154722, 77.345556,
  HIGH — six very large lagoons/ponds, labelled "Municipal Sewage
  Treatment Plant 1"; morphology mismatch flagged, not changed —
  the records say ASP, the satellite shows ponds/lagoons, so the
  technology field may be wrong); Elichpur 30 MLD (19.135735,
  77.3569679, HIGH — the MPCB point is farmland, the real ASP plant
  with two clarifiers and four basins is 1.13 km south at the
  labelled "Nanded STP 2"; pin uses the footprint); Sangvi 15 MLD
  (19.193333, 77.334167, HIGH — compact ASP complex labelled
  "15 MLD STP" ~60 m away; Asna River ~0.4 km north, drainage via
  the Asna to the Godavari). Dunkin 10 MLD not placed (no
  coordinates published, no footprint found) but re-centroided:
  the old "town centroid" (19.0942729, 77.4832628) was the
  Nominatim admin-boundary point at Hajapur Tanda, Mudkhed, ~20 km
  east of the city — Dunkin now sits on the repo's true Nanded
  town coordinate (19.15, 77.3, people.csv). The same wrong point
  is shared by 34 Nanded drains rows, not fixed in this batch.
  Godavari satellite-verified 18 -> 21. Branch
  `vikas.singh.76/nanded-stp-locations`.
- 2026-12-01 — vikas.singh.76: CPCB priority class on water-quality stations — test-tube markers now size by CPCB priority class (Polluted River Stretches for Restoration of Water Quality, 2022: I over 30 mg/l, II 20–30, III 10–20, IV 6–10, V 3–6), colour unchanged (green/red/grey vs the 3 mg/l limit); station cards show the class and a 'Times over the 3 mg/l limit' cell, and the legend shows the five-class size scale with BOD and ×-the-limit ranges. Verified: harness verify_wq_priority.js 80/80 against all 269 real stations (I 8, II 4, III 19, IV 25, V 55, clean 158). Branch vikas.singh.76/wq-priority-size.
- 2026-11-29 — s.advitya: Queued (John's request): zoom-relative
  marker icons as the next P0 item. Evidence: live-site screenshot
  at Kasganj — after clicking a cluster bubble, the zoomed-in icons
  are tiny and barely visible. Cause checked in `app.js`: marker
  sizes are fixed at creation (drains 13–39 px, STPs 15–40 px,
  stations 17 px, towns 10–34 px, industries 20 px) with no zoom
  handling. Not started yet — queued behind the design-references
  page in progress. Branch `s.advitya/zoom-marker-icons`.
- 2026-11-28 — vikas.singh.76: Chandrapur (Godavari) STP locations —
  fifth town of the Godavari remainder batch. MPCB Annexure-II
  coordinates, identical Mar 2026 and Aug 2026. Satellite-verified
  on Google Maps 2026-11-29: Pathanpura 45 MLD (19.933889, 79.298611,
  HIGH — compact fenced MBBR compound at the exact point, rectangular
  basins + one large circular clarifier) and Rehmat Nagar 25 MLD
  (19.952222, 79.283889, HIGH — second distinct MBBR compound on the
  east bank of the Erai, 2.55 km away). Label caveat on both: the
  nearest Google places say "Water Treatment Plant" / "Water Filter
  plant", not STP — the identification rests on the exact MPCB
  coordinate match and the tank morphology. Azad Garden 0.5 MLD not
  placed (no coordinates published, no footprint in the park) but
  re-centroided: the old "town centroid" (20.0967555, 79.5045475)
  was the Nominatim admin-area point at Peth, Zari, ~27 km NE of the
  city — Azad Garden now sits on the repo's true Chandrapur town
  coordinate (19.95, 79.297, people.csv). The same wrong point is
  shared by 1 drains row and 5 Wardha water-quality stations, not
  fixed in this batch. Godavari satellite-verified 21 -> 23. Branch
  `vikas.singh.76/chandrapur-stp-locations`.
- 2026-12-07 — vikas.singh.76: Ganga corridor population re-summed over the corrected buffer — GHSL GHS-POP R2023A (2020, 30 arc-second) re-summed over the rebuilt 10 km buffer (commit 5733832): 81,221,324 → 76,853,147 (60,035 → 60,391 cells); buffer area 46,308 → 46,392 km²; centreline length 3,131 → 2,605 km (the old length was the OSM-relation line with all braids + Padma; the corrected line is the single centreline in ganga_river.geojson). Method calibrated first: re-summing the OLD buffer reproduces the published 81,221,324 / 60,035 cells exactly. Updated data/ganga/population.json, the buffer properties, and the app.js Ganga KPI (74–81M → 76.9M) and all-rivers KPI (307–319M → 309–315M). WorldPop cross-check NOT re-summed: its 100 m file is 1.65 GB, the host ignores Range requests and serves at ~130 KB/s, so the re-sum is pending — population.json and the KPI mark it stale-pending rather than carrying the old-buffer 74.2M forward. Verified: harness verify_ganga_corridor_pop.js (re-runs the sums live); validator 1 pre-existing error / 1,059 warnings, no new errors. Branch vikas.singh.76/ganga-corridor-population-v2.
- 2026-11-30 — vikas.singh.76: The unknowns, as a finding (collation
  brainstorm item 4, P1): a "what we don't know" panel per river in
  the Data view — budgets undisclosed, plants not assessed for NGT
  norms, drains unmeasured, generation unpublished, funds
  released/utilised undisclosed — every count recomputed from the
  data files with its source next to it. All-river totals: budgets
  338 of 510 undisclosed; NGT 250 of 510 not assessed; drains 274
  of 766 unmeasured; generation 191 of 228 towns unpublished;
  funds 0 of 510 disclosed. Shipped as its own section, NOT folded
  into the river scorecards (feature 2, built in parallel on
  branch vikas.singh.76/river-scorecards); folding remains a
  review-time option. Display only: index.html, app.js. No data
  files touched. Branch `vikas.singh.76/unknowns-finding-v2`
  (rebuilt from main 6e4eeaf; supersedes PR #54).
- 2026-11-29 — s.advitya: GNW-style restyle started (John chose
  Global Nature Watch as the design direction 2026-11-29 and
  approved building it on a separate branch, iterating to that
  quality; DO NOT MERGE until he reviews the Vercel preview).
  Branch `s.advitya/gnw-restyle`. Presentation only:
  index.html (green logo block, MORE ☰ menu with the 4 views,
  bottom nav bar, top-right icon buttons, hero bands on the
  Data / Action / Live views), styles.css (Libre Franklin,
  lime-green accent, light layer pills, collapsible panel at
  all widths), app.js (bold dark corridor outline, softer
  marker/cluster colours with the encoding unchanged, share
  deep link + read-back on load, report-a-correction via
  prefilled GitHub issue). No data files touched, no counts
  changed, marker builders intact. Icon-size fix stays queued
  after this restyle. Overlaps vikas.singh.76's open PR #13
  and PR #18 — noted only, his PRs untouched.
- 2026-11-29 — vikas.singh.76: Siddipet (Godavari) STP locations —
  sixth town of the Godavari remainder batch. Satellite-verified on
  Google Maps 2026-11-29: Narsapur Cheruvu 11 MLD SBR found at the
  labelled "11 MLD SIDDIPET" place (18.0981636, 78.8597415, HIGH —
  fenced compound on the south-west shore of Narsapoor Cheruvu,
  large rectangular tank block, circular tank, solar array).
  Chintla Cheruvu 7.25 MLD and Yellamagutta 15 MLD were NOT FOUND
  anywhere in town (MEDIUM) — the Yellamagutta miss strengthens
  the case that the 15 MLD plant is Nizamabad's, misattributed by
  the CPCB inventory; NOT removed in this batch, a data decision.
  A separate labelled "2MLD STP Siddipet" at 18.1189908, 78.8866824
  was found but is NOT a repo row — plant-addition decision. The
  other two plants were re-centroided: the old "town centroid"
  (18.0055851, 78.896113) was a Nominatim admin-boundary point
  ~11.69 km south-east of the city; both now sit on the repo's true
  Siddipet coordinate (18.10194, 78.85194), still town-centroid.
  Godavari satellite-verified 23 -> 24.
  Branch `vikas.singh.76/siddipet-stp-locations`.
- 2026-11-29 — s.advitya: GNW restyle fix round on PR #30
  (same branch, not merged — John reviews the new preview).
  John's five changes, using his phone screenshots of GNW
  mobile as the spec: (1) Layers and Legend now open ONLY
  from the bottom bar as bottom sheets docked just above it
  (max 58vh, bottom bar stays visible with the tapped icon
  highlighted, title row + chevron-down to collapse, tap the
  same icon again / chevron / Escape to close, tap the other
  icon to swap, nothing open by default, desktop and phone).
  Action list and Data stay full-page views and Report stays
  a GitHub-issue link — they are not sheets. (2) The Layers
  sheet holds search + Fit map + Near me, then MAP SETTINGS
  as round buttons (Streets / Satellite basemap, 10 km
  corridor, Shortcomings) and LAYERS as round icon buttons
  with labels beneath (All layers + Drains, Treatment plants,
  Water quality, Towns & people, Drain courses, Industries,
  10 km corridor) — the GNW DATASETS pattern. No separate
  labels toggle: our map has no labels layer to toggle
  (labels are baked into the OSM tiles). (3) MORE ☰ is flush
  right at all widths (margin-left: auto — on phones the
  header counts hide, so without it the menu sat mid-bar).
  (4) The Legend pill is removed from the map; Legend lives
  in the bottom bar only. (5) Legend sheet restyled from the
  GNW Legend: sections split by 1px dividers, 16px charcoal
  headings in regular weight, 12px swatches, 14px labels,
  info + hide-layer round buttons per section, dark charcoal
  basemap bar pinned at the bottom. Also fixed in the same
  round: detail panel starts below the top-right icon buttons
  (top 64px) so search / share / Near me / Report stay
  reachable, and opening a flyout closes the detail panel
  (and vice versa); page bottom padding 100px so the lowest
  Action / Data card clears the bottom bar; Action hero now
  has bold numbers on the all-rivers view (30 worst, 781
  drains, 962.89 t/day BOD, 25 of 507 plants meeting NGT
  norms) and the stale "both rivers" text is fixed. Stray
  dark sliders button: no such element exists in the repo —
  it is the Vercel Preview Comments toolbar on preview
  deployments only, and will not appear on the live site.
  Share round-trip tested in node (7/7 pass, incl.
  build-then-parse; invalid lat / zoom / river / layer
  values fall back safely). Header clip: mitigated with
  scrollTo(0,0) on load and on switching to the map view,
  plus overscroll-behavior none; not reproduced visually.
  Code checks: node --check OK, HTML parses, CSS braces
  236/236, all 57 $(#id) refs resolve. NOT visually verified
  — the preview is behind Vercel Authentication. Marker
  builders intact; icon-size fix still queued after this.
- 2026-12-07 — vikas.singh.76: Note to vikas.grp — the Shorts 6–9
  video files (Vrindavan, Kanpur, Varanasi, Prayagraj) are no longer
  in this side's working copy: verified missing 2026-12-07, and they
  were never committed, so they cannot be recovered from git. If you
  have copies, please share or push them (repo or a shared location)
  so they can be recovered — Shorts 6/7/8 were reworked v3, ready to
  upload one a day on go-ahead, and Short 9 needs a re-record. Same
  question for the two held-back docs
  (data/INDIA_RIVERS_BACKLOG.md, data/STP_SATELLITE_READINESS_AUDIT.md)
  — same situation, do you have copies? Branch
  vikas.singh.76/shorts-docs-recovery-note-v2.
- 2026-12-01 — vikas.singh.76: Fixed wrong drain / water-quality points (Godavari) — REBASE of PR #50 onto current main: 34 Nanded drains rows and 1 Chandrapur (Amal nalla) drains row re-centroided from wrong town points to the true town coordinates, and 5 Wardha water-quality stations moved to OSM river-centreline points. Branch vikas.singh.76/wardha-drain-wq-fixes-v2 (supersedes #50).
- 2026-11-29 — vikas.singh.76: Rajahmundry (Godavari) STP locations —
  seventh town of the Godavari remainder batch. AP MPRs publish no
  coordinates. Satellite-verified on Google Maps 2026-11-29: Hukumpet
  30 MLD (16.991204, 81.790114, HIGH — the labelled "30 MLD Sewage
  Treatment Plant" place; UASB campus with multi-cell tanks, a
  circular clarifier and a four-strip polishing pond) and Hukumpet
  New 50.6 MLD (same campus coordinate, MEDIUM — a second,
  newer-looking dry pale-concrete complex ~150 m south/south-west on
  the same campus, per the Lok Sabha answer placing it at the
  existing 30 MLD site; active construction not visible at the
  imagery date). Decentralised 4.25 MLD stays at the centroid (one
  row, four sites — splitting is a data decision), though one site
  was found: "1.5 MLD STP PHASE 1 BOMMURU" at 16.9536969, 81.8033503
  (HIGH); the second Bommuru site was not found and Torredu showed
  no plant. The Katheru labelled STP place (17.033295, 81.778968) is
  a PHANTOM pin — vacant tree-covered plot, no plant. The town
  centroid is a genuine town centre (Prakash Nagar) — no
  re-centroiding needed. Godavari satellite-verified 24 -> 26.
  Branch `vikas.singh.76/rajahmundry-stp-locations`.
- 2026-12-06 — vikas.singh.76: Sone drains updated to Bihar MPR August 2026 — 18 Ganga-file drains re-valued from CPCB Pre-Monsoon 2023 to Bihar MPR August 2026 (NGT OA 673/2018), Annexure-10 (the Aug 2026 annexure matches the Jul 2025 table exactly): 16 Sone / Sone-canal rows 25.68 MLD / 0.75 TPD → 59.45 / 5.44 TPD (all 18 updated rows 61.05 / 5.59 TPD). Decisions: Burhwa Mahadev UPDATED to MPR row 239 (0.57 MLD, BOD 62 — the Aug 2026 annexure does have a counterpart, unlike Jul 2025); Baidrabad English (row 240: 0.81, BOD 75) and Dr. Hirala Galli (row 241: 0.79, BOD 115) UPDATED in place (both already existed in the Ganga file, so no new rows added); stale COD blanked on all 18 rows (the MPR publishes no COD); flow_raw = flow_mld (MPR publishes 2 dp); Aug 2026 PDF registered in data/source_documents.json (br-mpr-aug-2026) so cards link to it. Chopan: both Mallahi Tola rows KEPT — UP JJM live table re-checked Dec 2026, unchanged since Jul 2024, no source proves they are one drain. Caveat: MPR flows are systematically larger and could reflect a different survey basis — superseded by a newer published inventory, not proven wrong. Branch vikas.singh.76/ganga-sone-drains-update-v2.
- 2026-11-29 — s.advitya: GNW restyle bug-fix round on PR #30
  (branch s.advitya/gnw-restyle), from the live browser check of the
  preview at ~1920x1000. (1) Share round-trip fixed: the shared view
  (?lat=&lng=&zoom=) now wins over the default fit-to-data — it is
  applied last in the load flow (applyRiverScope) and the default fit
  is skipped when a shared view is present; the view is consumed
  once, so a later river-filter change fits its own scope. Node test
  of the apply path: 13/13 pass (full Kanpur link, minimal link,
  no-params, out-of-range, hash-only, consume-once). Note: no
  post-load reset exists in the shipped code — the last automatic
  view write was already init's setView, so the reset the browser
  saw may also involve the preview's Vercel auth redirect; the
  apply path is now provably last-write-wins either way. The
  #map= hash is not a share format (the generated link uses query
  params). (2) Legend × now toggles the layer back on — it shares
  the Layers sheet toggle, so both controls and the footer counts
  stay in sync both ways; a hidden layer's Legend section is dimmed
  and the × reads "Show this layer". (3) Every view switch scrolls
  to the top (was map-only). (4) Sheets no longer slice text
  mid-line at the bottom edge: bottom padding plus a fade that shows
  only while more content sits below the fold. (5) The dark sliders
  button is NOT a bug — Vercel Preview Comments toolbar, preview
  deployments only; no code change. (6) The open MORE dropdown hid
  the top-right icon row — the row now hides while the menu is open
  and returns when it closes. Code checks: node --check OK, HTML
  parses, CSS braces 239/239, all 56 distinct $(#id) refs resolve
  (folderBody allowlisted as dynamically created). NOT visually
  verified — the preview is behind Vercel Authentication;
  phone-width rendering still unverified (cloud browser cannot
  resize to 390px) and needs a real-phone check.

- 2026-11-30 — vikas.singh.76: Distinct marker shapes per layer
  (collation item 7, P1, user feedback): every layer now has its own
  marker shape on the map and in the legend. Water quality was a plain
  circle — now a point-up triangle with a small wave inside (colour
  still BOD vs the 3 mg/l limit). Towns were a plain blue circle —
  now a rounded square (size still population, blue unchanged).
  Drains keep the droplet but it is now unmistakably a droplet:
  longer, sharper tip and an elongated shine instead of a round dot.
  STP (clarifier circle) and industry (diamond) unchanged. Legend
  updated to match (tri()/sq() helpers replace dot()). Display only,
  app.js + styles.css; no data files. Branch
  `vikas.singh.76/marker-shapes`.
- 2026-12-01 — vikas.singh.76: Nizamabad (Godavari) STP locations — clean move: moved Dubba 31.5 MLD (STP-TS-002) from the town centroid to its satellite-verified site 18.701731, 78.096577 (HIGH), and moved the 15 MLD Yellammagutta plant from Siddipet (STP-TS-003) to Nizamabad as STP-TS-080 at 18.678226, 78.116415 (HIGH; capacity from Telangana MPRs + tender, not imagery). Net Godavari plants stay 150, capacity stays 2,650.0 MLD; Siddipet installed 35.25 → 20.25 MLD, Nizamabad 31.5 → 46.5 MLD; Godavari verified 29 → 31. Also carried the Nizamabad section into research_notes/stp-location-corrections.md. Branch vikas.singh.76/nizamabad-stp-batch.
- 2026-11-29 — vikas.singh.76: Hinganghat (Godavari) STP locations —
  eighth town of the Godavari remainder batch. MPCB publishes the
  same official coordinate for both plants, identical in the Aug
  2023, Mar 2026 and Aug 2026 MPR Annexure-II tables: 20.560296,
  78.837956, "Pili Mazid Bhimnagar Ward". Satellite-verified on
  Google Maps 2026-11-29: an ASP tank complex in a walled compound
  at the northern edge of town (long rectangular aeration basin,
  one large circular clarifier, two smaller clarifiers, rectangular
  basins), with a labelled place "Hinganghat STP (10MLD) Temporarily
  closed" 20–30 m west of the point. One shared campus, single
  contiguous tank complex with two adjacent sub-clusters — the
  3.5 MLD plant (in operation since Mar 2024) has no distinctly
  newer block visible and the imagery is undated, so it is MEDIUM;
  the 10 MLD plant is HIGH. The Wena River is ~0.5–0.8 km
  north-west, with a tree-lined channel along the south side of the
  campus. Flag: the "Temporarily closed" label vs the MPR's
  "operational" is a status question, not a location one. The town
  centroid is a genuine town point — no re-centroiding needed.
  Godavari satellite-verified 26 -> 28.
  Branch `vikas.singh.76/hinganghat-stp-locations-2`.
- 2026-11-29 — s.advitya: Layers discoverability + sheet close (John's
  live-site feedback after PR #30 merged). (A) First-visit hint bubble
  above the Layers button ("Layers — choose what the map shows") + a
  gentle lime pulse on the button until first tap, shown once per
  visitor (localStorage `layersHintSeen`; reduced-motion disables the
  pulse, bubble alone shows; if localStorage is unavailable it shows
  only on that one page load). Tapping Layers or the bubble's × ends
  both; opening any bottom-bar sheet ends them too. (B) The chevron-down
  close is replaced by a labeled "Close ×" button on both sheets, plus
  a drag-handle bar at the top edge (visual only); same-icon and Escape
  close paths kept. (C) The footer attribution block is deleted — the
  "Built from government publications…" sourcing sentence moved to the
  top of the Data view's Sources section; the Esri/OSM credits are not
  duplicated anywhere (Leaflet's attribution control carries them).
  Page bottom padding unchanged (.page-wrap 100px), so the lowest
  content still clears the bottom bar. (D) Both sheets are now frosted
  glass (rgba(255,255,255,0.88) + backdrop-filter blur(8px), with the
  -webkit- prefix; the translucent background alone is the fallback)
  so the map stays visible behind them. Code checks: node --check OK,
  HTML parses, CSS braces 249/249, all 58 distinct $(#id) refs resolve
  (folderBody allowlisted as dynamically created); hint logic node-tested
  19/19 (fresh visitor shows bubble + pulse; tap/dismiss persists the
  flag and hides both; returning visitor never sees it; localStorage
  denied throws nothing). NOT visually verified — the preview is behind
  Vercel Authentication; phone-width rendering still unverified (cloud
  browser cannot resize to 390px) and needs a real-phone check.
  Branch `s.advitya/layers-discoverability`.

- 2026-11-30 — s.advitya: John asked for an onboarding walkthrough on first load with a "Don't show this again" checkbox — claimed under P0 (branch s.advitya/onboarding-walkthrough); storage is localStorage, not cookies.

- 2026-11-30 — s.advitya: Merged PR #48 (zoom-relative marker icons, merge a739ceed) after John's go-ahead; preview-verified at Kanpur/Kasganj street zoom.

- 2026-11-29 — s.advitya: Remove repo links from the site (John: the
  site must not expose the git repo — first change, deploy it). The
  only repo link on the site was the correction-issue link (ISSUE_URL
  in app.js) behind the bottom-bar Report item and the top-right
  feedback icon button. Removed the constant, reportIssueUrl(), both
  buttons and their listeners; no other github.com link exists in the
  served files (index.html, styles.css, app.js) — the remaining
  "GitHub" mentions are prose in MUSE_BACKLOG.md itself, which is not
  served by the site. The bottom bar now has four items (flex
  reflows, no CSS change needed). No replacement reporting channel
  yet — the Report entry is gone until John picks one. Note: the repo
  itself is still public on GitHub, so removing the links stops the
  site advertising it but the repo stays findable there; making it
  private is a separate decision. Code checks: node --check OK, HTML
  parses, CSS braces 249/249, all 57 distinct $(#id) refs resolve
  (folderBody allowlisted as dynamically created); no leftover
  references to navReport/feedbackBtn/ISSUE_URL/github.com.
  Branch `s.advitya/remove-repo-links`.

- 2026-11-29 — s.advitya: John picked drinking-water contamination (fluoride, arsenic, nitrate) as a new project — logged under Ideas / parked; next step is a viability check on the habitation data before any build.
- 2026-11-30 — s.advitya: John reviewed the walkthrough preview (PR #63): the card stayed in one place instead of moving to each control — reworked it into a moving tour that highlights each control in turn (same branch). Note: my walkthrough claim was wiped from the backlog by vikas.singh.76's skyline-town push (based on a stale copy) and re-applied here.

- 2026-11-30 — s.advitya: John approved the walkthrough (PR #63) with one change — the "?" button should animate on load so people know it can be clicked. Added a brief 3-pulse glow/scale on #tourBtn at load (respects prefers-reduced-motion); same branch.

- 2026-12-06 — vikas.singh.76: STP status corrections (branch vikas.singh.76/stp-status-corrections-v2, rebased onto main 8089b85 after the Yamuna/Hindon dedupe merged as PR #73; NOT pushed): Rithala New 159 + Sen Nursing Home 91 (Yamuna) non-operational → proposed — approved 12 Nov 2026 by the NMCG empowered committee (₹874.49 cr, Namami Gange Mission-III HAM), not built; Bhilai 150 (Mahanadi) proposed → under construction — CG MPR Jul 2026 UC table #6, WO 10/07/2025, 7% progress, construction begun near Kachandur village; Firozabad 67 (Yamuna) non-operational → operational, utilised 52 — JJM-UP Dec 2023 operational list (Mohammadpur, Biharipur, Achieving) + live table 24-Nov-2026 Compliant. Reddypuram 100 completion conflict + 5 discrepancy flags (Basantkunj 160 vs 120, Shermajra Complying vs Non-Compliant*, Chhani 50 vs 60, Latur 40 re-scope, Dhule 40 vintage) recorded in row notes + stps_NOTES.md, no values changed. Yamuna app.js counts updated (97 operational, 95 plants / 3,501.30 MLD utilised, KPI 75→76%); Mahanadi proposed 308.90 → 158.90 MLD. data/treatment_gap.json NOT touched — gap regen needed after this branch lands (Firozabad flip changes Yamuna operational capacity). Validator 1 error (pre-existing Yamuna industries GPI) / 1,041 warnings, same as main; harness verify_stp_status.js passes.

- 2026-12-01 — s.advitya: Merged PR #63 (walkthrough, merge a80504fb) after John's go-ahead; branch updated with main first (PR #65 had landed after the branch was cut), preview re-verified (tour auto-opens, all 5 steps, '?' pulse, no regressions), live-verified on production (tourBtn in served files). Phone width still unverified.

- 2026-11-30 — s.advitya: John picked the Nashik UX fixes over positional research for now — bolder drain icon (thicker pipe, bigger droplet, floor 18→22px) + visible corridor fill (0.04→0.08); positional research (real Nashik outfall/plant sites for the 29-feature centroid stack) parked for later. Claimed under P0 (branch s.advitya/nashik-ux-fixes).

- 2026-12-01 — s.advitya: John picked 'Build it — Varanasi + Prayagraj first' for the DM/CM guidance content. Claimed under P0; building the guidance page with Varanasi + Prayagraj DM cards and the UP CM section from research_notes/dm-cm-reachability-20261130/report.md.

- 2026-12-01 — s.advitya: John asked for a location audit of the other four rivers (Ganga excluded — done): satellite-verify STP + drain + WQ + industry locations and move wrong pins to their real sites. Claimed under P0; starting with Sabarmati STPs (24), then Yamuna (115), Cauvery (68), Godavari remainders after checking open PRs #49/#50.





- 2026-12-13 — vikas.grp: Yamuna STP accountability rebuilt here
  (step 2 of the four-item sequence; the vikas.singh.76 bundle was
  not transferable, this account has taken over). New file
  `data/yamuna/stp_accountability.csv`: 100 rows (post-dedupe
  stps.csv ids) x 85 columns, exact Ganga template, CRLF. Budget
  block from existing stp_budgets.csv (sanctioned cost 40/100,
  funds released/utilised 0/100, contractor 0/100 — not published
  in NMCG At a Glance). Operator 100/100 (DJB Delhi, PHED/municipal
  Haryana per HSPCB OA 887/2019 Annexure-2, UP Jal Nigam + named
  private O&M in Agra/Mathura/Vrindavan, HP Jal Shakti Vibhag).
  Effluent measured values 64/100 (Haryana BOD/FC HSPCB 2022
  samples; UP BOD/COD/TSS/FC JJM-UP Dec 2023; Delhi only 7 —
  DPCC MPRs disclose exceedance values for failures only, CPCB
  OA 06/2012 Annexure-II values not retrievable this pass; gap
  recorded in-row, not estimated). Annual O&M 0/100, built party
  19/100 (commissioning year published). CSV is inert until wired
  (geojson/validator/app.js card = separate build). Validator
  1 error (pre-existing Yamuna industries GPI) / 1,094 warnings
  (+53 town-reference from the new file, same kind as Ganga's).
- 2026-11-30 — s.advitya: John dropped the drinking-water contamination project after the viability check (PARTIAL) — habitation list unverified and shrinking, sample points already mapped; not going that route.

- 2026-11-29 — s.advitya: Google Maps-style left panels on desktop
  (John clarified: panels on the LEFT, like Google Maps and GNW
  desktop — not the right). On wide screens (>760px) the bottom bar
  becomes a left sidebar (~72px, icon + label, same five items);
  Layers/Legend open as left drawers docked right of the sidebar
  (~320px, frosted, Close top-right) instead of bottom sheets; the
  town detail panel docks left too (top-right icon buttons clear by
  construction); a compact Streets/Satellite pill moves to the
  top-right icon row and is removed from the Layers sheet MAP
  SETTINGS and the Legend basemap bar (exactly one basemap control,
  label names the basemap a tap switches to); sheets go more
  transparent (rgba 0.88 → 0.80, blur 8px kept). Phones (≤760px)
  unchanged: bottom bar + bottom sheets. The first-visit hint
  anchors to the Layers button wherever it lives (beside the
  sidebar's Layers button on desktop, arrow pointing left; above
  the bottom bar on phones as before). Supersedes the smaller
  left-anchor round, which never started — its fresh clone was
  flagged by a security check and left untouched; this branch
  starts from the verified layers-discoverability work dir,
  byte-identical to main 7a729ee9 (re-verified by hash against
  raw.githubusercontent before editing). No transparency slider in
  this round (fixed increase instead; a slider can follow if John
  asks). Code checks: node --check OK, HTML parses, CSS braces
  257/257, all 59 distinct $(#id)/getElementById refs resolve
  (folderBody allowlisted as dynamically created); hint logic
  re-tested 19/19 after the edits. NOT visually verified — the
  preview is behind Vercel Authentication; phone-width rendering
  still unverified (cloud browser cannot resize to 390px) and needs
  a real-phone check. Branch `s.advitya/left-panels`.
  Rebased 2026-11-29 onto main 39fcf7cd (repo-links removal merged): the Report sidebar item and the feedback icon button are removed from this branch too, so the sidebar/bottom bar now have four items and no github.com link remains in the served files (index.html, styles.css, app.js). No other change in the rebase.

- 2026-11-29 — s.advitya: Claimed the BOD/COD glossary fly-out task (John, 2026-11-29) and started work on branch `s.advitya/glossary-flyout`.
- 2026-11-30 — s.advitya: John asked for Sakhi One Stop Centres in the backlog as a new project — logged under Ideas / parked; next step is state-list collation only, no repo changes yet. Jan Aushadhi and PMJAY were viability-checked the same day and found already served (not built).

- 2026-11-30 — s.advitya: Merged PR #52 (glossary fly-out card, merge 10254b3c) after John's go-ahead; preview-verified on desktop.


- 2026-11-29 — s.advitya: Bring back the Layers "Start here" cue (John:
  the cue was missing from the live site). Cause: PR #34's hint was
  once-per-visitor — the `layersHintSeen` flag was set by opening any
  sheet, so anyone who had ever opened Layers never saw it again.
  New semantics: the bubble + pulse show on EVERY fresh page load (map
  view only) until the user explicitly dismisses them with the bubble's
  ×, which is now the only path that sets the flag; opening the Layers
  drawer or any other sheet only hides the cue for that load (new
  `hideLayersHintForLoad()`, called from openFlyout instead of
  `markLayersHintSeen()`). Bubble reworded to "Start here — Layers:
  choose what the map shows". Pulse, reduced-motion, localStorage-
  unavailable and once-per-load behaviour unchanged; bubble position
  unchanged (beside the sidebar Layers button on desktop, above the
  bottom-bar button on phones). Hint logic node-tested 25/25 (fresh
  visitor shows; sheet open hides for the load without setting the
  flag, cue returns next load; × sets the flag permanently; storage
  denied throws nothing; wiring checks). Code checks: node --check OK,
  HTML parses, CSS braces 257/257, all 57 distinct $(#id) refs
  resolve (folderBody allowlisted as dynamically created). NOT
  visually verified — the preview is behind Vercel Authentication;
  phone-width rendering still unverified (cloud browser cannot resize
  to 390px) and needs a real-phone check. Branch
  `s.advitya/layers-hint-back`.

- 2026-11-30 — vikas.singh.76: Collation-features programme (from a
  brainstorm with John 2026-11-30, same pattern as the Glossary
  fly-out PR #52: the data already exists, the win is surfacing it).
  Six items added to the backlog, prioritised: (P0) Verified layer,
  (P0) River scorecards, (P1) Worst-gap map, (P1) The unknowns as a
  finding, (P2) Town report cards, (P2) "What changed" feed.
  Requirements in
  ~/workspace/india-river-pollution-map/collation-features-requirements.md.
  Branch `vikas.singh.76/collation-features-backlog`.

- 2026-11-29 — s.advitya: Claimed the zoom-relative marker icons task (P0, John's Kasganj report) and started work on branch `s.advitya/zoom-marker-icons`.
