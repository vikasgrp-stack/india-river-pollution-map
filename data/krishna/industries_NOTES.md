# Krishna industries — notes

## What this file is

8 rows: **2 state action-plan aggregates** + **6 named units** from the
cKrishna "River at a Glance" Table 2.2 (Jayaram 1994). Only **one row
carries an effluent figure** — the Maharashtra (Sangli district)
aggregate, 9.818 MLD of effluent **GENERATION**. That is a
one-district generation figure, not a basin total, and it is never added
to any drain's BOD load. There is **no basin-wide industrial effluent
total** for the Krishna in any source found, and none is claimed.

## What the effluent figure is — and is not

The CSV's single `effluent_mld` (9.818) is MPCB's **effluent generation**
for 131 effluent-generating industries in Sangli district (June 2019):
the volume generated before treatment, not a measured discharge and not
a discharge to the river — MPCB does not permit any industry to
discharge effluent to the river, and the treated effluent is used on
land for irrigation. It is never added to any drain's BOD load.

## The two historical volumes — in the notes only, never in `effluent_mld`

Two discharge volumes are published in the sources, both 1988–1994
vintage, and both are recorded in the row notes only:

- **Harihar Polyfibres (Grasim), Harihar — ~33 MLD**: Jayaram (1994),
  via RAG 2024 §2.7 — the factory used ~35,000 m³ of water daily and
  discharged ~33,000 m³/day of treated wastewater into the Tungabhadra,
  with effluent BOD 1.0–5.0 mg/l and DO as low as 2.6 mg/l (May 1988).
  No current discharge volume is published, so no figure is entered.
  The plant is still operating (Grasim Harihar Polyfibres + Grasilene
  VSF divisions at Kumarapatnam; brownfield VSF expansion of 36,500 TPA
  completed 2013).
- **Rayalaseema Paper Mills, Kurnool — 35–40 MLD**: Jayaram (1994),
  via RAG 2024 §2.7 — treated effluent into the Tungabhadra at
  35,000–40,000 m³/day, effluent BOD up to 20 mg/l. This is NOT a
  current discharge: the mill closed in 1989, reopened January 1996
  under a BIFR rehabilitation scheme, and closed again in March 1998
  and remains under closure (AP High Court / BIFR proceedings, 2000).
  APPCB told the NGT in January 2021 (OA 27/2016(SZ)) that it has
  permitted no industry to discharge industrial effluent into the
  Tungabhadra and there is no discharge of wastewater from industries
  into the river — consistent with the mill being closed. The row is
  kept so the historical figure is not mistaken for a live discharge.

## The two aggregate rows — source tables

**Maharashtra (MPCB, June 2019)** — Report on Action Plan for Clean-up
of Polluted Stretch of Krishna River (Shindi to Kurundwad):

| | |
|---|---|
| Industries | 131 effluent-generating (8 sugar, 4 distillery, 119 other) — 8 + 4 + 119 = 131, internally consistent |
| Industrial water consumption | 15.758 MLD |
| Industrial effluent generation | **9.818 MLD** |
| Captive ETPs | all 131 units; total capacity 10.949 MLD; no gap in treatment |
| CETP | none in Satara or Sangli districts |
| Discharge | none permitted to the river; treated effluent used on land for irrigation; 8 sugar + 4 distillery units have OCEMS |

Coverage is Sangli district only — the stretch also runs through Satara
and Kolhapur districts, for which no industrial aggregate is given in
this plan.

**Karnataka (KSPCB, January 2019)** — Proposed Action Plan for
Rejuvenation of River Krishna (Asangi Barrage stretch, 33 km Tamadaddi
to Chikkapdasalagi, Priority V, BOD max 4.4 mg/l): 2 industrial units
within 5 km of the polluted stretch — M/s Sovereign Sugar Industries
Ltd, Terdal (sugar & co-gen, ~4.92 km from the river) and M/s Dempo
Dairy Industries Ltd, Asangi (~1.23 km). No effluent volume is
published for either unit. KSPCB directed the sugar units to install
ETPs with online monitoring connected to the CPCB server, and the dairy
to provide an ETP; its treated trade wastewater is used for
irrigation/gardening. **Fetch note:** the KSPCB PDF could not be
downloaded directly (curl returns 000 and the server closes the
connection); the figures used here were read from the crawled page text
of the same URL on 2026-11-27. The PDF itself is not in `raw/` for that
reason; the URL is carried in the row's `source_url`.

## The six named units (RAG Table 2.2, Jayaram 1994)

The cKrishna "River at a Glance" (2024) Table 2.2, "Major industrial
pollution point sources on the Krishna basin", names 12 factories
(source: Jayaram, K. C. (1994) The Krishna River System). Six are
carried as rows here — the ones on the main stem or on the Tungabhadra
just above its confluence with the Krishna, plus the two Nagarjuna
Sagar pharma/chemical units the RAG text singles out. The other six
(Ugar Sugar Factory, Sangli; Krishna Coop. Sugar Factory, Karad;
Aristocrat Baggage Factory, Satara; Maharashtra Scooters Ltd, Satara;
Dempo Dairy Works, Jamkhandi — covered by the KSPCB aggregate row — and
the second Dempo listing) are NOT given rows: no effluent volume is
published for any of them, several are 1994-vintage names whose current
operating status is unverified (Maharashtra Scooters, Aristocrat), and
adding a row per name with no figure and no verified status would add
noise, not information. They are listed here so the choice is auditable.

