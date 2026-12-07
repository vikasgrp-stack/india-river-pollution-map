#!/usr/bin/env python3
"""Validate the India River Pollution Map data files.

Checks every river's data under data/<river>/:

  1. Every .csv parses and every .geojson parses as a FeatureCollection.
  2. GeoJSON <-> CSV parity per layer: the same set of records in both files
     (catches rows present in one file but missing from the other, e.g. a
     town in people.geojson but not in people.csv).
  3. Coordinates are in range, and a Point feature's geometry matches the
     latitude/longitude properties in the same record (within 0.001 degrees
     — some files round the properties to 4 decimals while the geometry
     keeps full precision).
  4. Duplicate record ids inside a file. Ids are composite where the data
     needs it: drains and industries are keyed by (name, town), towns by
     (town, state), because the same drain or town name recurs in different
     towns or states. Water-quality stations are keyed by station code,
     falling back to the station name where no code was published.
  5. Numeric sanity: capacities, populations, BOD/DO/pH/faecal coliform
     inside plausible bounds; earliest year never after latest year.
     A plant running above its installed capacity is a warning, not an
     error — overloaded plants are a real finding in the source data.
  6. Every town named by an STP, drain or water-quality row exists in that
     river's people.csv (warning only — naming variants exist).
  7. Every data file the app loads (the per-river file lists in app.js, plus
     standards_comparison.csv, live_panel.json and religion_ruling.json)
     exists on disk.

Usage:
    python3 scripts/validate_data.py [repo-root]

Exit status is 1 when any ERROR is found, 0 otherwise. WARNINGs are
reported but do not fail the check: some reflect known data quirks
(geocoded stations sharing a town-centre coordinate, several plants on
one campus, unmeasured values left blank). Repeated warnings are
aggregated per file with a count instead of one line per record.

Standard library only, so it runs anywhere Python 3 runs, including the
GitHub Action that runs it on every pull request.
"""

import csv
import json
import re
import sys
from pathlib import Path

RIVERS = ["ganga", "yamuna", "sabarmati", "cauvery", "godavari"]

# layer -> (csv filename, geojson filename, required CSV columns)
LAYERS = {
    "stps": ("stp_accountability.csv", "stp_accountability.geojson"),
    "wq": ("water_quality.csv", "water_quality.geojson"),
    "drains": ("drains.csv", "drains.geojson"),
    "people": ("people.csv", "people.geojson"),
    "industries": ("industries.csv", "industries.geojson"),
    "courses": ("drain_courses.csv", "drain_courses.geojson"),
}

REQUIRED_COLUMNS = {
    "stps": ["plant_name", "town", "state", "capacity_mld", "latitude",
             "longitude"],
    "wq": ["station_code", "station", "state", "latitude", "longitude"],
    "drains": ["name", "town", "state", "latitude", "longitude"],
    "people": ["town", "state", "latitude", "longitude", "population_2011"],
    "industries": ["name", "town", "state", "latitude", "longitude"],
    "courses": ["drain_name"],
}

# CSV-only files (no GeoJSON counterpart): just parse + required columns.
CSV_ONLY = {
    "stp_budgets.csv": ["town"],
    "standards_comparison.csv": [],
}

# Files the app loads outside the per-river config (checked for existence).
APP_EXTRA_FILES = [
    "data/ganga/standards_comparison.csv",
    "data/live_panel.json",
    "data/religion_ruling.json",
]

# Geometry vs latitude/longitude properties may differ by rounding:
# some files round the properties to 4 decimals, geometry is exact.
COORD_TOL = 1e-3


class Report:
    def __init__(self):
        self.errors = []
        self.warnings = []
        # (kind, file) -> [count, example]
        self.aggregated = {}

    def error(self, where, msg):
        self.errors.append(f"ERROR {where}: {msg}")

    def warning(self, where, msg):
        self.warnings.append(f"WARNING {where}: {msg}")

    def aggregate(self, kind, where, example):
        """Count a repeated warning per file; one summary line at the end."""
        key = (kind, where)
        count, _ = self.aggregated.get(key, (0, example))
        self.aggregated[key] = (count + 1, example)

    def print_all(self):
        for line in self.errors + self.warnings:
            print(line)
        for (kind, where), (count, example) in sorted(self.aggregated.items()):
            print(f"WARNING {where}: {count} x {kind} (e.g. {example})")
        print(f"\n{len(self.errors)} error(s), "
              f"{len(self.warnings) + sum(c for c, _ in self.aggregated.values())} "
              f"warning(s)")


