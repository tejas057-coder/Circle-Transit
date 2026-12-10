from train_eta_models import eta_to_stop
from validation_schemas.input_schema import Inputschemas

def calculate_ETA(data:Inputschemas):
    

    bus = {"next_stop_seq": data.next_stop_seq, "distance_to_next_stop": data.distance_to_next_stop, "average_speed": data.average_speed,
        "current_speed_kmh": data.current_speed_kmh, "traffic_level": data.traffic_level, "hour_of_day": data.hour_of_day,
        "minute_of_day": data.minute_of_day, "day_of_week": data.day_of_week, "stop_dwell_time": data.stop_dwell_time}

    return(eta_to_stop("models/model_eta_to_stop.joblib", "data/route_segments.csv", data.route_id, data.next_stop_name, bus))
    

#testing
info=Inputschemas(route_id=1, next_stop_name="Dhantoli", distance_to_next_stop=2.1, average_speed=14.0, current_speed_kmh=12.0, traffic_level="peak", hour_of_day=10, minute_of_day=30, day_of_week=0, stop_dwell_time=30, next_stop_seq=4)
print("Dhanatoli low traffic ETA:",round(calculate_ETA(info),3),"minutes")