# Periyar — Coverage and Gaps

Built Nov 27–28, 2026 (coordinator + 5 workers). Verified by
`work/verify_periyar.py`. Data only: nothing wired into `app.js` /
`index.html`, nothing pushed, nothing uploaded.

## Headline totals

- **River:** 260.7 km OSM centreline (relation 11778217, Sivagiri hills →
  Arabian Sea near Munambam), published ~244 km (+16.7 km, +6.9%,
  flagged in river_NOTES.md). 10 km corridor 4,500 km²; **GHSL corridor
  population 2,999,672 (2020)**; WorldPop pending (remote read fails;
  local file incomplete — not faked).
- **Drains: 44** — 9 measured / 0 estimated / 35 unmeasured. Measured
  27.95 MLD / 6.21 TPD (a lower bound, not a basin total). Tapped 0 /
  partial 0 / untapped 44 (no source states any drain is tapped — absence
  of evidence, flagged). Biggest by flow: Edapally Thodu 9.95 MLD →
  1.79 TPD; biggest by load: Thoombungal Thodu 6.91 MLD × 300 mg/l =
  2.07 TPD. Highest BOD in the file is unmeasured: E-Drain, FACT PD,
  640 mg/l (COD 2,160).
- **STPs: 11 rows, 11 physical plants, 123.94 MLD** — 3 operational
  (6.65 MLD) / 2 under construction (1.21 MLD) / 6 proposed (116.08 MLD).
  Utilised 4.95 MLD = 74.4% of operational capacity. **NGT 1 meet / 2
  fail / 8 not assessed; MoEFCC 3 meet / 0 fail / 8 not assessed.**
  Budgets: **1 of 11 disclosed, ₹193.32 crore** (Elamkulam AMRUT 2.0
  5 MLD — STP + network + allied works, not the STP alone).
- **Water quality: 14 stations** (7 main stem + 5 Eloor/Edayar branch +
  2 tributaries). Worst by BOD: PER-07 Azhikode Ferry 2.2 mg/l (2024
  annual mean) — all 14 annual means are within the 3 mg/l bathing
  limit. Worst by FC: PER-08 Sewage Discharge Point, Aluva, 1,400
  MPN/100 ml median (n=12). Lowest DO: PER-11 Kalamassery 3.8 mg/l
  annual minimum. Worst stretch: **Pathalam to Kodungallur, Priority IV**
  (PRS 2025, max BOD 6.4 mg/l in 2022–23). 0 stations with a genuine
  multi-year series; 14 snapshots only (2024).
- **Towns: 15**, Census 2011 sum 1,077,284 (Kochi 633,553 = 59%).
  **MLAs verified 15/15** — Kerala Assembly election **2026** (9 Apr
  2026, results 4 May 2026), NOT 2021: 6 of the 10 constituencies
  changed hands. The 2021 winners are listed in people_NOTES.md.
- **Industries: 39 rows, 34 carry a figure, no basin total.** 6
  permitted-outlet units, reported generation 23.45 MLD (FACT
  Udyogamandal 16.8 the biggest); 23 Edayar IDA sector aggregates,
  reported generation 1.169515 MLD; 3 CETPs, treatment capacity 1.65 MLD;
  three non-additive belt estimates (24.8 / 17.35 / ~260 MLD — see below);
  5 rows with no published volume. The prescribed norm is **zero
  discharge**; ~55 units are reported discharging after primary treatment
  only.
- **Drain courses: 0** (no published geometry for any drain).

## The finding

This is an industry-led river, not a sewage-led one. Kochi, the basin's
biggest city, has just 6.65 MLD of operational municipal STP capacity
and sewerage covering ~5% of the Corporation; Aluva, Kalamassery,
Eloor, Perumbavoor, Angamaly and Kothamangalam have zero operational
municipal STPs. The river's BOD annual means are all within the bathing
limit — the story is faecal coliform (6 of 14 stations over 500
MPN/100 ml as medians), dissolved oxygen (7 of 14 stations below
5 mg/l as annual minima), and the industrial belt's chemical effluent
against a zero-discharge norm.

## Biggest gaps

1. **No published flow for any of the 30 KSPCB-monitored drains** — 32
   drains carry a BOD (up to 640 mg/l) but no load, including all the
   worst Eloor/Edayar industrial drains. No flow or BOD at all for
   Kuzhikandam Thodu and Pallipuram Chal, the two most litigated thodus
   in the NGT case.
