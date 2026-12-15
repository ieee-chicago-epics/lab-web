import type { RunApi, RunEvent } from '../types/api'

const OUTPUT_DELAY_MS = 1000

const listeners = new Set<(event: RunEvent) => void>()
let nextRunId = 1
// The pending "program" for each run, so Stop can cancel it.
const timers = new Map<string, ReturnType<typeof setTimeout>>()

function emit(event: RunEvent) {
  listeners.forEach((listener) => listener(event))
}

/** A fake backend with the same shapes as the real one. Code containing "oops" has a syntax error. */
export const mockRunApi: RunApi = {
  async submitRun(_sessionId, code) {
    const badLine = code.split('\n').findIndex((line) => line.includes('oops'))
    if (badLine !== -1) {
      return { errors: [{ line: badLine + 1, message: 'invalid syntax' }] }
    }

    const runId = `mock-run-${nextRunId++}`
    setTimeout(() => emit({ type: 'run_started', run_id: runId }), 0)
    timers.set(
      runId,
      setTimeout(() => {
        timers.delete(runId)
        emit({ type: 'output', run_id: runId, stream: 'stdout', text: 'hello\n' })
        emit({ type: 'run_ended', run_id: runId, reason: 'finished', exit_code: 0 })
      }, OUTPUT_DELAY_MS),
    )
    return { run_id: runId }
  },

  async stopRun(runId) {
    clearTimeout(timers.get(runId))
    timers.delete(runId)
    emit({ type: 'run_ended', run_id: runId, reason: 'stopped', exit_code: null })
    return { ok: true }
  },

  subscribeToRunEvents(listener) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
