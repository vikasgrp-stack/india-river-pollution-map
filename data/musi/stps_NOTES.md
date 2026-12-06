# Musi STPs — notes

## What this file is

108 sewage treatment plants in the Musi basin (all in Telangana): 44 in the
Hyderabad/GHMC metro area, 5 in downstream Musi towns (Vikarabad, Miryalaguda
×2, Suryapet ×2, Devarakonda, Nalgonda ×2 — see table), 3 under construction
from the state's Annex-II list, 39 AMRUT 2.0 HAM plants under construction in
the GHMC–ORR area, and 16 SBM 2.0 proposed plants in Musi-corridor ULBs.
Total designed capacity **2,971.76 MLD**; operational capacity **1,879.46 MLD**
(47 plants); under construction **1,027.45 MLD** (42 plants); proposed
**52.85 MLD** (17 plants); not in operation **12.00 MLD** (2 plants).
Utilised **1,364.44 MLD** (72.7% of the 1,876.96 MLD of assessed operational
capacity — 46 of 47 operational plants have a utilisation figure; Amber
Cheruvu, Pragatinagar 2.5 MLD has none).

| Group | Plants | Capacity (MLD) | Utilised (MLD) |
|---|---:|---:|---:|
| Hyderabad/GHMC metro, operational (incl. 4 trial-run plants) | 43 | 1,833.30 | 1,344.94 |
| Hyderabad/GHMC metro, not in operation (Krishnakanth Park) | 1 | 0.50 | — |
| Downstream towns, operational (Vikarabad 13, Suryapet 10, Devarakonda 1.5, Nalgonda 17.16) | 4 | 41.66 | 19.50 |
| Miryalaguda Thallagadda, not in operation | 1 | 11.50 | — |
| Under construction, MPR Annex-II (Attapur-2 40, Miryalaguda Ramnagar 5.45, Suryapet Nalla Cheruvu 10) | 3 | 55.45 | — |
| Under construction, AMRUT 2.0 HAM (39 STPs, GHMC–ORR) | 39 | 972.00 | — |
| Proposed, Nalgonda Arjalabavi MBBR | 1 | 2.55 | — |
| Proposed, SBM 2.0 (16 ULB rows) | 16 | 50.30 | — |
| **Total** | **108** | **2,971.76** | **1,364.44** |

Reconciliation against the state totals in the same source (Telangana MPR,
Jun 2025–Feb 2026, Annex-I: 61 STPs, 2,023.26 MLD, utilised 1,418.19 MLD):
the 12 Musi-excluded plants in that annexure (Karimnagar, Nizamabad ×2,
Siddipet ×2, Gajwel ×4, Warangal ×2, Nagar Kurnool) sum to 131.80 MLD
capacity and 53.75 MLD utilised; 1,891.46 + 131.80 = 2,023.26 and
1,364.44 + 53.75 = 1,418.19. The subset reconciles exactly.

## Sources

- Telangana Monthly Progress Report in NGT OA 673/2018, Jun 2025–Feb 2026
  (NMCG), https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/47_Telangana%20-%20MPR%20Februay%202026.pdf —
  the primary source for capacity, utilisation, status and the state's own
  compliance flag. File: `raw/telangana_mpr_feb2026.pdf` (+ `.txt`).
  Annex-I (pp. 17–18): 61 existing STPs. Annex-II (p. 19): 5 under-construction
  STPs (77.75 MLD). Annex-III (pp. 21–26): 39 AMRUT 2.0 HAM STPs (972 MLD)
  and 115 SBM 2.0 proposed STPs (455 MLD, 101 ULBs). Name↔capacity pairing
  for the Annex-III HAM table was verified word-by-word from
  `pdftotext -bbox` row coordinates (the plain-text extraction scrambles the
  two columns); the 39 capacities sum to exactly 972.00, the printed total.
  State headline figures from the same report: sewage generation 2,752.52 MLD;
  61 existing STPs / 2,023.26 MLD; utilisation 1,418.19 MLD; 57 complying,
  4 in trial run; gap 729.26 MLD; 16 AMRUT 2.0 STPs (170.30 MLD) recently
  taken up; 154 proposed STPs / 1,427 MLD in total.
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021, Telangana
  annexure (pp. 159–161) — technology, commissioning year, 2021 utilisation
  and Complying / Partially Complying / Under Maintenance flags for the
  pre-2021 plants. File: `raw/cpcb_inventory_2021.pdf` (+ `.txt`). State
  headline figures: sewage generation 2,660 MLD; 37 STPs / 901 MLD installed
  (842 operational, 706 utilised, 637 complied); 24 MLD non-operational,
  35 MLD under construction.
