"""Recalculate PIE-Bench means from the 10 task categories in editbench.csv."""

import argparse
import csv
import math
from pathlib import Path


MODELS = ("SD-Turbo", "SwiftBrush v2")
METHODS = ("Original", "Drift correction", "Matched size")
WEIGHTS = {"clip": "n", "lpips": "bg_n", "psnr": "bg_n", "seconds": "n"}
TOTAL = "All edits"


def load_table(path):
    groups = {(model, method): {} for model in MODELS for method in METHODS}
    counts = {}
    with path.open(encoding="utf-8-sig", newline="") as stream:
        for line, row in enumerate(csv.DictReader(stream), start=2):
            group = groups[row["model"], row["method"]]
            task = row["task"]
            if not task or task in group:
                raise ValueError(f"Missing or duplicate task on line {line}")
            n, bg = int(row["n"]), int(row["bg_n"])
            if not 0 < bg <= n or counts.setdefault(task, (n, bg)) != (n, bg):
                raise ValueError(f"Invalid or inconsistent counts on line {line}")
            values = {name: float(row[name]) for name in WEIGHTS}
            if not all(math.isfinite(value) for value in values.values()):
                raise ValueError(f"Non-finite score on line {line}")
            group[task] = dict(values, n=n, bg_n=bg)

    if len(counts) != 11 or counts.get(TOTAL) != (700, 556):
        raise ValueError("Expected 10 categories and a total of 700 edits, 556 with background")
    for key, group in groups.items():
        if group.keys() != counts.keys():
            raise ValueError(f"Missing categories for {key}")
    return groups


def pool(group, label):
    """Exclude the published total from the calculation and use it as a check."""
    tasks = [row for name, row in group.items() if name != TOTAL]
    reference = group[TOTAL]
    for count in ("n", "bg_n"):
        if sum(row[count] for row in tasks) != reference[count]:
            raise ValueError(f"Count mismatch for {label}, {count}")

    means = {}
    for metric, count in WEIGHTS.items():
        weighted_sum = math.fsum(row[metric] * row[count] for row in tasks)
        mean = weighted_sum / sum(row[count] for row in tasks)
        # Each category and the independently calculated total have 10 decimal places.
        if not math.isclose(mean, reference[metric], abs_tol=1e-9, rel_tol=0):
            raise ValueError(f"Mean mismatch for {label}, {metric}")
        means[metric] = mean
    return means


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", nargs="?", type=Path,
                        default=Path(__file__).with_name("editbench.csv"),
                        help="CSV file, defaults to editbench.csv beside this script")
    args = parser.parse_args()
    try:
        groups = load_table(args.csv)
        results = {key: pool(group, key) for key, group in groups.items()}
    except (OSError, csv.Error, KeyError, TypeError, ValueError) as exc:
        parser.error(str(exc))

    print("Verified 6 totals against 60 task rows (700 edits, 556 with background).")
    for model in MODELS:
        print(f"\n{model}")
        print(f"{'Method':<19} {'CLIP':>9} {'LPIPS x1000':>12} {'PSNR dB':>10} {'s/edit':>10}")
        for method in METHODS:
            m = results[model, method]
            print(f"{method:<19} {m['clip']:9.4f} {m['lpips']:12.4f} "
                  f"{m['psnr']:10.4f} {m['seconds']:10.5f}")
        drift = results[model, "Drift correction"]
        for label in ("Original", "Matched size"):
            reference = results[model, label]
            delta = {key: drift[key] - reference[key] for key in WEIGHTS}
            print(f"Correction vs. {label}:")
            print(f"  LPIPS {delta['lpips'] / reference['lpips']:+.2%} relative, "
                  f"PSNR {delta['psnr']:+.3f} dB, CLIP {delta['clip']:+.4f}, "
                  f"time {delta['seconds']:+.5f} s/edit")


if __name__ == "__main__":
    main()
