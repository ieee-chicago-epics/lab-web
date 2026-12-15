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

// Why a session ended: the student pressed End session, or the time ran out.
export type EndReason = 'left' | 'time_up'

// Running code (see the Web API section of the lab-server README).

export type CodeError = {
  line: number
  message: string
}

// Either the run was accepted, or the code has errors and nothing was sent.
export type SubmitRunResult = { run_id: string } | { errors: CodeError[] }

// Live events about a run. They arrive over the WebSocket (mocked for now).
export type RunEvent =
  | { type: 'run_started'; run_id: string }
  | { type: 'output'; run_id: string; stream: 'stdout' | 'stderr'; text: string }
  | {
      type: 'run_ended'
      run_id: string
      reason: 'finished' | 'stopped' | 'error' | 'timeout'
      exit_code: number | null
    }

export type RunApi = {
  submitRun(sessionId: string, code: string): Promise<SubmitRunResult>
  stopRun(runId: string): Promise<{ ok: boolean }>
  /** Listen for run events. Returns a function that stops listening. */
  subscribeToRunEvents(listener: (event: RunEvent) => void): () => void
}