- Telangana MPR, Jul–Aug 2024 (NMCG) — used to cross-check the Annex-I list
  and to pin towns to the non-GHMC plants (the Feb 2026 Annex-I gives
  locations only). File: `raw/telangana_mpr_julaug2024.pdf` (+ `.txt`).
  Earlier MPRs (Jun–Aug 2023, Sep–Dec 2023, Jan–Mar 2023, Mar–May 2021) were
  used via search results for the same town mapping (Gajwel, Warangal,
  Suryapet, Nalgonda, Vikarabad).
- Nalgonda Municipality FSTP presentation
  (nalgondamunicipality.telangana.gov.in) — Nalgonda STP (WSP) 17.16 MLD,
  core area completed; STP (MBBR) 2.55 MLD, not grounded.
- Telangana Tribune, Mar 2024 — Peddacheruvu 17.5 MLD, Rs 74.81 crore;
  Nallacheruvu-I 86.5 MLD (SBR), both inaugurated Mar 2024.
- The Water Digest — Nagole 320 MLD SBR ready for commissioning; 31 new STPs
  1,259.50 MLD, Rs 3,866.41 crore; Package-II (Nagole 320, two Attapur,
  Kokapet 15, Mir Alam Tank 41.5; 480.50 MLD) Rs 1,297 crore.
- Coordinates: Nominatim (OpenStreetMap), town centroids, Nov 2026; Suryapet
  cross-checked with the map geocoder (17.15349, 79.62006). See "Geocoding
  notes" below. Cache: `work/geocode_towns.json`.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **21 of 108 plants
are now plotted at their actual sites**
(`coord_accuracy: "satellite-verified"`, 1,658.50 of 1,879.46 MLD
operational, 88.2% of operational capacity; 1,735.00 MLD all-status
including 2 under-construction rows). All 21 are MEDIUM confidence:
the campus is positively identified on satellite imagery, but
co-located units within a campus are not separately attributable, so
each campus's plants share one campus-centroid point.

- **Attapur campus (17.3724, 78.4322)** — STP-MUS-004 (51 MLD SBR), STP-MUS-005 (23 MLD SBR), STP-MUS-037 (64 MLD SBR), STP-MUS-050 (40 MLD, under construction). Rectangular SBR basins in two blocks + green ponds + round clarifier on the south bank of the Musi; place pin "50 MLD Sewage Treatment Plant" lands on the centre basin block.
- **Amberpet campus (17.3837, 78.5343)** — STP-MUS-001 (339 MLD UASB), STP-MUS-036 (212.5 MLD). Very large campus (~500x400 m) on the north bank of the Musi: huge dark facultative lagoon with aerator arms, long parallel gridded UASB reactor channels, dark SBR basins. Attribution by elimination (only other huge Musi campus in this stretch) + published 2015 coord proximity + unit-signature match (339 MLD UASB: 24 reactors + facultative aerated lagoon + polishing pond).
- **Nagole campus (17.3855, 78.5755)** — STP-MUS-002 (172 MLD UASB), STP-MUS-024 (320 MLD SBR). South bank of the Musi at Nagole village, Uppal: dark lagoon with aerators + gridded UASB reactor blocks + dark SBR basins + round digester; Ramky Nagole place pin lands on the lower SBR block; TSPCB consent places the 320 MLD STP at Nagole village, Uppal Taluk.
- **Nallacheruvu campus, Uppal (17.3981, 78.5774)** — STP-MUS-003 (30 MLD), STP-MUS-022 (86.5 MLD SBR), STP-MUS-084 (36.5 MLD, under construction). Two dark lagoons with aerators + gridded blocks + dark 2x2 basin block near Nalla Cheruvu lake, Santhi Nagar; bottom strip shows long parallel channels that look like unfinished beds.
- **Mir Alam campus (17.3381, 78.4494)** — STP-MUS-007 (10 MLD), STP-MUS-026 (41.5 MLD SBR). SE edge of Mir Alam Tank beside the highway: dark rectangular basins + gridded SBR block + round tank; published 2015 coord ~300 m SW, consistent with the same site.
- **Fathenagar-I campus (17.4558, 78.4522)** — STP-MUS-030 (133 MLD SBR). Beside the Kukatpally nala: two rows of dark rectangular SBR basins + small round tank at the east end; both place pins ("133 Mld Stp"; "STP Fatehnagar") land on the basins.
- **Pedda Cheruvu campus, Nacharam (17.4237, 78.5506)** — STP-MUS-006 (10 MLD), STP-MUS-021 (17.5 MLD). NW shore of Pedda Cheruvu lake: gridded basin block + two dark rectangular basins + small round tank; TGPCB consent places the 17.5 MLD plant at HMT Nagar Colony, Nacharam.
- **Ramacheruvu campus, Mallapur (17.4317, 78.5706)** — STP-MUS-038 (30 MLD). Just north of Ramacheruvu lake: 4 dark rectangular basins (2x2) with building, complete-looking (92% complete Aug 2025; trial run in Feb 2026 MPR).
- **Rainbow Vista campus, Moosapet (17.4672, 78.4056)** — STP-MUS-039 (43.5 MLD). Compact compound (~90x160 m) at the west edge of the Rainbow Vistas Rock Gardens complex, along the adjoining road: 3-4 dark rectangular basins; attribution rests on the location adjoining the complex + the odour-complaint report, and no larger plant was found in the z15/z17 search.
- **Mullakathuva Cheruvu campus (17.4697, 78.3868)** — STP-MUS-032 (25 MLD). North shore of Mullakathuva Cheruvu: 3-4 dark rectangular basins; place pin lands ~100 m NE in trees.
- **Necklace Road campus (17.4160, 78.4645)** — STP-MUS-040 (20 MLD). West shore of Hussainsagar Lake: gridded dark basins + round tank + polishing ponds below; published/academia coords match.
- **Pattigadda campus (17.4375, 78.4785)** — STP-MUS-041 (30 MLD). On the Picket nala north of Hussainsagar: gridded dark basins + large round clarifier + green circular tank + buildings; place pin labels it a "Water Treatment Plant" but the footprint (SBR grid + clarifier) and the Picket-nala 30 MLD STP literature (A2/O BNR plant, est. 2008) match a sewage plant.