2. **No per-unit measured discharge to the river is published anywhere
   found** — every industrial volume is generation, capacity, or an
   estimate. Current KSPCB consent files (krocmms.nic.in) are the single
   most valuable next pull.
3. **The three belt effluent estimates do not agree and are never
   blended:** 24.8 MLD (press-reported, ~55 units after primary
   treatment only; year could not be established — `as_of` is "n.d.",
   needs a live-browser read of the Hindu original); 17.35 MLD (Kerala
   University study, reported Times of India 25 Sep 2025); ~260 MLD
   (Earth5R NGO estimate via cPeriyar — ~10× the others and above the
   belt's own reported abstraction of ~189.3 MLD/day; reproduced as
   attributed, never as a river load). Table 6 + Table 7 generation sums
   to 24.619515 MLD, numerically close to 24.8 but a coincidence of
   different scopes/years, not a corroboration.
4. **No numeric heavy-metal concentrations:** the Kerala University 2025
   study (Ti, Ga, Ba, Sr, Ag above limits; water unfit even for
   irrigation) is recorded qualitatively from the Times of India report —
   the paper itself was not retrieved. Chandni et al. 2026 (Pb/Zn above
   aquatic-life standards) likewise in NOTES only.
5. **No annual water-quality values for 2021–2023 for any station** (no
   KSPCB annual means retrievable); no 2014 snapshot (the CPCB 2014
   table as retrieved contains no Kerala stations); no monthly series —
   only single grab samples for 5 stations in Feb/Mar 2026 (KSPCB MPR,
   in source text only).
6. **No stations** on the ~30 km Bhoothathankettu–Kalady reach, the
   Edayar branch below Aluva-Eloor, or the Muttar branch between
   Purappallikadavu and Azhikode. No named drains for Kothamangalam,
   Perumbavoor, Angamaly, Kalady, Neriamangalam, or the Chalakudy
   tributary system.
7. **No tapped/interception status published for any drain.**
8. **No per-unit table exists for the Eloor side's small units** (Table 7
   is Edayar IDA only). The NGT May 2024 report naming the five
   permitted dischargers was cited second-hand via the cPeriyar profile;
   the report itself was not read. Table 7's "fabrication units" section
   is incomplete in the source PDF (only row 10 legible) — carried as a
   partial record.
9. **The KSPCB 2019 Action Plan itself could not be downloaded directly**
   (site would not load) — its Table 3 is used as reproduced in cPeriyar.
10. **WorldPop cross-check pending** (remote read fails; local India file
    incomplete at 463,478,845 of 1,650,056,866 bytes).
11. Town areas blank for 3 of 15 towns (Kalady; Eloor 10.71 km² CT vs
    14.21 km² municipality unresolved; Kochi 94.88 km² is M Corp. only).
    Neriamangalam literacy 84.63% is crude (literates/total), effective
    basis unconfirmed. Cheranalloor coords are a Nominatim bus-stop point
    (no Wikipedia coords exist). Thrippunithura 2026 winner not verified
    (named only in notes).

## Traps caught

- **Kerala 2026 election:** the brief said Kerala 2021 MLAs, but Kerala
  held its next Assembly election on 9 Apr 2026 (results 4 May 2026; UDF
  102/140, V. D. Satheesan now CM). The CSV uses 2026 winners
  (election year 2026 in every row), verified against MyNeta Kerala 2026
  plus ECI 2026 results for Peerumade (MyNeta's table is missing that
  row in every sort). Using 2021 names would present wrong sitting MLAs
  as of Nov 2026.
- **Bifurcation:** the river splits west of Aluva. The OSM main chain
  runs origin → Azhikode (Muttar/northern branch, 261.1 km mapped);
  Eloor-branch stations follow as PER-08…12. Way 204216861 (29.3 km) is
  a southern distributary from Aluva to Vembanad Lake and is EXCLUDED
  from the river line — the Eloor–Edayar belt sits on that arm, not the
  Munambam main stem. Drains/STPs are plotted at town points, so no
  coordinate conflict arises, but a future wiring worker should know
  the belt is on the distributary.
- **Muvattupuzha is NOT a Periyar tributary** (drains separately to
  Vembanad) — its FSTP is out on basin grounds too.
- **Two distinct 5 MLD plants at Elamkulam** (existing MBBR vs new
  AMRUT 2.0) — not a double-count.
