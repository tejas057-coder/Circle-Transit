Traffic level	Average moving speed	Whole-trip speed including stops
Low	            35.6 km/h	                    28.5 km/h
Normal       	27.3 km/h	                   21.3 km/h
Peak	        19.4 km/h	                   16.9 km/h


What it compares
Baseline: distance to next stop divided by average speed, with no learning.
Model A: gradient boosting without lat/lon.
Model B: the same model with lat/lon added. On rows where position_reliable is 0, the lat/lon are blanked out so wrong positions aren't used.


Key	Meaning	Example...........
distance_to_next_stop =>	km left to the next stop.  ex=>	0.8
average_speed	=>      km/h over the last 5 minutes	22.0
current_speed_kmh	=>   speed right now	ex=> 18.0
traffic_level	=> text: "low", "normal" or "peak".	ex=>"peak"
hour_of_day	=>0–23 ex=>	18
day_of_week	=>(0 = Monday … 6 = Sunday)    ex=>	1
stop_dwell_time	seconds (at the stop now, or at the last stop)=>  ex	25
route_id	=> 1, 2, 4 or 5	ex=>4
next_stop_seq=>	position of the next stop in the route ex=>	10
current_lat, current_lon	=> only needed for Model B	ex=> 21.1298, 79.0754