Not verified (87 plants — coords left as town centroids, reason in each row's `notes`):

- **Hyderabad lake-side small plants (no footprint found):** Durgam Cheruvu 5 + 7 (published coord lands in the lake), Saroor Nagar 2.5 (published coord in the lake), Langer House 1.2 (published coord in the lake), Safilguda 5.5 (only a small ambiguous 2-cell structure at the lake NW shore), Khajaguda 7 + Nanakramguda 4.5 (Gachibowli lakes), Patel Cheruvu 2.5, Noor Mohammad Kunta 4, Gopanapally 4.5, Amber Cheruvu 2.5, Rangadhamini Lake 5.
- **Kukatpally / NW belt (no footprint found in 2 z15 wide frames):** Khajakunta 12 + 20 (Mythrinagar lead for the 20 MLD), Miyapur Patelcheruvu 7, Vennelagadda 10, Shivalaynagar 14, Nallagandla 7 (TSPCB consent: HUDA Colony), Palapitta 7.
- **Other Hyderabad:** Miralam Tank 2 5 (NGT places it at Shivarampally, a separate site west of the tank), Kokapet 15 (pin lands on a small ambiguous 2-cell structure in a construction zone), Fatehnagar-II 20 (under construction; no separate footprint at the Fathenagar-I campus).
- **Structurally unverifiable (≤1 MLD, no frames spent):** Safilguda 0.6, JVR Park 0.5.
- **Downstream towns (no footprint found):** Vikarabad 13 (only candidate compound proved to be poultry sheds), Suryapet Pullareddy Cheruvu 10, Nalgonda WSP 17.16 (no oxidation-pond complex in two frames; Sheshammagudem west frame partly cloud-obscured), Devarakonda 1.5, Miryalaguda Thallagadda 11.5 (not in operation) + Ramnagar Bandam 5.45 (under construction), Suryapet Nalla Cheruvu 10 (under construction, MPR says 100% complete — no footprint at the Suryapet lakes).
- **Under construction, AMRUT 2.0 HAM (38):** STP-MUS-054–083, 085, 086, 088–092 — no per-plant locality or progress published; no construction footprint identified.
- **Proposed (17):** Nalgonda Arjalabavi 2.55 + 16 SBM 2.0 plants (STP-MUS-093–108) — nothing built.
- **Not in operation:** Krishnakanth Park 0.5.

Flags (data decisions for the user, not fixed in this pass):

- **Lingam Kunta 30 MLD (STP-MUS-019) has no visible footprint** — no treatment compound at either end of Lingamkunta Cheruvu or in the wider Chandanagar frame, despite the NGT/SC record placing it within the tank full level at Sy. No. 253, Chandanagar. A 30 MLD plant with no visible footprint is unusual — may be a compact/underground MBBR or the imagery may predate it.
- **Pattigadda pin label conflict:** the Google Maps pin calls the Pattigadda campus a "Water Treatment Plant"; the footprint and the Picket-nala 30 MLD STP literature say sewage. Kept as the 30 MLD STP; worth a confirm if a better source appears.
- **Amberpet attribution is by elimination + unit signature**, not a pin: the published 2015 coord (17.3750, 78.5198) is ~1.4 km west of the identified campus, in dense housing with no footprint. The campus's scale and lagoon/reactor signature match the 339 MLD UASB description; if a contradictory source surfaces, re-check.
- **Rainbow Vista 43.5 MLD compound is compact** (~90x160 m) for its capacity; attribution rests on the adjoining complex + the odour-complaint report. No larger plant was found in the search.
- **Hyderabad town centroid** (17.388786, 78.4610647) sits in dense housing near the city centre; the verified campuses are up to ~12 km away (Nagole/Nallacheruvu east, Fathenagar north). Unverified Hyderabad rows still plot on that single dot.
- **Vikarabad town centroid** (17.2702855, 77.745297) is ~2.8 km SW of the actual town centre, in farmland; the plant row stays on it per protocol (unverified).
- **Miralam Tank 2 (5 MLD) is at Shivarampally**, not the Mir Alam campus — per NGT OA 211/2024. Its Shivarampally site was not framed; one frame west of the tank could be tried in a later pass.

## Compliance: why ngt_compliant / moefcc_compliant are blank for all 108 rows

No published per-plant NGT-norm vs MoEFCC-norm grading exists for Musi-basin
STPs in the sources used, so both columns are blank throughout — never guessed.
What the sources do publish is a single "consented standards" flag, recorded
here per plant (not in the CSV):

- MPR Feb 2026 Annex-I: "Complied" for 36 of the 44 GHMC plants and "Meeting"
  for the 4 non-GHMC operational plants (Vikarabad, Suryapet Pullareddy,
  Devarakonda, Nalgonda); "Under compliance to PCB OCEMS" for
  Attapur-1 (64 MLD), Ramacheruvu (30) and Rainbow Vista (43.5) — i.e. those
  three were still being brought onto the Pollution Control Board's online
  continuous effluent monitoring system; no compliance stated ("-") for
  Necklace Road (20), Pattigadda (30), Rangadhamini Lake (5), Krishnakanth
  Park (0.5) and Amber Cheruvu, Pragatinagar (2.5).
- CPCB 2021 (older, pre-2021 plants only): "Complying" for most; "Partially
  Complying (exceeding the stipulated standards for BOD)" for Attapur Phase I
  (23 MLD), Nagole (172 MLD) and Khajaguda (7 MLD); "Under Maintenance" for
  Krishna Kanth Park (0.5 MLD). The MPR Feb 2026 "Complied" flag supersedes
  these 2021 flags for the same plants, but the 2021 partial-compliance
  findings are kept on record here.
- MPR Annex-IIIA (performance Nov 2025–Feb 2026) records a direct conflict
  for Amberpet 339 MLD: Annex-I says "Complied", but Annex-IIIA says all
  outlet parameters were within limits EXCEPT COD and BOD in Nov & Dec 2025
  and COD, BOD and F-Coli in Jan & Feb 2026 exceeded the standards. Both
  statements are recorded; the CSV carries no compliance verdict for Amberpet.

## Per-plant source notes

### Hyderabad / GHMC metro (STP-MUS-001 – STP-MUS-044)

- Amberpet 339 MLD (UASB, commissioned Sep 2009): the largest plant in the
  basin and one of Asia's largest UASB plants. MPR utilised 300.60 (CPCB 2021:
  300). Discharges to the Musi. See the Annex-IIIA conflict above.
