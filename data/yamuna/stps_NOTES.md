# Yamuna STPs — notes

## What this file is

100 sewage treatment plants in the Yamuna basin (Delhi, Haryana,
Uttar Pradesh, Himachal Pradesh), 49 towns. Total designed capacity
**4,610.56 MLD**; operational capacity **4,269.64 MLD** (97 plants);
non-operational **90.92 MLD** (1 plant: Rithala Phase I 90.92);
proposed **250 MLD** (2 plants: Rithala New 159, Sen Nursing Home Drain Outfall 91).

## Status corrections, December 2026

- **STP-DL-NEW-001 Rithala New 159 MLD and STP-DL-NEW-002 Sen Nursing Home Drain Outfall 91 MLD: non-operational → proposed.** Both were approved 12 Nov 2026 by the NMCG empowered committee (Namami Gange Mission-III, hybrid-annuity PPP; ₹874.49 crore for the two plants together) and are not built — 'non-operational' was wrong. Geometry stays null.
- **STP-UP-039 Firozabad 67 MLD: non-operational → operational (utilised 52 MLD).** JJM-UP's STP-Operational December-2023 list records 67 MLD Mohammadpur, Biharipur, commissioned 2020, utilised 52, ASP + extended aeration, 'Achieving' (monitored 05-Dec-2023); JJM-UP's live STP table, 24-Nov-2026, still lists the 67 MLD ASP STP Firozabad as Compliant (utilised 40.30 MLD). The CPCB Mar 2021 'non-operational' was stale. Location still unverified — no footprint found; row stays at the town centroid.
- Counts after the corrections: operational 97 plants / 4,269.64 MLD, non-operational 1 plant / 90.92 MLD (Rithala Phase I), proposed 2 plants / 250 MLD. Total capacity unchanged at 4,610.56 MLD.

## Deduplication, 6 December 2026

17 plants in this file duplicated plants in `data/hindon/stps.csv`
— same physical plants (identical satellite-verified coordinates
for 12, identical town-centroid coordinates for the other 5; same
name, capacity and town). The Hindon file is basin-correct and
carries fresher utilisation (JJM Nov 2026 vs Dec 2023) and fresher
compliance (affidavit Oct 2026), so the Yamuna rows were removed
and the Hindon rows (STP-HIN- ids) are canonical. Removed:
STP-UP-028, STP-UP-029, STP-UP-030 (Indirapuram 74/56/56),
STP-UP-031, STP-UP-032 (Dudahaida 70/56), STP-UP-033 (Morti 56),
STP-UP-034 (Govindpuram 56), STP-UP-035 (Bapudham 56), STP-UP-037
(Trans Delhi Signature City 5), STP-UP-015, STP-UP-016 (Sector 50
34/25), STP-UP-017, STP-UP-018 (Sector 54 33/54), STP-UP-019,
STP-UP-020 (Sector 123 80/35), STP-UP-021, STP-UP-022 (Sector 168
50/100) — 896 MLD in total. The matching budget rows were removed
from `stp_budgets.csv` too (the Hindon budgets file carries the
STP-HIN- ids). New totals: **100 plants, 4,610.56 MLD** (was 117
plants, 5,506.56 MLD); 31 satellite-verified (was 43). The 18-row
overlap table in `data/hindon/stps_NOTES.md` is the audit trail for
the removed ids.

