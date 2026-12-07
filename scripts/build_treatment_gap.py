#!/usr/bin/env python3
"""Rebuild data/treatment_gap.json from the repo's own data.

Inputs (all already in the repo — nothing is fetched or guessed):
  * data/treatment_gap_sources.csv — the published sewage-generation
    figure per town, with its source, year, and any alternate published
    figure where sources conflict. Only towns with a published figure
    are listed here (39 rows); every other town gets null generation.
  * data/<river>/stp_accountability.csv (Ganga) or stps.csv (other
    rivers) — installed / operational capacity and treated flow
    (utilised_mld) per plant, summed per town.
  * data/<river>/people.csv — town states (fallback when a town has no
    plants).

Rules (see research_notes/2026-11-29-sewage-gap-second-pass.md):
  * Generation is only ever a published figure. Never estimated.
  * installed_mld excludes "proposed" plants (Godavari has 80 of them);
    operational_mld sums plants with operational_status == "operational".
  * treated_mld sums utilised_mld where a flow is reported.
    treated_measured is false when no plant reports a flow, or when
    every reporting plant's flow exactly equals its capacity (a copied
    capacity, not a measurement). Patna is the exception: the repo has
    no treated flows for Patna, so its treated figure comes from the
    Bihar Monthly Progress Report (Nov 2025).
  * gap_mld = generated - treated, computed only when a generation
    figure and a measured treated figure both exist.
    gap_capacity_mld = generated - operational capacity.
  * Delhi and Kolkata are metro aggregates, not town rows: their
    generation figures are metro-wide, while the repo's "Delhi" and
    "Kolkata" rows are only the locality plants. The metro figures
    live on the metro aggregate objects; the locality rows carry no
    generation figure and no gap.

Usage:
    python3 scripts/build_treatment_gap.py [repo-root]

Rewrites data/treatment_gap.json in place. Standard library only.
"""

import csv
import json
import subprocess
import sys
from collections import Counter
from pathlib import Path

RIVERS = ["ganga", "yamuna", "sabarmati", "cauvery", "godavari",
          "hindon"]

# Metro aggregates: the generation figure is metro-wide; the town lists
# are the repo towns whose plants belong to the metro.
METROS = {
    "Delhi": {
        "river": "yamuna",
        "towns": ["Akshardham", "Chilla", "Coronation Pillar", "Delhi",
                  "Delhi Gate", "Ghitorni", "Keshopur", "Kondli",
                  "Mehrauli", "Molarband", "Najafgarh", "Narela",
                  "Nilothi", "Okhla", "Pappankalan", "Rithala", "Rohini",
                  "Sen Nursing Home", "Vasant Kunj", "Yamuna Vihar",
                  "Kapashera"],
        "notes": ("14 of 35 reporting plants report treated == capacity "
                  "(placeholder-suspect); treated is an upper bound. "
                  "Repo holds 3,077 MLD installed vs DJB 3,700 MLD "
                  "(Aug 2026) — ~623 MLD missing."),
    },
    "Kolkata": {
        "river": "ganga",
        "towns": ["Kolkata", "Howrah", "Kamarhati", "Bhatpara", "Titagarh",
                  "Panihati", "Barrackpore", "Naihati", "Halisahar",
                  "Kanchrapara", "Serampore", "Konnagar", "Chandannagar"],
        "notes": ("Generation figure flagged as looking high vs other "
                  "sources; the repo Kolkata row alone (174.5 MLD, KMC "
                  "area) must never be presented as the metro. Howrah "
                  "127 MLD and Kamarhati 60 MLD are entirely "
                  "non-operational in the repo."),
    },
}

# Towns whose generation figure is metro-wide and must NOT be attached
# to the locality row of the same name (see METROS above).
METRO_LOCALITY_ROWS = {("yamuna", "Delhi"), ("ganga", "Kolkata")}

# Patna: the repo has no treated flows, so the treated figure comes from
# the Bihar Monthly Progress Report instead.
PATNA_TREATED = {
    "treated_mld": 208.13,
    "treated_source": "Bihar Monthly Progress Report, Nov 2025",
    "treated_year": 2025,
}

AS_OF = "2026-11-29"


def fnum(value):
    try:
        return float(value) if str(value).strip() != "" else None
    except (TypeError, ValueError):
        return None