- Nagole 172 MLD (UASB, Dec 2008): MPR utilised 166.50 (CPCB 2021: 172).
  CPCB 2021: Partially Complying (BOD). Discharges to the Musi.
- Nallacheruvu 30 MLD (UASB, Jun 2009): MPR utilised 29.6. Discharges to the Musi.
- Attapur 1, 51 MLD (SBR, 2013): MPR utilised 49.97. CPCB 2021 lists this as
  Attapur Phase II, Complying. Discharges to the Musi.
- Attapur 2, 23 MLD (SBR, 2013): MPR utilised 22.14. CPCB 2021 lists this as
  Attapur Phase I, Partially Complying (BOD). Discharges to the Musi.
- Pedda Cheruvu, Nacharam 10 MLD (EA, 2006): MPR utilised 9.79.
- Miralam Tank 1, 10 MLD and Miralam Tank 2, 5 MLD (ASP + EA, Mar 2007):
  utilised 6.17 and 4.99.
- Durgam Cheruvu 5 MLD (ASP, 2007): utilised 4.99.
- Patel Cheruvu, Nacharam 2.5 MLD (EA, 2004): utilised 2.44.
- Saroor Nagar 2.5 MLD (ASP, 2000): utilised 1.89.
- Langer House 1.2 MLD (ASP + EA, 2005): utilised 1.21 (above capacity — as
  published; likely rounding/measurement, not corrected).
