# Chambal industries — notes

## What this file is

4 rows: **2 named Kota complexes carrying the basin's only effluent
figure** (consented treated-wastewater discharge, 12.195 MLD total),
plus **2 named units with no effluent figure** (Kota Super Thermal Power
Station, Grasim Chemical Division Nagda). No per-factory rows exist
beyond these four, because no published source names AND locates any
other Chambal-basin factory with an effluent figure. There is no
district-level aggregate table for this basin in any source found (unlike
the Hindon's UPPCB district table) — so there is no basin total to sum
to, and none is claimed.

## What the effluent figure is — and is not

The CSV's `effluent_mld` is RSPCB-CONSENTED treated-wastewater
discharge: the volume each complex is permitted to discharge after
treatment, as stated in the RSPCB reply reproduced in the NGT judgment
of 16.10.2025. It is not a measured discharge, not effluent generation,
and not a consented limit for raw effluent. It is never added to any
drain's BOD load. The two Shriram rows sum to **12.195 MLD** (8.07 +
4.125); that total counts consented discharge from two complexes in one
city only — it is not a basin total.

## The two effluent rows — source table

NGT judgment dated 16.10.2025, OA 189/2023(CZ), Babu Lal Jajoo Vs.
State of Rajasthan & Ors. (RSPCB reply). "There are three major
industries in Kota city to which discharge of industrial wastewater has
been permitted":

| Complex | Water intake (KLD) | Permitted treated discharge (KLD) | Route to the river |
|---|---|---:|---|
| DCM Shriram Integrated Complex (10 units) | 29,248.8 (Right Main Canal, Chambal) | 8,070 | 2.5 km closed conduit → Kansua Nallah (with Rayons effluent + untreated domestic sewage) → Chandraloi → Alania → Chambal ~25 km d/s Kota Barrage |
| Shriram Rayons | 19,572.6 (Right Main Canal, Chambal) | 4,125 | Same conduit and route; joins the Chambal near Manasgaon, in the National Chambal Sanctuary |
| Kota Super Thermal Power Station | 2,989,715 (Chambal) | — (see below) | Condenser cooling water direct to the river; trade effluent via Mix Drain I & II |

Unit-level permitted discharges inside the Integrated Complex sum
exactly to its 8,070 KLD total (calcium carbide 2,772; caustic soda 216;
PVC resin 1,240; captive power 2,862; urea 980; the other five units
nil). Inside Shriram Rayons they do NOT sum: the five listed units total
5,365 KLD (captive power 290; rayon tyre cord 3,775; PVC resin 1,240;
carbon disulphide 60; hydrogen bottling nil) against the judgment's own
stated complex total of 4,125 KLD — a 1,240 KLD gap, exactly the PVC
figure, which also appears in the Integrated Complex table (PVC resin
1,240 KLD there too). The stated complex total (4,125 KLD) is used in
the CSV; the discrepancy is flagged in the row's notes and here, not
resolved by guessing which figure is mistyped.

## The Kota Super Thermal Power Station — why its 2,856 MLD is not an effluent figure

The station's permitted discharge for Stages I–III is 2,856,000 KLD
(1,056,000 + 1,200,000 + 600,000) of condenser cooling water under
once-through cooling, discharged directly into the Chambal; Stages IV–V
(nil) use cooling towers. That is thermal/cooling water at river
temperature-plus, not trade effluent: it carries heat, not BOD load in
the sense the map's effluent figures carry. Entering 2,856 MLD as
`effluent_mld` would swamp the 12.195 MLD of treated effluent and
misstate the basin's industrial load by ~230×. So the row carries no
effluent figure, and the cooling-water volume is recorded in the notes
instead. The station's actual trade effluent (boiler blowdown, cooling
tower bleed, DM reject, domestic) had no dedicated treatment at the time
of the judgment; an ETP of 7,200 KLD was being installed for Stages
III–V. The station was fined ₹3.60 crore (half of the ₹7.20 crore NGT
total, the other half on Nagar Nigam Kota) plus ₹5 lakh/month/drain
environmental compensation from 01.04.2020, and directed to stop the
polluted discharge, install cooling towers and complete treatment
facilities by March 2026.

## Grasim Chemical Division, Nagda — why no effluent figure