def load_plant_sums(root):
    """Per-(river, town) capacity/flow sums from the live plant files."""
    sums = {}
    states = {}
    for river in RIVERS:
        fname = ("stp_accountability.csv" if river == "ganga"
                 else "stps.csv")
        with open(root / "data" / river / fname, encoding="utf-8-sig",
                  newline="") as fh:
            for row in csv.DictReader(fh):
                key = (river, row["town"])
                d = sums.setdefault(key, {
                    "installed_ex_prop": 0.0, "operational": 0.0,
                    "treated": 0.0, "n": 0, "n_op": 0, "n_report": 0,
                    "n_placeholder": 0, "n_proposed": 0})
                cap = fnum(row.get("capacity_mld")) or 0.0
                used = fnum(row.get("utilised_mld"))
                status = (row.get("operational_status") or "").strip()
                d["n"] += 1
                if status == "proposed":
                    d["n_proposed"] += 1
                else:
                    d["installed_ex_prop"] += cap
                if status == "operational":
                    d["operational"] += cap
                    d["n_op"] += 1
                if used is not None:
                    d["treated"] += used
                    d["n_report"] += 1
                    if abs(used - cap) < 1e-9:
                        d["n_placeholder"] += 1
                states.setdefault(key, row.get("state"))
    return sums, states


def load_states(root, states):
    """Fill in states for towns with no plants, from people.csv."""
    for river in RIVERS:
        with open(root / "data" / river / "people.csv",
                  encoding="utf-8-sig", newline="") as fh:
            for row in csv.DictReader(fh):
                states.setdefault((river, row["town"]), row.get("state"))
    return states


def load_sources(root):
    """Published generation figures, keyed by (river, town)."""
    sources = {}
    with open(root / "data" / "treatment_gap_sources.csv",
              encoding="utf-8-sig", newline="") as fh:
        for row in csv.DictReader(fh):
            sources[(row["river"], row["town"])] = {
                "generated": fnum(row["sewage_generated_mld"]),
                "source": row["generation_source"] or None,
                "year": int(row["generation_year"])
                        if row["generation_year"].strip() else None,
                "alternate": fnum(row["generation_alternate_mld"]),
                "alternate_source":
                    row["generation_alternate_source"] or None,
            }
    return sources


def build_town_row(key, gen, sums, states):
    river, town = key
    d = sums.get(key)
    if d is None:
        inst = op = treated = 0.0
        n = n_op = n_rep = n_ph = n_prop = 0
    else:
        inst = round(d["installed_ex_prop"], 2)
        op = round(d["operational"], 2)
        treated = round(d["treated"], 2)
        n, n_op = d["n"], d["n_op"]
        n_rep, n_ph, n_prop = (d["n_report"], d["n_placeholder"],
                               d["n_proposed"])
    treated_source = "repo plant files (utilised_mld)"
    treated_year = None
    if key == ("ganga", "Patna"):
        treated = PATNA_TREATED["treated_mld"]
        treated_source = PATNA_TREATED["treated_source"]
        treated_year = PATNA_TREATED["treated_year"]
        treated_measured = True
    elif n_rep == 0 or n_ph == n_rep:
        treated_measured = False
    else:
        treated_measured = True
    generated = gen["generated"] if gen else None
    gen_source = gen["source"] if gen else None
    gen_year = gen["year"] if gen else None
    alt = gen["alternate"] if gen else None
    alt_source = gen["alternate_source"] if gen else None
    if key in METRO_LOCALITY_ROWS:
        # The generation figure is metro-wide; it belongs on the metro
        # aggregate, not on this locality row.
        generated = gen_source = gen_year = alt = alt_source = None
    gap = (round(generated - treated, 2)
           if generated is not None and treated_measured else None)
    gap_pct = (round(100 * gap / generated, 1)
               if gap is not None else None)
    gap_cap = (round(generated - op, 2)
               if generated is not None else None)
    if d is None:
        status = "no_plants"
    elif generated is None:
        status = "generation_missing"
    elif not treated_measured:
        status = "treated_missing"
    else:
        status = "verified"
    notes = []
    if 0 < n_ph < n_rep:
        notes.append(f"{n_ph} of {n_rep} reporting plants report "
                     "treated == capacity (placeholder-suspect)")
    if key == ("ganga", "Patna"):
        notes.append("Repo has no treated flows for Patna; treated "
                     "figure is from the Bihar MPR, Nov 2025")
    if key == ("ganga", "Meerut"):
        notes.append("No treatment plants in the repo for Meerut; its "
                     "people.csv row was restored by PR #32 (was missing "
                     "from the CSV)")
    if key in METRO_LOCALITY_ROWS:
        notes.append("Metro-wide generation figure lives on the metro "
                     "aggregate, not this row — this row is only the "
                     "locality plants; do not compute a gap from it.")
    return {
        "town": town, "river": river, "state": states.get(key),
        "sewage_generated_mld": generated,
        "generation_source": gen_source, "generation_year": gen_year,
        "generation_alternate_mld": alt,
        "generation_alternate_source": alt_source,
        "installed_mld": inst, "operational_mld": op,
        "treated_mld": treated if (n_rep or key == ("ganga", "Patna"))
                     else 0.0,
        "treated_source": treated_source, "treated_year": treated_year,
        "treated_measured": treated_measured,
        "gap_mld": gap, "gap_pct": gap_pct, "gap_capacity_mld": gap_cap,
        "plants_total": n, "plants_operational": n_op,
        "plants_proposed": n_prop, "plants_reporting_flow": n_rep,
        "data_status": status,
        "notes": "; ".join(notes) if notes else None,
        "as_of": AS_OF,
    }


