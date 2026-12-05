# Brahmani — STP budgets — NOTES

Build: `work/stps/build_stps_brahmani.py` (run 2026-11-29). Output:
`stp_budgets.csv` — 3 rows, 1:1 with `stps.csv` on `stp_id`.

## Headline numbers

- **Disclosed: 1 of 3 rows — Rs 96 crore** (SAIL Rourkela township STP,
  reported project cost — see the caveat below).
- **Undisclosed: 2 of 3 rows** — no per-plant sanctioned cost, funds
  released/utilised or contractor published in any source consulted for
  either municipal plant. Missing disclosure is itself a finding.
- The Rs 96 crore is a **reported project cost**, not a government sanction
  figure. It is entered as `sanctioned_cost_crore` because it is the only
  published total cost for the plant, and the notes column says so in
  plain words. No revised sanction is published for any plant.
- **Funds released: published for no plant.** Funds utilised: published
  for no plant.
- **Contractors published for one plant only** — SAIL (M/s B. G. Patel +
  M/s Oasis EPC Solution Ltd, consortium).

## The one disclosed row (in detail)

- **STP-BRM-002 SAIL Rourkela Steel Plant Township STP 30 MLD — Rs 96
  crore reported project cost.** Newsmantra ("…nearing completion" and
  "…enters 2nd phase of trial", 27 Jun 2025): "The cost of the project is
  approximately Rs. 96 crore." Contract signed June 2023 with the
  consortium M/s B G Patel and M/s Oasis EPC Solution Limited, covering
  installation, commissioning and a 5-year O&M agreement. Inaugurated
  27 Aug 2025 (Ministry of Steel Instagram post, 31 Aug 2025) — entered
  as `actual_completion`. Award date is blank because only the month
  (June 2023) is published, not the day. No funds-released/utilised figure
  is published. No overrun is recorded: no sanction-vs-actual comparison
  exists in the sources, and the contract price is not published
  separately from the project cost.
- **Alternate cost figure: Rs 96.63 crore (ProjectX India)**, as recorded
  in the second-wave verification pass (`data/second_wave_verification/brahmani.md`).
  It was NOT re-verified in this build (no ProjectX hit in the searches
  run), so the Newsmantra ~₹96 crore is the kept figure and ₹96.63 crore
  is recorded here as the alternate. The two agree within 0.7%.

## The 2 undisclosed rows

- **Rourkela Ruptala–Balughat (STP-BRM-001) and Talcher Mandapal
  (STP-BRM-003).** No sanctioned cost, funds released/utilised,
  contractor or award date is published for either in any MPR (Jun/Jul/Feb
  2026) or in CPCB 2021 — the MPR §III table carries capacity, utilisation,
  operator and status only. No scheduled completions are published for
  either (both are operational; Rourkela's "Partly Commissioned since Feb,
  2021" is entered as `actual_completion` at month precision).
- **No AMRUT check was run for these towns.** The MPRs are the deciding
  source for Odisha municipal STPs and they publish no per-plant money;
  an AMRUT list would at most add a scheme-level figure that could not be
  attributed to a single plant (cf. the Mahanadi file, where the JICA ODA
  Phase II ~₹2,291 crore figure is scheme-level only). If a future worker
  runs the AMRUT check, record it here.

## Unattributed money figures (recorded, not entered as sanctions)

- **NRCP ₹279.9 lakh / 2 MLD (Lok Sabha reply, via Sambad English).**
  The Centre sanctioned ₹279.9 lakh for Brahmani pollution abatement and
  "a STP having capacity of 2 MLD has been created". That 2 MLD matches
  neither the 40 MLD Rourkela plant (2021) nor, with confidence, the 2 MLD
  Talcher WWTP — vintage/scope unclear. NOT entered against any row.
- **NRCP ₹92.74 crore / 50 MLD (PIB, 2021).** NRCP projects in 5 Odisha
  towns including Talcher totalled ₹92.74 crore with 50 MLD created — all
  five towns combined, not Brahmani alone. NOT attributed to Talcher.
- **Rourkela I&D / WWTP tender, Apr 2024: ₹33.87 crore (FirstTender
  listing).** "Design, construction, testing, commissioning and trial run
  of I&D works of drains and WWTP in Rourkela city for pollution abatement
  of river Brahmani" — tender value ₹33.87 crore, bid opening 01 May 2024.
  A tender value is not a sanctioned cost, and the listing does not say
  whether it covers the Ruptala plant, a new WWTP, or drain works alone —
  so it is recorded here as an unattributed lead, not entered. A future
  worker with the tender document could attribute it.
- **State-level context (not per-plant):** the Mahanadi file records the
  JICA ODA Phase II project covering Cuttack (and Bhubaneswar) at about
  ₹2,291 crore (NIUA 2018) — it covers Cuttack/Bhubaneswar plants, not
  Rourkela or Talcher, and is not repeated as a Brahmani figure.

## Budget sources

- Odisha MPR in NGT OA 673/2018, **Jul 2026** (NMCG) — §III STP table
  (no money figures for any plant). `raw/stps_odisha_mpr_jul2026.pdf`.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/34_Odisha -
  MPR July 2026.pdf`
- Odisha MPR in NGT OA 673/2018, **Jun 2026** (NMCG) — fetched fresh
  2026-11-29; §III identical. `raw/stps_odisha_mpr_jun2026.pdf`.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/59_Odisha -
  MPR June 2026.pdf`
- Odisha MPR in NGT OA 673/2018, **Feb 2026** (NMCG) — cross-check.
  `raw/stps_odisha_mpr_feb2026.pdf`.
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 —
  no cost figures for any Brahmani plant. `raw/stps_cpcb_inventory_2021.pdf`.
- Newsmantra, "Sewage Treatment Plant of SAIL, Rourkela Steel Plant
  nearing completion" and "…enters 2nd phase of trial", 27 Jun 2025 —
  SAIL cost, contract, contractor.
  URL: `https://newsmantra.in/sewage-treatment-plant-of-sail-rourkela-steel-plant-nearing-completion/`
- Ministry of Steel Instagram post, 31 Aug 2025 — SAIL inauguration date.
  `https://www.instagram.com/p/DOAtULyiW9q/`
- ProjectX India — SAIL alternate cost ₹96.63 crore, via the second-wave
  verification pass (not re-verified in this build).