- Noor Mohammad Kunta 4 MLD (ASP + EA, 2009): utilised 2.59.
- Safilguda, Malkajgiri 0.6 MLD (ASP, Jul 2001): utilised 0.60.
- Khajakunta, Metro, KKP 12 MLD (MBBR, Jul 2009): utilised 10.00.
- Khajaguda, Gachibowli 7 MLD (MBBR, 2015): utilised 7.00. CPCB 2021:
  Partially Complying (BOD).
- Nanakramguda, Gachibowli 4.5 MLD (MBBR, 2015): utilised 2.11.
- JVR Park, Nagarjuna Circle 0.5 MLD (EA, 2007): utilised 0.5.
- Lingam Kunta, BHEL 30 MLD: utilised 17.89. Technology not published in
  either source used — blank, not guessed.
- Gopanapally, SLP 4.5 MLD (MBBR): utilised 3.16. CPCB 2021 lists this as
  Gopannapally, under construction in Mar 2021; operational by Feb 2026.
- Peddacheruvu, Uppal 17.5 MLD: utilised 17.0; inaugurated Mar 2024
  (Telangana Tribune); cost Rs 74.81 crore (see stp_budgets_NOTES.md).
  Technology not published — blank.
- Nallacheruvu-I, Uppal 86.5 MLD (SBR): utilised 60.0; inaugurated Mar 2024.
- Safilguda 5.5 MLD: utilised 5.5. (Distinct from the older 0.6 MLD Safilguda
  plant above.)
- Nagole 320 MLD (SBR): utilised 123.00; "one of the country's largest STPs",
  15-acre site, serves Saidabad, Malakpet, LB Nagar, Yakutpura (The Water
  Digest). (Distinct from the older 172 MLD Nagole plant.)
- Kokapet 15 MLD: utilised 15.00; operational since ~Mar 2024 (The Water Digest).
- Miralam Site-I 41.5 MLD: utilised 18.00. (Distinct from Miralam Tank 1/2.)
- Durgam Cheruvu 7 MLD: utilised 7.0. (Distinct from the older 5 MLD plant.)
- Miyapur Patelcheruvu 7 MLD: utilised 7.0.
- Khajakunta 20 MLD: utilised 15.0. (Distinct from the older 12 MLD plant.)
- Fathenagar-I 133 MLD: utilised 102.0.
- Vennelagadda 10 MLD: utilised 8.80.
- Mullakathwa Cheruvu 25 MLD: utilised 18.00.
- Shivalaynagar 14 MLD: utilised 8.00.
- Nallagandla 7 MLD: utilised 1.50.
- Palapitta 7 MLD: utilised 6.0.
- Amberpet 212.5 MLD: utilised 160.00; MPR status "Trial run" (counted as
  operational here because it is treating 160 MLD; flagged as trial run in
  the source field). (Distinct from the older 339 MLD Amberpet plant.)
- Attapur-1 64 MLD: utilised 40.00; "Trial run"; "Under compliance to PCB
  OCEMS". (Distinct from the older 51/23 MLD Attapur plants.)
- Ramacheruvu 30 MLD: utilised 15.00; "Trial run"; "Under compliance to PCB OCEMS".
- Rainbow Vista 43.5 MLD: utilised 18.00; "Trial run"; "Under compliance to PCB OCEMS".
- Necklace Road 20 MLD: utilised 20; Working; MPR compliance not stated.
- Pattigadda 30 MLD: utilised 30; Working; MPR compliance not stated.
- Rangadhamini Lake, KKP 5 MLD: utilised 5; Working; MPR compliance not stated.
- Krishnakanth Park 0.5 MLD (EA): no utilisation or status in MPR Feb 2026;
  CPCB 2021: Non-Operational, Under Maintenance. Recorded as "not in operation".