The unit is the reason the Nagda reach is the river's worst stretch
(max BOD 72.0 at Nagda D/S), but no effluent volume is published for it
in any source used. What is published: zero liquid discharge since 2018
(multiple effect evaporator + agitated thin film dryer); the NGT-ordered
joint committee (inspection 23–24 Aug 2023, report 21.09.2023) found no
wastewater discharged during its visit, CEMS/manual values within
consent limits, and real-time data transmission to MPPCB; the applicant
had alleged chemical water discharged through a purpose-built industrial
drain into the Chambal ~300 m away, reaching Gandhi Sagar Dam
downstream; MPPCB had earlier acknowledged discharge of polluted
effluents by the unit through a drain (NGT order 07.04.2021, Shankarlal
Prajapat Vs State of MP). The committee recommended odour control and
annual groundwater/soil monitoring. The row therefore records the unit,
its ZLD status and the dispute history, with no effluent figure — a zero
in `effluent_mld` would falsely imply a measured nil discharge.

## Compliance context (Kota)

- Shriram Rayons: RSPCB inspection 03.11.2022 found an untreated
  wastewater sump/pond on open land, an ETP of inadequate capacity and
  design, and 35 CEMS/CEQMS exceedances 14 Jun–13 Sep 2022 (15 in
  effluent: BOD 2, COD 3, TSS 9, pH 1); show-cause notice 18.11.2022;
  the unit operated without valid RSPCB consent for over a year (NGT
  order 05.02.2024, OA 15/2024(CZ), Tapeshwar Singh Bhati vs Shriram
  Rayons). The 2025 judgment records it as meeting consent standards
  "most of the time". Its treated effluent travels ~2 km in two cement
  concrete conduit pipes, merges into Kansua Nallah with untreated
  domestic sewage, then the Chandraloi and Alania, and meets the Chambal
  ~25 km downstream of Kota Barrage near Manasgaon — inside the National
  Chambal Gharial Sanctuary.
- DCM Shriram Integrated Complex: RSPCB samples its treated wastewater
  quarterly; the 2025 judgment records it as meeting the prescribed
  consent standards.
- Kota city context (NGT 2025 judgment): sewage generation 236.17 MLD
  against 8 STPs totalling 158 MLD capacity running at 80.84 MLD load —
  ~155 MLD untreated into the river via 18 identified drains; the
  judgment's RSPCB drain samples (BOD up to 37.4 mg/l, Kishorepura
  Gurjar Mohallah Nallah) belong to the drains dataset, not this file.

## Coordinates

Raw town/locality centroids (industries are NOT snapped to the river):
Kota city centroid from Nominatim ("Kota, Rajasthan, India", 27 Nov
2026) for both Shriram rows — the Shriram Nagar / Udyogpuri locality
has no geocoder hit, and the two complexes share the Shriram Nagar
site, so they share the point (Hindon does the same for same-town rows);
Sakatpura locality centroid (Nominatim) for KSTPS; Birlagram locality
centroid (Nominatim) for Grasim. `coord_status` on every row says what
the point is. No plant-gate coordinates are published for any of the
four.

## What is genuinely unpublished

- Any district- or basin-level aggregate of industrial units and
  effluent for the Chambal basin (MP, Rajasthan or UP). No equivalent of
  the Hindon's UPPCB district table was found; the CPCB GPI inventory
  was not located in a Chambal-basin cut.
- Per-unit effluent volumes, discharge quality or locations for any
  other Chambal-basin industry — including the Ratlam industrial area,
  the Ujjain district units, and Chambal Fertilisers & Chemicals
  (Gadepan, Kota district), for which no discharge-to-river source was
  found. No rows are built for them.
- Any CETP in the basin. None was found operating or proposed in the
  sources used.
- Installed capacity, treated flow or outlet quality for the KSTPS ETP
  under installation (7,200 KLD is a design figure, not a flow).
- Any geocoded list of the basin's non-GPI water-polluting industries.

## Sources filed

- `raw/ngt_oa189_2023_judgment_20251016.pdf` (+ `.txt`) — NGT judgment
  16.10.2025, OA 189/2023(CZ) (120 pages; RSPCB reply with the three
  Kota industries, drain samples, STP tables).
- `raw/cpcb_prs_2022.pdf` (+ `.txt`) — CPCB polluted-stretches report
  2022 (context: Nagda–Gandhisagar stretch; the local PDF copy was
  verified by text extraction — it carries an HTML prefix before the
  PDF body, but pdfinfo/pdftotext read it correctly).
- Grasim / Shriram Rayons NGT orders were read via search-result text
  (indiankanoon.org OA 02/2023 and OA 15/2024; India Environment Portal
  joint-committee report summary 21.09.2023). The full order PDFs were
  not downloaded; the facts used are quoted in the notes above with
  their case numbers so they can be re-pulled.
