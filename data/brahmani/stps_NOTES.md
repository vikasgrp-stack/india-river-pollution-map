# Brahmani — STPs — NOTES

Build: `work/stps/build_stps_brahmani.py` (run 2026-11-29). Outputs: `stps.csv`,
`stp_budgets.csv` — 3 rows, 3 physical plants. No GeoJSON (coordinator
assembles it). IDs use the fresh prefix `STP-BRM-001…` (`STP-BRA` was not
used — that is the Brahmaputra file; `STP-UP-###` was not reused).

## Headline numbers

| | Rows | Physical plants | Capacity (MLD) | Utilised (MLD) |
|---|---|---|---|---|
| Municipal (Rourkela 40 + Talcher 2) | 2 | 2 | 42 | 19.1 |
| Non-municipal (SAIL township 30) | 1 | 1 | 30 | — |
| **Total (all rows)** | **3** | **3** | **72** | **19.1** |

- Operational: **3 rows / 72 MLD** — every plant in the file is operational.
  There is no under-construction or proposed STP anywhere in the Brahmani
  basin in any source consulted: the Odisha MPRs state "STPs under
  Construction: Nil" and "Details of proposed STPs in the State: Nil"
  (Jul 2026 MPR §III; identical in Jun and Feb 2026).
- Under construction: **0 rows / 0 MLD**. Proposed: **0 rows / 0 MLD**.
- NGT: 0 meet / 0 fail / 3 not assessed. MoEFCC: 0 / 0 / 3. **No per-plant
  NGT/MoEFCC grade is published for any Brahmani plant**, so no grade is
  recorded anywhere. The MPR's headline "No. of Complying STPs: 12 STPs /
  No. of non-complying STPs: Nil" is a STATEWIDE count for the 12 municipal
  STPs — it is not a per-plant grade and is not inferred into the compliance
  columns (Vaigai/Cauvery/Cooum precedent). The MPR's "Compliance Status of
  STP" column in the §III table itself carries only prose ("Running
  Smoothly"), not a grade.
- Utilisation is published for **2 of 3 plants** (Rourkela 17.1 MLD, current
  MPR figure; Talcher 2 MLD, 2021-vintage — see below). SAIL utilisation is
  not published anywhere found.
- Technology is published for **all 3 plants** — but for Rourkela and Talcher
  it comes from CPCB 2021, not the 2026 MPRs (which give no technology).

## The municipal / non-municipal split — read this before using the file

The **municipal** Brahmani position is 2 plants / 42 MLD (Rourkela 40 +
Talcher 2), of which 19.1 MLD is utilised. The **SAIL Rourkela Steel Plant
township STP (30 MLD) is NOT municipal**: it is a steel-township plant, it
is NOT in the MPR's 12-STP / 373.50 MLD state list, and it must never be
added to the municipal total or to the state's 12-STP count. The 72 MLD
"all rows" total is a file total only. The same split applies to the
state context: Odisha has 12 municipal STPs / 373.50 MLD in 5 sewered
cities, utilisation 188.2 MLD, 0 under construction, 0 proposed (MPR Jul
2026 §III) — the Brahmani basin holds 1 of those 12 (Rourkela), plus the
separately-listed Talcher WWTP.

## Sources and vintage

