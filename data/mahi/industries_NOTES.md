# Mahi industries — industries.csv / industries.geojson — NOTES

Built 2026-11-28 by `build_industries.py` (reproducible; re-run it to regenerate
both files). Headers are byte-identical to `data/betwa/industries.csv`. GeoJSON
mirrors the CSV (properties = CSV columns except latitude/longitude, which live
in the geometry; `effluent_mld` is a number, or `null` when blank — as in the
Betwa GeoJSON).

## §0. Summary

- **13 rows, ALL 13 carry an effluent figure.**
- The VECL channel itself is row 1 (design average flow 145 MLD — see §1).
- The other 12 rows are named VECL members with published figures: the Nandesari
  CETP + 3 units discharging into Pumping Station-I at Dhanora (actual discharge
  figures, Feb 2010), and 8 large committed-quantity members (Reliance, GSFC,
  Sterling Gelatin, GACL, IOCL, GIPCL, GSFC Polymers, EICL).
- **Do NOT add the row figures together.** The 13 figures mix three different
  bases (design flow, actual discharge, committed quantity) and the member rows
  are a subset of the 34 committed members. Their arithmetic sum (193.67 MLD)
  is meaningless. The only valid channel-level totals are in §1–§2.
- No measured daily discharge for the channel was found anywhere — see §6.

## §1. The VECL / Effluent Channel Project (the river's core story)

Source: CPCB West Zone Office, Vadodara — "Report on Effluent Conveyance
System (M/s ECPL) for Nandesari Industrial Area and industries located near
Vadodara, Gujarat" (Feb 2010), read in full (doczz.net mirror; listed on
indiaenvironmentportal.org.in). Monitoring 18 Feb 2010.

- **Channel:** 55.30 km U-shaped brick-masonry conduit, RCC slab cover,
  commissioned 1983, gravity flow (no pumping), from the Dhanora take-off point
  near Nandesari to **J-Point in the Mahi estuary, downstream of Sarod village,
  Jambusar taluka, Bharuch district**, into the Gulf of Khambhat. Built to stop
  effluent being discharged into the Mahi near Vadodara; it runs almost parallel
  to the river. Closed-pipeline replacement was under progress in 2010.
- **Design flows (as printed — contradictory):** "design capacity (including free
  board) is 295 MLD with peak and average flow 145 MLD and 218 MLD
  respectively". Peak < average is impossible as printed; the report does not
  resolve it. The NGT joint committee report in OA 276/2022 independently states
  the channel was "designed for an average flow of 145 MLD", so **145 MLD is
  used as the VECL row's figure with the basis stated as "design average flow"**
  and the contradiction flagged in `effluent_source`. 295 MLD is the design
  capacity incl. free board.
- **Members:** 46 member industries, 34 discharging (Feb 2010). VECL's own site
  (envirochannel.in) says "more than 250 Industrial Units" today. The NGT joint
  committee reports (2022) count **37 direct members incl. 2 CETPs, which
  further serve 300+ MSME industries**.
- **Holding lagoons:** two, 18.12 MLD each (one standby), before J-Point.
- **Inlet sumps:** Dhanora — PS-I (Nandesari CETP + Deepak Nitrate + Indo Nippon
  + Ineos ABS), PS-II (GACL, GPPL, Jayant Agro-Organic, GSFC Polymers, DACL),
  RIL (IPCL) sump; Koyali Point, ~2.5 km from Dhanora — GSFC and IOCL sumps;
  along the length — Padra taluka (Vadodara) and Jambusar taluka (Bharuch)
  industries, mostly dyes/dye intermediates and pharmaceuticals.
- **Operator:** Effluent Channel Project Ltd (ECPL), incorporated 20 Nov 1999;
  renamed Vadodara Enviro Channel Ltd (VECL). Board includes GIDC as chairman.
- **VECL's own claims (envirochannel.in/services):** "more than 250 Industrial
  Units", "55 km long Channel", "successfully conveying the treated wastewater
  since last 30 years", "great potential to recycle about 20 to 30 MLD water".
  The 20–30 MLD is a recycling POTENTIAL, not a discharge figure — not used as
  `effluent_mld`.

## §2. The committed quantities — what the member figures are (and are not)

Annexure-III B of the ECPL report lists committed treated-effluent quantities
for 34 members, in **MGD** (million gallons per day), total **11.882 MGD**.
The report does not define the gallon. Indian official usage is the Imperial
gallon (4.54609 L), so **1 MGD = 4.546 MLD**; every committed-quantity row
states this conversion in `effluent_source`. If the original used US gallons,
the MLD figures would be ~17% lower — the raw MGD is preserved in the notes
below so the conversion can be re-done.

