from pydantic import BaseModel, Field
from typing import Literal, Optional


class Inputschemas(BaseModel):
    """
    Input schema for The ETA prediction Model.
    """

    #Literal types for traffic_level
    traffic_levels = Literal["low", "normal", "peak"] 
   
    route_id: int = Field(gt=0, description="Route ID for the bus route.(1,2,4,5)")
    next_stop_name: str = Field(description="Name of the next stop.")
    distance_to_next_stop: float = Field(gt=0, description="Distance to the next stop in kilometers.")
    average_speed: float = Field(gt=0, description="Average speed of the bus in kilometers per hour.")
    current_speed_kmh: float = Field(gt=0, description="Current speed of the bus in kilometers per hour.")
    traffic_level: traffic_levels
    hour_of_day: int = Field(ge=0, le=23, description="Hour of the day (0-23).")
    minute_of_day: int = Field(ge=0, le=59, description="Minute of the day (0-59).")
    day_of_week: int = Field(ge=0, le=6, description="Day of the week (0-6, where 0 is Monday).")
    stop_dwell_time: float = Field(ge=0, description="Dwell time at the futurestops in seconds.")
    next_stop_seq: int = Field(gt=0, description="Sequence number of the next stop.")