- Odisha MPR in NGT OA 673/2018, **Jul 2026** (NMCG) — primary source for
  the two municipal rows. `work/stps/raw/stps_odisha_mpr_jul2026.pdf` (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/34_Odisha -
  MPR July 2026.pdf`
- Odisha MPR in NGT OA 673/2018, **Jun 2026** (NMCG) — fetched fresh
  2026-11-29; the §III STP table, §II sewage generation and the Brahmani
  drain table are identical to Jul 2026. `work/stps/raw/stps_odisha_mpr_jun2026.pdf`
  (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/59_Odisha -
  MPR June 2026.pdf`
- Odisha MPR in NGT OA 673/2018, **Feb 2026** (NMCG) — cross-check (same STP
  table, same figures). `work/stps/raw/stps_odisha_mpr_feb2026.pdf` (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/39_Odisha -
  MPR February 2026.pdf`
- CPCB National Inventory of Sewage Treatment Plants, **Mar 2021**, Odisha
  annexure — technology, vintage utilisation and receiving-water for
  Rourkela/Talcher; the alternate state totals (see below).
  `work/stps/raw/stps_cpcb_inventory_2021.pdf` (+ `.txt`).
- Ministry of Steel (@steelminindia) Instagram post, **31 Aug 2025** — SAIL
  inauguration. `https://www.instagram.com/p/DOAtULyiW9q/`
- Newsmantra, "Sewage Treatment Plant of SAIL, Rourkela Steel Plant enters
  2nd phase of trial", **27 Jun 2025**, and "…nearing completion" — SAIL
  cost, contract, technology, trial dates.
  `https://newsmantra.in/sewage-treatment-plant-of-sail-rourkela-steel-plant-enters-2nd-phase-of-trial/`
  and `https://newsmantra.in/sewage-treatment-plant-of-sail-rourkela-steel-plant-nearing-completion/`
- SAIL RSP facilities page (sail.co.in) — ZLD target, lagoon discharge to
  the Brahmani. `https://sail.co.in/en/plants/rourkela-steel-plant/facilities`
- Sambad English (secondary reporting of a Lok Sabha reply) — NRCP
  ₹279.9 lakh / 2 MLD alternate; PIB (2021) — NRCP 5 towns ₹92.74 crore /
  50 MLD. Both recorded as alternates only, see below.
- Second-wave verification note `data/second_wave_verification/brahmani.md`
  (28 Nov 2026) — the primary briefing for this build; all of its STP
  findings were re-checked against the MPR texts above before rowing.

## Classification rule

Rourkela is **operational**: "Partly Commissioned since Feb, 2021" and
"Running Smoothly" in the MPR §III table, with O&M by WATCO from June
2022. "Partly commissioned" is the MPR's own wording for a plant that is
running but not at full commissioning — it is not "under construction"
(the MPR's under-construction count is Nil statewide). Talcher is
**operational**: CPCB 2021 lists it Operational (2018) and the 2026 MPRs
list the 2 MLD WWTP as existing capacity. SAIL is **operational**:
inaugurated 27 Aug 2025 after trial phases in Apr–Jul 2025.

## Row order

IDs run upstream → downstream (north → south by latitude): Rourkela
municipal (22.23°N) → SAIL Rourkela (22.26°N, same town, listed second as
the non-municipal plant) → Talcher (20.95°N). Both Rourkela plants precede
Talcher.

## Per-plant trace (ID order)

- **STP-BRM-001 Rourkela Ruptala–Balughat STP 40 MLD, operational.**
  MPR Jul 2026 §III table #11 (40 MLD, utilised 17.1 MLD, "Partly
  Commissioned since Feb, 2021", O&M by WATCO from June 2022, "Running
  Smoothly"); partly-commissioned table (commissioned since February 2021,
  2,768 house sewer connections, network completed, house sewer connection
  target June 2027). Identical in the Jun and Feb 2026 MPRs. Technology
  SBR comes from CPCB 2021 Odisha annexure #13 (Ruptala 40 MLD, SBR, under
  construction by OWSSB 2019) — the 2026 MPRs publish no technology, so
  the SBR label is 2021-vintage and is flagged as such; the plant's status
  and utilisation in CPCB 2021 are superseded. Rourkela sewage generation
  is 44.95 MLD (MPR §II) — the 40 MLD plant is already 4.95 MLD short of
  generation, and at 17.1 MLD utilised it treats only ~38% of what the
  city generates (42.8% of its own capacity). The plant's outlet is the
  single row in the MPR's "Characteristic of Drain falling on Brahmani
  River" table (Jun 2026: pH 7.3, BOD 3.8, COD 19.0, TSS 14.0, TC <1.8,
  FC <1.8; Jul 2026: pH 7.2, BOD 4.4, COD 28.0, TSS 13.0, TC 5,400,
  FC 1,100) — those are effluent lab values for the outlet, not a
  per-plant NGT/MoEFCC grade, so the compliance columns stay blank.
- **STP-BRM-002 SAIL Rourkela Steel Plant Township STP 30 MLD, operational.**
  MBBR, Sector-14, for the steel township. Contract June 2023 to the
  consortium M/s B. G. Patel + M/s Oasis EPC Solution Ltd (installation,
  commissioning and 5-year O&M); first trial phase Apr 2025, second trial
  phase from ~Jul 2025, commissioning expected 3rd week of July 2025
  (Newsmantra, 27 Jun 2025); inaugurated 27 Aug 2025 (Ministry of Steel
  post, 31 Aug 2025). Cost ~₹96 crore (Newsmantra; ₹96.63 crore per
  ProjectX India — see stp_budgets_NOTES.md). No utilisation figure is
  published. Whether its treated effluent reaches the Brahmani is NOT
  stated in the sources found — recorded as a gap, no discharge point
  assumed. SAIL's own facilities page says RSP targets Zero Liquid
  Discharge, with a lagoon polishing pond discharging to the Brahmani and
  a dedicated MBBR sewage treatment plant "based on ZLD concepts" — the
  lagoon is the stated Brahmani discharge, and the township STP's effluent
  is described as recycled/reused under ZLD, so attributing a Brahmani
  outfall to this STP would go beyond the sources.