- Amber Cheruvu, Pragatinagar 2.5 MLD (ASP): no utilisation or status in MPR
  Feb 2026; CPCB 2021 (as "Pragathi Nagar"): Operational, Complying, utilised
  2.5. Recorded as operational with utilisation blank — the Feb 2026 MPR
  reports no flow for it, so no utilisation figure is carried.

### Downstream Musi towns (STP-MUS-045 – STP-MUS-049)

- Vikarabad, Chakali Gadda, Allampally 13 MLD (MBBR, 2015): utilised 7.5.
  MPR footnote: designed for prospective-year demand; present water supply
  9.0 MLD, utilisation ~80% of supply. The Musi rises in the Ananthagiri
  hills in Vikarabad district. Reuse by golf club (CPCB 2021).
- Miryalaguda, Thallagadda 11.5 MLD (ASP): "Not Working" in MPR Feb 2026;
  motors/pumpsets were damaged, replaced, trial run under progress; sewerage
  connections proposed under AMRUT 2.0. Recorded as "not in operation" with
  utilisation blank. (The Jul–Aug 2024 MPR still showed it Working with
  utilisation 2 MLD — the breakdown postdates that report.)
- Suryapet, Pullareddy Cheruvu 10 MLD: utilised 3.0. MPR footnote: network not
  fully laid; balance sewerage connections proposed under AMRUT 2.0.
- Devarakonda, Nainoni Kunta 1.5 MLD: utilised 1.0.
- Nalgonda, Sheshammagudem WSP 17.16 MLD (WSP): utilised 9. MPR footnote:
  network and sewerage connections not fully completed; balance under
  AMRUT 2.0. This is the older WSP plant — NOT the 2.55 MLD MBBR plant below.

### Under construction, MPR Annex-II (STP-MUS-050 – STP-MUS-052)

- Attapur-2 40 MLD (GHMC): 95% work completed; target completion April 2026
  per the Feb 2026 MPR. That date had passed by Nov 2026 with no newer
  confirmation found — re-check before treating it as operational. (Distinct
  from the older Attapur 2, 23 MLD plant.)
- Miryalaguda, Ramnagar Bandam 5.45 MLD (ASP): physically completed;
  commissioning after replacement of pump sets and motors (under AMRUT 2.0);
  interconnection and gap-closing works pending; target 31-05-2026. Funded
  UIDSSMT & TUFIDC Rs 85.52 crore (see stp_budgets_NOTES.md).
- Suryapet, Nalla Cheruvu 10 MLD: 100% physical progress; STP completed,
  commissioning after power-supply connection; sewer network not fully laid,
  balance proposed under AMRUT 2.0; target 31-05-2026. Funded TUFIDC
  Rs 118.00 crore.

### Proposed (STP-MUS-053 – STP-MUS-108)

- Nalgonda, Arjalabavi MBBR 2.55 MLD: CONFLICT. CPCB 2021 lists it as under
  construction; the Nalgonda Municipality presentation (Apr 2021) says
  "STP (MBBR) = 2.55 MLD = Not Grounded". The Feb 2026 MPR lists neither it
  nor any other 2.55 MLD Nalgonda plant. Status recorded as "proposed" per
  the municipal source (a plant that was never grounded cannot be under
  construction); the CPCB 2021 reading is recorded here as the alternate.
- AMRUT 2.0 HAM, 39 STPs, 972 MLD (STP-MUS-054 – STP-MUS-092): ULBs between
  GHMC and the Outer Ring Road. Sanctioned Rs 3,849.10 crore by the APEX
  Committee; central assistance Rs 645.20 crore cleared 01-03-2024;
  G.O.Rt.No.344, MA&UD Dept, 03-08-2024; works awarded May 2025, in progress,
  24-month completion. Recorded as "under construction" on that basis. No
  per-plant progress, contractor or cost is published. Town is recorded as
  Hyderabad for all 39 (all lie in the GHMC–ORR metro area); the plant name
  carries the locality (Ameenpur, Peerzadiguda, Kapra, Narsing, Hydershahkote,
  Sangam/Bapughat, etc.). Note the MPR text variously says "38 STPs of 965 MLD"
  and the table lists 39 rows totalling 972.00 MLD; the table (39 rows, sum
  verified) is used. Press reports of the same programme say "39 new STPs,
  972 MLD, Rs 3,849.10 crore" (Metro India / Hyderabad News Hunt, 2025–26),
  consistent with the table.