Not removed: STP-UP-036 Ankur Vihar (Ghaziabad, 30 MLD) vs
STP-HIN-019 Loni Sadullabad 30 MLD — same capacity but different
names, towns and centroids; identity unconfirmed, so both rows stay
(flagged in each row's `notes`).

Knock-on: `data/treatment_gap.json` was rebuilt — the Yamuna
Ghaziabad row now carries only Ankur Vihar (30 MLD installed,
22.0 treated) against the city-wide 446 MLD generation figure, so
its gap reads 424.0 MLD; the other Ghaziabad capacity now sits on
the Hindon Ghaziabad row (480 MLD installed, 335.49 treated, no
published generation figure). The generation figure is city-wide
and cannot be split between the two rows — the 424 MLD gap is an
artefact of the river split, not a new finding.

## Coordinates

Before the satellite pass below, all 100 points were **town
centroids** (`coord_accuracy: "town-centroid"`), geocoded via
Nominatim. Plants in the same town share a centroid; the site's
marker-spread logic separates them on the map. Exceptions: the two
proposed rows added later (STP-DL-NEW-001 Rithala New STP,
STP-DL-NEW-002 Sen Nursing Home Drain Outfall STP) have **no
coordinates at all** (`geometry: null` in the GeoJSON) — they were
never geocoded.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **31 of 100 plants
are now plotted at their actual sites**
(`coord_accuracy: "satellite-verified"`, 2,636.62 of 4,269.64 MLD
operational, 61.8% of operational capacity; 2,727.54 MLD including
the one non-operational verified plant, Rithala Phase I 90.92).
All 31 are MEDIUM confidence: the campus is positively identified
on satellite imagery, but co-located units within a campus are not
separately attributable, so each campus's plants share one
campus-centroid point.

- **Okhla North campus (28.5520, 77.2835)** — STP-DL-021 (Ph I, 54.48 MLD), STP-DL-022 (Ph III, 167.98), STP-DL-023 (Ph IV, 204.3), STP-DL-024 (Ph V, 72.64). Large mature plant: round clarifiers, rectangular aeration basins, digesters.
- **Okhla South campus (28.5443, 77.2860)** — STP-DL-025 (Ph VI, 136.2). Separate campus ~800 m south of Okhla North; Google Maps place pin "30 MGD Sewage Treatment Plant, Okhla" (30 MGD = 136 MLD = Ph VI) lands on this campus. Construction ground to the NW is the new 124 MGD plant site, not in this 2023 dataset.
- **Kondli campus (28.6066, 77.3244)** — STP-DL-012 (Ph I, 45.4), STP-DL-013 (Ph III, 45.4), STP-DL-014 (Ph IV, 204.3), STP-DL-037 (Ph II, 114.5). Large campus near Dallupura Road, Mayur Vihar III.
- **Coronation Pillar campus (28.7281, 77.1858)** — STP-DL-003 (Ph I & II, 90.8), STP-DL-004 (New, 317.8). Large campus south of Outer Ring Rd / GT Karnal Rd interchange, west of supplementary drain; new 70 MGD (318 MLD) plant built 2023 at this site.
- **Rithala campus (28.7257, 77.1053)** — STP-DL-029 (Ph I, 90.92, non-operational), STP-DL-030 (Ph II, 182). Large campus with many clarifiers/basins.
- **Keshopur campus (28.6570, 77.0510)** — STP-DL-009 (Ph I, 54.48), STP-DL-010 (Ph II, 90.8), STP-DL-011 (Ph III, 181.6). Green maturation ponds + basins + digesters by Najafgarh drain. A separate rectangular compound ~1.8 km north at ~28.673, 77.052 is unidentified, not assigned.
- **Yamuna Vihar campus (28.6988, 77.2890)** — STP-DL-034 (Ph I, 45.4), STP-DL-035 (Ph II, 45.4), STP-DL-036 (Ph III, 113.5). On Wazirabad Road near Kardampuri; round clarifiers + aeration basins + digesters.
- **Vasant Kunj campus (28.5250, 77.1673)** — STP-DL-032 (13.64), STP-DL-033 (10.0). Small campus; published coords in a scientific paper (28°31′29.3″N 77°10′03.5″E = 28.5248, 77.1676) confirmed by visible rectangular basin blocks.
- **Dhandhupura 78 MLD (27.1620, 78.0714)** — STP-UP-003 (78). Published coords in NGT Joint Committee Report OA 840/2022 (27.1623, 78.0719), "east side of Taj Mahal"; 3 large dark UASB ponds + basin blocks.
- **Dhandhupura 24 MLD (27.1647, 78.0760)** — STP-UP-007 (24). Published coords in NGT Joint Committee Report OA 840/2022 (27.1659, 78.0757), "toward north-east side of 78 MLD plant"; round tanks + rectangular basins.
- **Sadarvan, Bichpuri (27.1798, 77.9018)** — STP-UP-006 (40), STP-UP-008 (36). 6 large dark oxidation ponds + rectangular basin block + drying beds, west of Agra near Jaipur highway NH-11.
- **Masani (27.5347, 77.6685)** — STP-UP-011 (30). Published coords in CPCB CEPI Action Plan Mathura (27.53468, 77.66810); 5 dark rectangular oxidation ponds + basin block + admin buildings; new 30 MLD plant inaugurated Jan 2024, old 6.8 MLD at 27.53431, 77.66954 in same compound.
- **Laxmi Nagar (27.5075, 77.7115)** — STP-UP-010 (16). Trans-Yamuna oxidation-pond complex (8+ dark ponds) + UASB basin block east of the river; NMCG table: 16 MLD UASB at Laxmi Nagar + 14.5 MLD oxidation-pond plant co-located in same complex.
- **Pagal Baba (27.5604, 77.6838)** — STP-UP-012 (4). Oxidation-pond complex (8 dark rectangular ponds) in Vrindavan.
- **Dhanwapur campus (28.4753, 76.9941)** — STP-HR-001 (50), STP-HR-002 (68), STP-HR-003 (100). Large treatment campus by the Najafgarh drain: round clarifiers + rectangular aeration basins in two sub-clusters, extending south beyond frame; Google Maps place pins "Dhanwapur Sewage Plant" (28.474286, 76.996707) and "HUDA Sewage Treatment Plant" (28.475122, 76.995263) land on the campus.

Not verified (69 plants — coords left as town centroids, reason in
each row's `notes`; the two NEW rows stay unlocated):
- **Delhi (18):** Akshardham 4.54 (small MBR at CWG Village, no footprint in Chilla/Akshardham frames); Chilla 40.86 (no footprint in 2 wide frames); Delhi Gate Ph I 10 + Ph II 68.1 (SUEZ 68 MLD compact plant, IP Estate/ITO area — candidate compound near Rajghat power house cannot be told apart from power-house infrastructure, ambiguous); Ghitorni 22.7 (no footprint; YAP report says "Not in operation"); Kapashera 23 (no footprint; SBR plant on 4–5 acres in Kapashera village revenue estate per court record); Mehrauli 22.73 (no footprint, no precise location found); Molarband 3 ("mini STP" 0.66 MGD per DPCC, no footprint); Najafgarh 22.7 (no footprint); Narela 45.4 (no footprint; Narela CETP 22.5 MLD is a confusion risk); Nilothi Ph I 181.6 + Ph II 90.8 (no footprint in town wide + SW offset wide + close frame of a gridded compound that turned out to be housing blocks); Pappankalan Ph I 91 + Ph II 91 (no footprint in 2 wide frames + close frames of a sports field and a sports complex; documented as "20 MGD STP Sec-16D, Pappankalan (Dwarka)" next to Pappankalan Lake — not located); Rohini 68.1 (no footprint; DPCC says "Rohini Sector 25"); Sen Nursing Home 10 (old 2.2 MGD plant at mouth of Sen Nursing Home drain, IP Estate-ITO area; new 20 MGD approved, old to be demolished — not pinpointed, same ambiguous zone as Delhi Gate); Rithala New 159 + Sen Nursing Home Drain Outfall 91 (both proposed — approved 12 Nov 2026, not built; no coordinates in dataset; nothing built to verify — Rithala New's exact site within/near Rithala campus unconfirmed).
- **Ghaziabad (1):** Ankur Vihar 30 (no footprint in wide frame; no municipal STP location found).
- **Agra (5):** Bury ka Nangla 2.25 (published lat 27.2258, small WSP, no footprint in north wide frame); Pilakhar Shahadara, Nunhai 10 (no footprint in SE wide frame; new 35 MLD Pilakhar plant is proposed, not existing); Jaganpura, Dayalbagh 14 (published coords minute-rounded ±~900 m; close frame shows dense housing); Devri 12 (no footprint in south wide frame); Kalindi Vihar 4.5 (no footprint; JJM-UP Nov 2026 lists it Non-Operational due to maintenance, maintained by ADA — dataset says operational).
- **Mathura (2):** Mant Road 8 (no footprint; Salimpur Rd place pin checked and rejected — lands on temple/ashram ground); Goverdhan 2.76 (wide-frame candidate at 27.5181, 77.4785 turned out to be field plots).
- **Gurugram (5):** Farrukhnagar 3, Hailly Mandi 5.5, Pataudi 4.5 (small plants, no footprint in town wide frames); Behrampur I 50 + II 120 (no footprint in 2 wide frames — Behrampur village + NW Sector 48; 120 MLD ASP/SBR plant documented at Village Behrampur, Sector 48 per HSPCB consent 2024, but not located; a new 100 MLD plant is under construction at the same site per GMDA 2025 — do not confuse).
- **Faridabad (2):** Badshapur 45 + 30 (no footprint in 2 wide frames — Faridabad centre + east toward Agra canal; 45 MLD SBR plant documented by O&M contract 2022, but not located; a new Badshahpur STP is among six new Haryana plants due Dec 2027 — do not confuse with existing).
- **Sonepat (7):** Rathdana Road 30, Kakrai Road 25, Rajeev Gandhi Education City 7.5 (no footprint in 2 wide frames — Sonepat town + NW); Kharkhoda 4.5 (no footprint, frame partly cloud-covered); Gannaur 7 (no footprint); Gohana 8.3 + 3 (no footprint in 2 wide frames — Gohana area + town).
- **Panipat (7):** Sewah Road 25 + 35, Jattal Road 10 + 20, Sector 19 30 (no footprint in 2 wide frames — Panipat city + east toward Sewah/Yamuna); Samalkha 5 (no footprint); Sector 6 0.8 (≤1 MLD, structurally unverifiable — recorded without frames).
- **Karnal (9):** R.K. Puram 8, Karnal 50, Gogari Road 10, Inderi 4 (no footprint in 2 wide frames — Karnal north + Karnal city); Gharaunda 7 (no footprint, town at frame edge); Asandh 5, Nilokheri 6, Nissing 4, Taraori 5.5 (no footprint in town wide frames).
- **Yamuna Nagar (6):** Shamsabad Radaur Road 3.5, Radaur Road 20, BadiMajra 10, Parwalo 24 (no footprint in 2 wide frames — Yamuna Nagar city + west toward Radaur Rd); Chhachhrauli 3 (no footprint); Radaur 25 (no footprint; the new Radaur Road STP under construction is in Yamuna Nagar, not Radaur town).
- **Palwal (2):** Palwal 15, Hassanpur 3 (no footprint in town wide frames).
- **Paonta Sahib (2):** Zone I 0.44, Zone II 1.0 (≤1 MLD, structurally unverifiable — recorded without frames).
- **Etawah (1):** Etawah 10.445 (no footprint in 2 wide frames — first missed the city, second covers it).
- **Firozabad (2):** Firozabad 67 (operational — status corrected Dec 2026, see 'Status corrections' below; still no footprint found) + 3 (no footprint in 2 wide frames — first missed the city, second covers it).

Flags (data decisions for the user, not fixed in this pass):
- **Yamuna/Hindon double-count — RESOLVED 2026-12-06:** the 17 plants listed in "Deduplication, 6 December 2026" above were removed from this file; they live only in `data/hindon/stps.csv` now (STP-HIN- ids). The one remaining possible overlap is Ankur Vihar 30 MLD (STP-UP-036) vs Hindon's Loni Sadullabad 30 MLD (STP-HIN-019) — identity unconfirmed, both rows kept and flagged (see next flag).
- **Pagal Baba 4 MLD (STP-UP-012) is in Vrindavan, not Mathura** —
  the Pagal Baba ashram is in Vrindavan; the row's town field says
  Mathura. Row not moved, per protocol §6.
- **Ankur Vihar 30 MLD (STP-UP-036) may be the same plant as
  Hindon's Loni Sadullabad 30 MLD** (also not verified) — possible
  identity, unconfirmed.
- **Delhi Gate / Sen Nursing Home ambiguity:** the SUEZ 68 MLD
  Delhi Gate plant and the old 2.2 MGD Sen Nursing Home plant both
  sit in the IP Estate/ITO area; a candidate compound near Rajghat
  power house cannot be told apart from power-house infrastructure.
  Both rows left unverified rather than guessed.
- **Unidentified treatment plant at 28.7104, 77.2464** (west bank
  of the Yamuna just north of Wazirabad barrage; round clarifiers +
  rectangular basin grids + large lagoon with solar panels) — NOT
  Yamuna Vihar (documented east of the river on Wazirabad Rd near
  Kardampuri). Candidates: Timarpur oxidation pond (listed as
  closed in the DPCC table) or Wazirabad WTP — ambiguous, left
  unassigned.
- **Kalindi Vihar 4.5 MLD (STP-UP-009):** JJM-UP Nov 2026 lists it
  Non-Operational due to maintenance, maintained by ADA — the
  dataset says operational. Operational-status conflict, not
  resolved here.
- **Vasant Kunj tension:** a DJB article says the old Vasant Kunj
  plant "has not been functional for over 10 years", while the
  dataset lists both Vasant Kunj rows operational. Footprint +
  published coordinates support verification; the status tension
  is recorded in the rows' notes.
- **New plants under construction that must not be confused with
  existing rows:** Behrampur 100 MLD (GMDA, 2025), Badshahpur
  (Faridabad, due Dec 2027), Radaur Road (Yamuna Nagar, due Dec
  2027), Dhanwapur 100 MLD expansion (total 318 MLD planned),
  Pilakhar 35 MLD (Agra, proposed), Dhandhupura 100 MLD
  replacement (Agra, tendered Oct 2026).
- **Town centroids badly wrong** (confirmed on imagery, per
  protocol §6 left as-is): Ghaziabad centroid ~14–16 km north of
  the Indirapuram/Dudahaida campuses; the dataset's Etawah
  centroid (26.7156, 79.0917) is ~7 km SE of Etawah city; the
  Firozabad centroid (27.1942, 78.4605) is ~7 km east of Firozabad
  city; Gohana centroid is ~2.5 km east of Gohana town; the Karnal
  centroid (29.7256, 76.9107) sits in fields north of Karnal city.