- **STP-BRM-003 Talcher Mandapal WWTP 2 MLD, operational.** MPR Jul 2026
  §III: "WWTP (in Non-sewered city at Talcher) : 2 MLD", listed separately
  from the 12 STPs; "Capacity of grey water treatment in WWTP (1 no at
  Talcher) – 2 MLD". Same wording in Jun and Feb 2026. Technology WSP,
  utilisation 2 MLD and receiving water "Discharged to River Brahmani"
  come from CPCB 2021 Odisha annexure #14 (Mandapal 2 MLD, WSP,
  Operational 2018, utilised 2) — all 2021-vintage; the 2026 MPRs publish
  no utilisation or technology for this plant, so the 2 MLD utilisation is
  flagged as 2021-vintage in the source string and here. The MPR calls it
  a grey-water WWTP and CPCB calls it an operational STP discharging to
  the Brahmani; both descriptions are kept in the source string rather
  than reconciled.

## Status conflicts and alternates (kept figure / alternate)

1. **CPCB 2021 vs MPR 2026 state totals: MPR (12 STPs / 373.50 MLD,
   utilisation 188.2 MLD) used / CPCB 2021 (14 STPs / 378 MLD, operational
   capacity 55 MLD) alternate.** CPCB 2021 (state table via PIB): Odisha
   sewage generation 1,282 MLD, installed capacity 378 MLD, 14 STPs,
   operational capacity 55 MLD. Capacity roughly matches the MPR's 373.50
   MLD; the count (14 vs 12) and the operational figure differ by vintage
   — recorded here, not reconciled by fiat. The 2-plant difference is
   consistent with the Rourkela Koel Nagar 8 MLD plant (see exclusions)
   plus one other 2021 row that no longer appears in the 2026 MPRs, but
   that attribution is not proven and is not asserted.
2. **Talcher utilisation: 2 MLD (CPCB 2021) used / no figure in the 2026
   MPRs alternate.** The 2 MLD is 2021-vintage; if a newer utilisation
   figure is published, it replaces this one.
3. **Rourkela technology: SBR (CPCB 2021) used / no technology in the 2026
   MPRs alternate.** Same vintage caveat as (2).
4. **SAIL cost: ~₹96 crore (Newsmantra) used / ₹96.63 crore (ProjectX
   India) alternate.** See stp_budgets_NOTES.md.
5. **NRCP ₹279.9 lakh / 2 MLD (Lok Sabha reply via Sambad English):
   NOT used as the Brahmani STP position.** It does not match the 40 MLD
   Rourkela plant (2021) or the 2 MLD Talcher WWTP — vintage/scope unclear.
   Recorded here only so a future worker does not re-introduce it as fact.
   PIB (2021) separately says NRCP projects in 5 Odisha towns including
   Talcher totalled ₹92.74 crore with 50 MLD created — all five towns
   combined, not Brahmani alone; also not attributed to any row.

## Exclusions (checked, not included — with reasoning)

- **Rourkela Koel Nagar 8 MLD (CPCB 2021 #12: SBR, under construction by
  OWSSB 2019).** EXCLUDED, not a gap. It appears in no 2026 MPR table —
  gone, unremarked. Resurrecting the 2021 figure would present a stale
  under-construction number as a current plant. The Mahanadi file records
  the same exclusion (Rourkela is not Mahanadi basin; the plant is not
  rowed there either).
- **Angul — NO municipal STP.** Covered by FSTPs (state: 120 FSTPs /
  2.087 MLD) and grey-water management; Angul is among the 11 "lighthouse"
  ULBs for grey-water outfall intervention (MPR Jul 2026, grey-water
  section). Gap, not a row.
- **Dhenkanal — NO municipal STP.** Same FSTP/grey-water coverage; one of
  the two grey-water pilot ULBs (with Jatni) and a lighthouse ULB. Gap,
  not a row.
- **Grey-water scale-up timeline:** Dec 2028 for all 110 non-sewered ULBs
  (MPR Jul 2026). That is a programme date, not a plant — not rowed.
- **FSTPs (120 / 2.087 MLD statewide).** Faecal-sludge plants, not STPs;
  no per-town FSTP capacity for Angul/Dhenkanal is published in the MPRs
  — not rowed.
- **Other Brahmani-basin towns (Bonaigarh, Rengali, Jajpur Road,
  Pattamundai/Dharmasala, Bhuban).** No STP row for any of them in any MPR
  table or in CPCB 2021. Gaps, not rows.

## Gaps (no row — a real absence, not a miss)