- SBM 2.0, 16 rows, 50.30 MLD (STP-MUS-093 – STP-MUS-108): proposed STPs in
  Musi-corridor ULBs — Chandur 1.7, Chityal 1.9, Devarakonda 2.0, Haliya 2.0,
  Nakrekal 3.5, Nandikonda 2.0, Huzurnagar 4.5, Kodada 8.5, Neredcherla 1.8,
  Tirumalagiri 2.1, Alair 2.3, Bhongir 6.8 (2 STPs), Choutuppal 4.2, Mothkur
  2.3, Pochampally 2.2 (2 STPs), Yadavagirigutta 2.5. Bhongir and Pochampally
  are each ONE row covering two proposed plants whose individual capacities
  are not published — the row capacity is the published ULB total and the
  plant name says so; do not split the figure. Huzurnagar's "No. of STPs"
  cell is blank in the MPR table extraction; it is treated as a single STP
  (the pattern for every other single-ULB row) and this is flagged here.
  Programme status per MPR pp. 25–26: G.O.Rt.No.388 (21-08-2024) sanctioned
  Rs 3,769.34 crore for 101 ULBs; tenders invited 3 times with no bidders;
  revised sanction Rs 3,705.75 crore sought Jul 2025; expected completion
  Dec 2027 after approval. None of these is built.

## The ₹7,345 crore Musi rejuvenation project — treatment in this dataset

- The Telangana Cabinet approved Phase 1 of the Musi River Rejuvenation and
  Riverfront Development Project on 02-Jul-2026 at **Rs 7,345 crore**
  (G.O.Rt.No.664, MA&UD Dept, 09-07-2026: Rs 7,345.12 crore, excluding land
  acquisition), covering a 21 km stretch in Hyderabad — Zone-1A Himayat Sagar
  to Bapughat (9.2 km) and Zone-1B Osman Sagar to Bapughat (11.8 km). Funding:
  Asian Development Bank loan Rs 4,500 crore + state grant Rs 2,845.12 crore.
  EPC mode with project management consultancy, under the Musi Riverfront
  Development Corporation Ltd (MRDCL). Tenders were being finalised in
  Nov 2026; the CM's review (25-Nov-2026) put commencement in January 2027.
  SEIAA environmental clearance 05-Aug-2026 was challenged; on 17-Nov-2026
  the NGT (Chennai) refused to suspend it, with the next hearing 03-Dec-2026.
- **No STP in this dataset is funded by that Rs 7,345.12 crore.** The Phase 1
  scope published so far is river cleaning, river training, flood mitigation,
  retaining walls, embankments, roads, bridges, utility corridors, stormwater
  drains, trunk sewer mains and rubber dams, plus a cable-stayed bridge in the
  Osman Sagar package. Its sewage components as published are trunk sewer
  mains to intercept sewage before it enters the river (channelled to four
  nearby STPs, unnamed) and one underground STP (the first in Hyderabad, no
  capacity or site published). The Chief Secretary's 09-Jul-2026 site visit
  covered a "Narsingi STP site", but no capacity, status or cost is published
  for a Narsingi STP, so no row is created for it. The ₹7,345.12 crore figure
  therefore appears ONLY in this note and in stp_budgets_NOTES.md — not in
  any stp_budgets.csv row — because no per-STP allocation of it is published.
  The 39 AMRUT 2.0 plants and the 31-STP programme (Rs 3,866.41 crore) are
  separate, earlier programmes and must not be added to the ₹7,345 crore.
- Do not confuse the ₹7,345 crore Phase 1 with the wider 55 km / ~₹1.5 lakh
  crore Musi riverfront plan cited in the 2026–27 budget, or with the
  ₹4,700 crore DPR for trunk sewer lines along the Musi, or the ₹82.83 crore
  of proposed STPs near Osman Sagar and Himayat Sagar — all separate figures,
  none allocated per plant in any source used.

## Excluded plants (in the same sources, outside the Musi basin)

These appear in the MPR Annex-I / CPCB 2021 Telangana lists but drain to the
Godavari, Krishna or Manjira basins, not the Musi, and are NOT rows here:

