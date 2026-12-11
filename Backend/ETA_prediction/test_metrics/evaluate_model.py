#!/usr/bin/env python3
"""
Evaluate a trained ETA model: MAE, MSE, RMSE, R2, median error, % error, and "within +-1 / +-2 minutes" accuracy,
overall and split by traffic level, by distance between bus and passenger, by route, and by traffic x distance.
Everything is compared against a simple baseline (distance / average speed).

usage:
  python evaluate_model.py --model models/model_eta_to_stop.joblib --data eta_dataset_multistop_test.csv
  python evaluate_model.py            # no arguments: finds the model (*.joblib) and test CSV next to this script

  --out   folder for the report files (default: ./evaluation_report)

Use a TEST file the model was NOT trained on (eta_dataset_multistop_test.csv). Scoring on the training file gives
flattering numbers and should not be shown as the result.

Works with both model types:
  model_eta_to_stop.joblib  + a *_multistop CSV   (ETA to any stop ahead; distance column = distance_to_target)
  model_A_no_latlon.joblib  + eta_dataset.csv     (ETA to the next stop;  distance column = distance_to_next_stop)

needs: pandas numpy scikit-learn joblib  (matplotlib optional, for the charts)
"""
import sys, os, argparse
import numpy as np, pandas as pd, joblib

TARGET = "actual_eta_minutes"
BUCKETS = [-0.01, 1, 3, 6, 10, 1000]
BUCKET_NAMES = ["0-1 km", "1-3 km", "3-6 km", "6-10 km", "10+ km"]
TRAFFIC_ORDER = ["low", "normal", "peak"]


# ----------------------------------------------------------------------------- metrics
def metrics(y, p):
    y, p = np.asarray(y, float), np.asarray(p, float)
    e = p - y
    ae = np.abs(e)
    ss_tot = ((y - y.mean()) ** 2).sum()
    big = y >= 1.0                                           # MAPE is meaningless for ETAs of a few seconds
    return {
        "rows": len(y),
        "MAE_min": ae.mean(),
        "MSE": (e ** 2).mean(),
        "RMSE_min": np.sqrt((e ** 2).mean()),
        "R2": 1 - (e ** 2).sum() / ss_tot if ss_tot > 0 else np.nan,
        "median_AE_min": np.median(ae),
        "p90_AE_min": np.percentile(ae, 90),
        "bias_min": e.mean(),                                # + = model predicts too late, - = too early
        "WAPE_%": ae.sum() / y.sum() * 100 if y.sum() > 0 else np.nan,
        "MAPE_%(actual>=1min)": (ae[big] / y[big]).mean() * 100 if big.any() else np.nan,
        "within_1min_%": (ae <= 1).mean() * 100,
        "within_2min_%": (ae <= 2).mean() * 100,
        "mean_actual_eta_min": y.mean(),
    }


def table(df, group_cols, pred_col):
    rows = []
    for key, g in df.groupby(group_cols, observed=True, sort=True):
        m = metrics(g[TARGET], g[pred_col]); m_b = metrics(g[TARGET], g["pred_baseline"])
        key = key if isinstance(key, tuple) else (key,)
        rows.append({**dict(zip(group_cols, key)), **m, "baseline_MAE_min": m_b["MAE_min"],
                     "MAE_improvement_%": (1 - m["MAE_min"] / m_b["MAE_min"]) * 100 if m_b["MAE_min"] else np.nan})
    return pd.DataFrame(rows)


# ----------------------------------------------------------------------------- helpers
def find_files():
    here = os.path.dirname(os.path.abspath(__file__))
    model = data = None
    for folder in dict.fromkeys([here, os.path.join(here, "models"), os.getcwd(), os.path.join(os.getcwd(), "models")]):
        if not os.path.isdir(folder):
            continue
        for fn in sorted(os.listdir(folder)):
            p = os.path.join(folder, fn)
            if model is None and fn.endswith(".joblib") and "eta_to_stop" in fn:
                model = p
            if data is None and fn.lower().endswith(".csv") and "test" in fn.lower():
                with open(p, encoding="utf-8-sig") as f:
                    if TARGET in f.readline():
                        data = p
    if model is None:                                         # fall back to any model
        for folder in dict.fromkeys([here, os.path.join(here, "models"), os.getcwd(), os.path.join(os.getcwd(), "models")]):
            if os.path.isdir(folder):
                for fn in sorted(os.listdir(folder)):
                    if fn.endswith(".joblib"):
                        return os.path.join(folder, fn), data
    return model, data


def predict(bundle, df):
    df = df.copy()
    df["traffic_code"] = df["traffic_level"].map(bundle["levels"])
    X = df[bundle["features"]].copy()
    if "route_id" in X:
        X["route_id"] = X["route_id"].astype("category")
    return bundle["model"].predict(X)


def pretty(df):
    return df.round(2).to_string(index=False)


