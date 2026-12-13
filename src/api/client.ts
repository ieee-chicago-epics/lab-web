import type { LabSession, Station } from '../types/api'

// In development Vite forwards /api to the backend (see vite.config.ts).
const BASE_URL = '/api'

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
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
    throw new ApiError(response.status, detail)
  }
  return data as T
}

export function getStations(): Promise<Station[]> {
  return request('GET', '/stations')
}

export function createSession(stationId: string): Promise<LabSession> {
  return request('POST', '/sessions', { station_id: stationId })
}
