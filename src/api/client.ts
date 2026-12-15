import type { CodeError, LabSession, RunApi, SubmitRunResult, Track } from '../types/api'

// In development Vite forwards /api to the backend (see vite.config.ts).
const BASE_URL = '/api'

export class ApiError extends Error {
  status: number
  data: unknown // the parsed response body, if any

  constructor(status: number, message: string, data: unknown = null) {
    super(message)
    this.status = status
    this.data = data
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, "Can't reach the server. Check your connection and try again.")
  }

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const detail = typeof data?.detail === 'string' ? data.detail : `Server error (${response.status})`
    throw new ApiError(response.status, detail, data)
  }
  return data as T
}

export function getTracks(): Promise<Track[]> {
  return request('GET', '/tracks')
}

export function createSession(trackId: string): Promise<LabSession> {
  return request('POST', '/sessions', { track_id: trackId })
}

/** Leave the session early. The backend stops the program and resets the robot. */
export function endSession(sessionId: string): Promise<{ ok: boolean }> {
  return request('POST', `/sessions/${sessionId}/end`)
}

function isCodeErrors(data: unknown): data is { errors: CodeError[] } {
  return typeof data === 'object' && data !== null && Array.isArray((data as { errors?: unknown }).errors)
}

/** The real backend. Live events need the WebSocket stream, which is not built yet. */
export const realRunApi: RunApi = {
  async submitRun(sessionId, code): Promise<SubmitRunResult> {
    try {
      return await request<{ run_id: string }>('POST', `/sessions/${sessionId}/runs`, { code })
    } catch (e) {
      // The backend answers 400 with {errors: [{line, message}]} when the code is rejected.
      if (e instanceof ApiError && e.status === 400 && isCodeErrors(e.data)) {
        return { errors: e.data.errors }
      }
      throw e
    }
  },

  stopRun(runId) {
    return request('POST', `/runs/${runId}/stop`)
  },

  // TODO: connect WS /sessions/{id}/stream once lab-server can stream output.
  subscribeToRunEvents() {
    return () => {}
  },
}
