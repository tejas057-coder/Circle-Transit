#!/usr/bin/env python3
"""
ETA to ANY stop ahead of the bus (e.g. the stop where a passenger is waiting, 1-15 km away).

Training data: eta_dataset_multistop.csv  (one row per GPS ping x stop ahead; target = minutes until the bus reaches that stop)
Evaluation   : 5-fold cross-validation grouped by trip, error reported by distance-to-passenger bucket.

usage: python train_eta_to_stop.py [path/to/eta_dataset_multistop.csv] [output_folder]
       (no arguments: looks for the dataset next to this script / in the current folder)
needs: pandas numpy scikit-learn joblib

Serving: see eta_to_stop() at the bottom.
"""
import sys, os
import numpy as np, pandas as pd, joblib
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.model_selection import GroupKFold

TARGET = "actual_eta_minutes"
LEVELS = {"low": 0, "normal": 1, "peak": 2}
FEATURES = ["distance_to_target", "stops_to_target", "distance_to_next_stop", "average_speed", "current_speed_kmh",
            "traffic_code", "hour_of_day", "minute_of_day", "day_of_week", "stop_dwell_time", "route_id", "next_stop_seq"]
CATEGORICAL = ["route_id"]
BUCKETS = [-0.01, 1, 3, 6, 10, 100]
BUCKET_NAMES = ["0-1 km", "1-3 km", "3-6 km", "6-10 km", "10+ km"]


def load(path):
    d = pd.read_csv(path)
    d["traffic_code"] = d["traffic_level"].map(LEVELS)
    return d


def prep(df):
    X = df[FEATURES].copy()
    for c in CATEGORICAL:
        X[c] = X[c].astype("category")
    return X


def make_model():
    return HistGradientBoostingRegressor(max_iter=500, learning_rate=0.06, max_leaf_nodes=31, min_samples_leaf=40,
                                         l2_regularization=1.0, early_stopping=True, validation_fraction=0.1,
                                         categorical_features="from_dtype", random_state=42)


def baseline(df):
    return df["distance_to_target"] / df["average_speed"].clip(lower=10.0) * 60.0


def main(path, outdir):
    os.makedirs(outdir, exist_ok=True)
    d = load(path)
    y = d[TARGET].values
    pred_b, pred_m = baseline(d).values, np.zeros(len(d))
    for tr, te in GroupKFold(n_splits=5).split(d, y, groups=d["trip_id"]):
        pred_m[te] = make_model().fit(prep(d.iloc[tr]), y[tr]).predict(prep(d.iloc[te]))
    err_b, err_m = np.abs(y - pred_b), np.abs(y - pred_m)

    print(f"rows {len(d)}, trips {d.trip_id.nunique()}, 5-fold CV grouped by trip")
    print(f"overall MAE (min):  baseline {err_b.mean():.3f}   model {err_m.mean():.3f}\n")
    t = pd.DataFrame({"bucket": pd.cut(d.distance_to_target, BUCKETS, labels=BUCKET_NAMES), "actual": y,
                      "err_b": err_b, "err_m": err_m})
    g = t.groupby("bucket", observed=True)
    out = pd.DataFrame({"rows": g.size(), "mean_actual_eta": g.actual.mean(), "MAE_baseline": g.err_b.mean(),
                        "MAE_model": g.err_m.mean(), "model_error_%": g.err_m.sum() / g.actual.sum() * 100})
    print("error by distance between bus and passenger stop (minutes):")
    print(out.round(2).to_string())
    print("\nmodel error % by traffic level:")
    print((pd.DataFrame({"tl": d.traffic_level, "e": err_m, "a": y}).groupby("tl").apply(lambda x: x.e.sum() / x.a.sum() * 100)).round(1).to_string())

    model = make_model().fit(prep(d), y)
    joblib.dump({"model": model, "features": FEATURES, "levels": LEVELS}, os.path.join(outdir, "model_eta_to_stop.joblib"))
    print("\nsaved", os.path.join(outdir, "model_eta_to_stop.joblib"))


# ----------------------------------------------------------------------------- serving helper
def eta_to_stop(model_path, segments_csv, route_id, passenger_stop, bus):
    """
    Minutes until the bus reaches the passenger's stop.

    model_path     : path to model_eta_to_stop.joblib
    segments_csv   : route_segments.csv (made by the simulator; gives stop order and distances between stops)
    route_id       : 1, 2, 4 or 5
    passenger_stop : stop name exactly as in route_segments.csv, e.g. "Hingna T Point"
    bus            : dict with the bus's current state:
        next_stop_seq          position (1-based) of the stop the bus is heading to
        distance_to_next_stop  km left to that stop
        average_speed          km/h over the last ~5 minutes
        current_speed_kmh      km/h right now
        traffic_level          "low" | "normal" | "peak"
        hour_of_day, minute_of_day (0-1439), day_of_week (0=Mon)
        stop_dwell_time        seconds (time standing at the current/last stop)
    """
    b = joblib.load(model_path)
    seg = pd.read_csv(segments_csv)
    seg = seg[seg.route_id == route_id].sort_values("seq")
    stops = [seg.iloc[0].from_stop] + list(seg.to_stop)
    if passenger_stop not in stops:
        raise ValueError("stop %r not on route %d. Stops: %s" % (passenger_stop, route_id, stops))
    target_seq = stops.index(passenger_stop) + 1
    n = int(bus["next_stop_seq"])
    if target_seq < n:
        raise ValueError("bus already passed %r (it is heading to stop #%d, %r)" % (passenger_stop, n, stops[n - 1]))
    dist = float(bus["distance_to_next_stop"]) + float(seg[(seg.seq >= n) & (seq_lt(seg, target_seq))].used_km.sum())
    row = dict(bus, route_id=route_id, distance_to_target=dist, stops_to_target=target_seq - n + 1,
               traffic_code=b["levels"][bus["traffic_level"]])
    X = pd.DataFrame([row])[b["features"]]
    for c in CATEGORICAL:
        X[c] = X[c].astype("category")
    return float(b["model"].predict(X)[0])


def seq_lt(seg, target_seq):
    return seg.seq < target_seq        # segment i joins stop i -> stop i+1, so segments n .. target_seq-1 lie between them


if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    out_dir = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, "models")

    def find_dataset():
        seen = []
        for folder in dict.fromkeys([here, os.getcwd()]):
            for fn in sorted(os.listdir(folder)):
                p = os.path.join(folder, fn)
                if os.path.isfile(p):
                    seen.append(p)
                    if "csv" in fn.lower():
                        try:
                            with open(p, "r", encoding="utf-8-sig") as f:
                                if "distance_to_target" in f.readline():
                                    return p, seen
                        except Exception:
                            pass
        return None, seen

    if len(sys.argv) > 1:
        csv_path = sys.argv[1]
        if not os.path.exists(csv_path):
            sys.exit("File not found: %s" % csv_path)
    else:
        csv_path, seen = find_dataset()
        if csv_path is None:
            sys.exit("No multistop dataset found (a CSV whose header has 'distance_to_target'). Looked in:\n  %s\n  %s\n"
                     "Files seen:\n  %s" % (here, os.getcwd(), "\n  ".join(seen) or "(none)"))
    print("Using dataset:", csv_path)
    main(csv_path, out_dir)