# ----------------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--model"); ap.add_argument("--data"); ap.add_argument("--out", default="evaluation_report")
    a = ap.parse_args()
    model_path, data_path = a.model, a.data
    if not model_path or not data_path:
        m, d = find_files()
        model_path, data_path = model_path or m, data_path or d
    if not model_path or not os.path.exists(model_path):
        sys.exit("Model file (.joblib) not found. Pass it with --model path/to/model.joblib")
    if not data_path or not os.path.exists(data_path):
        sys.exit("Test CSV not found. Pass it with --data path/to/eta_dataset_multistop_test.csv "
                 "(it must have an 'actual_eta_minutes' column)")
    os.makedirs(a.out, exist_ok=True)
    print("Model :", model_path); print("Data  :", data_path)

    bundle = joblib.load(model_path)
    df = pd.read_csv(data_path)
    dist_col = "distance_to_target" if "distance_to_target" in df.columns else "distance_to_next_stop"
    missing = [c for c in bundle["features"] if c not in df.columns and c != "traffic_code"]
    if missing:
        sys.exit("This model needs columns that the data file does not have: %s\n"
                 "(Use the multistop test file with model_eta_to_stop.joblib, and eta_dataset.csv with model_A/B.)" % missing)
    df["pred_model"] = predict(bundle, df).clip(min=0)
    df["pred_baseline"] = df[dist_col] / df["average_speed"].clip(lower=10.0) * 60.0
    df["distance_group"] = pd.cut(df[dist_col], BUCKETS, labels=BUCKET_NAMES, ordered=True)
    df["traffic_level"] = pd.Categorical(df["traffic_level"], TRAFFIC_ORDER, ordered=True)
    df["abs_error"] = (df["pred_model"] - df[TARGET]).abs()

    n_trips = df["trip_id"].nunique() if "trip_id" in df else "?"
    print(f"Rows  : {len(df)}   trips: {n_trips}   distance column: {dist_col}\n")

    overall = pd.DataFrame([{"model": "ML model", **metrics(df[TARGET], df["pred_model"])},
                            {"model": "baseline (distance / avg speed)", **metrics(df[TARGET], df["pred_baseline"])}])
    by_traffic = table(df, ["traffic_level"], "pred_model")
    by_dist = table(df, ["distance_group"], "pred_model")
    by_route = table(df, ["route_id"], "pred_model")
    cross = table(df, ["traffic_level", "distance_group"], "pred_model")

    show = ["rows", "MAE_min", "MSE", "RMSE_min", "R2", "within_1min_%", "within_2min_%", "WAPE_%"]
    print("=== OVERALL ===");                       print(pretty(overall[["model"] + show]))
    cols = ["rows", "mean_actual_eta_min", "MAE_min", "MSE", "RMSE_min", "R2", "WAPE_%", "within_1min_%", "baseline_MAE_min", "MAE_improvement_%"]
    print("\n=== BY TRAFFIC LEVEL ===");            print(pretty(by_traffic[["traffic_level"] + cols]))
    print("\n=== BY DISTANCE (bus -> passenger) ==="); print(pretty(by_dist[["distance_group"] + cols]))
    print("\n=== BY ROUTE ===");                    print(pretty(by_route[["route_id"] + cols]))
    print("\n=== TRAFFIC x DISTANCE: MAE in minutes ===")
    print(cross.pivot(index="traffic_level", columns="distance_group", values="MAE_min").reindex(columns=BUCKET_NAMES).round(2).to_string())
    print("\n=== TRAFFIC x DISTANCE: error as % of actual time (WAPE) ===")
    print(cross.pivot(index="traffic_level", columns="distance_group", values="WAPE_%").reindex(columns=BUCKET_NAMES).round(1).to_string())
    print("\n=== TRAFFIC x DISTANCE: rows ===")
    print(cross.pivot(index="traffic_level", columns="distance_group", values="rows").reindex(columns=BUCKET_NAMES).to_string())

    for name, t in (("metrics_overall", overall), ("metrics_by_traffic", by_traffic), ("metrics_by_distance", by_dist),
                    ("metrics_by_route", by_route), ("metrics_traffic_x_distance", cross)):
        t.round(4).to_csv(os.path.join(a.out, name + ".csv"), index=False)
    keep = [c for c in ["trip_id", "timestamp", "route_id", "traffic_level", dist_col, TARGET, "pred_model", "pred_baseline", "abs_error"] if c in df]
    df[keep].round(3).to_csv(os.path.join(a.out, "predictions.csv"), index=False)

    '''try:
        import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
        fig, ax = plt.subplots(1, 3, figsize=(17, 4.8))
        samp = df.sample(min(4000, len(df)), random_state=0)
        ax[0].scatter(samp[TARGET], samp["pred_model"], s=4, alpha=0.35)
        lim = [0, max(samp[TARGET].max(), samp["pred_model"].max())]
        ax[0].plot(lim, lim, "k--", lw=1); ax[0].set_xlabel("actual ETA (min)"); ax[0].set_ylabel("predicted ETA (min)")
        ax[0].set_title("Predicted vs actual (dashed = perfect)")
        pv = cross.pivot(index="distance_group", columns="traffic_level", values="MAE_min").reindex(index=BUCKET_NAMES, columns=TRAFFIC_ORDER)
        pv.plot(kind="bar", ax=ax[1], rot=0); ax[1].set_ylabel("MAE (min)"); ax[1].set_xlabel(""); ax[1].set_title("MAE by distance and traffic level")
        bd = by_dist.set_index("distance_group")[["MAE_min", "baseline_MAE_min"]].rename(columns={"MAE_min": "ML model", "baseline_MAE_min": "baseline"})
        bd.plot(kind="bar", ax=ax[2], rot=0); ax[2].set_ylabel("MAE (min)"); ax[2].set_xlabel(""); ax[2].set_title("Model vs baseline by distance")
        plt.tight_layout(); fig.savefig(os.path.join(a.out, "evaluation_charts.png"), dpi=150)
        print("\nSaved charts  :", os.path.join(a.out, "evaluation_charts.png"))
    except Exception as e:
        print("\n(charts skipped: %s)" % e)'''
    print("Saved tables  : %s/*.csv   (predictions.csv has every row's prediction)" % a.out)


if __name__ == "__main__":
    main()
