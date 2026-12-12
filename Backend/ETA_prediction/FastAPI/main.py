from fastapi import FastAPI
from train_eta_models import eta_to_stop
from validation_schemas.input_schema import Inputschemas

app=FastAPI(title="ETA Prediction API", description="This API predicts the Estimated Time of Arrival (ETA) for buses at their next stops.", version="1.0.0")


@app.post("/predict_eta", summary="Predict ETA for the next stop", response_description="Estimated Time of Arrival in minutes")
def calculate_ETA(data:Inputschemas):
    try:
        bus = {"next_stop_seq": data.next_stop_seq, "distance_to_next_stop": data.distance_to_next_stop, "average_speed": data.average_speed,
            "current_speed_kmh": data.current_speed_kmh, "traffic_level": data.traffic_level.lower(), "hour_of_day": data.hour_of_day,
            "minute_of_day": data.minute_of_day, "day_of_week": data.day_of_week, "stop_dwell_time": data.stop_dwell_time}

        Pred_ETA=eta_to_stop("models/model_eta_to_stop.joblib", "data/route_segments.csv", data.route_id, data.next_stop_name, bus)

        if Pred_ETA is None:
            return {"Error": "ETA prediction failed. Please check the input data."}
        
        return {"ETA": f"{round(Pred_ETA,3)} Minutes"}
    
    except Exception as e:
        print(f"Error occurred during ETA calculation: {e}")
        return {"Error occurred during ETA calculation": str(e)}


if __name__=="__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

#testing
'''info=Inputschemas(route_id=1, next_stop_name="Dhantoli", distance_to_next_stop=2.1, average_speed=14.0, current_speed_kmh=12.0, traffic_level="peak", hour_of_day=10, minute_of_day=30, day_of_week=0, stop_dwell_time=30, next_stop_seq=4)
'''