def parse_float(value):
    """Return a float, or None when the value is blank / not a number."""
    if value is None:
        return None
    if isinstance(value, (int, float)):
        return float(value)
    value = str(value).strip()
    if value == "":
        return None
    try:
        return float(value)
    except ValueError:
        return None


def record_key(layer, props):
    """The identity of one record, as a string, or '' when unidentifiable."""
    get = props.get
    if layer == "stps":
        return str(get("stp_id") or get("id") or "").strip()
    if layer == "wq":
        code = str(get("station_code") or "").strip()
        return code or str(get("station") or "").strip()
    if layer in ("drains",):
        name = str(get("name") or "").strip()
        town = str(get("town") or "").strip()
        return f"{name} | {town}" if name else ""
    if layer == "industries":
        # Several "unnamed — mixed industrial" markers share a name and a
        # town; the drain they mark is what distinguishes them.
        name = str(get("name") or "").strip()
        town = str(get("town") or "").strip()
        drain = str(get("drain_name") or "").strip()
        return f"{name} | {town} | {drain}" if name else ""
    if layer == "people":
        town = str(get("town") or "").strip()
        state = str(get("state") or "").strip()
        return f"{town} | {state}" if town else ""
    if layer == "courses":
        name = str(get("drain_name") or "").strip()
        town = str(get("town") or "").strip()
        return f"{name} | {town}" if name else ""
    return ""


def read_csv(path, report):
    """Return (header, rows) or (None, []) when the file cannot be read."""
    try:
        with open(path, encoding="utf-8-sig", newline="") as fh:
            rows = list(csv.DictReader(fh))
    except (OSError, csv.Error) as exc:
        report.error(str(path), f"cannot parse CSV: {exc}")
        return None, []
    header = list(rows[0].keys()) if rows else None
    if header is None:
        # Header-only file: DictReader gives no rows and no fieldnames
        # unless we read the header separately.
        with open(path, encoding="utf-8-sig", newline="") as fh:
            header = next(csv.reader(fh), None)
    return header, rows


def read_geojson(path, report):
    """Return the parsed FeatureCollection or None."""
    try:
        with open(path, encoding="utf-8") as fh:
            data = json.load(fh)
    except (OSError, json.JSONDecodeError) as exc:
        report.error(str(path), f"cannot parse GeoJSON: {exc}")
        return None
    if not isinstance(data, dict) or data.get("type") != "FeatureCollection":
        report.error(str(path), "not a GeoJSON FeatureCollection")
        return None
    if not isinstance(data.get("features"), list):
        report.error(str(path), "FeatureCollection has no features list")
        return None
    return data


def stp_files(river):
    """(csv, geojson) for the STP layer; Ganga's files are named
    stp_accountability.* instead of stps.*."""
    if river == "ganga":
        return ("stp_accountability.csv", "stp_accountability.geojson")
    return ("stps.csv", "stps.geojson")