- **Elamkulam AMRUT 2.0 award status is contradictory** across sources
  (MPR: retendering; AMRUT portal: Contract Awarded; Sep 2026: STP
  package re-tendered after no qualified bidders) — kept as "proposed",
  no contractor/award date recorded.
- **MPR prints the KMRL DPR due date as "31.09.2026"** — reproduced as
  printed. Elamkulam commissioning year conflicts (1959 vs 1970) and is
  not asserted.
- **Panachithodu = Unthithodu**, so one drain row, not two. Six
  same-drain BOD disagreements recorded as alternates (Pathalam Bridge
  360 vs 305 vs 240 mg/l; Aluva Market 420 vs 4.2; Edayattuchal 120 vs
  500).
- **Pathalam 2024 max BOD:** NWMP 2024 and PRS 2025 Annexure XIV agree
  on 3.5 mg/l; cPeriyar (2026) quotes 3.4 — file uses 3.5, 3.4 kept as
  the alternate.
- **CEPI:** Greater Kochi 75.08, rank 24 of 43 CPAs (CPCB 2009–10;
  57.94 on 2013 reassessment; 57.39 on the 2011 interim reassessment —
  both noted as alternates). 83 red-category industries in the 2010
  Action Plan vs 112 red + 46 orange of ~280 in the estate in the 2026
  compilation — different vintages, both recorded.
- **Unverified claim NOT used:** an Instagram infographic dated 27 Nov
  2026 citing an Amicus Curiae NGT report claiming 671 illegal outlets
  in Ernakulam — underlying report not retrieved.
- **Ambalamugal units excluded deliberately** (BPCL refinery, HOCL, FACT
  Ambalamugal drain via Chitrapuzha to Vembanad, not the Periyar).
- **Kochi population:** Wikipedia 677,381 matches no Census unit;
  M-Corp-only figures disagree by 472 (601,574 vs 602,046) — used
  unambiguous M Corp. + OG 633,553.
- **Name collisions:** two Kalady CTs (Ernakulam 20,380 vs Malappuram
  25,872) and two Cheranalloors (this row is the western Kanayannur
  one, code 628009). censusindia2011.com copies Aluva's 22,428 into its
  Kalady and Angamaly headlines, Alangad's 47,329 into Eloor, and gives
  a wrong 14,253 for Malayattoor (correct 14,494).

## Overlaps

**None.** `grep -ri periyar` over `data/ganga/` returns zero matches.
STP ids use the fresh STP-PER-001…011 prefix — no collision with any
existing river.

## Assembly corrections (logged here)

- `population.json` towns array was filled from `people.csv` (15 rows);
  corridor total unchanged (2,999,672).
- River headwaters chain (67.1 km) ends 10.0 m from the lower chain —
  joined with a disclosed 0.0002° tolerance; exact matching would have
  silently dropped the whole headwaters reach.
- Kulamavu's river-km is deliberately blank — its nearest-chain
  projection (125.1 km) would wrongly place it upstream of Panamkutty;
  the dam sits downstream of the Panamkutty inflow reach.

## Verification findings (verify_periyar.py: 64 pass / 0 fail / 3 findings)

- Drains towns with no people.csv row (4): Edappally, Edayar, Manjali,
  Munnar — localities, not Census towns (Edayar is the industrial area
  within Eloor; Edappally is a Kochi locality).
- STPs towns with no people.csv row (1): Kattappana (Idukki town, not
  on the main-stem towns list).
- Industries towns with no people.csv row (4): Edayar, Kakkanad, Nellad,
  Valayanchirangara — industrial localities (CETP sites).

No rows added silently; these are villages/localities, not errors.

## Wiring notes (for the next worker)

- Extend `loadRiverData`'s `stp_budgets.csv` load to Periyar (1 of 11
  rows disclosed).
- Industries have **no single effluent total** — do not sum the
  generation / capacity / estimate bases. The wiring text must lead
  with the zero-discharge norm vs ~55 units discharging after primary
  treatment only, and with the STP gap (6.65 MLD operational in Kochi),
  not with BOD means (all within the bathing limit).
- WQ per-year columns are 2024 snapshots only; the per-year chart will
  show "—" with the caveat (same pattern as Cauvery 2009).
- The 24.8 MLD figure's year is unsettled (`as_of` "n.d.") — do not
  present it with a year.
- MLAs are the **2026** winners; do not relabel them 2021.