def build_metro(name, spec, gen, sums):
    river = spec["river"]
    inst = op = tr = n = n_op = n_rep = n_ph = 0.0
    n = n_op = n_rep = n_ph = 0
    for town in spec["towns"]:
        d = sums.get((river, town))
        if d is None:
            print(f"warning: metro town {town} has no plants in the repo")
            continue
        inst += d["installed_ex_prop"]
        op += d["operational"]
        tr += d["treated"]
        n += d["n"]
        n_op += d["n_op"]
        n_rep += d["n_report"]
        n_ph += d["n_placeholder"]
    inst, op, tr = round(inst, 2), round(op, 2), round(tr, 2)
    measured = not (n_rep == 0 or n_ph == n_rep)
    generated = gen["generated"]
    gap = round(generated - tr, 2) if measured else None
    return {
        "metro": name, "river": river, "towns": spec["towns"],
        "metro_aggregate": True,
        "sewage_generated_mld": generated,
        "generation_source": gen["source"], "generation_year": gen["year"],
        "generation_alternate_mld": gen["alternate"],
        "generation_alternate_source": gen["alternate_source"],
        "installed_mld": inst, "operational_mld": op, "treated_mld": tr,
        "treated_source": "repo plant files (utilised_mld)",
        "treated_year": None, "treated_measured": measured,
        "gap_mld": gap,
        "gap_pct": round(100 * gap / generated, 1)
                   if gap is not None else None,
        "gap_capacity_mld": round(generated - op, 2),
        "plants_total": n, "plants_operational": n_op,
        "plants_reporting_flow": n_rep,
        "notes": spec["notes"], "as_of": AS_OF,
    }


def base_commit(root):
    """Short commit of the checkout the file was built from, if any."""
    try:
        out = subprocess.run(["git", "rev-parse", "--short", "HEAD"],
                             cwd=root, capture_output=True, text=True,
                             timeout=10)
        return out.stdout.strip() or None
    except (OSError, subprocess.SubprocessError):
        return None


