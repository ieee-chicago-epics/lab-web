// Station states, matching the Station API in the lab-station README.
export type StationStatus =
  | 'available'
  | 'running'
  | 'resetting'
  | 'charging'
  | 'needs_attention'
  | 'offline'

export const STATION_STATUS_LABELS: Record<StationStatus, string> = {
  available: 'Available',
  running: 'Running',
  resetting: 'Resetting',
  charging: 'Charging',
  needs_attention: 'Needs attention',
  offline: 'Offline',
}