**Full Annexure-III B table (reconstructed from the report; names and quantities
in the same order — the column streams were verified by the total 11.882):**

| # | Member | Committed (MGD) | ≈ MLD | Rowed? |
|---|---|---|---|---|
| 1 | CETP Members — Nandesari Industries Association (NIA) | 0.750 | 3.41 | Yes (actual discharge 2.25 MLD used instead — see §3) |
| 2 | INEOS ABS Ltd | 0.138 | 0.63 | Yes (actual discharge 1.00 MLD used instead — see §3) |
| 3 | Gujarat Alkalies and Chemicals Ltd (GACL) | 0.733 | 3.33 | Yes |
| 4 | GSFC (Polymers Unit) | 0.175 | 0.80 | Yes |
| 5 | Diamines and Chemicals Ltd (DACL) | 0.013 | 0.06 | No — small |
| 6 | Gujarat Polybutene Pvt Ltd (GPPL) | 0.031 | 0.14 | No — small |
| 7 | Jayant Agro-Organic Ltd | 0.005 | 0.02 | No — small |
| 8 | Reliance Industries Ltd | 3.500 | 15.91 | Yes |
| 9 | Ihsedu Speciality Chemicals Pvt Ltd | 0.066 | 0.30 | No — small |
| 10 | Gujarat Industries Power Company Ltd (GIPCL) | 0.350 | 1.59 | Yes |
| 11 | Gujarat State Fertilizers & Chemicals Ltd (GSFC) | 3.000 | 13.64 | Yes |
| 12 | Indian Oil Corporation Ltd (IOCL) | 0.700 | 3.18 | Yes |
| 13 | Prasad International Pvt Ltd | 0.003 | 0.01 | No — small |
| 14 | Baroda Textile Effects Pvt Ltd (BTEPL) | 0.176 | 0.80 | No |
| 15 | Loxim Industries Ltd (Ekalbara, Padra) | 0.022 | 0.10 | No — see §5 (2022 inspection) |
| 16 | Bodal Chemicals Ltd (Unit VIII) | 0.022 | 0.10 | No — small |
| 17 | Enviro Infrastructure Co. Ltd (EICL) | 0.100 | 0.45 | Yes (second CETP) |
| 18 | Refoil Earth Pvt Ltd | 0.009 | 0.04 | No — small |
| 19 | Kabra Colours Pvt Ltd | 0.005 | 0.02 | No — small |
| 20 | Transpek Industry Ltd | 0.072 | 0.33 | No |
| 21 | Biotor Industries Ltd | 0.110 | 0.50 | No |
| 22 | S.A. Pharmachem Pvt Ltd | 0.023 | 0.10 | No — small |
| 23 | Jain Irrigation Systems Ltd | 0.066 | 0.30 | No |
| 24 | Kadillac Chemicals Pvt Ltd | 0.022 | 0.10 | No — small |
| 25 | TML Industries Ltd (Karkhadi) | 0.010 | 0.05 | No — small |
| 26 | Best Value Chem (P) Ltd | 0.004 | 0.02 | No — small |
| 27 | Sterling Gelatin | 1.138 | 5.17 | Yes |
| 28 | Mayur Dye Chem Intermediate Ltd | 0.006 | 0.03 | No — small |
| 29 | Asahi Songwon Colors Ltd | 0.073 | 0.33 | No |
| 30 | Lonsen Kiri Chemicals Industries Ltd | 0.055 | 0.25 | No |
| 31 | Kiri Dyes and Chemicals Ltd (Main Unit) | 0.066 | 0.30 | No |
| 32 | Bodal Chemicals Ltd (Unit VII) | 0.292 | 1.33 | No |
| 33 | Sterling Biotech Ltd | 0.132 | 0.60 | No (distinct from Sterling Gelatin) |
| 34 | TML Industries Ltd (Piludra) | 0.015 | 0.07 | No — small |
| | **TOTAL** | **11.882** | **≈ 54.02** | |

**Why the small members are not individually rowed:** 22 of the 34 members
commit under 1 MLD each (most under 0.35 MLD); rowing all of them would add
noise without changing the story, and their plant locations are not published.
Their figures are preserved in this table. The 12 rowed members cover the
channel's aggregate (VECL), its CETP, its PS-I contributors, and every member
committing ≥ 0.45 MLD except Bodal (Unit VII, 1.33 MLD — not rowed; see gap §6).

