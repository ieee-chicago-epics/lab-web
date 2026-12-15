import type { LabSession } from '../types/api'

// Keep the session in the browser so reloading the page doesn't start a new one.
const KEY = 'lab-session'

export function loadSession(): LabSession | null {
  try {
    const session = JSON.parse(localStorage.getItem(KEY) ?? 'null') as LabSession | null
    // Sessions saved before track_name existed are dropped.
    if (session?.track_name && new Date(session.ends_at).getTime() > Date.now()) return session
  } catch {
    // ignore bad data
  }
  localStorage.removeItem(KEY)
  return null
}

export function saveSession(session: LabSession): void {
  localStorage.setItem(KEY, JSON.stringify(session))
}

export function clearSession(): void {
  localStorage.removeItem(KEY)
}