- **Harihar Polyfibres, Harihar** — see the historical volume above.
  On the Tungabhadra at Kumarapatnam, not the Krishna main stem.
- **Rayalaseema Paper Mills, Kurnool** — closed 1998; see above. On
  the Tungabhadra at Kurnool, not the Krishna main stem.
- **A.P. Drugs and Pharmaceutical Industries, Vijayapuri North** and
  **Raasi Synthetic and Chemicals, Vijayapuri North** — the RAG text
  (§2.7) flags pharmaceutical, heavy-water and synthetic-chemical
  industries in the Telangana stretch as particularly affecting
  Nagarjuna Sagar. No effluent volume published for either; current
  operating status not verified in a current source.
- **Vijayawada Thermal Power Station, Ibrahimpatnam** — the release is
  condenser cooling water (thermal), not trade effluent, so no effluent
  figure is entered and it is NOT in any effluent total — the same
  treatment as the Kota Super Thermal Power Station in the Chambal
  file. The RAG notes water quality remains within normal limits and no
  decline in fish catches has been reported. No trade-effluent volume is
  published.
- **K.C.P. Sugar Mills Ltd, Vuyyuru** — no effluent volume published;
  current operating status not verified in a current source.

## Basin context (not rows — no location or effluent figure attaches)

- The Krishna basin hosts **427 industries** (RAG 2024 §2.7):
  chemical/metallurgical 31.38%, engineering 22.00%, food 23.74%,
  miscellaneous 13.51%, textile 8.06%, mining 1.31%. In Telangana:
  24 large, 25 medium and 69 small-scale industries.
- BOD load split for the basin: urban sources 82.9%, industrial sources
  17.1% (RAG 2024). Andhra Pradesh organic pollution load 0.33 million
  kg of BOD per day, predominantly from urban sources.
- NGT OA 27/2016(SZ) (Suo Motu, Krishna pollution, Telangana/AP):
  the 2016 news report that started the case alleged pollution from
  cotton-seed processing units in the Gadwal area and a chemical
  industry in the Alampur area, and pollution at the Tungabhadra and
  Srisailam dam. No unit names or effluent figures are given in the
  orders read, so no rows are built for Gadwal/Alampur beyond the
  Gadwal town context in `population_NOTES.md`.

## Coordinates

Raw town/locality centroids (industries are NOT snapped to the river):
Sangli city centroid uses the corrected Wikipedia coordinate
(16.8524N, 74.5817E, 2.67 km from the centreline) — Nominatim's first
hit for "Sangli" is 17.1727N, 21 km from the river (the wrong Sangli),
and was NOT used. Asangi village centroid (Nominatim: Asangi, Rabakavi
Banahatti taluk, 16.4981N, 75.1275E) for the KSPCB aggregate;
Kumarapatnam locality centroid for Harihar Polyfibres; Kurnool city
centroid for Rayalaseema; Vijayapuri North census-town centroid for
both Nagarjuna Sagar units (they share the point); Ibrahimpatnam town
centroid for the thermal station; Vuyyuru town centroid for KCP Sugar.
`coord_status` on every row says what the point is. No plant-gate
coordinates are published for any row.

## What is genuinely unpublished

- Any basin-wide aggregate of industrial effluent (generation,
  consented discharge or measured discharge) for the Krishna. The
  RAG's 427-industry count has no accompanying effluent volume.
- Any Telangana or Andhra Pradesh PCB action-plan industrial aggregate
  for the Krishna main stem (the TSPCB/APPCB action plans in OA
  27/2016(SZ) were not located as downloadable documents; the NGT
  orders summarise them without industry counts or effluent figures).
- Per-unit effluent volumes, discharge quality or locations for any
  Krishna-basin industry other than the two historical Jayaram-1994
  volumes above — including the Maharashtra sugar/distillery units
  individually, the Gadwal cotton-seed units, the Alampur chemical
  industry, and the Patancheru-Bollaram cluster (which drains via the
  Musi/Manjira system, not the Krishna main stem — correctly out of
  scope here; the Musi file covers it).
- Any CETP on the Krishna main stem. None was found operating or
  proposed in the sources used (MPCB: no CETP in Satara/Sangli).
- Current discharge volumes for Harihar Polyfibres and for the two
  Vijayapuri North units.

## Sources filed

- `raw/krishna_rag_2024.pdf` (+ `.txt`) — cKrishna / cGanga / NRCD,
  Krishna River at a Glance (2024), submitted to NRCD 2024; the PDF
  copy used is the 27-9-2024 version from cganga.org.
- `raw/mpcb_krishna_actionplan_2019.pdf` (+ `.txt`) — MPCB, Report on
  Action Plan for Clean-up of Polluted Stretch of Krishna River
  (Shindi to Kurundwad), June 2019.
- KSPCB, Proposed Action Plan for Rejuvenation of River Krishna
  (Asangi Barrage), January 2019 — read via crawled page text
  2026-11-27 (direct download failed; see the fetch note above). PDF
  not in `raw/`.
- NGT OA 27/2016(SZ) orders of 29.01.2021 and 20.04.2022 were read via
  search-result text (indiankanoon.org); the full order PDFs were not
  downloaded. The facts used are quoted above with case numbers so they
  can be re-pulled.
