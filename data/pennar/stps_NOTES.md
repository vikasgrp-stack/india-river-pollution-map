# Pennar — STPs notes

## Headlines
21 STP rows, total capacity **205.85 MLD**: 9 operational (96.40 MLD),
1 not in operation (2.75 MLD, APTIDCO Tadipatri), 8 under construction
(38.70 MLD), 3 proposed (68.00 MLD). Utilised (operational plants only):
**32.54 MLD of 96.40 MLD = 33.8%**. MoEFCC "Complied": 4 of 21 (the four
ENC plants the Feb 2026 MPR grades "Complied" — mapped to moefcc_compliant
per the Krishna-file convention; the MPR's compliance column does not
distinguish NGT from MoEFCC, so ngt_compliant is blank throughout).
NGT compliance: 0 assessed anywhere — no NGT grade is published for any
Pennar plant.

## Primary source
AP MPR Feb 2026 (NGT OA 673/2018, NMCG), existing-STP table (ENC),
APTIDCO existing-STP table, under-construction tables (ENC + APTIDCO) and
the AMRUT 2.0 proposed-STP list. Corroborated/contrasted with CPCB
National Inventory of STPs, Mar 2021 (AP rows 30, 36-40, 60-67).
`as_of` is 2026-02 throughout (the MPR month); the 2021 inventory is the
corroborating source, never the primary for a figure that changed.

## Conflicts (newer MPR wins; the older figure is the recorded alternate)
1. **Nellore Allepuram 55 MLD utilisation**: Feb 2026 MPR 19.00 MLD vs
   Aug 2025 MPR 55.00 MLD (and Jun/Jul 2025 MPRs 55.00). A 36 MLD fall in
   six months with no explanation in the MPR. The Feb 2026 figure is used
   as the latest; the 55.00 figure is recorded here as the alternate.
   If the Feb 2026 figure is a reporting artefact, the true utilisation
   is unknowable from the sources read.
2. **Nellore Janardhan Reddy Colony commissioning**: MPR 07/2019 vs
   inventory Dec-19; utilisation 1.59 (MPR Feb 2026) vs 3.00 (inventory).
   MPR figures used.
3. **Tadipatri CP Colony 8 MLD utilisation**: 5.00 (MPR) vs 6.50
   (inventory, Oct-10 plant). MPR used.
4. **Tadipatri Yellanur 3.5 MLD utilisation**: 0.40 (MPR) vs 1.50
   (inventory). MPR used.
5. **Pulivendula capacity — the sharpest conflict**: MPR Feb 2026 says
   Rotarypuram **10.00 MLD** (utilised 4.50); the 2021 inventory says
   Pulivendula **6.50 MLD** (Jan-09, oxidation pond, utilised 2.00).
   Either the plant was upgraded from 6.5 to 10 MLD between 2021 and 2026
   or the two sources describe different plants at the same town. The
   newer MPR figure is used; the 6.5 MLD plant is the recorded alternate,
   and technology is left BLANK for this row because the oxidation-pond
   technology of the 6.5 MLD plant cannot be assumed to describe the
   10 MLD plant.

## The Anantapuramu double-count flag
Two MPR entries share the site name "Tadakaleru/Thadakaleru" at
Anantapuramu: a **10 MLD under-construction** STP (ENC table #12,
0%, due Mar-28, "Retenders to be invited", near Somaladoddi village)
and a **25 MLD proposed** STP (AMRUT 2.0 list #12, due Mar-28, "Tender
to be called"). They are rowed as two plants (STP-PEN-012, STP-PEN-019)
because the MPR lists them in two different tables with different
capacities and statuses — but they may be one scheme restated (an AMRUT
1.0 10 MLD plant superseded by an AMRUT 2.0 25 MLD proposal, or vice
versa). If they are one plant, the file overstates Anantapuramu capacity
by 10 or 25 MLD and total capacity by the same. Flagged, not resolved:
no source found distinguishes them.

## Kadapa Nanepally — rehabilitation, not a new plant
STP-PEN-011 (20 MLD) is rowed **under construction** because the Feb 2026
MPR lists it in the under-construction table at 99%, due Oct-26. It was
operational from Aug 2012 (inventory: utilised 4.00 MLD) until the Aug
2024 MPR recorded it as "redundant for Rehabilitation". Its 4.00 MLD
utilisation is NOT carried as current utilisation. The 2018 AMRUT award
for the Kadapa 20 MLD STP (see stp_budgets_NOTES.md) is the rehabilitation
scheme's contract.

## Vanished plants (not rowed — no current source)
- **Nellore Pottepalem 20 MLD**: under construction in the 2021 inventory
  (AP row 62, ASP). ABSENT from the Feb 2026 MPR entirely. Last seen 2021.
- **Nellore HUDCO 14 MLD**: under construction at 0% in the Sep 2023 MPR
  ("site issue resolved, work will be grounded"). ABSENT from the Feb 2026
  MPR entirely. Last seen Sep 2023.
Neither is rowed: a plant with no current source cannot be given a current
status. Both are recorded here so a later build can re-find them.

## APTIDCO rows
Following the Krishna file, APTIDCO housing-colony STPs are rowed as
separate plants (they are real, metered capacity, in the MPR's own
tables): Nellore x3 existing (1.60 + 1.10 + 1.20), Tadipatri x1 existing
(2.75), Kadapa x2 under construction (1.00 + 1.00), Hindupur x1 under
construction (0.70), Anantapur x1 under construction (1.25).
- The Tadipatri APTIDCO row (STP-PEN-010) prints "-" for both operational
  status and compliance in the MPR; it is recorded as "not in operation"
  (the Krishna file's value for such rows) with the dash noted. Its
  printed 1.00 MLD utilisation is carried as published, not treated as
  evidence of operation.
- The Nellore APTIDCO compliance column carries trial-run notes ("Trial
  run is in Progress") rather than a Complied grade; moefcc_compliant is
  therefore blank for STP-PEN-007/008/009, not "False".
- Kadiri's APTIDCO plant (Hindupur road-II, 0.60 MLD, under construction)
  is EXCLUDED: Kadiri town's drainage to the Pennar system is not verified
  (Kadiri is in the Papagni basin area but no source ties its drains to the
  Pennar in the material read). Recorded here, not rowed.
- Dharmavaram's APTIDCO plant (Regatipalli-II, 0.75 MLD, under
  construction, STP-PEN-018) IS rowed: Dharmavaram's drainage to the
  Pennar via the Chitravathi is verified (see people_NOTES.md), so the
  Krishna-file APTIDCO convention applies here too.

## Towns with no STP row
Proddatur (217,895) and Jammalamadugu (46,069) — the two closest towns to
the river after Tadipatri — have NO STP at any stage in any source
consulted. That absence is itself a finding, stated in analysis.json.

## Coordinates
All plants are plotted at their town centroid (Nominatim town points;
coord_accuracy "town-centroid"). No plant-mouth or plant-site coordinate
is published for any Pennar STP.