def check_layer(root, river, layer, report, counts):
    """Parity + coordinate + numeric checks for one layer of one river."""
    d = root / "data" / river
    if layer == "stps":
        csv_name, gj_name = stp_files(river)
    else:
        csv_name, gj_name = LAYERS[layer]
    required = REQUIRED_COLUMNS[layer]
    csv_path = d / csv_name
    gj_path = d / gj_name
    rel = f"data/{river}"

    if not gj_path.exists():
        report.error(rel, f"missing {gj_name} (listed in app.js config)")
        return None
    gj = read_geojson(gj_path, report)
    if gj is None:
        return None
    counts[(river, layer, "geojson")] = len(gj["features"])

    csv_rows = None
    if csv_path.exists():
        header, csv_rows = read_csv(csv_path, report)
        counts[(river, layer, "csv")] = len(csv_rows)
        if header is not None:
            missing_cols = [c for c in required if c not in header]
            if missing_cols:
                report.error(str(csv_path),
                             f"missing required columns: {missing_cols}")
    else:
        # No CSV companion: the map still plots the GeoJSON, but the Data
        # tab cannot offer the table. Known for Ganga/Yamuna industries
        # and Ganga/Yamuna drain courses; warn, do not fail.
        report.warning(rel, f"no {csv_name} companion for {gj_name}")

    if not gj["features"] and (csv_rows is not None
                               and not csv_rows):
        report.warning(rel, f"{layer} layer is empty in both files")

    # --- GeoJSON feature checks ---
    gj_ids = {}
    for feat in gj["features"]:
        props = feat.get("properties") or {}
        fid = record_key(layer, props)
        if not fid:
            fid = str(feat.get("id") or "")
        if not fid:
            report.error(str(gj_path), "feature with no usable id")
            continue
        if layer == "wq" and not str(props.get("station_code") or "").strip():
            report.aggregate("station with no station code, keyed by name",
                             str(gj_path), fid)
        if fid in gj_ids:
            report.error(str(gj_path), f"duplicate id {fid!r} in GeoJSON")
        gj_ids[fid] = props
        check_coordinates(layer, props, feat.get("geometry"),
                          fid, str(gj_path), report)

    # --- CSV row checks + parity ---
    if csv_rows is not None:
        csv_ids = {}
        for row in csv_rows:
            rid = record_key(layer, row)
            if not rid:
                report.error(str(csv_path), "row with blank id")
                continue
            if layer == "wq" and not str(row.get("station_code") or "").strip():
                report.aggregate("station with no station code, keyed by name",
                                 str(csv_path), rid)
            if rid in csv_ids:
                report.error(str(csv_path), f"duplicate id {rid!r} in CSV")
            csv_ids[rid] = row
            lat = parse_float(row.get("latitude"))
            lon = parse_float(row.get("longitude"))
            if lat is None or lon is None:
                report.aggregate("blank latitude/longitude", str(csv_path), rid)
            else:
                if not -90 <= lat <= 90:
                    report.error(str(csv_path),
                                 f"{rid}: latitude {lat} out of range")
                if not -180 <= lon <= 180:
                    report.error(str(csv_path),
                                 f"{rid}: longitude {lon} out of range")
            check_numeric_values(layer, row, rid, str(csv_path), report)
        for rid in sorted(set(csv_ids) - set(gj_ids)):
            report.error(str(csv_path),
                         f"{rid}: in CSV but missing from {gj_name}")
        for rid in sorted(set(gj_ids) - set(csv_ids)):
            report.error(str(gj_path),
                         f"{rid}: in GeoJSON but missing from {csv_name}")
        # Shared coordinates are aggregated: several plants can share one
        # campus, and geocoded stations share a town-centre point by design.
        for label, idmap, path in (("CSV", csv_ids, csv_path),
                                   ("GeoJSON", gj_ids, gj_path)):
            seen = {}
            for rid, props in idmap.items():
                lat = parse_float(props.get("latitude"))
                lon = parse_float(props.get("longitude"))
                if lat is None or lon is None:
                    continue
                key = (round(lat, 7), round(lon, 7))
                if key in seen:
                    report.aggregate(
                        "records sharing one coordinate",
                        str(path), f"{rid} with {seen[key]}")
                else:
                    seen[key] = rid
    return gj_ids


def check_coordinates(layer, props, geom, fid, where, report):
    """Geometry-vs-properties + range checks for one GeoJSON feature."""
    lat = parse_float(props.get("latitude"))
    lon = parse_float(props.get("longitude"))
    if lat is not None and not -90 <= lat <= 90:
        report.error(where, f"{fid}: latitude {lat} out of range")
    if lon is not None and not -180 <= lon <= 180:
        report.error(where, f"{fid}: longitude {lon} out of range")
    if not isinstance(geom, dict):
        report.aggregate("null geometry", where, fid)
        return
    if geom.get("type") == "Point":
        coords = geom.get("coordinates")
        if not (isinstance(coords, list) and len(coords) == 2):
            report.error(where, f"{fid}: Point geometry without [lon, lat]")
            return
        glon, glat = parse_float(coords[0]), parse_float(coords[1])
        if glon is None or glat is None:
            report.error(where, f"{fid}: Point geometry with bad numbers")
            return
        if not -180 <= glon <= 180 or not -90 <= glat <= 90:
            report.error(where,
                         f"{fid}: geometry {[glon, glat]} out of range")
        if lat is None or lon is None:
            # Many GeoJSON files carry no latitude/longitude properties at
            # all (the CSV is the source for coordinates there); only the
            # geometry can be checked, and that is done by the range
            # checks above. Skip silently.
            pass
        elif abs(glat - lat) > COORD_TOL or abs(glon - lon) > COORD_TOL:
            report.error(where,
                         f"{fid}: geometry {[glon, glat]} does not match "
                         f"latitude/longitude {[lat, lon]}")
    elif geom.get("type") == "LineString":
        coords = geom.get("coordinates") or []
        for point in coords:
            if not (isinstance(point, list) and len(point) == 2
                    and parse_float(point[0]) is not None
                    and parse_float(point[1]) is not None
                    and -180 <= parse_float(point[0]) <= 180
                    and -90 <= parse_float(point[1]) <= 90):
                report.error(where,
                             f"{fid}: LineString has invalid coordinates")
                break


