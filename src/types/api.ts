// Shapes returned by lab-server (see the Web API section of its README).

export type Track = {
  id: string // e.g. "arm"
  name: string // e.g. "Robotic Arm"
  level: string // e.g. "Intermediate"
  available: boolean // true if at least one of its robots is free
}

export type LabSession = {
  session_id: string
  station_id: string
  robot_type: string // track id
  track_name: string // e.g. "Robotic Arm"
  ends_at: string // ISO time
  video_url: string
}
