// Station states, matching the Station API in the lab-station README.
export type StationStatus =
  | 'available'
  | 'running'
  | 'resetting'
  | 'charging'
  | 'needs_attention'
  | 'offline'
