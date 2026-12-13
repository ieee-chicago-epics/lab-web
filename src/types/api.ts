import type { StationStatus } from './station'

// Shapes returned by lab-server (see the Web API section of its README).

export type Station = {
  id: string
  robot_type: string // track id, e.g. "arm"
  track_name: string // e.g. "Robotic Arm"
  level: string // e.g. "Entry"
  status: StationStatus
}

export type LabSession = {
  session_id: string
  station_id: string
  robot_type: string
  ends_at: string // ISO time
  video_url: string
}