**Bases in the file (never blended silently):**
- VECL row: design average flow (145 MLD).
- Nandesari CETP / Deepak Nitrite / Ineos ABS / Indo Nippon: actual treated
  effluent discharged to PS-I at Dhanora, Feb 2010 (§3.1.1) — 2.25 / 1.30 /
  1.00 / 0.05 MLD, total 4.60 MLD into PS-I.
- All other member rows: committed quantity (Annexure-III B), Feb 2010.
- The rowed members' figures sum to 48.67 MLD, but that sum mixes actual and
  committed bases and covers only a subset of members — it is NOT a channel
  total and must not be quoted as one.

## §3. Per-row sourcing

| Row | Figure (MLD) | Basis / source |
|---|---|---|
| Vadodara Enviro Channel (VECL) | 145 | Design average flow — ECPL report §2.0; corroborated by NGT joint committee report OA 276/2022 ("designed for an average flow of 145 MLD"). Design capacity 295 MLD. No measured daily discharge published |
| Nandesari CETP (NIA) | 2.25 | Treated effluent discharged to PS-I, Dhanora — ECPL report §3.1.1. Design 5.5 MLD / avg inflow ~2.0 MLD (same report, 2010); later NIA training report gives design 12.5 MLD; EIA application (2019, proposal SIA/GJ/MIS/38624/2012) seeks expansion 12 → 20 MLD. Coordinates: EIA Form 1 bounded polygon 22.409262–22.411465 N, 73.097683–73.098770 E (centre used) |
| Deepak Nitrite Ltd | 1.30 | Treated effluent to PS-I — ECPL report §3.1.1. NOT in Annexure-III A/B member lists |
| Ineos ABS Ltd | 1.00 | Treated effluent to PS-I — ECPL report §3.1.1. Committed 0.138 MGD ≈ 0.63 MLD (Annexure-III B) is lower; both figures recorded. Spelled "Ineous ABS" in the report body |
| Indo Nippon Chemicals | 0.05 | Treated effluent to PS-I — ECPL report §3.1.1. NOT in Annexure-III A/B member lists |
| Reliance Industries Ltd (IPCL) | 15.91 | Committed 3.500 MGD — Annexure-III B. Own inlet sump (RIL/IPCL) at Dhanora |
| GSFC | 13.64 | Committed 3.000 MGD — Annexure-III B. Koyali Point inlet sump |
| Sterling Gelatin | 5.17 | Committed 1.138 MGD — Annexure-III B |
| GACL | 3.33 | Committed 0.733 MGD — Annexure-III B. PS-II at Dhanora |
| IOCL — Gujarat Refinery | 3.18 | Committed 0.700 MGD — Annexure-III B. Koyali Point inlet sump |
| GIPCL | 1.59 | Committed 0.350 MGD — Annexure-III B |
| GSFC Polymers Unit | 0.80 | Committed 0.175 MGD — Annexure-III B. PS-II at Dhanora; separate member from GSFC |
| EICL | 0.45 | Committed 0.100 MGD — Annexure-III B. Second "Common ETP" in the member list; plant location not published (most likely Padra/Jambusar belt). A Govt of Gujarat concept note for a final polishing CETP at Vadodara also refers to "2 Major CETPs" on the channel |

**Coordinates:** J-Point/VECL row at the Sarod village point (ECPL: J-Point is
downstream of Sarod; no published GPS for J-Point). Nandesari CETP at published
EIA polygon centre. Deepak/Indo Nippon/Ineos at the Nandesari GIDC estate
reference point (CETP coordinates — stated in `coord_status`). All other
members at the Vadodara town point (22.30, 73.19) — no plant-gate coordinates
published (Betwa convention).

## §4. What was NOT rowed, and why

- **Makarpura GIDC** — no CETP figure from an authoritative source. The only
  Makarpura CETP figure found (5,000 KLD) is from a vendor marketing page
  (ozoneindiatechnology.com), and the same page says GPCB monitoring shows
  Makarpura effluent reaching the **Vishwamitri**, not the Mahi/VECL. Not a Mahi
  discharger on the evidence available.
- **Ranoli** — no CETP or effluent figure found at all.
- **Savli Biotech Park CETP** — 320 KLD (0.32 MLD), commissioned ~Mar 2026
  (Gujarat State Biotechnology Mission Instagram, 2026-03-20). No published link
  to the Mahi or the VECL (Savli is ~35–45 km NE of Vadodara; discharge
  destination unpublished). Not rowed.