- **No per-plant NGT/MoEFCC grade for any Brahmani plant** — the
  compliance columns are blank for all 3 rows by design, not by omission.
  The MPR's statewide "12 complying / Nil non-complying" is not a
  per-plant grade.
- **No funds-released/utilised figures** for any plant (see
  stp_budgets_NOTES.md); no sanctioned cost for either municipal plant.
- **SAIL utilisation unpublished**; SAIL discharge point to the Brahmani
  unverified (see per-plant trace above).
- **No technology published in the 2026 MPRs** for any plant — Rourkela
  SBR and Talcher WSP are both 2021-vintage CPCB figures.
- **Talcher utilisation is 2021-vintage** (see conflict #2).
- **Rourkela treats 17.1 of 44.95 MLD generated** — a 27.85 MLD untreated
  gap in the basin's only sewered city, before the 4.95 MLD
  capacity-vs-generation shortfall. That gap is arithmetic from published
  figures, not a measured discharge.
- **No under-construction or proposed STP in the basin** — the pipeline is
  empty (MPR: Nil / Nil statewide), so the 42 MLD municipal position is
  also the forward position unless a new project is sanctioned.

## Ganga-file check (required by the task)

No Ganga-file check was needed for overlap: the three plants are in
Odisha on the Brahmani system (Rourkela on the Koel/Sankh confluence,
Talcher on the Brahmani), and the Ganga file holds no Odisha STP rows.
The Mahanadi file explicitly excludes both Rourkela Ruptala 40 MLD
("not Mahanadi basin — on the Koel River, Brahmani basin") and Talcher
Mandapal 2 MLD ("not Mahanadi basin … Brahmani basin either way — out"),
so there is no double count between this file and the Mahanadi file.

## Geocoding caveats

- No plant-gate coordinate is published for any Brahmani STP.
  `work/stps/raw/geocode_brahmani.json` holds the lookups.
- **Rourkela 22.2309255, 84.8678705** — Nominatim city node; the
  administrative point (22.254, 84.858) is the district centroid, not used.
  Ruptala/Balughat returned no Nominatim hit, so the town centroid was
  used before the satellite pass below (STP-BRM-001 is now
  satellite-verified at 22.2154, 84.8060 — see below).
- **SAIL Sector-14 22.2554042, 84.8395870** — `locality`, not
  `town-centroid`: the Sector-14 locality node (Pani Tanki, Ring Road,
  Chhend). This is a sector proxy, not the plant gate — do not present it
  as the plant's exact location.
- **Talcher 20.9458183, 85.2111736** — Nominatim town node. Mandapal
  returned no Nominatim hit, so the town centroid is used.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **1 of 3 plants is
now plotted at its actual site** (`coord_accuracy`:
"satellite-verified", 40.00 of 72.00 MLD, 55.6% of capacity), MEDIUM
confidence: the campus is positively identified on satellite imagery.

- **Ruptala-Balughat campus (22.2154, 84.8060)** — STP-BRM-001 (40 MLD
  SBR, partly commissioned Feb 2021). Walled compound on the Brahmani's
  south bank: 4 dark rectangular SBR basins (2x2) + round tank; Google
  Maps place pin "40 MLD Sewage Treatment Plant" (22.2138, 84.8070)
  lands ~200 m SE of the basins, on the same site; the OSPCB consent to
  establish puts the 40 MLD SBR plant at Mauza R.T.U-41, Rourkela, with
  treated water discharged to the Brahmani.

Not verified (2 plants — coords left as before, reason in each row's
`notes`):
- **SAIL Rourkela Steel Plant Township STP 30 MLD (STP-BRM-002)** — no
  place pin or published site for the MBBR township plant (inaugurated
  Aug 2025). A walled construction site with one round tank sits
  immediately north of the Sector-14 oxidation ponds (22.2663, 84.8400,
  seen in a z17 frame) but no MBBR basin block is visible and the site
  identity is unconfirmed — a candidate lead for a future check, not a
  verification. The three rectangular oxidation ponds themselves are the
  older slum-sewage ponds (augmented per the SAIL EC report), not the
  new MBBR plant.
- **Talcher Mandapal WWTP 2 MLD (STP-BRM-003)** — no identifiable pond
  complex in satellite search around Talcher (z15 town frame); the area
  has many mining/industrial ponds, so attribution would be ambiguous,
  and the Mandapal locality has no published location.

Flag (data decision for the user, not fixed in this pass):
- **SAIL 30 MLD candidate site:** the walled construction site north of
  the Sector-14 oxidation ponds (22.2663, 84.8400) may be the MBBR plant
  under construction / recently built, but the imagery shows only
  earthworks and one round tank — re-check against newer imagery or a
  published site before attributing the row to it.