def check_numeric_values(layer, row, rid, where, report):
    """Plausibility checks on the numeric columns of one CSV row."""
    if layer == "stps":
        cap = parse_float(row.get("capacity_mld"))
        used = parse_float(row.get("utilised_mld"))
        if cap is not None and cap < 0:
            report.error(where, f"{rid}: negative capacity {cap}")
        if used is not None and used < 0:
            report.error(where, f"{rid}: negative utilised {used}")
        if cap is not None and used is not None and used > cap:
            # Overloaded plants are real (CPCB inspection data), not a
            # data error — warn so the Action list can surface them.
            report.warning(where,
                           f"{rid}: utilised {used} MLD above installed "
                           f"capacity {cap} MLD (plant overloaded?)")
    if layer == "people":
        pop = parse_float(row.get("population_2011"))
        if pop is not None and pop <= 0:
            report.error(where, f"{rid}: non-positive population {pop}")
    if layer == "wq":
        for col, lo, hi in (("bod_latest", 0, 100),
                            ("do_latest", 0, 20),
                            ("ph_latest", 0, 14),
                            ("fc_latest", 0, None)):
            val = parse_float(row.get(col))
            if val is None:
                continue
            if val < lo or (hi is not None and val > hi):
                report.warning(where,
                               f"{rid}: {col}={val} outside {lo}..{hi}")
        y1 = parse_float(row.get("bod_earliest_year"))
        y2 = parse_float(row.get("bod_latest_year"))
        if y1 is not None and y2 is not None and y1 > y2:
            report.error(where,
                         f"{rid}: earliest year {y1} after latest {y2}")
    if layer == "drains":
        bod = parse_float(row.get("bod_mg_l"))
        if bod is not None and (bod < 0 or bod > 2000):
            report.warning(where, f"{rid}: bod_mg_l={bod} implausible")


def check_town_references(root, river, report, people_towns):
    """Warn when an STP/drain/WQ row names a town absent from people.csv."""
    d = root / "data" / river
    for csv_name, id_col in (("stp_accountability.csv", "stp_id"),
                             ("stps.csv", "id"),
                             ("drains.csv", "name"),
                             ("water_quality.csv", "station_code")):
        path = d / csv_name
        if not path.exists():
            continue
        _, rows = read_csv(path, report)
        for row in rows:
            town = (row.get("town") or "").strip()
            if town and town not in people_towns:
                report.aggregate("town not in people.csv", str(path),
                                 f"{row.get(id_col)}: {town!r}")


def check_app_files(root, report):
    """Every data file the app loads must exist on disk."""
    app_js = root / "app.js"
    if not app_js.exists():
        report.error("app.js", "missing")
        return
    text = app_js.read_text(encoding="utf-8")
    rivers_block = text.split("const RIVERS", 1)[-1].split("\n};", 1)[0]
    # Each river entry has dir: 'data/<river>' and a files: {...} dict of
    # bare filenames; join them and check each file exists.
    for match in re.finditer(
            r"dir: '(data/[a-z]+)',\s*files: \{([^}]*)\}", rivers_block):
        directory, files_block = match.groups()
        for fname in re.findall(r"'([a-z0-9_.-]+\.(?:geojson|json))'",
                                files_block):
            if not (root / directory / fname).exists():
                report.error("app.js",
                             f"references missing file {directory}/{fname}")
    for ref in APP_EXTRA_FILES:
        if not (root / ref).exists():
            report.error("app.js", f"references missing file {ref}")
    # JSON side files must at least parse.
    for path in sorted((root / "data").rglob("population.json")):
        try:
            json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            report.error(str(path), f"cannot parse: {exc}")
    for name in ("live_panel.json", "religion_ruling.json"):
        path = root / "data" / name
        if path.exists():
            try:
                json.loads(path.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError) as exc:
                report.error(str(path), f"cannot parse: {exc}")


def check_csv_only(root, river, report):
    """Parse the CSVs that have no GeoJSON counterpart."""
    d = root / "data" / river
    for name, required in CSV_ONLY.items():
        path = d / name
        if not path.exists():
            continue
        header, rows = read_csv(path, report)
        if header is not None:
            missing = [c for c in required if c not in header]
            if missing:
                report.error(str(path), f"missing required columns: {missing}")