- **Dhuvaran gas-based CCPP (GSECL)** — on the estuary shore at Dhuvaran village
  (site coordinates 22°14′03.76″–09.95″ N, 72°45′30.39″–30.75″ E, per the 2010
  EAC minutes), but its environmental clearance carries the explicit condition
  "No discharge shall be made into the estuary". Water requirement 13.8 MLD is
  from the Mahi Canal/Reservoir at Kanbha — an intake, not a discharge. Not rowed.
  (The old oil/gas Dhuvaran plant was decommissioned Dec 2010.)
- **Small Annexure-III B members** — see the full table in §2; preserved there,
  not individually rowed.
- **Bodal Chemicals (Unit VII), 0.292 MGD ≈ 1.33 MLD** — the largest un-rowed
  member; left out with the other small members for consistency (its two units
  VIII + VII together commit 0.314 MGD ≈ 1.43 MLD). Flagged here so a later pass
  can add it if the file grows a "minor members" section.

## §5. Dated events — context only, NOT rows

- **Pipeline leaks (Paryavaran Suraksha Samiti, from 31 Jul 2019):** VECL's
  pipeline found leaking at many points; effluent entered farmland and ponds of
  Uber, Valipur, Nodhana, Samoj and Sarod villages (two ponds of Nodhana filled);
  GPCB Bharuch visit report 5 Aug 2019 confirmed a chemical-emergency-type
  situation. Separate Dec 2019/2020 PSS letter: leaks at Kareli, Dabka, Mujpur
  and Umaraya (Padra taluka, ~25 km from Vadodara), with Mahi COD 170 mg/l and
  DO 2.93 mg/l there. Groundwater contamination in Luna, Dudhwala, Piludara and
  Vedach (Vedech) villages reported since 2004 (counterview, 2015).
- **CPCB letter to GPCB Chairman, 17 Dec 2019** (via counterview.net, Jan 2020):
  monitoring 10 Sep 2019 at J-Point found TSS 4.24×, COD 3.51×, TDS 6.49×,
  BOD 1.75× prescribed standards; CPCB monitoring 2015–18 found VECL
  "consistently non-complied" at J-Point (COD 1.36–11.39×, BOD 2.44–5.56×,
  NH3-N 1.61–7.74×, TSS 1.06–4.43×, TDS 1.58–3.42× standards). Channel sidewall
  breached after the Vedach pumping station towards J-Point.
- **2020 J-Point sampling (PSS, private lab; sample 28 May 2020, 9:29 am; letter
  to MoEFCC Jun 2020):** COD 1,065 mg/l (norm 250), chloride 7,497 (norm 600),
  sulfate 1,473 (norm 100), NH3-N 232.96 (norm 50). Also PSS samples 6 Sep 2019
  (COD 1,976) and 13 Aug 2019 (COD 1,078). These are water-quality readings for
  the WQ worker's file — recorded here only as context with their date, NOT as
  an effluent volume.
- **NGT OA 276/2022 (Rakesh Patel vs State of Gujarat) joint committee reports:**
  J-Point sample 27 May 2022 — COD 273, BOD 37, NH3-N 20.24 mg/l. J-Point
  BOD/COD/NH3-N violated standards until Apr 2022, reduced significantly from
  May 2022 onwards (GPCB monthly sampling Jul–Sep 2022). RTOM (real-time online
  monitoring) flow meter installed at J-Point Jun 2022, plus six strategic
  locations in Zone 3; OCEMS live data shown to the committee (no published
  daily flow figure in the reports). Loxim Industries (Ekalbara, Padra) inspected
  27 May 2022 — no discharge observed during the visit.
- **Nov 2026 GPCB closure directions (dated enforcement, no volumes published):**
  Sudeep Nutrition Pvt Ltd (Sudeep Pharma subsidiary), Plot 500/24/1,3,4,5,
  Poicha (Rania), Savli taluka — closure directions under Water Act §33A, viewed
  on the GPCB portal 19 Nov 2026 after an inspection 6 Nov 2026 (damaged
  wastewater collection pipeline; treated water only to internal storm-water
  drainage; ₹1.5 lakh bank guarantee). Indo Amines Ltd, Tundav, Savli — closure
  directions 21 Jul 2026, revoked 11 Aug 2026 for three months subject to
  conditions. Poicha is on the Mahi; Tundav is in Savli taluka.