def main(argv):
    root = Path(argv[1]).resolve() if len(argv) > 1 else \
        Path(__file__).resolve().parent.parent
    sums, states = load_plant_sums(root)
    states = load_states(root, states)
    sources = load_sources(root)
    keys = sorted(set(sums) | set(sources))
    towns = [build_town_row(key, sources.get(key), sums, states)
             for key in keys]
    metros = [build_metro(name, spec, sources[(spec["river"], name)], sums)
              for name, spec in METROS.items()]
    counts = Counter(t["data_status"] for t in towns)
    doc = {
        "meta": {
            "file": "data/treatment_gap.json",
            "title": "Sewage treatment gap per town",
            "generated_by": "scripts/build_treatment_gap.py",
            "as_of": AS_OF,
            "base_commit": base_commit(root),
            "method": ("sewage_generated_mld comes only from a published "
                       "source (null when not published — never "
                       "estimated). installed_mld / operational_mld / "
                       "treated_mld are summed from the repo plant files "
                       "(data/<river>/stp_accountability.csv or "
                       "stps.csv); installed excludes \"proposed\" plants. "
                       "treated_mld sums utilised_mld where a flow is "
                       "reported; treated_measured is false when no plant "
                       "reports a flow, or when every reporting plant's "
                       "flow exactly equals its capacity (a copied "
                       "capacity, not a measurement). gap_mld = generated "
                       "- treated, computed only when generation and a "
                       "measured treated figure both exist. "
                       "gap_capacity_mld = generated - operational "
                       "capacity. Patna's treated figure comes from the "
                       "Bihar Monthly Progress Report (Nov 2025), not the "
                       "repo, because the repo has no treated flows for "
                       "Patna. Metro aggregates (Delhi, Kolkata) are "
                       "separate objects, not town rows."),
            "coverage": {
                "towns_with_plants": len(sums),
                "town_rows": len(towns),
                "towns_with_generation_figure": sum(
                    1 for t in towns
                    if t["sewage_generated_mld"] is not None),
                "towns_with_computable_gap": sum(
                    1 for t in towns if t["gap_mld"] is not None),
                "towns_generation_missing":
                    counts.get("generation_missing", 0),
                "towns_treated_missing": counts.get("treated_missing", 0),
                "towns_no_plants": counts.get("no_plants", 0),
            },
            "research_note": ("research_notes/2026-11-29-sewage-gap-"
                              "second-pass.md (builds on "
                              "research_notes/2026-11-28-treatment-gap.md, "
                              "the first pass by s.advitya)"),
            "sources": [
                "Lok Sabha Unstarred Question 3014, 06.12.2019 (CPCB "
                "Status of Water Supply, Wastewater Generation and "
                "Treatment in Class-I Cities & Class-II Towns of India)",
                "Maharashtra Monthly Progress Report, Aug 2020 "
                "(NGT OA 673/2018), Annexure-I",
                "Bihar Monthly Progress Report, Nov 2025 "
                "(NGT OA 673/2018)",
                "Haryana Monthly Progress Report, Dec 2024 "
                "(NGT OA 673/2018)",
                "DPCC Monthly Progress Report, Aug 2026",
                "CPCB National Inventory of Sewage Treatment Plants, "
                "Mar 2021",
                "Rajya Sabha Unstarred Question 226, 02.02.2026 "
                "(Ganga-front STP monitoring Apr-Jul 2025)",
                "Lok Sabha Unstarred Question 3443, 23.03.2026",
                "PIB, Namami Gange Mission release, Dec 2025",
                "NITI Aayog, Urban Wastewater Scenario in India "
                "(whitepaper, Sept 2022) — 61,754 / 22,963 MLD are CPCB "
                "2015 figures",
            ],
        },
        "context": {
            "india": {
                "sewage_generated_mld": 72368, "installed_mld": 31841,
                "operational_mld": 26869, "treated_mld": 20235,
                "treated_pct": 28,
                "source": "CPCB National Inventory of Sewage Treatment "
                          "Plants, Mar 2021"},
            "ganga_front_towns": {
                "towns": 77, "sewage_generated_mld": 3558.5,
                "installed_mld": 2913.5, "treated_mld": 2042.6,
                "gap_mld": 1515.9,
                "source": "CPCB monitoring Apr-Jul 2025, via Rajya Sabha "
                          "USQ 226, Feb 2026"},
            "nmcg": {
                "sewerage_projects": 218, "sanctioned_mld": 6610,
                "stps_completed": 138, "completed_operational_mld": 3977,
                "stps_commissioned_2025": 25,
                "commissioned_2025_mld": 530,
                "source": "NMCG, as of Dec 2025 (via PIB, Dec 2025)"},
        },
        "towns": towns,
        "metro_aggregates": metros,
    }
    out = root / "data" / "treatment_gap.json"
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(doc, fh, indent=1, ensure_ascii=False)
    print(f"wrote {out}: {len(towns)} town rows, "
          f"{len(metros)} metro aggregates, "
          f"{counts.get('verified', 0)} computable gaps")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