# A plant listed under two rivers double-counts its capacity in every
# total. Two different plants can share a town and a capacity by
# coincidence (Chennai has two 10 MLD plants, one in the Adyar file
# and one in the Cooum file), so those known-distinct pairs are
# allowlisted with the rivers allowed to share them; anything else
# is an error.
KNOWN_DISTINCT_TOWN_CAPACITY = {
    # Adyar STP-ADY-004 Nesapakkam TTUF (13.0346, 80.1932) vs Cooum
    # STP-COO-004 CRRT Langs Garden TTUF (13.08404, 80.28274):
    # different plants, different sites, same town + capacity.
    ("chennai", 10.0): {"adyar", "cooum"},
}


def check_cross_river_stp_dupes(root, report):
    """Fail on a plant appearing in two rivers' STP files.

    Catches (a) the same (town, capacity_mld) in two rivers and
    (b) the same satellite-verified coordinates in two rivers.
    Scans every data/*/stps.csv plus Ganga's stp_accountability.csv,
    not just the five rivers the per-layer checks cover.
    """
    by_town_cap = {}
    by_verified_coord = {}
    stp_paths = sorted((root / "data").glob("*/stps.csv"))
    ganga = root / "data" / "ganga" / "stp_accountability.csv"
    if ganga.exists():
        stp_paths.append(ganga)
    for path in stp_paths:
        river = path.parent.name
        _header, rows = read_csv(path, report)
        for row in rows:
            rid = str(row.get("id") or row.get("stp_id") or "").strip()
            town = str(row.get("town") or "").strip().lower()
            cap = parse_float(row.get("capacity_mld"))
            if town and cap is not None:
                by_town_cap.setdefault((town, cap), []).append(
                    (river, rid, str(row.get("plant_name") or "")))
            lat = parse_float(row.get("latitude"))
            lon = parse_float(row.get("longitude"))
            verified = (str(row.get("coord_accuracy") or "").strip()
                        == "satellite-verified")
            if verified and lat is not None and lon is not None:
                by_verified_coord.setdefault(
                    (round(lat, 6), round(lon, 6)), []).append(
                        (river, rid, str(row.get("plant_name") or "")))
    for (town, cap), hits in sorted(by_town_cap.items()):
        rivers = {h[0] for h in hits}
        if len(rivers) < 2:
            continue
        allowed = KNOWN_DISTINCT_TOWN_CAPACITY.get((town, cap), set())
        if rivers <= allowed:
            continue
        detail = "; ".join(f"{r}:{i} ({n})" for r, i, n in hits)
        report.error(
            "cross-river STP duplicate",
            f"town {town!r} capacity {cap} MLD in rivers "
            f"{sorted(rivers)}: {detail}")
    for coord, hits in sorted(by_verified_coord.items()):
        rivers = {h[0] for h in hits}
        if len(rivers) < 2:
            continue
        detail = "; ".join(f"{r}:{i} ({n})" for r, i, n in hits)
        report.error(
            "cross-river STP duplicate",
            f"satellite-verified coordinates {coord} in rivers "
            f"{sorted(rivers)}: {detail}")


def main(argv):
    root = Path(argv[1]).resolve() if len(argv) > 1 else \
        Path(__file__).resolve().parent.parent
    report = Report()
    counts = {}
    for river in RIVERS:
        d = root / "data" / river
        if not d.is_dir():
            report.error(f"data/{river}", "river directory missing")
            continue
        people_towns = set()
        for layer in ("stps", "wq", "drains", "people", "industries",
                      "courses"):
            gj_ids = check_layer(root, river, layer, report, counts)
            if layer == "people" and gj_ids is not None:
                people_towns = {key.split(" | ")[0] for key in gj_ids}
        check_town_references(root, river, report, people_towns)
        check_csv_only(root, river, report)
    check_cross_river_stp_dupes(root, report)
    check_app_files(root, report)

    print("== counts (csv rows / geojson features) ==")
    for river in RIVERS:
        parts = []
        for layer in ("stps", "wq", "drains", "people", "industries",
                      "courses"):
            c = counts.get((river, layer, "csv"))
            g = counts.get((river, layer, "geojson"))
            parts.append(f"{layer}: {c if c is not None else '-'}/"
                         f"{g if g is not None else '-'}")
        print(f"  {river}: " + ", ".join(parts))
    report.print_all()
    return 1 if report.errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