- **Meghnagar industrial area (Jhabua, MP) — upstream, not rowed:** 9–21
  agrochemical units; the Gariya Nala runs from the estate to the Anas river (a
  Mahi tributary) ~6 km away; Jhabua District Environment Plan 2025 says it
  contributes to Mahi pollution (DO, TDS, pH). No per-unit volumes published.
- **Mini river:** passes between Nandesari and the IOCL/RIL/GACL complex, meets
  the Mahi, and receives industrial and domestic wastewater downstream, mostly
  storm-water drain passed through IOCL (ECPL report §3.4). No published volume.
- **WorstPolluted.org (2005 nomination):** "an estimated 120 million litres of
  treated wastewater annually moves through this canal" — implausibly low
  (~0.33 MLD against a 145 MLD design flow) and almost certainly a wrong unit;
  NOT used.

## §6. Gaps and uncertainties

1. **No measured daily discharge for the VECL channel exists in any published
   source found.** The 145 MLD row figure is a design average flow; the 54.02 MLD
   is a committed total across 34 members (2010). A GPCB monthly-monitoring or
   OCEMS/RTOM flow figure would close this — the 2022 NGT reports confirm the
   meters exist but do not publish a flow number.
2. **All per-industry figures are Feb 2010 vintage.** No post-2010 per-industry
   volumes were found (2022 NGT reports give member counts and J-Point quality,
   not per-industry flows). Membership has changed since 2010 (46 members then;
   37 direct members in 2022; 250+ units claimed by VECL today).
3. **MGD → MLD conversion** assumes the Imperial gallon (Indian official usage);
   the report never defines the gallon. Raw MGD values are preserved in §2.
4. **EICL plant location unknown** (see §3).
5. **No plant-gate coordinates** for any member except the Nandesari CETP
   (EIA Form 1 polygon). All other members sit on the Vadodara town point or the
   Nandesari estate reference point.
6. **Bodal Chemicals Unit VII (1.33 MLD committed)** is the largest un-rowed
   member (see §4).
7. **Makarpura / Ranoli / Savli** — no Mahi-linked effluent figure found (see §4);
   the task's estate rows could not be built from published figures.
8. **Deepak Nitrite and Indo Nippon** appear in the report body (§3.1.1) but not
   in the Annexure-III A/B member lists — an inconsistency in the source, flagged
   in their rows.
9. **Ineos ABS** — report body (1.00 MLD actual) vs Annexure-III B committed
   (0.63 MLD); both figures recorded, body figure used.
10. **Proposed, not built:** the Govt of Gujarat concept note for a "Final
    Polishing Effluent Treatment Plant at Vadodara" (to treat the VECL flow
    before Gulf disposal) is a proposal — no row.

## §7. Raw sources saved

`work/industries/raw/`:
- `cpcb_letter_2019.html` — counterview.net, Jan 2020 (CPCB letter to GPCB Chairman, 17 Dec 2019)
- `jpoint_2020.html` — counterview.net, Jun 2020 (PSS letter to MoEFCC; 28 May 2020 J-Point sampling)
- `ecpl_ieportal.html` — indiaenvironmentportal.org.in listing of the ECPL report
- `ngt_2nd_report_2022.pdf` — NGT 2nd joint committee report, OA 276/2022 (17.9 MB)

Browser-verified (curl-blocked, cited by URL in the rows):
- ECPL report full text (CPCB, Feb 2010) — doczz.net mirror
  (doczz.net/doc/8916335/for-nandesari-industrial-area--industrial-complex-area-near-vadodara-gujarat;
  doczz returns 403 to curl, read via browser)
- VECL services page — envirochannel.in/services (returns 500 to curl, read via browser)
- NGT 1st joint committee report, OA 276/2022 — indiankanoon.org/doc/117513550
- NIA CETP training report (design capacity 12.5 MLD) — scribd.com/document/421120424/Nia-cetp
- Nandesari CETP EIA expansion (12 → 20 MLD) — environmentclearance.nic.in (proposal SIA/GJ/MIS/38624/2012)
- Savli Biotech Park CETP commissioning (320 KLD, Mar 2026) — instagram.com/p/DWGvLPnDFWz (GSBTM)
- Sudeep Nutrition GPCB closure direction (Nov 2026) — equitybulls.com/news/379293
- Dhuvaran CCPP EAC minutes (2010, no-discharge condition) — environmentclearance.nic.in/viewminutes.aspx?date1=11/01/2010&code=THE