- Karimnagar Municipal Corporation 38 MLD (MBBR, 2019) — Godavari basin.
- Nizamabad: Dubba 31.5 MLD and Yellammagutta 15 MLD (both MBBR, 2020).
- Siddipet: Chintla Cheruvu 7.25 MLD and Narsapur Cheruvu 11 MLD (MBBR/SBR, 2020).
- Gajwel: Rajareddy Pally 1.5, Pidichedu Road 3.5, Pandavula Chervu 0.5,
  Pragnapur (By-Pass Road) 1.25 — Manjira/Godavari basin.
- Warangal (GWMC): Ursugutta 5 MLD, Pragathinagar 15 MLD.
- Nagar Kurnool 2.3 MLD — Krishna basin.
- CPCB 2021 Godavari plants: Ramagundam 4 MLD, Malkapur 14 MLD, Bhadrachalam
  2 MLD, Mancherial 4 MLD (all non-operational oxidation ponds).
- Under-construction exclusions: Sircilla 19.1 MLD (Annex-II) and Nagar
  Kurnool 3.2 MLD (Annex-II).
- SBM 2.0 proposed exclusions in the same table: Parigi 2.1 (Vikarabad
  district, basin not established for the Musi — excluded, flagged here
  rather than assumed in), plus all Krishna/Godavari-basin ULBs.
- Khairatabad 20 MLD (SBR, 1998, CPCB 2021, discharging to Hussainsagar):
  excluded, unresolved. It appears in CPCB 2021 but in NEITHER the Jul–Aug
  2024 nor the Feb 2026 MPR Annex-I; the Feb 2026 list instead has a
  "Necklace Road 20 MLD" plant (same capacity, same Hussainsagar edge).
  It may have been renamed/relocated as Necklace Road, or closed. It is NOT
  double-counted: only Necklace Road 20 MLD is a row. If a source confirms
  Khairatabad still operates separately, add it back as its own row.

## Gaps and open items

- No per-plant NGT/MoEFCC effluent grading is published for any Musi-basin
  STP — the dataset's headline compliance split is therefore 0 meet / 0 fail /
  108 not assessed. The state's single "Complied/Meeting" flag and the CPCB
  2021 partial-compliance flags are recorded in this note instead.
- No per-plant sanctioned cost for 105 of 108 plants (see stp_budgets_NOTES.md).
- No published technology for 30 plants (all post-2021 Hyderabad plants except
  Nallacheruvu-I and Nagole 320, plus the SBM/AMRUT proposed plants).
- Utilisation is unpublished for Amber Cheruvu, Pragatinagar (2.5 MLD); the
  MPR reports no flow for it at all.
- Attapur-2 40 MLD target completion (April 2026) and the Suryapet/Miryalaguda
  31-05-2026 targets had passed by Nov 2026 with no newer status found —
  re-check before marking any of the three operational.
- The 39 AMRUT plants have no per-plant progress published; "under
  construction" rests on the MPR's "works awarded May 2025, in progress".
- SBM 2.0 plants: tenders drew no bidders three times; the programme may be
  re-scoped (revised sanction Rs 3,705.75 crore sought). Individual ULB
  capacities are the MPR's 2038-prospective-demand figures, not 2026 demand.

## Geocoding notes

- All coordinates are town centroids (coord_accuracy "town-centroid"); no
  public source gives plant-site coordinates.
- Nominatim returned same-name towns in the wrong district for Chandur
  (Nizamabad), Chityal (Jayashankar Bhupalapally), Tirumalagiri (Hyderabad),
  Alair (Nagarkurnool) and Pochampally (Peddapalli); each was re-queried with
  its district and the Musi-basin hit used (Chandur, Nalgonda 16.9794401,
  79.0584117; Chityala, Nalgonda 17.2220875, 79.1358078; Tirumalagiri, Suryapet
  17.4681198, 79.4502758; Alair mandal, Yadadri Bhuvanagiri 17.6467579,
  79.0738512; Bhoodan Pochampally 17.3485543, 78.8208604).
- Nandikonda (Nalgonda district) has no Nominatim entry: the Nalgonda town
  centroid is used as a fallback and the geocode_display_name says so.
- Suryapet: Nominatim's first hit (17.0800139, 79.792533) disagreed with the
  map geocoder (17.15349, 79.62006, CITY match, PIN 508218); the geocoder
  value is used.
- Hyderabad centroid used is the Nominatim "Hyderabad, Telangana, India"
  hit (17.3887860, 78.4610647). All 39 AMRUT plants and all GHMC plants share
  it; their localities are in the plant names.
