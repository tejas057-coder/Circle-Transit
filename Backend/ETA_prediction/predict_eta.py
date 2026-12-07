from train_eta_models import eta_to_stop

def calculate_ETA(distance_to_next_stop:float,average_speed:float,current_speed_kmh:float,traffic_level:str,hour_of_day:int,minute_of_day:int,day_of_week:int
                  ,stop_dwell_time:float,route_id:int,next_stop_seq:int):
    

    bus = {"next_stop_seq": next_stop_seq, "distance_to_next_stop": distance_to_next_stop, "average_speed": average_speed,
        "current_speed_kmh": current_speed_kmh, "traffic_level": traffic_level, "hour_of_day": hour_of_day,
        "minute_of_day": minute_of_day, "day_of_week": day_of_week, "stop_dwell_time": stop_dwell_time}

    return(eta_to_stop("models/model_eta_to_stop.joblib", "data/route_segments.csv", route_id, "Dhantoli", bus))
    

#testing
print("Dhanatoli low traffic ETA:",round(calculate_ETA(2.1,14.0,12.0,"peak",10,30,0,30,4,4),3),"minutes")