from pydantic import BaseModel, field
from typing import literal, optional


class Inputschemas(BaseModel):
    """
    Input schema for The ETA prediction Model.
    """

    route_id: int = field(gt=0, description="Route ID for the bus route.(1,2,4,5)")
    next_stop_name: str = field(description="Name of the next stop.")
    distance_to_next_stop: float = field(gt=0, description="Distance to the next stop in kilometers.")
    average_speed: float = field(gt=0, description="Average speed of the bus in kilometers per hour.")
    current_speed_kmh: float = field(gt=0, description="Current speed of the bus in kilometers per hour.")
    traffic_level: str = field(description="Traffic level (e.g., 'low', 'normal', 'peak').")
    hour_of_day: int = field(ge=0, le=23, description="Hour of the day (0-23).")
    minute_of_day: int = field(ge=0, le=59, description="Minute of the day (0-59).")
    day_of_week: int = field(ge=0, le=6, description="Day of the week (0-6, where 0 is Monday).")
    stop_dwell_time: float = field(ge=0, description="Dwell time at the futurestops in seconds.")
    next_stop_seq: int = field(gt=0, description="Sequence number of the next stop.")